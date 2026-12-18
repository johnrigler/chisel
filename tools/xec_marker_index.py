#!/usr/bin/env python3
"""Fixed read-only Chronik LOKAD-index survey. No addresses or direct message text in receipts."""
import argparse
from collections import Counter
from datetime import datetime, timezone
import json

import xec_asset_probe as wire
from xec_airdrop_cohort import block, txid, push_values, p2pkh

WORKLOAD="xec-marker-index-001"
SIZE=25
LIMIT=24
MARKERS={"drop":"64726f70","cashtab-message":"00746162","ecash-chat":"63686174","token-trollbox":"54424f58"}
PAGES={"drop":6,"cashtab-message":2,"ecash-chat":2,"token-trollbox":2}

def get_page(provider, marker, page):
    if marker not in MARKERS.values() or type(page) is not int or not 0<=page<=10_000_000:
        raise ValueError("invalid fixed marker request")
    # Use approved shared read-only Chronik transport, including cache and budget.
    raw=provider._get(f"/lokad-id/{marker}/confirmed-txs?page={page}&page_size={SIZE}")
    rows=[v for k,v in wire.fields(raw) if k==1]
    n,p=wire.one(raw,3,0),wire.one(raw,2,0)
    if type(n) is not int or type(p) is not int or n<0 or p!=(n+SIZE-1)//SIZE or len(rows)!=max(0,min(SIZE,n-page*SIZE)):
        raise ValueError("invalid page count")
    return rows,n,p

def valid_text(raw):
    try:
        s=raw.decode("utf-8")
        return bool(s.strip()) and all(c.isprintable() or c in "\r\n\t" for c in s)
    except (UnicodeDecodeError,AttributeError):
        return False

def inspect(raw, name):
    ident=txid(raw)
    height,stamp=block(raw)
    marker=bytes.fromhex(MARKERS[name])
    inputs=set()
    for k,x in wire.fields(raw):
        if k==3:
            s=wire.one(x,3,b"")
            if s:
                inputs.add(s)
    rows=[]
    payments=set()
    for k,x in wire.fields(raw):
        if k!=4:
            continue
        s=wire.one(x,2,b"")
        if p2pkh(s) and s not in inputs and wire.one(x,1,0)>0 and wire.one(x,5) is None:
            payments.add(s)
        if not s.startswith(b"\x6a"):
            continue
        try: pushes=push_values(s)
        except ValueError: continue
        if not pushes or pushes[0]!=marker:
            continue
        if name=="drop" and len(pushes) in (2,3) and len(pushes[1])==32:
            kind="message-airdrop" if len(pushes)==3 and valid_text(pushes[2]) else "airdrop-without-readable-message"
            rows.append((kind,pushes[1].hex(),len(pushes[2]) if len(pushes)==3 else 0))
        elif name in ("cashtab-message","ecash-chat") and len(pushes)==2 and valid_text(pushes[1]):
            rows.append(("readable-message",None, len(pushes[1])))
        elif name=="token-trollbox" and len(pushes)==3 and len(pushes[1])==32 and valid_text(pushes[2]):
            rows.append(("readable-message",pushes[1].hex(),len(pushes[2])))
        else:
            rows.append(("other-marker-shape",None,0))
    return ident,height,stamp,inputs,rows,len(payments)

def survey(provider,name):
    marker=MARKERS[name]
    first,total,pages=get_page(provider,marker,0)
    report={"markerHex":marker,"reportedConfirmedTransactions":total,"reportedPages":pages,"pageSize":SIZE}
    if not total:
        # Known historic drop records prove a zero-result index can't be relied on.
        report["status"]="index-unverified" if name=="drop" else "reported-empty"
        return report
    chosen=list(range(max(0,pages-PAGES[name]),pages))
    coverage=Counter(); tokens=Counter(); funding=set(); candidates=[]; seen=set()
    last_height=0; first_day=None; last_day=None
    for page in chosen:
        rows,n,p=(first,total,pages) if page==0 else get_page(provider,marker,page)
        if n!=total or p!=pages:
            raise ValueError("index count changed")
        for raw in rows:
            ident,height,stamp,inputs,formats,recipient_count=inspect(raw,name)
            if ident in seen or height<last_height:
                raise ValueError("history order or duplicate")
            seen.add(ident); last_height=height
            d=datetime.fromtimestamp(stamp,timezone.utc).date().isoformat()
            first_day=first_day or d; last_day=d
            if not formats:
                coverage["index-hit-without-decoded-marker"]+=1
            for kind,token,nbytes in formats:
                coverage[kind]+=1
                if kind=="message-airdrop":
                    if len(inputs)==1: funding.update(inputs)
                    tokens[token]+=1
                    candidates.append({"txid":ident,"height":height,"day":d,"targetTokenId":token,
                                       "messageBytes":nbytes,"nonFundingP2pkhScripts":recipient_count})
    report.update(status="bounded",samplePages=chosen,transactionsRead=len(seen),firstSampleDay=first_day,lastSampleDay=last_day,
                  matches=dict(coverage))
    if name=="drop":
        report.update(messageAirdropDistinctSingleFundingScripts=len(funding),
                      messageAirdropTargetTokens=dict(tokens),publicAirdropCandidates=candidates[-30:],
                      candidatesTruncated=len(candidates)>30)
    return report

def run(provider):
    from fileproxy.xec_chronik import ProviderError, ProviderBackoff, BudgetExhausted
    r={"schema":"chisel-xec-marker-index-v1","workload":WORKLOAD,"status":"ok",
       "method":"provider-reported confirmed index counts; recent bounded pages decoded independently; no direct-message content or recipient addresses; only public airdrop transaction references",
       "markers":{}}
    for name in MARKERS:
        try:
            r["markers"][name]=survey(provider,name)
            if r["markers"][name]["status"]=="index-unverified": r["status"]="partial"
        except ProviderBackoff:
            r.update(status="waiting",stopReason="provider-backoff");break
        except BudgetExhausted:
            r.update(status="waiting" if provider.status()["requests"]<LIMIT else "partial",stopReason="provider-budget");break
        except (ProviderError,ValueError,TypeError,OverflowError,AttributeError) as e:
            r["markers"][name]={"status":"unavailable-or-invalid","reason":str(e) if isinstance(e,ProviderError) else type(e).__name__}
            r["status"]="partial"
    r["provider"]=provider.status()
    return r

def main():
    from fileproxy.xec_chronik import Chronik
    p=argparse.ArgumentParser();p.add_argument("--provider-state",required=True)
    args=p.parse_args()
    r=run(Chronik(args.provider_state,limit=LIMIT,workload=WORKLOAD))
    print(json.dumps(r,sort_keys=True),flush=True)
    return 75 if r["status"]=="waiting" else 0 if r["status"]=="ok" else 1
if __name__=="__main__":
    raise SystemExit(main())
