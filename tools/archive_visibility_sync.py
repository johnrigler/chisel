#!/usr/bin/env python3
"""Safely align the single live 2026 checkout with public archive custody.

Keep the old local history by renaming its branch, never reset or force push.
Only switch after all prior native files match public and objects are present.
Use existing FileProxy maintenance and scanner locks; rebuild existing catalog.
"""
import base64
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import sqlite3
import subprocess
import sys
from urllib.request import urlopen

from archive_visibility_reconcile import URL, git, tree, SHA
from archive_visibility_preserve import LOCAL, BACKUP
from archive_visibility_promote import TXID, WIRE_SHA
from archive_v2_guard_2019 import locks

TARGET_BRANCH="archive-visibility-public-20261223"
SAVED_MAIN="archive-visibility-pre-sync-main-20261223"


def current_tip(repo):
    oid,ref=git(repo,"ls-remote","--exit-code",URL,"refs/heads/main",timeout=35).stdout.decode().split()
    if not SHA.fullmatch(oid) or ref!="refs/heads/main":raise ValueError("invalid-public-main")
    return oid


def assert_clean(repo, expected):
    if git(repo,"branch","--show-current").stdout.strip()!=b"main" or git(repo,"rev-parse","HEAD").stdout.decode().strip()!=expected:
        raise ValueError("local-main-drift")
    if git(repo,"status","--porcelain=v1","--untracked-files=normal").stdout:
        raise ValueError("local-worktree-dirty")


def hydrate(repo, revision):
    # Do not silently fetch raw payloads from a blockchain provider: these
    # are already published Git objects, and only missing blobs are fetched.
    raw=git(repo,"ls-tree","-rz",revision,timeout=60).stdout
    oids=set()
    for row in raw.split(b"\0"):
        if row:
            metadata,_=row.split(b"\t",1)
            mode,kind,oid=metadata.decode().split()
            if kind=="blob":oids.add(oid)
    def missing():
        env={**os.environ,"GIT_NO_LAZY_FETCH":"1","GIT_OPTIONAL_LOCKS":"0","GIT_TERMINAL_PROMPT":"0"}
        info=subprocess.check_output(["git","-C",str(repo),"cat-file","--batch-check"],
            input=("\n".join(sorted(oids))+"\n").encode(),env=env,stderr=subprocess.DEVNULL,timeout=120)
        return [x.split()[0] for x in info.decode().splitlines() if x.endswith(" missing")]
    need=missing()
    if len(need)>10000:raise ValueError("missing-object-batch-too-large")
    for i in range(0,len(need),200):
        git(repo,"fetch","--no-tags","--no-write-fetch-head",URL,*need[i:i+200],timeout=180)
    if missing():raise ValueError("public-objects-not-hydrated")
    return len(need)


def switch_main(repo,target):
    assert_clean(repo,LOCAL)
    if git(repo,"rev-parse","--verify",BACKUP).stdout.decode().strip()!=LOCAL:raise ValueError("old-local-history-unprotected")
    for name in (TARGET_BRANCH,SAVED_MAIN):
        if git(repo,"show-ref","--verify",f"refs/heads/{name}",check=False).returncode==0:
            raise ValueError("local-branch-name-already-used")
    # A reversible branch switch with old main kept intact. No forced reset.
    git(repo,"branch",TARGET_BRANCH,target)
    try:
        git(repo,"-c","core.hooksPath=/dev/null","switch","--no-overwrite-ignore",TARGET_BRANCH,timeout=300)
    except BaseException:
        # Old main and backup refs still exist. Do not force checkout on failure.
        raise
    try:
        git(repo,"branch","-m","main",SAVED_MAIN)
        try:git(repo,"branch","-m",TARGET_BRANCH,"main")
        except BaseException:
            git(repo,"branch","-m",SAVED_MAIN,"main")
            raise
    except BaseException:
        # At worst the new checkout is detached from main, but no original
        # branch or data were removed. Stop rather than discard anything.
        raise
    assert_clean(repo,target)
    if git(repo,"rev-parse",SAVED_MAIN).stdout.decode().strip()!=LOCAL:
        raise ValueError("saved-main-drift")


