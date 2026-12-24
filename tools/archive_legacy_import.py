#!/usr/bin/env python3
"""Reconcile already-published 2026 LTC/RVN legacy JSON with root custody.

Pinned source, exact byte copies, no ledger provider requests. Use the existing
annual catalog and weekly generator; do not modify the active archive checkout.
"""
from collections import Counter
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import re
import struct
import subprocess
import sys
import tempfile

SOURCE="https://github.com/johnrigler/chisel_legacy.git"
SOURCE_REV="936540371bd635b319f99a56eb27d0f6f104d4dc"
CHAINS={"litecoin":"LTC","ravencoin":"RVN"}
CATALOG="data/index/portal.index.json"
MANIFEST="data/manifest.json"
CUSTODY="data/index/custody/"
HEX64=re.compile(r"[a-f0-9]{64}")
MAX_BYTES=256*1024

def compact(n):
    if not 0<=n<=0xffffffff: raise ValueError("count")
    return bytes([n]) if n<253 else (b"\xfd"+struct.pack("<H",n) if n<=65535 else b"\xfe"+struct.pack("<I",n))

def script(s):
    b=bytes.fromhex(s);return compact(len(b))+b

def hash_id(raw):
    return hashlib.sha256(hashlib.sha256(raw).digest()).digest()[::-1].hex()

def stripped_ltc(j):
    parts=[struct.pack("<i",j["version"]),compact(len(j["vin"]))]
    for v in j["vin"]:
        prev=bytes.fromhex(v["txid"])
        if len(prev)!=32:raise ValueError("prevout")
        parts += [prev[::-1],struct.pack("<I",v["vout"]),script(v["scriptsig"]),struct.pack("<I",v["sequence"])]
    parts += [compact(len(j["vout"]))]
    for v in j["vout"]:
        if type(v["value"]) is not int or v["value"]<0:raise ValueError("amount")
        parts += [struct.pack("<Q",v["value"]),script(v["scriptpubkey"])]
    return b"".join(parts+[struct.pack("<I",j["locktime"])])

def inspect_record(coin,name,raw):
    if coin not in CHAINS or not (0<len(raw)<=MAX_BYTES):raise ValueError("source-record-size")
    j=json.loads(raw);txid=j["txid"]
    if not HEX64.fullmatch(txid) or not name.endswith("-"+txid[:12]+".json"):raise ValueError("source-identity")
    if coin=="litecoin":
        st=j["status"];h=st["block_height"];stamp=st["block_time"];bh=st["block_hash"]
        if st["confirmed"] is not True or hash_id(stripped_ltc(j))!=txid:raise ValueError("ltc-identity")
        fee=sum(v["prevout"]["value"] for v in j["vin"])-sum(v["value"] for v in j["vout"])
        if fee!=j["fee"]:raise ValueError("ltc-fee")
        size=(j["weight"]+3)//4
    else:
        h=j["height"];stamp=j["blocktime"];bh=j["blockhash"]
        b=bytes.fromhex(j["hex"])
        if j["confirmations"]<1 or hash_id(b)!=txid or len(b)!=j["size"]:raise ValueError("rvn-identity")
        fee=sum(v["valueSat"] for v in j["vin"])-sum(v["valueSat"] for v in j["vout"]);size=j["vsize"]
    if type(h) is not int or h<1 or type(stamp) is not int or datetime.fromtimestamp(stamp,timezone.utc).year!=2026 or not HEX64.fullmatch(bh):raise ValueError("source-block")
    if type(fee) is not int or fee<0 or type(size) is not int or size<1:raise ValueError("source-fee")
    relative=f"{coin}/{h//1000}/{h}/{txid}.json"
    ticker=CHAINS[coin]
    row={"coin":coin,"ticker":ticker,"txid":txid,"sourceId":coin,"rawPath":relative,"archivePathBase":"root","archiveYear":2026,"streamLabel":ticker+" archive","summary":{"coin":coin,"ticker":ticker,"txid":txid,"blockTime":stamp,"blockHeight":h,"transactionBytes":j["size"],"feeAtomic":fee,"virtualBytes":size,"feeRateAtomicPerVbyte":fee/size,"title":ticker+" transaction","source":"chisel_legacy","sourceRevision":SOURCE_REV}}
    return relative,row

def read_legacy(legacy,guard=lambda txid:None):
    out={};rows=[]
    for coin in CHAINS:
        for p in sorted((legacy/"transactions"/coin).glob("*.json")):
            if p.is_symlink() or not p.is_file():raise ValueError("unsafe-source")
            data=p.read_bytes();path,row=inspect_record(coin,p.name,data)
            guard(row["txid"])
            if path in out or any(x["txid"]==row["txid"] and x["coin"]==coin for x in rows):raise ValueError("duplicate-source")
            out[path]=data;rows.append(row)
    if Counter(r["coin"] for r in rows)!=Counter({"litecoin":99,"ravencoin":56}):raise ValueError("source-count")
    return out,rows

