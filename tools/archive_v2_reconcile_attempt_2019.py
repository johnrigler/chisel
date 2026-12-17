#!/usr/bin/env python3
"""Observe the one retained 2019 transition. Never update annual refs or writers."""
import argparse
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import FINAL,OLD,SHA,URL,ROOT,commands,hook_text,idle,inherited_worker,parse,private_state,public_repo,public_tip,require,workflow_states

def checked(path,maximum):
    s=path.lstat()
    require(stat.S_ISREG(s.st_mode) and s.st_uid==os.getuid() and
            not s.st_mode&0o077 and s.st_nlink==1 and 0<s.st_size<=maximum,"invalid-private-receipt")
    return path.read_bytes()

def classification(error):
    low=error.lower()
    for label,phrases in (
        ("authentication-or-write-access",(b"403",b"401",b"not granted",b"authentication failed",b"could not read username",b"permission denied",b"not found")),
        ("wrong-advertised-tip",(b"non-fast-forward",b"fetch first",b"stale info")),
        ("incomplete-object-store",(b"bad object",b"unable to read",b"missing",b"failed to traverse")),
        ("pre-push-hook-or-ref-rejection",(b"failed to push some refs",b"pre-push",b"hook declined")),
        ("transport",(b"timed out",b"could not resolve",b"connection reset",b"unexpected disconnect")),
        ("branch-policy",(b"gh006",b"gh013",b"protected branch",b"repository rule"))):
        if any(p in low for p in phrases):return label
    return "unclassified-git-error"

def check(state,core):
    state=private_state(state); inherited_worker(state)
    public_repo()
    source=(ROOT/"chisel_2019").resolve(strict=True)
    observed=public_tip(source,2019)
    workflows=workflow_states()
    outcome={"status":"read-only-2019-attempt-reconciled","annualRevision":observed,
             "writers":list(workflows.values()),"writersIdle":idle(),"publishedByThisCheck":False}
    marker=checked(state/"archive-v2-2019-operator-publish-v1.started",80).decode().strip()
    require(SHA.fullmatch(marker) is not None,"invalid-retained-request")
    outcome["originalRequest"]=marker
    host=private_state(state/"archive-v2-2019-operator-publish-v1")
    operation=private_state(host/"activation")
    rows=[parse(line) for line in checked(operation/"activation-transition.jsonl",16000).splitlines()]
    allowed={"pre-publication-verified","begin-writer-disable-449390796","begin-writer-disable-449390856",
             "normal-fast-forward-attempt","public-main-confirmed-keep-writers-held",
             "pre-push-original-writer-restored-449390796","pre-push-original-writer-restored-449390856",
             "pre-push-writer-rollback-unverified-449390796","pre-push-writer-rollback-unverified-449390856"}
    require(rows and all(isinstance(r,dict) and r.get("event") in allowed and r.get("tree")==FINAL and r.get("baseline")==OLD for r in rows),"unexpected-transition-record")
    outcome["events"]=[r["event"] for r in rows]
    attempted=[r["commit"] for r in rows if r["event"]=="normal-fast-forward-attempt"]
    if not attempted:return outcome
    require(len(attempted)==1 and SHA.fullmatch(attempted[0]) is not None,"invalid-attempted-revision")
    commit=attempted[0]; outcome["attemptedRevision"]=commit
    scratch=private_state(operation/"public-push-scratch"); g=commands(scratch)
    require(g("show","-s","--format=%P %T",commit).decode().strip()==f"{OLD} {FINAL}","retained-candidate-drift")
    hook=private_state(scratch/"guard-hooks")
    require(checked(hook/"pre-push",5000)==hook_text(commit).encode(),"retained-hook-drift")
    if observed!=OLD or set(workflows.values())!={"disabled_manually"} or not outcome["writersIdle"]:return outcome
    env={**os.environ,"LC_ALL":"C","GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_NOSYSTEM":"1",
        "GIT_NO_LAZY_FETCH":"1","GIT_OPTIONAL_LOCKS":"0","GIT_TERMINAL_PROMPT":"0","GH_PROMPT_DISABLED":"1",
        "GIT_ALLOW_PROTOCOL":"https","GCM_INTERACTIVE":"never"}
    # Git --dry-run contacts receive-pack for its advertisement but sends no update.
    p=subprocess.run(["git","--no-replace-objects","-C",str(scratch),"-c","core.hooksPath="+str(hook),
        "-c","credential.helper=","-c","credential.helper=!gh auth git-credential",
        "push","--dry-run","--porcelain","--no-follow-tags","--recurse-submodules=no",URL,commit+":refs/heads/main"],
        capture_output=True,env=env,timeout=75,check=False)
    outcome["remoteDryRun"]="accepted-no-ref-update" if p.returncode==0 else classification(p.stdout+b"\n"+p.stderr)
    outcome["remoteStillUnchanged"]=public_tip(source,2019)==OLD
    return outcome

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("--state",type=Path,required=True)
    p.add_argument("--core",type=Path,required=True)
    a=p.parse_args()
    try:print(json.dumps(check(a.state,a.core),sort_keys=True),flush=True)
    except (OSError,ValueError,TypeError,KeyError,AttributeError,subprocess.SubprocessError) as e:
        reason=str(e) if type(e) is ValueError and re.fullmatch("[a-z-]{2,60}",str(e)) else type(e).__name__
        print(json.dumps({"status":"2019-reconciliation-incomplete","reason":reason,"publishedByThisCheck":False},sort_keys=True),flush=True)
        raise SystemExit(2)
