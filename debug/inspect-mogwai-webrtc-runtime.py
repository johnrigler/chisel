#!/usr/bin/env python3
"""Redacted read-only inspection after the isolated runtime-stage wrapper failed."""
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import platform
import pwd
import shutil
import stat
import sys

EXPECTED = {"schema":"mogwai-webrtc-runtime-v1","stage":"ready",
            "sourceRevision":"e78693377e3f8c3d8ad1ce88c8bca455c6b3fa94",
            "lockSha256":"2f283574c80f4aa5ffd7d0e17af53380da159addb1ed0036bf0d1b30867083f0",
            "aiortc":"1.18.0","cryptography":"50.0.0","loopbackTests":6,
            "serverEnrollment":False,"serviceStarted":False,"keysEnrolled":False}

def dir_meta(path, mode=None):
    try:s=path.lstat()
    except FileNotFoundError:return "absent"
    except OSError:return "unavailable"
    if not stat.S_ISDIR(s.st_mode) or s.st_uid!=os.getuid() or stat.S_IMODE(s.st_mode)&0o022:
        return "unsafe"
    if mode is not None and stat.S_IMODE(s.st_mode)!=mode:return "unsafe"
    return "metadata-ok"

def marker(path):
    try:
        fd=os.open(path,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
        with os.fdopen(fd,"rb") as stream:
            s=os.fstat(stream.fileno())
            if not stat.S_ISREG(s.st_mode) or s.st_uid!=os.getuid() or stat.S_IMODE(s.st_mode)!=0o600 or s.st_nlink!=1 or s.st_size>2048:return "unsafe"
            data=json.loads(stream.read(2049))
            return "exact" if data==EXPECTED else "mismatch"
    except FileNotFoundError:return "absent"
    except (ValueError,OSError,TypeError):return "unavailable"

def inspect():
    uid=os.getuid();account=pwd.getpwuid(uid);home=Path(account.pw_dir)
    out={"schema":"mogwai-webrtc-runtime-inspection-v1",
         "expectedJohn":account.pw_name=="john" and uid!=0,
         "homeCanonical":home.resolve()==home and home==Path.home(),
         "python312":sys.version_info[:2]==(3,12),
         "x86_64":platform.machine()=="x86_64",
         "venvModule":importlib.util.find_spec("venv") is not None,
         "ensurepipModule":importlib.util.find_spec("ensurepip") is not None}
    if not out["expectedJohn"] or not out["homeCanonical"]:return out
    out["homeDirectory"]=dir_meta(home)
    config=home/".config";out["configDirectory"]=dir_meta(config)
    if out["homeDirectory"]!="metadata-ok" or out["configDirectory"]!="metadata-ok":return out
    out["freeGiBAtLeast1"]=shutil.disk_usage(config).free>=1024**3
    root=config/"mogwai-webrtc-peer";out["peerDirectory"]=dir_meta(root,0o700)
    if out["peerDirectory"]!="metadata-ok":return out
    target=root/"runtime-1.18.0-msie-v0";out["runtimeDirectory"]=dir_meta(target,0o700)
    if out["runtimeDirectory"]!="metadata-ok":return out
    out["readyMarker"]=marker(target/"ready.json")
    out["venvDirectory"]=dir_meta(target/"venv")
    # Only an exact public-source lock hash is compared. No keys or tokens.
    lock=target/"requirements.lock"
    try:
        fd=os.open(lock,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
        with os.fdopen(fd,"rb") as stream:
            s=os.fstat(stream.fileno())
            out["lockMatches"]=stat.S_ISREG(s.st_mode) and s.st_uid==uid and s.st_size<8192 and hashlib.sha256(stream.read(8192)).hexdigest()==EXPECTED["lockSha256"]
    except OSError:out["lockMatches"]=False
    return out

if __name__=="__main__":
    try: result=inspect()
    except Exception: result={"schema":"mogwai-webrtc-runtime-inspection-v1","inspection":"unavailable"}
    print(json.dumps(result,sort_keys=True))
