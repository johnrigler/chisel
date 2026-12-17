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

def watch_resume(pidfd,childread,childwrite):
    watcher=os.fork()
    if watcher:
        os.close(childread)
        return watcher,childwrite
    try:
        os.close(childwrite)
        for path in Path("/proc/self/fd").iterdir():
            fd=int(path.name)
            if fd not in (0,1,2,pidfd,childread):
                try:os.close(fd)
                except OSError:pass
        r,_,_=select.select([childread],[],[],3.0)
        if not r or os.read(childread,1)!=b"D":
            try:signal.pidfd_send_signal(pidfd,signal.SIGCONT)
            except ProcessLookupError:pass
    finally:
        os._exit(0)

def stop_checked(proc,pid,start,pidfd,port=47799):
    # Watchdog resumes the exact process if the controller is interrupted.
    # Once TERM has been sent, CONT releases the pending default termination.
    r,w=os.pipe()
    child,notify=watch_resume(pidfd,r,w)
    stopped=False
    try:
        signal.pidfd_send_signal(pidfd,signal.SIGSTOP)
        stopped=True
        deadline=time.monotonic()+0.35
        while time.monotonic()<deadline:
            try:
                thread_snapshot(proc,True)
                break
            except Blocked as e:
                if str(e)!="thread-not-stopped":raise
                time.sleep(.01)
        else:
            raise Blocked("listener-did-not-stop-for-check")
        need(same_generation(proc,pid,start),"listener-identity-changed")
        fd_snapshot(proc,port)
        fd_snapshot(proc,port)
        signal.pidfd_send_signal(pidfd,signal.SIGTERM)
        signal.pidfd_send_signal(pidfd,signal.SIGCONT)
        stopped=False
        os.write(notify,b"D")
    finally:
        if stopped:
            try:signal.pidfd_send_signal(pidfd,signal.SIGCONT)
            except ProcessLookupError:pass
        os.close(notify)
        os.waitpid(child,0)
    poll=select.poll()
    poll.register(pidfd,select.POLLIN)
    need(bool(poll.poll(5500)),"termination-not-verified")
    scopes=local_command(["ss","-H","-ltnp",f"sport = :{port}"])
    need(scopes=="","listener-port-not-verified-down")

def seal_queue(root,state):
    records={}
    for name in ("mvc-candidates.sqlite3","hydration.sqlite3","provider-quota.sqlite3"):
        for extra in ("","-wal","-shm","-journal"):
            key=name+extra
            p=root/key
            if not p.exists() and not p.is_symlink():continue
            s=p.lstat()
            need(stat.S_ISREG(s.st_mode) and s.st_uid==os.getuid() and s.st_size<=100_000_000,
                 "private-queue-file-not-bounded")
            with p.open("rb") as stream:
                records[key]={"sha256":hashlib.file_digest(stream,"sha256").hexdigest(),"bytes":s.st_size}
    with (state/"post-stop-queue-seal.json").open("x",encoding="utf-8") as f:
        json.dump(records,f,sort_keys=True)
    return len(records)

def main(old,state):
    state=state.resolve(strict=True)
    own_private(state)
    home=Path.home().resolve()
    live=(home/"mnt/fileProxy").resolve(strict=True)
    private=(home/".config/fileproxy")
    own_private(private)
    pid=listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))
    proc=Path("/proc")/str(pid)
    start=stat_identity((proc/"stat").read_text(),pid)
    fid=hashlib.sha256(f"{os.getuid()}:{pid}:{start}".encode()).hexdigest()[:20]
    need(fid==KNOWN and same_generation(proc,pid,start),"unknown-listener")
    startup_profile(proc,home,live)
    old_sources=sources(old)
    live_sources=sources(live)
    need(compare(old_sources,live_sources)["isByteEqual"] and len(live_sources)==45,"old-runtime-source-mismatch")
    # The active 1.0.22 HTTP server and request handler are the two files
    # that establish synchronous socket lifetime. Both match the audited
    # release and predate this exact process. Other modules may have been
    # refreshed on disk: their workers are excluded by named locks, process
    # inspection and rejection of every unknown runtime descriptor.
    critical=(Path("fileproxy/server.py"),Path("tools/fileProxy/proxy.py"))
    need(all(p in live_sources for p in critical) and started_before_code_change(start,live,critical),
         "active-request-handler-age-not-proven")
    need(health_probe()=={"ok":True,"version":"1.0.22"},"unexpected-live-health")
    pidfd=os.pidfd_open(pid)
    held=[]
    try:
        for name in ("mvc-candidates.lock","address-scan.lock"):held.append(lock_if_present(private,name))
        need(not any(writer_inventory(live/"fp.py",pid).values()),"known-writer-process-still-running")
        need(same_generation(proc,pid,start),"listener-identity-changed")
        thread_snapshot(proc,False)
        # Record the decision in private state before signalling.
        with (state/"authorized-outage-intent.json").open("x",encoding="utf-8") as f:
            json.dump({"scope":"leave-down-until-cohort-rebuilt","pid":pid,"start":start},f)
        stop_checked(proc,pid,start,pidfd)
        # Never launch a process in this script.
        print(json.dumps({"status":"legacy-fileproxy-confirmed-down","shutdownVerified":True,
                          "shutdownContract":"stable-request-server-plus-locked-idle",
                          "restartAttempted":False,"annualChanged":False}),flush=True)
        count=seal_queue(private,state)
        print(json.dumps({"postStopPrivateQueueFilesSealed":count,"restartAttempted":False}),flush=True)
    finally:
        for fd in held:os.close(fd)
        os.close(pidfd)

if __name__=="__main__":
    try:
        main(Path(sys.argv[1]).resolve(strict=True),Path(sys.argv[2]))
    except Blocked as e:
        print(json.dumps({"status":"held-or-incomplete","reason":str(e),"restartAttempted":False}),flush=True)
        raise SystemExit(78)
    except (OSError,ValueError,TypeError,KeyError,StopIteration,OverflowError) as e:
        print(json.dumps({"status":"held-or-incomplete","reason":type(e).__name__,"restartAttempted":False}),flush=True)
        raise SystemExit(78)
