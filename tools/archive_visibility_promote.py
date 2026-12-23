#!/usr/bin/env python3
"""Publish only the sealed MVC capture from the public-parent candidate.

Do not publish the original local history. Verify native identity plus stored
consensus inventory Merkle root, then add one shared-derived Portal summary.
"""
import base64
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile

from archive_visibility_reconcile import git, tree, URL
from archive_visibility_preserve import LOCAL, PUBLIC, BACKUP, CANDIDATE, exact_pair

SEALED="ed400d535b3851b70e93443c12ff6fc6cd2460c5"
TXID="65350644686f7d803c620745f06127e46eadc776871518eab3636496c1e1d8a5"
WIRE_SHA="faf7f11199600f8f11376b607458d0f32ad49e6b2aa4dfc9f95947fe1a6cfa24"
HEIGHT=203803


def verify_inventory(inventory, doc):
    ids=inventory.get("txids")
    if (inventory.get("schema")!="chisel-block-inventory-v1" or inventory.get("coin")!="mvc"
        or inventory.get("height")!=HEIGHT or inventory.get("blockHash")!=doc.get("blockHash")
        or inventory.get("blockTime")!=doc.get("blockTime") or inventory.get("ordering")!="consensus"
        or not isinstance(ids,list) or not ids or len(ids)!=inventory.get("transactionCount")
        or len(ids)!=len(set(ids)) or not all(isinstance(x,str) and re.fullmatch(r"[a-f0-9]{64}",x) for x in ids)
        or TXID not in ids):
        raise ValueError("inventory-membership-mismatch")
    ordinal=ids.index(TXID)
    if "blockOrdinal" in doc and doc["blockOrdinal"]!=ordinal:
        raise ValueError("inventory-ordinal-mismatch")
    level=[bytes.fromhex(x)[::-1] for x in ids]
    while len(level)>1:
        if len(level)%2:level.append(level[-1])
        level=[hashlib.sha256(hashlib.sha256(level[i]+level[i+1]).digest()).digest() for i in range(0,len(level),2)]
    if level[0][::-1].hex()!=inventory.get("merkleRoot"):
        raise ValueError("inventory-merkle-mismatch")
    return ordinal


def build_row(wire,doc,decoded):
    # Same shared Chisel classification used by annual enrichment. Preserve
    # ledger line breaks; do not fabricate titles or publish interpreter internals.
    kind=decoded.get("kind")
    title=decoded.get("title")
    text=decoded.get("text")
    record_type=decoded.get("recordType")
    summary={"txid":TXID,"coin":"mvc","ticker":"SPACE","blockTime":doc["blockTime"],
             "blockHeight":HEIGHT,"transactionBytes":doc["size"],"recordKind":kind,
             "transformRevision":"shared-protocol-v3"}
    if isinstance(title,str) and title:summary["title"]=title[:120]
    if isinstance(text,str) and text:summary["opReturnText"]=text[:16384]
    if isinstance(record_type,dict) and isinstance(record_type.get("id"),str) and isinstance(record_type.get("name"),str):
        summary["recordType"]={"id":record_type["id"],"name":record_type["name"]}
    return {"coin":"mvc","ticker":"SPACE","sourceId":"mvc","txid":TXID,
            "rawPath":wire,"archivePathBase":"root","archiveYear":2026,
            "streamLabel":"SPACE archive","summary":summary}


