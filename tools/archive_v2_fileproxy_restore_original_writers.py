#!/usr/bin/env python3
"""Restore only the exact archive writers previously held for Archive V2."""
import argparse
import json
import os
from pathlib import Path
import re
import sqlite3
import subprocess
import sys

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT,commands,gh,parse,private_state,inherited_worker,public_tip,require
from archive_v2_guard_2019 import locks
from archive_v2_full_history_transport_2026 import reconcile,original_writer_shape
from archive_v2_continue_production_2026 import bounded_private,get_cron,cron_patch
from archive_v2_public_closure_2026 import local_inventory,WRITERS,STATUSES
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard
from archive_v2_fileproxy_runtime_preflight import local_command,listener_pid,writer_inventory
from archive_v2_fileproxy_switch_preflight import UPDATED,TARGET_FP,regular
from archive_v2_fileproxy_controlled_start_v2 import verify_proc,read_samples,ping,OWNER
from archive_v2_fileproxy_swap import event,syncdir
from archive_v2_preserve import digest

START="60779f9ff12b8ee28c0d1a2619200ab63be7477d"
NOTES={
    "archive-v2-2019-runtime-guard-v1.ts":"c661e50172ce4b2a6fea4155e80eabde2ba9544b",
    "archive-v2-2022-bsv-only-production-publish-v1.ts":"4c2e527de5732200d6f751b85721587e9d1ca948",
    "archive-v2-2026-isolated-public-closure-v1.ts":"4a824cac92206b8c6e2dc0c73b2a038710420a19",
}
WRITER_PATHS={2019:{449390796:".github/workflows/archive-indexes.yml",449390856:".github/workflows/refresh-weekly.yml"},
              2022:{449390842:".github/workflows/archive-indexes.yml",449390876:".github/workflows/refresh-weekly.yml"},
              2026:WRITERS}

def utc_receipt(core,name):
    return [parse(b) for b in (core/"debug"/name).read_bytes().splitlines() if b.startswith(b"{")]

def original_states(core, root):
    g=commands(core)
    for name,sha in NOTES.items():
        require(g("rev-parse","HEAD:debug/"+name).decode().strip()==sha,"original-writer-proof-pin-drift")
    rows=utc_receipt(core,"archive-v2-2019-runtime-guard-v1.ts")
    require(any(x.get("annualWriters")=={str(n):"active" for n in WRITER_PATHS[2019]} and x.get("bothWritersIdle")
                for x in rows),"original-2019-writers-not-proven")
    proof=private_state(root/"archive-v2-2022-bsv-only-production-publish-v1")
    rows=[parse(x) for x in bounded_private(proof/"transitions.jsonl",1024*64).splitlines()]
    require(rows and rows[0].get("event")=="verified-before-writer-hold" and
            [r.get("writer") for r in rows if r.get("event")=="writer-disable-acknowledged"]==list(WRITER_PATHS[2022]),
            "original-2022-writers-not-proven")
    rows=utc_receipt(core,"archive-v2-2026-isolated-public-closure-v1.ts")
    require(any({r["id"]:r["state"] for r in x.get("workflow",[])}=={i:"active" for i in WRITERS}
       and x.get("local",{}).get("scheduledClasses")=={"chisel-dispatcher":1,"mogwai-address-scan":1} for x in rows),
            "original-2026-writers-not-proven")

def path_current_status(y,num,path):
    ep=f"repos/johnrigler/chisel_{y}/actions/workflows/{num}"
    reply=parse(gh(ep))
    require(reply.get("id")==num and reply.get("path")==path,"writer-id-or-path-drift")
    return ep,reply["state"]

