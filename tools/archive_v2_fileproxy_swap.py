"""Durable same-volume path exchange for a guarded maintenance window."""
import ctypes
import hashlib
import json
import os
from pathlib import Path
import stat

EXCHANGE=2
NOREPLACE=1

def ident(p):
    try:s=p.lstat()
    except FileNotFoundError:return None
    if s.st_uid!=os.getuid() or not (stat.S_ISDIR(s.st_mode) or stat.S_ISREG(s.st_mode)):
        raise ValueError("exchange-identity-not-owned-or-supported")
    if p.parent.resolve(strict=True)!=p.parent:
        raise ValueError("exchange-parent-symlink")
    return {"dev":s.st_dev,"inode":s.st_ino,"uid":s.st_uid}

def syncdir(parent):
    fd=os.open(parent,os.O_RDONLY|os.O_DIRECTORY)
    try:os.fsync(fd)
    finally:os.close(fd)

def ren(a,b,mode):
    func=ctypes.CDLL(None,use_errno=True).renameat2
    func.argtypes=[ctypes.c_int,ctypes.c_char_p,ctypes.c_int,ctypes.c_char_p,ctypes.c_uint]
    func.restype=ctypes.c_int
    if func(-100,os.fsencode(a),-100,os.fsencode(b),mode):
        err=ctypes.get_errno()
        raise OSError(err,os.strerror(err))
    for directory in {a.parent,b.parent}:syncdir(directory)

def event(journal, obj):
    fd=os.open(journal,os.O_APPEND|os.O_CREAT|os.O_WRONLY|os.O_NOFOLLOW,0o600)
    try:
        m=os.fstat(fd)
        if not stat.S_ISREG(m.st_mode) or m.st_uid!=os.getuid() or m.st_nlink!=1 or m.st_mode&0o077:
            raise ValueError("unsafe-private-transition-log")
        data=(json.dumps(obj,sort_keys=True,separators=(",",":"))+"\n").encode()
        while data:
            length=os.write(fd,data)
            if length<=0:raise OSError("no progress writing private transition")
            data=data[length:]
        os.fsync(fd)
    finally:os.close(fd)
    syncdir(journal.parent)

def observed(left,right,old,new):
    got=(ident(left),ident(right))
    if got==(old,new):return "old"
    if got==(new,old):return "new"
    raise ValueError("exchange-path-identities-drifted")

def checked(item):
    a=Path(item["active"]);b=Path(item["inactive"]);old=item["old"];new=item["new"]
    if not a.is_absolute() or not b.is_absolute() or a==b or "." in a.parts or ".." in a.parts+b.parts or \
       a.parent.resolve(strict=True)!=a.parent or b.parent.resolve(strict=True)!=b.parent or \
       not isinstance(new,dict) or old==new or a.parent.stat().st_dev!=b.parent.stat().st_dev or \
       a.parent.stat().st_dev!=new.get("dev") or (old is not None and old.get("dev")!=new.get("dev")):
        raise ValueError("unsafe-private-transition-operands")
    return a,b,old,new

def move(item,target,journal):
    a,b,old,new=checked(item)
    seen=observed(a,b,old,new)
    if seen==target:return
    event(journal,dict(phase="intent",label=item["label"],before=seen,after=target))
    if old is not None:ren(a,b,EXCHANGE)
    elif target=="new":ren(b,a,NOREPLACE)
    else:ren(a,b,NOREPLACE)
    if observed(a,b,old,new)!=target:raise ValueError("exchange-identity-postcondition")
    event(journal,dict(phase="confirmed",label=item["label"],now=target))

def install(plan,journal,fence,verify_new):
    """Run from already-fenced dispatcher. On error undo only exact known moves."""
    encoded=json.dumps(plan,sort_keys=True,separators=(",",":")).encode()
    event(journal,dict(phase="begin",planDigest=hashlib.sha256(encoded).hexdigest(),operations=len(plan)))
    if len({p for i in plan for p in (i["active"],i["inactive"])})!=2*len(plan):
        raise ValueError("duplicate-exchange-operands")
    for item in plan:
        if observed(*checked(item))!="old":raise ValueError("exchange-not-at-reviewed-initial-state")
    fence()
    try:
        for item in plan:
            fence()
            move(item,"new",journal)
        fence()
        verify_new()
        event(journal,dict(phase="verified",operations=len(plan)))
    except Exception:
        event(journal,dict(phase="begin-private-rollback"))
        fence()
        for item in reversed(plan):
            move(item,"old",journal)
        event(journal,dict(phase="old-paths-restored",operations=len(plan)))
        raise
