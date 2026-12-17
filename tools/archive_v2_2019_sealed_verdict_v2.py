#!/usr/bin/env python3
"""Read-only classification of sealed 2019 paths; output fixed verdicts and counts."""
import argparse
from collections import Counter
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import sys
import subprocess
import tarfile
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_classify_2022 import digest, git, private, require, tree
import archive_core as dist

EVIDENCE="f58c2ad90f4c129c109757231d6115bd1ba9961cb6e5f17f36a5faf351587f63"
SEAL="4635a265e29bdac6255b933b2b7a0a542c92b8c2159b1bbecb0fe25ed37d04b4"
DRAFT="157aa8a77dd4e170f4960529e01a71589c4d027c"
ANC="6cd87a0caa1e0317d638cb2a0adc76203304e317"
PUBLIC="9c7f3d282c24b432f0b481839de59e9e1a349a5c"
PUBLIC_LINEAGE="6c2f76197c254526170dfc1cd8a8e9b2c352a0b1"
VENDOR_REASON={"release-member","release-sealed-bytes","invalid-vendor-manifest","not-public-ancestor",
               "unsupported-upstream-entry","vendored-release-file-set","vendored-release-official-hash",
               "vendored-version-proof","private-core-extra-or-missing","vendor-file-sealed-mismatch"}
WF=".github/workflows/pages.yml"
CFG="archive.json"
BUILDER="build_archive.py"
ROOT_HELPERS={"archive_core.py"}
TRUSTED_HELPERS={"ee263f0f135433f4771a25ec5cb4bc581e99b6ab","6ce6a7984ec6756ee63dfaadbb9058de334166ca",
                 "78460061cd7c13a8e1b994920ac6558a34da5e0a","7297fe82e53d155edb99d649144bf44aa8d6cba6"}
RELEASE="core/RELEASE.json"
V2_TEST_RUN="node --test core/tests/evm-write.test.mjs core/tests/version-release.test.mjs"
V2_NODE="actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38"

def parse(b):
    def pairs(seq):
        d=dict(seq);require(len(d)==len(seq),"duplicate-key");return d
    return json.loads(b,object_pairs_hook=pairs)

def oid(b):
    return hashlib.sha1(f"blob {len(b)}\0".encode()+b).hexdigest()

def read_fixed(root,name,entry):
    """Only fixed allowlisted changed tracked paths; never print content."""
    require(name in (WF,CFG,BUILDER) and entry[:2]==["100644","blob"],"unexpected-tracked-mode")
    parts=name.split("/")
    fd=os.open(root,os.O_RDONLY|os.O_DIRECTORY|os.O_NOFOLLOW)
    try:
        for p in parts[:-1]:
            sub=os.open(p,os.O_RDONLY|os.O_DIRECTORY|os.O_NOFOLLOW,dir_fd=fd)
            os.close(fd);fd=sub
        sub=os.open(parts[-1],os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK,dir_fd=fd)
        with os.fdopen(sub,"rb") as f:
            a=os.fstat(f.fileno()); b=f.read(1<<20); z=os.fstat(f.fileno())
            require(stat.S_ISREG(a.st_mode) and not a.st_mode&0o111 and 0<a.st_size<len_limit()
                    and len(b)==a.st_size and a.st_mtime_ns==z.st_mtime_ns and a.st_ctime_ns==z.st_ctime_ns
                    and oid(b)==entry[2],"tracked-sealed-byte-drift")
            return b
    finally:os.close(fd)

def len_limit():return 1<<20

def vendor_paths(core,ref,meta):
    """Official distributor's exact tracked snapshot path selection, no extraction."""
    src={}
    for entry in git(core,"--no-replace-objects","ls-tree","-rz",ref).split(b"\0"):
        if not entry:continue
        spec,path=entry.split(b"\t",1)
        path=path.decode()
        require(path not in src,"vendored-release-file-set")
        src[path]=tuple(spec.decode().split())
    keep={}
    for p,row in src.items():
        if ("/" not in p and (p in dist.ROOT_FILES or Path(p).suffix in dist.ROOT_SUFFIXES)
                or p in dist.TESTS or any(p.startswith(x+"/") for x in dist.DIRECTORIES)):
            require(row[0] in ("100644","100755") and row[1]=="blob","unsupported-upstream-entry")
            keep[p]=row[2]
    require(keep and set(meta["sha256"])==set(keep),"vendored-release-file-set")
    for p,h in keep.items():
        raw=git(core,"--no-replace-objects","cat-file","blob",h)
        require(hashlib.sha256(raw).hexdigest()==meta["sha256"][p],"vendored-release-official-hash")
    version_path="js/chisel.version.js" if "js/chisel.version.js" in keep else "chisel.version.js"
    v=re.search(rb"const version = '(\d+\.\d+\.\d+)';",git(core,"--no-replace-objects","cat-file","blob",keep[version_path]))
    require(v and v[1].decode()==meta["version"],"vendored-version-proof")
    return keep

