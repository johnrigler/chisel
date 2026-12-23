"""Reconcile bounded FileProxy MVC native captures against concurrent public writes.

Validate the native/sidecar pair plus stored consensus inventory; preserve local
history privately, merge only exact admitted custody and regenerate ordinary
Portal/weekly indexes atop the current public parent. No provider calls.
"""
from datetime import datetime, timezone
from pathlib import Path
import json
import re
import tempfile

from archive_visibility_capture_reconcile import (CaptureReconcileBlocked as Blocked,
    bounded_doc, merkle_root, unique_json)
from archive_visibility_reconcile import git
from archive_v2_pages import coordinates
from archive_weekly import prepare

PORTAL="data/index/portal.index.json"
MANIFEST="data/manifest.json"
SOURCE="https://api.microvisionchain.com/open-api-mvc"
SIDE_FIELDS={"schema","coin","txid","txidAlgorithm","txidVerified","wireSha256","size","version",
             "blockHash","blockHeight","blockOrdinal","blockTime","selectionReasons","source","verification"}
BLOCK_FIELDS={"schema","coin","height","blockHash","blockTime","calendarYear","isoWeek","transactionCount",
              "merkleRoot","ordering","source","txids"}
CAPTURE_FIELDS={"schema","coin","chainId","height","blockTime","archiveYear","captures"}


def committed_blob(repo,revision,path,required=True):
    entry=git(repo,"ls-tree",revision,"--",path).stdout.decode().split()
    if not entry and not required:return None
    if len(entry)!=4 or entry[:2]!=["100644","blob"] or entry[3]!=path:raise Blocked("unsafe-capture-blob")
    return entry[2]


def changed_paths(repo,local,public):
    bases=git(repo,"merge-base","--all",local,public).stdout.decode().split()
    if len(bases)!=1:raise Blocked("ambiguous-capture-ancestor")
    return bases[0],{p.decode("utf-8","strict") for p in git(repo,"diff","--name-only","--no-renames","-z",bases[0],local).stdout.split(b"\0") if p}


def checked_block(block,height):
    if not isinstance(block,dict) or set(block)!=BLOCK_FIELDS or block["schema"]!="chisel-block-inventory-v1" or block["coin"]!="mvc" or block["height"]!=height or block["ordering"]!="consensus" or block["source"]!=SOURCE or not isinstance(block["blockHash"],str) or not re.fullmatch(r"[0-9a-f]{64}",block["blockHash"]):
        raise Blocked("new-block-inventory-identity")
    stamp=block["blockTime"]
    if type(stamp) is not int or datetime.fromtimestamp(stamp,timezone.utc).year!=2026 or str(block["calendarYear"])!="2026":
        raise Blocked("new-block-inventory-year")
    iso=datetime.fromtimestamp(stamp,timezone.utc).isocalendar()
    if block["isoWeek"]!=f"{iso.year:04d}-W{iso.week:02d}":raise Blocked("new-block-inventory-week")
    ids=block["txids"]
    if merkle_root(ids)!=block["merkleRoot"] or block["transactionCount"]!=len(ids):
        raise Blocked("new-block-inventory-merkle")
    return ids


def row_id(row):
    # EVM identities must include chain ID. Use the actual canonical root
    # coordinate rather than treating an address/txid as global across chains.
    if not isinstance(row,dict) or not isinstance(row.get("rawPath"),str):raise Blocked("invalid-catalog-row")
    c=coordinates(row.get("rawPath",""))
    if not c or not c[2] or c[3] not in ("tx","json") or str(row.get("txid","")).lower().removeprefix("0x")!=c[2]:
        raise Blocked("catalog-coordinate-mismatch")
    if row.get("archivePathBase")!="root":raise Blocked("catalog-pathbase-mismatch")
    return c[0],c[2]


def catalog(repo,rev):
    data=unique_json(git(repo,"show",rev+":"+PORTAL,timeout=120).stdout)
    manifest=bounded_doc(repo,rev,MANIFEST,64*1024)
    rows=data.get("transactions")
    if not isinstance(rows,list) or manifest.get("records")!=len(rows):raise Blocked("manifest-count-mismatch")
    index={}
    for row in rows:
        k=row_id(row)
        if k in index:raise Blocked("duplicate-catalog-row")
        index[k]=row
    return data,manifest,index


