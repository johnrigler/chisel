#!/usr/bin/env python3
"""Use standard Git's non-sparse walker for the exact authorized 2026 archive move."""
import argparse
import json
import os
from pathlib import Path
import re
import resource
import struct
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_full_history_transport_2026 import (FINAL,TREE,PUBLIC,REPO,ROOT,CURRENT,WRITERS,SSH,
    closure,reconcile,strict_owner,hook_text,verify_local,database_hash,workflow_status,original_writer_shape)
from archive_v2_complete_history_transport_2026 import error_class
from archive_v2_continue_production_2026 import protected_file,journal
from archive_v2_activate_2019 import commands,inherited_worker,private_state,public_tip,require,parse,gh
from archive_v2_guard_2019 import locks,offline
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard,git_env,transport_reason
from archive_v2_public_closure_2026 import local_inventory
from archive_v2_preserve import digest

TERMINAL="278dc1e5fb9e811aa94fef6c5037ec0695b3c7f6"
CAP=128*1024**2
PHASE="before-transport"
OID=re.compile(r"[0-9a-f]{40}")
PACK_CONFIG=["-c","pack.allowPackReuse=false","-c","pack.useBitmaps=false","-c","pack.useSparse=false"]

def limit():
    resource.setrlimit(resource.RLIMIT_FSIZE,(CAP,CAP))

def measured(source,state,ids,env):
    args=["git","--no-replace-objects","-C",str(source),*PACK_CONFIG,
          "pack-objects","--stdout","--revs","--no-sparse","--delta-base-offset"]
    path=state/"normal-exact-candidate.pack"
    with path.open("xb") as out:
        p=subprocess.run(args,input=(FINAL+"\n^"+PUBLIC+"\n").encode(),stdout=out,stderr=subprocess.PIPE,
                         env=env,timeout=200,check=False,preexec_fn=limit)
        out.flush();os.fsync(out.fileno())
    if p.stderr:protected_file(state/"local-pack-stderr",p.stderr)
    with path.open("rb") as f:head=f.read(12)
    number=struct.unpack(">I",head[8:12])[0] if head[:4]==b"PACK" and len(head)==12 else None
    size=path.stat().st_size
    print(json.dumps(dict(status="2026-no-sparse-pack-measurement",bytes=size,objectCount=number,returnCode=p.returncode,
        errorClass=error_class(p.stderr) if p.returncode else None,published=False),sort_keys=True),flush=True)
    require(p.returncode==0 and number==len(ids) and 0<size<CAP,"non-sparse-pack-not-exact")
    g=commands(source)
    packed_id=g("index-pack","--strict",str(path),timeout=160).strip().decode()
    require(OID.fullmatch(packed_id),"measured-pack-index-identity")
    entries=[r.split()[0] for r in g("verify-pack","-v",str(path.with_suffix(".idx")),timeout=130).decode().splitlines()
            if re.match(r"[0-9a-f]{40} (blob|tree|commit) ",r)]
    require(len(entries)==len(ids) and set(entries)==ids,"measured-pack-membership-drift")
    return dict(packBytes=size,packObjects=number,packSha256=digest(path))

