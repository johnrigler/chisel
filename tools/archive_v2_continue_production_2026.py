#!/usr/bin/env python3
"""Continue the exact 2026 hold after reconciling its private transition log."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shlex
import stat
import subprocess
import sys
import tarfile
import time
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT,STATUSES,commands,gh,inherited_worker,parse,private_state,public_tip,require
from archive_v2_guard_2019 import locks,offline
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import SSH_ARGS,git_env,transport_reason,queue_guard
from archive_v2_preserve import checked_path,digest,snapshot
from archive_v2_verify_sqlite_backup_2026 import safe_database,stable_key
from archive_v2_public_closure_2026 import FINAL,TREE,PUBLIC,REPO,CURRENT,WRITERS,DB,SEAL,local_inventory,classify

CLOSURE="4a824cac92206b8c6e2dc0c73b2a038710420a19"
PACK="e347d39088c5e5c2c0941e6e5dfc0c9c67335336a2b888e4db94beecd22e95f1"
PUBLIC_URL="https://github.com/johnrigler/chisel_2026.git"
SSH_URL="git@github.com:johnrigler/chisel_2026.git"
LOCAL="65ced11e901a4920699284afacada44c119e4eca"
PHASE="before-mutation"
OID=re.compile(r"[0-9a-f]{40}")

def journal(state,event,**fields):
    global PHASE
    PHASE=event
    with os.fdopen(os.open(state/"transitions.jsonl",os.O_WRONLY|os.O_CREAT|os.O_APPEND|os.O_NOFOLLOW,0o600),"a") as f:
        f.write(json.dumps(dict(event=event,candidate=FINAL,**fields),sort_keys=True)+"\n")
        f.flush()
        os.fsync(f.fileno())
    fd=os.open(state,os.O_RDONLY|os.O_DIRECTORY)
    try:os.fsync(fd)
    finally:os.close(fd)

def protected_file(path,data):
    fd=os.open(path,os.O_WRONLY|os.O_CREAT|os.O_EXCL|os.O_NOFOLLOW,0o600)
    with os.fdopen(fd,"wb") as f:
        f.write(data);f.flush();os.fsync(f.fileno())

def get_cron():
    p=subprocess.run(["crontab","-l"],capture_output=True,timeout=9,check=False)
    require(p.returncode==0 and len(p.stdout)<262144 and b"\r" not in p.stdout,"operator-crontab-unavailable")
    return p.stdout

def cron_patch(raw,address_script):
    rows=raw.splitlines(keepends=True)
    hits=[i for i,r in enumerate(rows) if r.lstrip() and
          not r.lstrip().startswith(b"#") and "mogwai-address-scan" in classify(r)]
    require(len(hits)==1,"address-scan-cron-not-unique")
    i=hits[0];entry=rows[i]
    require(entry.endswith(b"\n") and not entry.rstrip().endswith(b"\\") and
            (i==0 or not rows[i-1].rstrip().endswith(b"\\")),"address-cron-continuation")
    m=re.fullmatch(rb"[ \t]*(?:[0-9*,/\-]+[ \t]+){5}([^\n]+)\n",entry)
    require(m and not any(t in m[1].replace(b"2>&1",b"") for t in (b"&",b"|",b";",b"$(",b"\x60",b"%",b"<")),"address-cron-command-not-direct")
    words=shlex.split(m[1].decode())
    require(words,"malformed-cron-command")
    if words[0] in ("bash","/bin/bash","/usr/bin/bash"):words=words[1:]
    require(words and Path(os.path.expanduser(os.path.expandvars(words[0]))).resolve(strict=True)==address_script,
            "address-cron-script-not-verified")
    require("chisel-dispatcher" not in classify(entry),"address-cron-shares-dispatcher")
    marker=b"# archive-v2 held address discovery "+hashlib.sha256(entry).hexdigest().encode()+b"\n"
    rows[i]=marker
    patched=b"".join(rows)
    require(not any("mogwai-address-scan" in classify(r) for r in patched.splitlines()
                    if not r.lstrip().startswith(b"#")),"address-cron-hold-not-isolated")
    return patched

def original_writer_shape(inv,held=False):
    expected={"chisel-dispatcher":1}
    if not held:expected["mogwai-address-scan"]=1
    require(inv["operatorCronReadable"] and inv["scheduledClasses"]==expected,"local-writer-schedule-drift")
    require(set(inv["runningClasses"]) <= {"chisel-dispatcher"},"local-archive-writer-active")
    require(all(not t["ecosystemTimerCount"] for t in inv["timers"].values()) and
            inv["timers"]["system"]["available"],"ecosystem-timer-unresolved")

def workflow_status(states,idle=True):
    for n,path in WRITERS.items():
        ep=f"repos/{REPO}/actions/workflows/{n}"
        a=parse(gh(ep))
        require(a.get("id")==n and a.get("path")==path and a.get("state")==states[n],"archive-writer-state-or-identity")
        if idle:require(all(parse(gh(f"{ep}/runs?status={st}&per_page=1"))["total_count"]==0
                             for st in STATUSES),"archive-writer-drain-pending")

def verify_local(src,sealed):
    mf=sealed/"manifest.json"
    require(digest(mf)==SEAL,"original-preservation-seal-drift")
    record=parse(mf.read_bytes())
    require(record.get("archive")=="chisel_2026" and record.get("localRevision")==LOCAL and record.get("fileCount")==25
            and set(record["artifactDigests"])=={"index-entries.z","staged.patch","unstaged.patch","untracked.tar"},
            "preservation-manifest-invalid")
    for k,h in record["artifactDigests"].items():require(digest(sealed/k)==h,"preservation-artifact-drift")
    before=snapshot(src)
    rev,idx,staged,unstaged,names=before
    require(rev==LOCAL and len(names)==25,"preserved-live-checkout-drift")
    for name,raw in (("index-entries.z",idx),("staged.patch",staged),("unstaged.patch",unstaged)):
        require(hashlib.sha256(raw).hexdigest()==record["artifactDigests"][name],"preserved-tracked-state-drift")
    found=set()
    with tarfile.open(sealed/"untracked.tar","r:") as f:
        for member in f:
            require(member.name in names and member.name not in found,"preserved-untracked-set-drift")
            found.add(member.name)
            path,st=checked_path(src,member.name)
            if member.issym():
                require(path.is_symlink() and os.readlink(path)==member.linkname,"preserved-live-alias-drift")
            else:
                require(member.isfile() and path.is_file() and not path.is_symlink() and
                        path.stat().st_size==member.size and bool(path.stat().st_mode&0o111)==bool(member.mode&0o111),
                        "preserved-live-file-type-drift")
                fd=os.open(path,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
                with os.fdopen(fd,"rb") as source,f.extractfile(member) as saved:
                    require(os.fstat(source.fileno()).st_ino==st[0] and
                            hashlib.file_digest(source,"sha256").digest()==hashlib.file_digest(saved,"sha256").digest(),
                            "preserved-live-file-bytes-drift")
            require(checked_path(src,member.name)[1]==st,"preserved-live-file-race")
    require(found==set(names) and before==snapshot(src),"preserved-live-final-snapshot-drift")

def database_hash(src):
    database=src.parent/"chisel_2026_transactions.sqlite3"
    before=safe_database(database)
    require(digest(database)==DB and stable_key(safe_database(database))==stable_key(before),"canonical-database-drift")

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
test "$remote_oid" = '{PUBLIC}'
if IFS= read -r unwanted; then exit 1; fi
"""

