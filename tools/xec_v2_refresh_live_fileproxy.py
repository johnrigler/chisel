#!/usr/bin/env python3
"""Refresh only live 2026 to the proven public XEC commit and rebuild its catalog."""
import argparse
from contextlib import contextmanager
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import sqlite3
import subprocess
import sys

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT,commands,inherited_worker,parse,private_state,require
from archive_v2_guard_2019 import locks
from archive_v2_fileproxy_switch_preflight import TARGET_FP,regular
from archive_v2_preserve import digest
from archive_v2_fileproxy_controlled_start_v2 import verify_proc,read_json,ping
from archive_v2_fileproxy_runtime_preflight import local_command,listener_pid,writer_inventory
from archive_v2_continue_production_2026 import bounded_private

PUBLICATION = "88ce20b6ad7b5fc53b52298636a320b63f8a4732"
BASE = "879901ba0637c8a61d4e23bf6ba5934b07cc4007"
TARGET = "8162f2739b866d608426a616702ea86b27e9b3a2"
URL = "https://github.com/johnrigler/chisel_2026.git"
SAMPLE = "065d55b4101f7dcf360056844d1e7c2cfdd7792ad28e5a5b04f84753ba66cfcb"
MARKER={"pathBase":"root","schema":"chisel-archive-layout-v2"}

def result(c):
    p="debug/xec-communication-001-v2-publication-v1.ts"
    require(c("rev-parse","HEAD:"+p).decode().strip()==PUBLICATION,"publication-receipt-drift")
    raw=c("show","HEAD:"+p)
    require(b"CHISEL ARCHIVE STAGE EXIT CODE=0" in raw,"publication-not-successful")
    outcome=[parse(l) for l in raw.splitlines() if l.startswith(b"{")]
    value=outcome[-1]
    require(value["status"]=="published-on-github" and value["revision"]==TARGET and value["base"]==BASE and
            value["nativeCaptures"]==10 and value["newCustodyFiles"]==20 and len(value["wireSha256"])==10 and
            SAMPLE in value["wireSha256"] and all(re.fullmatch("[0-9a-f]{64}",k) and re.fullmatch("[0-9a-f]{64}",v)
                for k,v in value["wireSha256"].items()),"wrong-publication-result")
    return value["wireSha256"]

def read_sample(base,proof):
    import base64
    ping(base)
    v=read_json(base,"/tx",{"coin":"xec","txid":SAMPLE,"native":"1"})
    raw=base64.b64decode(v["wireBase64"],validate=True)
    require(v.get("source")=="annual-sqlite" and str(v.get("archiveYear"))=="2026" and
            v.get("archiveRoot")=="chisel_2026" and v.get("archivePathBase")=="root" and
            v.get("format")=="native" and v.get("txid")==SAMPLE and
            v.get("archivePath")==f"xec/962/962602/{SAMPLE}.tx" and v.get("metadata",{}).get("wireSha256")==proof[SAMPLE] and
            hashlib.sha256(raw).hexdigest()==proof[SAMPLE] and
            hashlib.sha256(hashlib.sha256(raw).digest()).digest()[::-1].hex()==SAMPLE,"live-xec-native-not-exact")

