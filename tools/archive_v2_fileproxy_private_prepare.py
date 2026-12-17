#!/usr/bin/env python3
"""Privately prepare exact local V2 replacements and preserve all old FileProxy state."""
import argparse
import json
import os
from pathlib import Path
import re
import shutil
import sqlite3
import subprocess
import sys
import tempfile
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT,commands,gh,inherited_worker,parse,private_state,public_tip,require
from archive_v2_guard_2019 import locks,offline
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard
from archive_v2_full_history_transport_2026 import reconcile,workflow_status,original_writer_shape
from archive_v2_public_closure_2026 import WRITERS,local_inventory
from archive_v2_fileproxy_local_cohort import PINS,MARKER,TARGET_FP,PUB_RECEIPT
from archive_v2_preserve import capture,snapshot,digest
from archive_v2_private_sqlite_backup_2026 import exact_copy,safe_database

RECEIPT="7baeb5e590724c5e399ff4c09d24a5aba71e79a9"
FP_LOCAL="f6003afa688bcf0d2a54c403edc560b532289fb4"
EXPECTED_UNTRACKED={2019:118,2020:115,2021:115,2022:265,2023:0,2024:0,2025:0,2026:25,2027:115}
OID=re.compile(r"[a-f0-9]{40}")

def git_env(temporal_alternate=None):
    e={**os.environ,"LC_ALL":"C","GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_NOSYSTEM":"1","GIT_TERMINAL_PROMPT":"0",
       "GIT_NO_LAZY_FETCH":"1","GIT_OPTIONAL_LOCKS":"0","GIT_ALLOW_PROTOCOL":"https","GCM_INTERACTIVE":"never",
       "GH_PROMPT_DISABLED":"1","PYTHONDONTWRITEBYTECODE":"1"}
    if temporal_alternate is not None:e["GIT_ALTERNATE_OBJECT_DIRECTORIES"]=str(temporal_alternate)
    return e

def invoke(args,env,seconds):
    r=subprocess.run(args,capture_output=True,env=env,timeout=seconds,check=False)
    require(r.returncode==0,"private-git-stage-command-failed")
    return r.stdout

def prepare_clone(dest,name,pin,authenticated=False):
    require(shutil.disk_usage(dest.parent).free>=16*1024**3,"insufficient-space-for-private-cohort")
    base=["git","-c","core.hooksPath=/dev/null","-c","credential.helper="]
    if authenticated:base.extend(("-c","credential.helper=!gh auth git-credential"))
    url=f"https://github.com/johnrigler/{name}.git"
    invoke([*base,"clone","--quiet","--no-checkout","--single-branch","--branch","main","--no-tags",url,str(dest)],
           git_env(),620)
    g=commands(dest)
    require(dest.resolve(strict=True)==dest and g("rev-parse","HEAD","refs/remotes/origin/main").decode().split()==[pin,pin]
            and g("remote","get-url","origin").decode().strip()==url and
            not os.path.lexists(dest/".git/objects/info/alternates") and
            not os.path.lexists(dest/".git/shallow") and not tuple((dest/".git/objects/pack").glob("*.promisor")),
            "private-clone-is-not-exact")
    invoke([*base,"-C",str(dest),"checkout","--quiet","--no-recurse-submodules","main"],git_env(),420)
    require(g("rev-parse","HEAD").decode().strip()==pin and not g("status","--porcelain","--untracked-files=all",timeout=170),
            "private-replacement-checkout-not-clean")

def ancestry(public,old,head,pin):
    obj=Path(commands(old)("rev-parse","--path-format=absolute","--git-path","objects").decode().strip())
    require(obj.resolve(strict=True)==obj and obj==old/".git/objects","live-object-store-not-exact")
    e=git_env(obj)
    base=["git","--no-replace-objects","-C",str(public),"-c","core.hooksPath=/dev/null"]
    m=invoke([*base,"merge-base",head,pin],e,120).decode().strip()
    require(OID.fullmatch(m),"no-common-exact-history")
    ahead,behind=map(int,invoke([*base,"rev-list","--left-right","--count",head+"..."+pin],e,120).decode().split())
    require(not os.path.lexists(public/".git/objects/info/alternates"),"temporary-alternate-leaked")
    return m,ahead,behind

