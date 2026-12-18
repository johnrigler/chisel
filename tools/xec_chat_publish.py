#!/usr/bin/env python3
"""Publish a receipt-pinned batch of verified chat transactions to annual Portal custody."""
import argparse
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path
import re
import subprocess
import sys

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import commands, gh, inherited_worker, parse, private_state, require
from xec_v2_publish_communication import install, allowed_changes, regular
from xec_chat_capture import native_outputs, marker_rows
from xec_airdrop_cohort import push_values
from xec_marker_index import valid_text

RECEIPT="debug/xec-chat-capture-001-v1.ts"
SELECTED="data/index/portal.index.json"
PINNED={"archive_layout.py":"9d82d71a44558938ef5104ac2e6d85736a053d52",
        "refresh_v2_custody.py":"74460c843068545c2fabd711f61e68478c552f25"}
WEEKLY="c4f71a8e5573631bea216072a12ae4bb537a1858"
ID=re.compile(r"[0-9a-f]{64}")

def digest(b):return hashlib.sha256(b).hexdigest()

def read_receipt(raw):
    require(b"CHISEL XEC CHAT CAPTURE EXIT CODE=0" in raw,"capture-not-successful")
    reports=[parse(line) for line in raw.splitlines() if line.startswith(b"{")]
    require(len(reports)==1,"capture-report-count")
    r=reports[0]
    require(r.get("schema")=="chisel-xec-chat-capture-v1" and r.get("workload")=="xec-chat-capture-001" and
            r.get("status") in ("ok","partial") and 1<=len(r.get("records",[]))<=12,"capture-report-invalid")
    seen=set()
    for item in r["records"]:
        i=item["txid"]; h=item["height"]; y=item["year"]; t=item["blockTime"]
        require(ID.fullmatch(i) and i not in seen and type(h) is int and h>0 and y in (2025,2026)
            and datetime.fromtimestamp(t,timezone.utc).year==y and item["path"]==f"xec/{h//1000}/{h}/{i}.tx"
            and ID.fullmatch(item["wireSha256"]) and 10<=item["bytes"]<=1048576,"capture-coordinate")
        seen.add(i)
    return r["records"]

def projection(item,raw,meta):
    i=item["txid"]; h=item["height"]; y=item["year"]; t=item["blockTime"]; path=item["path"]
    require(digest(raw)==item["wireSha256"] and len(raw)==item["bytes"] and
            hashlib.sha256(hashlib.sha256(raw).digest()).digest()[::-1].hex()==i,"native-recheck")
    require(meta.get("schema")=="chisel-native-transaction-v1" and meta.get("coin")=="xec" and
        meta.get("txid")==i and meta.get("blockHeight")==h and meta.get("blockTime")==t and
        meta.get("source")=="chronik" and meta.get("size")==len(raw) and
        ID.fullmatch(meta.get("blockHash","")) and meta.get("selectionReasons")==["xec-chat-marker"] and
        meta.get("wireSha256")==digest(raw) and meta.get("txidVerified") is True,"native-sidecar-recheck")
    markers=marker_rows(native_outputs(raw))
    require(markers and [{k:v for k,v in m.items() if k!="message"} for m in markers]==item["markers"],
            "decoded-marker-recheck")
    texts=[]; subtypes=[]; candidate=False
    outputs=native_outputs(raw)
    for m in markers:
        if m["format"]=="classic-text":texts.append(m["message"])
        elif m["format"]=="classic-text-extra-fields":
            # The surveyed batch consistently uses chat + a four-byte subfield
            # + a variable-length field. Label the third field as a candidate
            # until its subtype is independently documented; never confuse the
            # four-byte subfield with a conversational body.
            pushes=push_values(outputs[m["output"]])
            if len(pushes)==3 and len(pushes[1])==4 and valid_text(pushes[1]):
                subtypes.append(pushes[1].decode("utf-8"))
                if valid_text(pushes[2]):
                    texts.append(pushes[2].decode("utf-8")); candidate=True
    summary={"txid":i,"coin":"ecash","ticker":"XEC","blockTime":t,
        "blockHeight":h,"transactionBytes":len(raw),
        "title":("eCashChat · candidate message" if candidate else "eCashChat message") if texts else "eCashChat · unclassified marker",
        "recordKind":"human communication" if texts else "protocol marker",
        "recordType":{"id":"xec-chat-message" if texts else "xec-chat-marker","name":"eCashChat","output":markers[0]["output"]}}
    if texts: summary["opReturnText"]="\n".join(texts)
    if subtypes: summary["recordType"]["subtypes"]=subtypes
    if candidate: summary["recordType"]["payloadStatus"]="candidate-third-push"
    return {"txid":i,"coin":"ecash","ticker":"XEC","sourceId":"ecash","rawPath":path,"archivePathBase":"root",
            "archiveYear":y,"streamLabel":"XEC archive","summary":summary}

