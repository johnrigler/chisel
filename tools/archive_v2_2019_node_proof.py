#!/usr/bin/env python3
"""Verify the exact 2019 Node-parity draft and run only its two reviewed tests."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import sys

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_classify_2022 import digest, git, private, require

PUBLIC="9c7f3d282c24b432f0b481839de59e9e1a349a5c"
STAGE="54be9f326a415c8e521ee006bf82b57d0ad5a8d9"
CORE="5892bc6b1af27d0f55695a7df645509e22dec000"
PAGES="9dad055ba8aeac8eeb48caac491a1a3db569faf4246dbb92621271a858c2efc5"
HELPER="ee263f0f135433f4771a25ec5cb4bc581e99b6ab"
PINNED={
    "tests/evm-write.test.mjs":"9d8cfa18c3ab408a184861932a4cc1d91a835373",
    "tests/version-release.test.mjs":"2d9ea487917512a1fbcd4835c57c9d2301027f42",
}
INPUTS={
    "js/chisel.evm.contracts.js":"b08dec698b9bb1f3a539acf81ed0f9502fdafd4c",
    "js/chisel.evm.write.js":"473883e313a33d6fec6e4e4e04c98dc80d4f0711",
    "js/chisel.evm.write.ui.js":"721d663ce6317675b41e46dcbc91bac7b59c5ce8",
    "js/chisel.version.js":"e04527256075ab9dffd411a3de9a81f57811bb72",
    "index.html":"b50be2b3d3d0ff64ad1700fef707d2ff52e44f2d",
    "js/app.js":"4fd029e793b10a02ad40d839b4340a04d488ceb1",
    "qrScan.html":"11208dc8aa6caf245bba453e45306bcc48f0794e",
    "evm.html":"bb7e30c75cf1e4c309a8b05ed662f66d5ca58f54",
}
NODE_PATHS={"/usr/bin/node","/usr/local/bin/node"}
ENV={"PATH":"/usr/bin:/bin","LANG":"C.UTF-8","GIT_ALLOW_PROTOCOL":"","GIT_NO_LAZY_FETCH":"1",
     "GIT_OPTIONAL_LOCKS":"0","GIT_TERMINAL_PROMPT":"0","GIT_CONFIG_GLOBAL":"/dev/null",
     "GIT_CONFIG_NOSYSTEM":"1","PYTHONDONTWRITEBYTECODE":"1","CI":"1","NO_COLOR":"1"}

def oid(data):
    return hashlib.sha1(f"blob {len(data)}\0".encode()+data).hexdigest()
def tracked_file(path,limit):
    require(not path.is_symlink() and path.is_file() and path.stat().st_size<=limit,"unsafe-input-file")
    return path.read_bytes()
def pin_runtime(request,expected):
    require(str(request) in NODE_PATHS,"node-path-not-allowlisted")
    require(request.exists(),"node-runtime-not-installed")
    p=request.resolve(strict=True)
    require(p.is_relative_to(Path("/usr")),"node-not-system-runtime")
    own=set()
    for f in (request,p,*request.parents,*p.parents):
        if f in own:continue
        own.add(f);s=f.stat()
        require(s.st_uid==0 and not s.st_mode&0o022,"node-runtime-owner-or-mode")
    s=p.stat()
    require(stat.S_ISREG(s.st_mode) and os.access(p,os.X_OK) and 0<s.st_size<256*1024**2,"node-executable")
    before=digest(p)
    if expected:
        require(re.fullmatch("[0-9a-f]{64}",expected) and before==expected,"node-binary-pin")
    ver=subprocess.check_output([str(p),"--version"],env=ENV,stderr=subprocess.DEVNULL,timeout=15).decode().strip()
    require(re.fullmatch(r"v24\.[0-9]+\.[0-9]+",ver),"node-version-not-24")
    return p,ver,before

def proof(a):
    private(a.draft);private(a.state)
    draft=a.draft.resolve(strict=True);state=a.state.resolve(strict=True);core=a.chisel.resolve(strict=True)
    require(state!=draft and not state.is_relative_to(draft) and not state.is_relative_to(core),"unsafe-proof-state")
    record=json.loads(tracked_file(draft/"draft-identity.json",8192))
    tree=record["tree"]
    require(re.fullmatch("[0-9a-f]{40}",tree) and tree==a.tree and record["source"]==PUBLIC
            and record["stage"]==STAGE and record["activationReady"] is False,"draft-identity")
    store=draft/"objects"
    require(not store.is_symlink() and not (draft/"core").is_symlink(),"unexpected-draft-link")
    pages=git(store,"show",tree+":.github/workflows/pages.yml")
    require(hashlib.sha256(pages).hexdigest()==PAGES,"node-parity-pages-payload")
    raw=git(store,"show",tree+":archive.json")
    conf=json.loads(raw)
    require(conf["core"]=={"repository":"johnrigler/chisel","ref":CORE,"version":"2.10.50","mode":"vendored"},
            "archive-vendor-config")
    helper=core/"tools/archive_core.py"
    require(helper.resolve()==helper and oid(tracked_file(helper,256*1024))==HELPER and
            oid(git(core,"show",CORE+":tools/archive_core.py"))==HELPER,"reviewed-verifier-drift")
    pin,version,node_sha=pin_runtime(a.node,a.expected_node_sha)
    cfg=state/"archive.json"
    fd=os.open(cfg,os.O_WRONLY|os.O_CREAT|os.O_EXCL|os.O_NOFOLLOW,0o600)
    with os.fdopen(fd,"wb") as out:out.write(raw)
    subprocess.run([sys.executable,"-B","-I",str(helper),"verify",str(draft/"core"),str(cfg)],
                   cwd=state,env=ENV,check=True,capture_output=True,timeout=120)
    # Snapshot inventory verification above guards all reviewed files;
    # these exact executable test bodies and their dependencies additionally
    # match trusted public Git objects and the exact annual draft object.
    for p,expected_oid in {**PINNED,**INPUTS}.items():
        official=git(core,"show",CORE+":"+p)
        require(oid(official)==expected_oid and
                official==git(store,"show",tree+":core/"+p) and
                official==tracked_file(draft/"core"/p,8*1024**2),"pinned-test-input")
    cmd=[str(pin),"--test","core/tests/evm-write.test.mjs","core/tests/version-release.test.mjs"]
    run=subprocess.run(cmd,cwd=draft,env=ENV,check=True,capture_output=True,timeout=180)
    log=run.stdout.decode("utf-8")
    def statline(k):
        m=re.findall(r"(?m)^(?:#|ℹ)\s+"+k+r"\s+(\d+)[ \t]*$",log)
        require(len(m)==1,"node-test-unavailable-summary")
        return int(m[0])
    tests=statline("tests")
    require(tests==16 and statline("pass")==tests and statline("fail")==0 and statline("cancelled")==0
            and statline("skipped")==0 and statline("todo")==0,"node-test-incomplete")
    require(digest(pin)==node_sha and
            cfg.read_bytes()==raw and git(store,"show",tree+":archive.json")==raw,"verification-input-drift")
    return {"status":"private-node-parity-verified","source":PUBLIC,"tree":tree,"nodeVersion":version,
            "nodeSha256":node_sha,"tests":tests,"vendorVerified":True,"exactNodePair":True,
            "downloadedDependencies":False,"published":False,"activationReady":False}

def main():
    p=argparse.ArgumentParser()
    for n in ("draft","state","chisel"):p.add_argument("--"+n,required=True,type=Path)
    p.add_argument("--tree",required=True)
    p.add_argument("--node",type=Path,default=Path("/usr/bin/node"))
    p.add_argument("--expected-node-sha")
    try:r=proof(p.parse_args())
    except Exception as e:
        r={"status":"blocked-private-node-proof","reasonClass":type(e).__name__,"published":False,"activationReady":False}
        if type(e) is ValueError and re.fullmatch("[a-z-]+",str(e)):r["reason"]=str(e)
    print(json.dumps(r,sort_keys=True))
    return 0 if r["status"]=="private-node-parity-verified" else 2
if __name__=="__main__":sys.exit(main())