def run(core):
    fp=(Path.home()/"mnt/fileProxy").resolve(strict=True);sys.path.insert(0,str(fp))
    from fileproxy.core import load_config,roots_from
    from fileproxy.archive_audit import archive_year,transaction_catalog_path
    from fileproxy.archive_paths import detect_layout
    from fileproxy.archive_maintenance import _private_fd,_owner,LOCK
    from fileproxy.providers import private_directory
    from archive_v2_fileproxy_runtime_preflight import writer_inventory,listener_pid,local_command
    cfg=load_config()
    choices=[(n,v) for n,v in roots_from(cfg).items() if archive_year(n,v)=="2026"]
    if len(choices)!=1:raise ValueError("ambiguous-root")
    name,base=choices[0];repo=detect_layout(base).repo
    # Trust only the exact successful dispatcher receipt, not arbitrary input.
    receipt=(core/"debug/archive-visibility-promote-v1.ts").read_text()
    if "CHISEL ARCHIVE VISIBILITY PROMOTE EXIT CODE=0" not in receipt:raise ValueError("native-promotion-not-verified")
    info=json.loads(receipt.splitlines()[0])
    promoted=info.get("publicRevision","")
    if (info.get("stage")!="verified-archive-record-published" or info.get("txid")!=TXID or
        info.get("wireSha256")!=WIRE_SHA or info.get("inventoryMerkleVerified") is not True or not SHA.fullmatch(promoted)):
        raise ValueError("wrong-promotion-proof")
    origin=git(repo,"remote","get-url","origin").stdout.decode().strip()
    if origin not in (URL,URL.removesuffix(".git"),"git@github.com:johnrigler/chisel_2026.git","git@github.com:johnrigler/chisel_2026"):
        raise ValueError("archive-origin-drift")
    assert_clean(repo,LOCAL)
    if shutil.disk_usage(repo).free<2*1024**3:raise ValueError("insufficient-disk-headroom")
    target=current_tip(repo)
    git(repo,"fetch","--no-tags","--no-write-fetch-head",URL,target,timeout=240)
    if git(repo,"merge-base","--is-ancestor",promoted,target,check=False).returncode:
        raise ValueError("public-promotion-not-reachable")
    a,_=tree(repo,LOCAL);b,bi=tree(repo,target)
    if set(a)-set(b) or any(a[p]!=b[p] for p in a):
        raise ValueError("local-custody-not-fully-in-public")
    missing=hydrate(repo,target)
    if shutil.disk_usage(repo).free<2*1024**3:
        raise ValueError("disk-headroom-after-fetch")
    # Fetch the ordinary tracking ref before touching the active checkout.
    git(repo,"fetch","--no-tags","origin","refs/heads/main:refs/remotes/origin/main",timeout=120)
    if git(repo,"rev-parse","refs/remotes/origin/main").stdout.decode().strip()!=target:
        raise ValueError("tracking-ref-advanced")
    print(json.dumps({"stage":"safe-sync-preflight","publicRevision":target,"localRawPathsAlreadyPublic":len(a),
                      "publicIdentities":len(bi),"hydratedMissingBlobs":missing,"oldHistoryPreserved":True}),flush=True)
    control=private_directory()
    with locks(control):
        fd=_private_fd(control/LOCK,os.O_RDWR)
        try:
            fcntl.flock(fd,fcntl.LOCK_EX|fcntl.LOCK_NB)
            pid=listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))
            if _owner(control) is not None or any(writer_inventory(fp/"fp.py",pid).values()):
                raise ValueError("archive-writer-active-or-held")
            if current_tip(repo)!=target:raise ValueError("public-main-advanced")
            switch_main(repo,target)
            # Normal tracking ref was verified before touching the checkout.
            git(repo,"branch","--set-upstream-to=origin/main","main")
            print(json.dumps({"stage":"local-main-aligned","publicRevision":target,"oldLocalBranchRetained":True}),flush=True)
            job=subprocess.run(["/usr/bin/python3","-B",str(fp/"fp.py"),"archive-build",name],
                               cwd=Path.home(),capture_output=True,check=False,timeout=620)
            if job.returncode!=0:raise ValueError("local-sqlite-rebuild-failed")
            db=transaction_catalog_path(base)
            if db.is_symlink() or not db.is_file():raise ValueError("catalog-unavailable")
            with sqlite3.connect(db.resolve().as_uri()+"?mode=ro",uri=True) as c:
                count=c.execute("SELECT count(*) FROM transactions").fetchone()[0]
                row=c.execute("SELECT raw_path FROM transactions WHERE currency='mvc' AND chain_id=0 AND txid=?",(bytes.fromhex(TXID),)).fetchone()
            if not row or not str(row[0]).endswith(TXID+".tx"):raise ValueError("new-native-record-not-indexed")
            with urlopen("http://127.0.0.1:47799/tx?coin=mvc&txid="+TXID+"&native=1",timeout=15) as res:
                body=json.loads(res.read(2*1024*1024))
            raw=base64.b64decode(body.get("wireBase64",""),validate=True)
            if hashlib.sha256(raw).hexdigest()!=WIRE_SHA:raise ValueError("live-fileproxy-wire-mismatch")
            print(json.dumps({"stage":"local-catalog-and-native-lookup-verified","publicRevision":target,
                              "localCatalogRecords":count,"providerRequests":0,"oldLocalBranchRetained":True,
                              "nativeMvcLookup":True,"wireSha256":WIRE_SHA}),flush=True)
        finally:
            os.close(fd)


if __name__=="__main__":
    try:run(Path(sys.argv[1]).resolve(strict=True))
    except (OSError,ValueError,subprocess.SubprocessError,KeyError,TypeError,sqlite3.Error) as e:
        reason=str(e) if type(e)==ValueError and re.fullmatch(r"[a-z-]{3,80}",str(e)) else type(e).__name__
        print(json.dumps({"stage":"local-sync-blocked","reason":reason}),flush=True);sys.exit(1)
