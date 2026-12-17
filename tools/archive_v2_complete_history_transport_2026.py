#!/usr/bin/env python3
"""Measure incomplete public transport and rehearse from a complete public clone."""
import argparse
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_continue_production_2026 import FINAL,TREE,PUBLIC,REPO,WRITERS,DB,SEAL,PACK,ROOT,CURRENT

from archive_v2_continue_production_2026 import (
    protected_file,bounded_private,original_writer_shape,previous_holds,workflow_status,strict_owner,
    hook_text,verify_local,database_hash)
from archive_v2_activate_2019 import commands,gh,inherited_worker,parse,private_state,public_tip,require
from archive_v2_guard_2019 import locks,offline
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard,git_env
from archive_v2_preserve import digest
from archive_v2_private_assembly_2026 import byte_map
from archive_v2_public_closure_2026 import local_inventory

RESULT="5962fdc8bfc1117e91e685e514dbbac8266aabd0"
TRANSPORT_STOP="9ac5fb7ae58a2b0072799c7ba7299e2156891176"
REQUEST="0b473294ad5274919c649d18dc4bc892be3b4ace"
SSH="git@github.com:johnrigler/chisel_2026.git"
HTTPS="https://github.com/johnrigler/chisel_2026.git"
OID=re.compile(r"[a-f0-9]{40}")

def reconcile(root,core):
    previous=private_state(root/"archive-v2-2026-reconciled-production-publish-v1")
    require(bounded_private(root/"archive-v2-2026-reconciled-production-publish-v1.started",80).decode().strip()==REQUEST,
            "continuation-request-not-exact")
    seen=[parse(x) for x in bounded_private(previous/"transitions.jsonl",16000).splitlines()]
    expected=[{"event":"reconciled-original-cron-and-first-workflow-hold","candidate":FINAL}]
    for n in list(WRITERS)[1:]:
        expected.extend(dict(event=y,candidate=FINAL,workflow=n) for y in
                        ("begin-annual-workflow-hold","confirmed-annual-workflow-hold"))
    expected.append({"event":"normal-exact-fast-forward-attempt","candidate":FINAL})
    require(seen==expected and bounded_private(previous/"guard-hooks/pre-push",8000).decode()==hook_text(),
            "continuation-transition-drift")
    return previous_holds(root,(core/"debug/address-scan.sh").resolve(strict=True))

def closure(repo):
    g=commands(repo)
    require(g("show","-s","--format=%P %T",FINAL).decode().strip()==f"{PUBLIC} {TREE}","unexpected-candidate-parent")
    ids=g("rev-list","--objects","--no-object-names","--missing=print",FINAL,"^"+PUBLIC,timeout=110).decode().splitlines()
    require(len(ids)==2252 and len(set(ids))==2252 and all(OID.fullmatch(x) for x in ids),"independent-closure-drift")
    return set(ids)

def read_policy():
    branches=parse(gh(f"repos/{REPO}/branches/main"))
    try:rules=parse(gh(f"repos/{REPO}/rules/branches/main")); counts=len(rules) if isinstance(rules,list) else None
    except (subprocess.SubprocessError,ValueError):counts=None
    return {"branchProtected":branches.get("protected"),"visibleBranchRules":counts}

def error_class(raw):
    low=raw.lower()
    if b"transport 'https' not allowed" in low or b"transport \"https\" not allowed" in low:
        return "implicit-fetch-https-not-allowed"
    for known,values in (
        ("missing-promisor-object",(b"promisor",b"could not fetch",b"missing blob",b"failed to read")),
        ("incomplete-local-object",(b"missing tree",b"missing object",b"unable to read",b"failed to traverse")),
        ("invalid-pack-request",(b"unknown option",b"usage: git pack-objects")),
        ("resource-pressure",(b"out of memory",b"no space left",b"killed",b"cannot allocate memory"))):
        if any(v in low for v in values):return known
    return "unclassified-pack-error"

