#!/usr/bin/env python3
"""Read-only bounded discovery of eCash payout protocol markers.

Discover token IDs via classic drop OP_RETURN and parse XECX v0 eMPP.
See Bitcoin-ABC doc/standards/op_return-prefix-guideline.md and xecx.md.
No recipient addresses or paid API calls.
"""
import datetime as dt
import json
import xec_asset_probe as c
import xec_payout_probe as p

def pushes(script):
    if not isinstance(script,bytes) or script[:1]!=b"\x6a":
        return False, []
    empp=script[1:2]==b"\x50"
    i=2 if empp else 1
    out=[]
    while i<len(script):
        n=script[i]
        i+=1
        if n in (76,77,78):
            width={76:1,77:2,78:4}[n]
            if i+width>len(script): raise ValueError("truncated push")
            n=int.from_bytes(script[i:i+width],"little")
            i+=width
        elif n>75:
            raise ValueError("non-push opcode")
        if i+n>len(script): raise ValueError("truncated push bytes")
        out.append(script[i:i+n])
        i+=n
    return empp,out

def tx_marker(tx):
    out=next((v for k,v in c.fields(tx) if k==4),None)
    return pushes(c.one(out,2,b"")) if isinstance(out,bytes) else (False,[])

def drop_token(tx):
    empp,ops=tx_marker(tx)
    if not empp and len(ops)>=2 and ops[0]==b"drop" and len(ops[1])==32:
        return ops[1].hex()
    return None

def xecx_metadata(tx):
    empp,ops=tx_marker(tx)
    markers=[s for s in ops if s[:4]==b"XECX"] if empp else []
    if len(markers)!=1 or len(markers[0])!=31 or markers[0][4]!=0:
        return None
    v=markers[0]
    return {
        "minEligibleTokenSats":int.from_bytes(v[5:13],"little"),
        "eligibleTokenSats":int.from_bytes(v[13:21],"little"),
        "ineligibleTokenSats":int.from_bytes(v[21:29],"little"),
        "excludedHolders":int.from_bytes(v[29:31],"little")
    }

def sample(fetch, marker, size, pages):
    seen=set()
    total=0
    path="/lokad-id/"+marker.hex()+"/history"
    for page in range(pages):
        data=fetch(f"{path}?page={page}&page_size={size}")
        total=c.one(data,3,0)
        txs=[v for k,v in c.fields(data) if k==1]
        if len(txs)>size: raise ValueError("oversized page")
        for tx in txs:
            txid=c.one(tx,1)
            if not isinstance(txid,bytes) or len(txid)!=32: raise ValueError("invalid txid")
            if txid not in seen:
                seen.add(txid)
                yield tx,txid[::-1].hex(),total
        if not txs or page+1>=c.one(data,2,0): break

def scan(fetch=c.get):
    result={"schema":"chisel-xec-payout-marker-probe-v1","provider":c.BASE,
            "observedAt":dt.datetime.now(dt.timezone.utc).isoformat(),"status":"ok",
            "coverage":"bounded newest-first discovery; not complete or a validated yield catalog"}
    d={"sampled":0,"confirmedClassicDrop":0,"other":0,"tokens":[]}
    result["drop"]=d
    counts={}
    try:
        for tx,txid,total in sample(fetch,b"drop",10,5):
            d["reportedHistoryTransactions"]=total
            d["sampled"]+=1
            token=drop_token(tx)
            if not token or not isinstance(c.one(tx,8),bytes):
                d["other"]+=1
                continue
            d["confirmedClassicDrop"]+=1
            item=counts.setdefault(token,{"tokenId":token,"sampledEvents":0,"exampleTxid":txid})
            item["sampledEvents"]+=1
        d["tokens"]=sorted(counts.values(),key=lambda v:(-v["sampledEvents"],v["tokenId"]))
        for item in d["tokens"][:8]:
            try:
                item["metadata"]=c.metadata(fetch("/token/"+item["tokenId"]),item["tokenId"])
            except (OSError,ValueError,TypeError) as e:
                item["metadataError"]=c.error_label(e)
    except (OSError,ValueError,TypeError) as e:
        d["error"]=c.error_label(e)
        result["status"]="partial"
    x={"sampled":0,"confirmedTaggedFunded":0,"other":0,"rounds":[]}
    result["xecx"]=x
    try:
        script=p.script_for(p.ADDRESS)
        for tx,txid,total in sample(fetch,b"XECX",5,2):
            x["reportedHistoryTransactions"]=total
            x["sampled"]+=1
            meta=xecx_metadata(tx)
            row,_=p.payout(tx,script)
            if not meta or not row or not meta["eligibleTokenSats"]:
                x["other"]+=1
                continue
            x["confirmedTaggedFunded"]+=1
            x["rounds"].append(dict(meta,txid=txid,day=row["day"],distributedSats=row["xecSats"],paymentOutputs=row["xecOutputs"]))
    except (OSError,ValueError,TypeError) as e:
        x["error"]=c.error_label(e)
        result["status"]="partial"
    return result

if __name__=="__main__":
    r=scan()
    print(json.dumps(r,ensure_ascii=True,sort_keys=True))
    raise SystemExit(0 if r["status"]=="ok" else 1)
