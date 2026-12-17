#!/usr/bin/env python3
"""Bounded shutdown of the single audited FileProxy 1.0.22 listener."""
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import select
import signal
import stat
import sys
import time

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_fileproxy_controller import KNOWN, config_context
from archive_v2_fileproxy_runtime_preflight import (
    command_identity, health_probe, listener_pid, local_command, proc_owner, stat_identity, writer_inventory)
from archive_v2_fileproxy_source_inventory import compare, sources

class Blocked(Exception): pass

def need(ok,message):
    if not ok: raise Blocked(message)

def own_private(path):
    s=path.lstat()
    need(stat.S_ISDIR(s.st_mode) and s.st_uid==os.getuid() and s.st_mode&0o077==0 and
         path.resolve(strict=True)==path,"private-directory-not-canonical")

def lock_if_present(root,name):
    # Do not pick an untrusted inode or replace a running writer's lock.
    path=root/name
    fd=os.open(path,os.O_RDWR|os.O_CREAT|os.O_NOFOLLOW|os.O_CLOEXEC,0o600)
    s=os.fstat(fd)
    try:
        need(stat.S_ISREG(s.st_mode) and s.st_uid==os.getuid() and not s.st_mode&0o022 and s.st_nlink==1,
             "writer-lock-not-trusted")
        try:fcntl.flock(fd,fcntl.LOCK_EX|fcntl.LOCK_NB)
        except BlockingIOError:raise Blocked("registered-background-writer-still-active") from None
        return fd
    except BaseException:
        os.close(fd)
        raise

def same_generation(proc,pid,start):
    return stat_identity((proc/"stat").read_text(),pid)==start and proc_owner(proc)==(os.getuid(),)*4

def fields(path):
    return {k:v.strip() for line in path.read_text().splitlines() if ":" in line for k,v in [line.split(":",1)]}

def thread_snapshot(proc,stopped):
    tids=sorted(p.name for p in (proc/"task").iterdir())
    need(1<=len(tids)<=2,"unexpected-thread-count")
    sigbit=1<<(signal.SIGTERM-1)
    for tid in tids:
        p=proc/"task"/tid
        s=fields(p/"status")
        need(not any(int(s[k],16)&sigbit for k in ("SigBlk","SigIgn","SigCgt")),"sigterm-disposition-unknown")
        need(not (p/"children").read_text().strip(),"background-child-still-running")
        if stopped: need(s["State"].startswith("T "),"thread-not-stopped")
    return tids

def fd_snapshot(proc,port=47799):
    rows=(proc/"net/tcp").read_text().splitlines()[1:]
    expected=[parts[9] for row in rows if (parts:=row.split()) and parts[1]==f"0100007F:{port:04X}" and parts[3]=="0A"]
    need(len(expected)==1,"singleton-loopback-listener-not-proven")
    target=f"socket:[{expected[0]}]"
    sockets=[]
    for p in (proc/"fd").iterdir():
        fd=p.name
        value=os.readlink(p)
        if value.startswith("socket:["):
            sockets.append(value)
            continue
        # Old HTTP serving profile can use tty or private log on 0..2.
        # Reject *all* extra descriptors other than the known listener, even
        # read-only extras, so unknown SQLite/background states are excluded.
        need(fd in ("0","1","2"),"additional-runtime-descriptor")
    need(sockets==[target],"pending-or-additional-socket")

def startup_profile(proc,home,live):
    cwd=Path(os.readlink(proc/"cwd")).resolve()
    need(cwd==home,"unexpected-cwd")
    cfg=config_context(proc,home,live)
    need(cfg["homeMatchesDispatcher"] and not cfg["xdgOverridesPresent"] and not cfg["pythonPathOverridesPresent"],
         "environment-override-present")
    exe=(proc/"exe").resolve(strict=True)
    need(exe==Path(sys.executable).resolve(strict=True) and exe.name=="python3.12","unexpected-runtime-python")
    command_identity(proc,live/"fp.py")
    argv=[os.fsdecode(x) for x in (proc/"cmdline").read_bytes().split(b"\0") if x]
    need(len(argv)==3 and argv[-1]=="serve","unexpected-launch-flags")
    override_names={b"LD_PRELOAD",b"LD_LIBRARY_PATH",b"PYTHONHOME",b"FILEPROXY_CONFIG",b"FILEPROXY_INDEX",
                    b"CHISEL_DATA_ROOT",b"CHISEL_LEGACY_ROOTS",b"CHISEL_FILE_ROOT",b"CHISEL_FILE_TLS",
                    b"CHISEL_FILE_CERT",b"CHISEL_FILE_KEY",b"FILEPROXY_WRITE_TOKEN",
                    b"FILEPROXY_THUMBNAIL_TOKEN",b"FILEPROXY_EVM_WRITE_TOKEN",b"FILEPROXY_RECORD_TOKEN"}
    for line in (proc/"environ").read_bytes().split(b"\0"):
        key,sep,value=line.partition(b"=")
        need(not (sep and value and key in override_names),"environment-override-present")

def started_before_code_change(proc_start,live,paths):
    boot=next(int(line.split()[1]) for line in Path("/proc/stat").read_text().splitlines() if line.startswith("btime "))
    started=boot+int(proc_start)/os.sysconf("SC_CLK_TCK")
    # btime is truncated to integral seconds. Do not accept ambiguous order.
    return all((live/p).stat().st_mtime<=started-1 for p in paths)

def main(old):
    home=Path.home().resolve()
    live=(home/"mnt/fileProxy").resolve(strict=True)
    pid=listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))
    proc=Path("/proc")/str(pid)
    start=stat_identity((proc/"stat").read_text(),pid)
    identity=hashlib.sha256(f"{os.getuid()}:{pid}:{start}".encode()).hexdigest()[:20]
    need(identity==KNOWN and same_generation(proc,pid,start),"unknown-listener")
    startup_profile(proc,home,live)
    current=sources(live)
    need(compare(sources(old),current)["isByteEqual"] and len(current)==45,"old-runtime-source-mismatch")
    required={"entrypoint":("fp.py","fileproxy/cli.py","fileproxy/__init__.py"),
              "requestServer":("fileproxy/server.py","tools/fileProxy/proxy.py"),
              "queueControl":("fileproxy/mvc_queue.py","fileproxy/hydration.py","fileproxy/providers.py")}
    classes={k:started_before_code_change(start,live,map(Path,paths)) for k,paths in required.items()}
    all_known={p for paths in required.values() for p in map(Path,paths)}
    classes["otherRuntimeFiles"]=started_before_code_change(start,live,set(current)-all_known)
    try:
        fields=(proc/"task"/str(pid)/"syscall").read_text().split()
        syscall_readable=bool(fields) and fields[0] not in ("running","-1")
    except OSError:
        syscall_readable=False
    counts=thread_snapshot(proc,False)
    need(same_generation(proc,pid,start),"listener-identity-changed")
    print(json.dumps({"status":"source-age-categories-only",
                      "startupAgeProvenByClass":classes,"systemCallMetadataReadable":syscall_readable,
                      "legacyThreadCount":len(counts),"signalsSent":False},sort_keys=True),flush=True)
if __name__=="__main__":
    try:
        main(Path(sys.argv[1]).resolve(strict=True))
    except (Blocked,OSError,ValueError,TypeError,KeyError,StopIteration) as e:
        print(json.dumps({"status":"held","reason":type(e).__name__,"signalsSent":False},sort_keys=True),flush=True)
        raise SystemExit(78)
