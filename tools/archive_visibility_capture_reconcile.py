"""Reconcile only independently verified MVC partial capture inventories.

All transaction custody must already match public byte-for-byte. Only locally
added archive.json with the FileProxy partial capture schema is eligible. Never
publish local history, replace another writer's inventory, or reset a checkout.
"""
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile

from archive_visibility_reconcile import git, tree, URL, SHA
from archive_visibility_sync import current_tip
from archive_v2_pages import coordinates


class CaptureReconcileBlocked(ValueError):
    pass


def unique_json(raw):
    def pairs(items):
        result=dict(items)
        if len(result)!=len(items):raise CaptureReconcileBlocked("duplicate-metadata-key")
        return result
    return json.loads(raw,object_pairs_hook=pairs)


def merkle_root(ids):
    if not isinstance(ids,list) or not ids or len(ids)>100000 or not all(isinstance(x,str) and re.fullmatch(r"[0-9a-f]{64}",x) for x in ids) or len(set(ids))!=len(ids):
        raise CaptureReconcileBlocked("invalid-consensus-inventory")
    level=[bytes.fromhex(x)[::-1] for x in ids]
    while len(level)>1:
        if len(level)%2:level.append(level[-1])
        level=[hashlib.sha256(hashlib.sha256(level[i]+level[i+1]).digest()).digest() for i in range(0,len(level),2)]
    return level[0][::-1].hex()


def bounded_doc(repo,rev,path,limit=2*1024*1024):
    spec=rev+":"+path
    if int(git(repo,"cat-file","-s",spec).stdout)>limit:raise CaptureReconcileBlocked("capture-metadata-too-large")
    return unique_json(git(repo,"show",spec).stdout)


def plan(repo,local,public,a,b,guard):
    if set(a)-set(b) or any(a[p]!=b[p] for p in a):raise CaptureReconcileBlocked("local-native-custody-not-public")
    bases=git(repo,"merge-base","--all",local,public).stdout.decode().split()
    if len(bases)!=1:raise CaptureReconcileBlocked("ambiguous-capture-ancestor")
    changed=git(repo,"diff","--name-only","--no-renames","-z",bases[0],local).stdout.split(b"\0")
    paths=[p.decode("utf-8","strict") for p in changed if p]
    if not paths or len(paths)>20:raise CaptureReconcileBlocked("unsupported-local-change-count")
    additions={}
    for rel in paths:
        coord=coordinates(rel)
        if not coord or coord[0]!="mvc" or coord[2] is not None or coord[3]!="archive.json":
            raise CaptureReconcileBlocked("local-noncapture-change")
        height=coord[1];parent=str(Path(rel).parent)
        entry=git(repo,"ls-tree",local,"--",rel).stdout.decode().split()
        if len(entry)!=4 or entry[:2]!=["100644","blob"] or entry[3]!=rel:raise CaptureReconcileBlocked("unsafe-capture-metadata")
        oid=entry[2]
        capture=bounded_doc(repo,local,rel,64*1024)
        if not isinstance(capture,dict) or set(capture)!={"schema","coin","chainId","height","blockTime","archiveYear","captures"} or capture["schema"]!="chisel-block-captures-v1" or capture["coin"]!="mvc" or capture["chainId"] is not None or capture["height"]!=height or str(capture["archiveYear"])!="2026":
            raise CaptureReconcileBlocked("capture-identity-mismatch")
        entries=capture["captures"]
        if not isinstance(entries,dict) or not 1<=len(entries)<=100:raise CaptureReconcileBlocked("capture-count-invalid")
        block=bounded_doc(repo,public,parent+"/block.json")
        ids=block.get("txids")
        if block.get("schema")!="chisel-block-inventory-v1" or block.get("coin")!="mvc" or block.get("height")!=height or block.get("blockTime")!=capture["blockTime"] or block.get("ordering")!="consensus" or block.get("transactionCount")!=len(ids or []) or merkle_root(ids)!=block.get("merkleRoot"):
            raise CaptureReconcileBlocked("capture-consensus-mismatch")
        for txid,desc in entries.items():
            if txid not in ids or not isinstance(desc,dict) or set(desc)!={"path","format","verification"} or desc["format"]!="native" or desc["verification"]!="txid-and-provider-merkle" or desc["path"]!=f"{parent}/{txid}.tx":raise CaptureReconcileBlocked("capture-entry-mismatch")
            guard(txid)
            raw=desc["path"];side=raw.removesuffix(".tx")+".meta.json"
            if raw not in a or side not in a or a[raw]!=b.get(raw) or a[side]!=b.get(side):raise CaptureReconcileBlocked("capture-raw-not-public")
            meta=bounded_doc(repo,public,side,64*1024)
            if meta.get("txid")!=txid or meta.get("coin")!="mvc" or meta.get("blockHeight")!=height or meta.get("blockTime")!=capture["blockTime"] or meta.get("blockHash")!=block.get("blockHash") or meta.get("blockOrdinal")!=ids.index(txid) or meta.get("txidVerified") is not True:
                raise CaptureReconcileBlocked("capture-sidecar-mismatch")
        existing=git(repo,"rev-parse","--verify",public+":"+rel,check=False)
        if existing.returncode==0:
            if existing.stdout.decode().strip()!=oid:
                # A capture-only divergence can also be two independently
                # published metadata selections referring to the same already
                # public native custody. Reuse the stricter native-reconcile
                # inventory union, never replace one writer's list with another.
                from archive_visibility_native_reconcile import (
                    checked_block, checked_inventory, checked_entry,
                    committed_blob, inventory_union)
                block_path=parent+"/block.json"
                if committed_blob(repo,local,block_path)!=committed_blob(repo,public,block_path):
                    raise CaptureReconcileBlocked("existing-block-inventory-differs")
                ids=checked_block(block,height)
                for txid,desc in checked_inventory(capture,height,block).items():
                    checked_entry(repo,local,a,parent,height,block,ids,txid,desc,guard)
                public_capture=bounded_doc(repo,public,rel,64*1024)
                if committed_blob(repo,public,rel)!=existing.stdout.decode().strip():
                    raise CaptureReconcileBlocked("unsafe-public-capture-metadata")
                merged=inventory_union(repo,public,rel,capture,public_capture,b,block,ids,guard)
                if merged:additions[rel]=merged
        else:additions[rel]=oid
    return paths,additions


