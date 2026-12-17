#!/usr/bin/env python3
"""Switch verified local archive paths while FileProxy and all archive writers are held."""
import argparse
import json
import os
from pathlib import Path
import re
import sqlite3
import subprocess
import sys
import urllib.request

sys.path.insert(0,str(Path(__file__).resolve().parent))
import archive_v2_fileproxy_switch_preflight as before
from archive_v2_fileproxy_swap import install,ident,event
from archive_v2_activate_2019 import ROOT,commands,gh,parse,private_state,inherited_worker,public_tip,require
from archive_v2_guard_2019 import locks,offline
from archive_v2_full_history_transport_2026 import reconcile,workflow_status,original_writer_shape
from archive_v2_public_closure_2026 import WRITERS,local_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_fileproxy_local_cohort import TARGET_FP,MARKER
from archive_v2_fileproxy_shadow_index import check_db
from archive_v2_fileproxy_native_pair_proof import blob_hash
from archive_v2_preserve import digest

PRIOR="724658473d14597dd75cf9c4be9a8c5cf4124a89"

def public_get(url,domain,max_bytes):
    req=urllib.request.Request(url,headers={"User-Agent":"Chisel Archive V2 validation",
                                            "Cache-Control":"no-cache"})
    with urllib.request.urlopen(req,timeout=12) as r:
        require(r.getcode()==200 and r.geturl().startswith("https://"+domain+"/"),"unexpected-public-url-status")
        content=r.read(max_bytes+1)
        require(len(content)<=max_bytes,"public-validation-response-too-large")
        return content

def pages_live():
    for y,pin in before.REPAIRED.items():
        domain="johnrigler.github.io";base=f"https://{domain}/chisel_{y}/"
        key="?v2-cutover="+pin[:12]
        html=public_get(base+key,domain,768*1024)
        marker=parse(public_get(base+"archive-layout.json"+key,domain,16*1024))
        require(pin.encode() in html and marker==MARKER,"repaired-pages-live-pin-not-matching")
        for rel,oid in before.CHANGES[str(y)].items():
            raw=public_get(f"https://raw.githubusercontent.com/johnrigler/chisel_{y}/{pin}/{rel}",
                           "raw.githubusercontent.com",128*1024)
            require(blob_hash(raw)==oid,"sidecar-readback-sha-mismatch")
        print(json.dumps(dict(status="repaired-public-pages-and-sidecars-verified",year=y,revision=pin),
              sort_keys=True),flush=True)