def run(a):
    global PHASE
    require(a.approval==FINAL,"explicit-final-approval-pin-not-provided")
    state=private_state(a.state);root=private_state(a.dispatch_state);core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"nonempty-activation-stage")
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-2026-exact-pack-mode-v1.ts").strip().decode()
            ==TERMINAL,"measured-rejection-terminal-not-pinned")
    source=private_state(private_state(root/"archive-v2-2026-complete-history-transport-v1")/"public-complete-history")
    g=commands(source)
    require(g("rev-parse","--is-shallow-repository").strip()==b"false" and g("rev-parse","HEAD").strip().decode()==PUBLIC
        and not any((source/".git/objects/pack").glob("*.promisor"))
        and not os.path.lexists(source/".git/objects/info/alternates")
        and not os.path.lexists(source/".git/objects/info/http-alternates"),"public-only-store-drift")
    require(g("remote","get-url","origin").decode().strip()=="https://github.com/johnrigler/chisel_2026.git",
            "public-source-origin-drift")
    ids=closure(source)
    worker=inherited_worker(root)
    src=(ROOT/"chisel_2026").resolve(strict=True)
    fp=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    control=private_state(Path.home().resolve()/".config/fileproxy")
    sealed=private_state(private_state(root/"archive-v2-2026-current-private-preflight-v2")/"chisel_2026")
    hooks=state/"guard-hooks";hooks.mkdir(mode=0o700)
    hook=hooks/"pre-push";protected_file(hook,hook_text().encode());hook.chmod(0o700)
    env=git_env()
    repo=parse(gh("repos/"+REPO))
    require(repo.get("full_name")==REPO and repo.get("private") is False and repo.get("default_branch")=="main",
            "annual-repository-identity")
    with locks(control):
        b,_,bad=queue_snapshot(control)
        require(len(b)==3 and not bad,"fileproxy-queue-start")
        def guard(rev,verify=False):
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(fp,0).values()),"runtime-fence")
            queue_guard(control,b)
            require(public_tip(src,2026)==rev and all(public_tip((ROOT/f"chisel_{y}").resolve(strict=True),y)==sha
                    for y,sha in CURRENT.items()),"public-annual-ref-drift")
            workflow_status({n:"disabled_manually" for n in WRITERS},idle=verify)
            reconcile(root,core)
            original_writer_shape(local_inventory(),held=True)
            if verify:
                verify_local(src,sealed);database_hash(src)
            queue_guard(control,b)
        guard(PUBLIC,True)
        result=measured(source,state,ids,env)
        strict_owner(env)
        common=["git","--no-replace-objects","-C",str(source),"-c","core.hooksPath="+str(hooks),"-c","credential.helper=",
                *PACK_CONFIG,"push","--porcelain","--no-thin","--no-follow-tags","--recurse-submodules=no",
                SSH,FINAL+":refs/heads/main"]
        dry=list(common);dry.insert(dry.index("push")+1,"--dry-run")
        x=subprocess.run(dry,capture_output=True,env=env,timeout=120,check=False)
        if x.stdout:protected_file(state/"dry-stdout",x.stdout)
        if x.stderr:protected_file(state/"dry-stderr",x.stderr)
        require(x.returncode==0,"non-sparse-owner-dry-run-failed")
        guard(PUBLIC,True)
        require(hook.read_text()==hook_text(),"pre-push-hook-changed")
        journal(state,"exact-non-sparse-normal-fast-forward-attempt",**result)
        PHASE="exact-non-sparse-normal-fast-forward-attempt"
        error=None
        try:
            p=subprocess.run(common,capture_output=True,env=env,timeout=350,check=False)
            if p.stdout:protected_file(state/"live-stdout",p.stdout)
            if p.stderr:protected_file(state/"live-stderr",p.stderr)
            if p.returncode:error=transport_reason(p.stdout+b"\n"+p.stderr)
        except subprocess.TimeoutExpired as e:
            if e.stdout:protected_file(state/"live-stdout",e.stdout)
            if e.stderr:protected_file(state/"live-stderr",e.stderr)
            error="transport-timeout"
        actual=public_tip(src,2026)
        if actual!=FINAL:
            return dict(status="2026-non-sparse-publication-unverified",reason=error or "unexpected-remote-tip",
                        oldTipStillPresent=actual==PUBLIC,published=None,**result)
        journal(state,"exact-non-sparse-public-ref-confirmed",**result)
        PHASE="exact-non-sparse-public-ref-confirmed"
        guard(FINAL)
        verify_local(src,sealed);database_hash(src)
        return dict(status="2026-exact-public-ref-verified-pages-pending",annualRevision=FINAL,tree=TREE,
                    published=True,pagesDeploymentVerified=False,annualWriterCountHeld=4,localScheduledWriterCountHeld=1,
                    fileProxyRestarted=False,localPreservationConfirmed=True,**result)

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for arg in ("state","dispatch-state","core"):p.add_argument("--"+arg,type=Path,required=True)
    p.add_argument("--approval",required=True)
    try:
        r=run(p.parse_args());print(json.dumps(r,sort_keys=True),flush=True)
        raise SystemExit(0 if r.get("published") else 2)
    except (ValueError,OSError,TypeError,KeyError,AttributeError,subprocess.SubprocessError) as e:
        reason=str(e) if type(e)is ValueError and re.fullmatch("[a-z0-9-]{2,75}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="2026-non-sparse-publish-held",reason=reason,phase=PHASE,published=None),sort_keys=True),flush=True)
        raise SystemExit(2)