def classify(core,rows,raw):
    runner=core/"tools/chisel-transform-runner.cjs"
    kinds=Counter()
    for row in rows:
        p=subprocess.run(["node",str(runner),row["coin"]],input=raw[row["rawPath"]],capture_output=True,check=True,timeout=15)
        d=json.loads(p.stdout)
        if d.get("schema")!="chisel-transform-v1" or d.get("coin")!=row["coin"] or d.get("txid")!=row["txid"]:raise ValueError("transform-identity")
        s=row["summary"]
        k=d.get("kind")
        if isinstance(k,str):s["recordKind"]=k;kinds[k]+=1
        title=d.get("title");text=d.get("text")
        if isinstance(title,str) and title:s["title"]=title[:120]
        if isinstance(text,str) and text:s["opReturnText"]=text[:16384]
        s["transformRevision"]="shared-protocol-v3"
    return kinds

def encode(d):
    return (json.dumps(d,ensure_ascii=False,separators=(",",":"))+"\n").encode()

def oid(b):return hashlib.sha1(f"blob {len(b)}\0".encode()+b).hexdigest()

def merge_catalog(doc,manifest,rows):
    allrows=doc["transactions"]
    if manifest["records"]!=len(allrows):raise ValueError("portal-count")
    existing={(r.get("coin"),r.get("txid")):r for r in allrows}
    new=[]
    for row in rows:
        k=(row["coin"],row["txid"])
        if k in existing:
            if existing[k]["rawPath"]!=row["rawPath"]:raise ValueError("existing-row-path")
        else:
            new.append(row);existing[k]=row
    allrows.extend(new);manifest["records"]=len(allrows)
    return new

def merge_custody(manifest,shards,rows):
    if manifest.get("schema")!="chisel-custody-v1" or manifest.get("year")!=2026 or manifest.get("pathBase")!="root":raise ValueError("custody-manifest")
    added=0
    for r in rows:
        prefix=r["txid"][:2];s=shards[prefix]
        if s.get("prefix")!=prefix or s.get("year")!=2026 or s.get("pathBase")!="root":raise ValueError("custody-shard")
        old=[x for x in s["records"] if (x["coin"],x["txid"])==(r["coin"],r["txid"])]
        if old:
            if len(old)!=1 or r["rawPath"] not in old[0]["paths"]:raise ValueError("existing-custody-path")
        else:
            s["records"].append({"coin":r["coin"],"txid":r["txid"],"paths":[r["rawPath"]],"archivePathBase":"root"})
            s["records"].sort(key=lambda x:(x["coin"],x.get("chainId",0),x["txid"]))
            added+=1
    manifest["records"]+=added;manifest["files"]+=added
    return added

