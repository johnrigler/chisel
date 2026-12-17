#!/usr/bin/env python3
"""Identify the FileProxy service controller and private filesystem context, read-only."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_fileproxy_runtime_preflight import (command_identity, listener_pid, local_command,
                                                   proc_owner, stat_identity, health_probe)

UNIT = re.compile(r"[A-Za-z0-9_.@\-]{1,100}\.service")
KNOWN = "2b49d557ff31d15b5166"


def parse_cgroup(lines):
    found = set()
    classes = set()
    for row in lines.splitlines():
        parts = row.split(":",2)
        if len(parts)!=3 or not parts[2].startswith("/"):
            continue
        components=[x for x in parts[2].split("/") if x]
        if components and UNIT.fullmatch(components[-1]):
            found.add(components[-1])
            classes.add("user-service" if "user.slice" in components else "system-service")
        elif components and components[-1].endswith(".scope"):
            classes.add("session-scope")
        else:
            classes.add("other-cgroup")
    return (next(iter(found)) if len(found)==1 else None,
            next(iter(classes)) if len(classes)==1 else "mixed-or-unavailable")


def unit_status(unit,pid):
    if not unit or not UNIT.fullmatch(unit):
        return {"systemMainPidMatched":False,"userMainPidMatched":False}
    status={}
    for key, prefix in (("system",["systemctl"]),("user",["systemctl","--user"])):
        raw=local_command([*prefix, "show","--no-pager","--property=LoadState,ActiveState,MainPID,FragmentPath","--",unit])
        fields=dict(l.split("=",1) for l in (raw or "").splitlines() if "=" in l)
        status[key+"MainPidMatched"]=fields.get("MainPID")==str(pid) and fields.get("ActiveState")=="active" and fields.get("LoadState")=="loaded"
        status[key+"HasLoadedUnitDefinition"]=bool(fields.get("FragmentPath")) and status[key+"MainPidMatched"]
    return status


def config_context(proc,home,root):
    selected={}
    for line in (proc/"environ").read_bytes().split(b"\0"):
        key,sep,value=line.partition(b"=")
        if sep and key in (b"HOME",b"XDG_CONFIG_HOME",b"XDG_DATA_HOME",b"XDG_STATE_HOME",b"VIRTUAL_ENV",b"PYTHONPATH"):
            selected[key]=value
    if b"HOME" not in selected or not selected[b"HOME"].startswith(b"/"):
        homesame=False
    else:
        homesame=Path(os.fsdecode(selected[b"HOME"])).resolve()==home
    cwd=Path(os.readlink(proc/"cwd")).resolve()
    if cwd==root:
        cwdrole="fileproxy-checkout"
    elif cwd==home:
        cwdrole="service-owner-home"
    elif cwd.is_relative_to(home):
        cwdrole="other-owned-home-path"
    elif cwd==Path("/"):
        cwdrole="system-root"
    else:
        cwdrole="outside-known-home"
    return {"homeMatchesDispatcher":homesame,"cwdRole":cwdrole,
            "xdgOverridesPresent":any(selected.get(k) for k in (b"XDG_CONFIG_HOME",b"XDG_DATA_HOME",b"XDG_STATE_HOME")),
            "pythonPathOverridesPresent":any(selected.get(k) for k in (b"VIRTUAL_ENV",b"PYTHONPATH"))}


def main(state):
    if state.is_symlink() or not state.is_dir() or state.stat().st_mode&0o077:
        raise ValueError("private state directory required")
    home=Path.home().resolve()
    root=(home/"mnt/fileProxy").resolve(strict=True)
    pid=listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))
    proc=Path("/proc")/str(pid)
    start=stat_identity((proc/"stat").read_text(),pid)
    fingerprint=hashlib.sha256(f"{os.getuid()}:{pid}:{start}".encode()).hexdigest()[:20]
    if fingerprint!=KNOWN or proc_owner(proc)[:2]!=(os.getuid(),os.getuid()):
        raise ValueError("listener identity drift")
    command_identity(proc, root/"fp.py")
    unit,role=parse_cgroup((proc/"cgroup").read_text())
    control=unit_status(unit,pid)
    context=config_context(proc,home,root)
    health=health_probe()
    if listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))!=pid or stat_identity((proc/"stat").read_text(),pid)!=start:
        raise ValueError("listener changed during read")
    if unit and (control["systemMainPidMatched"] or control["userMainPidMatched"]):
        with (state/"service-unit-identity.json").open("x") as out:
            json.dump({"unit":unit,"pid":pid,"start":start,"fingerprint":fingerprint,**control},out,sort_keys=True)
    result={"status":"verified-live-identity-only","listenerIdentity":fingerprint,"cgroupRole":role,
            "namedLeafService":unit is not None,"health":health,"context":context,**control,
            "restartReviewed":False,"writerPaused":False,"productionChanges":False}
    print(json.dumps(result,sort_keys=True),flush=True)
    return 0


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--state",type=Path,required=True)
    args=parser.parse_args()
    try:
        raise SystemExit(main(args.state))
    except (OSError,ValueError,TypeError,StopIteration,subprocess.SubprocessError) as e:
        print(json.dumps({"status":"blocked","reason":type(e).__name__,"productionChanges":False}),flush=True)
        raise SystemExit(2)
