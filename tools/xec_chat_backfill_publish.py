#!/usr/bin/env python3
"""Publish verified eCashChat backfill manifest through the existing annual writer."""
import argparse
from collections import Counter
from datetime import datetime,timezone
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import commands, inherited_worker, parse, private_state, require
from xec_v2_publish_communication import regular
from xec_chat_publish import projection, publish_year
from xec_chat_backfill import WORKLOAD,SCHEMA,YEARS,SIZE,PAGES,ID,digest,public_chat
from xec_chat_capture import native_outputs

RECEIPT="debug/xec-chat-backfill-001-v1.ts"

def manifest_records(receipt,raw):
    require(b"CHISEL XEC CHAT BACKFILL EXIT CODE=0" in receipt,"backfill-exit-not-successful")
    reports=[parse(line) for line in receipt.splitlines() if line.startswith(b"{")]
    require(len(reports)==1,"backfill-receipt-count")
    report=reports[0]
    require(report.get("schema")==SCHEMA and report.get("workload")==WORKLOAD and
            report.get("status") in ("ok","partial") and report.get("nativeAnchorsVerified")==12 and
            report.get("pageSize")==SIZE and 0<report.get("scannedTransactions",0)<=SIZE*PAGES and
            report.get("manifestSha256")==digest(raw),"backfill-receipt-mismatch")
    doc=parse(raw)
    require(doc.get("schema")=="chisel-xec-chat-backfill-manifest-v1" and doc.get("workload")==WORKLOAD
            and doc.get("coverage")=={k:v for k,v in report.items() if k not in ("manifestSha256","provider")},
            "manifest-coverage-mismatch")
    rows=doc.get("records")
    require(isinstance(rows,list) and 1<=len(rows)==report.get("newReadableTransactions")<=SIZE*PAGES-12,
            "manifest-record-count")
    seen=set()
    for r in rows:
        i=r["txid"];h=r["height"];y=r["year"];t=r["blockTime"]
        require(ID.fullmatch(i) and i not in seen and type(h) is int and h>0 and y in YEARS
                and datetime.fromtimestamp(t,timezone.utc).year==y and r["path"]==f"xec/{h//1000}/{h}/{i}.tx"
                and ID.fullmatch(r["wireSha256"]) and type(r["bytes"]) is int and 10<=r["bytes"]<=1048576,
                "manifest-coordinate")
        seen.add(i)
    require(dict(Counter(str(r["year"]) for r in rows))==report.get("readableByYear"),"manifest-year-count")
    return rows

def backfill_projection(item,raw,meta):
    # Prior publisher independently rechecks native TXID, SHA256, metadata,
    # and every captured marker's output index/shape. Then use only the
    # recognized actual body rather than the former candidate third field.
    row=projection(item,raw,meta)
    messages=public_chat(native_outputs(raw))
    require(messages,"no-recognized-public-chat")
    summary=row["summary"]
    actions=list(dict.fromkeys(m["action"] for m in messages))
    summary.update(title="eCashChat post" if actions==["post"] else "eCashChat message",
                   recordKind="human communication",opReturnText="\n".join(m["message"] for m in messages),
                   recordType={"id":"xec-chat-message","name":"eCashChat","output":messages[0]["output"],"subtypes":actions,
                               "payloadStatus":"native-format-verified"})
    return row

def main():
    p=argparse.ArgumentParser()
    for arg in ("core","state","dispatch-state"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    try:
        core=a.core.resolve(strict=True);d=private_state(a.dispatch_state);inherited_worker(d)
        work=private_state(a.state)
        require(not any(work.iterdir()),"publish-state-not-empty")
        stage=private_state(d/"xec-chat-backfill-001"/"stage")
        data=regular(stage,"manifest.json").read_bytes()
        require(len(data)<=2*1024*1024,"manifest-size")
        records=manifest_records(commands(core)("show","HEAD:"+RECEIPT),data)
        for y in sorted({r["year"] for r in records},reverse=True):
            print(json.dumps(publish_year(core,work,stage,y,[r for r in records if r["year"]==y],
                                          projection_fn=backfill_projection),sort_keys=True),flush=True)
        return 0
    except (OSError,subprocess.SubprocessError,ValueError,KeyError,TypeError,OverflowError) as e:
        print(json.dumps({"status":"not-verified","reason":str(e) if type(e) is ValueError and re.fullmatch("[a-z0-9-]{3,90}",str(e)) else type(e).__name__}),flush=True)
        return 2
if __name__=="__main__":sys.exit(main())
