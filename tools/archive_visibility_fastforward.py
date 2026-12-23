#!/usr/bin/env python3
"""Refresh the canonical local annual copy using ordinary fast-forward only.

Existing FileProxy/scan locks protect the single active checkout. No chain scans,
reset, service restart, new archive tree, or unverified raw reconciliation.
"""
from collections import Counter
import fcntl
import json
import os
import re
from pathlib import Path
import shutil
import sqlite3
import subprocess
import sys

from archive_visibility_reconcile import URL, git, tree
from archive_visibility_sync import hydrate,current_tip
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

def run():
    fp=(Path.home()/"mnt/fileProxy").resolve(strict=True);sys.path.insert(0,str(fp))
    from fileproxy.core import load_config,roots_from
    from fileproxy.archive_audit import archive_year,transaction_catalog_path
    from fileproxy.archive_paths import detect_layout
    from fileproxy.archive_maintenance import _private_fd,_owner,LOCK
    from fileproxy.providers import private_directory
    from archive_v2_fileproxy_runtime_preflight import writer_inventory,listener_pid,local_command
    roots=[(name,base) for name,base in roots_from(load_config()).items() if archive_year(name,base)=="2026"]
    if len(roots)!=1:raise ValueError("ambiguous-root")
    name,base=roots[0];repo=detect_layout(base).repo
    origin=git(repo,"remote","get-url","origin").stdout.decode().strip()
    if origin not in (URL,URL.removesuffix(".git"),"git@github.com:johnrigler/chisel_2026.git","git@github.com:johnrigler/chisel_2026"):
        raise ValueError("archive-origin-drift")
    local=git(repo,"rev-parse","HEAD").stdout.decode().strip()
    assert_clean(repo,local)
    public=current_tip(repo)
    a,ai=tree(repo,local)
    missing=0
    if public!=local:
        if shutil.disk_usage(repo).free<2*1024**3:raise ValueError("disk-headroom")
        git(repo,"fetch","--no-tags","--no-write-fetch-head",URL,public,timeout=220)
        if git(repo,"merge-base","--is-ancestor",local,public,check=False).returncode:
            raise ValueError("non-fast-forward-reconciliation-required")
        b,bi=tree(repo,public)
        if set(a)-set(b) or any(a[p]!=b[p] for p in a):raise ValueError("prior-custody-changed")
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
            if local!=public:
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
                "providerRequests":0},sort_keys=True),flush=True)
        finally:os.close(fd)


if __name__=="__main__":
    try:run()
    except DirtyWorktree as e:
        print(json.dumps({"stage":"local-refresh-blocked","reason":"local-worktree-dirty",
                          "dirtySummary":e.counts,"verifiedCatalogAlias":e.alias}),flush=True);sys.exit(1)
    except (OSError,ValueError,subprocess.SubprocessError,KeyError,TypeError) as e:
        reason=str(e) if type(e)==ValueError and re.fullmatch(r"[a-z-]{3,80}",str(e)) else type(e).__name__
        print(json.dumps({"stage":"local-refresh-blocked","reason":reason}),flush=True);sys.exit(1)
