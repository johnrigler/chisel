#!/usr/bin/env python3
"""Read-only historical XECX airdrop cohort study, using FileProxy's shared budget.

The two confirmed broadcasts bound the snapshot interval. The focus hash
selects the operator-approved public receive script without logging it.
Only aggregate statistics and focus acquisition day are emitted.
"""
import argparse
from collections import Counter
from datetime import datetime, timezone
import hashlib
import json

import xec_asset_probe as wire

WORKLOAD = "xec-airdrop-cohort-001"
TOKEN = b"c67bf5c2b6d91cfb46a5c1772582eff80d88686887be10aa63b0945479cf4ed4"
ANCHORS = ("e9d13020f575e9a45f725ad91b6a2c5b9024d004e91c46d659027f306810a551",
           "631611e1c679e66b8d5005a09408a5f2434f6ae0f8aa595439dd224e64f6ef5c")
SENDER = bytes.fromhex("76a914f5f740bc76e56b77bcab8b4d7f888167f416fc6888ac")
FOCUS_DIGEST = "7972042caf12327798058ea0f9174945a6a7ee02d850935c0c8ceb7723bc267f"
PAGE_SIZE = 50
LIMIT = 45

def p2pkh(script):
    return isinstance(script, bytes) and len(script) == 25 and script[:3] == b"\x76\xa9\x14" and script[-2:] == b"\x88\xac"

def push_values(script):
    # Decode only minimal/direct pushes, PUSHDATA1/2; reject non-push opcodes.
    if not script.startswith(b"\x6a"):
        return []
    pos, out = 1, []
    while pos < len(script):
        size = script[pos]
        pos += 1
        if size in (76, 77):
            width = size - 75
            if pos + width > len(script):
                raise ValueError("truncated push")
            size = int.from_bytes(script[pos:pos+width], "little")
            pos += width
        elif size > 75:
            raise ValueError("non-push")
        if pos + size > len(script):
            raise ValueError("truncated push")
        out.append(script[pos:pos+size])
        pos += size
    return out

def txid(tx):
    value = wire.one(tx, 1)
    if not isinstance(value, bytes) or len(value) != 32:
        raise ValueError("invalid txid")
    return value[::-1].hex()

def block(tx):
    b = wire.one(tx, 8)
    if not isinstance(b, bytes):
        raise ValueError("missing block")
    h, t, stamp = wire.one(b, 1), wire.one(b, 2), wire.one(b, 3)
    if type(h) is not int or h < 1 or not isinstance(t, bytes) or len(t) != 32 or type(stamp) is not int or stamp < 1:
        raise ValueError("invalid block coordinates")
    return h, stamp

def day(stamp):
    return datetime.fromtimestamp(stamp, timezone.utc).date().isoformat()

def anchor(provider, ident):
    tx = provider.tx(ident)
    if txid(tx) != ident:
        raise ValueError("anchor mismatch")
    h, stamp = block(tx)
    inputs = [wire.one(x, 3) for k,x in wire.fields(tx) if k == 3]
    if not inputs or any(s != SENDER for s in inputs):
        raise ValueError("anchor funding mismatch")
    recipients = {}
    markers = 0
    changes = 0
    for k,x in wire.fields(tx):
        if k != 4:
            continue
        script, amount, token = wire.one(x,2,b""), wire.one(x,1,0), wire.one(x,5)
        if script.startswith(b"\x6a"):
            ops = push_values(script)
            if len(ops) == 3 and ops[0] == b"drop" and ops[1].hex().encode() == TOKEN and amount == 0:
                markers += 1
            else:
                raise ValueError("unexpected OP_RETURN")
        elif script == SENDER and amount > 0 and token is None:
            changes += 1
        elif p2pkh(script) and type(amount) is int and amount > 0 and token is None and script not in recipients:
            recipients[script] = amount
        else:
            raise ValueError("unexpected recipient output")
    if markers != 1 or changes != 1 or not recipients or len(set(recipients.values())) != 1:
        raise ValueError("anchor structure mismatch")
    return h, stamp, recipients

def confirmed_page(provider, script, page):
    # Fixed documented Chronik endpoint; use the pinned FileProxy transport
    # for identical GET cache, spacing, request cap, and Retry-After policy.
    if not p2pkh(script) or type(page) is not int or not 0 <= page < 16:
        raise ValueError("invalid confirmed history request")
    payload = script[3:23].hex()
    return provider._get(f"/script/p2pkh/{payload}/confirmed-txs?page={page}&page_size={PAGE_SIZE}")

def atoms(component, field):
    t = wire.one(component, field)
    if t is None:
        return 0
    ident = wire.one(t,1,b"")
    if ident != TOKEN or wire.one(t,5,0):
        return 0
    qty = wire.one(t,4,0)
    if type(qty) is not int or not 0 <= qty < 2**64:
        raise ValueError("invalid token atoms")
    return qty

def token_delta(tx, script):
    ins, outs = 0,0
    for k,x in wire.fields(tx):
        if k == 3 and wire.one(x,3) == script:
            ins += atoms(x,8)
        elif k == 4 and wire.one(x,2) == script:
            outs += atoms(x,5)
    return outs-ins

