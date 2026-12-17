#!/usr/bin/env python3
"""Restore the exact FileProxy service with annual writes still paused."""
import argparse
import base64
import hashlib
import json
import os
from pathlib import Path
import re
import signal
import sqlite3
import stat
import subprocess
import sys
import time
import urllib.parse
import urllib.request

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT,commands,gh,parse,private_state,inherited_worker,public_tip,require
from archive_v2_guard_2019 import locks,offline
from archive_v2_full_history_transport_2026 import reconcile,workflow_status,original_writer_shape
from archive_v2_public_closure_2026 import WRITERS,local_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard
from archive_v2_fileproxy_runtime_preflight import local_command,listener_pid,proc_owner,stat_identity,writer_inventory
from archive_v2_fileproxy_local_cohort import TARGET_FP,MARKER
from archive_v2_fileproxy_switch_preflight import UPDATED,ADDITIONAL_HELD,regular
from archive_v2_fileproxy_swap import ident,observed,event
from archive_v2_preserve import digest

PRIOR="3b58babb2c096ca55c0a72ab199a070ef44ca048"
FIRST_START="0e807bc1231a6103306cffa74055c44487020805"
LAUNCH_PROFILE="158fb094c31bbc444eee83ffbff7405aeb40e75c"
OWNER="archive-v2"
PORT=47799
VERSION="1.0.24"
SAMPLES=(
    ("bsv",2019,"566/566492","b742886801560f57b4dc824ce3a1719613d8b2d38530909fe988c1ca04cc82af",
     "d41b4dbdfe15ad4bd00aa81eacb6e8691851356e626c2fd360efe401aef31751"),
    ("mvc",2026,"202/202077","31d2c2200e80245eabd83df9a77896369b6d0893ff1c6d5fb39b728d06a48a6b",
     "e0d39178e2b3d4f59f7292a159f2b2df55ae7d7ca1515b800eb3aaf42dfde6e4"),
)

def read_json(base, path, query=None, limit=512*1024):
    url=base+path+(("?"+urllib.parse.urlencode(query)) if query else "")
    req=urllib.request.Request(url,headers={"Cache-Control":"no-cache","User-Agent":"Archive V2 service verification"})
    with urllib.request.build_opener(urllib.request.ProxyHandler({})).open(req,timeout=10) as r:
        require(r.status==200 and r.geturl()==url,"fileproxy-health-unexpected-route")
        raw=r.read(limit+1)
    require(len(raw)<=limit,"fileproxy-health-response-bounded")
    msg=parse(raw)
    require(isinstance(msg,dict) and msg.get("ok") is True,"fileproxy-health-missing-ok")
    return msg

def ping(base):
    r=read_json(base,"/ping",limit=64*1024)
    require(r.get("service")=="chisel-fileproxy" and
            (r.get("fileProxyVersion") or r.get("version"))==VERSION,"fileproxy-version-not-pinned")

def read_samples(base):
    ping(base)
    for coin,year,coords,tx,sha in SAMPLES:
        r=read_json(base,"/tx",{"coin":coin,"txid":tx,"native":"1"})
        require(r.get("format")=="native" and r.get("source")=="annual-sqlite" and r.get("txid")==tx and
                r.get("archiveRoot")==f"chisel_{year}" and str(r.get("archiveYear"))==str(year) and
                r.get("archivePathBase")=="root" and r.get("archivePath")==f"{coin}/{coords}/{tx}.tx" and
                r.get("metadata",{}).get("wireSha256")==sha and
                hashlib.sha256(base64.b64decode(r["wireBase64"],validate=True)).hexdigest()==sha,
                "fileproxy-native-capture-identity-mismatch")
    a=read_json(base,"/tx-index",{"source":"annual","year":"2026","limit":"1"})
    b=read_json(base,"/evm-local-catalog",{"chainId":"137","limit":"1"})
    require(a.get("catalogSource")=="annual-sqlite" and len(a.get("transactions",[]))==1 and
            str(a["transactions"][0].get("archiveYear"))=="2026","fileproxy-live-archive-list-mismatch")
    require(str(b.get("chainId"))=="137" and bool(b.get("transactions")),"fileproxy-live-polygon-list-mismatch")

def proc_signature(pid,argv,home):
    p=Path("/proc")/str(pid)
    return dict(pid=pid,start=stat_identity((p/"stat").read_text(),pid),
                uid=proc_owner(p),cwd=Path(os.readlink(p/"cwd")),argv=tuple(os.fsdecode(x)
                    for x in (p/"cmdline").read_bytes().split(b"\0") if x))

def verify_proc(pid,argv,home,prior=None):
    s=proc_signature(pid,argv,home)
    require(s["uid"]==(os.getuid(),)*4 and s["cwd"]==home and s["argv"]==tuple(argv) and
            (prior is None or prior==s["start"]),"fileproxy-process-identity-mismatch")
    return s["start"]