def publish(core,state):
    from archive_visibility_reconcile import git,tree,URL
    from archive_visibility_publish_classified import revision_tip,git_tree
    from archive_weekly import prepare
    fp=(Path.home()/"mnt/fileProxy").resolve(strict=True);sys.path.insert(0,str(fp))
    from fileproxy.core import load_config,roots_from
    from fileproxy.archive_audit import archive_year
    from fileproxy.archive_paths import detect_layout
    from fileproxy.content_guard import require_available
    roots=[v for n,v in roots_from(load_config()).items() if archive_year(n,v)=="2026"]
    if len(roots)!=1:raise ValueError("ambiguous-root")
    repo=detect_layout(roots[0]).repo
    for opt in ((),("--push",)):
        origin=git(repo,"remote","get-url",*opt,"origin").stdout.decode().strip()
        if origin not in (URL,URL.removesuffix(".git"),"git@github.com:johnrigler/chisel_2026","git@github.com:johnrigler/chisel_2026.git"):raise ValueError("archive-origin")
    with tempfile.TemporaryDirectory(prefix="legacy-2026-import-",dir=state) as t:
        tmp=Path(t);legacy=tmp/"legacy"
        subprocess.run(["git","clone","--depth=1","--filter=blob:none","--sparse",SOURCE,str(legacy)],capture_output=True,check=True,timeout=85)
        if git(legacy,"rev-parse","HEAD").stdout.decode().strip()!=SOURCE_REV:raise ValueError("legacy-revision-drift")
        git(legacy,"sparse-checkout","set","transactions/litecoin","transactions/ravencoin",timeout=85)
        raw,rows=read_legacy(legacy,require_available)
        kinds=classify(core,rows,raw)
        rev=revision_tip(repo)
        git(repo,"fetch","--no-tags","--no-write-fetch-head",URL,rev,timeout=130)
        custody_paths,_=tree(repo,rev)
        ids={}
        for p in custody_paths:
            if p.split("/")[0] not in CHAINS or not p.endswith((".json",".tx")) or p.endswith(".meta.json"):continue
            k=(p.split("/")[0],p.split("/")[-1].split(".")[0])
            if k in ids:raise ValueError("duplicate-active-custody")
            ids[k]=p
        def show(p):return json.loads(git(repo,"show",rev+":"+p,timeout=90).stdout)
        updates={};existing=0
        for row in rows:
            p=row["rawPath"];old=ids.get((row["coin"],row["txid"]))
            if old is not None:
                if old!=p or custody_paths[p]!=oid(raw[p]):raise ValueError("existing-raw-conflict")
                existing+=1
            else:updates[p]=raw[p]
        newraw=len(updates)
        doc=show(CATALOG);manifest=show(MANIFEST)
        new=merge_catalog(doc,manifest,rows)
        cm=show(CUSTODY+"manifest.json")
        shards={p:show(CUSTODY+p+".json") for p in sorted({r["txid"][:2] for r in rows})}
        added=merge_custody(cm,shards,rows)
        if added!=newraw:raise ValueError("custody-count-drift")
        d=tmp/"chisel_2026";p=d/CATALOG;p.parent.mkdir(parents=True);p.write_bytes(encode(doc))
        _,_,weekly,_=prepare(d)
        updates.update({CATALOG:encode(doc),MANIFEST:encode(manifest),CUSTODY+"manifest.json":encode(cm)})
        updates.update({CUSTODY+k+".json":encode(v) for k,v in shards.items()})
        updates.update({"data/"+p:b for p,b in weekly.items()})
        prev=git_tree(repo,rev,"data");prev.update(custody_paths)
        env={**os.environ,"GIT_INDEX_FILE":str(tmp/"index"),"GIT_OPTIONAL_LOCKS":"0","GIT_TERMINAL_PROMPT":"0"}
        def g(*args,input=None):
            return subprocess.check_output(["git","-C",str(repo),*args],input=input,env=env,stderr=subprocess.DEVNULL,timeout=120).decode().strip()
        g("read-tree",rev);changed=[]
        for p,b in updates.items():
            if prev.get(p)==oid(b):continue
            if p not in raw and p not in (CATALOG,MANIFEST,CUSTODY+"manifest.json","data/weekly.manifest.json") and not re.fullmatch(r"data/index/(?:custody/[0-9a-f]{2}\.json|weekly/\d{4}-W\d{2}/[a-z0-9_-]+-\d{4}-[0-9a-f]{16}\.json)",p):raise ValueError("unexpected-target")
            h=g("hash-object","-w","--stdin",input=b)
            if h!=oid(b):raise ValueError("blob-hash")
            g("update-index","--add","--cacheinfo",f"100644,{h},{p}");changed.append(p)
        if changed:
            commit=g("commit-tree",g("write-tree"),"-p",rev,"-m","Reconcile 155 verified legacy LTC and RVN records")
            if set(g("diff-tree","--no-commit-id","--name-only","-r",rev,commit).splitlines())!=set(changed):raise ValueError("unexpected-diff")
            if revision_tip(repo)!=rev:raise ValueError("public-main-advanced")
            git(repo,"push","--quiet","origin",commit+":refs/heads/main",timeout=120)
            live=revision_tip(repo)
            if live!=commit:
                git(repo,"fetch","--no-tags","--no-write-fetch-head",URL,live,timeout=100)
                if git(repo,"merge-base","--is-ancestor",commit,live,check=False).returncode:raise ValueError("publication-not-verified")
        else:commit=rev
        print(json.dumps({"stage":"legacy-2026-published","sourceRevision":SOURCE_REV,"publicRevision":commit,"nativeJsonAdded":newraw,"existingExact":existing,"newPortalRows":len(new),"portalRecords":len(doc["transactions"]),"counts":dict(Counter(r["coin"] for r in rows)),"kindCounts":dict(kinds),"providerRequests":0,"activeCheckoutChanged":False},sort_keys=True),flush=True)

if __name__=="__main__":
    try:
        if sys.argv[1]=="--validate":
            raw,rows=read_legacy(Path(sys.argv[2]));kinds=classify(Path(sys.argv[3]),rows,raw)
            print(json.dumps({"validated":len(rows),"kinds":dict(kinds),"years":[2026]}))
        else:publish(Path(sys.argv[1]).resolve(strict=True),Path(sys.argv[2]).resolve(strict=True))
    except (ValueError,KeyError,TypeError,OSError,subprocess.SubprocessError,struct.error) as e:
        reason=str(e) if type(e)==ValueError and re.fullmatch(r"[a-z-]{3,80}",str(e)) else type(e).__name__
        print(json.dumps({"stage":"legacy-import-blocked","reason":reason}),flush=True);sys.exit(1)