def public_ancestor(core, ref):
    if not isinstance(ref,str) or not re.fullmatch("[a-f0-9]{40}",ref):return False
    try:
        # The frontier is a known public github.com/johnrigler/chisel main commit.
        # Confirm real ancestry with replacement objects disabled and offline Git.
        return (git(core,"--no-replace-objects","cat-file","-t",ref)==b"commit\n" and
                git(core,"--no-replace-objects","cat-file","-t",PUBLIC_LINEAGE)==b"commit\n" and
                git(core,"--no-replace-objects","merge-base","--is-ancestor",ref,PUBLIC_LINEAGE)==b"")
    except subprocess.SubprocessError:
        return False

def verified_snapshot(core, tar, rows):
    by={x["path"]:x for x in rows if x["phase"]=="untracked" and x["path"].startswith("core/")}
    if RELEASE not in by:return set(),False,"no-vendor-manifest"
    try:
        with tarfile.open(tar,"r:") as archive:
            matches=[m for m in archive if m.name==RELEASE]
            require(len(matches)==1 and matches[0].isfile() and 0<matches[0].size<1<<20,"release-member")
            with archive.extractfile(matches[0]) as f:body=f.read(1<<20)
        r=by[RELEASE];require(r["sealed"][:2]==["100644","blob"] and
                              oid(body)==r["sealed"][2] and hashlib.sha256(body).hexdigest()==r["sha256"],"release-sealed-bytes")
        meta=parse(body)
        require(set(meta)=={"schema","ref","version","sha256"} and meta["schema"]=="chisel-reader-snapshot-v1"
                and isinstance(meta["sha256"],dict) and isinstance(meta["version"],str),"invalid-vendor-manifest")
        require(public_ancestor(core,meta["ref"]),"not-public-ancestor")
        expect=vendor_paths(core,meta["ref"],meta)
        require(set(by)=={"core/"+p for p in expect}|{RELEASE},"private-core-extra-or-missing")
        for p,h in expect.items():
            r=by["core/"+p]
            require(r["sealed"][:2]==["100644","blob"] and r["sealed"][2]==h
                    and r["sha256"]==meta["sha256"][p],"vendor-file-sealed-mismatch")
        return set(by),(meta["ref"],meta["version"]),"exact-public-snapshot"
    except Exception as e:
        return set(),False,str(e) if type(e)is ValueError and str(e) in VENDOR_REASON else "bounded-verification-failed"

def approved_ancestor_pages(body):
    s=body.decode("utf-8")
    start=s.index("      - name: Read pinned core\n");end=s.index("      - uses: actions/configure-pages@",start)
    before=s[start:end]
    require(before.count("uses: actions/checkout@")==1 and "path: core" in before and
            "repository: " in before and "ref: " in before and V2_TEST_RUN in s,"ancestor-pages-shape")
    return (s[:start]+dist.WORKFLOW_STEP+s[end:]).encode()

def static_capability(candidate):
    # This gate recognizes only the exact added Node pin and command. The writer
    # replay independently verifies the selected branch and shell semantics.
    return {"vendoredVerifier":candidate.count(b"python3 archive_core.py verify core archive.json")==1,
            "nodeReleasePairTextPresent":candidate.count(V2_NODE.encode())==1 and
            candidate.count(V2_TEST_RUN.encode())==1}