def run(state,core):
    fp=(Path.home()/"mnt/fileProxy").resolve(strict=True);sys.path.insert(0,str(fp))
    from fileproxy.core import roots_from,load_config
    from fileproxy.archive_audit import archive_year
    from fileproxy.archive_paths import detect_layout
    from fileproxy.content_guard import require_available
    from fileproxy.transaction_catalog import read_native_capture
    from fileproxy.js_bridge import runner_path
    cfg=load_config()
    roots=[v for n,v in roots_from(cfg).items() if archive_year(n,v)=="2026"]
    if len(roots)!=1:raise ValueError("ambiguous-root")
    repo=detect_layout(roots[0]).repo
    if git(repo,"branch","--show-current").stdout.strip()!=b"main" or git(repo,"rev-parse","HEAD").stdout.decode().strip()!=LOCAL:
        raise ValueError("local-revision-drift")
    if (git(repo,"rev-parse",BACKUP).stdout.decode().strip()!=LOCAL or
        git(repo,"rev-parse",CANDIDATE).stdout.decode().strip()!=SEALED or
        git(repo,"rev-parse",SEALED+"^").stdout.decode().strip()!=PUBLIC):
        raise ValueError("private-candidate-drift")
    if git(repo,"status","--porcelain=v1","--untracked-files=normal").stdout:raise ValueError("local-worktree-dirty")
    for option in ((),("--push",)):
        origin=git(repo,"remote","get-url",*option,"origin").stdout.decode().strip()
        if origin not in (URL,URL.removesuffix(".git"),"git@github.com:johnrigler/chisel_2026.git","git@github.com:johnrigler/chisel_2026"):
            raise ValueError("archive-origin-drift")
    remote,ref=git(repo,"ls-remote","--exit-code",URL,"refs/heads/main",timeout=30).stdout.decode().split()
    if remote!=PUBLIC:raise ValueError("public-main-advanced")
    a,_=tree(repo,LOCAL);b,_=tree(repo,PUBLIC)
    rawpath,sidecar,row=exact_pair(a,b)
    if row[2]!=TXID or row[1]!=HEIGHT:raise ValueError("unexpected-local-record")
    if set(git(repo,"diff-tree","--no-commit-id","--name-only","-r",PUBLIC,SEALED).stdout.decode().splitlines())!={rawpath,sidecar}:
        raise ValueError("unexpected-candidate-diff")
    require_available(TXID)
    for rel in (rawpath,sidecar):
        if (repo/rel).resolve()!=repo/rel or git(repo,"hash-object","--",rel).stdout.decode().strip()!=a[rel]:
            raise ValueError("local-pair-changed")
    _,doc,wire=read_native_capture(repo/rawpath,rawpath,"2026",include_bytes=True,path_base="root")
    if hashlib.sha256(wire).hexdigest()!=WIRE_SHA:raise ValueError("wire-digest-drift")
    blockpath=str(Path(rawpath).parent/"block.json")
    inventory=json.loads(git(repo,"show",PUBLIC+":"+blockpath).stdout)
    ordinal=verify_inventory(inventory,doc)
    result=subprocess.run(["node",str(runner_path(cfg,core)),"mvc","--native"],
           input=json.dumps({"metadata":doc,"wireBase64":base64.b64encode(wire).decode("ascii")}).encode(),
           capture_output=True,check=True,timeout=25)
    decoded=json.loads(result.stdout)
    if decoded.get("coin")!="mvc" or decoded.get("txid")!=TXID or decoded.get("schema")!="chisel-transform-v1":
        raise ValueError("shared-transform-identity")
    portal="data/index/portal.index.json";manifest="data/manifest.json"
    old=json.loads(git(repo,"show",PUBLIC+":"+portal).stdout)
    rows=old["transactions"]
    if any(r.get("coin")=="mvc" and r.get("txid")==TXID for r in rows):raise ValueError("portal-row-already-present")
    d=json.loads(git(repo,"show",PUBLIC+":"+manifest).stdout)
    if d.get("records")!=len(rows):raise ValueError("portal-manifest-stale")
    rows.append(build_row(rawpath,doc,decoded));d["records"]=len(rows)
    pdoc=(json.dumps(old,ensure_ascii=False,separators=(",",":"))+"\n").encode()
    mdoc=(json.dumps(d,indent=2,ensure_ascii=False)+"\n").encode()
    with tempfile.TemporaryDirectory(prefix="archive-publish-",dir=state) as tmp:
        env={**os.environ,"GIT_INDEX_FILE":str(Path(tmp)/"index"),"GIT_TERMINAL_PROMPT":"0","GIT_OPTIONAL_LOCKS":"0"}
        def g(*args,input=None):
            return subprocess.check_output(["git","-C",str(repo),*args],input=input,env=env,stderr=subprocess.DEVNULL,timeout=90).decode().strip()
        g("read-tree",SEALED)
        for path,data in ((portal,pdoc),(manifest,mdoc)):
            oid=g("hash-object","-w","--stdin",input=data)
            g("update-index","--add","--cacheinfo",f"100644,{oid},{path}")
        commit=g("commit-tree",g("write-tree"),"-p",PUBLIC,"-m","Restore verified MVC answer from existing local custody")
        if set(g("diff-tree","--no-commit-id","--name-only","-r",PUBLIC,commit).splitlines())!={rawpath,sidecar,portal,manifest}:
            raise ValueError("publication-diff-not-exact")
        if git(repo,"rev-parse","HEAD").stdout.decode().strip()!=LOCAL or git(repo,"status","--porcelain=v1","--untracked-files=normal").stdout:
            raise ValueError("local-worktree-drift")
        if git(repo,"ls-remote","--exit-code",URL,"refs/heads/main",timeout=30).stdout.decode().split()[0]!=PUBLIC:
            raise ValueError("public-main-advanced")
        git(repo,"push","--quiet","origin",commit+":refs/heads/main",timeout=60)
        remote=git(repo,"ls-remote","--exit-code",URL,"refs/heads/main",timeout=30).stdout.decode().split()[0]
        if remote!=commit:
            # A successor can arrive immediately. Confirm commit reachability by
            # a later check rather than claim exact tip.
            raise ValueError("publication-tip-needs-verification")
    print(json.dumps({"stage":"verified-archive-record-published","publicRevision":commit,"priorRevision":PUBLIC,
        "txid":TXID,"height":HEIGHT,"ordinal":ordinal,"wireSha256":WIRE_SHA,"nativeIdentityVerified":True,
        "inventoryMerkleVerified":True,"portalRecords":len(rows),"recordKind":decoded.get("kind"),
        "providerRequests":0,"localHistoryPreserved":True,"activeCheckoutChanged":False},sort_keys=True),flush=True)


if __name__=="__main__":
    try:run(Path(sys.argv[1]).resolve(strict=True),Path(sys.argv[2]).resolve(strict=True))
    except (ValueError,OSError,subprocess.SubprocessError,KeyError,TypeError) as e:
        reason=str(e) if type(e)==ValueError and re.fullmatch(r"[a-z-]{3,80}",str(e)) else type(e).__name__
        print(json.dumps({"stage":"promotion-blocked","reason":reason}),flush=True);sys.exit(1)