def validate_derived_local(repo,base,local,verified):
    old,old_meta,old_rows=catalog(repo,base)
    current,current_meta,current_rows=catalog(repo,local)
    if {k:v for k,v in old.items() if k!="transactions"}!={k:v for k,v in current.items() if k!="transactions"} or {k:v for k,v in old_meta.items() if k!="records"}!={k:v for k,v in current_meta.items() if k!="records"}:
        raise Blocked("local-noncapture-catalog-metadata")
    if set(old_rows)-set(current_rows):raise Blocked("local-catalog-row-removed")
    for key,row in current_rows.items():
        if old_rows.get(key)==row:continue
        if key not in verified or key in old_rows:raise Blocked("local-unrelated-catalog-change")
        raw,meta=verified[key]
        summary=row.get("summary")
        if row.get("coin")!="mvc" or row.get("rawPath")!=raw or row.get("sourceId")!="mvc" or row.get("ticker")!="SPACE" or row.get("streamLabel")!="SPACE archive" or set(row)-{"coin","txid","sourceId","ticker","rawPath","archivePathBase","archiveYear","streamLabel","summary"} or not isinstance(summary,dict) or set(summary)-{"coin","txid","ticker","blockHeight","blockTime","transactionBytes","title"} or summary.get("txid")!=key[1] or summary.get("coin")!="mvc" or summary.get("ticker")!="SPACE" or summary.get("blockHeight")!=meta["blockHeight"] or summary.get("blockTime")!=meta["blockTime"] or summary.get("transactionBytes")!=meta["size"] or summary.get("title")!="SPACE transaction":
            raise Blocked("local-capture-catalog-row-not-generated")
    if not all(k in current_rows for k in verified):raise Blocked("local-capture-row-missing")


def row_from_transform(raw,meta,decoded):
    txid=meta["txid"];kind=decoded.get("kind")
    if decoded.get("schema")!="chisel-transform-v1" or decoded.get("coin")!="mvc" or decoded.get("txid")!=txid:
        raise Blocked("native-mvc-transform-identity")
    summary={"coin":"mvc","ticker":"SPACE","txid":txid,"blockHeight":meta["blockHeight"],
             "blockTime":meta["blockTime"],"transactionBytes":meta["size"],
             "recordKind":kind if kind in {"text","json","yaml","code","image","file","encrypted","unknown"} else "unknown",
             "archiveRepresentation":"native","transformRevision":"shared-protocol-v3"}
    title=decoded.get("title")
    if isinstance(title,str) and title:summary["title"]=title[:120]
    text=decoded.get("text")
    if isinstance(text,str) and text:summary["opReturnText"]=text[:16384]
    rt=decoded.get("recordType")
    if isinstance(rt,dict) and isinstance(rt.get("id"),str) and isinstance(rt.get("name"),str):
        summary["recordType"]={"id":rt["id"][:128],"name":rt["name"][:256]}
    files=[]
    for f in (decoded.get("files") or [])[:32]:
        if not isinstance(f,dict):continue
        descriptor={}
        for k in ("output","part","bytes","complete","encrypted","mime","protocol","protocolLabel","name","path","operation","version"):
            v=f.get(k)
            if isinstance(v,str):descriptor[k]=v[:256]
            elif isinstance(v,(bool,int)):descriptor[k]=v
        if descriptor:files.append(descriptor)
    if files:summary["files"]=files
    return {"coin":"mvc","ticker":"SPACE","sourceId":"mvc","txid":txid,"rawPath":raw,
            "archivePathBase":"root","archiveYear":2026,"streamLabel":"SPACE archive","summary":summary}


def checked_inventory(inv,height,block):
    if not isinstance(inv,dict) or set(inv)!=CAPTURE_FIELDS or inv["schema"]!="chisel-block-captures-v1" or inv["coin"]!="mvc" or inv["height"]!=height or inv["chainId"] is not None or str(inv["archiveYear"])!="2026" or inv["blockTime"]!=block["blockTime"]:
        raise Blocked("native-capture-inventory-identity")
    listed=inv["captures"]
    if not isinstance(listed,dict) or not 1<=len(listed)<=100:raise Blocked("invalid-native-capture-inventory")
    return listed