def run(a):
    state=private_state(a.state);root=private_state(a.dispatch_state);core=a.core.resolve(strict=True);cg=commands(core)
    require(not any(state.iterdir()),"nonempty-writer-restore-state")
    require(cg("rev-parse","HEAD:debug/archive-v2-fileproxy-controlled-start-v2.ts").decode().strip()==START,
            "verified-fileproxy-start-receipt-drift")
    start=private_state(root/"archive-v2-fileproxy-controlled-start-v2")
    info=parse(bounded_private(start/"active-fileproxy-identity.json",8192))
    require(info.get("revision")==TARGET_FP and info.get("owner")==OWNER and type(info.get("pid")) is int and
            info["pid"]>1 and isinstance(info.get("start"),str) and info["start"].isdigit(),
            "active-fileproxy-service-receipt-shape")
    pid=info["pid"]; started=info["start"]
    original_states(core,root)
    cron_source=(core/"debug/address-scan.sh").resolve(strict=True)
    require(cron_source==core/"debug/address-scan.sh" and
            cg("hash-object",str(cron_source)).strip()==cg("rev-parse","HEAD:debug/address-scan.sh").strip(),
            "address-scan-wrapper-drift")
    hold=private_state(root/"archive-v2-2026-guarded-production-publish-v1")
    original=bounded_private(hold/"operator-cron-original",262144)
    paused=bounded_private(hold/"operator-cron-paused",262144)
    require(cron_patch(original,cron_source)==paused and get_cron()==paused,"held-cron-exact-bytes-changed")
    home=Path.home().resolve(strict=True);control=private_state(home/".config/fileproxy");cfg=control/"config.json"
    exe=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    require(exe==ROOT/"fileProxy/fp.py" and commands(exe.parent)("rev-parse","HEAD").decode().strip()==TARGET_FP and
            regular(cfg) and digest(cfg)==info["configSha256"],"fileproxy-launch-config-or-revision-drift")
    argv=["/usr/bin/python3","-B",str(exe),"serve"]
    env={"PATH":"/usr/bin:/bin","HOME":str(home),"LANG":"C.UTF-8","PYTHONDONTWRITEBYTECODE":"1"}
    worker=inherited_worker(root);journal=state/"private-writer-restoration-events.jsonl"
    local="http://127.0.0.1:47799";public="https://rigler.org/fileproxy"
    def fileproxy_identity():
        require(inherited_worker(root)==worker and
                listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))==pid and
                verify_proc(pid,argv,home,started)==started,"fileproxy-active-listener-drift")
    def write_gate(action):
        cmd=["/usr/bin/python3","-B",str(exe),"archive-maintenance",action]
        if action=="resume":cmd.extend(("--owner",OWNER,"--timeout","20"))
        p=subprocess.run(cmd,cwd=home,env=env,capture_output=True,check=False,timeout=28)
        require(p.returncode==0,"fileproxy-maintenance-op-failed")
        return parse(p.stdout)
    with locks(control):
        fileproxy_identity()
        base,_,bad=queue_snapshot(control)
        require(len(base)==3 and not bad and
                not any(writer_inventory(exe,pid).values()),"writer-restore-runtime-not-quiet")
        original_writer_shape(local_inventory(exact_service_pid=pid),held=True)
        reconcile(root,core)
        queue_guard(control,base)
        read_samples(local);read_samples(public)
        require(write_gate("status").get("owner")==OWNER and
                all(public_tip(ROOT/f"chisel_{y}",y)==p for y,p in UPDATED.items()),"writer-restore-pins-or-pause-drift")
        for y,d in WRITER_PATHS.items():
            for num,path in d.items():
                ep,st=path_current_status(y,num,path)
                require(st=="disabled_manually" and all(parse(gh(f"{ep}/runs?status={s}&per_page=1"))["total_count"]==0
                        for s in STATUSES),"writer-not-held-idle")
        event(journal,dict(phase="verified-eight-original-writers-and-single-host-cron",count=8))
        # No workflow dispatch. Resume only the exact originals after current health/readbacks.
        for y,d in WRITER_PATHS.items():
            for num,path in d.items():
                fileproxy_identity()
                require(get_cron()==paused,"cron-changed-during-writer-restore")
                ep,st=path_current_status(y,num,path)
                require(st=="disabled_manually","writer-state-changed-during-restore")
                event(journal,dict(phase="begin-enable-previously-active-workflow",year=y,workflow=num))
                gh(ep+"/enable","PUT")
                require(path_current_status(y,num,path)[1]=="active","workflow-resumption-not-confirmed")
                event(journal,dict(phase="previously-active-workflow-restored",year=y,workflow=num))
        fileproxy_identity()
        require(get_cron()==paused and write_gate("status").get("owner")==OWNER,"fileproxy-hold-owner-or-cron-drift")
        event(journal,dict(phase="begin-resume-own-fileproxy-writes"))
        r=write_gate("resume")
        require(r.get("paused") is False and r.get("owner") is None,"fileproxy-resume-not-confirmed")
        syncdir(control)
        event(journal,dict(phase="own-fileproxy-writes-resumed"))
        require(get_cron()==paused and cron_patch(original,cron_source)==paused,"original-cron-is-not-sole-approved-change")
        event(journal,dict(phase="begin-restore-exact-original-address-scan-cron"))
        p=subprocess.run(["crontab","-"],input=original,capture_output=True,timeout=12,check=False)
        require(p.returncode==0 and get_cron()==original,"exact-original-cron-not-restored")
        event(journal,dict(phase="single-host-cron-restored"))
        require(all(path_current_status(y,i,pt)[1]=="active" for y,d in WRITER_PATHS.items() for i,pt in d.items()),
                "after-resume-workflow-drift")
        fileproxy_identity()
        require(write_gate("status").get("paused") is False,"after-resume-fileproxy-write-pause")
        ping(local);ping(public)
        require(get_cron()==original,"after-resume-cron-drift")
        result=dict(status="original-archive-writers-restored",workflowCount=sum(map(len,WRITER_PATHS.values())),
                    exactOriginalAddressScanCronRestored=True,fileProxyWritePauseReleased=True,
                    publicServiceVerified=True,workflowRunsTriggeredManually=False)
        (state/"restored-writers.json").write_text(json.dumps(result,sort_keys=True)+"\n")
        print(json.dumps(result,sort_keys=True),flush=True)
    return 0

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for key in ("state","core","dispatch-state"):p.add_argument("--"+key,type=Path,required=True)
    try:raise SystemExit(run(p.parse_args()))
    except (OSError,ValueError,KeyError,TypeError,AttributeError,sqlite3.Error,subprocess.SubprocessError) as exc:
        s=str(exc) if type(exc) is ValueError and re.fullmatch("[a-z0-9-]{2,85}",str(exc)) else type(exc).__name__
        print(json.dumps(dict(status="original-archive-writer-restoration-held",reason=s,
                              inspectPrivateTransitions=True),sort_keys=True),flush=True)
        raise SystemExit(2)
