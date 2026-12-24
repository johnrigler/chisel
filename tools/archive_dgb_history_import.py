#!/usr/bin/env python3
"""Bounded historic DigiByte YouTube Thunderword import using exact address history.
Only GET address metadata/pages. Verify stripped transaction identity and marker
script independently; preserve the provider JSON fields and original witness.
Publish annual V2 data with the existing custody and weekly catalog contract,
without touching the active checkout. One private captured snapshot, no scan cron.
"""
from collections import Counter, defaultdict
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
import time
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from archive_legacy_import import (stripped_ltc, hash_id, encode, oid, classify,
                                   compact, script, CATALOG, MANIFEST, CUSTODY, HEX64)
from archive_visibility_reconcile import git, SHA
from archive_v2_pages import strict_marker, coordinates
from archive_weekly import prepare

BASE="https://digiexplorer.info/api"
ADDRESS="DBxYoUTUBEvCoMzzzzzzzzzzzzzzZ31xMU"
EXPECTED=33
# Pinned from locally verified provider records; independent of paging and capture time.
EXPECTED_SOURCE_SHA256="789e402d2173296e4ab26439e5bad8a93082c770cb868fcb604f945771b78f8c"
LIMIT=8*1024*1024
ALPHABET="123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
SNAPSHOT="dgb-youtube-history-v1.json"