def checked_entry(repo,rev,paths,parent,height,block,ids,txid,desc,guard):
    if txid not in ids or not isinstance(desc,dict) or set(desc)!={"path","format","verification"} or desc["path"]!=f"{parent}/{txid}.tx" or desc["format"]!="native" or desc["verification"]!="txid-and-provider-merkle":
        raise Blocked("native-capture-entry-identity")
    raw=desc["path"];side=raw.removesuffix(".tx")+".meta.json"
    guard(txid)
    if raw not in paths or side not in paths:raise Blocked("native-capture-file-missing")
    if committed_blob(repo,rev,raw)!=paths[raw] or committed_blob(repo,rev,side)!=paths[side]:
        raise Blocked("native-capture-storage-mismatch")
    meta=bounded_doc(repo,rev,side,64*1024)
    reasons=meta.get("selectionReasons",[])
    if set(meta)-SIDE_FIELDS or meta.get("schema")!="chisel-native-transaction-v1" or meta.get("coin")!="mvc" or meta.get("txid")!=txid or meta.get("txidVerified") is not True or meta.get("txidAlgorithm") not in ("sha256d","mvc-metatxid") or not isinstance(meta.get("wireSha256"),str) or not re.fullmatch(r"[a-f0-9]{64}",meta["wireSha256"]) or type(meta.get("size")) is not int or meta["size"]<=0 or type(meta.get("version")) is not int or meta.get("blockHeight")!=height or meta.get("blockHash")!=block["blockHash"] or meta.get("blockTime")!=block["blockTime"] or meta.get("blockOrdinal")!=ids.index(txid) or meta.get("source")!=SOURCE or not isinstance(reasons,list) or any(not isinstance(v,str) or not re.fullmatch(r"[a-z0-9-]{1,64}",v) for v in reasons) or meta.get("verification","txid-and-provider-merkle")!="txid-and-provider-merkle":
        raise Blocked("native-capture-sidecar-identity")
    return raw,side,meta


def inventory_union(repo,public,inv_path,local_inv,public_inv,b,block,ids,guard):
    """Only union independently verified captures of the same consensus block.

    Public raw custody is already immutable; verify every public inventory
    entry against its exact committed pair and consensus sidecar, not local
    guesses. Preserve public metadata formatting when the union is unchanged.
    """
    parent=str(Path(inv_path).parent);height=block["height"]
    local_entries=checked_inventory(local_inv,height,block)
    public_entries=checked_inventory(public_inv,height,block)
    for txid,desc in public_entries.items():
        checked_entry(repo,public,b,parent,height,block,ids,txid,desc,guard)
        if txid in local_entries and local_entries[txid]!=desc:
            raise Blocked("public-capture-entry-conflict")
    combined={**public_entries,**local_entries}
    if len(combined)>100:raise Blocked("capture-union-count-invalid")
    if combined==public_entries:return None
    import subprocess
    payload=(json.dumps({**public_inv,"captures":combined},sort_keys=True,indent=2)+"\n").encode()
    if len(payload)>64*1024:raise Blocked("capture-union-too-large")
    actual=subprocess.check_output(["git","-C",str(repo),"hash-object","-w","--stdin"],input=payload,stderr=subprocess.DEVNULL,timeout=120).decode().strip()
    return actual


