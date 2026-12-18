#!/usr/bin/env python3
"""Bounded, resumable historical eCashChat capture from indexed native fields."""
import argparse
from collections import Counter
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import re
import struct

import xec_asset_probe as wire
from xec_airdrop_cohort import block, txid, push_values
from xec_chat_capture import native_outputs, marker_rows, atomic

WORKLOAD="xec-chat-backfill-001"
SCHEMA="chisel-xec-chat-backfill-v1"
SIZE=100
PAGES=10
LIMIT=20
ANCHOR_RECEIPT="debug/xec-chat-capture-001-v1.ts"
ANCHOR_SHA="9c4c84d8d6492ff50e0a56ab30515406a27e4c53"
YEARS=(2024,2025,2026)
MAX_BYTES=1048576
ID=re.compile(r"[0-9a-f]{64}")

def digest(b):return hashlib.sha256(b).hexdigest()
def txhash(b):return hashlib.sha256(hashlib.sha256(b).digest()).digest()[::-1].hex()
def number(value,bits):
    if type(value) is not int or not 0<=value<2**bits:raise ValueError("integer field")
    return value
def u32(v):return struct.pack("<I",number(v,32))
def u64(v):return struct.pack("<Q",number(v,64))
def blob(v):
    if not isinstance(v,bytes) or len(v)>MAX_BYTES:raise ValueError("bytes field")
    return v
def compact(n):
    number(n,64)
    if n<253:return bytes([n])
    if n<=65535:return b"\xfd"+struct.pack("<H",n)
    if n<=4294967295:return b"\xfe"+u32(n)
    return b"\xff"+u64(n)
def varbytes(v):
    v=blob(v);return compact(len(v))+v

def native_from_proto(tx):
    """Serialize ordinary XEC transaction fields; no script or amount rewriting."""
    ins=[v for k,v in wire.fields(tx) if k==3]
    outs=[v for k,v in wire.fields(tx) if k==4]
    if not ins or not outs:raise ValueError("missing inputs or outputs")
    parts=[u32(wire.one(tx,2,0)),compact(len(ins))]
    for v in ins:
        prev=blob(wire.one(v,1))
        h=blob(wire.one(prev,1))
        if len(h)!=32:raise ValueError("outpoint hash")
        parts.extend((h,u32(wire.one(prev,2,0)),varbytes(wire.one(v,2,b"")),u32(wire.one(v,5,0))))
    parts.append(compact(len(outs)))
    for v in outs:
        amount=number(wire.one(v,1,0),63)
        if amount>2100000000000000:raise ValueError("native amount")
        parts.extend((u64(amount),varbytes(wire.one(v,2,b""))))
    parts.append(u32(wire.one(tx,5,0)))
    raw=b"".join(parts)
    if not 10<=len(raw)<=MAX_BYTES or wire.one(tx,11)!=len(raw) or txhash(raw)!=txid(tx):
        raise ValueError("native size or txid mismatch")
    expected=[wire.one(v,2,b"") for v in outs]
    if native_outputs(raw)!=expected:raise ValueError("native output mismatch")
    return raw

def readable(value):
    try:
        text=value.decode("utf-8")
        if text.strip() and not re.search(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f]",text):return text
    except UnicodeDecodeError:pass
    return None

def public_chat(outputs):
    """Exact documented two-push format or independently observed chat/post."""
    result=[]
    for i,s in enumerate(outputs):
        if not s.startswith(b"\x6a"):continue
        try:ps=push_values(s)
        except ValueError:continue
        if len(ps)==3 and ps[:2]==[b"chat",b"post"]:action,body="post",ps[2]
        elif len(ps)==2 and ps[0]==b"chat":action,body="message",ps[1]
        else:continue
        text=readable(body)
        if text is not None:result.append({"output":i,"action":action,"message":text})
    return result

def other_shapes(outputs):
    counts=Counter()
    for s in outputs:
        if not s.startswith(b"\x6a"):continue
        try:ps=push_values(s)
        except ValueError:continue
        if ps and ps[0]==b"chat":
            shape="pushes-"+str(len(ps))
            if len(ps)>2 and re.fullmatch(rb"[A-Za-z0-9]{4}",ps[1]):
                shape+="-"+ps[1].decode("ascii")
            counts[shape]+=1
    return counts

def anchors(path):
    raw=Path(path).read_bytes()
    gitblob=hashlib.sha1(b"blob "+str(len(raw)).encode()+b"\0"+raw).hexdigest()
    if gitblob!=ANCHOR_SHA or b"CHISEL XEC CHAT CAPTURE EXIT CODE=0" not in raw:raise ValueError("anchor receipt mismatch")
    reports=[json.loads(line) for line in raw.splitlines() if line.startswith(b"{")]
    if len(reports)!=1 or reports[0].get("status")!="ok" or len(reports[0].get("records",[]))!=12:raise ValueError("anchor report")
    rows=reports[0]["records"]
    if any(not ID.fullmatch(x["txid"]) or not ID.fullmatch(x["wireSha256"]) for x in rows):raise ValueError("anchor identity")
    return {x["txid"]:x["wireSha256"] for x in rows}

