#!/usr/bin/env python3
"""Refresh canonical local annual copy; reconcile verified capture-only divergence.

Existing FileProxy/scan locks protect the single active checkout. No chain scans,
reset, service restart, new archive tree, or unverified raw reconciliation.
"""
from collections import Counter
import base64
import fcntl
import json
import os
import re
from pathlib import Path
import shutil
import sqlite3
import subprocess
import sys

from archive_visibility_reconcile import URL, git, tree, compare
from archive_visibility_sync import hydrate,current_tip
from archive_v2_pages import coordinates
from archive_visibility_capture_reconcile import plan, publish, switch_preserving_history, CaptureReconcileBlocked
from archive_visibility_native_reconcile import plan_native, changed_paths
from archive_v2_guard_2019 import locks


class DirtyWorktree(ValueError):
    def __init__(self,counts,alias):
        super().__init__("local-worktree-dirty")
        self.counts=counts
        self.alias=alias


def assert_clean(repo,expected):
    if git(repo,"branch","--show-current").stdout.strip()!=b"main" or git(repo,"rev-parse","HEAD").stdout.decode().strip()!=expected:
        raise ValueError("local-main-drift")
    rows=git(repo,"status","--porcelain=v1","-z","--no-renames","--untracked-files=all",timeout=45).stdout.split(b"\0")
    alias=repo/"transactions.sqlite3"
    expected_db=repo.parent/(repo.name+"_transactions.sqlite3")
    verified_alias=alias.is_symlink() and alias.resolve()==expected_db and expected_db.is_file() and not expected_db.is_symlink()
    counts=Counter()
    for row in rows:
        if not row:continue
        if row==b"?? transactions.sqlite3" and verified_alias:continue
        code=row[:2].decode("ascii","replace")
        path=row[3:].decode("utf-8","replace")
        top=path.split("/",1)[0]
        category=top if top in ("bsv","mvc","xec","bitcoin","evm","litecoin","ravencoin","data","core",".github") else "other"
        counts[code+" "+category]+=1
    if counts:raise DirtyWorktree(dict(counts),verified_alias)

def divergence_report(repo,local,public):
    report=compare(repo,local,public)
    bases=git(repo,"merge-base","--all",local,public,check=False)
    base=bases.stdout.decode().split() if bases.returncode==0 else []
    if len(base)==1:
        # Counts only: do not publish potentially private local paths or data.
        changed=git(repo,"diff","--name-only","--no-renames","-z",base[0],local,timeout=60).stdout.split(b"\0")
        public_changed=set(git(repo,"diff","--name-only","--no-renames","-z",base[0],public,timeout=60).stdout.split(b"\0"))
        classes=Counter()
        for path in changed:
            if not path:continue
            top=path.split(b"/",1)[0]
            category=top.decode() if top in (b"bsv",b"mvc",b"xec",b"bitcoin",b"evm",b"litecoin",b"ravencoin") else "other"
            if path.startswith(b"data/index/"):category="derived-index"
            elif path==b"data/manifest.json":category="derived-manifest"
            elif path.startswith(b"data/coverage/"):category="coverage"
            elif path.startswith(b"data/blocks/"):category="block-inventory"
            classes[category+ (" both" if path in public_changed else " local-only")]+=1
        report["commonAncestor"]=base[0]
        report["localChangedPathCounts"]=dict(classes)
        # Expose only canonical block metadata coordinates, never file names
        # from arbitrary local content. Compare exact blob objects and bounded
        # schema/field names; do not disclose transaction IDs or contents.
        details=[]
        for path in changed:
            if not path:continue
            rel=path.decode("utf-8","strict")
            c=coordinates(rel)
            if not c or c[2] or c[3] not in ("block.json","archive.json"):continue
            a=git(repo,"rev-parse","--verify",local+":"+rel,check=False)
            b=git(repo,"rev-parse","--verify",public+":"+rel,check=False)
            local_oid=a.stdout.decode().strip() if a.returncode==0 else None
            public_oid=b.stdout.decode().strip() if b.returncode==0 else None
            if not local_oid:continue
            size=int(git(repo,"cat-file","-s",local_oid).stdout)
            info={"network":c[0],"height":c[1],"format":c[3],"localBlob":local_oid,"publicBlob":public_oid,"bytes":size}
            if size<=2*1024*1024:
                try:
                    doc=json.loads(git(repo,"cat-file","blob",local_oid).stdout)
                    if isinstance(doc,dict):
                        info["blockInventorySchema"]=doc.get("schema")=="chisel-block-inventory-v1"
                        info["consensusOrdering"]=doc.get("ordering")=="consensus"
                        ids=doc.get("txids")
                        info["transactionCount"]=len(ids) if isinstance(ids,list) else None
                        info["heightMatches"]=doc.get("height")==c[1]
                except (ValueError,TypeError):info["validJson"]=False
            details.append(info)
            if len(details)>=20:break
        report["canonicalBlockMetadataChanges"]=details
    report.update(stage="local-refresh-blocked",reason="non-fast-forward-reconciliation-required")
    return report


