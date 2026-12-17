#!/usr/bin/env python3
"""Publish the exact proven 2022 BSV archive, once, via established owner SSH."""
import argparse
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
import time
sys.path.insert(0, str(Path(__file__).resolve().parent))
from archive_v2_operator_dry_2022 import (
    OLD, FINAL, TREE, ROOT, REPO, PREVIOUS, PRIOR, WRITERS, EXPECTED, check_writers,
    commands, gh, inherited_worker, parse, private_state, public_tip, require,
    verify_frozen, writer_inventory, locks, offline, enc)
from archive_v2_publish_owner_ssh_2019 import SSH_ARGS, git_env, transport_reason, queue_guard
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot

SSH_URL="git@github.com:johnrigler/chisel_2022.git"
DRY_BLOB="a21daf09beefca1c2c935466b248a6f5ee71f2cf"
PHASE="before-mutation"
EXPECTED_ACTIVE=["active","active"]
EXPECTED_HOLD=["disabled_manually","disabled_manually"]
OID=re.compile(r"[0-9a-f]{40}")

def note(state,event,**fields):
    global PHASE
    PHASE=event
    with os.fdopen(os.open(state/"transitions.jsonl",os.O_WRONLY|os.O_CREAT|os.O_APPEND|os.O_NOFOLLOW,0o600),"a") as f:
        f.write(json.dumps(dict(event=event,baseline=OLD,candidate=FINAL,**fields),sort_keys=True)+"\n")
        f.flush()
        os.fsync(f.fileno())
    fd=os.open(state,os.O_RDONLY|os.O_DIRECTORY)
    try:os.fsync(fd)
    finally:os.close(fd)

def hook_text():
    return f"""#!/bin/sh
set -eu
test "$#" = 2
test "$1" = '{SSH_URL}'
test "$2" = '{SSH_URL}'
IFS=' ' read -r local_ref local_oid remote_ref remote_oid extra
test -z "$extra"
test "$local_ref" = '{FINAL}'
test "$local_oid" = '{FINAL}'
test "$remote_ref" = refs/heads/main
test "$remote_oid" = '{OLD}'
if IFS= read -r unwanted; then exit 1; fi
"""

def existing_ssh(env):
    p=subprocess.run([*SSH_ARGS,"-T","git@github.com"],capture_output=True,env=env,timeout=16,check=False)
    require(p.returncode in {0,1} and re.search(
        br"(?m)^Hi johnrigler! You've successfully authenticated",p.stdout+p.stderr) is not None,
        "existing-ssh-owner-unverified")
    p=subprocess.run(["git","ls-remote","--exit-code",SSH_URL,"refs/heads/main"],capture_output=True,env=env,timeout=25,check=False)
    require(p.returncode==0 and p.stdout.strip()==f"{OLD}\trefs/heads/main".encode(),"ssh-old-ref-mismatch")

def make_scratch(state,root):
    dry=private_state(root/"archive-v2-2022-final-production-dry-v1"/"fresh-assembly")
    receipt=dry/"final-identity.json"
    s=receipt.lstat()
    require(stat.S_ISREG(s.st_mode) and s.st_uid==os.getuid() and s.st_nlink==1 and
        not s.st_mode&0o077 and s.st_size<4096 and receipt.read_bytes()==enc(EXPECTED),"fresh-assembly-receipt")
    standalone=private_state(root/"archive-v2-2022-public-bsv-only-private-draft-v4")/"draft/chisel_2022/.git/objects"
    fresh=dry/"objects"
    for alt in (fresh,standalone):
        require(alt.is_dir() and alt.resolve(strict=True)==alt and alt.stat().st_uid==os.getuid()
            and "\n" not in str(alt) and not any(os.path.lexists(alt/"info"/name) for name in
                ("alternates","http-alternates")),"isolated-alternate-invalid")
    scratch=state/"publish"
    scratch.mkdir(mode=0o700)
    g=commands(scratch)
    g("init","--quiet","--template=")
    (scratch/".git/objects/info/alternates").write_text(f"{fresh}\n{standalone}\n",encoding="utf-8")
    hook=state/"hooks";hook.mkdir(mode=0o700)
    script=hook/"pre-push";script.write_text(hook_text(),encoding="utf-8");script.chmod(0o700)
    return scratch,hook,g

