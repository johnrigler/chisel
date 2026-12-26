#!/usr/bin/env python3
"""Stage an owner-private text-only PeerJS client in the existing aiortc runtime."""
import hashlib, json, os, pwd, shutil, stat, subprocess, sys, tempfile
from pathlib import Path
import urllib.request

REV="ebb9f3950ed25915fcd848b3af469242336419ea"
FILES={
 "python_peer.py":"74c8b50d2138d359e6e1844174c681c840408bde",
 "cue_probe.py":"fec28377cbcc982a72fec4f3b76f42f31a4d2105",
 "test_cue_probe.py":"3a8417b86fc2680a2d22a1b6aec6592615f5a577",
 "rigler-wheels.lock":"2b6ad180266505e73e86dcbe5ef149a3eeea97ad",
}
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs): return None
def blob(b):return hashlib.sha1(b"blob "+str(len(b)).encode()+b"\x00"+b).hexdigest()
def guard(p):
    s=p.lstat()
    if not stat.S_ISDIR(s.st_mode) or s.st_uid!=os.getuid() or stat.S_IMODE(s.st_mode)!=0o700 or p.resolve()!=p:
        raise ValueError("unsafe-private-directory")
def download(f,digest):
    url=f"https://raw.githubusercontent.com/johnrigler/Peer-to-Peer-Cue-System/{REV}/python/{f}"
    with urllib.request.build_opener(NoRedirect()).open(url,timeout=15) as r: data=r.read(100001)
    if len(data)>100000 or blob(data)!=digest: raise ValueError("source-mismatch")
    return data
def run(args,env,cwd,timeout):
    return subprocess.run(args,cwd=cwd,env=env,capture_output=True,text=True,timeout=timeout)
def main():
    os.umask(0o077)
    result={"schema":"mogwai-cue-cli-stage-v1","sourceRevision":REV,"ready":False,"tests":0,"networkProbe":None,"publicListener":False,"existingRuntimeChanged":False}
    stage="owner"
    work=None
    try:
        owner=pwd.getpwuid(os.getuid());home=Path(owner.pw_dir)
        if owner.pw_name!="john" or os.getuid()==0 or home!=Path.home() or home.resolve()!=home:raise ValueError("wrong-owner")
        root=home/".config/mogwai-webrtc-peer";guard(root)
        runtime=root/"runtime-1.18.0-msie-v0";guard(runtime)
        py=runtime/"venv/bin/python"
        stage="existing-runtime"
        env={"HOME":str(home),"PATH":"/usr/bin:/bin","LANG":"C.UTF-8","PYTHONNOUSERSITE":"1"}
        check=run([str(py),"-B","-c","import aiortc; print(aiortc.__version__)"],env,root,15)
        if check.returncode or check.stdout.strip()!="1.18.0":raise ValueError("runtime-drift")
        target=root/"cue-cli-v1"
        if target.exists() or target.is_symlink():raise ValueError("target-already-present")
        if shutil.disk_usage(root).free<100*1024*1024:raise ValueError("insufficient-free-space")
        work=Path(tempfile.mkdtemp(prefix=".cue-cli-",dir=root));guard(work)
        stage="pinned-sources"
        for f,h in FILES.items():(work/f).write_bytes(download(f,h))
        stage="locked-overlay"
        wheels=work/"wheels";wheels.mkdir()
        overlay=work/"overlay";overlay.mkdir()
        pip=[str(py),"-B","-m","pip","--isolated","--disable-pip-version-check"]
        locked=["--require-hashes","--only-binary=:all:","--no-deps","-r",str(work/"rigler-wheels.lock")]
        p=run(pip+["download","--index-url","https://pypi.org/simple","--dest",str(wheels)]+locked,env,work,90)
        if p.returncode:raise ValueError("wheel-download-failed")
        p=run(pip+["install","--no-index","--find-links",str(wheels),"--target",str(overlay)]+locked,env,work,60)
        if p.returncode:raise ValueError("wheel-install-failed")
        shutil.rmtree(wheels)
        testenv={**env,"PYTHONPATH":str(overlay)}
        stage="local-text-test"
        p=run([str(py),"-B","-m","unittest","-v","test_cue_probe.py"],testenv,work,30)
        if p.returncode or "Ran 3 tests" not in p.stderr:raise ValueError("local-tests-failed")
        result["tests"]=3
        stage="atomic-publish"
        for name,script in [("run-cue-peer","python_peer.py"),("run-cue-probe","cue_probe.py")]:
            launcher=work/name
            launcher.write_text('#!/bin/sh\nset -eu\nbase=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd -P)\nexport PYTHONNOUSERSITE=1\nexport PYTHONPATH="$base/overlay"\nexec "$base/../runtime-1.18.0-msie-v0/venv/bin/python" -B "$base/'+script+'" "$@"\n')
            launcher.chmod(0o700)
        (work/"ready.json").write_text(json.dumps({"schema":"mogwai-cue-cli-ready-v1","sourceRevision":REV,"blobs":FILES})+"\n")
        if target.exists() or target.is_symlink():raise ValueError("target-raced")
        work.rename(target);work=None
        guard(target);result["ready"]=True
        stage="peerjs-cloud-probe"
        p=run([str(target/"run-cue-probe"),"--loopback","--timeout","40"],env,target,65)
        try:
            data=json.loads(p.stdout.strip())
            if data.get("schema")!="cue-text-probe-v1":raise ValueError("invalid-probe")
            result["networkProbe"]={k:data.get(k) for k in ("signaling","channelOpen","textSent","ackReceived","phase","error","errors")}
        except Exception:result["networkProbe"]={"result":"unavailable"}
        result["probeExit"]=p.returncode
        print(json.dumps(result,sort_keys=True));return 0
    except Exception as exc:
        result["stage"]=stage;result["error"]=type(exc).__name__
        print(json.dumps(result,sort_keys=True));return 1
    finally:
        if work is not None:shutil.rmtree(work,ignore_errors=True)
if __name__=="__main__":sys.exit(main())
