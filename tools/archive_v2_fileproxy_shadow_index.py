#!/usr/bin/env python3
"""Build and audit V2 FileProxy transaction indexes in the inactive local archive pool."""
import argparse
from collections import Counter
import hashlib
import json
import os
from pathlib import Path
import re
import sqlite3
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT,commands,gh,inherited_worker,parse,private_state,public_tip,require
from archive_v2_guard_2019 import locks,offline
from archive_v2_full_history_transport_2026 import reconcile,workflow_status,original_writer_shape
from archive_v2_public_closure_2026 import WRITERS,local_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_fileproxy_local_cohort import PINS,TARGET_FP,MARKER
from archive_v2_preserve import capture,digest,snapshot

from archive_v2_fileproxy_private_prepare import FP_LOCAL,ancestry

PREP_TERMINAL="f6f39741b2257a6000b8480434222dbde7e309c4"
KNOWN_NATIVE="mvc/202/202195/3ea5a7ed428690af61b467f6e418ddb3b5ed0edc2590a8b5261db4493cc99af6.tx"
CANONICAL=re.compile(r'(bitcoin|bsv|mvc|litecoin|digibyte|dogecoin|ravencoin|xec|evm|litecoinTestnet|bsvTestnet)/(?:(?P<chain>[1-9][0-9]*)/)?(?P<bucket>[0-9]+)/(?P<height>[0-9]+)/(?P<txid>[a-f0-9]{64})\.(json|tx)')