def history(provider, script, cutoffs, max_pages):
    """Confirmed ascending history, address-local token balance before each block.
    Same-block changes are reported as ambiguous; capped history is unknown.
    """
    balance, first, prev_height = 0,None,0
    before = [None,None]
    same_block = [False,False]
    seen = set()
    pages_read = 0
    for page in range(max_pages):
        raw = confirmed_page(provider,script,page)
        txs = [v for k,v in wire.fields(raw) if k==1]
        total,pages = wire.one(raw,3,0),wire.one(raw,2,0)
        if type(pages) is not int or type(total) is not int or len(txs) > PAGE_SIZE or pages != (total+PAGE_SIZE-1)//PAGE_SIZE:
            raise ValueError("invalid history page totals")
        expected = max(0,min(PAGE_SIZE,total-page*PAGE_SIZE))
        if len(txs) != expected:
            raise ValueError("incomplete history page")
        pages_read += 1
        for tx in txs:
            ident = txid(tx)
            height,stamp = block(tx)
            if ident in seen or height < prev_height:
                raise ValueError("history order or duplicate")
            seen.add(ident)
            prev_height = height
            delta = token_delta(tx,script)
            for i,cutoff in enumerate(cutoffs):
                if height >= cutoff and before[i] is None:
                    before[i] = balance > 0
                if height == cutoff and delta:
                    same_block[i] = True
            if height > cutoffs[1]:
                return {"before":before,"sameBlockChanges":same_block,"firstCreditDay":day(first) if first else None,
                        "pages":pages_read,"complete":True}
            balance += delta
            if balance < 0:
                raise ValueError("negative token balance")
            if delta > 0 and first is None:
                first = stamp
        if page >= pages-1:
            for i in range(2):
                if before[i] is None:
                    before[i] = balance > 0
            return {"before":before,"sameBlockChanges":same_block,"firstCreditDay":day(first) if first else None,
                    "pages":pages_read,"complete":True}
    # Even if reached second height, remaining same-block transactions may be unseen.
    return {"before":[before[0] if prev_height > cutoffs[0] else None,None],
            "sameBlockChanges":same_block,"firstCreditDay":day(first) if first else None,"pages":pages_read,"complete":False}

def digest(script):
    return hashlib.sha256(script).hexdigest()

def run(provider):
    from fileproxy.xec_chronik import BudgetExhausted, ProviderBackoff, ProviderError
    result={"schema":"chisel-xec-airdrop-cohort-v1","workload":WORKLOAD,"status":"ok",
            "method":"address-local confirmed XECX net atoms before each broadcast block; deterministic bounded sample; excludes custody in Agora contracts, unconfirmed snapshots and possible exclusions",
            "cohorts":{}}
    try:
        h0,t0,a=anchor(provider,ANCHORS[0])
        h1,t1,b=anchor(provider,ANCHORS[1])
        if h0>=h1 or len(a)!=1670 or len(b)!=1708:
            raise ValueError("anchor sequence mismatch")
        joined=set(b)-set(a); continuing=set(a)&set(b); gone=set(a)-set(b)
        result["anchorDays"]=[day(t0),day(t1)]
        result["anchorHeights"]=[h0,h1]
        result["recipientCounts"]=[len(a),len(b)]
        result["cohortCounts"]={"joined":len(joined),"continuing":len(continuing),"left":len(gone)}
        focus=[s for s in joined if digest(s)==FOCUS_DIGEST]
        if len(focus)!=1:
            raise ValueError("focus not in joined cohort")
        result["focus"]=history(provider,focus[0],(h0,h1),16)
        if not result["focus"]["complete"]:
            result["status"]="partial"
        for name,group in (("joined",joined-set(focus)),("continuing",continuing),("left",gone)):
            sample=sorted(group,key=digest)[:3]
            counts=Counter()
            result["cohorts"][name]={"sampleRequested":len(sample),"sampleRead":0,"holdings":counts}
            for s in sample:
                obs=history(provider,s,(h0,h1),3)
                tag="/".join("unknown" if v is None or obs["sameBlockChanges"][i] else "positive" if v else "zero" for i,v in enumerate(obs["before"]))
                counts[tag]+=1
                result["cohorts"][name]["sampleRead"]+=1
                if not obs["complete"]:
                    result["status"]="partial"
    except ProviderBackoff:
        result.update(status="waiting",stopReason="provider-backoff")
    except BudgetExhausted:
        stats=provider.status()
        result.update(status="waiting" if stats["requests"]<LIMIT else "partial",stopReason="shared-budget" if stats["requests"]<LIMIT else "job-budget")
    except (ProviderError,ValueError,TypeError,OverflowError,AttributeError):
        result.update(status="partial" if "anchorHeights" in result else "blocked",stopReason="provider-or-validation-error")
    result["provider"]=provider.status()
    return result

def main():
    from fileproxy.xec_chronik import Chronik
    p=argparse.ArgumentParser()
    p.add_argument("--provider-state",required=True)
    args=p.parse_args()
    result=run(Chronik(args.provider_state,limit=LIMIT,workload=WORKLOAD))
    print(json.dumps(result,sort_keys=True),flush=True)
    return 75 if result["status"]=="waiting" else 0 if result["status"]=="ok" else 1

if __name__=="__main__":
    raise SystemExit(main())
