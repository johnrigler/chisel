#!/usr/bin/env python3
"""Create a private, non-publishing 2023 archive rehearsal from pinned Git objects."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_canary_2023 import LEGACY, reconcile_2023, unique_json
from archive_v2_prepare import ROOT, public_tip, tree_entries
from archive_v2_pages import MARKER, SCHEMA, build
from archive_weekly import encode, prepare

OLD="3c9ce3dbea89b2ec5afd2f6838cb47ea13ef58d9"
STAGED="dae02396fbd8ff4e434d66b8684b92eea9f48da9"
STAGED_DIGEST="34dbcb70cc446d9e9a6d9095973a41982cfee6bc2edefb548d022b03596a7cf0"
PORTAL="data/index/portal.index.json"
WEEKLY="data/weekly.manifest.json"
ANCHOR="00f4c59e35faf3424ebc9790f8c08457d3ef45d11dbef183ca38319cdec74557"
ANCHORPATH=f"evm/137/41661/41661690/{ANCHOR}.json"
CORE="5892bc6b1af27d0f55695a7df645509e22dec000"
SHA=re.compile(r"[0-9a-f]{40}")
WEEKLY_PATH=re.compile(r"index/weekly/(?:2023-W[0-9]{2}|2022-W52)/(?:all|evm)-[0-9]{4}-([0-9a-f]{16})\.json")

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
    need(old["year"]==2023 and len(old["pages"])==84 and old["records"]==221,"unexpected-legacy-weekly-index")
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
    need(len(new)==84 and manifest["records"]==221 and manifest["sourceSha256"]==hashlib.sha256(raw).hexdigest()
         and not old_paths&new,"unexpected-regenerated-weekly-index")
    need(sum(p["records"] for p in manifest["pages"])==442,"unexpected-weekly-total")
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
    need(actual==expected and len(actual)==221,"scratch-index-path-set-mismatch")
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
    root=(ROOT/"chisel_2023").resolve(strict=True)
    need(public_tip(root,2023)==OLD,"source-revision-drift")
    initial=git(root,"status","--porcelain=v1","--untracked-files=normal")
    print(json.dumps({"phase":"source-tree"}),flush=True)
    source=tree_entries(root,OLD)
    moved=tree_entries(root,STAGED)
    need(staged_digest(moved)==STAGED_DIGEST and MARKER not in moved,"staged-tree-proof-mismatch")
    need(moved[ANCHORPATH][2]=="ea305b6b8acc614816b903cf5e1771315874c8f7","canary-anchor-proof-mismatch")
    sr=lambda p:read_blob(root,source,p)
    dst=lambda p:read_blob(root,moved,p)
    print(json.dumps({"phase":"portal-reconcile"}),flush=True)
    doc=reconcile_2023(unique_json(sr(PORTAL)),sr,dst)
    rows=doc["transactions"]
    need(len(rows)==221 and {r["rawPath"] for r in rows}=={p for p in moved if p.startswith("evm/")},
         "canonical-record-set-mismatch")
    doc["records"]=len(rows)
    print(json.dumps({"phase":"scratch-custody"}),flush=True)
    scratch=state/"chisel_2023"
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
    need(custody=={"year":2023,"pathBase":"root","records":221,"catalogsUpdated":1},"custody-refresher-scope-drift")
    fresh=(scratch/PORTAL).read_bytes()
    need(unique_json(fresh)==doc,"custody-refresher-altered-reviewed-identities")
    for row in rows:
        need((scratch/row["rawPath"]).read_bytes()==dst(row["rawPath"]),"canonical-custody-bytes-changed")
    custodydir=scratch/"data/index/custody"
    shards={p.relative_to(scratch).as_posix():p.read_bytes() for p in custodydir.glob("*.json")}
    need(len(shards)==257 and unique_json(shards["data/index/custody/manifest.json"])["files"]==221,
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
    need(len(old_html)==385 and landing_old in old_html and not old_html.intersection(moved),
         "legacy-custody-html-retirement-set-drift")
    legacy_nested={
       "data/transactions/evm/index.html":"6b774605c985b7749e30574cf8eac6d2c5b0cb96",
       "data/transactions/evm/137/index.html":"119f19fde9ad6aa22361fb183f0750339724db40",
       "data/transactions/evm/137/gomez-0x5a2220d56f56/index.html":"2b8eeda36d766d23dcb42fc70de36bd25d4cb2b1",
    }
    need(set(legacy_nested)<=old_html and all(source[p][2]==oid for p,oid in legacy_nested.items()),
         "legacy-custody-html-retirement-set-drift")
    for path in old_html-{landing_old}-set(legacy_nested):
        need(sr(path).startswith(b"<!-- chisel-custody-directory-v1 -->"),
             "unreviewed-legacy-custody-html")
    old_digest_paths={"data/"+rel for rel in old_weekly}
    need(len(old_digest_paths)==84 and all(moved.get(p)==source[p] for p in old_digest_paths),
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
    need(source[landing][2]=="9178d84e7dc9f5de0d44e0d45055143cb236dc58" and
         source["data/transactions/index.html"][2]=="a10ce064c3d16fb4b95b4e815a3ce43703a7481b",
         "2023-custody-landing-changed")
    marker=b'<a href="transactions/index.html">Transactions</a>'
    nav=sr(landing)
    need(nav.count(marker)==1,"2023-custody-landing-link-changed")
    changes[landing]=nav.replace(marker,b'<a href="../index.html">Transaction directory</a>',1)
    writerpath=".github/workflows/archive-indexes.yml"
    need(source[writerpath][2]=="7d0ee25541442e708e873cb48a9b16726f08fe59","2023-writer-baseline-drift")
    templates=Path(__file__).resolve().parent
    changes[writerpath]=(templates/"archive_v2_2023_writer.yml").read_bytes()
    for filename,expected in [("archive_layout.py","9d82d71a44558938ef5104ac2e6d85736a053d52"),
                              ("refresh_v2_custody.py","74460c843068545c2fabd711f61e68478c552f25")]:
        blob=(templates/filename).read_bytes()
        need(hashlib.sha1(f"blob {len(blob)}\0".encode()+blob).hexdigest()==expected and filename not in moved,
             "2023-vendored-writer-source-drift")
        changes[filename]=blob
    # The old helper cannot build root custody. Preserve every V1 behavior
    # but fail closed if this historical helper is invoked on a V2 checkout.
    legacy="build_archive.py"
    need(source[legacy][2]=="11ff94ef552a9b67ef4591e181174365f0db54d2","2023-build-helper-baseline-drift")
    code=sr(legacy)
    anchor=b'ROOT = Path(__file__).resolve().parent\n'
    need(code.count(anchor)==1,"2023-build-helper-anchor-changed")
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
            build(root,output,"johnrigler/chisel_2023",tree)
        block=unique_json((output/"data/index/archive-v2/evm/137/41661/41661690.json").read_bytes())
        need(ANCHOR in block and (output/".nojekyll").is_file(),"renderer-anchor-not-found")
    finally:
        for k,old in prior.items():
            if old is None:os.environ.pop(k,None)
            else:os.environ[k]=old
    (state/"draft-identity.json").write_bytes(encode({"tree":tree,"source":OLD,"activationReady":False}))
    # The reviewed retirement and guarded workflow remain private until activation.
    print(json.dumps({"phase":"final-ref-verification"}),flush=True)
    need(public_tip(root,2023)==OLD and git(root,"status","--porcelain=v1","--untracked-files=normal")==initial,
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
        known.update({"legacy-retirement-set-drift","retained-reference-inventory-overflow","retained-legacy-weekly-link","retained-legacy-custody-landing-link","2023-custody-landing-changed","2023-writer-baseline-drift","2023-build-helper-baseline-drift","2023-vendored-writer-source-drift"})
        reason=str(e) if type(e) is ValueError and str(e) in known else type(e).__name__
        print(json.dumps({"status":"blocked","reason":reason,"published":False}),flush=True)
        raise SystemExit(2)