def scope(g):
    require(g("show","-s","--format=%P %T",FINAL).decode().strip()==f"{OLD} {TREE}"
        and not g("for-each-ref").strip() and not g("remote").strip(),"candidate-identity-or-scratch-drift")
    # Every migrated BSV object was already public. The immutable final tree
    # additionally pins reviewed reader, workflow and derived-file changes.
    def content(ref,paths):
        ms=[]
        for row in g("ls-tree","-r","-z",ref,"--",*paths,timeout=100).split(b"\0"):
            if row:
                header,path=row.split(b"\t",1)
                mode,kind,oid=header.split()
                require(mode==b"100644" and kind==b"blob","invalid-custody-object")
                ms.append((path.rsplit(b"/",1)[1],oid))
        return ms
    old=content(OLD,["data/transactions/bsv","data/transactions/bsv.old"])
    new=content(FINAL,["bsv"])
    require(len(new)==243775 and len(set(new))==len(new) and set(new).issubset(old),
        "bsv-old-public-parity")
    require(not g("ls-tree","-r","--name-only",FINAL,"--","evm","xec","ecash","data/transactions").strip(),
        "out-of-scope-custody")
    ids=g("rev-list","--objects","--no-object-names",FINAL,"^"+OLD,timeout=90).decode().splitlines()
    require(0<len(ids)<50000 and len(set(ids))==len(ids) and all(OID.fullmatch(i) for i in ids),"bad-object-closure")
    sizes=g("cat-file","--batch-check=%(objectname) %(objecttype) %(objectsize)",
            data=("\n".join(ids)+"\n").encode(),timeout=90).decode().splitlines()
    require(len(sizes)==len(ids),"bad-object-inventory")
    count=0; largest=0
    for oid,row in zip(ids,sizes):
        m=re.fullmatch(r"([0-9a-f]{40}) (blob|tree|commit) ([0-9]+)",row)
        require(m and m[1]==oid,"bad-object-inventory-record")
        if m[2]=="blob":largest=max(largest,int(m[3]))
        if m[2]=="commit":count+=1
    require(count==1 and largest<100*1024*1024,"unexpected-new-objects")
    return dict(newObjects=len(ids),largestNewBlobBytes=largest)

