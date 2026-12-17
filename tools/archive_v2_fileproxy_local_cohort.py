#!/usr/bin/env python3
"""Read-only inventory of rigler.org's actual FileProxy archive roots after V2 Pages."""
import argparse
import json
import os
from pathlib import Path
import re
import shutil
import stat
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_full_history_transport_2026 import FINAL,CURRENT,WRITERS,reconcile,workflow_status,original_writer_shape
from archive_v2_activate_2019 import ROOT,commands,gh,inherited_worker,parse,private_state,public_tip,require
from archive_v2_guard_2019 import locks,offline
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard
from archive_v2_preserve import snapshot,CUSTODY_PATHS
from archive_v2_public_closure_2026 import local_inventory

PUB_RECEIPT="ee31d24d7072ef5ec9f8bbba0588e4d113fb26e9"
TARGET_FP="606e5f900207d32f45f85652bbcaa9b6701550d9"
PINS={**CURRENT,2026:FINAL}
MARKER={"schema":"chisel-archive-layout-v2","pathBase":"root"}

def configured_rows(raw,base):
    selected={}
    for line in raw.decode("utf-8").splitlines():
        name,delim,dest=line.partition("\t")
        if not re.fullmatch(r"chisel_20(?:19|2[0-7])",name):continue
        require(delim and name not in selected,"invalid-fileproxy-root-list")
        path=Path(dest)
        if not path.is_absolute():selected[name]="relative"
        elif path.resolve()!=path:selected[name]="symlink-or-noncanonical"
        elif path==base/name:selected[name]="archive-root"
        elif path==base/name/"data":selected[name]="legacy-data-subroot"
        else:selected[name]="unexpected-location"
    return selected

def status(g,tracked):
    out=g("status","--porcelain=v1","-z","--untracked-files="+("no" if tracked else "all"),timeout=120)
    return len([p for p in out.split(b"\0") if p.startswith(b"?? ")]) if not tracked else bool(out)

def root_row(path,year,pin,registration):
    g=commands(path)
    require(path.resolve(strict=True)==path and Path(g("rev-parse","--show-toplevel").decode().strip())==path,
            "not-independent-annual-checkout")
    head,index,staged,unstaged,names=snapshot(path)
    branch=g("branch","--show-current").decode().strip()
    origin_ok=all(g("remote","get-url",*arg,"origin").decode().strip().rstrip("/").removesuffix(".git") in
       {f"https://github.com/johnrigler/{path.name}",f"git@github.com:johnrigler/{path.name}",f"ssh://git@github.com/johnrigler/{path.name}"}
       for arg in ((),("--push",)))
    layout=path/"archive-layout.json"
    marker="not-present"
    if os.path.lexists(layout):
        s=layout.lstat()
        marker="invalid"
        if stat.S_ISREG(s.st_mode) and s.st_size<=1024:
            try:marker="root-v2" if parse(layout.read_bytes())==MARKER else "invalid"
            except (ValueError,TypeError):pass
    legacy=path/"data/transactions"
    has_legacy=legacy.is_symlink() or (legacy.exists() and (not legacy.is_dir() or any(legacy.iterdir())))
    commits=None
    if head==pin:commits=[0,0]
    else:
        try:
            g("cat-file","-e",pin+"^{commit}")
            row=g("rev-list","--left-right","--count",head+"..."+pin,timeout=130).decode().split()
            commits=list(map(int,row))
        except subprocess.CalledProcessError:pass
    db=path.parent/(path.name+"_transactions.sqlite3")
    st=db.lstat() if os.path.lexists(db) else None
    sqlite="absent" if st is None else "regular" if stat.S_ISREG(st.st_mode) else "nonregular"
    db_sidecars=sum(os.path.lexists(db.with_name(db.name+s)) for s in ("-wal","-shm","-journal"))
    return {"year":year,"publicRevision":pin,"localRevision":head,"isMainBranch":branch=="main",
            "originCanonical":origin_ok,"workspaceMarker":marker,"hasLegacyCustodyDirectory":has_legacy,
            "registeredPathClass":registration,"stagedChanges":bool(staged),"unstagedChanges":bool(unstaged),
            "localUntrackedAndCustodyIgnored":len(names),"localOnlyCommits":commits[0] if commits else None,
            "publicOnlyCommits":commits[1] if commits else None,"canonicalDbType":sqlite,"canonicalDbSidecars":db_sidecars,
            "rootReady":head==pin and branch=="main" and origin_ok and marker=="root-v2" and not has_legacy
                        and registration=="archive-root" and not staged and not unstaged and not names}

