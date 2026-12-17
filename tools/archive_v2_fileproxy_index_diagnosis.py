#!/usr/bin/env python3
"""Classify 2019/2026 FileProxy failures using the exact frozen archive snapshots."""
import argparse
from collections import Counter
import ctypes
import json
import os
from pathlib import Path
import re
import sqlite3
import subprocess
import sys
import tempfile

sys.path.insert(0, str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT, commands, inherited_worker, parse, private_state, public_tip, require
from archive_v2_guard_2019 import locks, offline
from archive_v2_full_history_transport_2026 import reconcile, workflow_status, original_writer_shape
from archive_v2_public_closure_2026 import WRITERS, local_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_fileproxy_local_cohort import PINS, TARGET_FP
from archive_v2_preserve import digest

SHADOW="599ee2138f99bd8636beff78d4f68cfc474d7167"
REASONS={
    "missing block timestamp":"missing-block-time",
    "invalid block timestamp":"invalid-block-time",
    "missing or mismatched transaction identity":"transaction-identity",
    "expected JSON object":"expected-json-object",
    "Block height disagrees with canonical archive path":"height-mismatch",
    "unrecognized transaction filename":"unrecognized-custody-file",
    "Unrecognized native transaction filename":"unrecognized-native-file",
    "Native transaction pair missing or symlinked":"native-pair-missing-or-symlinked",
    "Native metadata exceeds size limit":"native-metadata-size",
    "Unknown native metadata schema":"native-metadata-schema",
    "Native metadata identity mismatch":"native-metadata-identity",
    "Native metadata lacks supported TXID verification":"native-txid-verification",
    "Native block height or size missing":"native-height-or-size",
    "Native wire size mismatch":"native-size-mismatch",
    "Native wire checksum missing":"native-checksum-missing",
    "Native wire size changed":"native-size-changed",
    "Native wire checksum or size mismatch":"native-checksum-or-size",
    "XEC native transaction ID mismatch":"native-xec-txid-mismatch",
    "unconfirmed transaction":"unconfirmed",
    "EVM chain mismatch":"evm-chain-mismatch",
    "missing EVM chain in archive path":"evm-chain-missing",
}
TOP={
    "V2 catalog rejected records or conflicting metadata":"strict-validation",
    "Unexpected transaction catalog symlink: chisel_2019":"unexpected-db-link",
    "Unexpected transaction catalog symlink: chisel_2026":"unexpected-db-link",
    "Unsafe custody file":"unsafe-file",
    "Unsafe custody directory":"unsafe-directory",
    "SQLite integrity check failed: chisel_2019":"sqlite-integrity",
    "SQLite integrity check failed: chisel_2026":"sqlite-integrity",
    "database or disk is full":"disk-full",
}
COINS={"bitcoin","bsv","mvc","litecoin","digibyte","dogecoin","ravencoin","evm","xec","bsvtestnet","litecointestnet"}

def reason(exc):
    if isinstance(exc,json.JSONDecodeError):return "invalid-json"
    if isinstance(exc,UnicodeError):return "invalid-unicode"
    if re.fullmatch(r"UTC archive year mismatch: [0-9]{1,4}",str(exc)):return "different-utc-year"
    return REASONS.get(str(exc),"other-validation")

def outer_reason(path):
    require(not path.is_symlink() and path.is_file() and path.stat().st_size<4*1024*1024,"unexpected-private-stderr")
    for raw in path.read_text(errors="replace").splitlines():
        if raw.startswith("fileproxy: "):
            msg=raw[len("fileproxy: "):]
            if msg.startswith("Move the old database outside the checkout first:"):return "existing-db-file"
            if msg.startswith("Refusing to replace external database symlink:"):return "unexpected-sibling-db-link"
            return TOP.get(msg,"unclassified-cli-error")
    return "unclassified-command-failure"

def exchange_probe(pool):
    with tempfile.TemporaryDirectory(dir=pool,prefix="exchange-probe-") as tmp:
        top=Path(tmp); x=top/"a"; y=top/"b";x.mkdir();y.mkdir()
        old=x/"archive";new=y/"archive";old.mkdir();new.mkdir()
        d1=x/"db";d2=y/"db";d1.write_bytes(b"original");d2.write_bytes(b"new")
        before=[p.stat().st_ino for p in (old,new,d1,d2)]
        op=ctypes.CDLL(None,use_errno=True).renameat2
        op.argtypes=[ctypes.c_int,ctypes.c_char_p,ctypes.c_int,ctypes.c_char_p,ctypes.c_uint]
        op.restype=ctypes.c_int
        def move(a,b):
            if op(-100,os.fsencode(a),-100,os.fsencode(b),2)!=0:
                e=ctypes.get_errno();raise OSError(e,os.strerror(e))
        move(old,new);move(d1,d2)
        require([p.stat().st_ino for p in (old,new,d1,d2)]==[before[1],before[0],before[3],before[2]],
                "mount-exchange-did-not-swap")
        move(d1,d2);move(old,new)
        for parent in (x,y):
            fd=os.open(parent,os.O_RDONLY|os.O_DIRECTORY)
            try:os.fsync(fd)
            finally:os.close(fd)
        require([p.stat().st_ino for p in (old,new,d1,d2)]==before and d1.read_bytes()==b"original",
                "mount-inverse-did-not-restore")

def scan(tc, archive, year, logfile):
    layout=tc.detect_layout(archive)
    require(layout.path_base=="root","diagnosis-source-not-v2")
    issues=Counter(); examined=0; accepted={}
    with logfile.open("x",encoding="utf-8") as evidence:
        for path,rel in tc.root_raw_paths(layout):
            examined+=1
            coin=rel.split("/",1)[0].lower()
            if coin not in COINS:coin="other"
            native=path.suffix.lower()==".tx"
            try:
                row=(tc.read_native_capture(path,rel,str(year),path_base="root")[0] if native else
                     tc.read_metadata(path,rel,str(year),path_base="root"))
                if row[6]!=rel:raise ValueError("validator returned wrong path")
                accepted.setdefault(row[:3],[]).append(row)
            except (ValueError,UnicodeError) as ex:
                code=reason(ex)
                issues[(coin,"native" if native else "json",code)]+=1
                evidence.write(json.dumps(dict(relative=rel,code=code,kind="reject"))+"\n")
        for rows in accepted.values():
            rows.sort(key=lambda t:(t[4] is None,len(t[6]),t[6]))
            win=rows[0]
            for row in rows[1:]:
                changed=[k for i,k in ((3,"time"),(4,"height"),(5,"size")) if
                         row[i]!=win[i] and (i==3 or row[i] is not None and win[i] is not None)]
                if changed:
                    for k in changed:issues[(row[0],"duplicate","metadata-"+k)]+=1
                    evidence.write(json.dumps(dict(relative=row[6],other=win[6],codes=changed,kind="conflict"))+"\n")
    return dict(rawFilesExamined=examined,uniqueAccepted=len(accepted),issueGroups=[dict(coin=c,kind=k,category=r,
                count=n) for (c,k,r),n in sorted(issues.items())])

def run(a):
    root=private_state(a.dispatch_state);state=private_state(a.state);core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"nonempty-diagnosis-state")
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-fileproxy-shadow-index-v1.ts").strip().decode()
            ==SHADOW,"shadow-terminal-pin-drift")
    earlier=private_state(root/"archive-v2-fileproxy-shadow-index-v1")
    proof=parse((earlier/"shadow-identity.json").read_bytes())
    pools=private_state(Path(proof["pool"])); prepared=private_state(pools/"prepared")
    require(pools.parent==ROOT and pools.name.startswith(".archive-v2-prepared-local-") and
            proof["summary"]["verifiedCatalogs"]==7 and not proof["summary"]["activeRootsChanged"],
            "shadow-proof-drift")
    saved={r["year"]:r for r in proof["catalogs"]}
    require(set(saved)==set(PINS)-{2019,2026},"shadow-catalog-cohort-changed")
    source=private_state(prepared/"fileProxy")
    require(commands(source)("rev-parse","HEAD").decode().strip()==TARGET_FP and
            not commands(source)("status","--porcelain","--untracked-files=all").strip(),"fileproxy-source-pin-drift")
    worker=inherited_worker(root);control=private_state(Path.home().resolve()/".config/fileproxy")
    actual=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    with locks(control):
        base,_,bad=queue_snapshot(control)
        require(len(base)==3 and not bad,"queue-fence-not-stable")
        def guard():
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(actual,0).values()),
                    "runtime-fence-lost")
            queue_guard(control,base)
            require(all(public_tip(ROOT/f"chisel_{y}",y)==p for y,p in PINS.items()),"public-refs-drift")
            workflow_status({n:"disabled_manually" for n in WRITERS},idle=False)
            reconcile(root,core);original_writer_shape(local_inventory(),held=True)
        guard()
        for y,r in saved.items():
            db=prepared/f"chisel_{y}_transactions.sqlite3"
            require(db.is_file() and not db.is_symlink() and digest(db)==r["dbSha256"],
                    "previously-verified-catalog-drift")
        exchange_probe(pools)
        print(json.dumps(dict(status="same-mount-forward-and-inverse-swap-verified",synthetic=True)),flush=True)
        sys.path.insert(0,str(source))
        from fileproxy import transaction_catalog as tc
        rows=[]
        for y in (2019,2026):
            name=f"chisel_{y}";archive=prepared/name
            require(commands(archive)("rev-parse","HEAD").decode().strip()==PINS[y] and
                    not commands(archive)("status","--porcelain","--untracked-files=all",timeout=180),
                    "prepared-archive-drift")
            status=outer_reason(earlier/(name+".private-stderr"))
            row=dict(status="archive-index-errors-classified",year=y,previousErrorClass=status)
            if status=="strict-validation":row.update(scan(tc,archive,y,state/(name+".private-issues.jsonl")))
            rows.append(row)
            print(json.dumps(row,sort_keys=True),flush=True)
        guard()
        summary=dict(status="fileproxy-two-year-diagnosis-finished",diagnosedYears=2,
            verifiedUnchangedCatalogs=7,switchedRoots=False,startedService=False)
        (state/"diagnosis.json").write_text(json.dumps(dict(results=rows,summary=summary),sort_keys=True)+"\n")
        print(json.dumps(summary,sort_keys=True),flush=True)
    return 0

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    for name in ("state","core","dispatch-state"):parser.add_argument("--"+name,type=Path,required=True)
    try:raise SystemExit(run(parser.parse_args()))
    except (OSError,ValueError,TypeError,KeyError,AttributeError,subprocess.SubprocessError,sqlite3.Error) as e:
        code=str(e) if type(e) is ValueError and re.fullmatch("[a-z0-9-]{2,80}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="fileproxy-index-diagnosis-held",reason=code,startedService=False)),flush=True)
        raise SystemExit(2)
