#!/usr/bin/env python3
"""Create a private, non-publishing 2024 archive rehearsal from pinned Git objects."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_canary_2024 import LEGACY, reconcile_2024, unique_json
from archive_v2_prepare import ROOT, public_tip, tree_entries
from archive_v2_pages import MARKER, SCHEMA, build
from archive_weekly import encode, prepare

OLD="db9fd9f4f0672121b3d619a916d2713df1316150"
STAGED="42bcaba7d6b925e80ec4a82f54ade1fa3b5f4925"
STAGED_DIGEST="086b60a7579e563c6082fdc7fd458927a951a7b4b77c327b7207a98bd4a55ccb"
PORTAL="data/index/portal.index.json"
WEEKLY="data/weekly.manifest.json"
ANCHOR="0208e8f3338a11b78a335882a3535cb33f8fc4000bee33f285b81858b1924e97"
ANCHORPATH=f"evm/137/53637/53637183/{ANCHOR}.json"
CORE="5892bc6b1af27d0f55695a7df645509e22dec000"
SHA=re.compile(r"[0-9a-f]{40}")
WEEKLY_PATH=re.compile(r"index/weekly/2024-W[0-9]{2}/(?:all|evm)-[0-9]{4}-([0-9a-f]{16})\.json")

def need(test,name):
    if not test: raise ValueError(name)

def git(repo,*args,env=None,data=None):
    return subprocess.check_output(["git","--no-optional-locks","-C",str(repo),
        "-c","core.hooksPath=/dev/null",*args],env=env,input=data,stderr=subprocess.DEVNULL,timeout=45)

def private_dir(p):
    need(p.is_dir() and not p.is_symlink() and not p.stat().st_mode&0o077,"scratch-not-private")

def staged_digest(entries):
    stream=hashlib.sha256()
    for name,(mode,kind,oid) in sorted(entries.items()):
        stream.update(f"{mode} {kind} {oid}\t{name}\0".encode())
    return stream.hexdigest()

def read_blob(root, entries, path, limit=2**20):
    mode,kind,oid=entries[path]
    need(mode=="100644" and kind=="blob" and bool(SHA.fullmatch(oid)),"unexpected-blob-mode")
    need(0<int(git(root,"cat-file","-s",oid))<=limit,"unexpected-blob-size")
    raw=git(root,"cat-file","blob",oid)
    proof=hashlib.sha1(f"blob {len(raw)}\0".encode()+raw).hexdigest()
    need(proof==oid,"blob-hash-mismatch")
    return raw

def check_weekly(root,entries,docrows,read_draft):
    before=read_blob(root,entries,WEEKLY)
    old=unique_json(before)
    need(old["year"]==2024 and len(old["pages"])==52 and old["records"]==133,"unexpected-legacy-weekly-index")
    def rows_on(manifest, getter, expectedrows):
        seen=set()
        for page in manifest["pages"]:
            rel=page["path"]
            match=WEEKLY_PATH.fullmatch(rel)
            need(match is not None and rel not in seen,"unreviewed-weekly-path")
            raw=getter("data/"+rel)
            h=hashlib.sha256(raw).hexdigest()
            need(h==page["sha256"] and h[:16]==match[1] and len(raw)==page["bytes"],"weekly-digest-mismatch")
            v=unique_json(raw)["transactions"]
            need(len(v)==page["records"],"weekly-row-count-mismatch")
            if expectedrows is not None:
                need(all(expectedrows.get(row["txid"])==row for row in v),"weekly-canonical-row-mismatch")
            seen.add(rel)
        need(manifest["defaultIndex"] in seen,"weekly-default-outside-manifest")
        return seen
    old_paths=rows_on(old,lambda path:read_blob(root,entries,path),None)
    _,raw,files,manifest=prepare(read_draft)
    rows={row["txid"]:row for row in docrows}
    new=rows_on(manifest,lambda path:files[path.removeprefix("data/")],rows)
    need(len(new)==52 and manifest["records"]==133 and manifest["sourceSha256"]==hashlib.sha256(raw).hexdigest()
         and not old_paths&new,"unexpected-regenerated-weekly-index")
    need(sum(p["records"] for p in manifest["pages"])==266,"unexpected-weekly-total")
    return old_paths,files

def canonical_state(candidate):
    # A trusted root-owned/mount symlink may alias a parent of a dispatcher
    # directory. Never accept a linked final directory or any linked child.
    private_dir(candidate)
    state=candidate.resolve(strict=True)
    private_dir(state)
    if state.stat().st_uid!=os.getuid() or not state.samefile(candidate):
        raise ValueError("private-scratch-identity-mismatch")
    if any(x.is_symlink() for x in state.parents):
        raise ValueError("noncanonical-scratch-parent")
    return state

def verified_scratch_files(scratch, rows, reader):
    expected={r["rawPath"] for r in rows}
    actual={p.decode() for p in git(scratch,"ls-files","-z").split(b"\0") if p}
    need(actual==expected and len(actual)==133,"scratch-index-path-set-mismatch")
    for path in sorted(actual):
        target=scratch/path
        need(target.is_file() and not target.is_symlink() and
             not any(par.is_symlink() for par in target.parents) and
             target.resolve(strict=True).is_relative_to(scratch),"scratch-custody-not-regular")
        need(target.read_bytes()==reader(path),"scratch-custody-byte-mismatch")

def main(state,pages):
    aliased=state.absolute()!=state.resolve(strict=True)
    state=canonical_state(state)
    print(json.dumps({"scratchAncestorAlias":aliased,"canonicalOwnerScratch":True}),flush=True)
    print(json.dumps({"phase":"inputs"}),flush=True)
    private_dir(state); private_dir(pages.parent)
    root=(ROOT/"chisel_2024").resolve(strict=True)
    need(public_tip(root,2024)==OLD,"source-revision-drift")
    initial=git(root,"status","--porcelain=v1","--untracked-files=normal")
    print(json.dumps({"phase":"source-tree"}),flush=True)
    source=tree_entries(root,OLD)
    moved=tree_entries(root,STAGED)
    need(staged_digest(moved)==STAGED_DIGEST and MARKER not in moved,"staged-tree-proof-mismatch")
    need(moved[ANCHORPATH][2]=="2fc255a844e90cec962b08787f7f438896cef6d7","canary-anchor-proof-mismatch")
    sr=lambda p:read_blob(root,source,p)
    dst=lambda p:read_blob(root,moved,p)
    print(json.dumps({"phase":"portal-reconcile"}),flush=True)
    doc=reconcile_2024(unique_json(sr(PORTAL)),sr,dst)
    rows=doc["transactions"]
    need(len(rows)==133 and {r["rawPath"] for r in rows}=={p for p in moved if p.startswith("evm/")},
         "canonical-record-set-mismatch")
    doc["records"]=len(rows)
    print(json.dumps({"phase":"scratch-custody"}),flush=True)
    scratch=state/"chisel_2024"
    (scratch/"data/index").mkdir(parents=True,mode=0o700)
    (scratch/PORTAL).write_bytes(encode(doc))
    (scratch/MARKER).write_bytes(encode(SCHEMA))
    for path in sorted(r["rawPath"] for r in rows):
        p=scratch/path
        p.parent.mkdir(parents=True,exist_ok=True)
        p.write_bytes(dst(path))
    git(scratch,"init","--quiet")
    git(scratch,"add","--","evm")
    verified_scratch_files(scratch,rows,dst)
    from refresh_v2_custody import refresh_v2
    custody=refresh_v2(scratch)
    need(custody=={"year":2024,"pathBase":"root","records":133,"catalogsUpdated":1},"custody-refresher-scope-drift")
    fresh=(scratch/PORTAL).read_bytes()
    need(unique_json(fresh)==doc,"custody-refresher-altered-reviewed-identities")
    for row in rows:
        need((scratch/row["rawPath"]).read_bytes()==dst(row["rawPath"]),"canonical-custody-bytes-changed")
    custodydir=scratch/"data/index/custody"
    shards={p.relative_to(scratch).as_posix():p.read_bytes() for p in custodydir.glob("*.json")}
    need(len(shards)==257 and unique_json(shards["data/index/custody/manifest.json"])["files"]==133,
         "custody-regeneration-out-of-scope")
    print(json.dumps({"phase":"weekly-reconcile"}),flush=True)
    old_weekly,new_weekly=check_weekly(root,source,rows,scratch)
    # Draft Portal and weekly artifacts in private scratch; the exact dormant
    # writer workflow and remaining link provenance still require integration.
    print(json.dumps({"phase":"private-config"}),flush=True)
    changes={PORTAL:fresh,MARKER:encode(SCHEMA),**shards}
    changes.update({"data/"+p:b for p,b in new_weekly.items()})
    conf=unique_json(sr("archive.json"))
    need(conf["catalog"]["transactions"]=="data/transactions/" and
         conf["core"]["repository"]=="johnrigler/chisel","manifest-contract-drift")
    conf["catalog"]["transactions"]="./"
    conf["core"].update(ref=CORE,version="2.10.50")
    changes["archive.json"]=encode(conf)
    need(not pages.is_symlink() and pages.is_file() and 0<pages.stat().st_size<131072,"missing-private-workflow-draft")
    changes[".github/workflows/pages.yml"]=pages.read_bytes()
    # Retire only the old checked-in manifest's exact content-addressed
    # pages. The stable manifest was regenerated and all old hashes validated.
    retained=lambda p: p not in old_digest_paths and p!=WEEKLY
    old_html={p for p in source if p.startswith("data/transactions/") and p.endswith(".html")}
    landing_old="data/transactions/index.html"
    need(len(old_html)==251 and landing_old in old_html and not old_html.intersection(moved),
         "legacy-custody-html-retirement-set-drift")
    for path in old_html-{landing_old}:
        need(sr(path).startswith(b"<!-- chisel-custody-directory-v1 -->"),
             "unreviewed-legacy-custody-html")
    old_digest_paths={"data/"+rel for rel in old_weekly}
    need(len(old_digest_paths)==52 and all(moved.get(p)==source[p] for p in old_digest_paths),
         "legacy-retirement-set-drift")
    # All resource files with a stable textual link surface must be audited.
    leaves=[p for p,(mode,kind,_) in sorted(moved.items()) if retained(p) and
       mode=="100644" and kind=="blob" and p.endswith((".html",".json",".md",".yml",".py")) and
       not p.startswith(("evm/","data/index/custody/")) and p not in changes]
    need(len(leaves)<=100,"retained-reference-inventory-overflow")
    names={p.rsplit("/",1)[1].encode() for p in old_digest_paths}
    for path in leaves:
        if path=="data/index.html":continue
        body=dst(path)
        need(not any(name in body for name in names),"retained-legacy-weekly-link")
        if path.endswith(".html"):
            need(b"transactions/index.html" not in body,"retained-legacy-custody-landing-link")
    landing="data/index.html"
    need(source[landing][2]=="15f3a411727dfd96969ca6502bf10a7730d54f37" and
         source["data/transactions/index.html"][2]=="2e3ba9101ef2885493ca2dc9759a7f6bcb41d10c",
         "2024-custody-landing-changed")
    marker=b'<a href="transactions/index.html">Transactions</a>'
    nav=sr(landing)
    need(nav.count(marker)==1,"2024-custody-landing-link-changed")
    changes[landing]=nav.replace(marker,b'<a href="../index.html">Transaction directory</a>',1)
    writerpath=".github/workflows/archive-indexes.yml"
    need(source[writerpath][2]=="4b9e5c6a160acb91f03919d0469509863e90c1ad","2024-writer-baseline-drift")
    templates=Path(__file__).resolve().parent
    changes[writerpath]=(templates/"archive_v2_2024_writer.yml").read_bytes()
    for filename,expected in [("archive_layout.py","9d82d71a44558938ef5104ac2e6d85736a053d52"),
                              ("refresh_v2_custody.py","74460c843068545c2fabd711f61e68478c552f25")]:
        blob=(templates/filename).read_bytes()
        need(hashlib.sha1(f"blob {len(blob)}\0".encode()+blob).hexdigest()==expected and filename not in moved,
             "2024-vendored-writer-source-drift")
        changes[filename]=blob
    # The old helper cannot build root custody. Preserve every V1 behavior
    # but fail closed if this historical helper is invoked on a V2 checkout.
    legacy="build_archive.py"
    need(source[legacy][2]=="11ff94ef552a9b67ef4591e181174365f0db54d2","2024-build-helper-baseline-drift")
    code=sr(legacy)
    anchor=b'ROOT = Path(__file__).resolve().parent\n'
    need(code.count(anchor)==1,"2024-build-helper-anchor-changed")
    changes[legacy]=code.replace(anchor,anchor+b'if (ROOT / "archive-layout.json").exists() or (ROOT / "archive-layout.json").is_symlink():\n    raise SystemExit("Use the Chisel Archive V2 directory renderer for a root-layout archive.")\n',1)
    for p,b in changes.items():
        dest=scratch/p
        dest.parent.mkdir(parents=True,exist_ok=True)
        dest.write_bytes(b)

    # Build the exact proposed overlay in private scratch. The real repo's
    # Git objects are only alternates; never write into its live object store.
    print(json.dumps({"phase":"git-overlay"}),flush=True)
    object_dir=state/"objects"
    object_dir.mkdir(mode=0o700)
    orig_obj=git(root,"rev-parse","--path-format=absolute","--git-path","objects").decode().strip()
    need(Path(orig_obj).is_absolute() and Path(orig_obj).is_dir() and "\n" not in orig_obj and ":" not in orig_obj,
         "unexpected-object-store")
    env={**os.environ,"GIT_INDEX_FILE":str(state/"sparse.index"),"GIT_OBJECT_DIRECTORY":str(object_dir),
         "GIT_ALTERNATE_OBJECT_DIRECTORIES":orig_obj,"GIT_NO_LAZY_FETCH":"1","GIT_OPTIONAL_LOCKS":"0"}
    git(root,"read-tree",STAGED,env=env)
    batch=bytearray()
    for path in sorted(old_digest_paths):
        batch.extend(f"0 {'0'*40}\t{path}\0".encode())
    for path,body in sorted(changes.items()):
        oid=git(root,"hash-object","-w","--stdin",env=env,data=body).decode().strip()
        batch.extend(f"100644 {oid}\t{path}\0".encode())
    git(root,"update-index","-z","--index-info",env=env,data=bytes(batch))
    tree=git(root,"write-tree",env=env).decode().strip()
    changed=git(root,"diff-tree","--no-renames","--name-only","-r","-z",STAGED,tree,env=env)
    need({s.decode() for s in changed.split(b"\0") if s}==set(changes)|old_digest_paths,"draft-changed-unrelated-path")
    need(git(root,"rev-parse",f"{tree}:{ANCHORPATH}",env=env).decode().strip()==moved[ANCHORPATH][2],
         "canonical-object-drift")
    # Render the draft through the actual Pages generator against that tree.
    print(json.dumps({"phase":"pages-render"}),flush=True)
    keys=("GIT_INDEX_FILE","GIT_OBJECT_DIRECTORY","GIT_ALTERNATE_OBJECT_DIRECTORIES","GIT_NO_LAZY_FETCH")
    prior={k:os.environ.get(k) for k in keys}
    try:
        for k in keys:os.environ[k]=env[k]
        from contextlib import redirect_stdout
        import io
        output=state/"rendered"
        with redirect_stdout(io.StringIO()):
            build(root,output,"johnrigler/chisel_2024",tree)
        block=unique_json((output/"data/index/archive-v2/evm/137/53637/53637183.json").read_bytes())
        need(ANCHOR in block and (output/".nojekyll").is_file(),"renderer-anchor-not-found")
    finally:
        for k,old in prior.items():
            if old is None:os.environ.pop(k,None)
            else:os.environ[k]=old
    (state/"draft-identity.json").write_bytes(encode({"tree":tree,"source":OLD,"activationReady":False}))
    # The reviewed retirement and guarded workflow remain private until activation.
    print(json.dumps({"phase":"final-ref-verification"}),flush=True)
    need(public_tip(root,2024)==OLD and git(root,"status","--porcelain=v1","--untracked-files=normal")==initial,
         "source-changed-during-rehearsal")
    return {"status":"private-draft-verified","sourceRevision":OLD,"stagedBasisVerified":True,
            "reconciledRows":len(rows),"weeklyPages":len(new_weekly)-1,"custodyShards":256,
            "oldDigestPathsIdentified":len(old_weekly),"oldPathsRemovedFromPrivateDraft":True,
            "candidateMetadataWrittenPrivately":True,"isolatedTreeVerified":True,"renderedAnchor":True,
            "writerWorkflowDraftIntegrated":True,"writerWorkflowActionsVerified":False,"published":False}

if __name__=="__main__":
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--state",required=True,type=Path)
    ap.add_argument("--pages-draft",required=True,type=Path)
    a=ap.parse_args()
    try:
        print(json.dumps(main(a.state,a.pages_draft),sort_keys=True),flush=True)
    except (OSError,ValueError,KeyError,AttributeError,TypeError,subprocess.SubprocessError) as e:
        known=set(["scratch-not-private","unexpected-blob-mode","cat-file","unexpected-blob-size","blob-hash-mismatch","unexpected-legacy-weekly-index","unreviewed-weekly-path","weekly-digest-mismatch","weekly-row-count-mismatch","weekly-canonical-row-mismatch","weekly-default-outside-manifest","unexpected-regenerated-weekly-index","unexpected-weekly-total","source-revision-drift","source-tree","staged-tree-proof-mismatch","canary-anchor-proof-mismatch","portal-reconcile","canonical-record-set-mismatch","scratch-custody","custody-refresher-scope-drift","custody-refresher-altered-reviewed-identities","canonical-custody-bytes-changed","custody-regeneration-out-of-scope","weekly-reconcile","private-config","manifest-contract-drift","missing-private-workflow-draft","git-overlay","rev-parse","unexpected-object-store","read-tree","hash-object","update-index","write-tree","diff-tree","draft-changed-unrelated-path","canonical-object-drift","pages-render","renderer-anchor-not-found","final-ref-verification","source-changed-during-rehearsal","bounded-draft-not-ready","custody-shard-scope-drift","custody-manifest-schema-needs-review","duplicate JSON key","missing/oversize capture","unexpected legacy identity","duplicate or inconsistent identity","custody bytes differ","capture identity disagrees with exact path","portal summary identity mismatch","catalog identity mismatch","V2 marker required","Missing or symlinked root custody","Portal row requires an exact transaction and network identity","Portal row is not backed by exact root custody","Unrecognized tracked V2 file","Symlinked Portal catalog","Multiple custody layouts in V2 tree","Noncanonical file in V2 custody tree","Nonregular file in root custody","Static archive exceeds publication budget","Archive marker must be a regular file"])
        known.update({"private-scratch-identity-mismatch","noncanonical-scratch-parent","scratch-index-path-set-mismatch","scratch-custody-not-regular","scratch-custody-byte-mismatch"})
        known.update({"legacy-retirement-set-drift","retained-reference-inventory-overflow","retained-legacy-weekly-link","retained-legacy-custody-landing-link","2024-custody-landing-changed","2024-writer-baseline-drift","2024-build-helper-baseline-drift","2024-vendored-writer-source-drift"})
        reason=str(e) if type(e) is ValueError and str(e) in known else type(e).__name__
        print(json.dumps({"status":"blocked","reason":reason,"published":False}),flush=True)
        raise SystemExit(2)
