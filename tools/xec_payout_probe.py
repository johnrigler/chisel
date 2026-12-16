#!/usr/bin/env python3
"""Bounded confirmed public reward-distributor flow sample; no recipient IDs."""
import datetime as dt
import json
import xec_asset_probe as chronik

# Public reward distributor, explicitly selected for payout analysis.
ADDRESS = "ecash:qqfzls0nhjf7ukgpsmtlly2s2dueq54c5ulydy0h79"
CHARSET = "qpzry9x8gf2tvdw0s3jn54khce6mua7l"
PAGE_SIZE = 50
MAX_PAGES = 12

def script_for(address):
    prefix, encoded = address.split(":")
    if prefix != "ecash" or address != address.lower():
        raise ValueError("invalid prefix")
    values = [CHARSET.index(c) for c in encoded]
    check = 1
    for value in [ord(c) & 31 for c in prefix] + [0] + values:
        top = check >> 35
        check = ((check & 0x07ffffffff) << 5) ^ value
        for i, g in enumerate((0x98f2bc8e61,0x79b76d99e2,0xf33e5fb3c4,0xae2eabe2a8,0x1e4f43e470)):
            if top >> i & 1:
                check ^= g
    if check != 1:
        raise ValueError("invalid cashaddr checksum")
    acc = bits = 0
    data = bytearray()
    for value in values[:-8]:
        acc = (acc << 5) | value
        bits += 5
        if bits >= 8:
            bits -= 8
            data.append((acc >> bits) & 255)
    if bits >= 5 or (acc & ((1 << bits)-1)) or len(data) != 21 or data[0] != 0:
        raise ValueError("expected p2pkh cashaddr")
    return bytes.fromhex("76a914") + data[1:] + bytes.fromhex("88ac")

def payout(tx, script):
    # Only confirmed transactions wholly funded by this script.
    block = chronik.one(tx, 8)
    if not isinstance(block,bytes):
        return None, "unconfirmed"
    stamp = chronik.one(block, 3, 0)
    if not isinstance(stamp,int) or stamp <= 0:
        raise ValueError("invalid block timestamp")
    inputs = [v for k,v in chronik.fields(tx) if k == 3]
    if not inputs or not all(chronik.one(v, 3) == script for v in inputs):
        return None, "other-or-mixed-inputs"
    row = {"day":dt.datetime.fromtimestamp(stamp,dt.timezone.utc).date().isoformat(),
           "xecSats":0,"xecOutputs":0,"tokenOutputs":0,"tokenDustSats":0,"tokens":{}}
    for k,out in chronik.fields(tx):
        if k != 4:
            continue
        lock = chronik.one(out,2,b"")
        sats = chronik.one(out,1,0)
        if not isinstance(lock,bytes) or not isinstance(sats,int) or sats < 0 or sats >= 1 << 63:
            raise ValueError("invalid output")
        if not lock or lock == script or lock[:1] == b"\x6a" or not sats:
            continue
        token = chronik.one(out,5)
        if isinstance(token,bytes):
            # Token quantities are never added across assets; batons excluded from quantities.
            row["tokenOutputs"] += 1
            row["tokenDustSats"] += sats
            if not chronik.one(token,5,0):
                token_id = chronik.one(token,1,b"").decode("ascii")
                if len(token_id)!=64 or bytes.fromhex(token_id).hex()!=token_id:
                    raise ValueError("invalid token ID")
                atoms = chronik.one(token,4,0)
                if not isinstance(atoms,int):
                    raise ValueError("invalid token quantity")
                row["tokens"][token_id] = row["tokens"].get(token_id,0)+atoms
        else:
            row["xecOutputs"] += 1
            row["xecSats"] += sats
    return row, None

def scan(fetch=chronik.get, address=ADDRESS):
    script=script_for(address)
    path="/script/p2pkh/"+script[3:23].hex()+"/history"
    result={"schema":"chisel-xec-public-payout-probe-v1","provider":chronik.BASE,
            "observedAt":dt.datetime.now(dt.timezone.utc).isoformat(),"status":"ok",
            "pageSize":PAGE_SIZE,"pagesRead":0,"transactionsRead":0,"excluded":{},
            "days":[],"coverage":"bounded newest-first sample, not complete days"}
    daily={}
    seen=set()
    try:
        for page in range(MAX_PAGES):
            data=fetch(f"{path}?page={page}&page_size={PAGE_SIZE}")
            count=chronik.one(data,3,0)
            result["reportedHistoryTransactions"]=count
            txs=[v for f,v in chronik.fields(data) if f==1]
            if len(txs)>PAGE_SIZE:
                raise ValueError("oversized page")
            result["pagesRead"]+=1
            for tx in txs:
                txid=chronik.one(tx,1)
                if not isinstance(txid,bytes) or len(txid)!=32:
                    raise ValueError("invalid txid")
                if txid in seen:
                    continue
                seen.add(txid)
                result["transactionsRead"]+=1
                row, excluded=payout(tx,script)
                if not row:
                    result["excluded"][excluded]=result["excluded"].get(excluded,0)+1
                    continue
                day=row.pop("day")
                agg=daily.setdefault(day,{"day":day,"transactions":0,"xecSats":0,"xecOutputs":0,"tokenOutputs":0,"tokenDustSats":0,"tokens":{}})
                agg["transactions"]+=1
                for k in ("xecSats","xecOutputs","tokenOutputs","tokenDustSats"):
                    agg[k]+=row[k]
                for token_id, atoms in row["tokens"].items():
                    agg["tokens"][token_id]=agg["tokens"].get(token_id,0)+atoms
            if page+1>=chronik.one(data,2,0) or not txs:
                break
    except (OSError, ValueError, TypeError) as e:
        result["status"]="partial" if result["pagesRead"] else "failed"
        result["error"]=chronik.error_label(e)
    # Source is public, publish aggregates/asset IDs only (no recipients).
    for agg in daily.values():
        agg["tokens"]={k:str(v) for k,v in sorted(agg["tokens"].items())}
    result["days"]=[daily[k] for k in sorted(daily)]
    return result

if __name__=="__main__":
    result=scan()
    print(json.dumps(result,ensure_ascii=True,sort_keys=True))
    raise SystemExit(0 if result["status"]=="ok" else 1)