def publish(repo,public,additions):
    if not additions:return public
    with tempfile.TemporaryDirectory(prefix="visibility-capture-index-") as td:
        env={**os.environ,"GIT_INDEX_FILE":str(Path(td)/"index"),"GIT_TERMINAL_PROMPT":"0"}
        def g(*args):
            return subprocess.check_output(["git","-C",str(repo),*args],env=env,stderr=subprocess.DEVNULL,timeout=120).decode().strip()
        g("read-tree",public)
        for path,oid in additions.items():g("update-index","--add","--cacheinfo",f"100644,{oid},{path}")
        candidate=g("commit-tree",g("write-tree"),"-p",public,"-m","Reconcile verified MVC capture custody and catalog")
        actual=set(g("diff-tree","--no-commit-id","--name-only","-r",public,candidate).splitlines())
        if actual!=set(additions):raise CaptureReconcileBlocked("unexpected-inventory-candidate-diff")
        if current_tip(repo)!=public:raise CaptureReconcileBlocked("public-main-advanced")
        git(repo,"push","--quiet","origin",candidate+":refs/heads/main",timeout=120)
        if current_tip(repo)!=candidate:raise CaptureReconcileBlocked("public-main-advanced-after-capture-publish")
        return candidate


def switch_preserving_history(repo,local,target,assert_clean):
    assert_clean(repo,local)
    saved="archive-visibility-saved-"+local[:12];tmp="archive-visibility-target-"+target[:12]
    for name in (saved,tmp):
        if git(repo,"show-ref","--verify",f"refs/heads/{name}",check=False).returncode==0:raise CaptureReconcileBlocked("capture-backup-branch-exists")
    git(repo,"branch",tmp,target)
    # Never delete or rewrite old main: retain its exact local history in one
    # private branch inside the same repository, no extra active checkout.
    git(repo,"-c","core.hooksPath=/dev/null","switch","--no-overwrite-ignore",tmp,timeout=300)
    git(repo,"branch","-m","main",saved)
    try:git(repo,"branch","-m",tmp,"main")
    except BaseException:
        git(repo,"branch","-m",saved,"main");raise
    assert_clean(repo,target)
    if git(repo,"rev-parse",saved).stdout.decode().strip()!=local:raise CaptureReconcileBlocked("capture-backup-ref-mismatch")
