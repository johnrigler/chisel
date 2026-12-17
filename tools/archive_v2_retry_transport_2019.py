#!/usr/bin/env python3
"""One guarded transport continuation for the already verified 2019 commit."""
import argparse
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import (FINAL, OLD, ROOT, SAFE_INHERITED, URL, commands, hook_text, idle,
    inherited_worker, parse, private_state, public_repo, public_tip, require, scope_proof,
    validate_proof, verify_frozen, workflow_states)
from archive_v2_classify_2022 import private
from archive_v2_fileproxy_cutover_stop import seal_queue
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_guard_2019 import PRIOR,locks,offline
from archive_v2_reconcile_attempt_2019 import checked,classification

EXACT="fcdf1a229bb19e0b6a606aad0335eca4c9f04dd4"
EXPECTED={449390796:"disabled_manually",449390856:"disabled_manually"}
ORIGINAL_REQUEST="cda16a88ad35b62e447df800a108185a76a217ae"
PACK_CAP=64*1024*1024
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
        "GIT_ALLOW_PROTOCOL":"https","GCM_INTERACTIVE":"never","GH_PROMPT_DISABLED":"1"}

def test_pack(scratch,stage,g,env):
    git=["git","--no-replace-objects","-C",str(scratch),"-c","core.hooksPath=/dev/null"]
    require(g("rev-list",EXACT,"^"+OLD).decode().splitlines()==[EXACT],"candidate-commit-closure")
    pack=stage/"tested-candidate.pack"
    with pack.open("xb") as f:
        subprocess.run(git+["pack-objects","--stdout","--revs"], input=f"{EXACT}\n^{OLD}\n".encode(),
            stdout=f,stderr=subprocess.DEVNULL,env=env,timeout=150,check=True)
    size=pack.stat().st_size
    require(32<size<PACK_CAP,"candidate-pack-size")
    b=g("index-pack","--strict",str(pack),timeout=100).decode().strip()
    require(re.fullmatch("[0-9a-f]{40}",b) is not None,"candidate-pack-index-not-verified")
    return size

def transport_reason(raw):
    lower=raw.lower()
    if any(v in lower for v in (b"gh006",b"gh013",b"protected branch",b"repository rule")):
        return "branch-policy"
    if any(v in lower for v in (b"rpc failed",b"http 5",b"http/2",b"unexpected disconnect",b"empty reply",b"curl 56")):
        return "http-transfer"
    if b"exceeds" in lower and (b"large" in lower or b"size" in lower):
        return "remote-pack-size"
    return classification(raw)

def push_args(scratch,hook):
    return ["git","--no-replace-objects","-C",str(scratch),"-c","core.hooksPath="+str(hook),
        "-c","credential.helper=","-c","credential.helper=!gh auth git-credential",
        "-c","http.version=HTTP/1.1","push","--porcelain","--no-thin","--no-follow-tags",
        "--recurse-submodules=no",URL,EXACT+":refs/heads/main"]

def apply(a):
    state=private_state(a.state); root=private_state(a.dispatch_state); core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"retry-scratch-not-empty")
    worker=inherited_worker(root)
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
    queue=state/"queue";queue.mkdir(mode=0o700)
    with locks(control):
        require(offline() and not any(writer_inventory(live/"fp.py",0).values()),"runtime-not-idle")
        count=seal_queue(control,queue); baseline=(queue/"post-stop-queue-seal.json").read_bytes()
        require(count==3,"unexpected-queue-files")
        def guard(rev):
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(live/"fp.py",0).values()),
                "archive-runtime-fence-lost")
            with tempfile.TemporaryDirectory(prefix="lease-",dir=queue) as name:
                p=Path(name)
                require(seal_queue(control,p)==count and (p/"post-stop-queue-seal.json").read_bytes()==baseline,
                    "queue-bytes-drift")
            require(all(public_tip((mount/f"chisel_{year}").resolve(strict=True),year)==sha for year,sha in PRIOR.items()),
                "previous-annual-ref-drift")
            public_repo()
            require(public_tip(source,2019)==rev and workflow_states()==EXPECTED and idle(),"annual-ref-or-writer-fence")
            require(verify_frozen(source,sealed),"local-preservation-drift")
        note(state,"private-pack-validation")
        guard(OLD);validate_proof(draft,core);scope_proof(scratch)
        b=test_pack(scratch,state,g,env)
        note(state,"same-candidate-pack-tested",packBytes=b)
        args=push_args(scratch,hook)
        trial=list(args); trial.insert(trial.index("push")+1,"--dry-run")
        p=subprocess.run(trial,capture_output=True,env=env,timeout=80,check=False)
        if p.returncode:
            return {"status":"2019-retry-held","reason":transport_reason(p.stdout+b"\n"+p.stderr),
                    "phase":"new-transport-dry-run","published":False,"packBytes":b}
        guard(OLD)
        require(checked(hook/"pre-push",5000)==hook_text(EXACT).encode(),"retained-hook-drift")
        note(state,"same-candidate-normal-fast-forward-attempt",packBytes=b)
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