def strict_owner(env):
    p=subprocess.run([*SSH_ARGS,"-T","git@github.com"],env=env,capture_output=True,timeout=17,check=False)
    require(p.returncode in (0,1) and re.search(
        br"(?m)^Hi johnrigler! You've successfully authenticated",p.stdout+p.stderr) is not None,"owner-ssh-unverified")
    p=subprocess.run(["git","ls-remote","--exit-code",SSH_URL,"refs/heads/main"],env=env,capture_output=True,timeout=25,check=False)
    require(p.returncode==0 and p.stdout.strip()==f"{PUBLIC}\trefs/heads/main".encode(),"owner-ssh-ref-drift")

def bounded_private(path,limit):
    meta=path.lstat()
    require(stat.S_ISREG(meta.st_mode) and meta.st_uid==os.getuid() and meta.st_nlink==1
            and meta.st_mode&0o077==0 and 0<meta.st_size<=limit,"previous-operation-file-identity")
    return path.read_bytes()

def settle_disabled(n):
    path=WRITERS[n]
    for i in range(8):
        current=parse(gh(f"repos/{REPO}/actions/workflows/{n}"))
        require(current.get("id")==n and current.get("path")==path,"writer-identity-drift")
        if current.get("state")=="disabled_manually":return
        require(current.get("state")=="active","unexpected-writer-hold-state")
        if i!=7:time.sleep(3)
    raise ValueError("workflow-disable-did-not-settle")