def normal_pack(repo):
    args=["git","-C",str(repo),"-c","pack.allowPackReuse=false","-c","pack.useBitmaps=false",
          "pack-objects","--stdout","--revs","--delta-base-offset"]
    return subprocess.run(args,input=(FINAL+"\n^"+PUBLIC+"\n").encode(),capture_output=True,
                          env=git_env(),timeout=180,check=False)

def audit(a):
    state=private_state(a.state);root=private_state(a.dispatch_state);core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"nonempty-transport-diagnostic")
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-2026-reconciled-production-publish-v1.ts").strip().decode()
        ==RESULT,"continuation-result-not-pinned")
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-2026-full-history-transport-v1.ts").strip().decode()
            ==TRANSPORT_STOP,"filtered-transport-stop-result-not-pinned")
    worker=inherited_worker(root)
    src=(ROOT/"chisel_2026").resolve(strict=True)
    fp=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    control=private_state(Path.home().resolve()/".config/fileproxy")
    earlier=private_state(root/"archive-v2-2026-isolated-public-closure-v1")
    isolated=private_state(earlier/"public-only")
    old_transport=(isolated/".git/shallow").is_file()
    pack=earlier/"exact-public-delta.pack"
    pack_bytes=bounded_private(pack,20<<20)
    require(len(pack_bytes)==16327851 and digest(pack)==PACK,"exact-transport-pack-drift")
    ids=closure(isolated)
    sealed=private_state(private_state(root/"archive-v2-2026-current-private-preflight-v2")/"chisel_2026")
    HOLD={n:"disabled_manually" for n in WRITERS}
    with locks(control):
        b,_,bad=queue_snapshot(control)
        require(len(b)==3 and not bad,"queue-start-drift")
        def fence():
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(fp,0).values()),"runtime-fence")
            queue_guard(control,b)
            require(public_tip(src,2026)==PUBLIC and all(public_tip((ROOT/f"chisel_{y}").resolve(strict=True),y)==sha
                for y,sha in CURRENT.items()),"annual-public-ref-moved")
            workflow_status(HOLD)
            reconcile(root,core)
            original_writer_shape(local_inventory(),held=True)
        fence();verify_local(src,sealed);database_hash(src);strict_owner(git_env())
        policy=read_policy()
        print(json.dumps(dict(status="2026-previous-attempt-reconciled",annualOldTip=PUBLIC,heldWriters=4,heldCron=1,
            previousPublicStoreShallow=old_transport,previousErrorCauseProven=False,publicMutation=False,**policy),sort_keys=True),flush=True)
        failed=private_state(root/"archive-v2-2026-full-history-transport-v1")
        filtered=private_state(failed/"public-full-history")
        require(closure(filtered)==ids and not os.path.lexists(filtered/".git/objects/info/alternates"),
                "filtered-test-store-drift")
        check=normal_pack(filtered)
        if check.stderr:protected_file(state/"filtered-pack-stderr",check.stderr)
        category=error_class(check.stderr) if check.returncode else "filtered-pack-ran"
        print(json.dumps(dict(status="2026-filtered-transport-diagnostic",filteredPackCode=check.returncode,
             filteredPackageClass=category,previousLivePushCauseProven=False,publicMutation=False),sort_keys=True),flush=True)
        # Fetch every object from only the verified public repository, without
        # checking out files or importing anywhere from a local private repo.
        require(shutil.disk_usage(state).free>=8*1024**3,"insufficient-private-space-for-public-clone")
        full=state/"public-complete-history"
        e={**os.environ,"GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_NOSYSTEM":"1",
           "GIT_ALLOW_PROTOCOL":"https","GIT_NO_LAZY_FETCH":"1","GIT_TERMINAL_PROMPT":"0"}
        p=subprocess.run(["git","-c","credential.helper=","clone","--quiet","--no-tags",
            "--no-checkout","--single-branch","--branch","main",HTTPS,str(full)],env=e,capture_output=True,timeout=900,check=False)
        if p.stderr:protected_file(state/"public-clone-stderr",p.stderr)
        require(p.returncode==0 and full.resolve(strict=True)==full,"complete-public-clone-failed")
        g=commands(full)
        require(g("rev-parse","--is-shallow-repository").strip()==b"false" and
                g("rev-parse","HEAD","refs/remotes/origin/main").decode().split()==[PUBLIC,PUBLIC]
                and not os.path.lexists(full/".git/objects/info/alternates")
                and not os.path.lexists(full/".git/objects/info/http-alternates"),"complete-public-history-not-isolated")
        promisor=subprocess.run(["git","-C",str(full),"config","--local","--get-regexp","(promisor|partialclonefilter)"],
                env=e,capture_output=True,timeout=15,check=False)
        require(promisor.returncode==1 and not promisor.stdout and
                not any((full/".git/objects/pack").glob("*.promisor")),"unexpected-promisor-store")
        count=int(g("rev-list","--count",PUBLIC,timeout=80))
        require(count>1,"public-history-not-verified")
        g("index-pack","--stdin",data=pack_bytes,timeout=150)
        require(closure(full)==ids and byte_map(g,FINAL)==byte_map(commands(isolated),FINAL),"complete-public-import-does-not-match")
        packet=normal_pack(full)
        if packet.stderr:protected_file(state/"complete-pack-stderr",packet.stderr)
        if packet.returncode:
            print(json.dumps(dict(status="2026-complete-local-pack-returned-error",errorClass=error_class(packet.stderr),
                               publicMutation=False),sort_keys=True),flush=True)
        require(packet.returncode==0 and packet.stdout[:4]==b"PACK" and len(packet.stdout)<128<<20,
            "complete-local-normal-pack-not-proved")
        path=state/"simulated-normal-public-send.pack"
        path.write_bytes(packet.stdout)
        oid=g("index-pack",str(path),timeout=120).strip().decode()
        require(OID.fullmatch(oid),"simulated-pack-index")
        seen=[x.split()[0] for x in g("verify-pack","-v",str(path.with_suffix(".idx")),timeout=110).decode().splitlines()
              if re.match(r"[0-9a-f]{40} (commit|tree|blob) ",x)]
        require(len(seen)==len(ids) and set(seen)==ids,"normal-pack-exceeds-exact-closure")
        hooks=state/"guard-hooks";hooks.mkdir(mode=0o700)
        hook=hooks/"pre-push";hook.write_text(hook_text());hook.chmod(0o700)
        strict_owner(git_env())
        dry=["git","--no-replace-objects","-C",str(full),"-c","core.hooksPath="+str(hooks),"-c","credential.helper=",
             "-c","pack.allowPackReuse=false","-c","pack.useBitmaps=false","push","--dry-run","--porcelain","--no-thin",
             "--no-follow-tags","--recurse-submodules=no",SSH,FINAL+":refs/heads/main"]
        check=subprocess.run(dry,capture_output=True,env=git_env(),timeout=120,check=False)
        require(check.returncode==0,"normal-dry-run-ref-rejected")
        fence()
        r=dict(status="2026-complete-public-transport-verified-no-mutation",annualOldTip=PUBLIC,candidate=FINAL,tree=TREE,
               newObjects=len(ids),filteredPackClass=category,publicHistoryCommits=count,simulationBytes=len(packet.stdout),
               simulatedPackSha256=digest(path),publicMutation=False,previousErrorCauseProven=False,
               heldWriterCount=4,heldCronCount=1,**policy)
        (state/"transport-identity.json").write_text(json.dumps(r,sort_keys=True)+"\n")
        return r

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for a in ("state","dispatch-state","core"):p.add_argument("--"+a,type=Path,required=True)
    try:print(json.dumps(audit(p.parse_args()),sort_keys=True),flush=True)
    except (ValueError,OSError,TypeError,KeyError,AttributeError,subprocess.SubprocessError) as e:
        reason=str(e) if type(e)is ValueError and re.fullmatch("[a-z0-9-]{2,75}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="2026-transport-diagnostic-held",reason=reason,publicMutation=False),sort_keys=True),flush=True)
        raise SystemExit(2)