def marker(address):
    n=0
    for c in address: n=n*58+ALPHABET.index(c)
    b=n.to_bytes((n.bit_length()+7)//8, "big")
    if len(b)!=25 or b[0]!=30 or hashlib.sha256(hashlib.sha256(b[:-4]).digest()).digest()[:4]!=b[-4:]:
        raise ValueError("marker-checksum")
    return "76a914"+b[1:-4].hex()+"88ac"
MARKER=marker(ADDRESS)

def inspect_record(j):
    # Esplora JSON uses integer atomic values and the exact script bytes. The
    # stripped serialization recomputes the native txid even with SegWit input.
    tid=j["txid"]; st=j["status"]; stamp=st["block_time"]; h=st["block_height"]; bh=st["block_hash"]
    if not HEX64.fullmatch(tid) or not HEX64.fullmatch(bh) or st["confirmed"] is not True:
        raise ValueError("unconfirmed-or-invalid-id")
    if type(h) is not int or h<1 or type(stamp) is not int or stamp<1:
        raise ValueError("invalid-block-metadata")
    year=datetime.fromtimestamp(stamp,timezone.utc).year
    if not 2019<=year<=2027: raise ValueError("unsupported-archive-year")
    vin=j["vin"]; vout=j["vout"]
    if not vin or not vout or any(v.get("is_coinbase") for v in vin):
        raise ValueError("unsupported-input-shape")
    if any(type(v["vout"]) is not int or type(v["sequence"]) is not int for v in vin):
        raise ValueError("invalid-input")
    stripped=stripped_ltc(j)
    if hash_id(stripped)!=tid: raise ValueError("txid-mismatch")
    matches=[v for v in vout if v["scriptpubkey"]==MARKER]
    claimed=[v for v in vout if v.get("scriptpubkey_address")==ADDRESS]
    if len(matches)!=1 or matches!=claimed or matches[0]["value"]<=0:
        raise ValueError("marker-script-mismatch")
    if any(type(v.get("prevout",{}).get("value")) is not int or v["prevout"]["value"]<0 for v in vin):
        raise ValueError("missing-input-value")
    fee=sum(v["prevout"]["value"] for v in vin)-sum(v["value"] for v in vout)
    if type(j["fee"]) is not int or fee!=j["fee"] or fee<0: raise ValueError("fee-mismatch")
    size=j["size"]; weight=j["weight"]
    if type(size) is not int or type(weight) is not int or size<len(stripped) or weight!=len(stripped)*3+size:
        raise ValueError("size-weight-mismatch")
    # Confirm all original witness bytes agree with declared size if present.
    witness=[v.get("witness",[]) for v in vin]
    if any(witness):
        extra=2+sum(len(compact(len(w)))+sum(len(script(x)) for x in w) for w in witness)
        if size!=len(stripped)+extra: raise ValueError("witness-size-mismatch")
    elif size!=len(stripped): raise ValueError("unavailable-witness")
    path=f"digibyte/{h//1000}/{h}/{tid}.json"
    row={"coin":"digibyte","ticker":"DGB","txid":tid,"sourceId":"digibyte",
         "rawPath":path,"archivePathBase":"root","archiveYear":year,
         "streamLabel":"DigiByte YouTube Thunderword",
         "summary":{"coin":"digibyte","ticker":"DGB","txid":tid,"blockTime":stamp,"blockHeight":h,
                    "transactionBytes":size,"virtualBytes":(weight+3)//4,"feeAtomic":fee,
                    "feeRateAtomicPerVbyte":fee/((weight+3)//4),"title":"DigiByte YouTube Thunderword",
                    "thunderword":ADDRESS,"discoveryTarget":"youtube.com","discoveryAddress":ADDRESS,
                    "source":BASE,"blockMetadataSource":"provider-confirmed-address-history",
                    "txidVerified":True}}
    return year,path,row,matches[0]["value"]

def source_fingerprint(snapshot):
    objects=[row for page in snapshot["pages"] for row in page]
    canonical=json.dumps(sorted(objects,key=lambda row:row["txid"]),ensure_ascii=False,sort_keys=True,separators=(",",":")).encode()
    return hashlib.sha256(canonical).hexdigest()

def check_snapshot(snapshot, expected=EXPECTED):
    if not isinstance(snapshot,dict) or snapshot.get("schema")!="chisel-dgb-address-history-v1" or snapshot.get("address")!=ADDRESS or snapshot.get("source")!=BASE:
        raise ValueError("snapshot-identity")
    stats=snapshot["addressStats"]
    if stats.get("address")!=ADDRESS: raise ValueError("provider-address-mismatch")
    chain=stats["chain_stats"];pool=stats["mempool_stats"]
    if chain["tx_count"]!=expected or chain["funded_txo_count"]!=expected or chain["spent_txo_count"]!=0 or pool["tx_count"]!=0:
        raise ValueError("address-count-drift")
    pages=snapshot["pages"]
    if not isinstance(pages,list) or len(pages)!=(expected+24)//25+1 or pages[-1]!=[]:
        raise ValueError("incomplete-pagination")
    raw={};rows=[];seen=set();total=0;previous=None
    for i,page in enumerate(pages[:-1]):
        if not isinstance(page,list) or len(page)!=min(25,expected-i*25):raise ValueError("address-page-size")
        for obj in page:
            year,path,row,value=inspect_record(obj)
            tid=row["txid"]; height=row["summary"]["blockHeight"]
            if tid in seen or (previous is not None and height>previous): raise ValueError("duplicate-or-out-of-order")
            seen.add(tid); previous=height;total+=value
            raw[path]=encode(obj);rows.append(row)
    if len(rows)!=expected or total!=chain["funded_txo_sum"]:raise ValueError("address-total-mismatch")
    if expected==EXPECTED and source_fingerprint(snapshot)!=EXPECTED_SOURCE_SHA256:raise ValueError("pinned-source-mismatch")
    return raw,rows

class API:
    def __init__(self,timeout=90,delay=3):
        self.deadline=time.monotonic()+timeout;self.delay=delay;self.requests=0
    def get(self,path):
        if self.requests>=4 or time.monotonic()+self.delay>=self.deadline:
            raise ValueError("capture-budget")
        if self.requests:time.sleep(self.delay)
        left=self.deadline-time.monotonic()
        if left<=0:raise ValueError("capture-budget")
        self.requests+=1
        try:
            with urlopen(Request(BASE+path,headers={"User-Agent":"Chisel-Historic-DGB/1","Accept":"application/json"}),
                         timeout=min(20,left)) as response:
                body=response.read(LIMIT+1)
        except HTTPError as e:
            if e.code==429:raise ValueError("provider-rate-limit") from e
            raise ValueError("provider-http-error") from e
        if len(body)>LIMIT:raise ValueError("oversize-response")
        return json.loads(body)

def capture(api):
    stem="/address/"+ADDRESS
    stats=api.get(stem)
    # Drift is not consent to extend the workload beyond the 33 historic rows.
    if stats.get("chain_stats",{}).get("tx_count")!=EXPECTED:
        raise ValueError("address-count-drift")
    pages=[];seen=set();cursor=None
    for _ in range(3):
        page=api.get(stem+"/txs" if cursor is None else stem+"/txs/chain/"+cursor)
        if not isinstance(page,list) or len(page)>25:raise ValueError("malformed-page")
        for row in page:
            _,_,r,_=inspect_record(row)
            if r["txid"] in seen:raise ValueError("repeated-page")
            seen.add(r["txid"])
        pages.append(page)
        if not page:break
        cursor=page[-1]["txid"]
    snapshot={"schema":"chisel-dgb-address-history-v1","source":BASE,"address":ADDRESS,
              "capturedAt":int(time.time()),"addressStats":stats,"pages":pages}
    check_snapshot(snapshot)
    return snapshot

def saved_capture(state):
    dest=state/SNAPSHOT
    if dest.is_symlink():raise ValueError("unsafe-snapshot")
    if dest.exists():
        if not dest.is_file() or dest.stat().st_mode&0o077 or dest.stat().st_size>LIMIT:
            raise ValueError("unsafe-snapshot")
        snapshot=json.loads(dest.read_bytes());check_snapshot(snapshot);return snapshot,0
    api=API();snapshot=capture(api)
    # Private state: no duplicated active archive tree, no published raw snapshot.
    with tempfile.NamedTemporaryFile(dir=state,prefix=".dgb-capture-",delete=False) as f:
        p=Path(f.name);f.write(encode(snapshot));f.flush();os.fsync(f.fileno())
    try:
        p.chmod(0o600);os.link(p,dest)
    finally:p.unlink(missing_ok=True)
    return snapshot,api.requests

def tip(repo,url):
    ref=git(repo,"ls-remote","--exit-code",url,"refs/heads/main",timeout=30).stdout.decode().split()
    if len(ref)!=2 or not SHA.fullmatch(ref[0]) or ref[1]!="refs/heads/main":
        raise ValueError("invalid-public-ref")
    return ref[0]

def canonical_row(row,year):
    coin=row["coin"];tid=row["txid"];path=row["rawPath"]
    if row.get("archivePathBase")!="root" or row.get("archiveYear")!=year or not HEX64.fullmatch(tid):
        raise ValueError("existing-catalog-row")
    c=coordinates(path)
    network="xec" if coin=="ecash" else "evm/137" if coin=="evm" else coin
    if not c or c[0]!=network or c[2]!=tid or c[3] not in ("tx","json"):
        raise ValueError("existing-catalog-path")
    return coin,tid

def validate_catalog(repo,rev,doc,year):
    allrows=doc["transactions"]
    ids={}
    for row in allrows:
        k=canonical_row(row,year)
        if k in ids:raise ValueError("duplicate-existing-catalog")
        ids[k]=row
    # Verify every previous catalog path at the exact public parent. This also
    # justifies repairing stale records counts without dropping any existing row.
    paths=[rev+":"+r["rawPath"] for r in allrows]
    if paths:
        output=subprocess.check_output(["git","-C",str(repo),"cat-file","--batch-check=%(objecttype)"],
                                       input=("\n".join(paths)+"\n").encode(),timeout=90).decode().splitlines()
        if len(output)!=len(paths) or any(v!="blob" for v in output):raise ValueError("existing-catalog-unbacked")
    return ids

def merge_custody(manifest,shards,rows,year):
    if manifest.get("schema")!="chisel-custody-v1" or manifest.get("year")!=year or manifest.get("pathBase")!="root":
        raise ValueError("custody-manifest")
    if type(manifest["records"]) is not int or type(manifest["files"]) is not int:raise ValueError("custody-total")
    added=0
    for row in rows:
        tid=row["txid"];prefix=tid[:2];s=shards[prefix]
        if s.get("schema")!="chisel-custody-shard-v1" or s.get("prefix")!=prefix or s.get("year")!=year or s.get("pathBase")!="root":
            raise ValueError("custody-shard")
        matches=[item for item in s["records"] if (item["coin"],item["txid"])==("digibyte",tid)]
        if matches:
            if len(matches)!=1 or matches[0]["paths"]!=[row["rawPath"]] or matches[0].get("archivePathBase")!="root":
                raise ValueError("existing-custody-path")
        else:
            s["records"].append({"coin":"digibyte","txid":tid,"paths":[row["rawPath"]],"archivePathBase":"root"})
            s["records"].sort(key=lambda item:(item["coin"],item.get("chainId",0),item["txid"]))
            added+=1
    manifest["records"]+=added;manifest["files"]+=added
    return added

def controls(state):
    if not (state/"sync.enabled").is_file() or (state/"pause").exists():raise ValueError("dispatcher-paused")

def publish_year(repo,year,rows,raw,state):
    controls(state)
    url=f"https://github.com/johnrigler/chisel_{year}.git"
    for opt in ((),("--push",)):
        origin=git(repo,"remote","get-url",*opt,"origin").stdout.decode().strip()
        if origin not in (url,url.removesuffix(".git"),f"git@github.com:johnrigler/chisel_{year}",f"git@github.com:johnrigler/chisel_{year}.git"):
            raise ValueError("archive-origin")
    rev=tip(repo,url)
    git(repo,"fetch","--no-tags","--no-write-fetch-head",url,rev,timeout=130)
    strict_marker(git(repo,"show",rev+":archive-layout.json").stdout)
    def show(path):return json.loads(git(repo,"show",rev+":"+path,timeout=90).stdout)
    # Check all existing DGB paths, including any historic record not cataloged.
    oldraw={};rawids={}
    for entry in git(repo,"ls-tree","-rz",rev,"digibyte",timeout=90).stdout.split(b"\0"):
        if not entry:continue
        meta,path=entry.split(b"\t",1);mode,kind,h=meta.decode().split();path=path.decode()
        c=coordinates(path)
        if not c or mode not in ("100644","100755") or kind!="blob":raise ValueError("unsafe-custody")
        if c[2] and c[3]!="meta.json":
            if c[2] in rawids:raise ValueError("duplicate-custody")
            rawids[c[2]]=path
            oldraw[path]=h
    doc=show(CATALOG); manifest=show(MANIFEST)
    ids=validate_catalog(repo,rev,doc,year)
    original_count=len(doc["transactions"])
    original_manifest_count=manifest["records"]
    cm=show(CUSTODY+"manifest.json")
    shards={p:show(CUSTODY+p+".json") for p in sorted({r["txid"][:2] for r in rows})}
    updates={};newrows=[];existing=0
    for row in rows:
        p=row["rawPath"];tid=row["txid"];previous=rawids.get(tid)
        if previous is not None:
            if previous!=p or oldraw[p]!=oid(raw[p]):raise ValueError("existing-raw-conflict")
            existing+=1
        else:updates[p]=raw[p]
        k=("digibyte",tid)
        if k in ids:
            if ids[k]["rawPath"]!=p:raise ValueError("existing-row-path")
        else:
            newrows.append(row);ids[k]=row
    nraw=len(updates)
    if merge_custody(cm,shards,rows,year)!=nraw:raise ValueError("custody-count-drift")
    doc["transactions"].extend(newrows);manifest["records"]=len(doc["transactions"])
    if "records" in doc:doc["records"]=len(doc["transactions"])
    # Existing catalog and all raw paths validated before changing any metadata.
    with tempfile.TemporaryDirectory(prefix=f"dgb-{year}-",dir=state) as work:
        tmp=Path(work);d=tmp/f"chisel_{year}"
        p=d/CATALOG;p.parent.mkdir(parents=True);p.write_bytes(encode(doc))
        _,_,weekly,_=prepare(d)
        updates.update({CATALOG:encode(doc),MANIFEST:encode(manifest),CUSTODY+"manifest.json":encode(cm)})
        updates.update({CUSTODY+k+".json":encode(v) for k,v in shards.items()})
        updates.update({"data/"+p:b for p,b in weekly.items()})
        prev=oldraw
        for item in git(repo,"ls-tree","-rz",rev,"data",timeout=90).stdout.split(b"\0"):
            if not item:continue
            meta,path=item.split(b"\t",1);mode,kind,h=meta.decode().split();path=path.decode()
            if path in updates:
                if mode!="100644" or kind!="blob":raise ValueError("unsafe-derived-target")
                prev[path]=h
        env={**os.environ,"GIT_INDEX_FILE":str(tmp/"index"),"GIT_OPTIONAL_LOCKS":"0","GIT_TERMINAL_PROMPT":"0"}
        def g(*args,input=None):
            return subprocess.check_output(["git","-C",str(repo),*args],input=input,env=env,
                                          stderr=subprocess.DEVNULL,timeout=120).decode().strip()
        g("read-tree",rev);changed=[]
        for p,b in updates.items():
            if p not in raw and p not in (CATALOG,MANIFEST,CUSTODY+"manifest.json","data/weekly.manifest.json") and not re.fullmatch(r"data/index/(?:custody/[0-9a-f]{2}\.json|weekly/\d{4}-W\d{2}/[a-z0-9_-]+-\d{4}-[0-9a-f]{16}\.json)",p):
                raise ValueError("unexpected-target")
            if prev.get(p)==oid(b):continue
            h=g("hash-object","-w","--stdin",input=b)
            if h!=oid(b):raise ValueError("blob-hash")
            g("update-index","--add","--cacheinfo",f"100644,{h},{p}");changed.append(p)
        if changed:
            commit=g("commit-tree",g("write-tree"),"-p",rev,"-m",f"Preserve verified DigiByte YouTube history for {year}")
            if set(g("diff-tree","--no-commit-id","--name-only","-r",rev,commit).splitlines())!=set(changed):raise ValueError("unexpected-diff")
            if tip(repo,url)!=rev:raise ValueError("public-main-advanced")
            controls(state)
            git(repo,"push","--quiet","origin",commit+":refs/heads/main",timeout=120)
            live=tip(repo,url)
            if live!=commit:
                git(repo,"fetch","--no-tags","--no-write-fetch-head",url,live,timeout=100)
                if git(repo,"merge-base","--is-ancestor",commit,live,check=False).returncode:
                    raise ValueError("publication-not-verified")
        else:commit=rev
    return {"year":year,"revision":commit,"newNativeJson":nraw,"existingExact":existing,
            "newPortalRows":len(newrows),"portalRecords":len(doc["transactions"]),
            "previousPortalRows":original_count,"previousManifestRecords":original_manifest_count}

def publish(core,state):
    controls(state)
    fp=(Path.home()/"mnt/fileProxy").resolve(strict=True);sys.path.insert(0,str(fp))
    from fileproxy.core import load_config,roots_from
    from fileproxy.archive_audit import archive_year
    from fileproxy.archive_paths import detect_layout
    from fileproxy.content_guard import require_available
    snapshot,requests=saved_capture(state)
    raw,rows=check_snapshot(snapshot)
    for row in rows:require_available(row["txid"])
    kinds=classify(core,rows,raw)
    byyear=defaultdict(list)
    for row in rows:byyear[row["archiveYear"]].append(row)
    configured=roots_from(load_config())
    targets={}
    for year in sorted(byyear):
        roots=[v for n,v in configured.items() if archive_year(n,v)==str(year)]
        if len(roots)!=1:raise ValueError("ambiguous-archive-root")
        targets[year]=detect_layout(roots[0]).repo
    print(json.dumps({"stage":"dgb-capture-verified","providerRequests":requests,"records":len(rows),
                      "snapshotSha256":hashlib.sha256(encode(snapshot)).hexdigest(),"sourceRecordsSha256":source_fingerprint(snapshot),"counts":dict(Counter(r["archiveYear"] for r in rows)),
                      "kindCounts":dict(kinds),"anchor":ADDRESS},sort_keys=True),flush=True)
    for year,subset in sorted(byyear.items()):
        result=publish_year(targets[year],year,subset,raw,state)
        print(json.dumps({"stage":"dgb-annual-published",**result},sort_keys=True),flush=True)
    print(json.dumps({"stage":"dgb-history-published","records":len(rows),
                      "years":sorted(byyear),"activeCheckoutChanged":False},sort_keys=True),flush=True)

def main():
    if len(sys.argv)!=3:raise ValueError("usage")
    if sys.argv[1]=="--capture":
        s,req=saved_capture(Path(sys.argv[2]))
        raw,rows=check_snapshot(s)
        print(json.dumps({"stage":"dgb-capture-verified","records":len(rows),"requests":req,
                          "years":dict(Counter(r["archiveYear"] for r in rows)),
                          "snapshotSha256":hashlib.sha256(encode(s)).hexdigest(),"sourceRecordsSha256":source_fingerprint(s)},sort_keys=True))
    else:publish(Path(sys.argv[1]).resolve(strict=True),Path(sys.argv[2]).resolve(strict=True))
if __name__=="__main__":
    try:main()
    except (ValueError,KeyError,TypeError,OSError,subprocess.SubprocessError,struct.error) as e:
        reason=str(e) if type(e)==ValueError and re.fullmatch(r"[a-z-]{3,80}",str(e)) else type(e).__name__
        print(json.dumps({"stage":"dgb-history-blocked","reason":reason}),flush=True);sys.exit(1)
