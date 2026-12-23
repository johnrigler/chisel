#!/usr/bin/env python3
"""Read-only, redacted explanation of a failed private-share rollout guard."""
import json
import os
from pathlib import Path
import sys
from urllib.request import urlopen


def inspect():
    fp=(Path.home()/"mnt/fileProxy").resolve(strict=True)
    with urlopen("http://127.0.0.1:47799/ping",timeout=5) as r:
        health=json.loads(r.read(64*1024))
    if health.get("service")!="chisel-fileproxy" or Path(health.get("root","")).resolve()!=fp:raise ValueError
    data=Path(health["data_root"]).resolve(strict=True)
    found=[]
    for p in Path("/proc").iterdir():
        if not p.name.isdecimal():continue
        try:
            if p.stat().st_uid!=os.getuid():continue
            args=(p/"cmdline").read_bytes().split(b"\0")[:-1]
            i=2 if len(args)>1 and args[1]==b"-u" else 1
            if len(args)<=i+1 or args[i+1]!=b"serve":continue
            cwd=(p/"cwd").resolve()
            if (cwd/os.fsdecode(args[i])).resolve()==fp/"fp.py":found.append((p,cwd))
        except (OSError,RuntimeError):continue
    if len(found)!=1:raise ValueError
    p,cwd=found[0]
    # Only approved path-valued runtime options; token presence only, never
    # output a value, path, environment, process arguments or credentials.
    names={b"CHISEL_FILE_ROOT",b"CHISEL_DATA_ROOT",b"CHISEL_LEGACY_ROOTS"}
    env={};has_token=False
    for entry in (p/"environ").read_bytes().split(b"\0"):
        k,sep,v=entry.partition(b"=")
        if not sep:continue
        if k==b"FILEPROXY_WRITE_TOKEN":has_token=bool(v)
        if k in names:env[k]=os.fsdecode(v)
    def resolve(value):return (cwd/Path(value).expanduser()).resolve()
    root=resolve(env.get(b"CHISEL_FILE_ROOT",str(fp)))
    extra={resolve(x) for x in env.get(b"CHISEL_DATA_ROOT","").split(os.pathsep) if x.strip()}
    legacy={root.parent,*[resolve(x) for x in env.get(b"CHISEL_LEGACY_ROOTS","").split(os.pathsep) if x.strip()]}
    private=(Path.home()/".config/fileproxy").resolve()
    def overlap(roots):
        return any(x==private or x in private.parents or private in x.parents for x in roots)
    result={"stage":"mogwai-daisy-runtime-preflight","tokenConfigured":has_token,"legacySourceOverlap":overlap(legacy),
            "runtimeFileRootOverlap":overlap({root,data,*extra})}
    sys.path.insert(0,str(fp))
    try:
        from fileproxy.core import load_config,roots_from
        result["configuredRootsOverlap"]=overlap(roots_from(load_config()).values())
    except (ImportError,OSError,ValueError,TypeError):result["configuredRootsUnavailable"]=True
    return result

if __name__=="__main__":
    try:print(json.dumps(inspect(),sort_keys=True))
    except (OSError,ValueError,KeyError,TypeError):print(json.dumps({"stage":"mogwai-daisy-runtime-preflight-blocked","reason":"listener-or-config-unavailable"}));sys.exit(1)
