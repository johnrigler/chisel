#!/usr/bin/env python3
"""Bounded 2026 public drop discovery; no checkpoint is advanced by capture."""
import argparse
from collections import Counter
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import re
import struct

import xec_asset_probe as wire
from xec_airdrop_cohort import block, push_values, txid
from xec_chat_backfill import native_from_proto, digest, txhash, readable
from xec_chat_capture import native_outputs, atomic
from xec_marker_index import get_page, SIZE

WORKLOAD = "xec-incremental-ingestion-001"
SCHEMA = "chisel-xec-incremental-ingestion-v1"
MARKER = "64726f70"
YEAR = 2026
PAGES = 6
LIMIT = 12
ID = re.compile("[0-9a-f]{64}")
SURVEY_BLOB = "707a8b1ec0523d1eef446b6346b2ba189eab9b6c"


def drop_messages(outputs):
    result = []
    for n, script in enumerate(outputs):
        if not script.startswith(b"\x6a"):
            continue
        try:
            pushes = push_values(script)
        except ValueError:
            continue
        if len(pushes) == 3 and pushes[0] == b"drop" and len(pushes[1]) == 32:
            message = readable(pushes[2])
            if message is not None:
                result.append((n, pushes[1].hex(), message))
    return result


def survey_anchors(receipt):
    blob = hashlib.sha1(b"blob " + str(len(receipt)).encode() + b"\0" + receipt).hexdigest()
    if blob != SURVEY_BLOB or b"CHISEL XEC MARKER INDEX EXIT CODE=0" not in receipt.splitlines():
        raise ValueError("survey receipt")
    docs = [json.loads(x) for x in receipt.splitlines() if x.startswith(b"{")]
    if len(docs) != 1 or docs[0].get("status") != "ok":
        raise ValueError("survey result")
    candidates = docs[0]["markers"]["drop"]["publicAirdropCandidates"]
    anchors = {x["txid"]: x["height"] for x in candidates[-2:]}
    if len(anchors) != 2 or any(not ID.fullmatch(k) or type(v) is not int or v <= 0 for k,v in anchors.items()):
        raise ValueError("survey anchors")
    return anchors


def capture(provider, stage, anchors):
    first, total, pages = get_page(provider, MARKER, 0)
    if not pages:
        raise ValueError("index empty")
    start = max(0, pages - PAGES)
    rows = []
    for page in range(start, pages):
        batch, n, p = (first,total,pages) if page == 0 else get_page(provider, MARKER, page)
        if (n,p) != (total,pages):
            raise ValueError("index count changed")
        rows.extend(batch)
    coordinates = {txid(x):block(x)[0] for x in rows}
    if len(coordinates) != len(rows) or list(coordinates.values()) != sorted(coordinates.values()):
        raise ValueError("index order or duplicate")
    if not all(coordinates.get(k)==v for k,v in anchors.items()):
        raise ValueError("survey overlap missing")
    checked = Counter()
    records = []
    for obj in rows:
        ident = txid(obj)
        height, stamp = block(obj)
        blockhash = wire.one(wire.one(obj,8),2)
        if not isinstance(blockhash,bytes) or len(blockhash) != 32 or not any(blockhash):
            raise ValueError("block identity")
        raw = native_from_proto(obj)
        if datetime.fromtimestamp(stamp,timezone.utc).year != YEAR:
            checked["otherYear"] += 1
            continue
        messages = drop_messages(native_outputs(raw))
        if not messages:
            checked["unrecognizedOrNoText"] += 1
            continue
        path = f"xec/{height//1000}/{height}/{ident}.tx"
        meta = {"schema":"chisel-native-transaction-v1","coin":"xec","txid":ident,"blockHeight":height,"blockTime":stamp,
                "blockHash":blockhash[::-1].hex(),"size":len(raw),"source":"chronik","txidAlgorithm":"sha256d",
                "wireSha256":digest(raw),"txidVerified":True,"selectionReasons":["xec-drop-message"]}
        base = stage / str(YEAR) / path
        atomic(base,raw)
        atomic(base.with_suffix(".meta.json"),(json.dumps(meta,sort_keys=True)+"\n").encode())
        records.append({"year":YEAR,"path":path,"txid":ident,"height":height,"blockTime":stamp,"wireSha256":digest(raw),
                        "bytes":len(raw),"blockHash":meta["blockHash"]})
    report = {"schema":SCHEMA,"workload":WORKLOAD,"status":"ok","mode":"bounded-survey-recheck","checkpointAdvanced":False,
              "indexCount":total,"firstPage":start,"lastPage":pages-1,"sampled":len(rows),
              "surveyOverlap":len(anchors),"selected":len(records),"otherYear":checked["otherYear"],
              "unrecognizedOrNoText":checked["unrecognizedOrNoText"]}
    content = (json.dumps({"coverage":report,"records":records},sort_keys=True,separators=(",",":"))+"\n").encode()
    atomic(stage/"manifest.json",content)
    return {**report,"manifestSha256":digest(content)}


def main():
    from fileproxy.xec_chronik import BudgetExhausted, Chronik, ProviderBackoff, ProviderError
    p=argparse.ArgumentParser()
    p.add_argument("--stage",type=Path,required=True)
    p.add_argument("--anchors",type=Path,required=True)
    p.add_argument("--provider-state",required=True)
    args=p.parse_args()
    provider=Chronik(args.provider_state,limit=LIMIT,workload=WORKLOAD)
    try:
        report=capture(provider,args.stage,survey_anchors(args.anchors.read_bytes()))
    except (ProviderBackoff,BudgetExhausted):
        report={"status":"waiting" if provider.status()["requests"]<LIMIT else "blocked","stopReason":"provider-budget-or-backoff"}
    except (ProviderError, OSError, ValueError, KeyError, TypeError, OverflowError, struct.error) as e:
        report={"status":"blocked","stopReason":str(e) if type(e) is ValueError and str(e) in
                ("survey overlap missing","index count changed","index order or duplicate","immutable staging conflict") else type(e).__name__}
    report.update(schema=SCHEMA,workload=WORKLOAD,provider=provider.status())
    print(json.dumps(report,sort_keys=True),flush=True)
    return {"ok":0,"waiting":75}.get(report["status"],1)


if __name__=="__main__":
    raise SystemExit(main())
