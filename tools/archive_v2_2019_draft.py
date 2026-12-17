#!/usr/bin/env python3
"""Rehearse exact 2019 root archive in owner scratch; never publish."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_classify_2022 import require, private, git, tree, tree_digest
from archive_v2_2019_derived import prepare_overlay, ANCHOR, AN
from archive_v2_2019_workflows import add_vendored_renderer
from archive_v2_2019_sealed import review_sealed
import archive_core
from archive_weekly import encode, prepare
from refresh_v2_custody import annotate_rows

ROOT_REF="9c7f3d282c24b432f0b481839de59e9e1a349a5c"
DATA_TREE="54be9f326a415c8e521ee006bf82b57d0ad5a8d9"
DATA_SHA="3a814c2fed77b148ca3fd0e60365d5d3424b5feb66a468c2cfff11449b2c32e0"
CORE="5892bc6b1af27d0f55695a7df645509e22dec000"
OLD_HEX=f"data/transactions/bsv/{ANCHOR}.hex"
MARKER={"schema":"chisel-archive-layout-v2","pathBase":"root"}

def index(repo, entries, remove):
    buf=bytearray()
    for p in sorted(remove):buf+=f"0 {'0'*40}\t{p}\0".encode()
    for p,(mode,kind,oid) in sorted(entries.items()):
        require(kind=="blob" and re.fullmatch("[0-9a-f]{40}",oid),"unsafe-object-type")
        buf+=f"{mode} {oid}\t{p}\0".encode()
    git(repo,"update-index","-z","--index-info",data=bytes(buf))
    return git(repo,"write-tree").decode().strip()

def oid(b):
    return hashlib.sha1(f"blob {len(b)}\0".encode()+b).hexdigest()

def run(a):
    for n,v in {"GIT_ALLOW_PROTOCOL":"","GIT_NO_LAZY_FETCH":"1","GIT_OPTIONAL_LOCKS":"0","GIT_TERMINAL_PROMPT":"0",
                "GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_NOSYSTEM":"1","PYTHONDONTWRITEBYTECODE":"1"}.items():os.environ[n]=v
    private(a.state)
    app=a.core.resolve(strict=True); archive=a.archive.resolve(strict=True); state=a.state.resolve(strict=True)
    require(archive.name=="chisel_2019" and not state.is_relative_to(archive) and not state.is_relative_to(app),"unsafe-root")
    require(Path(git(archive,"rev-parse","--show-toplevel").decode().strip())==archive,"unexpected-checkout")
    origin=git(archive,"remote","get-url","origin").decode().strip()
    require(origin in {url+s for url in ("https://github.com/johnrigler/chisel_2019","git@github.com:johnrigler/chisel_2019",
             "ssh://git@github.com/johnrigler/chisel_2019") for s in ("",".git")},"unexpected-origin")
    before=git(archive,"rev-parse","HEAD")
    repo=state/"objects";repo.mkdir(mode=0o700)
    git(repo,"init","-q","--template=")
    objects=Path(git(archive,"rev-parse","--path-format=absolute","--git-path","objects").decode().strip())
    require(objects.resolve()==objects and objects.is_dir() and "\n" not in str(objects),"invalid-object-store")
    (repo/".git/objects/info/alternates").write_text(str(objects)+"\n")
    source=tree(repo,ROOT_REF); require(len(source)==47627,"source-entry-count")
    def read(p):
        mode,typ,h=source[p];require((mode,typ)==("100644","blob"),"unsupported-input-mode")
        require(int(git(repo,"cat-file","-s",h))<=70*1024**2,"large-input")
        raw=git(repo,"cat-file","blob",h);require(oid(raw)==h,"blob-proof")
        return raw
    doc=json.loads(read("data/index/portal.index.json"))
    additions={}; moves={}
    for r in doc["transactions"]:
        tid=r["txid"];h=r["summary"]["blockHeight"];old="data/"+r["rawPath"]
        require(re.fullmatch("data/transactions/bsv/(?:[0-9a-f]{2}/)?[0-9a-f]{64}[.]json",old)
                and old.endswith("/"+tid+".json") and old not in moves and type(h) is int and h>0,"stage-row")
        new=f"bsv/{h//1000}/{h}/{tid}.json";require(new not in additions,"stage-collision")
        moves[old]=new;additions[new]=source[old]
    native=bytes.fromhex(read(OLD_HEX).decode("ascii").strip())
    require(len(native)==17360 and hashlib.sha256(hashlib.sha256(native).digest()).digest()[::-1].hex()==ANCHOR and
        hashlib.sha256(native).hexdigest()=="d41b4dbdfe15ad4bd00aa81eacb6e8691851356e626c2fd360efe401aef31751","native-proof")
    h=git(repo,"hash-object","-w","--stdin",data=native).decode().strip()
    require(h=="793f76729f9694a72d26f5a58372f3eb8f8d13f7","native-blob-proof")
    additions[AN+".tx"]=("100644","blob",h)
    html={p for p in source if p.startswith("data/transactions/") and p.endswith(".html")}
    require(len(html)==279 and all(read(p).startswith(b"<!-- chisel-custody-directory-v1 -->") for p in html),
            "unreviewed-old-html")
    retirement=set(moves)|html|{OLD_HEX}
    require({p for p in source if p.startswith("data/transactions/")}==retirement,"unreviewed-legacy-path")
    git(repo,"read-tree",ROOT_REF);st=index(repo,additions,retirement);stage=tree(repo,st)
    require(st==DATA_TREE and tree_digest(stage)==DATA_SHA,"stage-proof")
    workspace=state/"chisel_2019"
    change,retired_indexes,stats=prepare_overlay(source,stage,read,workspace,encode,prepare,annotate_rows)
    vendor=state/"core"
    cfg=json.loads(read("archive.json"))
    require(cfg["catalog"]["transactions"]=="data/transactions/","archive-config")
    cfg["core"].update(add_vendored_renderer(app,CORE,vendor,git,archive_core))
    cfg["catalog"]["transactions"]="./"
    change.update({"archive-layout.json":encode(MARKER),"archive.json":encode(cfg)})
    overlay_dir=Path(__file__).resolve().parent
    expected_originals={"pages.yml":"4816fd18cab843fe5b23b4b92b89f4927e978b7a",
       "archive-indexes.yml":"271976394ecc1fae47f396552023e696db31ac0a","refresh-weekly.yml":"6200904b9964c896926f7429e3e8ed1f02492dba"}
    workflow_sha256={"pages.yml":"9dad055ba8aeac8eeb48caac491a1a3db569faf4246dbb92621271a858c2efc5",
         "archive-indexes.yml":"b582419885db7c81db8dd9fb2cfa2c576ec64c9fb6401016f1360646c9f405d6",
         "refresh-weekly.yml":"26dec9eaca48390be73af03bf393c23a09441dd8278222b93def9354b09d4bcb"}
    for name,h in expected_originals.items():
        path=f".github/workflows/{name}"
        require(source[path][2]==h,"workflow-baseline")
        payload=(overlay_dir/f"archive_v2_2019_{name}").read_bytes()
        require(hashlib.sha256(payload).hexdigest()==workflow_sha256[name],"reviewed-workflow-overlay-drift")
        change[path]=payload
    for p,h in {"archive_layout.py":"9d82d71a44558938ef5104ac2e6d85736a053d52",
                "refresh_v2_custody.py":"74460c843068545c2fabd711f61e68478c552f25",
                "archive_core.py":"ee263f0f135433f4771a25ec5cb4bc581e99b6ab"}.items():
        b=(overlay_dir/p).read_bytes();require(oid(b)==h and p not in source,"local-helper-proof");change[p]=b
    legacy=read("build_archive.py"); token=b"ROOT = Path(__file__).resolve().parent\n"
    require(source["build_archive.py"][2]=="c52a90c1ed7d5504839044e94964af0e8854d07a" and legacy.count(token)==1,"legacy-builder-proof")
    change["build_archive.py"]=legacy.replace(token,token+b'''if (ROOT / "archive-layout.json").exists() or (ROOT / "archive-layout.json").is_symlink():
    from archive_core import verify
    cfg = json.loads((ROOT / "archive.json").read_text())
    core = Path(sys.argv[1]).resolve()
    if core != (ROOT / "core").resolve():
        raise SystemExit("Use the archive's committed core directory.")
    verify(core, cfg["core"])
    env = dict(__import__("os").environ, PYTHONDONTWRITEBYTECODE="1")
    raise SystemExit(subprocess.call([sys.executable, str(core / "tools/archive_browse.py"), str(ROOT),
        sys.argv[2], "johnrigler/chisel_2019", "--portable"], env=env))
''',1)
    for f in vendor.rglob("*"):
        if f.is_file():change["core/"+f.relative_to(vendor).as_posix()]=f.read_bytes()
    require(not set(change)&set(additions) and not any(p.startswith(("data/artifacts/","curated/","chisel_data/")) for p in change),"overlay-custody-scope")
    additions2={p:("100644","blob",git(repo,"hash-object","-w","--stdin",data=b).decode().strip()) for p,b in sorted(change.items())}
    final=index(repo,additions2,retired_indexes)
    expected={p:v for p,v in stage.items() if p not in retired_indexes};expected.update(additions2)
    require(tree(repo,final)==expected,"overlay-tree-proof")
    sealed=review_sealed(archive,a.sealed,source,expected,moves,state) if a.sealed else {"sealedReviewed":False}
    # Exercise the actual annual-owned Python renderer; synthetic HEAD exists only within scratch.
    for k,v in {"user.name":"Archive V2 rehearsal","user.email":"archive-v2@example.invalid"}.items():
        git(repo,"config",k,v)
    c=git(repo,"commit-tree",final,"-p",ROOT_REF,"-m","2019 Archive V2 private rehearsal").decode().strip()
    git(repo,"update-ref","HEAD",c)
    for n in ("test_archive_browse.py","test_archive_v2_pages.py"):
        subprocess.run([sys.executable,"-B",str(vendor/"tools"/n),"-v"],check=True,capture_output=True,timeout=180)
    subprocess.run([sys.executable,"-B",str(vendor/"tools/archive_browse.py"),str(repo),str(state/"site"),
                    "johnrigler/chisel_2019"],check=True,capture_output=True,timeout=240)
    base=state/"site/data/index/archive-v2"
    blocks=json.loads((base/"networks.json").read_bytes())
    anchor=json.loads((base/"bsv/566/566492.json").read_bytes())
    require(len(blocks["bsv"])==2401 and anchor[ANCHOR]==3,"rendered-anchor")
    require(before==git(archive,"rev-parse","HEAD"),"archive-head-changed")
    result={"status":"private-draft-verified","source":ROOT_REF,"stage":DATA_TREE,"tree":final,
            "treeManifestSha256":tree_digest(expected),"blocks":2401,"nativeAndJSON":True,"vendoredVerified":True,
            "activationReady":False,"published":False,**stats,**sealed}
    with (state/"draft-identity.json").open("xb") as f:f.write(encode(result))
    return result

def main():
    p=argparse.ArgumentParser()
    for n in ("archive","core","state"):p.add_argument("--"+n,required=True,type=Path)
    g=p.add_mutually_exclusive_group(required=True)
    g.add_argument("--sealed",type=Path);g.add_argument("--public-only",action="store_true")
    try:r=run(p.parse_args())
    except Exception as e:
        r={"status":"blocked-private-draft","published":False,"reasonClass":type(e).__name__}
        if type(e) is ValueError and re.fullmatch("[a-z-]+",str(e)):r["reason"]=str(e)
    print(json.dumps(r,sort_keys=True))
    return 0 if r["status"]=="private-draft-verified" else 2
if __name__=="__main__":sys.exit(main())
