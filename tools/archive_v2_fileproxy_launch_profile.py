#!/usr/bin/env python3
"""Read a minimal launch profile; never print raw args, credentials or file paths."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_fileproxy_runtime_preflight import listener_pid, local_command, proc_owner, stat_identity, health_probe

FLAGS={"--host":"bind","--port":"port","--activity-log":"activity",
       "--data-root":"data","--record-token-file":"recordAuthFile"}
PRIVATE_AUTH_NAMES=frozenset({b"FILEPROXY_WRITE_TOKEN",b"FILEPROXY_THUMBNAIL_TOKEN",
                             b"FILEPROXY_EVM_WRITE_TOKEN",b"FILEPROXY_RECORD_TOKEN"})
SAFE_START_FAMILY=frozenset({"systemd","bash","sh","zsh","tmux: server","sshd","screen","cron","s6-supervise","supervisord"})


def parse_options(values):
    out={}
    unknown=0
    i=0
    while i<len(values):
        x=values[i];i+=1
        if x=="--local":
            if "local" in out:
                unknown+=1
            out["local"]=True
            continue
        key, sep, value=x.partition("=")
        if key in FLAGS and not sep and i<len(values) and not values[i].startswith("--"):
            value=values[i];i+=1
        if key not in FLAGS or not value or FLAGS[key] in out:
            unknown+=1
            continue
        out[FLAGS[key]]=value
    return out,unknown


def path_kind(value, cwd, home):
    if value is None:
        return "default"
    if not isinstance(value,str) or "\x00" in value:
        return "unrecognized"
    raw=Path(value)
    p=((cwd/raw) if not raw.is_absolute() else raw).resolve()
    if p==(home/"mnt/chisel_data").resolve():
        return "canonical-chisel-data"
    if p.is_relative_to((home/".local/state").resolve()):
        return "owner-state-private"
    if p.is_relative_to((home/".config").resolve()):
        return "owner-config-private"
    if p.is_relative_to(home):
        return "other-owned-home-path"
    return "outside-known-home-path"


def git(root,*args):
    try:
        r=subprocess.run(["git","--no-optional-locks","-C",str(root),*args],stdin=subprocess.DEVNULL,
                         stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,timeout=8)
        return r.stdout if r.returncode==0 else None
    except (OSError,subprocess.TimeoutExpired):
        return None


def main():
    home=Path.home().resolve()
    root=(home/"mnt/fileProxy").resolve(strict=True)
    pid=listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))
    proc=Path("/proc")/str(pid)
    start=stat_identity((proc/"stat").read_text(),pid)
    if proc_owner(proc)[:2]!=(os.getuid(),os.getuid()):
        raise ValueError("different service owner")
    cwd=Path(os.readlink(proc/"cwd")).resolve()
    args=[os.fsdecode(v) for v in (proc/"cmdline").read_bytes().split(b"\0") if v]
    if len(args)<3 or not Path(args[0]).name.startswith("python"):
        raise ValueError("different FileProxy executable")
    i=1
    while i<len(args) and args[i] in ("-u","-s","-B","-E","-I"):
        i+=1
    if i+1>=len(args) or (cwd/Path(args[i])).resolve(strict=True)!=root/"fp.py" or args[i+1]!="serve":
        raise ValueError("different FileProxy launch root")
    opts,unknown=parse_options(args[i+2:])
    app={}
    try:
        # The subprocess never prints values from /proc. Only presence of the
        # reviewed auth keys and a bounded TLS enum leave the process.
        for row in (proc/"environ").read_bytes().split(b"\0"):
            name,sep,value=row.partition(b"=")
            if sep and name in PRIVATE_AUTH_NAMES:
                app[name]=bool(value)
            elif sep and name==b"CHISEL_FILE_TLS":
                app[name]=value if value in (b"0",b"1") else b"other"
        env_probed=True
    except OSError:
        env_probed=False
    status=(proc/"status").read_text().splitlines()
    parents=[line.split("\t")[-1] for line in status if line.startswith("PPid:")]
    parent="unknown"
    if len(parents)==1 and parents[0].isdigit() and int(parents[0])>0:
        try:
            s=(Path("/proc")/parents[0]/"comm").read_text().strip()
            parent=s if s in SAFE_START_FAMILY else "other"
        except OSError:
            pass
    head=git(root,"rev-parse","HEAD")
    dirty=git(root,"status","--porcelain","--untracked-files=no")
    if (listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))!=pid or
       stat_identity((proc/"stat").read_text(),pid)!=start):
        raise ValueError("listener changed")
    revision=head.decode().strip() if head and len(head.strip())==40 and all(x in b"0123456789abcdef" for x in head.strip()) else None
    tls=app.get(b"CHISEL_FILE_TLS",b"unset").decode()
    return {"status":"profiled","listenerIdentity":hashlib.sha256(f"{os.getuid()}:{pid}:{start}".encode()).hexdigest()[:20],
            "parentClass":parent,"cwdIsFileProxyCheckout":cwd==root,"localMode":bool(opts.get("local")),
            "explicitLoopback":opts.get("bind")=="127.0.0.1","explicitExpectedPort":opts.get("port")=="47799",
            "dataOrigin":path_kind(opts.get("data"),cwd,home),"activityLogOrigin":path_kind(opts.get("activity"),cwd,home),
            "recordTokenFileOrigin":path_kind(opts.get("recordAuthFile"),cwd,home),
            "processEnvPresenceReadable":env_probed,"requiresPrivateAuthReplayCheck":not env_probed or any(app.get(k,False) is True for k in PRIVATE_AUTH_NAMES),
            "tlsOverrideMode":tls if env_probed else "unavailable","otherArgumentCount":unknown,
            "checkoutRevisionObserved":revision is not None,"checkoutMatchesReviewedGate":revision=="606e5f900207d32f45f85652bbcaa9b6701550d9","trackedChanges":None if dirty is None else bool(dirty),
            "health":health_probe(),"exactRestartApproved":False,"productionChanges":False}


if __name__=="__main__":
    try:
        print(json.dumps(main(),sort_keys=True))
    except (OSError,ValueError,TypeError,StopIteration) as error:
        print(json.dumps({"status":"blocked","reason":type(error).__name__,"productionChanges":False}))
        sys.exit(2)
