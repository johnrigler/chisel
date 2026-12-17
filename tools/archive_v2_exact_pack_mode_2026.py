#!/usr/bin/env python3
"""Measure and verify candidate-only transport modes, without touching any live ref."""
import argparse
import json
import os
from pathlib import Path
import re
import resource
import shutil
import struct
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_full_history_transport_2026 import (FINAL,TREE,PUBLIC,REPO,ROOT,CURRENT,WRITERS,SSH,
    closure,reconcile,strict_owner,hook_text,verify_local,database_hash,bounded_private,workflow_status,original_writer_shape)
from archive_v2_complete_history_transport_2026 import error_class
from archive_v2_activate_2019 import commands,inherited_worker,private_state,public_tip,require
from archive_v2_guard_2019 import locks,offline
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard,git_env
from archive_v2_public_closure_2026 import local_inventory
from archive_v2_preserve import digest

TERMINAL="9e7ca5b3b8d831225e1526fa494c8ecfe35c3908"
CAP=512*1024**2
OID=re.compile(r"[0-9a-f]{40}")
MODES={
"default-thin":(["--thin"],[]),
"without-delta-thin":(["--thin","--window=0","--depth=0"],["-c","pack.window=0","-c","pack.depth=0"]),
"default-thick":([],[]),
}

def limit_output():
    resource.setrlimit(resource.RLIMIT_FSIZE,(CAP,CAP))

def snapshot_pack(source,stage,mode,ids):
    opts,config=MODES[mode]
    args=["git","-C",str(source),"-c","pack.allowPackReuse=false","-c","pack.useBitmaps=false",
          "pack-objects","--stdout","--revs","--delta-base-offset",*opts]
    p=stage/(mode+".pack")
    with p.open("xb") as out:
        packet=subprocess.run(args,input=(FINAL+"\n^"+PUBLIC+"\n").encode(),stdout=out,stderr=subprocess.PIPE,
                              env=git_env(),timeout=240,check=False,preexec_fn=limit_output)
    if packet.stderr:(stage/(mode+".private-stderr")).write_bytes(packet.stderr)
    with p.open("rb") as stream:header=stream.read(12)
    report=dict(mode=mode,returncode=packet.returncode,bytes=p.stat().st_size,
                headerKind="pack" if header[:4]==b"PACK" else "not-pack",
                diagnostic=error_class(packet.stderr) if packet.returncode else None,verified=False)
    if header[:4]==b"PACK" and len(header)==12:
        report["version"],report["declaredObjects"]=struct.unpack(">II",header[4:12])
    if packet.returncode or len(header)!=12 or header[:4]!=b"PACK" or not 0<report["bytes"]<CAP:
        return report
    # Never propose a live push unless the experiment sends exactly the
    # proven number of new objects. It may reference old bases only in thin mode.
    if report["declaredObjects"]!=len(ids):
        report["diagnostic"]="unexpected-implicit-object-count"
        return report
    if mode.endswith("-thin"):
        probe=stage/(mode+"-verify");probe.mkdir(mode=0o700)
        gv=commands(probe);gv("init","--bare","--quiet","--template=")
        e={**git_env(),"GIT_ALTERNATE_OBJECT_DIRECTORIES":str(source/".git/objects"),"GIT_ALLOW_PROTOCOL":""}
        with p.open("rb") as stream:
            q=subprocess.run(["git","-C",str(probe),"index-pack","--stdin","--fix-thin"],stdin=stream,
                             capture_output=True,env=e,timeout=180,check=False)
        if q.returncode:
            (stage/(mode+".private-index-stderr")).write_bytes(q.stderr)
            report["diagnostic"]="thin-pack-not-resolvable-against-public-base"
            return report
        lines=q.stdout.decode().strip().split()
        require(len(lines)==2 and OID.fullmatch(lines[-1]),"thin-pack-index-identity")
        idx=probe/"objects/pack"/("pack-"+lines[-1]+".idx")
        q=subprocess.run(["git","-C",str(probe),"verify-pack","-v",str(idx)],
                         capture_output=True,env=e,timeout=130,check=False)
        require(q.returncode==0,"thin-pack-verification-failed")
        got=[r.split()[0] for r in q.stdout.decode().splitlines() if re.match(r"[0-9a-f]{40} (blob|tree|commit) ",r)]
    else:
        g=commands(source)
        g("index-pack",str(p),timeout=160)
        got=[r.split()[0] for r in g("verify-pack","-v",str(p.with_suffix(".idx")),timeout=130).decode().splitlines()
             if re.match(r"[0-9a-f]{40} (blob|tree|commit) ",r)]
    extras=set(got)-ids
    require(ids.issubset(got),"transport-pack-missing-new-objects")
    if extras:
        require(mode.endswith("-thin"),"non-thin-extra-objects")
        old=set(commands(source)("rev-list","--objects","--no-object-names",PUBLIC,timeout=120).decode().splitlines())
        require(extras.issubset(old),"thin-base-is-not-publicly-reachable")
    report.update(verified=True,appendedPublicThinBases=len(extras),packSha256=digest(p))
    return report

