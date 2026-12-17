#!/usr/bin/env python3
"""Observe only the FileProxy queue family fenced by the 2019 cutover."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
import time
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import inherited_worker,parse,private_state,require
from archive_v2_guard_2019 import locks,offline
from archive_v2_reconcile_attempt_2019 import checked
from archive_v2_fileproxy_runtime_preflight import LOCAL_WRITERS,WRITERS,proc_owner,writer_inventory

FILES=tuple(db+suffix for db in ("mvc-candidates.sqlite3","hydration.sqlite3","provider-quota.sqlite3")
    for suffix in ("","-wal","-shm","-journal"))
MARKER="9978fa4e8d518d621151da5335fcc9ffcd994001"

def snapshot(root):
    out={}; inodes={}; unstable=[]
    for name in FILES:
        try:fd=os.open(root/name,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
        except FileNotFoundError:continue
        with os.fdopen(fd,"rb") as stream:
            first=os.fstat(stream.fileno())
            require(stat.S_ISREG(first.st_mode) and first.st_uid==os.getuid() and first.st_size<=100_000_000,
                "queue-file-unexpected")
            h=hashlib.file_digest(stream,"sha256").hexdigest()
            last=os.fstat(stream.fileno())
        try:bound=(root/name).lstat()
        except FileNotFoundError:unstable.append(name);continue
        def key(s):return s.st_dev,s.st_ino,s.st_size,s.st_mtime_ns,s.st_ctime_ns
        if key(first)!=key(last) or key(last)!=key(bound):unstable.append(name);continue
        out[name]={"sha256":h,"bytes":last.st_size}
        inodes[(last.st_dev,last.st_ino)]=name
    return out,inodes,unstable

def changes(before,current):
    return {key:("appeared" if key not in before else "disappeared" if key not in current else "changed-bytes")
            for key in sorted(set(before)|set(current)) if before.get(key)!=current.get(key)}

def process_class(p):
    with (p/"cmdline").open("rb") as cmd:raw=cmd.read(4096).split(b"\0")
    argv=[os.fsdecode(x) for x in raw if x]
    if not argv:return "unknown-queue-opener"
    name=Path(argv[0]).name
    args=argv[1:]
    while args and args[0] in ("-u","-s","-E","-B","-I"):args=args[1:]
    if args:
        entry=Path(args[0]).name
        if (entry=="fp.py" or name=="fp.py") and any(a in WRITERS|{"serve"} for a in args[:2]):
            return "fileproxy-known-entrypoint"
        if entry in LOCAL_WRITERS or name in LOCAL_WRITERS:return "chisel-known-writer"
        if entry=="proxy.py":return "python-proxy-name-only"
    if name.startswith("python"):return "other-python-queue-opener"
    if name=="sqlite3":return "sqlite-cli-queue-opener"
    return "other-queue-opener"

def queue_openers(inodes,root=Path("/proc")):
    seen=set()
    if not inodes:return seen
    for p in root.iterdir():
        if not p.name.isdigit() or p.name==str(os.getpid()):continue
        try:
            if proc_owner(p)[:2]!=(os.getuid(),os.getuid()):continue
            for fd in (p/"fd").iterdir():
                try:
                    s=fd.stat();name=inodes.get((s.st_dev,s.st_ino))
                    if name is None:continue
                    flags=re.search(r"(?m)^flags:\s*([0-7]+)$",(p/"fdinfo"/fd.name).read_text())
                    if not flags:continue
                    access=int(flags[1],8)&os.O_ACCMODE
                    seen.add((name,"write-capable" if access in {os.O_RDWR,os.O_WRONLY} else "readonly",
                        process_class(p)))
                except (OSError,ValueError):pass
        except (OSError,ValueError,StopIteration):pass
    return seen

def run(dispatch):
    state=private_state(dispatch);worker=inherited_worker(state)
    require(checked(state/"archive-v2-2019-exact-checked-publish-v1.started",80).decode().strip()==MARKER,
        "held-attempt-marker-mismatch")
    attempt=private_state(state/"archive-v2-2019-exact-checked-publish-v1")
    queue=private_state(attempt/"queue")
    before=parse(checked(queue/"post-stop-queue-seal.json",16000))
    require(len(before)==3 and set(before).issubset(FILES),"unexpected-captured-queue-set")
    require(all(set(r)=={"sha256","bytes"} and re.fullmatch("[0-9a-f]{64}",r["sha256"])
        and isinstance(r["bytes"],int) for r in before.values()),"invalid-captured-queue-record")
    home=Path.home().resolve(strict=True);control=private_state(home/".config/fileproxy")
    live=(home/"mnt/fileProxy/fp.py").resolve(strict=True)
    observed=set();unstable=set();moves=set();sample_count=0;all_off=True;known=set()
    with locks(control):
        current,ino,un=snapshot(control)
        initial=changes(before,current); first=current
        observed.update(queue_openers(ino));unstable.update(un)
        start=time.monotonic();next_scan=start
        while time.monotonic()-start<52:
            require(inherited_worker(state)==worker,"worker-identity-lost")
            if time.monotonic()>=next_scan:
                current,ino,un=snapshot(control)
                unstable.update(un)
                moves.update(changes(first,current))
                all_off=all_off and offline()
                known.update(k for k,v in writer_inventory(live,0).items() if v)
                sample_count+=1
                next_scan=time.monotonic()+4
            observed.update(queue_openers(ino))
            time.sleep(0.45)
        current,ino,un=snapshot(control);unstable.update(un);moves.update(changes(first,current))
        all_off=all_off and offline()
    return {"status":"fileproxy-queue-drift-observed","priorToCurrent":initial,
        "changedDuringWatch":sorted(moves),"unstableDuringReads":sorted(unstable),"snapshots":sample_count,
        "writeCapableOpeners":[{"queue":q,"kind":t} for q,m,t in sorted(observed) if m=="write-capable"],
        "readOnlyOpeners":[{"queue":q,"kind":t} for q,m,t in sorted(observed) if m=="readonly"],
        "knownWriterCategories":sorted(known),"fileproxyListenerAbsentThroughout":all_off,
        "noRuntimeOrAnnualChanges":True}

if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("--dispatch-state",type=Path,required=True)
    try:print(json.dumps(run(p.parse_args().dispatch_state),sort_keys=True),flush=True)
    except (OSError,ValueError,KeyError,TypeError,AttributeError,subprocess.SubprocessError) as e:
        reason=str(e) if type(e) is ValueError and re.fullmatch("[a-z-]{2,60}",str(e)) else type(e).__name__
        print(json.dumps({"status":"fileproxy-queue-drift-observation-held","reason":reason,
            "noRuntimeOrAnnualChanges":True},sort_keys=True),flush=True)
        raise SystemExit(2)
