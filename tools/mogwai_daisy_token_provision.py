#!/usr/bin/env python3
"""Provision only a dedicated owner-only Mogwai receipt token, never emit it."""
import json
import os
from pathlib import Path
import re
import secrets
import stat


def provision(directory):
    st=directory.lstat()
    if not stat.S_ISDIR(st.st_mode) or st.st_uid!=os.getuid() or st.st_mode&0o077:raise ValueError("unsafe-private-directory")
    path=directory/"mogwai-share-token"
    try:
        fd=os.open(path,os.O_WRONLY|os.O_CREAT|os.O_EXCL|os.O_NOFOLLOW,0o600)
    except FileExistsError:
        fd=os.open(path,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
        with os.fdopen(fd,"rb") as f:
            info=os.fstat(f.fileno())
            if not stat.S_ISREG(info.st_mode) or info.st_uid!=os.getuid() or stat.S_IMODE(info.st_mode)!=0o600 or info.st_size>128:raise ValueError("unsafe-existing-token")
            saved=f.read(129)
            if not re.fullmatch(rb"[A-Za-z0-9_-]{43,96}\n?",saved):raise ValueError("invalid-existing-token")
        return False
    with os.fdopen(fd,"w",encoding="ascii") as f:
        f.write(secrets.token_urlsafe(32)+"\n");f.flush();os.fsync(f.fileno())
    fd=os.open(directory,os.O_RDONLY|os.O_DIRECTORY)
    try:os.fsync(fd)
    finally:os.close(fd)
    return True

if __name__=="__main__":
    try:created=provision(Path.home()/".config/fileproxy");print(json.dumps({"stage":"mogwai-dedicated-share-token-provisioned","created":created,"tokenValueDisclosed":False}))
    except (OSError,ValueError):print(json.dumps({"stage":"mogwai-token-provision-blocked","reason":"private-token-file-unavailable"}));raise SystemExit(1)
