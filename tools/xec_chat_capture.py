#!/usr/bin/env python3
"""Capture a bounded newest-first batch of public eCashChat marker transactions.
Native bytes and decoded payloads stay in private staging until annual publication.
"""
import argparse
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path
import os
import tempfile

import xec_asset_probe as wire
from xec_airdrop_cohort import block, txid, push_values
from xec_marker_index import get_page, valid_text

WORKLOAD = "xec-chat-capture-001"
LIMIT = 32
BATCH = 12
MARKER = b"chat"

def native_outputs(raw):
    pos = 0
    def take(n):
        nonlocal pos
        if n < 0 or pos+n > len(raw):
            raise ValueError("truncated native transaction")
        x=raw[pos:pos+n]; pos+=n
        return x
    def compact():
        n=take(1)[0]
        if n<253: return n
        result=int.from_bytes(take({253:2,254:4,255:8}[n]),"little")
        if result < {253:253,254:65536,255:4294967296}[n]:
            raise ValueError("noncanonical compact size")
        return result
    take(4)
    n=compact()
    if not 1<=n<=len(raw)//41: raise ValueError("native input count")
    for _ in range(n):
        take(36); take(compact()); take(4)
    n=compact()
    if not 1<=n<=len(raw)//9: raise ValueError("native output count")
    outputs=[]
    for _ in range(n):
        take(8); outputs.append(take(compact()))
    take(4)
    if pos!=len(raw): raise ValueError("trailing native bytes")
    return outputs

def marker_rows(outputs):
    rows=[]
    for i,script in enumerate(outputs):
        if not script.startswith(b"\x6a"): continue
        empp=script.startswith(b"\x6a\x50")
        try: pushes=push_values(b"\x6a"+script[2:] if empp else script)
        except ValueError: continue
        if empp:
            if any(p.startswith(MARKER) for p in pushes):
                rows.append({"output":i,"format":"empp-unknown","pushLengths":[len(p) for p in pushes]})
        elif pushes and pushes[0]==MARKER:
            row={"output":i,"format":"classic-unknown","pushLengths":[len(p) for p in pushes]}
            # Bitcoin ABC's parseTx takes stackArray[1] even with extra pushes.
            # Do not reinterpret opaque fields or infer a reply format.
            if len(pushes)>=2 and valid_text(pushes[1]):
                row.update(format="classic-text" if len(pushes)==2 else "classic-text-extra-fields",message=pushes[1].decode("utf-8"))
            rows.append(row)
    return rows

def capture(provider, tx):
    ident=txid(tx)
    height,stamp=block(tx)
    when=datetime.fromtimestamp(stamp,timezone.utc)
    block_hash=wire.one(wire.one(tx,8),2)[::-1].hex()
    raw=wire.one(provider.raw_tx(ident),1)
    if not isinstance(raw,bytes) or not 10<=len(raw)<=1048576:
        raise ValueError("missing native tx")
    if hashlib.sha256(hashlib.sha256(raw).digest()).digest()[::-1].hex()!=ident:
        raise ValueError("native txid mismatch")
    outputs=native_outputs(raw)
    expected=[wire.one(x,2,b"") for k,x in wire.fields(tx) if k==4]
    if outputs!=expected: raise ValueError("index/native output mismatch")
    markers=marker_rows(outputs)
    if not markers: raise ValueError("native chat marker not recognized")
    path=f"xec/{height//1000}/{height}/{ident}.tx"
    meta={"schema":"chisel-native-transaction-v1","coin":"xec","txid":ident,
          "blockHeight":height,"blockTime":stamp,"blockHash":block_hash,"size":len(raw),
          "source":"chronik","txidAlgorithm":"sha256d","txidVerified":True,
          "wireSha256":hashlib.sha256(raw).hexdigest(),"selectionReasons":["xec-chat-marker"]}
    return when.year,path,raw,meta,markers

def atomic(path,data):
    path.parent.mkdir(mode=0o700,parents=True,exist_ok=True)
    if path.exists():
        if path.is_symlink() or path.read_bytes()!=data: raise ValueError("immutable staging conflict")
        return
    fd,name=tempfile.mkstemp(dir=path.parent)
    try:
        with os.fdopen(fd,"wb") as f: f.write(data)
        os.replace(name,path)
    finally:
        if os.path.exists(name): os.unlink(name)

def run(provider,stage):
    # Confirmed Chronik LOKAD pages are ascending. Read last two pages and
    # require stable provider count; preserve the newest bounded batch.
    first,total,pages=get_page(provider,MARKER.hex(),0)
    report={"schema":"chisel-xec-chat-capture-v1","workload":WORKLOAD,"reportedConfirmedTransactions":total,
            "records":[],"failures":[],"status":"ok","batchLimit":BATCH}
    if not pages: return report
    rows=[]
    for page in range(max(0,pages-2),pages):
        r,n,p=(first,total,pages) if page==0 else get_page(provider,MARKER.hex(),page)
        if n!=total or p!=pages: raise ValueError("index count changed")
        rows.extend(r)
    ids=[txid(x) for x in rows]
    heights=[block(x)[0] for x in rows]
    if len(ids)!=len(set(ids)) or heights!=sorted(heights):
        raise ValueError("index order or duplicate")
    for tx in reversed(rows[-BATCH:]):
        ident=txid(tx)
        try:
            year,path,raw,meta,markers=capture(provider,tx)
            base=stage/str(year)/path
            atomic(base,raw)
            atomic(base.with_suffix(".meta.json"), (json.dumps(meta,sort_keys=True)+"\n").encode())
            # The private derived projection is not a native transaction format.
            atomic(base.with_suffix(".chat.json"),(json.dumps(markers,ensure_ascii=False,sort_keys=True)+"\n").encode())
            report["records"].append({"year":year,"path":path,"txid":ident,
                "height":meta["blockHeight"],"blockTime":meta["blockTime"],"wireSha256":meta["wireSha256"],
                "bytes":len(raw),"markers":[{k:v for k,v in m.items() if k!="message"} for m in markers]})
        except ValueError:
            report["failures"].append({"txid":ident,"reason":"native-verification-or-marker-mismatch"})
    if report["failures"]: report["status"]="partial"
    return report

def main():
    from fileproxy.xec_chronik import Chronik, ProviderBackoff, BudgetExhausted, ProviderError
    p=argparse.ArgumentParser();p.add_argument("--provider-state",required=True);p.add_argument("--stage",type=Path,required=True)
    a=p.parse_args(); provider=Chronik(a.provider_state,limit=LIMIT,workload=WORKLOAD)
    try: result=run(provider,a.stage)
    except (ProviderBackoff,BudgetExhausted):
        result={"schema":"chisel-xec-chat-capture-v1","workload":WORKLOAD,"status":"waiting" if provider.status()["requests"]<LIMIT else "blocked","stopReason":"provider-budget-or-backoff"}
    except (ProviderError,ValueError,OSError,TypeError,OverflowError) as e:
        result={"schema":"chisel-xec-chat-capture-v1","workload":WORKLOAD,"status":"blocked","stopReason":type(e).__name__}
    result["provider"]=provider.status()
    print(json.dumps(result,sort_keys=True),flush=True)
    return 75 if result["status"]=="waiting" else 0 if result["status"] in ("ok","partial") else 1
if __name__=="__main__":
    raise SystemExit(main())
