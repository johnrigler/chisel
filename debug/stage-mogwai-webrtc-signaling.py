#!/usr/bin/env python3
"""Stage the fixed signed hostname peer in the existing owner-private runtime."""
import contextlib
import hashlib
import io
import json
import os
from pathlib import Path
import pwd
import stat
import subprocess
import sys
import tempfile
import urllib.request

REV="e13f8e32829327233dc0ad0fa908f831eef29524"
HOST_PIN="msie:v0:c4cf26a72309ea4f732336111415522ea79eaf072990722f1a3afb3d677980a2"
FILES={
 "tools/msie.py":"619ac4f7b8f4eb810f396415cf0f2ca522fee82c",
 "native-ssh/server/webrtc-peer.py":"77b5321a097885754343bd558baab83b62e2b139",
 "native-ssh/server/webrtc_signaling.py":"838a2e870b42ae1ce207ded5a44e6728a2305b94",
 "native-ssh/server/webrtc-signaling-stdio.py":"dee71e073ecb22023e75b7c2cb4c7c8b9f202a17",
 "tests/test_webrtc_signaling.py":"858aeacfef5923f286c1ce8c6acb1c7c1d0632cd",
 "tools/enroll_webrtc_devices.py":"a3e0884e6b9c505abbf6582c4d1f85decb4e4c69",
}
LAUNCHER=b'''#!/bin/bash
set -euo pipefail
[[ $# -eq 0 ]] || exit 77
root="$HOME/.config/mogwai-webrtc-peer"
exec /usr/bin/env -i HOME="$HOME" PATH=/usr/bin:/bin LANG=C.UTF-8 \\
  PYTHONPATH="$root/peer-signaling-v1/tools" MOGWAI_FIXED_SIGNAL=hostname-v1 \\
  "$root/runtime-1.18.0-msie-v0/venv/bin/python" -B "$root/peer-signaling-v1/native-ssh/server/webrtc-signaling-stdio.py"
'''

def blob(data):
    return hashlib.sha1(b"blob "+str(len(data)).encode()+b"\0"+data).hexdigest()

def guard(path):
    s=path.lstat()
    if not stat.S_ISDIR(s.st_mode) or s.st_uid!=os.getuid() or stat.S_IMODE(s.st_mode)!=0o700:
        raise ValueError("unsafe-directory")

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):return None

def download(name,expected):
    url=f"https://raw.githubusercontent.com/johnrigler/mogwai/{REV}/{name}"
    with urllib.request.build_opener(NoRedirect()).open(url,timeout=15) as r:
        data=r.read(100001)
    if len(data)>100000 or blob(data)!=expected:raise ValueError("unverified-source")
    return data

def main():
    os.umask(0o077)
    stage="owner"
    try:
        uid=os.getuid();account=pwd.getpwuid(uid);home=Path(account.pw_dir)
        if uid==0 or account.pw_name!="john" or home!=Path.home() or home.resolve()!=home:raise ValueError("wrong-owner")
        root=home/".config"/"mogwai-webrtc-peer"
        stage="private-runtime";guard(root)
        runtime=root/"runtime-1.18.0-msie-v0";guard(runtime)
        py=runtime/"venv"/"bin"/"python"
        if not py.is_file() or py.resolve()!=Path(sys.executable).resolve():raise ValueError("wrong-runtime")
        with contextlib.redirect_stdout(io.StringIO()):
            sys.path.insert(0,str(home/"mnt"/"fileProxy"))
            from fileproxy.core import load_config,roots_from
            from fileproxy.server import chisel
            roots=[Path(p).resolve() for p in (*roots_from(load_config()).values(),*chisel.ALLOWED_SOURCE_ROOTS)]
        dest=root.resolve()
        if any(p==dest or p in dest.parents or dest in p.parents for p in roots):raise ValueError("overlap")
        stage="pinned-source"
        with tempfile.TemporaryDirectory(prefix="mogwai-signaling-stage-") as temp:
            work=Path(temp)
            for name,expected in FILES.items():
                path=work/name;path.parent.mkdir(mode=0o700,parents=True,exist_ok=True)
                path.write_bytes(download(name,expected))
            # Reuse the existing private state boundary and atomic put-once.
            sys.path.insert(0,str(work/"tools"))
            from enroll_webrtc_devices import READY,private_bytes,put_once
            if json.loads(private_bytes(runtime/"ready.json",2048))!=READY:raise ValueError("runtime-marker")
            stage="existing-identity"
            # Dedicated isolated venv reads existing key, never creates one.
            test_source=work/"native-ssh"/"server"
            code=("import json,sys;from pathlib import Path;from webrtc_signaling import existing_identity,public_key;"
                  "from msie import fingerprint;k,p=existing_identity(Path(sys.argv[1]));"
                  "print(json.dumps({'publicKey':public_key(k),'fingerprint':fingerprint(public_key(k)),'pins':len(p)}))")
            result=subprocess.run([str(py),"-B","-c",code,str(root)],
                env={"HOME":str(home),"PATH":"/usr/bin:/bin","LANG":"C.UTF-8",
                     "PYTHONPATH":str(work/"tools")+":"+str(test_source)},
                capture_output=True,timeout=10,check=False)
            identity=json.loads(result.stdout)
            if result.returncode or set(identity)!={"publicKey","fingerprint","pins"} or identity["fingerprint"]!=HOST_PIN or identity["pins"]!=2:raise ValueError("identity-mismatch")
            stage="loopback-tests"
            result=subprocess.run([str(py),"-B","-m","unittest","discover","-s","tests","-p","test_webrtc_signaling.py","-v"],
                cwd=work,env={"HOME":str(home),"PATH":"/usr/bin:/bin","LANG":"C.UTF-8"},
                capture_output=True,timeout=90,check=False)
            if result.returncode or b"Ran 11 tests" not in result.stderr or b"skipped" in result.stderr.lower():raise ValueError("test-failed")
            stage="publish-private-helper"
            output=root/"peer-signaling-v1";output.mkdir(mode=0o700,exist_ok=True);guard(output)
            for name in FILES:
                if name.startswith("tests/") or name=="tools/enroll_webrtc_devices.py":continue
                parent=output
                for component in Path(name).parts[:-1]:
                    parent=parent/component;parent.mkdir(mode=0o700,exist_ok=True);guard(parent)
                put_once(output/name,(work/name).read_bytes())
            put_once(root/"run-signed-hostname-peer",LAUNCHER,0o700)
            marker={"schema":"mogwai-webrtc-signaling-v1","sourceRevision":REV,"publicKey":identity["publicKey"],
                    "launcherSha256":hashlib.sha256(LAUNCHER).hexdigest()}
            put_once(root/"signaling-ready-v1.json",(json.dumps(marker,sort_keys=True,separators=(",",":"))+"\n").encode())
            print(json.dumps({"schema":"mogwai-webrtc-signaling-stage-v1","ready":True,"sourceRevision":REV,
                              "hostPublicFingerprint":HOST_PIN,"testCount":11,"launcherSha256":marker["launcherSha256"],
                              "gatewayEnabled":False,"browserConnected":False,"sshCredentialsChanged":False},sort_keys=True))
            return 0
    except Exception:
        print(json.dumps({"schema":"mogwai-webrtc-signaling-stage-v1","ready":False,"stage":stage,
                          "gatewayEnabled":False,"browserConnected":False,"sshCredentialsChanged":False},sort_keys=True))
        return 1
if __name__=="__main__":raise SystemExit(main())