def verified_json_alias(archive, item, raw):
    """Recognize a preserved V2 JSON view of the exact existing native record."""
    path=item["path"][:-3]+".json"
    capture=parse(regular(archive,path).read_bytes())
    wire=capture.get("hex")
    require(capture.get("schema")=="chisel-verified-utxo-json-capture-v1"
            and capture.get("coin")=="ecash" and capture.get("txid")==item["txid"]
            and capture.get("txidVerified") is True and capture.get("txidAlgorithm")=="sha256d"
            and capture.get("wireSha256")==digest(raw) and capture.get("size")==len(raw)
            and capture.get("blockHeight")==item["height"] and capture.get("blockTime")==item["blockTime"]
            and capture.get("blockHash")==item["blockHash"]
            and isinstance(wire,str) and wire.lower()==raw.hex(),"existing-portal-custody-conflict")
    return path

def merge(doc,rows,alias=None):
    allrows=doc if isinstance(doc,list) else doc["transactions"]
    require(isinstance(allrows,list),"portal-index-invalid")
    existing={r.get("txid"):r for r in allrows if r.get("coin") in ("xec","ecash")}
    for row in rows:
        if row["txid"] in existing:
            previous=existing[row["txid"]]
            require(previous.get("rawPath")==row["rawPath"] or
                    (alias is not None and alias(previous,row)),"existing-portal-custody-conflict")
            # Preserve existing curated presentation, never overwrite it.
            continue
        allrows.append(row)
    if isinstance(doc,dict) and "records" in doc:doc["records"]=len(allrows)
    return doc