def review(a):
    private(a.draft);private(a.sealed)
    path=a.draft/"2019-preservation-review.json"
    require(digest(path)==EVIDENCE,"evidence-digest")
    doc=parse(path.read_bytes());require(doc["seal"]==SEAL,"evidence-seal")
    rows=doc["details"]
    require(len(rows)==121 and len({(v["phase"],v["path"]) for v in rows})==121,"unexpected-inventory")
    counts=Counter((r["phase"],r["classification"]) for r in rows)
    require(counts=={("unstaged","noncustody-review"):3,("untracked","noncustody-review"):89,
                     ("untracked","identical-retained"):29},"unexpected-prior-classifications")
    sm=a.sealed/"manifest.json";require(digest(sm)==SEAL,"seal-digest")
    m=parse(sm.read_bytes())
    require(m["archive"]=="chisel_2019" and m["localRevision"]==ANC and m["base"] is None and
            m["fileCount"]==118 and set(m["artifactDigests"])=={"index-entries.z","staged.patch","unstaged.patch","untracked.tar"},"seal-contract")
    for n,h in m["artifactDigests"].items():require(digest(a.sealed/n)==h,"changed-seal-artifact")
    ar=a.archive.resolve(strict=True)
    require(ar.name=="chisel_2019" and Path(git(ar,"rev-parse","--show-toplevel").decode().strip())==ar,"not-archive-root")
    require(git(ar,"rev-parse","HEAD").decode().strip()==ANC,"local-head-drift")
    store=a.draft/"objects"
    draft=git(store,"rev-parse",DRAFT+"^{tree}").decode().strip()
    require(draft==DRAFT,"draft-tree-drift")
    vendor,vendor_identity,vendor_status=verified_snapshot(a.chisel,a.sealed/"untracked.tar",rows)
    pub={}
    for p,h in ((WF,"d76062e8e3a7968f19b1fb0da7e9c48a5956f97a"),
                (CFG,"9d3c2d8705c8cec5f5f53888db1d7e61eb197bde"),
                (BUILDER,"c52a90c1ed7d5504839044e94964af0e8854d07a")):
        b=git(ar,"show",f"{ANC}:{p}");require(oid(b)==h,"ancestor-blob-proof");pub[p]=b
    verdict=Counter()
    for r in rows:
        p=r["path"];t=r["phase"]; orig=r["classification"]
        if orig=="identical-retained": cat="identical-retained"
        elif t=="untracked" and p in vendor:cat="verified-old-vendor-snapshot"
        elif t=="untracked" and p in ROOT_HELPERS and r["sealed"][:2]==["100644","blob"] and r["sealed"][2] in TRUSTED_HELPERS:
            cat="exact-reviewed-vendor-helper"
        elif t=="unstaged" and p in pub:
            try:
                local=read_fixed(ar,p,r["sealed"])
                if p==WF:
                    ok=local==approved_ancestor_pages(pub[WF])
                    cat="known-vendored-pages-and-release-tests" if ok else "unresolved-pages"
                elif p==BUILDER:
                    source=pub[BUILDER].decode()
                    ok=source.count(dist.OLD_CHECK)==1 and local==source.replace(dist.OLD_CHECK,dist.NEW_CHECK,1).encode()
                    cat="known-vendored-builder" if ok else "unresolved-builder"
                else:
                    desired=parse(pub[CFG]);want=parse(local)
                    changed=dict(desired["core"]);changed.update(mode="vendored")
                    if vendor_identity:changed.update(ref=vendor_identity[0],version=vendor_identity[1])
                    desired["core"]=changed
                    cat="known-vendored-archive-config" if vendor_identity and want==desired else "unresolved-config"
            except Exception:cat="tracked-evidence-unavailable"
        else:
            cat="unknown-or-unique-untracked" if t=="untracked" else "unknown-or-unique-tracked"
        verdict[cat]+=1
    caps=static_capability(git(store,"show",f"{DRAFT}:{WF}"))
    # Recheck immutable input references, report nothing from private contents.
    require(digest(path)==EVIDENCE and digest(sm)==SEAL and git(ar,"rev-parse","HEAD").decode().strip()==ANC,"private-input-changed")
    recognized=sum(v for k,v in verdict.items() if k.startswith(("exact-","known-","verified-","identical-")))
    return {"status":"private-classification-complete","classified":len(rows),"recognized":recognized,
            "unresolved":len(rows)-recognized,"counts":dict(verdict),"publicVendorEvidenceCategory":vendor_status,"draftCapabilities":caps,
            "knownSealedPagesCapabilities":{"vendoredVerifier":bool(verdict["known-vendored-pages-and-release-tests"]),
               "nodeReleasePair":bool(verdict["known-vendored-pages-and-release-tests"])},
            "activationReady":False,"published":False}

def main():
    p=argparse.ArgumentParser()
    for n in ("archive","chisel","draft","sealed"):p.add_argument("--"+n,required=True,type=Path)
    try:r=review(p.parse_args())
    except Exception as e:
        r={"status":"blocked-private-classification","reasonClass":type(e).__name__,"activationReady":False}
        if type(e) is ValueError and re.fullmatch("[a-z-]+",str(e)):r["reason"]=str(e)
    print(json.dumps(r,sort_keys=True))
    return 0 if r["status"]=="private-classification-complete" else 2
if __name__=="__main__":sys.exit(main())
