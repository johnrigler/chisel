#!/usr/bin/env python3
"""Preserve and independently verify the canonical 2026 ledger database privately."""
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
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT, commands, inherited_worker, private_state, public_tip, require, parse
from archive_v2_guard_2019 import locks, offline
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard
from archive_v2_preserve import snapshot as archive_snapshot,digest
from archive_v2_current_preflight_2026_v2 import PUBLIC,CURRENT

RECEIPT="a2653ec6411faf899651fae4f6d9666986efc4ea"
SEAL="e311729dacd49f0cae732fcc6b354e826e84517e4d1f333c28b91780e96f0bcf"
LOCAL="65ced11e901a4920699284afacada44c119e4eca"
TREE="d3b38e45b96036bbb090bb49fd3cc50cc79b6f4d"

def stable_key(s):
    return (s.st_dev,s.st_ino,s.st_mode,s.st_uid,s.st_nlink,s.st_size,s.st_mtime_ns,s.st_ctime_ns)

def safe_database(path):
    s=path.lstat()
    require(path.resolve(strict=True)==path and stat.S_ISREG(s.st_mode)
        and s.st_uid==os.getuid() and s.st_nlink==1 and 0<s.st_size<=1024*1024**2,"database-path-or-owner")
    require(not any(os.path.lexists(path.with_name(path.name+suffix))
        for suffix in ("-journal","-wal","-shm")),"database-sidecar-needs-fenced-backup")
    return s

def verify_copy(target):
    with sqlite3.connect(target.as_uri()+"?mode=ro&immutable=1",uri=True,timeout=3) as db:
        db.execute("PRAGMA query_only=ON")
        require(db.execute("PRAGMA quick_check").fetchall()==[("ok",)],"private-database-quick-check-failed")
        kinds=dict(db.execute("select name,type from sqlite_master where name in ('transactions','copies')"))
        require(set(kinds)=={"transactions","copies"} and all(k in {"table","view"} for k in kinds.values()),
                "database-schema-mismatch")
        # Validate the same exposed shape used by the real read-only height catalog.
        db.execute("SELECT currency,chain_id,txid,raw_path,block_height FROM copies LIMIT 1").fetchall()
        db.execute("SELECT currency,chain_id,block_height FROM transactions LIMIT 1").fetchall()
        return ({name:db.execute("select count(*) from "+name).fetchone()[0] for name in ("transactions","copies")},kinds)

def run(a):
    state=private_state(a.state);root=private_state(a.dispatch_state)
    core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"nonempty-backup-state")
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-2026-current-private-preflight-v2.ts").strip().decode()==RECEIPT,
        "previous-preflight-receipt-mismatch")
    worker=inherited_worker(root)
    staged=private_state(root/"archive-v2-2026-current-private-preflight-v2")
    identity=parse((staged/"stage-identity.json").read_bytes())
    require(identity.get("tree")==TREE and identity.get("publicRevision")==PUBLIC
            and identity.get("localPreservationSha256")==SEAL and identity.get("published") is False,
            "previous-stage-identity-mismatch")
    src=(ROOT/"chisel_2026").resolve(strict=True)
    database=src.parent/"chisel_2026_transactions.sqlite3"
    alias=src/"transactions.sqlite3"
    require(alias.is_symlink() and Path(os.path.abspath(alias.parent/os.readlink(alias)))==database,"database-alias-changed")
    control=private_state(Path.home().resolve()/".config/fileproxy")
    live=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    with locks(control):
        baseline,_,unstable=queue_snapshot(control)
        require(len(baseline)==3 and not unstable,"queue-start-not-stable")
        def guard():
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(live,0).values()),
                "archive-runtime-fence-lost")
            queue_guard(control,baseline)
            require(public_tip(src,2026)==PUBLIC and all(public_tip((ROOT/f"chisel_{y}").resolve(strict=True),y)==head
                for y,head in CURRENT.items()),"public-archive-revision-drift")
        guard()
        before=archive_snapshot(src)
        seal=staged/"chisel_2026/manifest.json"
        require(digest(seal)==SEAL,"preservation-manifest-drift")
        record=parse(seal.read_bytes())
        require(set(record.get("artifactDigests",{}))=={"index-entries.z","staged.patch","unstaged.patch","untracked.tar"},
            "preservation-artifact-shape")
        for name,h in record["artifactDigests"].items():
            require(digest(seal.parent/name)==h,"preservation-artifact-drift")
        require(before[0]==LOCAL and len(before[4])==25 and all(hashlib.sha256(raw).hexdigest()==record["artifactDigests"][name]
            for name,raw in zip(("index-entries.z","staged.patch","unstaged.patch"),before[1:4])),"local-source-drift")
        # The first copy is byte-verified before its narrower table assertion
        # fails. Verify it anew; leave the already sealed object in place.
        require(commands(core)("rev-parse","HEAD:debug/archive-v2-2026-private-sqlite-backup-v1.ts").strip().decode()
                =="cb4277d05ba5ac7d24c994c9f6e1a884384212bf","original-private-copy-receipt-drift")
        target=private_state(root/"archive-v2-2026-private-sqlite-backup-v1")/"annual-2026.sqlite3"
        source_stat=safe_database(database)
        target_stat=safe_database(target)
        require(not target_stat.st_mode&0o077 and target_stat.st_size==source_stat.st_size,"private-copy-mode-or-size")
        sha=digest(database)
        require(digest(target)==sha and stable_key(safe_database(database))==stable_key(source_stat),"source-and-retained-copy-differ")
        counts,kinds=verify_copy(target)
        guard()
        require(stable_key(safe_database(database))==stable_key(source_stat) and digest(database)==sha
                and stable_key(safe_database(database))==stable_key(source_stat),"source-changed-after-backup-verification")
        require(digest(target)==sha and stable_key(safe_database(target))==stable_key(target_stat) and archive_snapshot(src)==before,"post-backup-proof-drift")
        result=dict(status="2026-sqlite-private-exact-backup-verified",year=2026,publicRevision=PUBLIC,
            sqliteBytes=source_stat.st_size,sqliteSha256=sha,counts=counts,relationKinds=kinds,quickCheck="ok",retainedCopyReused=True,
            sourceModified=False,activationReady=False,archivePublished=False)
        (state/"backup-identity.json").write_text(json.dumps(result,sort_keys=True)+"\n")
        return result

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for arg in ("state","dispatch-state","core"):p.add_argument("--"+arg,type=Path,required=True)
    try:print(json.dumps(run(p.parse_args()),sort_keys=True),flush=True)
    except (ValueError,OSError,sqlite3.Error,TypeError,AttributeError,KeyError,subprocess.SubprocessError) as e:
        reason=str(e) if type(e) is ValueError and re.fullmatch(r"[a-z0-9-]{2,75}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="2026-sqlite-backup-held",reason=reason,archivePublished=False),sort_keys=True),flush=True)
        raise SystemExit(2)
