#!/usr/bin/env python3
"""One guarded transport continuation for the already verified 2019 commit."""
import argparse
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import stat
import sys
import time
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import (FINAL, OLD, ROOT, SAFE_INHERITED, URL, commands, hook_text, idle,
    inherited_worker, parse, private_state, public_repo, public_tip, require, scope_proof,
    validate_proof, verify_frozen, workflow_states)
from archive_v2_classify_2022 import private
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_guard_2019 import PRIOR,locks,offline
from archive_v2_reconcile_attempt_2019 import checked,classification
from archive_v2_observe_queue_2019 import snapshot,queue_openers

EXACT="fcdf1a229bb19e0b6a606aad0335eca4c9f04dd4"
EXPECTED={449390796:"disabled_manually",449390856:"disabled_manually"}
ORIGINAL_REQUEST="cda16a88ad35b62e447df800a108185a76a217ae"
PACK_CAP=192*1024*1024
SSH_URL="git@github.com:johnrigler/chisel_2019.git"
SSH_ARGS=["ssh","-o","BatchMode=yes","-o","StrictHostKeyChecking=yes","-o","ConnectTimeout=7","-o","HostName=github.com"]
PHASE="initial"

def note(stage,event,**fields):
    global PHASE
    PHASE=event
    fd=os.open(stage/"retry-status.jsonl",os.O_WRONLY|os.O_CREAT|os.O_APPEND|os.O_NOFOLLOW,0o600)
    with os.fdopen(fd,"a") as f:
        f.write(json.dumps({"event":event,"candidate":EXACT,**fields},sort_keys=True)+"\n")
        f.flush()
        os.fsync(f.fileno())

def git_env():
    require(all(not v.startswith("GIT_") or v in SAFE_INHERITED for v in os.environ),"inherited-git-override")
    return {**os.environ,"LC_ALL":"C","GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_NOSYSTEM":"1",
        "GIT_NO_LAZY_FETCH":"1","GIT_OPTIONAL_LOCKS":"0","GIT_TERMINAL_PROMPT":"0",
        "GIT_ALLOW_PROTOCOL":"ssh","GIT_SSH_COMMAND":" ".join(SSH_ARGS),
        "GCM_INTERACTIVE":"never","GH_PROMPT_DISABLED":"1"}

