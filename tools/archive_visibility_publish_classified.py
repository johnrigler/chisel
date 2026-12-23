#!/usr/bin/env python3
"""Publish exact existing BSV classification summaries, never raw data.

Use the normal 2026 Portal/weekly manifests and a public-parent Git commit.
Private resumable state remains private. No scanner or provider calls.
"""
import hashlib
import json
import os
from pathlib import Path
import re
import sqlite3
import subprocess
import sys
import tempfile

from archive_visibility_reconcile import URL, git, SHA
from archive_visibility_classify import (parser_digest,KINDS,bsv_row_positions,generic_positions,
                                           priority_prefix,priority_height,enrich_generic)
from archive_v2_pages import coordinates
from archive_weekly import prepare

LIMIT=1024
CATALOG="data/index/portal.index.json"
MANIFEST="data/manifest.json"


def revision_tip(repo):
    oid,ref=git(repo,"ls-remote","--exit-code",URL,"refs/heads/main",timeout=30).stdout.decode().split()
    if not SHA.fullmatch(oid) or ref!="refs/heads/main":raise ValueError("invalid-public-ref")
    return oid


def git_tree(repo,revision,prefix):
    result={}
    for raw in git(repo,"ls-tree","-rz",revision,"--",prefix,timeout=60).stdout.split(b"\0"):
        if raw:
            attrs,path=raw.split(b"\t",1);mode,kind,oid=attrs.decode().split()
            if mode in ("100644","100755") and kind=="blob":result[path.decode()]=oid
    return result


def row_for_publish(txid,relative,digest,row_json,public_paths,guard):
    guard(txid)
    row=json.loads(row_json)
    if (not isinstance(row,dict) or row.get("coin")!="bsv" or row.get("txid")!=txid or
        row.get("archivePathBase")!="root" or row.get("archiveYear")!=2026 or row.get("rawPath")!=relative):
        raise ValueError("classified-row-mismatch")
    c=coordinates(relative)
    s=row.get("summary")
    if not c or c[0]!="bsv" or c[2]!=txid or not isinstance(s,dict) or s.get("txid")!=txid or s.get("blockHeight")!=c[1] or s.get("recordKind") not in KINDS-{"unknown"}:
        raise ValueError("classified-coordinate-mismatch")
    if relative not in public_paths:return None
    side=relative.removesuffix(".tx")+".meta.json" if relative.endswith(".tx") else ""
    if side and side not in public_paths:return None
    expected=hashlib.sha256((public_paths[relative]+":"+public_paths.get(side,"")).encode()).hexdigest()
    return row if digest==expected else None


def select_classified_rows(rows,row_identity,db,parser,paths,guard,unavailable,limit=LIMIT):
    selected=bsv_row_positions(rows,row_identity)
    generic=generic_positions(rows,selected);priority=priority_prefix(rows,generic);height=priority_height(rows,generic)
    new=[];enriched=[];stale=0;restricted=0
    for txid,relative,digest,row_json in db.execute("SELECT txid,raw_path,source_digest,row_json FROM classification WHERE parser_digest=? AND state='eligible' ORDER BY CASE WHEN raw_path LIKE ? THEN 0 ELSE 1 END,observed_at,txid",(parser,priority)):
        if txid in selected and txid not in generic:continue
        if not row_json or len(row_json)>100000:raise ValueError("classified-row-size")
        try:
            row=row_for_publish(txid,relative,digest,row_json,paths,guard)
        except unavailable:
            restricted+=1;continue
        if row is None:
            stale+=1;continue
        if txid in generic:
            pos=generic[txid]
            replacement=enrich_generic(rows[pos],row)
            if replacement is None:
                stale+=1;continue
            rows[pos]=replacement;enriched.append(replacement);generic.pop(txid)
        else:
            new.append(row);selected[txid]=None
        if len(new)+len(enriched)>=limit:break
    return new,enriched,stale,restricted,height


