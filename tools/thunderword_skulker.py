#!/usr/bin/env python3
"""Address-driven public archive ingestion. BTC confirmed-history adapter.
No keys, no signing, no RPC writes. One bounded batch; no automatic Git push.
"""
import argparse
import datetime as dt
import json
import os
from pathlib import Path
import re
import tempfile
import time
from urllib.request import Request, urlopen
from mvc_skulker import Reader, dsha, pushes, hashid

ADDRESS = "1111111111111111111114oLvT2"
MARKER = bytes.fromhex("76a914" + "00"*20 + "88ac")
BASE = "https://mempool.space/api"
UTC = dt.timezone.utc

class API:
    def __init__(self, delay=.2, seconds=90):
        self.delay=delay
        self.deadline=time.monotonic()+seconds
    def get(self,path,raw=False):
        time.sleep(self.delay)
        left=self.deadline-time.monotonic()
        if left<=0: raise TimeoutError("Scan budget exhausted; checkpoint unchanged")
        with urlopen(Request(BASE+path,headers={"User-Agent":"Chisel-Thunderword/1","Accept":"text/plain" if raw else "application/json"}),timeout=min(15,left)) as r:
            data=r.read(8*1024*1024+1)
        if len(data)>8*1024*1024: raise ValueError("Oversize provider response")
        return data.decode("ascii").strip() if raw else json.loads(data)
    def page(self,after):
        return self.get("/address/"+ADDRESS+"/txs/chain"+("/"+hashid(after) if after else ""))
    def raw(self,txid):
        return bytes.fromhex(self.get("/tx/"+hashid(txid)+"/hex",raw=True))

def decode_btc(raw):
    """Independently hash stripped serialization, preserving complete witness bytes."""
    r=Reader(raw)
    version=r.take(4)
    witness=raw[4:6]==b"\x00\x01"
    if witness:r.take(2)
    begin=r.i
    count=r.compact()
    if not count:raise ValueError("Zero inputs")
    vin=[]
    for _ in range(count):
        prev=r.take(36);script=r.script();sequence=r.num(4)
        row={"txid":prev[:32][::-1].hex(),"vout":int.from_bytes(prev[32:],"little"),
             "scriptSig":{"hex":script.hex()},"sequence":sequence}
        if prev==b"\0"*32+b"\xff"*4:row["coinbase"]=script.hex()
        vin.append(row)
    count=r.compact()
    if not count:raise ValueError("Zero outputs")
    vout=[]
    for n in range(count):
        value=r.num(8);script=r.script()
        if value>21000000*100000000:raise ValueError("Invalid Bitcoin output")
        spk={"hex":script.hex()}
        if script==MARKER:spk.update(type="pubkeyhash",addresses=[ADDRESS])
        elif script.startswith(b"\x6a"):
            spk.update(type="nulldata",asm="OP_RETURN "+" ".join(p.hex() for p in pushes(script[1:])))
        vout.append({"n":n,"valueSat":value,"value":value/100000000,"scriptPubKey":spk})
    end=r.i
    if witness:
        for row in vin:row["txinwitness"]=[r.script().hex() for _ in range(r.compact())]
        if not any(row["txinwitness"] for row in vin):raise ValueError("Empty witness")
    lock=r.take(4)
    if r.i!=len(raw):raise ValueError("Trailing transaction data")
    txid=dsha(version+raw[begin:end]+lock)[::-1].hex()
    return {"coin":"bitcoin","txid":txid,"version":int.from_bytes(version,"little",signed=True),
            "size":len(raw),"hex":raw.hex(),"vin":vin,"vout":vout,"locktime":int.from_bytes(lock,"little"),
            "segwit":witness,"txidVerified":True}

def stamp_info(row):
    txid=hashid(row.get("txid"))
    status=row.get("status") or {}
    stamp,height=status.get("block_time"),status.get("block_height")
    if status.get("confirmed") is not True or type(stamp) is not int or stamp<=0 or type(height) is not int or height<0:
        raise ValueError("Expected confirmed dated address history")
    return txid,stamp,height,hashid(status.get("block_hash"))

def relative(tx):
    day=dt.datetime.fromtimestamp(tx["blockTime"],UTC)
    iso=day.isocalendar()
    return Path("data/transactions/bitcoin")/f"{iso.year:04d}-W{iso.week:02d}"/str(tx["blockHeight"])/tx["txid"][:2]/(tx["txid"]+".json")

def atomic(path,doc):
    path.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.NamedTemporaryFile(mode="w",encoding="utf-8",dir=path.parent,delete=False) as f:
        temp=Path(f.name)
        json.dump(doc,f,ensure_ascii=False,indent=2)
        f.write("\n")
    try:
        temp.chmod(0o644);os.replace(temp,path)
    finally:temp.unlink(missing_ok=True)

def summarize(tx):
    texts=[];data_bytes=0
    for out in tx["vout"]:
        script=bytes.fromhex(out["scriptPubKey"]["hex"])
        if not script.startswith(b"\x6a"):continue
        for part in pushes(script[1:]):
            data_bytes+=len(part)
            try:
                s=part.decode("utf-8")
                if s and all(c.isprintable() or c in "\r\n\t" for c in s):texts.append(s)
            except UnicodeDecodeError:pass
    full="\n".join(texts)
    summary={"txid":tx["txid"],"coin":"bitcoin","ticker":"BTC","blockHeight":tx["blockHeight"],
             "blockTime":tx["blockTime"],"transactionBytes":tx["size"],"title":full[:120] or "Bitcoin Main Thunderword transaction",
             "thunderword":ADDRESS,"opReturnBytes":data_bytes}
    if full:summary["opReturnText"]=full[:8192]
    return summary