def get_page(provider,page):
    if type(page) is not int or not 0<=page<=100000:raise ValueError("page range")
    raw=provider._get(f"/lokad-id/63686174/confirmed-txs?page={page}&page_size={SIZE}")
    rows=[v for k,v in wire.fields(raw) if k==1]
    n,p=wire.one(raw,3,0),wire.one(raw,2,0)
    if type(n) is not int or type(p) is not int or n<0 or p!=(n+SIZE-1)//SIZE or len(rows)!=max(0,min(SIZE,n-page*SIZE)):
        raise ValueError("page count")
    return rows,n,p

def run(provider,stage,anchor):
    first,total,pages=get_page(provider,0)
    if not pages:raise ValueError("empty chat index")
    low=max(0,pages-PAGES)
    rows=[]
    for page in range(low,pages):
        data,n,p=(first,total,pages) if page==0 else get_page(provider,page)
        if n!=total or p!=pages:raise ValueError("index count changed")
        rows.extend(data)
    ids=[txid(x) for x in rows];heights=[block(x)[0] for x in rows]
    if len(set(ids))!=len(ids) or heights!=sorted(heights):raise ValueError("page order or duplicate")
    if not set(anchor).issubset(ids):raise ValueError("anchor outside bounded window")
    records=[]; verified=set(); failures=Counter(); shapes=Counter(); kinds=Counter(); years=Counter(); omitted=0
    first_day=datetime.fromtimestamp(block(rows[0])[1],timezone.utc).date().isoformat()
    last_day=datetime.fromtimestamp(block(rows[-1])[1],timezone.utc).date().isoformat()
    for tx in reversed(rows):
        ident=txid(tx)
        try:raw=native_from_proto(tx)
        except (ValueError,TypeError,OverflowError,struct.error):
            failures["native-reconstruction-failed"]+=1;continue
        if ident in anchor:
            if digest(raw)!=anchor[ident]:raise ValueError("prior native anchor mismatch")
            verified.add(ident);continue
        outputs=native_outputs(raw)
        shapes.update(other_shapes(outputs))
        messages=public_chat(outputs)
        if not messages:omitted+=1;continue
        height,stamp=block(tx);year=datetime.fromtimestamp(stamp,timezone.utc).year
        if year not in YEARS:
            failures["unsupported-archive-year"]+=1;continue
        blockhash=wire.one(wire.one(tx,8),2)[::-1].hex()
        path=f"xec/{height//1000}/{height}/{ident}.tx"
        meta={"schema":"chisel-native-transaction-v1","coin":"xec","txid":ident,
              "blockHeight":height,"blockTime":stamp,"blockHash":blockhash,"size":len(raw),
              "source":"chronik","txidAlgorithm":"sha256d","txidVerified":True,
              "wireSha256":digest(raw),"selectionReasons":["xec-chat-marker"]}
        base=stage/str(year)/path
        atomic(base,raw)
        atomic(base.with_suffix(".meta.json"),(json.dumps(meta,sort_keys=True)+"\n").encode())
        marks=marker_rows(outputs)
        if not marks:raise ValueError("native marker mismatch")
        records.append({"year":year,"path":path,"txid":ident,"height":height,
            "blockTime":stamp,"wireSha256":digest(raw),"bytes":len(raw),
            "markers":[{k:v for k,v in m.items() if k!="message"} for m in marks]})
        years[str(year)]+=1
        kinds.update(m["action"] for m in messages)
    if verified!=set(anchor):raise ValueError("not all native anchors verified")
    report={"schema":SCHEMA,"workload":WORKLOAD,"status":"ok" if not failures else "partial",
        "reportedConfirmedTransactions":total,"pageSize":SIZE,"firstPage":low,"lastPage":pages-1,
        "nextOlderPage":low-1 if low else None,"scannedTransactions":len(ids),
        "firstDay":first_day,"lastDay":last_day,"nativeAnchorsVerified":len(verified),
        "newReadableTransactions":len(records),"readableByYear":dict(years),"messageFormats":dict(kinds),
        "unclassifiedTransactions":omitted,"observedMarkerShapes":dict(shapes),"failures":dict(failures)}
    manifest={"schema":"chisel-xec-chat-backfill-manifest-v1","workload":WORKLOAD,"records":records,"coverage":report}
    data=(json.dumps(manifest,sort_keys=True,separators=(",",":"))+"\n").encode()
    atomic(stage/"manifest.json",data)
    return {**report,"manifestSha256":digest(data)}

def main():
    from fileproxy.xec_chronik import Chronik,ProviderBackoff,BudgetExhausted,ProviderError
    p=argparse.ArgumentParser();p.add_argument("--stage",type=Path,required=True);p.add_argument("--provider-state",required=True)
    p.add_argument("--anchors",type=Path,required=True);a=p.parse_args()
    provider=Chronik(a.provider_state,limit=LIMIT,workload=WORKLOAD)
    try:result=run(provider,a.stage,anchors(a.anchors))
    except (ProviderBackoff,BudgetExhausted):
        result={"schema":SCHEMA,"workload":WORKLOAD,"status":"waiting" if provider.status()["requests"]<LIMIT else "blocked","stopReason":"provider-budget-or-backoff"}
    except (ProviderError,ValueError,OSError,TypeError,OverflowError,KeyError,struct.error) as e:
        result={"schema":SCHEMA,"workload":WORKLOAD,"status":"blocked","stopReason":type(e).__name__}
    result["provider"]=provider.status()
    print(json.dumps(result,sort_keys=True),flush=True)
    return 75 if result["status"]=="waiting" else 0 if result["status"] in ("ok","partial") else 1
if __name__=="__main__":raise SystemExit(main())
