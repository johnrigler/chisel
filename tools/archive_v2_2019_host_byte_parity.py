#!/usr/bin/env python3
"""Read-only host byte proof for 2019 Node parity; never executes Node or publishes."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_classify_2022 import git,private,require

PUBLIC="9c7f3d282c24b432f0b481839de59e9e1a349a5c"
STAGE="54be9f326a415c8e521ee006bf82b57d0ad5a8d9"
OLD="157aa8a77dd4e170f4960529e01a71589c4d027c"
NEW="7f74671575e716e965827b03428278f2c29b31e7"
CORE="5892bc6b1af27d0f55695a7df645509e22dec000"
PAGES=".github/workflows/pages.yml"
PAGES_BLOB="61902cee3e7a3ecc3e75f8ce4bd987b154cdd1c7"
PAGES_SHA="9dad055ba8aeac8eeb48caac491a1a3db569faf4246dbb92621271a858c2efc5"
HELPER="ee263f0f135433f4771a25ec5cb4bc581e99b6ab"
TOOLING={"tools/archive_browse.py","tools/archive_v2_pages.py","tools/test_archive_browse.py","tools/test_archive_v2_pages.py"}
INPUTS={
    "tests/evm-write.test.mjs":"9d8cfa18c3ab408a184861932a4cc1d91a835373",
    "tests/version-release.test.mjs":"2d9ea487917512a1fbcd4835c57c9d2301027f42",
    "js/chisel.evm.contracts.js":"b08dec698b9bb1f3a539acf81ed0f9502fdafd4c",
    "js/chisel.evm.write.js":"473883e313a33d6fec6e4e4e04c98dc80d4f0711",
    "js/chisel.evm.write.ui.js":"721d663ce6317675b41e46dcbc91bac7b59c5ce8",
    "js/chisel.version.js":"e04527256075ab9dffd411a3de9a81f57811bb72",
    "index.html":"b50be2b3d3d0ff64ad1700fef707d2ff52e44f2d",
    "js/app.js":"4fd029e793b10a02ad40d839b4340a04d488ceb1",
    "qrScan.html":"11208dc8aa6caf245bba543e45306bcc48f0794e",
    "evm.html":"bb7e30c75cf1e4c309a8b05ed662f66d5ca58f54",
}

def oid(b):return hashlib.sha1(f"blob {len(b)}\0".encode()+b).hexdigest()
def sha(b):return hashlib.sha256(b).hexdigest()
def body(path,cap):
    require(not path.is_symlink() and path.is_file() and path.stat().st_size<=cap,"nonregular-input")
    raw=path.read_bytes();require(len(raw)<=cap,"bounded-read");return raw
def identity(path,tree_id):
    private(path)
    d=json.loads(body(path/"draft-identity.json",1<<20))
    require(d["tree"]==tree_id and d["source"]==PUBLIC and d["stage"]==STAGE and d["activationReady"] is False,"draft-identity")
    r=path/"objects";require(r.is_dir() and not r.is_symlink(),"draft-object-store")
    return r
def tree(repo,ref):
    out={}
    raw=git(repo,"--no-replace-objects","ls-tree","-rz",ref)
    for line in raw.split(b"\0"):
        if not line:continue
        left,right=line.split(b"\t",1)
        mode,kind,h=left.decode().split()
        p=right.decode()
        require(p not in out and re.fullmatch("[0-9a-f]{40}",h),"invalid-git-tree")
        out[p]=(mode,kind,h)
    return out
def sameexcept(a,b,key):
    return {p for p in a.keys()|b.keys() if a.get(p)!=b.get(p)}=={key}

def run(a):
    old=identity(a.old_draft,OLD); new=identity(a.draft,NEW)
    a_chisel=a.chisel.resolve(strict=True)
    old_entries=tree(old,OLD);entries=tree(new,NEW)
    require(sameexcept(old_entries,entries,PAGES) and entries[PAGES]==("100644","blob",PAGES_BLOB),"not-pages-only-tree")
    pages=git(new,"--no-replace-objects","show",NEW+":"+PAGES)
    require(sha(pages)==PAGES_SHA and pages.count(b"node --test core/tests/evm-write.test.mjs core/tests/version-release.test.mjs")==1
            and pages.count(b"actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38")==1,"pages-node-ci-pin")
    cfg=json.loads(git(new,"--no-replace-objects","show",NEW+":archive.json"))["core"]
    require(cfg=={"repository":"johnrigler/chisel","ref":CORE,"version":"2.10.50","mode":"vendored"},"vendor-config-pin")
    vendor=a.draft/"core";require(vendor.is_dir() and not vendor.is_symlink(),"nonregular-vendor-root")
    # Execute only the exact, reviewed Python verifier already in pinned public
    # Chisel. Never run annual/sealed helper code, Node, or package setup.
    raw=git(a_chisel,"--no-replace-objects","show",CORE+":tools/archive_core.py")
    require(oid(raw)==HELPER,"verifier-source-pin")
    reviewed={"__name__":"archive_core_reviewed","__file__":"archive_core.py"}
    exec(compile(raw,"trusted-public-archive_core.py","exec"),reviewed)
    meta=reviewed["verify"](vendor,cfg)
    require(set(meta)=={"schema","ref","version","sha256"},"unexpected-release-manifest")
    released=body(vendor/"RELEASE.json",1<<20)
    require(entries["core/RELEASE.json"]==("100644","blob",oid(released)),"release-vs-draft")
    upstream=tree(a_chisel,CORE)
    expected={}
    for p,(mode,kind,h) in upstream.items():
        if (("/" not in p and (p in reviewed["ROOT_FILES"] or Path(p).suffix in reviewed["ROOT_SUFFIXES"]))
                or p in reviewed["TESTS"] or p in TOOLING or any(p.startswith(x+"/") for x in reviewed["DIRECTORIES"])):
            require(kind=="blob" and mode in ("100644","100755"),"unexpected-public-core-entry")
            expected[p]=h
    require(set(expected)==set(meta["sha256"])=={p[5:] for p in entries if p.startswith("core/") and p!="core/RELEASE.json"},
            "vendor-set-mismatch")
    require(all(expected.get(p)==h for p,h in INPUTS.items()),"node-proof-input-oid")
    for p,h in sorted(expected.items()):
        # Bound each trusted object; keep raw files in memory only for hashing.
        require(int(git(a_chisel,"--no-replace-objects","cat-file","-s",h))<=64*1024**2,"large-public-vendor-object")
        source=git(a_chisel,"--no-replace-objects","cat-file","blob",h)
        local=body(vendor/p,64*1024**2)
        require(entries["core/"+p]==("100644","blob",h) and oid(local)==h and local==source and sha(local)==meta["sha256"][p],
                "host-vendor-byte-mismatch")
    cohort=sha(b"".join(f"{p}\t{h}\n".encode() for p,h in sorted(INPUTS.items())))
    return {"status":"private-host-vendor-byte-proof","tree":NEW,"pagesOnlyDelta":True,"wholeVendorExact":True,
            "verifiedVendorFiles":len(expected),"nodeCohortFiles":len(INPUTS),"nodeCohortSha256":cohort,
            "productionPagesNode24Retained":True,"nodeRunOnHost":False,
            "productionPagesRunObserved":False,"published":False,"activationReady":False}

def main():
    p=argparse.ArgumentParser()
    for n in ("old-draft","draft","chisel"):p.add_argument("--"+n,required=True,type=Path)
    try:r=run(p.parse_args())
    except Exception as e:
        r={"status":"blocked-host-vendor-proof","reasonClass":type(e).__name__,"activationReady":False,"published":False}
        if type(e) is ValueError and re.fullmatch("[a-z-]+",str(e)):r["reason"]=str(e)
    print(json.dumps(r,sort_keys=True))
    return 0 if r["status"]=="private-host-vendor-byte-proof" else 2
if __name__=="__main__":sys.exit(main())