def canonical(relative,coin,chain,txid):
    if not isinstance(relative,str):return False
    m=CANONICAL.fullmatch(relative)
    if m is None:return False
    name=m[1].lower();chain=str(chain or "")
    coin=str(coin).lower()
    if coin=="ecash":coin="xec"
    bucket=m["bucket"];height=m["height"]
    return (name==coin and m["txid"]==txid and (name=="evm")==bool(m["chain"]) and
        (m["chain"] or "")==chain and str(int(height))==height and str(int(height)//1000)==bucket)

def check_db(dbpath,archive,year):
    st=dbpath.lstat()
    require(dbpath.resolve(strict=True)==dbpath and dbpath.is_file() and st.st_uid==os.getuid()
            and st.st_nlink==1 and st.st_mode&0o077==0,"unsafe-staged-catalog")
    require(not any(os.path.lexists(dbpath.with_name(dbpath.name+x)) for x in ("-wal","-shm","-journal")),
            "staged-catalog-sidecars")
    with sqlite3.connect(dbpath.as_uri()+"?mode=ro&immutable=1",uri=True,timeout=5) as db:
        db.execute("PRAGMA query_only=ON")
        require(db.execute("PRAGMA quick_check").fetchall()==[("ok",)],"shadow-db-quick-check-failed")
        meta=dict(db.execute("select key,value from metadata"))
        require(meta.get("year")==str(year) and meta.get("path_base")=="root","shadow-db-layout-or-year-mismatch")
        require(int(meta.get("rejected_files",0))==0 and int(meta.get("metadata_conflicts",0))==0,
                "shadow-db-rejected-or-conflicting-rows")
        census=Counter()
        seen=0
        for coin,chain,txid,path in db.execute("select currency,chain_id,lower(hex(txid)),raw_path from copies"):
            yy=canonical(path,coin,chain,txid)
            require(yy,"shadow-copy-not-canonical")
            dest=archive/path
            require(dest.resolve(strict=True)==dest and dest.is_file(),"shadow-copy-missing-or-symlink")
            seen+=1;census[str(coin)]+=1
        count=db.execute("select count(*) from transactions").fetchone()[0]
        require(seen==db.execute("select count(*) from copies").fetchone()[0] and count<=seen,"shadow-catalog-count-drift")
        if year==2026:
            require(db.execute("select count(*) from copies where raw_path=?",(KNOWN_NATIVE,)).fetchone()[0]==1,
                    "known-2026-native-mvc-copy-not-indexed")
        return {"year":year,"pathBase":"root","sqliteContentsChecked":True,"records":count,
                "copies":seen,"currencies":dict(census),"dbSha256":digest(dbpath),"dbBytes":st.st_size}

def bounded_child(args,wd,e,seconds,stderr):
    r=subprocess.run(args,cwd=wd,env=e,stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=False,timeout=seconds)
    if r.stderr:stderr.write_bytes(r.stderr)
    return r

def run(a):
    state=private_state(a.state);root=private_state(a.dispatch_state);core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"nonempty-shadow-check-state")
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-fileproxy-private-local-prep-v1.ts").strip().decode()
            ==PREP_TERMINAL,"private-preparation-terminal-not-pinned")
    up=private_state(root/"archive-v2-fileproxy-private-local-prep-v1")
    prep=parse((up/"preparation-identity.json").read_bytes())
    require(prep["summary"].get("preparedAnnuals")==9 and prep["fileProxy"].get("reason")=="fileproxy-local-status-drift" and
            prep["summary"].get("activeArchiveMutation") is False,"local-preparation-not-complete")
    pool=private_state(Path(prep["pool"]))
    require(pool.parent==ROOT and pool.name.startswith(".archive-v2-prepared-local-"),"prepared-shadow-pool-outside-scope")
    prepared=private_state(pool/"prepared");source=private_state(prepared/"fileProxy")
    require(commands(source)("rev-parse","HEAD").strip().decode()==TARGET_FP and
            not commands(source)("status","--porcelain","--untracked-files=all").strip(),"shadow-fileproxy-target-drift")
    proof={r["year"]:r for r in prep["cohort"]}
    require(set(proof)==set(PINS),"prepared-cohort-count-drift")
    for year,pin in PINS.items():
        require(proof[year].get("publicRevision")==pin and
                proof[year].get("status")=="private-replacement-and-preservation-ready",
                "prepared-annual-proof-drift")
        candidate=prepared/f"chisel_{year}"
        require(candidate.resolve(strict=True)==candidate and commands(candidate)("rev-parse","HEAD").strip().decode()==pin
                and parse((candidate/"archive-layout.json").read_bytes())==MARKER,"shadow-annual-root-drift")
    worker=inherited_worker(root)
    cfg=state/"shadow-config.json";h=state/"shadow-home";h.mkdir(mode=0o700)
    cfg.write_text(json.dumps({"version":1,"roots":{f"chisel_{y}":str(prepared/f"chisel_{y}") for y in PINS}},sort_keys=True)+"\n")
    env={"PATH":"/usr/bin:/bin","HOME":str(h),"LANG":"C.UTF-8","PYTHONDONTWRITEBYTECODE":"1"}
    ctl=private_state(Path.home().resolve()/".config/fileproxy")
    original=ROOT/"fileProxy"
    live=(original/"fp.py").resolve(strict=True)
    require(live==original/"fp.py","local-fileproxy-source-not-canonical")
    with locks(ctl):
        base,_,bad=queue_snapshot(ctl)
        require(len(base)==3 and not bad,"fileproxy-shadow-fence-not-stable")
        def guard():
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(live,0).values()),"fileproxy-runtime-fence")
            queue_guard(ctl,base)
            require(all(public_tip(ROOT/f"chisel_{y}",y)==pin for y,pin in PINS.items()),"annual-public-ref-drift")
            workflow_status({n:"disabled_manually" for n in WRITERS},idle=False)
            reconcile(root,core);original_writer_shape(local_inventory(),held=True)
        guard()
        remote=parse(gh("repos/johnrigler/fileProxy"))
        require(remote.get("full_name")=="johnrigler/fileProxy" and remote.get("private") is True and
                parse(gh("repos/johnrigler/fileProxy/branches/main")).get("commit",{}).get("sha")==TARGET_FP,
                "fileproxy-target-ref-or-visibility-drift")
        b=snapshot(original)
        require(b[0]==FP_LOCAL,"fileproxy-local-head-changed")
        common,ahead,behind=ancestry(source,original,FP_LOCAL,TARGET_FP)
        sealed=state/"sealed";sealed.mkdir(mode=0o700)
        saved=capture(original,sealed,FP_LOCAL,common if ahead else None)
        require(snapshot(original)==b,"fileproxy-local-source-race")
        tracked=[os.fsdecode(x) for x in commands(original)("diff","--name-only","-z","HEAD").split(b"\0") if x]
        def group(name):
            if "diagnostic" in name:return "diagnostics"
            if name.endswith((".py",".sh")):return "code"
            if name.endswith((".conf",".json",".yaml",".yml",".toml")):return "configuration"
            return "other"
        verified=dict(status="fileproxy-checkout-preserved",localRevision=FP_LOCAL,targetRevision=TARGET_FP,
            localOnlyCommits=ahead,publicOnlyCommits=behind,trackedClasses=dict(Counter(map(group,tracked))),
            savedFileClasses=dict(Counter(map(group,b[-1]))),sealSha256=saved["manifestSha256"])
        print(json.dumps(verified,sort_keys=True),flush=True)
        (state/"fileproxy-preservation.json").write_text(json.dumps(verified,sort_keys=True)+"\n")
        passed=0
        for name in ("archive_paths_v2","root_archive_catalog","archive_cutover_fences","archive_maintenance"):
            r=bounded_child(["python3","-B","-m","unittest","discover","-s","tests","-p",f"test_{name}.py"],
                            source,env,180,state/(name+".private-stderr"))
            s=re.search(rb"Ran ([1-9][0-9]*) tests? in ",r.stderr)
            require(r.returncode==0 and s is not None,"fileproxy-checked-archive-regressions-failed")
            passed+=int(s.group(1))
        print(json.dumps(dict(status="fileproxy-shadow-regressions-passed",tests=passed),sort_keys=True),flush=True)
        rows=[]
        for year in sorted(PINS):
            name=f"chisel_{year}";dest=prepared/name;db=prepared/(name+"_transactions.sqlite3")
            if os.path.lexists(db):
                print(json.dumps(dict(year=year,status="shadow-db-held",reason="existing-shadow-catalog"),sort_keys=True),flush=True)
                continue
            try:
                r=bounded_child(["python3","-B","fp.py","--config",str(cfg),"archive-build",name],source,env,480,
                                state/(name+".private-stderr"))
                if r.returncode:
                    # Raw stderr may name local paths and is not copied to GitHub.
                    raise ValueError("fileproxy-shadow-build-failed")
                b=parse(r.stdout)
                require(len(b.get("archives",[]))==1 and b["archives"][0].get("year")==str(year),
                        "shadow-build-receipt-year-drift")
                row=check_db(db,dest,year)
                row["status"]="verified-shadow-catalog"
                rows.append(row);print(json.dumps(row,sort_keys=True),flush=True)
            except (OSError,ValueError,TypeError,KeyError,sqlite3.Error,subprocess.SubprocessError) as e:
                code=str(e) if type(e) is ValueError and re.fullmatch("[a-z0-9-]{2,80}",str(e)) else type(e).__name__
                print(json.dumps(dict(year=year,status="shadow-db-held",reason=code),sort_keys=True),flush=True)
        guard()
        for row in rows:
            require(digest(prepared/f"chisel_{row['year']}_transactions.sqlite3")==row["dbSha256"],
                    "shadow-catalog-raced")
        result=dict(status="fileproxy-inactive-catalog-cohort-checked",verifiedCatalogs=len(rows),preservedFileProxy=verified,
                targetRevision=TARGET_FP,activeRootsChanged=False,startedDaemon=False)
        (state/"shadow-identity.json").write_text(json.dumps(dict(pool=str(pool),catalogs=rows,summary=result),sort_keys=True)+"\n")
        print(json.dumps(result,sort_keys=True),flush=True)
        return 0 if len(rows)==9 else 2

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for a in ("state","dispatch-state","core"):p.add_argument("--"+a,type=Path,required=True)
    try:raise SystemExit(run(p.parse_args()))
    except (ValueError,OSError,TypeError,KeyError,AttributeError,subprocess.SubprocessError,sqlite3.Error) as e:
        reason=str(e) if type(e) is ValueError and re.fullmatch("[a-z0-9-]{2,80}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="shadow-index-cohort-held",reason=reason,startedDaemon=False),sort_keys=True),flush=True)
        raise SystemExit(2)
