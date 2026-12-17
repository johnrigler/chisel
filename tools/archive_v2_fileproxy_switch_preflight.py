#!/usr/bin/env python3
"""Re-pin inactive local archive copies and prove reversible FileProxy switch inputs."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import sqlite3
import stat
import subprocess
import sys
import tarfile
import time

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT,commands,gh,inherited_worker,parse,private_state,public_tip,require
from archive_v2_guard_2019 import locks,offline
from archive_v2_full_history_transport_2026 import reconcile,workflow_status,original_writer_shape
from archive_v2_public_closure_2026 import WRITERS,local_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_fileproxy_local_cohort import PINS,TARGET_FP,MARKER
from archive_v2_fileproxy_private_prepare import FP_LOCAL
from archive_v2_fileproxy_native_pair_proof import track
from archive_v2_fileproxy_shadow_index import check_db
from archive_v2_preserve import checked_path,digest,snapshot

REPAIR="15cf9e3d805b0cf4668a4b687617366ca3c870e0"
REPAIRED={2019:"33fc92d6abf7a68ec54db6a07cee1ac1dec186b9",2026:"879901ba0637c8a61d4e23bf6ba5934b07cc4007"}
CHANGES=json.loads("{\"2019\":{\"bsv/566/566492/b742886801560f57b4dc824ce3a1719613d8b2d38530909fe988c1ca04cc82af.meta.json\":\"ed01b8b8b6c4e6993db20ea9e88667d5be1df9e6\"},\"2026\":{\"bsv/976/976367/002a8f76e179adf95e4b179831fb87bbb65a31bb2e6cadad6d4a88bf0668eaa1.meta.json\":\"6140b63d1a7ddb9c3bcea838ccbf899bcb6ddcc7\",\"bsv/976/976662/82630acc3c5d284ba07520a6dad3d749be32c67acee2ea308c438614c509837c.meta.json\":\"a4b50fb2a27424b7efb9e97d833f9890f48d380c\",\"mvc/202/202077/31d2c2200e80245eabd83df9a77896369b6d0893ff1c6d5fb39b728d06a48a6b.meta.json\":\"4d8d0d1dbccb1cd1ab1daf69c77ba04752ccfbff\"}}")
PAGES={2019:50083491856,2026:50083498202}
ADDITIONAL_HELD={2019:(449390796,449390856),2022:(449390842,449390876)}
UPDATED={**PINS,**REPAIRED}

def read_sha(handle):
    h=hashlib.sha256()
    for piece in iter(lambda:handle.read(1024*1024),b""):h.update(piece)
    return h.hexdigest()

def regular(p):
    s=p.lstat()
    return stat.S_ISREG(s.st_mode) and s.st_uid==os.getuid() and s.st_nlink==1 and p.resolve(strict=True)==p

def compare_seal(root, seal, expected):
    require(not seal.is_symlink() and seal.is_dir(),"seal-directory-not-canonical")
    manifest=seal/"manifest.json"
    require(regular(manifest) and digest(manifest)==expected,"seal-manifest-drift")
    m=parse(manifest.read_bytes()); old=snapshot(root)
    require(old[0]==m["localRevision"] and len(old[-1])==m["fileCount"],"legacy-checkout-shape-drift")
    for name,sha in m["artifactDigests"].items():
        p=seal/name
        require(re.fullmatch("[a-z.-]{1,40}",name) is not None and regular(p) and digest(p)==sha,"seal-artifact-drift")
    for ix,key in enumerate(("index-entries.z","staged.patch","unstaged.patch"),1):
        require((seal/key).read_bytes()==old[ix],"legacy-working-tree-drift")
    with tarfile.open(seal/"untracked.tar","r") as t:
        items=t.getmembers()
        require(sorted(i.name for i in items)==old[-1],"local-unpublished-inventory-drift")
        for i in items:
            source,before=checked_path(root,i.name)
            require(stat.S_IMODE(source.lstat().st_mode)==i.mode,"untracked-permissions-drift")
            if i.issym():require(source.is_symlink() and os.readlink(source)==i.linkname,"untracked-link-drift")
            else:
                require(i.isfile() and source.is_file() and not source.is_symlink() and before[2]==i.size,
                        "untracked-file-shape-drift")
                with t.extractfile(i) as archived,source.open("rb") as current:
                    require(read_sha(archived)==read_sha(current),"untracked-bytes-drift")
            require(checked_path(root,i.name)[1]==before,"untracked-file-changed-during-compare")
    require(snapshot(root)==old,"legacy-source-drift-during-compare")
    return old[0]

def changed_tree(g, year):
    out=g("diff-tree","--no-commit-id","--name-status","-z","-r",PINS[year],REPAIRED[year]).split(b"\0")
    parts=out[:-1] if out[-1]==b"" else out
    observed={os.fsdecode(parts[i+1]):parts[i] for i in range(0,len(parts)-1,2)}
    require(len(parts)==2*len(observed) and set(observed)==set(CHANGES[str(year)]) and
            all(v==b"A" for v in observed.values()),"repair-ref-not-sidecar-only")
    for path,sha in CHANGES[str(year)].items():
        require(track(g,REPAIRED[year],path)==(path,"100644",sha),"repair-sidecar-blob-drift")
    require(g("rev-list","--parents","-1",REPAIRED[year]).decode().split()==[REPAIRED[year],PINS[year]],
            "repair-public-parent-drift")

def upgrade_inactive(root,year):
    g=commands(root)
    head=g("rev-parse","HEAD").decode().strip()
    require(head in {PINS[year],REPAIRED[year]} and g("branch","--show-current").decode().strip()=="main" and
            not g("status","--porcelain","--untracked-files=all",timeout=160),"inactive-repaired-root-drift")
    require(g("remote","get-url","origin").decode().strip()==f"https://github.com/johnrigler/chisel_{year}.git",
            "inactive-fetch-origin-drift")
    if head==PINS[year]:
        g("fetch","--quiet","--no-tags","origin","refs/heads/main",timeout=120)
        require(g("rev-parse","FETCH_HEAD").decode().strip()==REPAIRED[year],"inactive-fetched-public-ref-drift")
        changed_tree(g,year)
        g("-c","core.hooksPath=/dev/null","merge","--quiet","--ff-only",REPAIRED[year],timeout=160)
    changed_tree(g,year)
    require(g("rev-parse","HEAD").decode().strip()==REPAIRED[year] and
            not g("status","--porcelain","--untracked-files=all",timeout=160),"inactive-fast-forward-not-clean")

def mount_id(p):
    s=p.lstat()
    return dict(dev=s.st_dev,inode=s.st_ino,uid=s.st_uid)

def pages():
    for y,job in PAGES.items():
        r=parse(gh(f"repos/johnrigler/chisel_{y}/actions/runs/{job}"))
        require(r.get("head_sha")==REPAIRED[y] and r.get("path")==".github/workflows/pages.yml",
                "repaired-pages-run-pin-drift")
        if r.get("status")!="completed":return False
        require(r.get("conclusion")=="success","repaired-pages-deployment-failed")
    return True

def run(a):
    state=private_state(a.state);root=private_state(a.dispatch_state);core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"nonempty-repin-state")
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-fileproxy-native-repair-v1.ts").decode().strip()
            ==REPAIR,"private-native-repair-receipt-drift")
    prepjob=private_state(root/"archive-v2-fileproxy-private-local-prep-v1")
    shadow=private_state(root/"archive-v2-fileproxy-shadow-index-v1")
    repair=private_state(root/"archive-v2-fileproxy-native-repair-v1")
    pre=parse((prepjob/"preparation-identity.json").read_bytes())
    s=parse((shadow/"shadow-identity.json").read_bytes())
    r=parse((repair/"repair-proof.json").read_bytes())
    pool=private_state(Path(pre["pool"]));prepared=private_state(pool/"prepared");repaired=private_state(Path(r["scratch"]))
    require(pool.parent==ROOT and pool.name.startswith(".archive-v2-prepared-local-") and
            s["pool"]==str(pool) and repaired.parent==pool and repaired.name.startswith("sidecar-rehearsal-") and
            r["summary"]["catalogsBuilt"]==2 and r["summary"]["previousCatalogsPreserved"]==7,"offline-catalog-proof-drift")
    archive_seals={x["year"]:x for x in pre["cohort"]}
    catalog={x["year"]:(prepared,x) for x in s["catalogs"]}
    catalog.update({x["year"]:(repaired,x) for x in r["catalogs"]})
    require(set(catalog)==set(archive_seals)==set(PINS),"catalog-cohort-mismatch")
    require(set(x["path"] for x in r["sidecars"])=={p for d in CHANGES.values() for p in d},"sidecar-publish-cohort-mismatch")
    owned=private_state(Path.home().resolve()/".config/fileproxy")
    fileproxy=ROOT/"fileProxy";worker=inherited_worker(root)
    for _ in range(18):
        if pages():break
        time.sleep(15)
    else:raise ValueError("repaired-pages-not-yet-complete")
    with locks(owned):
        base,_,bad=queue_snapshot(owned)
        require(len(base)==3 and not bad,"queue-not-stable")
        def fence():
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(fileproxy/"fp.py",0).values()),
                    "runtime-fence-lost")
            queue_guard(owned,base)
            require(all(public_tip(ROOT/f"chisel_{y}",y)==pin for y,pin in UPDATED.items()),"annual-public-ref-drift")
            workflow_status({n:"disabled_manually" for n in WRITERS},idle=False)
            for y,ids in ADDITIONAL_HELD.items():
                for i in ids:
                    require(parse(gh(f"repos/johnrigler/chisel_{y}/actions/workflows/{i}")).get("state")=="disabled_manually",
                            "prior-annual-writer-is-not-held")
            reconcile(root,core);original_writer_shape(local_inventory(),held=True)
        fence()
        evidence=[]
        for y,pin in sorted(UPDATED.items()):
            name=f"chisel_{y}";current=ROOT/name;dest=prepared/name
            require(current.resolve(strict=True)==current and dest.resolve(strict=True)==dest and
                    current.stat().st_dev==dest.stat().st_dev==pool.stat().st_dev,"archive-mount-drift")
            old=archive_seals[y]
            require(compare_seal(current,pool/"sealed"/name,old["newSealSha256"])==old["localRevision"],
                    "legacy-revision-drift")
            dir_,prior=catalog[y];newdb=dir_/(name+"_transactions.sqlite3"); olddb=ROOT/newdb.name
            require(regular(newdb) and newdb.stat().st_dev==olddb.parent.stat().st_dev and digest(newdb)==prior["dbSha256"],
                    "new-sqlite-sha-or-mount-drift")
            had=old["sqliteBackup"].get("exists")
            require((had and regular(olddb) and digest(olddb)==old["sqliteBackup"]["sha256"]) or
                    (not had and not os.path.lexists(olddb)),"old-sqlite-preservation-drift")
            require(not any(os.path.lexists(olddb.with_name(olddb.name+x)) for x in ("-wal","-shm","-journal")),
                    "old-sqlite-sidecars-present")
            if y in REPAIRED:upgrade_inactive(dest,y)
            g=commands(dest)
            require(g("rev-parse","HEAD").decode().strip()==pin and
                    not g("status","--porcelain","--untracked-files=all",timeout=160) and
                    parse((dest/"archive-layout.json").read_bytes())==MARKER,"prepared-root-pin-or-layout-drift")
            check=check_db(newdb,dest,y)
            require(check["dbSha256"]==prior["dbSha256"] and check["copies"]==prior["copies"] and
                    check["records"]==prior["records"],"prepared-catalog-proof-drift")
            rem=commands(current)("remote","get-url","--push","origin").decode().strip()
            sh=f"git@github.com:johnrigler/{name}"; hh=f"https://github.com/johnrigler/{name}"
            forms={v+s:tag for tag,values in (("ssh",(sh,f"ssh://git@github.com/johnrigler/{name}")),("https",(hh,)))
                   for v in values for s in ("",".git")}
            require(rem in forms,"legacy-push-transport-outside-known-archive")
            evidence.append(dict(year=y,pin=pin,oldRoot=mount_id(current),newRoot=mount_id(dest),
                  oldDb=mount_id(olddb) if had else None,newDb=mount_id(newdb),dbSha256=prior["dbSha256"],
                  oldDbSha256=old["sqliteBackup"].get("sha256"),oldSeal=old["newSealSha256"],
                  newDbPath=str(newdb),originalPush=rem))
            print(json.dumps(dict(status="local-archive-and-index-ready-for-reversible-switch",year=y,publicRevision=pin,
                      indexedTransactions=prior["records"],pushTransport=forms[rem],existingDb=had),sort_keys=True),flush=True)
        fpseal=s["summary"]["preservedFileProxy"]["sealSha256"]
        require(compare_seal(fileproxy,shadow/"sealed"/"fileProxy",fpseal)==FP_LOCAL,"fileproxy-preserved-head-drift")
        pinned=prepared/"fileProxy";g=commands(pinned)
        require(g("rev-parse","HEAD").decode().strip()==TARGET_FP and
                not g("status","--porcelain","--untracked-files=all").strip(),"prepared-fileproxy-drift")
        fence()
        (state/"prepared-switch-proof.json").write_text(json.dumps(dict(pool=str(pool),archives=evidence,
                           oldFileProxy=mount_id(fileproxy),preparedFileProxy=mount_id(pinned),fileProxySeal=fpseal,
                           pages=PAGES),sort_keys=True)+"\n")
        print(json.dumps(dict(status="fileproxy-switch-inputs-verified",readyArchives=len(evidence),startedService=False,
            activeRootsChanged=False,pages=PAGES),sort_keys=True),flush=True)
    return 0

if __name__=="__main__":
    ap=argparse.ArgumentParser()
    for arg in ("state","dispatch-state","core"):ap.add_argument("--"+arg,type=Path,required=True)
    try:raise SystemExit(run(ap.parse_args()))
    except (OSError,ValueError,TypeError,KeyError,AttributeError,sqlite3.Error,subprocess.SubprocessError) as e:
        r=str(e) if type(e) is ValueError and re.fullmatch("[a-z0-9-]{2,85}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="fileproxy-switch-preflight-held",reason=r,startedService=False,activeRootsChanged=False)),
              flush=True)
        raise SystemExit(2)