def plan_native(repo,local,public,a,b,guard,verify_native):
    # All overlapping raw/native/sidecar blobs must remain immutable. Only
    # added FileProxy MVC captures (at most 8) may be recovered automatically.
    if any(a[p]!=b[p] for p in a.keys()&b.keys()):raise Blocked("native-capture-overlap-conflict")
    base,changes=changed_paths(repo,local,public)
    canonical=changes-{PORTAL,MANIFEST}
    if not canonical or len(canonical)>40:raise Blocked("unsupported-native-capture-change-count")
    details={}
    for rel in canonical:
        c=coordinates(rel)
        if not c or c[0]!="mvc" or c[3] not in ("archive.json","block.json","tx","meta.json"):
            raise Blocked("local-noncapture-change")
        details[rel]=c
    native_paths={rel for rel,c in details.items() if c[3]=="tx"}
    if not native_paths or len(native_paths)>8:raise Blocked("unsupported-native-capture-count")
    # Every local extra raw path must be in the bounded checked diff.
    if not set(a)-set(b)<=canonical:raise Blocked("unaccounted-local-custody")
    expected_pairs=set()
    for raw in native_paths:
        expected_pairs|={raw,raw.removesuffix(".tx")+".meta.json"}
    if expected_pairs!=set(rel for rel,c in details.items() if c[3] in ("tx","meta.json")):raise Blocked("native-capture-pair-required")
    captures={str(Path(raw).parent)+"/archive.json" for raw in native_paths}
    blocks={str(Path(raw).parent)+"/block.json" for raw in native_paths}
    if not captures<=canonical or not canonical<=expected_pairs|captures|blocks:raise Blocked("native-capture-block-scope")
    additions={};verified={};decoded_rows={}
    for inv_path in captures:
        parent=str(Path(inv_path).parent);height=details[inv_path][1]
        block_path=parent+"/block.json"
        # Block inventory can already be public; if so the local and public
        # exact blob must agree. No rewrites of an established inventory.
        block_oid=committed_blob(repo,local,block_path)
        public_block_oid=committed_blob(repo,public,block_path,False)
        if public_block_oid and block_oid!=public_block_oid:raise Blocked("existing-block-inventory-differs")
        block=bounded_doc(repo,local,block_path);ids=checked_block(block,height)
        inv=bounded_doc(repo,local,inv_path,64*1024)
        listed=checked_inventory(inv,height,block)
        for txid,desc in listed.items():
            raw,side,meta=checked_entry(repo,local,a,parent,height,block,ids,txid,desc,guard)
            if raw not in native_paths and (a[raw]!=b.get(raw) or a[side]!=b.get(side)):raise Blocked("native-capture-nonlocal-pair")
            if raw in native_paths:
                decoded=verify_native(raw,meta)
                key=("mvc",txid);verified[key]=(raw,meta)
                decoded_rows[key]=row_from_transform(raw,meta,decoded)
        for rel in (inv_path,block_path):
            oid=committed_blob(repo,local,rel);existing=committed_blob(repo,public,rel,False)
            if existing and existing!=oid:
                if rel!=inv_path:raise Blocked("public-capture-metadata-differs")
                public_inv=bounded_doc(repo,public,rel,64*1024)
                merged=inventory_union(repo,public,rel,inv,public_inv,b,block,ids,guard)
                if merged:additions[rel]=merged
            elif not existing:
                if rel not in canonical:raise Blocked("unrecorded-block-inventory-change")
                additions[rel]=oid
    if {r for r,_ in verified.values()}!=native_paths:raise Blocked("native-capture-not-in-inventory")
    for rel in expected_pairs:
        if rel not in a:raise Blocked("native-capture-pair-missing")
        if rel not in b:additions[rel]=committed_blob(repo,local,rel)
    validate_derived_local(repo,base,local,verified)
    doc,manifest,public_rows=catalog(repo,public)
    new=[]
    for key,row in decoded_rows.items():
        if key in public_rows:
            if public_rows[key].get("rawPath")!=row["rawPath"]:raise Blocked("existing-public-capture-path")
        else:new.append(row)
    if new:
        doc["transactions"].extend(new);manifest["records"]=len(doc["transactions"])
        payload=(json.dumps(doc,ensure_ascii=False,separators=(",",":"))+"\n").encode()
        mp=(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n").encode()
        with tempfile.TemporaryDirectory(prefix="visibility-native-index-") as td:
            root=Path(td)/"chisel_2026";p=root/PORTAL;p.parent.mkdir(parents=True);p.write_bytes(payload)
            _,_,weekly,_=prepare(root)
            updates={PORTAL:payload,MANIFEST:mp,**{"data/"+k:v for k,v in weekly.items()}}
            for rel,data in updates.items():
                if rel not in (PORTAL,MANIFEST,"data/weekly.manifest.json") and not re.fullmatch(r"data/index/weekly/\d{4}-W\d{2}/[a-z0-9_-]+-\d{4}-[a-f0-9]{16}\.json",rel):raise Blocked("unexpected-native-derived-target")
                import hashlib
                oid=hashlib.sha1(f"blob {len(data)}\0".encode()+data).hexdigest()
                if committed_blob(repo,public,rel,False)==oid:continue
                # Only create the Git object; do not touch the worktree/index.
                import subprocess,os
                actual=subprocess.check_output(["git","-C",str(repo),"hash-object","-w","--stdin"],input=data,stderr=subprocess.DEVNULL,timeout=120).decode().strip()
                if actual!=oid:raise Blocked("native-derived-blob-mismatch")
                additions[rel]=oid
    return sorted(canonical),additions,len(native_paths),len(new)