def run(a):
    state=private_state(a.state);root=private_state(a.dispatch_state);core=a.core.resolve(strict=True);g=commands(core)
    require(not any(state.iterdir()),"nonempty-fileproxy-start-state")
    require(g("rev-parse","HEAD:debug/archive-v2-fileproxy-local-production-switch-v1.ts").decode().strip()==PRIOR and
            g("rev-parse","HEAD:debug/archive-v2-fileproxy-launch-profile-v1.ts").decode().strip()==LAUNCH_PROFILE,
            "switch-or-launch-profile-receipt-drift")
    require(g("rev-parse","HEAD:debug/archive-v2-fileproxy-controlled-start-v1.ts").decode().strip()==FIRST_START,
            "prior-start-verification-receipt-drift")
    switched=private_state(root/"archive-v2-fileproxy-local-production-switch-v1")
    info=parse((switched/"local-switch-result.json").read_bytes())
    require(info.get("status")=="production-local-v2-roots-and-fileproxy-code-switched" and info.get("archiveRoots")==9 and
            info.get("catalogs")==9 and info.get("oldRootsPrivate") is True and info.get("serviceStarted") is False,
            "verified-local-switch-result-missing")
    pre=parse((switched/"rechecked/prepared-switch-proof.json").read_bytes())
    pool=private_state(Path(pre["pool"]))
    require(pool.parent==ROOT and pool.name.startswith(".archive-v2-prepared-local-"),"rollback-pool-not-private")
    transitions=parse((switched/"activation-plan.json").read_bytes())
    require(len(transitions)==19,"local-switch-plan-count-drift")
    for item in transitions:
        left=Path(item["active"]);right=Path(item["inactive"])
        require(left.parent==ROOT and pool in right.parents and observed(left,right,item["old"],item["new"])=="new",
                "active-local-path-identity-drift")
    home=Path.home().resolve(strict=True);control=private_state(home/".config/fileproxy");cfg=control/"config.json"
    require(regular(cfg),"fileproxy-existing-config-not-canonical")
    cfg_seal=digest(cfg)
    exe=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    require(exe==ROOT/"fileProxy/fp.py" and commands(exe.parent)("rev-parse","HEAD").decode().strip()==TARGET_FP and
            not commands(exe.parent)("status","--porcelain","--untracked-files=all").strip(),
            "fileproxy-installed-code-drift")
    worker=inherited_worker(root)
    env={"PATH":"/usr/bin:/bin","HOME":str(home),"LANG":"C.UTF-8","PYTHONDONTWRITEBYTECODE":"1"}
    argv=["/usr/bin/python3","-B",str(exe),"serve"]
    def ctl(action):
        args=["/usr/bin/python3","-B",str(exe),"archive-maintenance",action]
        if action!="status":args.extend(("--owner",OWNER,"--timeout","15"))
        proc=subprocess.run(args,env=env,cwd=home,capture_output=True,timeout=25,check=False)
        require(proc.returncode==0,"fileproxy-maintenance-command-failed")
        return parse(proc.stdout)
    with locks(control):
        base,_,bad=queue_snapshot(control)
        require(len(base)==3 and not bad and offline(),"fileproxy-start-offline-queue-gate")
        def fence(listener=0,started=None):
            if listener:
                require(started is not None and verify_proc(listener,argv,home,started)==started and
                        listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))==listener,
                        "fileproxy-live-fence-identity")
            require(inherited_worker(root)==worker and not any(writer_inventory(exe,listener).values()),
                    "fileproxy-start-writer-fence")
            queue_guard(control,base)
            require(all(public_tip(ROOT/f"chisel_{y}",y)==pin for y,pin in UPDATED.items()),"public-archive-ref-drift")
            workflow_status({n:"disabled_manually" for n in WRITERS},idle=False)
            for y,ids in ADDITIONAL_HELD.items():
                for i in ids:
                    require(parse(gh(f"repos/johnrigler/chisel_{y}/actions/workflows/{i}")).get("state")=="disabled_manually",
                            "prior-archive-workflow-released")
            reconcile(root,core);original_writer_shape(local_inventory(exact_service_pid=listener or None),held=True)
            if listener:
                require(verify_proc(listener,argv,home,started)==started,"fileproxy-live-fence-replaced")
        fence()
        roots=pre["archives"]
        require({row["year"] for row in roots}==set(UPDATED),"incomplete-switched-index-proof")
        for row in roots:
            y=row["year"];base_dir=ROOT/f"chisel_{y}";db=ROOT/f"chisel_{y}_transactions.sqlite3"
            require(commands(base_dir)("rev-parse","HEAD").decode().strip()==row["pin"]==UPDATED[y] and
                    parse((base_dir/"archive-layout.json").read_bytes())==MARKER and regular(db) and
                    digest(db)==row["dbSha256"],"live-archive-index-prerequisites-drift")
        existing=ctl("status").get("owner")
        if existing is not None:
            require(existing==OWNER,"archive-writes-held-by-another-owner")
            former=private_state(root/"archive-v2-fileproxy-controlled-start-v1")
            previous_events=former/"private-start-events.jsonl"
            require(regular(previous_events) and previous_events.stat().st_size<8192,
                    "archive-pause-previous-ownership-not-proven")
            proof=[parse(line) for line in previous_events.read_bytes().splitlines()]
            require(proof and proof[0].get("phase")=="paused-archive-writes" and
                    not any(e.get("phase")=="local-and-public-readback-verified" for e in proof) and offline(),
                    "prior-start-activation-state-not-inactive")
        pause=ctl("pause")
        require(pause.get("paused") is True and pause.get("owner")==OWNER and
                pause.get("writersDrainedAtCheck") is True,"fileproxy-writer-pause-not-ready")
        fd=os.open(control,os.O_RDONLY|os.O_DIRECTORY)
        try:os.fsync(fd)
        finally:os.close(fd)
        event(state/"private-start-events.jsonl",dict(phase="paused-archive-writes"))
        require(offline() and digest(cfg)==cfg_seal,"startup-race-or-config-drift")
        local="http://127.0.0.1:47799"; public="https://rigler.org/fileproxy"
        new=None; started=None; pidfd=None
        try:
            with (state/"fileproxy-service.private-log").open("xb") as output:
                new=subprocess.Popen(argv,cwd=home,env=env,stdin=subprocess.DEVNULL,stdout=output,
                                     stderr=subprocess.STDOUT,start_new_session=True,close_fds=True)
            if hasattr(os,"pidfd_open") and hasattr(signal,"pidfd_send_signal"):pidfd=os.pidfd_open(new.pid)
            started=verify_proc(new.pid,argv,home)
            event(state/"private-start-events.jsonl",dict(phase="spawned-exact-process",pid=new.pid,start=started))
            for _ in range(15):
                require(new.poll() is None,"fileproxy-started-process-exited")
                try:
                    ping(local);break
                except (OSError,ValueError):
                    time.sleep(0.5)
            else:raise ValueError("fileproxy-local-ping-not-ready")
            listener=listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))
            require(listener==new.pid and verify_proc(listener,argv,home,started)==started,"fileproxy-listener-not-new-process")
            read_samples(local)
            read_samples(public)
            require(ctl("status").get("owner")==OWNER and digest(cfg)==cfg_seal,"startup-config-or-write-pause-drift")
            event(state/"private-start-events.jsonl",dict(phase="both-health-readbacks-passed"))
            fence(listener,started)
            require(listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))==new.pid and
                    verify_proc(new.pid,argv,home,started)==started,"listener-identity-changed-during-final-check")
            (state/"active-fileproxy-identity.json").write_text(json.dumps(dict(pid=new.pid,start=started,
                    revision=TARGET_FP,configSha256=cfg_seal,owner=OWNER),sort_keys=True)+"\n")
            event(state/"private-start-events.jsonl",dict(phase="local-and-public-readback-verified",active=True))
        except Exception:
            if new is not None and new.poll() is None:
                if pidfd is not None:signal.pidfd_send_signal(pidfd,signal.SIGTERM)
                elif started is not None and verify_proc(new.pid,argv,home,started)==started:
                    os.kill(new.pid,signal.SIGTERM)
                new.wait(timeout=10)
            raise
        finally:
            if pidfd is not None:os.close(pidfd)
        print(json.dumps(dict(status="fileproxy-serving-verified-v2-with-writes-paused",targetRevision=TARGET_FP,
             version=VERSION,loopbackPing=True,publicPing=True,nativeSamplesVerified=len(SAMPLES),
             polygonReadbackVerified=True,annualListingVerified=True,paused=True,writersRestored=False),
             sort_keys=True),flush=True)
    return 0

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for key in ("state","core","dispatch-state"):p.add_argument("--"+key,type=Path,required=True)
    try:raise SystemExit(run(p.parse_args()))
    except (OSError,ValueError,KeyError,TypeError,AttributeError,sqlite3.Error,subprocess.SubprocessError) as exc:
        code=str(exc) if type(exc) is ValueError and re.fullmatch("[a-z0-9-]{2,85}",str(exc)) else type(exc).__name__
        print(json.dumps(dict(status="fileproxy-start-verification-held",reason=code,inspectPrivateProcessReceipt=True,
                              writersRestored=False),sort_keys=True),flush=True)
        raise SystemExit(2)