def preserve(root,txs):
    catalog=root/"data/index/portal.index.json";manifest=root/"data/manifest.json"
    doc=json.loads(catalog.read_text());rows=doc if isinstance(doc,list) else doc["transactions"]
    ids={(r["coin"],r["txid"]):r for r in rows}
    new=[]
    for tx in txs:
        key=("bitcoin",tx["txid"]);existing=ids.get(key)
        dest=root/relative(tx)
        if existing:
            p=root/"data"/existing["rawPath"]
            if not p.resolve().is_relative_to((root/"data/transactions").resolve()):raise ValueError("Invalid archive path")
            if not p.is_file():raise ValueError("Missing indexed raw transaction")
            old=json.loads(p.read_text())
            if old.get("hex")!=tx["hex"] or old.get("blockHash")!=tx["blockHash"]:raise ValueError("Archive conflict")
            continue
        if dest.exists():
            old=json.loads(dest.read_text())
            if old.get("hex")!=tx["hex"] or old.get("blockHash")!=tx["blockHash"]:raise ValueError("Archive conflict")
        else:atomic(dest,tx)
        row={"txid":tx["txid"],"coin":"bitcoin","ticker":"BTC","sourceId":"bitcoin",
             "rawPath":relative(tx).relative_to("data").as_posix(),"streamLabel":"Bitcoin Main Thunderword",
             "summary":summarize(tx)}
        rows.append(row);ids[key]=row;new.append(row)
    if new:
        atomic(catalog,doc)
        info=json.loads(manifest.read_text());info["records"]=len(rows);atomic(manifest,info)
    return len(new)

def scan(root,api,mode="backfill",pages=1,start_after=None,dry=False):
    year=int(root.name.removeprefix("chisel_"))
    if not re.fullmatch(r"chisel_\d{4}",root.name):raise ValueError("Expected chisel_YYYY checkout")
    checkpoint=root/"data/coverage/bitcoin/thunderword.json"
    state=json.loads(checkpoint.read_text()) if checkpoint.exists() else {"schema":"chisel-address-scan-v1","address":ADDRESS,"coin":"bitcoin","year":year}
    if any(state.get(k)!=v for k,v in {"address":ADDRESS,"coin":"bitcoin","year":year}.items()):raise ValueError("Wrong checkpoint")
    if start_after and (mode!="backfill" or "backfillCursor" in state):raise ValueError("--start-after only initializes new backfill")
    after=state.get("backfillCursor") or start_after if mode=="backfill" else state.get("headCursor")
    if mode=="backfill" and state.get("backfillComplete"):return {"complete":True,"written":0}
    anchor=state.get("headAnchor")
    head_candidate=state.get("headCandidate")
    seen=set();total={"pages":0,"examined":0,"written":0,"markerOutputs":0}
    for _ in range(pages):
        rows=api.page(after)
        if not isinstance(rows,list) or len(rows)>25:raise ValueError("Unexpected address page")
        txs=[];done=False;last=after
        for row in rows:
            txid,stamp,height,block_hash=stamp_info(row)
            if txid==after or txid in seen:raise ValueError("Repeated pagination cursor")
            seen.add(txid)
            if mode=="head" and txid==anchor:done=True;break
            y=dt.datetime.fromtimestamp(stamp,UTC).year
            if y<year:
                done=True
                if mode=="backfill":state["olderYearCursor"]=last;state["olderYear"]=y
                break
            last=txid
            if y!=year:continue
            total["examined"]+=1
            if mode=="head" and not head_candidate:head_candidate=txid
            # Raw TXID validation and exact marker script, not merely provider tags.
            tx=decode_btc(api.raw(txid))
            if tx["txid"]!=txid:raise ValueError("Raw transaction TXID mismatch: "+txid)
            if not any(o["scriptPubKey"]["hex"]==MARKER.hex() for o in tx["vout"]):
                continue
            tx.update(blockHeight=height,blockHash=block_hash,blockTime=stamp,source=BASE,
                      selectionReasons=["main-thunderword-output"],discoveryAddress=ADDRESS,
                      blockMetadataSource="provider-confirmed-history")
            txs.append(tx);total["markerOutputs"]+=1
        if not rows or len(rows)<25:done=True
        if not dry:total["written"]+=preserve(root,txs)
        total["pages"]+=1
        if mode=="backfill":
            state["backfillCursor"]=last;state["backfillComplete"]=done
            if not anchor and rows and not state.get("headCursor"):
                state["headAnchor"]=stamp_info(rows[0])[0]
        else:
            if done:
                state["headAnchor"]=head_candidate or anchor
                state.pop("headCursor",None);state.pop("headCandidate",None)
            else:state.update(headCursor=last,headCandidate=head_candidate)
        state["lastBatch"]=total.copy()
        if not dry:atomic(checkpoint,state)
        after=last
        print(json.dumps({"mode":mode,"cursor":after,"complete":done,**total}),flush=True)
        if done:break
    return total

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("archive",type=Path)
    p.add_argument("--coin",choices=["bitcoin"],default="bitcoin")
    p.add_argument("--mode",choices=["backfill","head"],default="backfill")
    p.add_argument("--pages",type=int,default=1)
    p.add_argument("--seconds",type=int,default=90)
    p.add_argument("--start-after")
    p.add_argument("--dry-run",action="store_true")
    a=p.parse_args()
    if not 1<=a.pages<=10 or not 15<=a.seconds<=180:p.error("Invalid scan limits")
    if a.start_after:hashid(a.start_after)
    root=a.archive.expanduser().resolve()
    if not root.is_dir():p.error("Missing annual archive checkout")
    scan(root,API(seconds=a.seconds),a.mode,a.pages,a.start_after,a.dry_run)
if __name__=="__main__":main()
