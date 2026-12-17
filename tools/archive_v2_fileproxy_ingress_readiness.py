#!/usr/bin/env python3
"""Inventory narrowly scoped FileProxy proxy configuration without changing ingress."""
import json
import os
from pathlib import Path
import re
import shutil
import stat
import subprocess

ROOT=Path("/etc/apache2")
DIRS=(ROOT/"sites-enabled",ROOT/"conf-enabled")
RULE=re.compile(r'''(?im)^[ \t]*(?:ProxyPass(?:Match)?|ProxyPassReverse|RewriteRule|<Location(?:Match)?)\s+[^\n#]{0,180}/fileproxy(?:[/\"'\s>\$]|$)''')
BACKEND=re.compile(r'''https?://(?:127\.0\.0\.1|localhost|\[::1\]):(47799|7799)(?:[/\"'\s]|$)''')
METHOD=re.compile(r'(?im)^\s*(?:<Limit(?:Except)?\b|RewriteCond\s+%\{REQUEST_METHOD\})')

def inventory(paths):
    out={"candidateFiles":0,"readableFiles":0,"opaqueFiles":0,
         "fileProxyPathRule":False,"loopback47799InMatchedFile":False,
         "loopback7799InMatchedFile":False,"methodControlInMatchedFile":False,
         "effectiveRuleProven":False}
    for f in paths:
        out["candidateFiles"]+=1
        try:
            real=f.resolve(strict=True)
            # Never follow an arbitrary site include outside this config tree.
            if not real.is_relative_to(ROOT): raise ValueError()
            fd=os.open(real,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
            with os.fdopen(fd,"rb") as s:
                size=os.fstat(s.fileno())
                if not stat.S_ISREG(size.st_mode) or size.st_size>131072: raise ValueError()
                raw=s.read(131073)
            if len(raw)>131072: raise ValueError()
            cfg="\n".join(l for l in raw.decode(errors="replace").splitlines() if not l.lstrip().startswith("#"))
            out["readableFiles"]+=1
            if RULE.search(cfg):
                out["fileProxyPathRule"]=True
                values=set(BACKEND.findall(cfg))
                for port in ("47799","7799"):out[f"loopback{port}InMatchedFile"] |= port in values
                out["methodControlInMatchedFile"] |= bool(METHOD.search(cfg))
        except (OSError,ValueError):
            out["opaqueFiles"]+=1
    return out

def permission_list():
    # Ask sudo only for policy/list information about an exact documented
    # configtest command. Never call the command, reload, elevate, or print policy.
    sudo=shutil.which("sudo")
    exe=next((p for p in ("/usr/sbin/apache2ctl","/usr/sbin/apachectl") if Path(p).is_file()),None)
    if not sudo or not exe:return "not-available"
    try:
        q=subprocess.run([sudo,"-n","-l","--",exe,"configtest"],stdin=subprocess.DEVNULL,
                         stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=6)
    except (OSError,subprocess.TimeoutExpired):return "unconfirmed"
    return "listed" if q.returncode==0 else "unconfirmed"

def main():
    paths=[]
    for d in DIRS:
        if d.is_dir() and not d.is_symlink():
            for f in d.iterdir():
                if len(paths)>=65:break
                if not f.name.startswith("."):paths.append(f)
    if len(paths)>64:
        print(json.dumps({"status":"blocked-bounded-config-inventory", "changed":False}));return 2
    print(json.dumps({"status":"read-only-ingress-inventory","config":inventory(paths),
                      "configtestPolicyListing":permission_list(),"changed":False,
                      "writerFenceProven":False},sort_keys=True))
    return 0
if __name__=="__main__":raise SystemExit(main())
