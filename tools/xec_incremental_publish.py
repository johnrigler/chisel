#!/usr/bin/env python3
"""Publish a sealed first 2026 XEC drop slice through the annual archive writer."""
import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import subprocess
import sys

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import commands, inherited_worker, parse, private_state, require
from xec_v2_publish_communication import regular
from xec_chat_publish import publish_year
from xec_incremental_ingestion import ID, PAGES, SCHEMA, SIZE, WORKLOAD, YEAR, digest, drop_messages, native_outputs, txhash

RECEIPT="debug/xec-incremental-ingestion-001-v1.ts"
CAPTURE_PROGRAM_BLOB="01caaf5fab0dc0dae395ebc37fcbf4463e3e2a98"

def records(receipt, content):
    require(b"CHISEL XEC INCREMENTAL INGESTION EXIT CODE=0" in receipt.splitlines(),"capture-not-successful")
    reports=[parse(x) for x in receipt.splitlines() if x.startswith(b"{")]
    require(len(reports)==1,"capture-receipt-count")
    report=reports[0]
    require(report.get("schema")==SCHEMA and report.get("workload")==WORKLOAD and report.get("status")=="ok"
            and report.get("surveyOverlap")==2 and report.get("checkpointAdvanced") is False
            and 0<report.get("sampled",0)<=SIZE*PAGES and report.get("manifestSha256")==digest(content),"capture-receipt-mismatch")
    manifest=parse(content)
    require(manifest.get("coverage")=={k:v for k,v in report.items() if k not in ("manifestSha256","provider")},"capture-coverage-mismatch")
    rows=manifest["records"]
    require(0<=len(rows)==report.get("selected")<=report["sampled"],"capture-count-mismatch")
    seen=set()
    for r in rows:
        ident=r["txid"]; h=r["height"]
        require(ID.fullmatch(ident) and ident not in seen and type(h) is int and h>0 and r["year"]==YEAR
                and datetime.fromtimestamp(r["blockTime"],timezone.utc).year==YEAR
                and r["path"]==f"xec/{h//1000}/{h}/{ident}.tx"
                and ID.fullmatch(r["wireSha256"]) and ID.fullmatch(r["blockHash"])
                and 10<=r["bytes"]<=1048576,"capture-coordinate")
        seen.add(ident)
    return rows

def projection(r, raw, meta):
    ident=r["txid"]; h=r["height"]; t=r["blockTime"]
    require(len(raw)==r["bytes"] and txhash(raw)==ident and digest(raw)==r["wireSha256"],
            "native-recheck")
    expected={"schema":"chisel-native-transaction-v1","coin":"xec","txid":ident,"blockHeight":h,"blockTime":t,
              "blockHash":r["blockHash"],"size":len(raw),"source":"chronik","txidAlgorithm":"sha256d",
              "txidVerified":True,"wireSha256":digest(raw),"selectionReasons":["xec-drop-message"]}
    require(meta==expected,"native-sidecar-recheck")
    messages=drop_messages(native_outputs(raw));require(messages,"missing-native-drop")
    s={"txid":ident,"coin":"ecash","ticker":"XEC","blockTime":t,"blockHeight":h,"transactionBytes":len(raw),
       "recordKind":"human communication","opReturnText":"\n".join(m[2] for m in messages),
       "recordType":{"id":"xec-drop-message","name":"eCash drop","output":messages[0][0],"targetTokenId":messages[0][1]}}
    return {"txid":ident,"coin":"ecash","ticker":"XEC","sourceId":"ecash","rawPath":r["path"],"archivePathBase":"root",
            "archiveYear":YEAR,"streamLabel":"XEC archive","summary":s}

def main():
    p=argparse.ArgumentParser()
    for k in ("core","state","dispatch-state"):p.add_argument("--"+k,type=Path,required=True)
    a=p.parse_args()
    try:
        core=a.core.resolve(strict=True); dispatch=private_state(a.dispatch_state); inherited_worker(dispatch)
        work=private_state(a.state); require(not any(work.iterdir()),"publish-state-not-empty")
        stage=private_state(dispatch/WORKLOAD/"stage")
        manifest=regular(stage,"manifest.json").read_bytes(); require(len(manifest)<=2*1024*1024,"manifest-size")
        git=commands(core)
        receipt=git("show","HEAD:"+RECEIPT)
        revisions=re.findall(rb"(?m)^sourceRevision=([0-9a-f]{40})$",receipt)
        require(len(revisions)==1,"invalid-capture-revision")
        revision=revisions[0].decode()
        require(git("merge-base","--is-ancestor",revision,"HEAD")==b"" and
                git("rev-parse",revision+":tools/xec_incremental_ingestion.py").decode().strip()==CAPTURE_PROGRAM_BLOB,
                "capture-source-drift")
        selected=records(receipt,manifest)
        outcome=publish_year(core,work,stage,YEAR,selected,projection_fn=projection,preserve_duplicate_pairs=True) if selected else {"year":YEAR,"records":0,"status":"nothing-to-publish"}
        print(json.dumps(outcome,sort_keys=True),flush=True)
        return 0
    except (OSError,subprocess.SubprocessError,ValueError,KeyError,TypeError,OverflowError) as e:
        print(json.dumps({"status":"not-verified","reason":str(e) if type(e) is ValueError and re.fullmatch("[a-z0-9-]{3,90}",str(e)) else type(e).__name__}),flush=True)
        return 2

if __name__=="__main__":
    sys.exit(main())