def db_copy(source,targetdir):
    if not os.path.lexists(source):return {"exists":False}
    meta=safe_database(source)
    target=targetdir/source.name
    previous,sha=exact_copy(source,target)
    require(meta.st_ino==previous.st_ino and digest(target)==sha,"inconsistent-private-db-copy")
    try:
        with sqlite3.connect(target.as_uri()+"?mode=ro&immutable=1",uri=True,timeout=4) as db:
            db.execute("PRAGMA query_only=ON")
            checked=db.execute("PRAGMA quick_check").fetchall()==[("ok",)]
    except sqlite3.Error:
        checked=False
    return {"exists":True,"sha256":sha,"bytes":meta.st_size,"quickCheck":checked}

def run(a):
    state=private_state(a.state);root=private_state(a.dispatch_state);core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"nonempty-private-prep-state")
    cg=commands(core)
    require(cg("rev-parse","HEAD:debug/archive-v2-fileproxy-local-v2-cohort-v1.ts").strip().decode()==RECEIPT,
            "local-inventory-receipt-drift")
    require(cg("rev-parse","HEAD:debug/archive-v2-2026-non-sparse-production-publish-v1.ts").strip().decode()==PUB_RECEIPT,
            "final-public-proof-drift")
    inv=private_state(root/"archive-v2-fileproxy-local-v2-cohort-v1")
    st=parse((inv/"cohort-inventory.json").read_bytes())
    roots={x["year"]:x for x in st["roots"]}
    require(set(roots)==set(PINS) and all(row["publicRevision"]==PINS[y] and
       row["registeredPathClass"]=="archive-root" for y,row in roots.items()),"prior-local-cohort-drift")
    require(st["summary"].get("fileProxyLocalRevision")==FP_LOCAL,"fileproxy-local-pin-drift")
    pages=parse(gh("repos/johnrigler/chisel_2026/actions/runs/50063247337"))
    require(pages.get("head_sha")==PINS[2026] and pages.get("conclusion")=="success","public-2026-pages-proof-drift")
    worker=inherited_worker(root)
    control=private_state(Path.home().resolve()/".config/fileproxy")
    fp=(ROOT/"fileProxy").resolve(strict=True)
    require(offline() and ROOT.resolve(strict=True)==ROOT and shutil.disk_usage(ROOT).free>=20*1024**3,
            "disk-or-offline-gate")
    pool=Path(tempfile.mkdtemp(prefix=".archive-v2-prepared-local-",dir=ROOT))
    private_state(pool)
    require(pool.parent==ROOT and pool.stat().st_dev==fp.stat().st_dev,"inactive-pool-not-on-archive-volume")
    prep=pool/"prepared";seal=pool/"sealed";dbs=pool/"db-backups"
    for d in (prep,seal,dbs):d.mkdir(mode=0o700)
    (state/"pool-locator.json").write_text(json.dumps({"pool":str(pool),"phase":"private-preparing","activeRootsChanged":False})+"\n")
    with locks(control):
        base,_,bad=queue_snapshot(control)
        require(len(base)==3 and not bad,"queue-start-not-stable")
        def fence():
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(fp/"fp.py",0).values()),
                    "runtime-fence-lost")
            queue_guard(control,base)
            require(all(public_tip(ROOT/f"chisel_{y}",y)==ref for y,ref in PINS.items()),"public-cohort-ref-drift")
            workflow_status({n:"disabled_manually" for n in WRITERS},idle=False)
            reconcile(root,core);original_writer_shape(local_inventory(),held=True)
        fence()
        allrows=[]
        # Preserve and prepare one year at a time. Do not exchange any path.
        for year,pin in sorted(PINS.items()):
            name=f"chisel_{year}";origin=ROOT/name;dest=prep/name;prior=roots[year]
            r={"year":year,"publicRevision":pin}
            try:
                require(origin.resolve(strict=True)==origin and origin.stat().st_dev==pool.stat().st_dev,"annual-local-mount-drift")
                initial=snapshot(origin)
                head=initial[0]
                require(head==prior["localRevision"] and len(initial[-1])==EXPECTED_UNTRACKED[year],"local-source-changed")
                prepare_clone(dest,name,pin)
                require(parse((dest/"archive-layout.json").read_bytes())==MARKER
                    and not os.path.lexists(dest/"data/transactions") and not os.path.lexists(dest/"ecash"),"replacement-custody-layout-invalid")
                common,ahead,behind=ancestry(dest,origin,head,pin)
                preserved=capture(origin,seal,head,common if ahead else None)
                require(initial==snapshot(origin),"local-source-changed-after-seal")
                db=db_copy(ROOT/(name+"_transactions.sqlite3"),dbs)
                require(db.get("quickCheck",True),"retained-legacy-index-quick-check-failed")
                r.update(status="private-replacement-and-preservation-ready",localRevision=head,localOnlyCommits=ahead,
                  publicOnlyCommits=behind,savedFiles=preserved["savedFiles"],newSealSha256=preserved["manifestSha256"],
                  sqliteBackup=db)
            except (OSError,ValueError,sqlite3.Error,TypeError,KeyError,subprocess.SubprocessError) as e:
                reason=str(e) if type(e) is ValueError and re.fullmatch("[a-z0-9-]{2,85}",str(e)) else type(e).__name__
                r.update(status="private-prep-held",reason=reason)
            allrows.append(r);print(json.dumps(r,sort_keys=True),flush=True)
        require(commands(fp)("rev-parse","HEAD").strip().decode()==FP_LOCAL,"fileproxy-local-source-drift")
        fg=commands(fp)
        fp_result=dict(status="fileproxy-private-prep-held")
        try:
            public=parse(gh("repos/johnrigler/fileProxy/branches/main"))
            require(public.get("commit",{}).get("sha")==TARGET_FP and
                    parse(gh("repos/johnrigler/fileProxy")).get("private") is True,"fileproxy-target-ref-or-visibility-drift")
            rp=prep/"fileProxy"
            prepare_clone(rp,"fileProxy",TARGET_FP,True)
            b=snapshot(fp)
            require(b[0]==FP_LOCAL and len(b[-1])==0,"fileproxy-local-status-drift")
            m,ahead,behind=ancestry(rp,fp,FP_LOCAL,TARGET_FP)
            proof=capture(fp,seal,FP_LOCAL,m if ahead else None)
            require(snapshot(fp)==b,"fileproxy-local-source-race")
            names=fg("diff","--name-only","-z","HEAD").split(b"\0")
            groups={"code":0,"configuration":0,"diagnostics":0,"other":0}
            for item in filter(None,names):
                name=os.fsdecode(item)
                group=("code" if name.endswith((".py",".sh")) else "diagnostics" if "diagnostic" in name else
                    "configuration" if name.endswith((".conf",".json",".yaml",".yml",".toml")) else "other")
                groups[group]+=1
            fp_result=dict(status="fileproxy-private-install-and-preservation-ready",localRevision=FP_LOCAL,
                targetRevision=TARGET_FP,localOnlyCommits=ahead,publicOnlyCommits=behind,changedPathClasses=groups,
                sealSha256=proof["manifestSha256"])
        except (OSError,ValueError,TypeError,KeyError,subprocess.SubprocessError) as e:
            reason=str(e) if type(e) is ValueError and re.fullmatch("[a-z0-9-]{2,85}",str(e)) else type(e).__name__
            fp_result.update(reason=reason)
        print(json.dumps(fp_result,sort_keys=True),flush=True)
        fence()
        n=sum(r["status"]=="private-replacement-and-preservation-ready" for r in allrows)
        summary=dict(status="archive-v2-private-local-cohort-preparation-finished",preparedAnnuals=n,
            fileProxyReady=fp_result["status"]=="fileproxy-private-install-and-preservation-ready",
            activeArchiveMutation=False,serviceStarted=False,privateRollbackInputsPreserved=True)
        (state/"preparation-identity.json").write_text(json.dumps(dict(pool=str(pool),cohort=allrows,
              fileProxy=fp_result,summary=summary),sort_keys=True)+"\n")
        print(json.dumps(summary,sort_keys=True),flush=True)
        return 0 if n==9 and summary["fileProxyReady"] else 2

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for arg in ("state","dispatch-state","core"):p.add_argument("--"+arg,type=Path,required=True)
    try:raise SystemExit(run(p.parse_args()))
    except (OSError,ValueError,TypeError,KeyError,AttributeError,subprocess.SubprocessError,sqlite3.Error) as e:
        reason=str(e) if type(e) is ValueError and re.fullmatch("[a-z0-9-]{2,85}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="archive-v2-private-local-prep-held",reason=reason,activeArchiveMutation=False,
                              serviceStarted=False),sort_keys=True),flush=True)
        raise SystemExit(2)