def run(core,state):
    fp=(Path.home()/"mnt/fileProxy").resolve(strict=True);sys.path.insert(0,str(fp))
    from fileproxy.core import load_config,roots_from
    from fileproxy.archive_audit import archive_year,row_identity
    from fileproxy.archive_paths import detect_layout
    from fileproxy.content_guard import require_available,ContentUnavailable
    roots=[v for n,v in roots_from(load_config()).items() if archive_year(n,v)=="2026"]
    if len(roots)!=1:raise ValueError("ambiguous-root")
    repo=detect_layout(roots[0]).repo
    if "CHISEL ARCHIVE VISIBILITY SYNC EXIT CODE=0" not in (core/"debug/archive-visibility-sync-v1.ts").read_text():
        raise ValueError("sync-not-verified")
    for opt in ((),("--push",)):
        origin=git(repo,"remote","get-url",*opt,"origin").stdout.decode().strip()
        if origin not in (URL,URL.removesuffix(".git"),"git@github.com:johnrigler/chisel_2026","git@github.com:johnrigler/chisel_2026.git"):
            raise ValueError("archive-origin-drift")
    state_db=state/"archive-visibility-classifications.sqlite3"
    if state_db.is_symlink() or not state_db.is_file() or state_db.stat().st_mode&0o077:raise ValueError("classification-db-unavailable")
    revision=revision_tip(repo)
    git(repo,"fetch","--no-tags","--no-write-fetch-head",URL,revision,timeout=130)
    paths=git_tree(repo,revision,"bsv")
    old=json.loads(git(repo,"show",revision+":"+CATALOG,timeout=90).stdout)
    manifest=json.loads(git(repo,"show",revision+":"+MANIFEST).stdout)
    rows=old["transactions"]
    if manifest.get("records")!=len(rows):raise ValueError("manifest-count-mismatch")
    with sqlite3.connect(state_db.resolve().as_uri()+"?mode=ro",uri=True) as db:
        new,enriched,stale,restricted,height=select_classified_rows(rows,row_identity,db,parser_digest(core),paths,require_available,ContentUnavailable)
    if not new and not enriched:
        print(json.dumps({"stage":"no-new-eligible-existing-records","publicRevision":revision,"stale":stale,"restricted":restricted},sort_keys=True),flush=True)
        return
    rows.extend(new);manifest["records"]=len(rows)
    payload=(json.dumps(old,ensure_ascii=False,separators=(",",":"))+"\n").encode()
    manifest_payload=(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n").encode()
    with tempfile.TemporaryDirectory(prefix="archive-classified-publish-",dir=state) as td:
        tmp=Path(td); derived=tmp/"chisel_2026";source=derived/CATALOG
        source.parent.mkdir(parents=True);source.write_bytes(payload)
        _,_,weekly,_=prepare(derived)
        updates={CATALOG:payload,MANIFEST:manifest_payload}
        updates.update({"data/"+name:value for name,value in weekly.items()})
        prev=git_tree(repo,revision,"data")
        env={**os.environ,"GIT_INDEX_FILE":str(tmp/"index"),"GIT_OPTIONAL_LOCKS":"0","GIT_TERMINAL_PROMPT":"0"}
        def g(*args,input=None):
            return subprocess.check_output(["git","-C",str(repo),*args],input=input,env=env,stderr=subprocess.DEVNULL,timeout=120).decode().strip()
        g("read-tree",revision)
        changed=[]
        for path,data in updates.items():
            if not (path in (CATALOG,MANIFEST,"data/weekly.manifest.json") or
                    re.fullmatch(r"data/index/weekly/\d{4}-W\d{2}/[a-z0-9_-]+-\d{4}-[a-f0-9]{16}\.json",path)):
                raise ValueError("unexpected-derived-target")
            oid=hashlib.sha1(f"blob {len(data)}\0".encode()+data).hexdigest()
            if prev.get(path)==oid:continue
            if g("hash-object","-w","--stdin",input=data)!=oid:raise ValueError("derived-blob-mismatch")
            g("update-index","--add","--cacheinfo",f"100644,{oid},{path}");changed.append(path)
        commit=g("commit-tree",g("write-tree"),"-p",revision,"-m",f"Classify {len(new)} new and enrich {len(enriched)} existing BSV rows")
        if set(g("diff-tree","--no-commit-id","--name-only","-r",revision,commit).splitlines())!=set(changed):
            raise ValueError("unexpected-publication-diff")
        if revision_tip(repo)!=revision:raise ValueError("public-main-advanced")
        git(repo,"push","--quiet","origin",commit+":refs/heads/main",timeout=90)
        live=revision_tip(repo)
        if live!=commit:
            git(repo,"fetch","--no-tags","--no-write-fetch-head",URL,live,timeout=100)
            if git(repo,"merge-base","--is-ancestor",commit,live,check=False).returncode:
                raise ValueError("publication-not-verified")
    counts={}
    for row in new+enriched:
        k=row["summary"]["recordKind"];counts[k]=counts.get(k,0)+1
    print(json.dumps({"stage":"classified-portal-rows-published","publicRevision":commit,"priorRevision":revision,
                      "newBsvRecords":len(new),"enrichedBsvRecords":len(enriched),"kindCounts":counts,"portalRecords":len(rows),
                      "priorityGenericBlock":height,"priorityEnrichedRecords":sum(r["summary"]["blockHeight"]==height for r in enriched),
                      "derivedFiles":len(changed),"stale":stale,"restricted":restricted,"providerRequests":0,
                      "rawCustodyChanges":0,"activeCheckoutChanged":False},sort_keys=True),flush=True)


if __name__=="__main__":
    try:run(Path(sys.argv[1]).resolve(strict=True),Path(sys.argv[2]).resolve(strict=True))
    except (ValueError,OSError,subprocess.SubprocessError,KeyError,TypeError,sqlite3.Error) as e:
        reason=str(e) if type(e)==ValueError and re.fullmatch(r"[a-z-]{3,80}",str(e)) else type(e).__name__
        print(json.dumps({"stage":"classification-publication-blocked","reason":reason}),flush=True);sys.exit(1)