def run():
    fp=(Path.home()/"mnt/fileProxy").resolve(strict=True);sys.path.insert(0,str(fp))
    from fileproxy.core import load_config,roots_from
    from fileproxy.archive_audit import archive_year,transaction_catalog_path
    from fileproxy.archive_paths import detect_layout
    from fileproxy.archive_maintenance import _private_fd,_owner,LOCK
    from fileproxy.providers import private_directory
    from fileproxy.content_guard import require_available, ContentUnavailable
    from fileproxy.transaction_catalog import read_native_capture
    from fileproxy.js_bridge import runner_path
    from archive_v2_fileproxy_runtime_preflight import writer_inventory,listener_pid,local_command
    cfg=load_config()
    roots=[(name,base) for name,base in roots_from(cfg).items() if archive_year(name,base)=="2026"]
    if len(roots)!=1:raise ValueError("ambiguous-root")
    name,base=roots[0];repo=detect_layout(base).repo
    for opt in ((),("--push",)):
        origin=git(repo,"remote","get-url",*opt,"origin").stdout.decode().strip()
        if origin not in (URL,URL.removesuffix(".git"),"git@github.com:johnrigler/chisel_2026.git","git@github.com:johnrigler/chisel_2026"):
            raise ValueError("archive-origin-drift")
    local=git(repo,"rev-parse","HEAD").stdout.decode().strip()
    assert_clean(repo,local)
    public=current_tip(repo)
    a,ai=tree(repo,local)
    missing=0;capture_changes=[];capture_additions={};native_reconciled=0;new_catalog_rows=0
    if public!=local:
        if shutil.disk_usage(repo).free<2*1024**3:raise ValueError("disk-headroom")
        git(repo,"fetch","--no-tags","--no-write-fetch-head",URL,public,timeout=220)
        ancestry=git(repo,"merge-base","--is-ancestor",local,public,check=False).returncode
        if ancestry not in (0,1):raise ValueError("ancestry-unavailable")
        b,bi=tree(repo,public)
        if ancestry==1:
            # Only reconcile exact FileProxy partial capture inventories whose
            # referenced native files are already public and whose consensus
            # inventory and sidecars independently agree. All other changes
            # remain blocked and retain their original history unchanged.
            try:
                # A normal browser-triggered FileProxy target capture may have
                # committed a new native pair exactly as a concurrent archive
                # publisher advanced. Recover only its validated scoped diff.
                _,changed=changed_paths(repo,local,public)
                if any(p.endswith(".tx") for p in changed):
                    def verify_native(raw,expected):
                        side=raw.removesuffix(".tx")+".meta.json"
                        for rel in (raw,side):
                            p=repo/rel
                            if p.resolve()!=p or p.is_symlink() or git(repo,"hash-object","--",rel).stdout.decode().strip()!=a[rel]:
                                raise CaptureReconcileBlocked("local-native-worktree-drift")
                        _,doc,wire=read_native_capture(repo/raw,raw,"2026",include_bytes=True,path_base="root")
                        if doc!=expected:raise CaptureReconcileBlocked("native-sidecar-drift")
                        # The shared MVC interpreter recomputes the native
                        # metatxid from the serialized bytes before returning.
                        result=subprocess.run(["node",str(runner_path(cfg,Path(__file__).resolve().parents[1])),"mvc","--native"],
                            input=json.dumps({"metadata":doc,"wireBase64":base64.b64encode(wire).decode("ascii")}).encode(),
                            capture_output=True,check=True,timeout=25)
                        return json.loads(result.stdout)
                    capture_changes,capture_additions,native_reconciled,new_catalog_rows=plan_native(repo,local,public,a,b,require_available,verify_native)
                else:capture_changes,capture_additions=plan(repo,local,public,a,b,require_available)
            except (CaptureReconcileBlocked,ContentUnavailable,OSError,subprocess.SubprocessError,KeyError,TypeError,ValueError) as e:
                report=divergence_report(repo,local,public)
                report["captureReconcileBlocked"]=str(e) if isinstance(e,CaptureReconcileBlocked) else type(e).__name__
                print(json.dumps(report,sort_keys=True),flush=True)
                return 1
        if any(a[p]!=b[p] for p in a.keys()&b.keys()) or any(capture_additions.get(p)!=a[p] for p in a.keys()-b.keys()):
            raise ValueError("prior-custody-changed")
        missing=hydrate(repo,public)
        if shutil.disk_usage(repo).free<2*1024**3:raise ValueError("disk-headroom-after-fetch")
    else:b,bi=a,ai
    target=transaction_catalog_path(base)
    def catalog_count():
        if target.is_symlink() or not target.is_file():return None
        try:
            with sqlite3.connect(target.resolve().as_uri()+"?mode=ro",uri=True) as db:
                return db.execute("SELECT count(*) FROM transactions").fetchone()[0]
        except sqlite3.Error:return None
    current=catalog_count()
    if public==local and current==len(bi):
        print(json.dumps({"stage":"local-archive-current","revision":public,"catalogRecords":current,"providerRequests":0}),flush=True)
        return
    control=private_directory()
    with locks(control):
        fd=_private_fd(control/LOCK,os.O_RDWR)
        try:
            fcntl.flock(fd,fcntl.LOCK_EX|fcntl.LOCK_NB)
            pid=listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))
            if _owner(control) is not None or any(writer_inventory(fp/"fp.py",pid).values()):raise ValueError("archive-writer-active-or-held")
            assert_clean(repo,local)
            if current_tip(repo)!=public:raise ValueError("public-main-advanced")
            if capture_changes:
                # Same worktree, original main stays intact under a private
                # backup ref. Publish only validated inventory files atop the
                # current public parent, never private local history.
                public=publish(repo,public,capture_additions)
                git(repo,"fetch","--no-tags","origin","refs/heads/main:refs/remotes/origin/main",timeout=120)
                if git(repo,"rev-parse","refs/remotes/origin/main").stdout.decode().strip()!=public or current_tip(repo)!=public:
                    raise ValueError("public-main-advanced")
                if any(git(repo,"rev-parse",local+":"+p).stdout!=git(repo,"rev-parse",public+":"+p).stdout for p in capture_changes):
                    raise ValueError("capture-inventory-not-public")
                b,bi=tree(repo,public)
                if set(a)-set(b) or any(a[p]!=b[p] for p in a):raise ValueError("native-reconciliation-custody-mismatch")
                switch_preserving_history(repo,local,public,assert_clean)
                git(repo,"branch","--set-upstream-to=origin/main","main")
            elif local!=public:
                git(repo,"-c","core.hooksPath=/dev/null","merge","--ff-only","--no-overwrite-ignore",public,timeout=300)
                assert_clean(repo,public)
            if a!=b or current!=len(bi):
                job=subprocess.run(["/usr/bin/python3","-B",str(fp/"fp.py"),"archive-build",name],cwd=Path.home(),
                                   capture_output=True,check=False,timeout=620)
                if job.returncode!=0:raise ValueError("catalog-rebuild-failed")
            count=catalog_count()
            if count!=len(bi):raise ValueError("catalog-count-mismatch")
            print(json.dumps({"stage":"local-archive-fast-forwarded","revision":public,"priorRevision":local,
                "rawIdentitiesAdded":len(bi-ai),"hydratedMissingBlobs":missing,"catalogRecords":count,
                "captureInventoriesReconciled":sum(p.endswith("/archive.json") for p in capture_changes),
                "captureInventoriesPublished":sum(p.endswith("/archive.json") for p in capture_additions),
                "nativeCapturesReconciled":native_reconciled,"nativeCapturesPublished":sum(p.endswith(".tx") for p in capture_additions),
                "newCatalogRows":new_catalog_rows,"oldLocalHistoryRetained":bool(capture_changes),"providerRequests":0},sort_keys=True),flush=True)
        finally:os.close(fd)


if __name__=="__main__":
    try:sys.exit(run() or 0)
    except DirtyWorktree as e:
        print(json.dumps({"stage":"local-refresh-blocked","reason":"local-worktree-dirty",
                          "dirtySummary":e.counts,"verifiedCatalogAlias":e.alias}),flush=True);sys.exit(1)
    except (OSError,ValueError,subprocess.SubprocessError,KeyError,TypeError) as e:
        reason=str(e) if type(e)==ValueError and re.fullmatch(r"[a-z-]{3,80}",str(e)) else type(e).__name__
        print(json.dumps({"stage":"local-refresh-blocked","reason":reason}),flush=True);sys.exit(1)