def copy_private_pack(source,stage,expected):
    fd=os.open(source,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
    with os.fdopen(fd,"rb") as f:
        before=os.fstat(f.fileno())
        require(stat.S_ISREG(before.st_mode) and before.st_uid==os.getuid() and before.st_nlink==1
            and not before.st_mode&0o077 and before.st_size==expected,"retained-pack-source-identity")
        target=stage/"fresh-exact-closure.pack"
        dst=os.open(target,os.O_WRONLY|os.O_CREAT|os.O_EXCL|os.O_NOFOLLOW,0o600)
        with os.fdopen(dst,"wb") as out:
            shutil.copyfileobj(f,out,1024*1024)
            out.flush()
            os.fsync(out.fileno())
        after=os.fstat(f.fileno())
    def key(s):return s.st_dev,s.st_ino,s.st_size,s.st_mtime_ns,s.st_ctime_ns
    require(key(before)==key(after)==key(source.lstat()) and target.stat().st_size==expected,
        "retained-pack-source-changed")
    return target

def verify_retained_pack(held,stage,g):
    # Git itself creates the .idx as 0444 even under umask 077. Do not
    # trust the prior index or relax the 0700 parent: rebuild it privately.
    pack=copy_private_pack(held/"tested-exact-closure.pack",stage,9710775)
    idx=pack.with_suffix(".idx")
    pack_hash=g("index-pack","--strict",str(pack),timeout=170).decode().strip()
    require(re.fullmatch("[0-9a-f]{40}",pack_hash) is not None,"private-rebuilt-index-hash")
    st=idx.lstat()
    require(stat.S_ISREG(st.st_mode) and st.st_uid==os.getuid() and st.st_nlink==1
        and not st.st_mode&0o133,"private-rebuilt-index-identity")
    ids=g("rev-list","--objects","--no-object-names",EXACT,"^"+OLD,timeout=80).decode().splitlines()
    require(len(ids)==2926 and len(set(ids))==2926 and
        all(re.fullmatch("[0-9a-f]{40}",oid) for oid in ids),"retained-closure-identity")
    indexed=g("verify-pack","-v",str(idx),timeout=90).decode().splitlines()
    have=[r.split()[0] for r in indexed if re.match("[0-9a-f]{40} (commit|tree|blob) ",r)]
    require(len(have)==2926 and set(have)==set(ids),"retained-packed-object-identity")
    data=("".join(oid+"\n" for oid in ids)).encode()
    rows=g("cat-file","--batch-check=%(objectname) %(objecttype) %(objectsize)",data=data,timeout=100).decode().splitlines()
    require(len(rows)==len(ids),"retained-size-inventory-count")
    blob_sizes=[]
    for oid,row in zip(ids,rows):
        match=re.fullmatch("([0-9a-f]{40}) (blob|tree|commit) ([0-9]+)",row)
        require(match is not None and match[1]==oid,"retained-size-inventory-row")
        if match[2]=="blob":blob_sizes.append(int(match[3]))
    require(max(blob_sizes,default=0)==21411214,"retained-blob-size-identity")

def queue_guard(control,baseline):
    current,ino,unstable=snapshot(control)
    require(not unstable and current==baseline,"queue-bytes-drift")
    require(not any(access=="write-capable" for _,access,_ in queue_openers(ino)),"queue-write-capable-opener")


def transport_reason(raw):
    lower=raw.lower()
    if any(v in lower for v in (b"gh006",b"gh013",b"protected branch",b"repository rule")):
        return "branch-policy"
    if any(v in lower for v in (b"rpc failed",b"http 5",b"http/2",b"unexpected disconnect",b"empty reply",b"curl 56")):
        return "http-transfer"
    if b"exceeds" in lower and (b"large" in lower or b"size" in lower):
        return "remote-pack-size"
    return classification(raw)

def ssh_old_ref(env):
    handshake=subprocess.run([*SSH_ARGS,"-T","git@github.com"],capture_output=True,env=env,timeout=16,check=False)
    require(handshake.returncode in {0,1} and re.search(
        br"(?m)^Hi johnrigler! You've successfully authenticated",handshake.stdout+handshake.stderr) is not None,
        "existing-ssh-owner-unverified")
    result=subprocess.run(["git","ls-remote","--exit-code",SSH_URL,"refs/heads/main"],
        capture_output=True,env=env,timeout=25,check=False)
    require(result.returncode==0 and result.stdout.strip()==f"{OLD}\trefs/heads/main".encode(),
        "ssh-ref-does-not-match-expected-old")

def push_args(scratch,hook):
    return ["git","--no-replace-objects","-C",str(scratch),"-c","core.hooksPath="+str(hook),
        "-c","credential.helper=","-c","pack.allowPackReuse=false","-c","pack.useBitmaps=false",
        "push","--porcelain","--no-thin","--no-follow-tags","--recurse-submodules=no",
        SSH_URL,EXACT+":refs/heads/main"]

def apply(a):
    state=private_state(a.state); root=private_state(a.dispatch_state); core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"retry-scratch-not-empty")
    worker=inherited_worker(root)
    previous=private_state(root/"archive-v2-2019-exact-checked-publish-v1")
    require(checked(root/"archive-v2-2019-exact-checked-publish-v1.started",80).decode().strip()
        =="9978fa4e8d518d621151da5335fcc9ffcd994001","checked-publish-request-mismatch")
    phase=[parse(x) for x in checked(previous/"retry-status.jsonl",5000).splitlines()]
    require(phase==[{"event":"private-pack-validation","candidate":EXACT},
        {"event":"same-candidate-pack-tested","candidate":EXACT,"packBytes":9710775,
         "exactObjectCount":2926,"largestNewBlobBytes":21411214}],"checked-publish-prior-stage-mismatch")
    baseline=parse(checked(private_state(previous/"queue")/"post-stop-queue-seal.json",16000))
    require(len(baseline)==3,"original-queue-count")
    env=git_env()
    require(checked(root/"archive-v2-2019-operator-publish-v1.started",80).decode().strip()==ORIGINAL_REQUEST,
        "retained-request-mismatch")
    retained=private_state(root/"archive-v2-2019-operator-publish-v1")
    operation=private_state(retained/"activation")
    rows=[parse(x) for x in checked(operation/"activation-transition.jsonl",16000).splitlines()]
    require([r["event"] for r in rows]==["pre-publication-verified","begin-writer-disable-449390796",
        "begin-writer-disable-449390856","normal-fast-forward-attempt"] and
        all(r["tree"]==FINAL and r["baseline"]==OLD for r in rows) and
        [r["commit"] for r in rows]==[None,None,None,EXACT],"retained-transition-mismatch")
    scratch=private_state(operation/"public-push-scratch"); hook=private_state(scratch/"guard-hooks")
    g=commands(scratch)
    require(checked(hook/"pre-push",5000)==hook_text(EXACT).encode(),"retained-hook-drift")
    require(g("show","-s","--format=%P %T",EXACT).decode().strip()==f"{OLD} {FINAL}","retained-candidate-drift")
    sealed=private_state(root/"archive-v2-preservation-v1/chisel_2019")
    draft=private_state(root/"archive-v2-2019-final-promotion-v1/draft")
    home=Path.home().resolve(strict=True); mount=(home/"mnt").resolve(strict=True)
    source=(ROOT/"chisel_2019").resolve(strict=True)
    control=home/".config/fileproxy";private(control)
    require(control.resolve(strict=True)==control and mount==ROOT and offline(),"fileproxy-stop-not-observed")
    live=(mount/"fileProxy").resolve(strict=True)
    verify_retained_pack(previous,state,g)
    with locks(control):
        def guard(rev):
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(live/"fp.py",0).values()),
                "archive-runtime-fence-lost")
            queue_guard(control,baseline)
            require(all(public_tip((mount/f"chisel_{year}").resolve(strict=True),year)==sha for year,sha in PRIOR.items()),
                "previous-annual-ref-drift")
            public_repo()
            require(public_tip(source,2019)==rev and workflow_states()==EXPECTED and idle(),"annual-ref-or-writer-fence")
            require(verify_frozen(source,sealed),"local-preservation-drift")
            queue_guard(control,baseline)
        b=9710775
        note(state,"retained-exact-closure-reverified",packBytes=b)
        guard(OLD);validate_proof(draft,core);scope_proof(scratch)
        for sample in range(7):
            require(offline(),"fileproxy-stop-not-observed")
            queue_guard(control,baseline)
            if sample!=6:time.sleep(2)
        note(state,"seven-queue-samples-match-captured-baseline",packBytes=b)
        ssh_old_ref(env)
        args=push_args(scratch,hook)
        trial=list(args); trial.insert(trial.index("push")+1,"--dry-run")
        p=subprocess.run(trial,capture_output=True,env=env,timeout=80,check=False)
        if p.returncode:
            return {"status":"2019-retry-held","reason":transport_reason(p.stdout+b"\n"+p.stderr),
                    "phase":"new-transport-dry-run","published":False,"packBytes":b}
        guard(OLD)
        require(checked(hook/"pre-push",5000)==hook_text(EXACT).encode(),"retained-hook-drift")
        queue_guard(control,baseline)
        note(state,"same-candidate-owner-ssh-fast-forward-attempt",packBytes=b)
        failure=None
        try:
            p=subprocess.run(args,capture_output=True,env=env,timeout=240,check=False)
            if p.returncode:failure=transport_reason(p.stdout+b"\n"+p.stderr)
        except subprocess.TimeoutExpired:
            failure="transport-timeout"
        actual=public_tip(source,2019)
        if actual!=EXACT:
            return {"status":"2019-retry-publication-not-verified","reason":failure or "unexpected-remote-tip",
                    "annualRevision":actual,"oldTipStillPresent":actual==OLD,"published":None,"packBytes":b}
        note(state,"public-main-confirmed-keep-writers-held",packBytes=b)
        guard(EXACT)
        return {"status":"2019-public-commit-verified-pages-pending","annualRevision":EXACT,"tree":FINAL,
                "annualWriterCountHeld":2,"localFilesUnchanged":True,"pagesDeploymentVerified":False,
                "packBytes":b,"published":True}

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for arg in ("state","dispatch-state","core"):p.add_argument("--"+arg,type=Path,required=True)
    try:
        out=apply(p.parse_args())
        print(json.dumps(out,sort_keys=True),flush=True)
        raise SystemExit(0 if out["published"] else 2)
    except (OSError,ValueError,TypeError,KeyError,AttributeError,subprocess.SubprocessError) as e:
        reason=str(e) if type(e) is ValueError and re.fullmatch("[a-z-]{2,60}",str(e)) else type(e).__name__
        print(json.dumps({"status":"2019-retry-held-or-unverified","phase":PHASE,"reason":reason,"published":None},
            sort_keys=True),flush=True)
        raise SystemExit(2)
