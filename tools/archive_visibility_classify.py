#!/usr/bin/env python3
"""Bounded, resumable interpretation of previously archived BSV records.

FileProxy owns the existing native/JSON catalog and input validation;
Chisel's shared transform derives the presentation. A private resumable
classification ledger is not a second active archive or Portal catalog.
"""
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
from pathlib import Path
import re
import sqlite3
import stat
import subprocess
import sys
import time

from archive_visibility_reconcile import git
from archive_v2_pages import coordinates

LIMIT=80
SECONDS=42
PARSER_PATHS=("tools/chisel-transform-runner.cjs","js/chisel.bsv.media.js","js/chisel.portal.payload.js",
              "js/chisel.evm.decode.js","js/chisel.transform.js","js/chisel.utxo.wire.js")
KINDS={"text","json","yaml","code","image","file","encrypted","unknown"}


MAX_WORKERS=4
MEMORY_RESERVE=512*1024*1024
MEMORY_PER_WORKER=512*1024*1024


def worker_limit(cpus,available,load):
    """Bound independent local decoders; keep headroom for FileProxy."""
    if not available or not cpus or load>=cpus:return 1
    memory_workers=max(1,(available-MEMORY_RESERVE)//MEMORY_PER_WORKER)
    return max(1,min(MAX_WORKERS,cpus,memory_workers))


def host_worker_limit():
    try:cpus=len(os.sched_getaffinity(0))
    except (AttributeError,OSError):cpus=os.cpu_count() or 1
    try:
        quota,period=Path("/sys/fs/cgroup/cpu.max").read_text().strip().split()
        if quota!="max":cpus=min(cpus,max(1,int(quota)//int(period)))
    except (OSError,ValueError,ZeroDivisionError):pass
    try:
        with open("/proc/meminfo") as f:
            available=next(int(line.split()[1])*1024 for line in f if line.startswith("MemAvailable:"))
    except (OSError,ValueError,StopIteration,IndexError):available=0
    try:load=os.getloadavg()[0]
    except (AttributeError,OSError):load=cpus
    # Additional cgroup v2 limit, if present, may be tighter than host RAM.
    try:
        limit=Path("/sys/fs/cgroup/memory.max").read_text().strip()
        if limit!="max":
            remaining=int(limit)-int(Path("/sys/fs/cgroup/memory.current").read_text().strip())
            available=min(available,max(0,remaining))
    except (OSError,ValueError):pass
    return worker_limit(cpus,available,load)


def run_parallel(items,worker,accept,workers,deadline,limit=LIMIT,clock=time.monotonic):
    """Read at most a worker-sized group ahead; all accepts run on caller."""
    iterator=iter(items);admitted=0;workers=max(1,min(MAX_WORKERS,workers))
    with ThreadPoolExecutor(max_workers=workers) as pool:
        while admitted<limit and clock()<deadline:
            batch=[]
            while len(batch)<workers and admitted+len(batch)<limit and clock()<deadline:
                try:batch.append(next(iterator))
                except StopIteration:break
            if not batch:break
            # Each decoder spawns its own bounded Node process. Persist only in
            # the caller, in input order, with no concurrent SQLite writes.
            for item,result in zip(batch,pool.map(worker,batch)):
                accept(item,result)
                admitted+=1
    return admitted


def parser_digest(core):
    h=hashlib.sha256()
    for path in PARSER_PATHS:
        h.update(path.encode()+b"\0")
        h.update(hashlib.sha256((core/path).read_bytes()).digest())
    return h.hexdigest()


def source_paths(repo):
    result={}
    for raw in git(repo,"ls-tree","-rz","HEAD","--","bsv").stdout.split(b"\0"):
        if not raw: continue
        meta,path=raw.split(b"\t")
        mode,kind,oid=meta.decode().split()
        path=path.decode()
        row=coordinates(path)
        if row and row[2] and row[3] in {"json","tx","meta.json"}:
            if mode not in ("100644","100755") or kind!="blob":raise ValueError("nonregular-custody")
            result[path]=oid
    return result


# These are the exact fields of a scanner's generic native BSV row.
# A custom title, kind, or any other summary metadata is not a placeholder.
GENERIC_SUMMARY_FIELDS={"coin","ticker","txid","blockTime","blockHeight","transactionBytes","title"}


def generic_bsv_row(row):
    if not isinstance(row,dict):return False
    summary=row.get("summary")
    if not isinstance(summary,dict) or set(summary)!=GENERIC_SUMMARY_FIELDS:return False
    if summary.get("title")!="BSV transaction":return False
    rel=row.get("rawPath")
    if not isinstance(rel,str):return False
    c=coordinates(rel)
    return bool(c and c[0]=="bsv" and c[3] in ("tx","json") and c[2]==row.get("txid") and
                summary.get("txid")==c[2] and summary.get("blockHeight")==c[1] and
                row.get("coin")==summary.get("coin")=="bsv" and
                row.get("ticker")==summary.get("ticker")=="BSV" and
                row.get("archivePathBase")=="root" and row.get("archiveYear")==2026)


def bsv_row_positions(rows,row_identity):
    # Duplicate identities are never candidates for replacement.
    positions={}
    for i,row in enumerate(rows):
        key=row_identity(row,path_base="root")
        if key and key[0]=="bsv":
            positions[key[2]]=None if key[2] in positions else i
    return positions


def generic_positions(rows,positions):
    return {txid:i for txid,i in positions.items() if i is not None and generic_bsv_row(rows[i])}


def priority_prefix(rows,generic):
    # Recent generic blocks are a particularly useful audit target. Keep the
    # existing largest-first order for all other stored transactions.
    height=priority_height(rows,generic)
    return f"bsv/{height//1000}/{height}/%" if height is not None else ""


def priority_height(rows,generic):
    return max((rows[i]["summary"]["blockHeight"] for i in generic.values()),default=None)


def enrich_generic(old,new):
    if not generic_bsv_row(old):return None
    if any(old.get(k)!=new.get(k) for k in ("coin","ticker","txid","rawPath","archivePathBase","archiveYear")):return None
    summary=new.get("summary")
    if not isinstance(summary,dict) or summary.get("recordKind") not in KINDS-{"unknown"}:return None
    if set(summary)-GENERIC_SUMMARY_FIELDS-{"recordKind","transformRevision","archiveRepresentation","opReturnText","recordType","files"}:return None
    if any(old["summary"].get(k)!=summary.get(k) for k in GENERIC_SUMMARY_FIELDS-{"title"}):return None
    # Retain all original outer metadata and exact coordinates. Only replace
    # the scanner's generic display title and add decoder-derived fields.
    merged={**old,"summary":{**old["summary"],**summary}}
    if not summary.get("title"):merged["summary"].pop("title",None)
    return merged


def display_text(value,limit):
    """Keep valid Unicode; an unpaired UTF-16 code unit is not UTF-8 text.

    The raw archived transaction remains unchanged. Only the bounded display
    description replaces unpaired surrogates with the standard replacement
    character, before SQLite and the UTF-8 weekly index receive it.
    """
    return re.sub(r"[\ud800-\udfff]","\ufffd",value[:limit])


def make_row(txid,rel,meta,decoded):
    kind=decoded.get("kind")
    if kind not in KINDS or kind=="unknown":return None
    title=decoded.get("title");text=decoded.get("text");rtype=decoded.get("recordType")
    if not (isinstance(text,str) and text.strip() or isinstance(title,str) and title.strip() or decoded.get("files") or rtype):
        return None
    summary={"coin":"bsv","ticker":"BSV","txid":txid,"blockTime":meta[3],
             "blockHeight":meta[4],"transactionBytes":meta[5],"recordKind":kind,
             "transformRevision":"shared-protocol-v3",
             "archiveRepresentation":"native" if rel.endswith(".tx") else "archived-json"}
    if isinstance(title,str) and title:summary["title"]=display_text(title,120)
    if isinstance(text,str) and text:summary["opReturnText"]=display_text(text,16384)
    if isinstance(rtype,dict) and isinstance(rtype.get("id"),str) and isinstance(rtype.get("name"),str):
        summary["recordType"]={"id":display_text(rtype["id"],128),"name":display_text(rtype["name"],256)}
    # Keep only bounded descriptors. Never materialize a second copy of raw
    # embedded files or label an image as thumbnail-ready before it is rendered.
    files=[]
    for f in (decoded.get("files") or [])[:32]:
        if not isinstance(f,dict):continue
        descriptor={}
        for k in ("output","part","bytes","complete","encrypted","mime","protocol","protocolLabel","name"):
            v=f.get(k)
            if isinstance(v,str):descriptor[k]=display_text(v,256)
            elif isinstance(v,(bool,int)):descriptor[k]=v
        if descriptor:files.append(descriptor)
    if files:summary["files"]=files
    return {"coin":"bsv","ticker":"BSV","sourceId":"bsv","txid":txid,"rawPath":rel,
           "archivePathBase":"root","archiveYear":2026,"streamLabel":"BSV archive","summary":summary}


def ensure_db(path):
    if path.is_symlink() or (path.exists() and (not path.is_file() or path.stat().st_mode & 0o077)):
        raise ValueError("unsafe-classification-state")
    if not path.exists():
        fd=os.open(path,os.O_CREAT|os.O_EXCL|os.O_WRONLY|os.O_NOFOLLOW,0o600);os.close(fd)
    db=sqlite3.connect(path)
    db.execute("""CREATE TABLE IF NOT EXISTS classification(
        txid TEXT NOT NULL,raw_path TEXT NOT NULL,source_digest TEXT NOT NULL,parser_digest TEXT NOT NULL,
        state TEXT NOT NULL,row_json TEXT,observed_at INTEGER NOT NULL,
        PRIMARY KEY(txid,source_digest,parser_digest))""")
    db.commit()
    return db


def run(core,state):
    fp=(Path.home()/"mnt/fileProxy").resolve(strict=True);sys.path.insert(0,str(fp))
    from fileproxy.core import roots_from,load_config
    from fileproxy.archive_audit import archive_year,transaction_catalog_path,row_identity,local_path
    from fileproxy.archive_paths import detect_layout
    from fileproxy.content_guard import require_available,ContentUnavailable
    from fileproxy.transaction_catalog import read_metadata,read_native_capture
    from fileproxy.js_bridge import transform_file,runner_path
    config=load_config(); choices=[base for name,base in roots_from(config).items() if archive_year(name,base)=="2026"]
    if len(choices)!=1:raise ValueError("ambiguous-root")
    base=choices[0];layout=detect_layout(base);repo=layout.repo
    if layout.path_base!="root":raise ValueError("v2-required")
    if git(repo,"branch","--show-current").stdout.strip()!=b"main":raise ValueError("local-not-main")
    revision=git(repo,"rev-parse","HEAD").stdout.decode().strip()
    # Classification is read-only and pinned to committed paths. Unpublished
    # local files need not block it; per-file blob identity and HEAD are checked.
    # Only a successful activation receipt may start the persistent sweep.
    receipt=(core/"debug/archive-visibility-sync-v1.ts").read_text()
    if "CHISEL ARCHIVE VISIBILITY SYNC EXIT CODE=0" not in receipt:
        raise ValueError("sync-not-verified")
    paths=source_paths(repo);parser=parser_digest(core)
    doc=json.loads(git(repo,"show",revision+":data/index/portal.index.json",timeout=90).stdout)
    rows=doc["transactions"];selected=bsv_row_positions(rows,row_identity)
    generic=generic_positions(rows,selected);priority=priority_prefix(rows,generic);height=priority_height(rows,generic)
    dbpath=transaction_catalog_path(base)
    if dbpath.is_symlink() or not dbpath.is_file():raise ValueError("catalog-not-available")
    runner=runner_path(config,core)
    out=ensure_db(state/"archive-visibility-classifications.sqlite3")
    observed=Counter();start=time.monotonic();examined=0;priority_examined=0;workers=host_worker_limit()
    try:
        with sqlite3.connect(dbpath.as_uri()+"?mode=ro",uri=True) as db:
            total=db.execute("SELECT count(*) FROM transactions WHERE currency='bsv' AND chain_id=0").fetchone()[0]
            seen={(t,s) for t,s in out.execute("SELECT txid,source_digest FROM classification WHERE parser_digest=? AND (state!='retry' OR observed_at>?)",(parser,int(time.time())-3600))}
            def candidates():
                for binary,rel,sz in db.execute("SELECT txid,raw_path,transaction_bytes FROM transactions WHERE currency='bsv' AND chain_id=0 ORDER BY CASE WHEN raw_path LIKE ? THEN 0 ELSE 1 END,transaction_bytes DESC,txid",(priority,)):
                    if time.monotonic()-start>=SECONDS:return
                    txid=binary.hex()
                    if txid in selected and txid not in generic:continue
                    if txid in generic and rel!=rows[generic[txid]].get("rawPath"):continue
                    if rel not in paths:continue
                    rc=coordinates(rel)
                    if not rc or rc[0]!="bsv" or rc[2]!=txid or rc[3] not in ("tx","json"):continue
                    side=rel.removesuffix(".tx")+".meta.json" if rel.endswith(".tx") else ""
                    if side and side not in paths:continue
                    digest=hashlib.sha256((paths[rel]+":"+paths.get(side,"")).encode()).hexdigest()
                    if (txid,digest) in seen:continue
                    seen.add((txid,digest))
                    yield txid,rel,side,digest,rc[1]
            def decode(item):
                txid,rel,side,digest,block_height=item
                status="invalid";row=None
                try:
                    require_available(txid)
                    raw=local_path(repo,rel)
                    if raw!=repo/rel or raw.is_symlink() or git(repo,"hash-object","--",rel,timeout=7).stdout.decode().strip()!=paths[rel]:
                        raise ValueError("raw-file-drift")
                    if side:
                        sidepath=local_path(repo,side)
                        if sidepath!=repo/side or sidepath.is_symlink() or git(repo,"hash-object","--",side,timeout=7).stdout.decode().strip()!=paths[side]:
                            raise ValueError("sidecar-drift")
                        meta=read_native_capture(raw,rel,"2026",path_base="root")[0]
                    else:meta=read_metadata(raw,rel,"2026",path_base="root")
                    decoded=transform_file(runner,raw,txid,timeout=7,relative=rel,year="2026",path_base="root")
                    row=make_row(txid,rel,meta,decoded)
                    status="eligible" if row else "unclassified"
                except ContentUnavailable:status="restricted"
                except (OSError,subprocess.SubprocessError):status="retry"
                except (ValueError,TypeError,KeyError) as exc:
                    status="retry" if "timed out" in str(exc) or "file-drift" in str(exc) or "sidecar-drift" in str(exc) else "invalid"
                return status,row
            def persist(item,result):
                nonlocal examined,priority_examined
                txid,rel,side,digest,block_height=item
                status,row=result
                if git(repo,"rev-parse","HEAD",timeout=5).stdout.decode().strip()!=revision:
                    raise ValueError("local-revision-changed")
                out.execute("INSERT OR REPLACE INTO classification VALUES (?,?,?,?,?,?,?)",
                    (txid,rel,digest,parser,status,json.dumps(row,ensure_ascii=False,separators=(",",":")) if row else None,int(time.time())))
                out.commit();observed[status]+=1
                examined+=1
                if block_height==height:priority_examined+=1
                if row:observed[row["summary"]["recordKind"]]+=1
            run_parallel(candidates(),decode,persist,workers,start+SECONDS)
            cumulative=dict(out.execute("SELECT state,count(*) FROM classification WHERE parser_digest=? GROUP BY state",(parser,)))
        print(json.dumps({"stage":"bounded-existing-bsv-classification","archiveRevision":revision,"parserDigest":parser,
                          "catalogBsvRows":total,"selectedBsvRows":len(selected),"genericBsvRows":len(generic),
                          "priorityGenericBlock":height,"priorityExaminedThisBatch":priority_examined,
                          "examinedThisBatch":examined,"parallelWorkers":workers,"elapsedSeconds":round(time.monotonic()-start,3),
                          "batchCounts":dict(observed),"cumulativeCounts":cumulative,
                          "providerRequests":0,"publicRefsChanged":False},sort_keys=True),flush=True)
    finally:out.close()


if __name__=="__main__":
    try:run(Path(sys.argv[1]).resolve(strict=True),Path(sys.argv[2]).resolve(strict=True))
    except (OSError,ValueError,subprocess.SubprocessError,KeyError,TypeError,sqlite3.Error) as e:
        reason=str(e) if type(e)==ValueError and re.fullmatch(r"[a-z-]{3,80}",str(e)) else type(e).__name__
        print(json.dumps({"stage":"classification-blocked","reason":reason}),flush=True);sys.exit(1)
