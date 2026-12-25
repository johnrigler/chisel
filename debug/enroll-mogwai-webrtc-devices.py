#!/usr/bin/env python3
"""Enroll the owner's two explicitly supplied device pins from a private journal."""
import contextlib
import hashlib
import io
import json
import os
from pathlib import Path
import pwd
import re
import stat
import subprocess
import sys
import tempfile
import urllib.request

MOGWAI_REV="7188f97748e96332b0aa624722a748fcd2068c8f"
DAISY_REV="99092cf97fc81c5ab5fbe5a2de4915865d65647b"
DAISY_BLOB="2b8c4445ac634935c404888f36abcbcf26432e37"
PATH="journal/dot/2026-12-25.md"
FILES={
 "tools/enroll_webrtc_devices.py":("enroll.py","a3e0884e6b9c505abbf6582c4d1f85decb4e4c69"),
 "native-ssh/server/webrtc-peer.py":("source/native-ssh/server/webrtc-peer.py","77b5321a097885754343bd558baab83b62e2b139"),
 "tests/test_webrtc_peer.py":("source/tests/test_webrtc_peer.py","1a7eb55703937225b9359fecd775f41f1e31c55e"),
 "tools/msie.py":("source/tools/msie.py","619ac4f7b8f4eb810f396415cf0f2ca522fee82c"),
}

def blob(data):
    return hashlib.sha1(b"blob "+str(len(data)).encode()+b"\0"+data).hexdigest()

def parse_pins(data):
    if len(data)>262144 or blob(data)!=DAISY_BLOB:
        raise ValueError("private-input-unverified")
    text=data.decode("utf-8")
    patterns={"chromebook":r"^- \*\*Authorized public device fingerprint:\*\* (msie:v0:[0-9a-f]{64})$",
              "phone":r"^- \*\*Authorized phone public device fingerprint:\*\* (msie:v0:[0-9a-f]{64})$"}
    pins={}
    for device,pattern in patterns.items():
        matches=re.findall(pattern,text,re.MULTILINE)
        if len(matches)!=1:raise ValueError("private-input-ambiguous")
        pins[device]=matches[0]
    if len(set(pins.values()))!=2:raise ValueError("duplicate-pin")
    return pins

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):return None

def fetch(name,expected):
    with urllib.request.build_opener(NoRedirect()).open(
        f"https://raw.githubusercontent.com/johnrigler/mogwai/{MOGWAI_REV}/{name}",timeout=15
    ) as response:
        data=response.read(100001)
    if len(data)>100000 or blob(data)!=expected:raise ValueError("source-unverified")
    return data

def private_dir(path):
    s=path.lstat()
    if not stat.S_ISDIR(s.st_mode) or s.st_uid!=os.getuid() or stat.S_IMODE(s.st_mode)!=0o700:
        raise ValueError("unsafe-directory")

def main():
    os.umask(0o077)
    stage="owner"
    try:
        uid=os.getuid();account=pwd.getpwuid(uid);home=Path(account.pw_dir)
        if uid==0 or account.pw_name!="john" or home!=Path.home() or home.resolve()!=home:raise ValueError("wrong-owner")
        root=home/".config"/"mogwai-webrtc-peer"
        stage="private-runtime"
        private_dir(root);runtime=root/"runtime-1.18.0-msie-v0";private_dir(runtime)
        py=runtime/"venv"/"bin"/"python"
        if py.resolve()!=Path(sys.executable).resolve() or not py.is_file():raise ValueError("wrong-interpreter")
        # Check existing FileProxy served roots without printing or modifying config.
        with contextlib.redirect_stdout(io.StringIO()):
            sys.path.insert(0,str(home/"mnt"/"fileProxy"))
            from fileproxy.core import load_config,roots_from
            from fileproxy.server import chisel
            roots=[Path(p).resolve() for p in (*roots_from(load_config()).values(),*chisel.ALLOWED_SOURCE_ROOTS)]
        dest=root.resolve()
        if any(p==dest or p in dest.parents or dest in p.parents for p in roots):raise ValueError("overlap")
        stage="private-daisy-pin"
        sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"tools"))
        from mogwai_daisy_share_publish import verify_private,gh_api,entry_bytes
        verify_private()
        entry=gh_api(f"repos/johnrigler/daisy_2026/contents/{PATH}?ref={DAISY_REV}")
        if not isinstance(entry,dict) or entry.get("sha")!=DAISY_BLOB:raise ValueError("private-input-unverified")
        pins=parse_pins(entry_bytes(entry))
        stage="pinned-source"
        with tempfile.TemporaryDirectory(prefix="mogwai-peer-enrollment-") as tmp:
            path=Path(tmp)
            for name,(relative,expected) in FILES.items():
                f=path/relative;f.parent.mkdir(parents=True,exist_ok=True);f.write_bytes(fetch(name,expected))
            stage="enroll"
            result=subprocess.run([str(py),"-B",str(path/"enroll.py")],
                 input=json.dumps(pins,sort_keys=True).encode(),env={"HOME":str(home),"PATH":"/usr/bin:/bin","LANG":"C.UTF-8"},
                 capture_output=True,timeout=110,check=False)
            if result.returncode or len(result.stdout)>2048:raise ValueError("enrollment-not-verified")
            out=json.loads(result.stdout)
            fields={"schema","ready","trustedDeviceCount","hostPublicFingerprint","loopbackTests","sshCredentialsChanged","serviceStarted","browserConnected"}
            if set(out)!=fields or out["schema"]!="mogwai-webrtc-enrollment-v1" or out["ready"] is not True or out["trustedDeviceCount"]!=2 or out["loopbackTests"]!=10 or any(out[k] is not False for k in ("sshCredentialsChanged","serviceStarted","browserConnected")) or not isinstance(out["hostPublicFingerprint"],str) or not re.fullmatch(r"msie:v0:[0-9a-f]{64}",out["hostPublicFingerprint"]) or out["hostPublicFingerprint"] in pins.values():
                raise ValueError("invalid-receipt")
            # Public host operational identity only. Never print owner device pin,
            # private journal contents, or any SSH/operational private key.
            print(json.dumps(out,sort_keys=True));return 0
    except Exception:
        print(json.dumps({"schema":"mogwai-webrtc-enrollment-v1","ready":False,"stage":stage,"sshCredentialsChanged":False,"serviceStarted":False,"browserConnected":False},sort_keys=True))
        return 1

if __name__=="__main__":
    raise SystemExit(main())