def previous_holds(root,cron_script):
    previous=private_state(root/"archive-v2-2026-guarded-production-publish-v1")
    require(bounded_private(root/"archive-v2-2026-guarded-production-publish-v1.started",80).decode().strip()
            =="e6419fa991ec0d22c5d06a7e61a8e389d3375a8e","previous-request-not-exact")
    trans=[parse(line) for line in bounded_private(previous/"transitions.jsonl",12000).splitlines()]
    require(trans==[
        {"candidate":FINAL,"event":"verified-before-hold","packSha256":PACK},
        {"candidate":FINAL,"event":"begin-one-address-scan-cron-hold"},
        {"candidate":FINAL,"event":"single-address-scan-cron-held"},
        {"candidate":FINAL,"event":"begin-annual-workflow-hold","workflow":449390941}
    ],"previous-operation-transition-drift")
    original=bounded_private(previous/"operator-cron-original",262144)
    held=bounded_private(previous/"operator-cron-paused",262144)
    require(cron_patch(original,cron_script)==held and get_cron()==held,"existing-one-entry-cron-hold-not-proved")
    return held

def run(a):
    require(a.approval==FINAL,"exact-final-approval-required")
    state=private_state(a.state);root=private_state(a.dispatch_state);core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"nonempty-production-state")
    cg=commands(core)
    require(cg("rev-parse","HEAD:debug/archive-v2-2026-isolated-public-closure-v1.ts").decode().strip()==CLOSURE,
            "public-closure-terminal-drift")
    require(cg("rev-parse","HEAD:debug/archive-v2-2026-guarded-production-publish-v1.ts").decode().strip()
            =="5d5f98b8cb7a9fd24562a1604ec5dcb7533afef1","previous-operation-terminal-not-pinned")
    operator=private_state(root/"archive-v2-2026-isolated-public-closure-v1")
    package=parse((operator/"publication-identity.json").read_bytes())
    require((package.get("candidate"),package.get("tree"),package.get("publicBase"),package.get("packSha256"),
             package.get("packBytes"),package.get("newObjects"),package.get("privateAlternateCount"))
            ==(FINAL,TREE,PUBLIC,PACK,16327851,2252,0) and package.get("productionMutation") is False,
            "exact-public-closure-identity")
    pack=operator/"exact-public-delta.pack"
    require(pack.lstat().st_size==16327851 and not pack.is_symlink() and digest(pack)==PACK,"public-pack-digest-drift")
    scratch=private_state(operator/"public-only")
    g=commands(scratch)
    require(not os.path.lexists(scratch/".git/objects/info/alternates") and not
         os.path.lexists(scratch/".git/objects/info/http-alternates"),"private-object-alternate-detected")
    require(g("remote","get-url","origin").decode().strip()==PUBLIC_URL and
          g("show","-s","--format=%P %T",FINAL).decode().strip()==f"{PUBLIC} {TREE}","public-scratch-drift")
    actual=g("rev-list","--objects","--no-object-names","--missing=print",FINAL,"^"+PUBLIC,timeout=95).decode().splitlines()
    require(len(actual)==2252 and len(set(actual))==2252 and all(OID.fullmatch(x) for x in actual),"public-closure-lost")
    hookdir=state/"guard-hooks";hookdir.mkdir(mode=0o700)
    hook=hookdir/"pre-push";protected_file(hook,hook_text().encode());hook.chmod(0o700)
    env=git_env()
    worker=inherited_worker(root)
    src=(ROOT/"chisel_2026").resolve(strict=True)
    control=private_state(Path.home().resolve()/".config/fileproxy")
    live=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    sealed=private_state(private_state(root/"archive-v2-2026-current-private-preflight-v2")/"chisel_2026")
    cron_script=(core/"debug/address-scan.sh").resolve(strict=True)
    require(cron_script==core/"debug/address-scan.sh" and
            cg("hash-object",str(cron_script)).strip()==cg("rev-parse","HEAD:debug/address-scan.sh").strip(),
            "scheduled-scanner-wrapper-drift")
    query=parse(gh("repos/"+REPO))
    require(query.get("full_name")==REPO and query.get("private") is False and query.get("default_branch")=="main",
            "annual-repository-identity")
    args=["git","--no-replace-objects","-C",str(scratch),"-c","core.hooksPath="+str(hookdir),"-c","credential.helper=",
          "-c","pack.allowPackReuse=false","-c","pack.useBitmaps=false","push","--porcelain","--no-thin",
          "--no-follow-tags","--recurse-submodules=no",SSH_URL,FINAL+":refs/heads/main"]
    dry=list(args);dry.insert(dry.index("push")+1,"--dry-run")
    before={n:("disabled_manually" if n==449390941 else "active") for n in WRITERS};after={n:"disabled_manually" for n in WRITERS}
    with locks(control):
        b,_,bad=queue_snapshot(control)
        require(len(b)==3 and not bad,"fileproxy-queue-start-drift")
        def guard(rev):
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(live,0).values()),
                    "runtime-fence-lost")
            queue_guard(control,b)
            require(public_tip(src,2026)==rev and all(public_tip((ROOT/f"chisel_{y}").resolve(strict=True),y)==h
                    for y,h in CURRENT.items()),"annual-ref-drift")
        guard(PUBLIC);verify_local(src,sealed);database_hash(src)
        held=previous_holds(root,cron_script)
        original_writer_shape(local_inventory(),held=True)
        workflow_status(before)
        strict_owner(env)
        p=subprocess.run(dry,env=env,capture_output=True,timeout=120,check=False)
        require(p.returncode==0,"owner-ssh-dry-run-failed")
        require(get_cron()==held,"address-scan-held-state-drift")
        journal(state,"reconciled-original-cron-and-first-workflow-hold")
        states=dict(before)
        for n in WRITERS:
            if states[n]=="disabled_manually":continue
            workflow_status(states,idle=False)
            journal(state,"begin-annual-workflow-hold",workflow=n)
            gh(f"repos/{REPO}/actions/workflows/{n}/disable","PUT")
            settle_disabled(n)
            states[n]="disabled_manually"
            journal(state,"confirmed-annual-workflow-hold",workflow=n)
        time.sleep(12)
        workflow_status(after)
        guard(PUBLIC);verify_local(src,sealed);database_hash(src)
        require(get_cron()==held and digest(pack)==PACK and hook.read_text()==hook_text(),"publication-fence-drift")
        original_writer_shape(local_inventory(),held=True)
        workflow_status(after,idle=False);queue_guard(control,b)
        journal(state,"normal-exact-fast-forward-attempt")
        failure=None
        try:
            p=subprocess.run(args,env=env,capture_output=True,timeout=350,check=False)
            if p.returncode:failure=transport_reason(p.stdout+b"\n"+p.stderr)
        except subprocess.TimeoutExpired:failure="transport-timeout"
        result=public_tip(src,2026)
        if result!=FINAL:
            return dict(status="2026-publication-unverified",reason=failure or "unexpected-remote-tip",
                        oldTipStillPresent=result==PUBLIC,published=None)
        journal(state,"exact-public-ref-confirmed-writers-held")
        guard(FINAL);verify_local(src,sealed);database_hash(src);workflow_status(after,idle=False)
        require(get_cron()==held,"address-scan-held-state-drift")
        return dict(status="2026-exact-public-ref-verified-pages-pending",annualRevision=FINAL,tree=TREE,published=True,
                    pagesDeploymentVerified=False,annualWriterCountHeld=4,localScheduledWriterCountHeld=1,
                    fileProxyRestarted=False,localPreservationConfirmed=True)

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for arg in ("state","dispatch-state","core"):p.add_argument("--"+arg,type=Path,required=True)
    p.add_argument("--approval",required=True)
    try:
        r=run(p.parse_args());print(json.dumps(r,sort_keys=True),flush=True)
        raise SystemExit(0 if r.get("published") else 2)
    except (OSError,ValueError,TypeError,KeyError,AttributeError,subprocess.SubprocessError,tarfile.TarError) as e:
        reason=str(e) if type(e) is ValueError and re.fullmatch(r"[a-z0-9-]{2,75}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="2026-production-held-or-unverified",reason=reason,phase=PHASE,published=None),sort_keys=True),flush=True)
        raise SystemExit(2)