def run(a):
    state=private_state(a.state);root=private_state(a.dispatch_state);core=a.core.resolve(strict=True)
    require(not any(state.iterdir()) and shutil.disk_usage(state).free>3*CAP,"verification-workspace-space")
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-2026-complete-history-transport-v1.ts").strip().decode()
            ==TERMINAL,"complete-history-terminal-drift")
    complete=private_state(root/"archive-v2-2026-complete-history-transport-v1")
    source=private_state(complete/"public-complete-history")
    g=commands(source)
    require(g("rev-parse","--is-shallow-repository").strip()==b"false" and g("rev-parse","HEAD").strip().decode()==PUBLIC
            and not any((source/".git/objects/pack").glob("*.promisor"))
            and not os.path.lexists(source/".git/objects/info/alternates"),"complete-transport-store-drift")
    ids=closure(source)
    worker=inherited_worker(root)
    src=(ROOT/"chisel_2026").resolve(strict=True)
    fp=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    control=private_state(Path.home().resolve()/".config/fileproxy")
    sealed=private_state(private_state(root/"archive-v2-2026-current-private-preflight-v2")/"chisel_2026")
    with locks(control):
        b,_,invalid=queue_snapshot(control)
        require(len(b)==3 and not invalid,"fileproxy-queue-start-drift")
        def guard():
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(fp,0).values()),"runtime-fence")
            queue_guard(control,b)
            require(public_tip(src,2026)==PUBLIC and all(public_tip((ROOT/f"chisel_{y}").resolve(strict=True),y)==sha
                for y,sha in CURRENT.items()),"annual-ref-changed")
            workflow_status({n:"disabled_manually" for n in WRITERS},idle=False)
            reconcile(root,core)
            original_writer_shape(local_inventory(),held=True)
        guard();verify_local(src,sealed);database_hash(src);strict_owner(git_env())
        good=[]
        tested=[]
        for mode in MODES:
            result=snapshot_pack(source,state,mode,ids)
            tested.append(result)
            print(json.dumps({"status":"2026-pack-mode-evidence",**result},sort_keys=True),flush=True)
            if result["verified"]:
                good.append(result)
                if mode.endswith("-thin"):break
        require(bool(good),"no-verified-normal-git-transfer-mode")
        choice=min(good,key=lambda r:r["bytes"])
        hookdir=state/"guard-hooks";hookdir.mkdir(mode=0o700)
        hook=hookdir/"pre-push";hook.write_text(hook_text());hook.chmod(0o700)
        opt=MODES[choice["mode"]][1]
        args=["git","--no-replace-objects","-C",str(source),"-c","core.hooksPath="+str(hookdir),"-c","credential.helper=",
          "-c","pack.allowPackReuse=false","-c","pack.useBitmaps=false",*opt,"push","--dry-run","--porcelain",
          "--thin" if choice["mode"].endswith("-thin") else "--no-thin","--no-follow-tags",
          "--recurse-submodules=no",SSH,FINAL+":refs/heads/main"]
        t=subprocess.run(args,capture_output=True,env=git_env(),timeout=90,check=False)
        if t.stderr:(state/"owner-dry.private-stderr").write_bytes(t.stderr)
        require(t.returncode==0,"proved-mode-owner-dry-run-held")
        guard()
        r=dict(status="2026-exact-normal-transfer-mode-proved-no-mutation",candidate=FINAL,tree=TREE,
               publicBase=PUBLIC,selected=choice,trials=tested,publicMutation=False,writerFencesHeld=True)
        (state/"mode-identity.json").write_text(json.dumps(r,sort_keys=True)+"\n")
        return r

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for a in ("state","dispatch-state","core"):p.add_argument("--"+a,type=Path,required=True)
    try:print(json.dumps(run(p.parse_args()),sort_keys=True),flush=True)
    except (ValueError,OSError,TypeError,KeyError,AttributeError,subprocess.SubprocessError) as e:
        reason=str(e) if type(e)is ValueError and re.fullmatch("[a-z0-9-]{2,75}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="2026-normal-pack-mode-held",reason=reason,publicMutation=False),sort_keys=True),flush=True)
        raise SystemExit(2)