def run(a):
    state=private_state(a.state);root=private_state(a.dispatch_state);core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"nonempty-switch-state")
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-fileproxy-switch-preflight-v1.ts").decode().strip()
            ==PRIOR,"first-annual-preflight-receipt-drift")
    checked=state/"rechecked";checked.mkdir(mode=0o700)
    pages_live()
    require(before.run(argparse.Namespace(core=core,dispatch_state=root,state=checked))==0,"switch-recheck-failed")
    proof=parse((checked/"prepared-switch-proof.json").read_bytes())
    prep_base=private_state(root/"archive-v2-fileproxy-private-local-prep-v1")
    prior=parse((prep_base/"preparation-identity.json").read_bytes())
    pool=private_state(Path(proof["pool"]))
    require(pool.parent==ROOT and pool.name.startswith(".archive-v2-prepared-local-") and prior["pool"]==str(pool),
            "prepared-pool-outside-known-mount")
    prepared=private_state(pool/"prepared");ctl=private_state(Path.home().resolve()/".config/fileproxy")
    livefp=ROOT/"fileProxy";stagedfp=prepared/"fileProxy"
    repaired=private_state(root/"archive-v2-fileproxy-native-repair-v1")
    built=parse((repaired/"repair-proof.json").read_bytes())
    fixed=private_state(Path(built["scratch"]))
    require(fixed.parent==pool and fixed.name.startswith("sidecar-rehearsal-"),"repaired-index-pool-not-reviewed")
    cur={r["year"]:r for r in proof["archives"]}
    require(set(cur)==set(before.UPDATED),"not-nine-approved-switch-roots")
    worker=inherited_worker(root)
    plan=[]
    with locks(ctl):
        base,_,bad=queue_snapshot(ctl)
        require(len(base)==3 and not bad,"switch-queue-fence-not-stable")
        def fence():
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(livefp/"fp.py",0).values()),
                    "fileproxy-switch-runtime-fence")
            queue_guard(ctl,base)
        def wider_fence():
            fence()
            require(all(public_tip(ROOT/f"chisel_{y}",y)==p for y,p in before.UPDATED.items()),"public-archive-ref-drift")
            workflow_status({n:"disabled_manually" for n in WRITERS},idle=False)
            for y,ids in before.ADDITIONAL_HELD.items():
                for i in ids:
                    require(parse(gh(f"repos/johnrigler/chisel_{y}/actions/workflows/{i}")).get("state")=="disabled_manually",
                            "prior-annual-writer-not-held")
            reconcile(root,core)
            original_writer_shape(local_inventory(),held=True)
        wider_fence()
        def add(label,active,inactive,old,new):
            require(active.parent==ROOT and inactive.parent in (prepared,fixed) and
                    ident(active)==old and ident(inactive)==new and new["dev"]==ROOT.stat().st_dev,
                    "switch-operands-not-the-reviewed-inodes")
            plan.append(dict(label=label,active=str(active),inactive=str(inactive),old=old,new=new))
        for y,r in sorted(cur.items()):
            name=f"chisel_{y}"; installed=ROOT/name; staged=prepared/name;db=ROOT/(name+"_transactions.sqlite3")
            use_db=(fixed if y in boolyears else prepared)/db.name
            require(Path(r["newDbPath"])==use_db and r["pin"]==before.UPDATED[y] and
                    before.regular(use_db) and digest(use_db)==r["dbSha256"],"switch-new-db-bytes-or-location-drift")
            if r["oldDb"] is not None:
                require(before.regular(db) and digest(db)==r["oldDbSha256"],"switch-old-db-bytes-drift")
            else:require(not os.path.lexists(db),"switch-absent-db-became-present")
            require(not any(os.path.lexists(db.with_name(db.name+x)) for x in ("-wal","-shm","-journal")),
                    "switch-old-db-sidecars-present")
            # Carry only the verified original known owner SSH push URL, never Git config or helpers.
            rem=r["originalPush"]; sh=f"git@github.com:johnrigler/{name}"; ss=f"ssh://git@github.com/johnrigler/{name}"
            require(rem in (sh,sh+".git",ss,ss+".git"),"switch-unsupported-original-transport")
            g=commands(staged)
            g("remote","set-url","--push","origin",rem)
            require(g("remote","get-url","--push","origin").decode().strip()==rem,"switch-approved-push-not-installed")
            add(name,installed,staged,r["oldRoot"],r["newRoot"])
            add(name+"-sqlite",db,use_db,r["oldDb"],r["newDb"])
        require(commands(stagedfp)("rev-parse","HEAD").decode().strip()==TARGET_FP,"fileproxy-code-drift-before-switch")
        add("fileProxy-code",livefp,stagedfp,proof["oldFileProxy"],proof["preparedFileProxy"])
        (state/"activation-plan.json").write_text(json.dumps(plan,sort_keys=True,separators=(",",":"))+"\n")
        fd=os.open(state/"activation-plan.json",os.O_RDONLY|os.O_NOFOLLOW)
        try:os.fsync(fd)
        finally:os.close(fd)
        def afterward():
            wider_fence()
            for y,r in sorted(cur.items()):
                name=f"chisel_{y}";dest=ROOT/name;g=commands(dest);db=ROOT/(name+"_transactions.sqlite3")
                require(g("rev-parse","HEAD").decode().strip()==r["pin"] and
                        not g("status","--porcelain","--untracked-files=all",timeout=125) and
                        parse((dest/"archive-layout.json").read_bytes())==MARKER and
                        g("remote","get-url","--push","origin").decode().strip()==r["originalPush"],
                        "active-archive-pins-or-push-transport-drift")
                require(check_db(db,dest,y)["dbSha256"]==r["dbSha256"],"active-archive-db-drift")
            g=commands(livefp)
            require(g("rev-parse","HEAD").decode().strip()==TARGET_FP and
                    not g("status","--porcelain","--untracked-files=all").strip(),"active-fileproxy-code-drift")
            proc=subprocess.run(["python3","-B",str(livefp/"fp.py"),"roots"],
                                cwd=Path.home(),capture_output=True,timeout=15,check=False)
            require(proc.returncode==0,"active-fileproxy-roots-cli-failed")
            annual={}
            for line in proc.stdout.decode().splitlines():
                cols=line.split("\t",1)
                if len(cols)!=2 or not re.fullmatch(r"chisel_20[0-9]{2}",cols[0]):continue
                require(cols[0] not in annual,"active-fileproxy-root-listed-twice")
                annual[cols[0]]=Path(cols[1]).resolve(strict=True)
            require(annual=={f"chisel_{y}":ROOT/f"chisel_{y}" for y in cur},"active-fileproxy-root-map-drift")
            wider_fence()
        transitions=state/"private-switch-transitions.jsonl"
        install(plan,transitions,fence,afterward)
        result=dict(status="production-local-v2-roots-and-fileproxy-code-switched",archiveRoots=len(cur),catalogs=len(cur),
                    oldRootsPrivate=True,serviceStarted=False,allOriginalWriterHoldsRetained=True)
        (state/"local-switch-result.json").write_text(json.dumps(result,sort_keys=True)+"\n")
        print(json.dumps(result,sort_keys=True),flush=True)
    return 0

boolyears={2019,2026}
if __name__=="__main__":
    p=argparse.ArgumentParser()
    for x in ("core","state","dispatch-state"):p.add_argument("--"+x,type=Path,required=True)
    try:raise SystemExit(run(p.parse_args()))
    except (OSError,ValueError,KeyError,TypeError,AttributeError,sqlite3.Error,subprocess.SubprocessError) as e:
        code=str(e) if type(e) is ValueError and re.fullmatch("[a-z0-9-]{2,85}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="local-fileproxy-v2-switch-held",reason=code,
                              inspectPrivateTransitions=True,serviceStarted=False),sort_keys=True),flush=True)
        raise SystemExit(2)
