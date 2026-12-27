#!/usr/bin/env python3
"""Owner-private, parallel stage of a heartbeat-capable signed WebRTC helper."""
import hashlib,json,os,pwd,shutil,stat,subprocess,sys,tempfile,urllib.request
from pathlib import Path
REV="da2697836f83b36f6b3cf1ae2dbac569e25bc2d2"
FILES={
  "native-ssh/server/webrtc-peer.py": "cedaab3d5cec9cd62301f772a0cc2df69f87610d",
  "native-ssh/server/webrtc-signaling-stdio.py": "5cd11d406f2060df86cd77a9c896ed331350cc02",
  "native-ssh/server/webrtc_signaling.py": "81d51359fe6eb3b55375a508fc97f48c93dabd42",
  "native-ssh/server/crypto_identity.py": "a4e32c1790c10765451da21345332512afe00015",
  "tools/msie.py": "619ac4f7b8f4eb810f396415cf0f2ca522fee82c",
  "tests/test_webrtc_peer.py": "b43a1806cea5e248501451c97e5046a5f1a7c3e0",
  "tests/test_webrtc_signaling.py": "2338a6e77a4bd2cc8c804d7bc8b7992099904771",
  "tests/test_crypto_identity.py": "db5c8e6f6482b6535579fa76ae01205ddea67749",
  "tests/mogwai-crypto-link-vector.json": "da3757e9d940374f3ff1f7895bb7c64427ad90f3"
}
LAUNCHER=b'''#!/bin/bash
set -euo pipefail
[[ $# -eq 0 ]] || exit 77
root="$HOME/.config/mogwai-webrtc-peer"
exec /usr/bin/env -i HOME="$HOME" PATH=/usr/bin:/bin LANG=C.UTF-8 \\
  PYTHONPATH="$root/peer-heartbeat-v12/tools" MOGWAI_FIXED_SIGNAL=hostname-v1 \\
  "$root/runtime-1.18.0-msie-v0/venv/bin/python" -B "$root/peer-heartbeat-v12/native-ssh/server/webrtc-signaling-stdio.py"
'''
SHA=hashlib.sha256(LAUNCHER).hexdigest()
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):return None
def blob(b):return hashlib.sha1(b"blob "+str(len(b)).encode()+b"\x00"+b).hexdigest()
def guard(p):
    s=p.lstat()
    if not stat.S_ISDIR(s.st_mode) or s.st_uid!=os.getuid() or stat.S_IMODE(s.st_mode)!=0o700 or p.resolve()!=p:raise ValueError("unsafe private directory")
def read(p,maximum=100000,mode=0o600):
    fd=os.open(p,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
    with os.fdopen(fd,"rb") as f:
        s=os.fstat(f.fileno())
        if not stat.S_ISREG(s.st_mode) or s.st_uid!=os.getuid() or s.st_nlink!=1 or stat.S_IMODE(s.st_mode)!=mode or s.st_size>maximum:raise ValueError("unsafe private file")
        return f.read(maximum+1)
def download(name,expected):
    with urllib.request.build_opener(NoRedirect()).open(f"https://raw.githubusercontent.com/johnrigler/mogwai/{REV}/{name}",timeout=15) as r:data=r.read(100001)
    if len(data)>100000 or blob(data)!=expected:raise ValueError("source mismatch")
    return data
def main():
    os.umask(0o077)
    stage="owner";work=None;counts={}
    try:
        account=pwd.getpwuid(os.getuid());home=Path(account.pw_dir)
        if account.pw_name!="john" or os.getuid()==0 or home!=Path.home() or home.resolve()!=home:raise ValueError("wrong owner")
        root=home/".config/mogwai-webrtc-peer";guard(root)
        runtime=root/"runtime-1.18.0-msie-v0";guard(runtime)
        target=root/"peer-heartbeat-v12"
        stage="existing-path"
        # Preserve the current signed gateway and enrollment; do not touch keys.
        old=read(root/"run-signed-hostname-peer",4096,0o700)
        if hashlib.sha256(old).hexdigest()!="84b63d0cd7b0e84ddcb18dae2ce39c07c2f6c7c0d439f3c5d57ec189742fa112":raise ValueError("existing launcher changed")
        guard(root/"peer-heartbeat-v11")
        if hashlib.sha256(read(root/"peer-heartbeat-v11/run-signed-heartbeat-peer",4096,0o700)).hexdigest()!="bdd98b2f1594109038707af1e803cc1c891af5d483d2c1759fae2f5a44addf53":raise ValueError("existing cue launcher changed")
        if target.exists() or target.is_symlink():raise ValueError("target already exists")
        stage="pinned-sources"
        work=Path(tempfile.mkdtemp(prefix=".heartbeat-",dir=root));guard(work)
        for name,digest in FILES.items():
            p=work/name;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(download(name,digest))
        stage="real-transport-tests"
        py=runtime/"venv/bin/python"
        env={"HOME":str(home),"PATH":"/usr/bin:/bin","LANG":"C.UTF-8","PYTHONNOUSERSITE":"1"}
        for name,count in [("test_webrtc_peer.py",24),("test_webrtc_signaling.py",27),("test_crypto_identity.py",4)]:
            result=subprocess.run([str(py),"-B","-m","unittest","discover","-s","tests","-p",name,"-v"],cwd=work,env=env,capture_output=True,timeout=120)
            if result.returncode or f"Ran {count} tests".encode() not in result.stderr or b"skipped" in result.stderr.lower():raise ValueError("test failure")
            counts[name]=count
        stage="atomic-publish"
        launcher=work/"run-signed-heartbeat-peer";launcher.write_bytes(LAUNCHER);launcher.chmod(0o700)
        marker={"schema":"mogwai-webrtc-heartbeat-v12","sourceRevision":REV,"launcherSha256":SHA}
        (work/"ready.json").write_text(json.dumps(marker,separators=(",",":"))+"\n")
        if target.exists() or target.is_symlink():raise ValueError("target raced")
        work.rename(target);work=None
        guard(target)
        if read(target/"run-signed-heartbeat-peer",4096,0o700)!=LAUNCHER:raise ValueError("launcher mismatch")
        print(json.dumps({"schema":"mogwai-webrtc-heartbeat-stage-v12","ready":True,"sourceRevision":REV,"launcherSha256":SHA,"tests":counts,"threeRemoteFrames":True,"intervalSeconds":3,"liveContinuous":True,"maximumConcurrentPeers":2,"ackPauseSeconds":12,"ackGraceSeconds":120,"maxPendingFrames":4,"privateDiagnostics":True,"peerJoinNotices":True,"sharedCueBridge":True,"cueLayout":True,"cuePlayback":True,"videoLoad":True,"videoOpen":True,"gameControl":True,"videoLinks":True,"existingPeerChanged":False,"serviceRestarted":False,"ownerEnrollmentChanged":False},sort_keys=True));return 0
    except Exception as exc:
        print(json.dumps({"schema":"mogwai-webrtc-heartbeat-stage-v12","ready":False,"stage":stage,"error":type(exc).__name__,"tests":counts},sort_keys=True));return 1
    finally:
        if work is not None:shutil.rmtree(work,ignore_errors=True)
if __name__=="__main__":sys.exit(main())