def publish_year(core,work,stage,year,items,projection_fn=projection,*,preserve_duplicate_pairs=False):
    repo=f"johnrigler/chisel_{year}"
    uri=f"https://github.com/{repo}.git"
    api=parse(gh("repos/"+repo))
    require(api["full_name"]==repo and api["private"] is False and api["default_branch"]=="main","archive-identity")
    archive=work/f"chisel_{year}"
    commands(work)("clone","--depth=1","--branch=main","--no-tags",uri,str(archive),timeout=500)
    g=commands(archive)
    tip=g("rev-parse","HEAD").decode().strip()
    require(re.fullmatch("[0-9a-f]{40}",tip) and not g("status","--porcelain") and
        parse(g("show","HEAD:archive-layout.json"))=={"schema":"chisel-archive-layout-v2","pathBase":"root"} and
        not g("ls-tree","HEAD","--","data/transactions"),"archive-v2-not-verified")
    for p,pin in PINNED.items():
        require(g("rev-parse","HEAD:"+p).decode().strip()==pin and
                g("hash-object",str(archive/p)).decode().strip()==pin,"archive-generator-drift")
    weekly=core/"tools/archive_weekly.py"
    require(commands(core)("hash-object",str(weekly)).decode().strip()==WEEKLY,"weekly-generator-drift")
    files={}; rows=[]; duplicates={}; portal_paths={}
    for item in items:
        path=item["path"]; side=path[:-3]+".meta.json"
        raw=regular(stage/str(year),path).read_bytes()
        sidebytes=regular(stage/str(year),side).read_bytes()
        rows.append(projection_fn(item,raw,parse(sidebytes)))
        if preserve_duplicate_pairs and ((archive/path).exists() or (archive/side).exists()):
            existing=regular(archive,path).read_bytes()
            old=parse(regular(archive,side).read_bytes())
            require(existing==raw and old.get("txid")==item["txid"] and old.get("wireSha256")==digest(raw)
                    and old.get("blockHeight")==item["height"] and old.get("blockTime")==item["blockTime"]
                    and old.get("blockHash")==item["blockHash"],"existing-native-custody-conflict")
            duplicates[item["txid"]]=(item,raw)
        else:
            files[path]=raw; files[side]=sidebytes
    new=install(archive,files)
    if new:g("add","--",*sorted(new))
    p=archive/SELECTED
    require(p.is_file() and not p.is_symlink(),"portal-index-missing")
    def alias(previous,row):
        ident=row["txid"]
        if (ident not in duplicates or previous.get("rawPath")!=row["rawPath"][:-3]+".json"
                or previous.get("coin")!="ecash" or previous.get("archivePathBase")!="root"
                or previous.get("archiveYear")!=year):
            return False
        item,raw=duplicates[ident]
        portal_paths[ident]=verified_json_alias(archive,item,raw)
        return True
    doc=merge(parse(p.read_bytes()),rows,alias if preserve_duplicate_pairs else None)
    p.write_text(json.dumps(doc,ensure_ascii=False,separators=(",",":"))+"\n")
    # Regenerate V2 custody and weekly indexes with the same tools as annual maintenance.
    # For 2026 verify its vendored reader before using the archive generators.
    def python(*args):
        subprocess.run([sys.executable,"-B",*args],cwd=archive,check=True,timeout=420,
                       stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    if year==2026:
        require(g("hash-object",str(archive/"archive_core.py")).decode().strip()=="ee263f0f135433f4771a25ec5cb4bc581e99b6ab","archive-core-drift")
        python("archive_core.py","verify","core","archive.json")
    python("-c","from pathlib import Path; from refresh_v2_custody import refresh_v2; refresh_v2(Path.cwd())")
    python(str(weekly),".","--apply")
    g("add","--",SELECTED,"data/index/custody","data/index/weekly","data/weekly.manifest.json")
    allowed_changes(g("diff","--cached","--name-status","-z","--no-renames"),new)
    updated=parse(p.read_bytes()); allrows=updated if isinstance(updated,list) else updated["transactions"]
    for item in items:
        shard=parse((archive/"data/index/custody"/(item["txid"][:2]+".json")).read_bytes())
        require(any(x["txid"]==item["txid"] and x["coin"]=="ecash" and item["path"] in x["paths"] for x in shard["records"])
            and any(x["txid"]==item["txid"] and x["coin"]=="ecash" and x["rawPath"]==portal_paths.get(item["txid"],item["path"]) for x in allrows),
            "derived-custody-or-portal-missing")
    commit=tip
    if g("diff","--cached","--name-only"):
        g("commit","-m","Archive verified eCashChat messages in common Chisel Portal")
        commit=g("rev-parse","HEAD").decode().strip()
        require(g("rev-parse","HEAD^").decode().strip()==tip,"publication-parent")
    def remote():return g("ls-remote","--exit-code",uri,"refs/heads/main").decode().split()[0]
    require(remote()==tip,"archive-main-advanced")
    if commit!=tip:g("push",f"git@github.com:{repo}.git",f"{commit}:refs/heads/main",timeout=160)
    require(remote()==commit,"archive-push-needs-reconciliation")
    return {"year":year,"revision":commit,"records":len(rows),
            "readable":sum("opReturnText" in r["summary"] for r in rows),"status":"published-on-github"}

def main():
    p=argparse.ArgumentParser()
    for arg in ("core","state","dispatch-state"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    try:
        core=a.core.resolve(strict=True); d=private_state(a.dispatch_state); inherited_worker(d)
        work=private_state(a.state)
        require(not any(work.iterdir()),"publish-state-not-empty")
        records=read_receipt(commands(core)("show","HEAD:"+RECEIPT))
        stage=private_state(d/"xec-chat-capture-001"/"stage")
        for y in sorted({r["year"] for r in records},reverse=True):
            print(json.dumps(publish_year(core,work,stage,y,[r for r in records if r["year"]==y]),sort_keys=True),flush=True)
        return 0
    except (OSError,subprocess.SubprocessError,ValueError,KeyError,TypeError,OverflowError) as e:
        print(json.dumps({"status":"not-verified","reason":str(e) if type(e) is ValueError and re.fullmatch("[a-z0-9-]{3,90}",str(e)) else type(e).__name__}),flush=True)
        return 2
if __name__=="__main__":sys.exit(main())