def run(a):
    core=a.core.resolve(strict=True);state=private_state(a.state);dispatch=private_state(a.dispatch_state)
    inherited_worker(dispatch); require(not any(state.iterdir()),"existing-index-refresh-state")
    proofs=result(commands(core))
    home=Path.home().resolve(strict=True); control=private_state(home/".config/fileproxy")
    fp=ROOT/"fileProxy"; exe=fp/"fp.py"; annual=ROOT/"chisel_2026"; g=commands(annual)
    require(annual.resolve(strict=True)==annual and fp.resolve(strict=True)==fp and
            commands(fp)("rev-parse","HEAD").decode().strip()==TARGET_FP and
            not commands(fp)("status","--porcelain","--untracked-files=no") and
            g("branch","--show-current").strip()==b"main","active-path-or-code-drift")
    start=private_state(dispatch/"archive-v2-fileproxy-controlled-start-v2")
    recent=parse(bounded_private(start/"active-fileproxy-identity.json",8192))
    cfg=control/"config.json"
    require(recent["revision"]==TARGET_FP and regular(cfg) and digest(cfg)==recent["configSha256"],
            "fileproxy-config-or-start-pin-drift")
    pid=recent["pid"]; tick=recent["start"]
    def same_listener():
        argv=["/usr/bin/python3","-B",str(exe),"serve"]
        require(listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))==pid and
                verify_proc(pid,argv,home,tick)==tick,"fileproxy-listener-drift")
    same_listener()
    require(g("remote","get-url","origin").decode().strip() in
            (URL,URL.removesuffix(".git"),"git@github.com:johnrigler/chisel_2026.git","git@github.com:johnrigler/chisel_2026"),
            "archive-origin-drift")
    public=g("ls-remote","--exit-code",URL,"refs/heads/main").decode().split()[0]
    require(public==TARGET,"public-archive-tip-changed")
    # Fetch only reviewed public Git objects; no change to a branch/ref from this fetch.
    g("fetch","--no-tags","--no-write-fetch-head",URL,TARGET,timeout=250)
    require(g("rev-parse",TARGET+"^").decode().strip()==BASE and parse(g("show",TARGET+":archive-layout.json"))==MARKER,
            "published-archive-ancestry-drift")
    sys.path.insert(0,str(fp))
    from fileproxy.archive_maintenance import _private_fd, _owner, LOCK
    from fileproxy.archive_audit import transaction_catalog_path
    dbpath=transaction_catalog_path(annual)
    require(dbpath==ROOT/"chisel_2026_transactions.sqlite3" and dbpath.is_file() and not dbpath.is_symlink(),
            "active-catalog-location-drift")
    with locks(control):
        fd=_private_fd(control/LOCK,os.O_RDWR)
        try:
            fcntl.flock(fd,fcntl.LOCK_EX|fcntl.LOCK_NB)
            require(_owner(control) is None and not any(writer_inventory(exe,pid).values()),"existing-writer-or-pause")
            same_listener()
            old=g("rev-parse","HEAD").decode().strip()
            dirty=g("status","--porcelain=v1","--untracked-files=all").decode().splitlines()
            require(all(x=="?? transactions.sqlite3" for x in dirty) and old in (BASE,TARGET) and
                    parse((annual/"archive-layout.json").read_bytes())==MARKER,"local-archive-not-clean-or-pinned")
            (state/"preflight.json").write_text(json.dumps({"source":old,"target":TARGET})+"\n")
            if old!=TARGET:
                g("merge","--ff-only",TARGET,timeout=200)
            require(g("rev-parse","HEAD").decode().strip()==TARGET and
                    all(x=="?? transactions.sqlite3" for x in g("status","--porcelain=v1","--untracked-files=all").decode().splitlines()),
                    "archive-merge-not-clean")
            cmd=["/usr/bin/python3","-B",str(exe),"archive-build","chisel_2026"]
            env={"PATH":"/usr/bin:/bin","HOME":str(home),"LANG":"C.UTF-8","PYTHONDONTWRITEBYTECODE":"1"}
            job=subprocess.run(cmd,cwd=home,env=env,capture_output=True,check=False,timeout=620)
            require(job.returncode==0,"archive-build-failed-prior-index-left-active")
            a_=parse(job.stdout)["archives"][0]
            require(a_["root"]=="chisel_2026" and a_["rejected_files"]==0 and a_["metadata_conflicts"]==0,
                    "archive-build-not-exact")
            with sqlite3.connect(dbpath.resolve().as_uri()+"?mode=ro",uri=True) as db:
                proof_count=0
                for key in proofs:
                    rows=db.execute("SELECT raw_path FROM copies WHERE currency='ecash' AND chain_id=0 AND txid=?",
                                    (bytes.fromhex(key),)).fetchall()
                    require(sum(x[0].endswith("/"+key+".tx") for x in rows)==1,"xec-native-missing-from-catalog")
                    proof_count+=1
            same_listener()
            print(json.dumps({"status":"local-catalog-verified","revision":TARGET,"nativeXecRecords":proof_count,
                              "requestsToChainProvider":0,"sameFileProxyProcess":True}),flush=True)
        finally:
            os.close(fd)
    read_sample("http://127.0.0.1:47799",proofs)
    read_sample("https://rigler.org/fileproxy",proofs)
    print(json.dumps({"status":"native-xec-live-on-fileproxy","checkedPublicAndLocal":True,"proofCount":10,
                      "revision":TARGET}),flush=True)

def main():
    p=argparse.ArgumentParser()
    for n in ("core","state","dispatch-state"):p.add_argument("--"+n,type=Path,required=True)
    try:run(p.parse_args())
    except (OSError,ValueError,subprocess.SubprocessError,KeyError,TypeError,IndexError) as e:
        why=str(e)
        print(json.dumps({"status":"not-fully-verified",
                          "reason":why if type(e) is ValueError and re.fullmatch("[a-z0-9-]{3,90}",why) else type(e).__name__}),
              flush=True)
        return 2
    return 0
if __name__=="__main__":sys.exit(main())
