#!/usr/bin/env python3
"""Compare a vetted snapshot with the current checkout; never emit private bytes."""
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_fileproxy_controller import KNOWN, config_context
from archive_v2_fileproxy_runtime_preflight import command_identity, listener_pid, local_command, proc_owner, stat_identity, health_probe, writer_inventory

def read(path,cap):
    with os.fdopen(os.open(path,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK),"rb") as f:
        s=os.fstat(f.fileno())
        if not stat.S_ISREG(s.st_mode) or s.st_size>cap:
            raise ValueError("unsupported file")
        b=f.read(cap+1)
        if len(b)>cap:
            raise ValueError("size limit")
        return b

def sources(root):
    out={Path("fp.py"):hashlib.sha256(read(root/"fp.py",65536)).digest()}
    for subtree in ("fileproxy","tools/fileProxy"):
        p=root/subtree
        if p.resolve(strict=True)!=p: raise ValueError("runtime path is not canonical")
        for directory,dirs,files in os.walk(p,followlinks=False):
            current=Path(directory)
            dirs[:]=[x for x in dirs if x!="__pycache__"]
            if len(out)>250 or len(dirs)>64 or len(files)>256 or any((current/x).is_symlink() for x in dirs):
                raise ValueError("unexpected source tree")
            for name in files:
                if name.endswith((".py",".so",".pth")):
                    path=current/name
                    out[path.relative_to(root)]=hashlib.sha256(read(path,2_000_000)).digest()
    return out

def compare(a,b):
    return {"trackedReviewedCount":len(a),"liveRuntimeCount":len(b),"isByteEqual":a==b,
            "missing":len(a.keys()-b.keys()),"additional":len(b.keys()-a.keys()),
            "different":sum(a[k]!=b[k] for k in a.keys()&b.keys())}

GROUPS={
    "auth":("FILEPROXY_WRITE_TOKEN","FILEPROXY_THUMBNAIL_TOKEN","FILEPROXY_EVM_WRITE_TOKEN","FILEPROXY_RECORD_TOKEN","FILEPROXY_REMOTE_TOKEN","FILEPROXY_TOKEN"),
    "roots":("FILEPROXY_CONFIG","FILEPROXY_INDEX","CHISEL_FILE_ROOT","CHISEL_DATA_ROOT","CHISEL_LEGACY_ROOTS"),
    "tls":("CHISEL_FILE_TLS","CHISEL_FILE_CERT","CHISEL_FILE_KEY"),
    "python":("PYTHONPATH","PYTHONHOME","VIRTUAL_ENV","LD_PRELOAD","LD_LIBRARY_PATH"),
}

def cron_categories(blob):
    if blob is None or len(blob)>200000: return None
    out={"addressScan":0,"archiveOrSkulker":0,"standaloneServer":0,"dispatch":0}
    for line in blob.splitlines():
        if not line.strip() or line.lstrip().startswith("#"): continue
        patterns={"addressScan":r'\baddress-scan(?:\.sh)?\b',
                  "archiveOrSkulker":r'\b(archive-reconcile\.sh|archive-indexes\.sh|mvc_skulker\.py|bsv_skulker\.py|thunderword_scan\.py)\b',
                  "standaloneServer":r'\b(fp\.restart|proxy\.py|fp\.py.{0,40}\bserve)\b',
                  "dispatch":r'\bdispatch\.sh\b'}
        for role,pattern in patterns.items():
            out[role]+=int(bool(re.search(pattern,line)))
    return out

def proxy_declarations(root):
    out={"available":False,"fixedLoopbackRouteDeclared":False,"methodRestrictionInSameFile":False,
         "activeRuntimeConfigProven":False}
    try:
        fs=list(root.glob("*.conf"))
        if not fs or len(fs)>64:return out
        out["available"]=True
        for p in fs:
            real=p.resolve(strict=True)
            if not real.is_relative_to(root.parent):
                out["available"]=False
                continue
            cfg=read(real,260000).decode(errors="replace")
            if re.search(r'(?im)^\s*ProxyPass\s+["\x27]?/fileproxy/?["\x27]?\s+["\x27]?https?://127\.0\.0\.1:47799(?:/|\s|["\x27]|$)',cfg):
                out["fixedLoopbackRouteDeclared"]=True
                out["methodRestrictionInSameFile"] |= bool(re.search(r'(?im)^\s*(?:<Limit(?:Except)?\b|RewriteCond\s+%\{REQUEST_METHOD\})',cfg))
    except (OSError,ValueError):
        out["available"]=False
    return out

def snapshot(old):
    home=Path.home().resolve()
    root=(home/"mnt/fileProxy").resolve(strict=True)
    pid=listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))
    proc=Path("/proc")/str(pid)
    start=stat_identity((proc/"stat").read_text(),pid)
    identity=hashlib.sha256(f"{os.getuid()}:{pid}:{start}".encode()).hexdigest()[:20]
    if identity!=KNOWN or proc_owner(proc)[:2]!=(os.getuid(),os.getuid()):
        raise ValueError("listener identity drift")
    launch=command_identity(proc,root/"fp.py")
    process=config_context(proc,home,root)
    env={k for line in (proc/"environ").read_bytes().split(b"\0") if (parts:=line.partition(b"="))[2] and (k:=parts[0])}
    controls={c:any(k.encode() in env for k in keys) for c,keys in GROUPS.items()}
    comparison=compare(sources(old),sources(root))
    proxy=proxy_declarations(Path("/etc/apache2/sites-enabled"))
    cron=cron_categories(local_command(["crontab","-l"]))
    writers=writer_inventory(root/"fp.py",pid)
    if pid!=listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"])) or start!=stat_identity((proc/"stat").read_text(),pid):
        raise ValueError("listener changed during inventory")
    return {"status":"read-only-inventory","sourceComparison":comparison,"health":health_probe(),
            "launchShape":launch,"processClass":process,"nonemptyEnvironmentClasses":controls,
            "userCronCategories":cron,"directWriterSnapshot":writers,"apacheDeclarations":proxy,
            "loadedBytecodeAttested":False,"writerFenceProven":False,"productionChanges":False}

if __name__=="__main__":
    try:
        print(json.dumps(snapshot(Path(sys.argv[1]).resolve(strict=True)),sort_keys=True),flush=True)
    except (OSError,ValueError,TypeError,StopIteration) as e:
        print(json.dumps({"status":"blocked","exceptionClass":type(e).__name__,"productionChanges":False}),flush=True)
        raise SystemExit(78)