def run(a):
    state=private_state(a.state);root=private_state(a.dispatch_state);core=a.core.resolve(strict=True)
    worker=inherited_worker(root)
    require(not any(state.iterdir()),"nonempty-local-cohort-inventory")
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-2026-non-sparse-production-publish-v1.ts").strip().decode()
            ==PUB_RECEIPT,"exact-production-terminal-not-pinned")
    deploy=parse(gh("repos/johnrigler/chisel_2026/actions/runs/50063247337"))
    require(deploy.get("head_sha")==FINAL and deploy.get("conclusion")=="success","exact-2026-pages-not-pinned")
    fp=(ROOT/"fileProxy").resolve(strict=True)
    control=private_state(Path.home().resolve()/".config/fileproxy")
    require(fp==ROOT/"fileProxy" and Path(commands(fp)("rev-parse","--show-toplevel").decode().strip())==fp,
            "unexpected-fileproxy-checkout")
    with locks(control):
        base,_,bad=queue_snapshot(control)
        require(len(base)==3 and not bad,"queue-fence-not-stable")
        def guard():
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(fp/"fp.py",0).values()),
                    "runtime-fence-lost")
            queue_guard(control,base)
            require(all(public_tip((ROOT/f"chisel_{y}").resolve(strict=True),y)==pin for y,pin in PINS.items()),
                    "public-archive-ref-drift")
            workflow_status({n:"disabled_manually" for n in WRITERS},idle=False)
            reconcile(root,core)
            original_writer_shape(local_inventory(),held=True)
        guard()
        fg=commands(fp); own=fg("rev-parse","HEAD").decode().strip()
        # This exact local read-only CLI worked on rigler.org pre-cutover. Do
        # not print raw config, full command output, or non-annual locations.
        got=subprocess.run(["python3","-B",str(fp/"fp.py"),"roots"],env={**os.environ,"PYTHONDONTWRITEBYTECODE":"1"},
                           capture_output=True,timeout=30,check=False)
        require(got.returncode==0,"fileproxy-roots-read-failed")
        roots=configured_rows(got.stdout,ROOT)
        rows=[]
        for year,pin in sorted(PINS.items()):
            path=ROOT/f"chisel_{year}"
            row=root_row(path,year,pin,roots.get(path.name,"not-registered"))
            rows.append(row);print(json.dumps(row,sort_keys=True),flush=True)
        guard()
        result=dict(status="fileproxy-local-v2-cohort-readiness-verified",cohortYears=len(rows),
             canonicalLocalReady=sum(r["rootReady"] for r in rows),fileProxyLocalRevision=own,fileProxyTargetRevision=TARGET_FP,
             fileProxyTrackedChanges=status(fg,True),fileProxyUntrackedCount=status(fg,False),
             storageFreeBytes=shutil.disk_usage(ROOT).free,fileProxyStarted=False,localArchiveMutation=False)
        (state/"cohort-inventory.json").write_text(json.dumps(dict(summary=result,roots=rows),sort_keys=True)+"\n")
        return result

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for a in ("state","dispatch-state","core"):p.add_argument("--"+a,type=Path,required=True)
    try:print(json.dumps(run(p.parse_args()),sort_keys=True),flush=True)
    except (ValueError,OSError,TypeError,KeyError,AttributeError,subprocess.SubprocessError) as e:
        reason=str(e) if type(e)is ValueError and re.fullmatch("[a-z0-9-]{2,75}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="fileproxy-local-cohort-inventory-held",reason=reason,fileProxyStarted=False),sort_keys=True),flush=True)
        raise SystemExit(2)