def apply(a):
    require(a.approval==FINAL,"exact-production-approval-required")
    state=private_state(a.state);root=private_state(a.dispatch_state);core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"nonempty-operation")
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-2022-final-production-dry-v1.ts").strip().decode()==DRY_BLOB,
        "production-dry-evidence-drift")
    env=git_env()
    worker=inherited_worker(root)
    source=(ROOT/"chisel_2022").resolve(strict=True)
    control=private_state(Path.home().resolve()/".config/fileproxy")
    live=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    sealed=private_state(root/"archive-v2-preservation-v1/chisel_2022")
    carry=private_state(root/"archive-v2-2022-polygon-private-carry-v2/polygon-carry")
    mapfile=private_state(root/"archive-v2-2022-custody-classify-v1")/"2022-classification.json"
    scratch,hook,g=make_scratch(state,root)
    metrics=scope(g)
    args=["git","--no-replace-objects","-C",str(scratch),"-c","core.hooksPath="+str(hook),"-c","credential.helper=",
        "-c","pack.allowPackReuse=false","-c","pack.useBitmaps=false","push","--porcelain","--no-thin",
        "--no-follow-tags","--recurse-submodules=no",SSH_URL,FINAL+":refs/heads/main"]
    trial=list(args);trial.insert(trial.index("push")+1,"--dry-run")
    with locks(control):
        baseline,_,unstable=queue_snapshot(control)
        require(len(baseline)==3 and not unstable,"queue-start-not-stable")
        def runtime(rev,recheck_local=False):
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(live,0).values()),
                "archive-runtime-fence-lost")
            queue_guard(control,baseline)
            require(all(public_tip((ROOT/f"chisel_{y}").resolve(strict=True),y)==head for y,head in
                {**PRIOR,2019:PREVIOUS}.items()),"prior-live-ref-drift")
            require(public_tip(source,2022)==rev,"annual-ref-drift")
            if recheck_local:verify_frozen(source,sealed,carry,mapfile)
            queue_guard(control,baseline)
        repo=parse(gh("repos/"+REPO))
        require(repo.get("full_name")==REPO and repo.get("private") is False and repo.get("default_branch")=="main","annual-identity")
        prior=parse(gh("repos/johnrigler/chisel_2019/actions/runs/50033216497"))
        require(prior.get("head_sha")==PREVIOUS and prior.get("conclusion")=="success","previous-deployment-drift")
        require(check_writers()==EXPECTED_ACTIVE,"unexpected-original-writer-states")
        runtime(OLD,True)
        existing_ssh(env)
        p=subprocess.run(trial,capture_output=True,env=env,timeout=80,check=False)
        require(p.returncode==0,"new-transport-dry-run")
        note(state,"verified-before-writer-hold",**metrics)
        for i,num in enumerate(WRITERS):
            require(check_writers()==EXPECTED_HOLD[:i]+EXPECTED_ACTIVE[i:],"writer-state-drift")
            note(state,"begin-writer-disable",writer=num)
            # No compensation on an ambiguous response. Any paused writer
            # stays fenced until a follow-up reconciles the private journal.
            gh(f"repos/{REPO}/actions/workflows/{num}/disable","PUT")
            note(state,"writer-disable-acknowledged",writer=num)
        time.sleep(12)
        require(check_writers()==EXPECTED_HOLD,"writer-hold-not-verified")
        runtime(OLD,True)
        require((hook/"pre-push").read_text()==hook_text(),"pre-push-guard-drift")
        require(check_writers()==EXPECTED_HOLD,"writer-fence-lost")
        queue_guard(control,baseline)
        note(state,"normal-fast-forward-attempt",**metrics)
        failure=None
        try:
            p=subprocess.run(args,capture_output=True,env=env,timeout=300,check=False)
            if p.returncode:failure=transport_reason(p.stdout+b"\n"+p.stderr)
        except subprocess.TimeoutExpired:failure="transport-timeout"
        result=public_tip(source,2022)
        if result!=FINAL:
            return dict(status="2022-publication-unverified",reason=failure or "unexpected-remote-tip",
                       oldTipStillPresent=result==OLD,published=None)
        note(state,"public-main-confirmed-keep-writers-held",**metrics)
        runtime(FINAL,True)
        require(check_writers()==EXPECTED_HOLD,"writer-fence-lost")
        return dict(status="2022-public-commit-verified-pages-pending",annualRevision=FINAL,tree=TREE,
                    published=True,pagesDeploymentVerified=False,annualWriterCountHeld=2,privateSourceUnchanged=True,**metrics)

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for arg in ("state","dispatch-state","core"):p.add_argument("--"+arg,type=Path,required=True)
    p.add_argument("--approval",required=True)
    try:
        result=apply(p.parse_args())
        print(json.dumps(result,sort_keys=True),flush=True)
        raise SystemExit(0 if result["published"] else 2)
    except (OSError,ValueError,TypeError,KeyError,AttributeError,subprocess.SubprocessError) as exc:
        reason=str(exc) if type(exc) is ValueError and re.fullmatch("[a-z-]{2,75}",str(exc)) else type(exc).__name__
        print(json.dumps(dict(status="2022-held-or-unverified",phase=PHASE,reason=reason,published=None),sort_keys=True),flush=True)
        raise SystemExit(2)
