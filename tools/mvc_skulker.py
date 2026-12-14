#!/usr/bin/env python3
"""Read-only, bounded MVC discovery and annual archive writer."""
import argparse
import datetime as dt
import hashlib
import json
import os
from pathlib import Path
import re
import tempfile
import time
from urllib.request import Request, urlopen

BASE = "https://api.microvisionchain.com/open-api-mvc"

def hashid(s):
    if not isinstance(s,str) or not re.fullmatch(r"[0-9a-f]{64}",s):
        raise ValueError("Invalid hash")
    return s

def sha(b): return hashlib.sha256(b).digest()
def dsha(b): return sha(sha(b))

class Reader:
    def __init__(self,b): self.b,self.i=b,0
    def take(self,n):
        if n<0 or self.i+n>len(self.b): raise ValueError("Truncated transaction")
        a=self.b[self.i:self.i+n]
        self.i+=n
        return a
    def num(self,n): return int.from_bytes(self.take(n),"little")
    def compact(self):
        n=self.num(1)
        if n<253: return n
        v=self.num({253:2,254:4,255:8}[n])
        if v<{253:253,254:65536,255:4294967296}[n]:
            raise ValueError("Noncanonical CompactSize")
        return v
    def script(self): return self.take(self.compact())

def pushes(s):
    r=Reader(s)
    while r.i<len(s):
        op=r.num(1)
        try:
            if op<=75: yield r.take(op)
            elif op in (76,77,78): yield r.take(r.num(1<<(op-76)))
        except ValueError: return

def decode(raw, coin="mvc"):
    # Transaction version alone cannot identify the chain's TXID algorithm.
    if coin not in ("mvc", "bsv"):
        raise ValueError("Unsupported wire ledger")
    r=Reader(raw)
    version=int.from_bytes(r.take(4),"little",signed=True)
    vin,vout=[],[]
    ins,unlocks,outs=bytearray(),bytearray(),bytearray()
    for _ in range(r.compact()):
        prev=r.take(36)
        script=r.script()
        seq=r.take(4)
        ins.extend(prev+seq)
        unlocks.extend(sha(script))
        v={"txid":prev[:32][::-1].hex(),"vout":int.from_bytes(prev[32:],"little"),
           "scriptSig":{"hex":script.hex()},"sequence":int.from_bytes(seq,"little")}
        if prev==b"\0"*32+b"\xff"*4: v["coinbase"]=script.hex()
        vin.append(v)
    for i in range(r.compact()):
        amount=r.take(8)
        script=r.script()
        outs.extend(amount+sha(script))
        spk={"hex":script.hex()}
        offset=2 if script.startswith(b"\x00\x6a") else 1 if script.startswith(b"\x6a") else 0
        if offset:
            spk.update(type="nulldata",asm="OP_RETURN "+" ".join(p.hex() for p in pushes(script[offset:])))
        sat=int.from_bytes(amount,"little",signed=True)
        if sat<0: raise ValueError("Negative output")
        vout.append({"n":i,"valueSat":sat,"value":sat/100000000,"scriptPubKey":spk})
    lock=r.take(4)
    if r.i!=len(raw) or not vin or not vout: raise ValueError("Invalid transaction boundaries")
    # MVC consensus reference: mvc-labs/microvisionchain src/hash.h TxSerializeHash.
    if coin == "mvc" and version>=10:
        root=raw[:4]+lock+len(vin).to_bytes(4,"little")+len(vout).to_bytes(4,"little")
        digest,algorithm=dsha(root+sha(ins)+sha(unlocks)+sha(outs)),"mvc-metatxid"
    else:
        digest,algorithm=dsha(raw),"sha256d"
    return {"coin":coin,"txid":digest[::-1].hex(),"version":version,"size":len(raw),
            "hex":raw.hex(),"vin":vin,"vout":vout,"locktime":int.from_bytes(lock,"little"),
            "txidAlgorithm":algorithm}

def reasons(tx,minimum):
    # Ordinary coinbase transactions are noise; unusually large ones are evidence.
    if any("coinbase" in v for v in tx["vin"]):
        return ["large-coinbase"] if tx["size"] >= 1024 * 1024 else []
    result=[]
    if tx["size"]>=minimum: result.append("transaction-size")
    scripts=[bytes.fromhex(v["scriptPubKey"]["hex"]) for v in tx["vout"]]
    if any(s.startswith((b"\x6a",b"\x00\x6a")) for s in scripts): result.append("data-output")
    scripts += [bytes.fromhex(v["scriptSig"]["hex"]) for v in tx["vin"]]
    if any(p.lower() in (b"metaid",b"metaid.io",b"ord",b"mvc",b"19hxigv4qybv3thpqvcueqyq1pzzvdoaut") for s in scripts for p in pushes(s)):
        result.append("protocol-marker-candidate")
    return result

class API:
    def __init__(self,delay): self.delay=delay
    def get(self,path):
        for attempt in range(3):
            time.sleep(self.delay)
            try:
                with urlopen(Request(BASE+path,headers={"Accept":"application/json","User-Agent":"Chisel-MVC/1"}),timeout=30) as r:
                    return json.load(r)
            except (OSError,ValueError):
                if attempt==2: raise
                time.sleep(2**attempt)

def merkle(ids):
    layer=[bytes.fromhex(x)[::-1] for x in ids]
    if not layer: raise ValueError("Empty Merkle tree")
    while len(layer)>1:
        if len(layer)%2: layer.append(layer[-1])
        layer=[dsha(layer[i]+layer[i+1]) for i in range(0,len(layer),2)]
    return layer[0][::-1].hex()

def block_ids(api,height):
    b=api.get("/block/"+str(height))
    count=b.get("txCount")
    if b.get("height")!=height or type(count) is not int or count<1:
        raise ValueError("Invalid block metadata")
    hashid(b.get("blockHash"))
    root=hashid(b.get("merkleRoot"))
    # A one-leaf Merkle tree is the displayed transaction ID itself.
    # The acquisition stage must still independently verify the raw MVC TXID.
    if count==1:
        return b,[root]
    path="/block/"+str(height)+"/tx"
    response=api.get(path)
    data=response.get("data") or {}
    ids=data.get("tx")
    def incomplete():
        return ValueError("Incomplete enumeration: "+json.dumps({
            "requestedHeight":height,"returnedHeight":b.get("height"),
            "blockHash":b.get("blockHash"),"blockTxCount":count,
            "code":response.get("code"),"message":response.get("message"),
            "num_tx":data.get("num_tx"),"returned":len(ids) if isinstance(ids,list) else None,
            "txType":type(ids).__name__,"dataKeys":list(data),
            "responseKeys":list(response)
        }))
    if (b.get("height")!=height or response.get("code")!=0 or not isinstance(ids,list)
        or not ids or not isinstance(count,int) or len(ids)>count or count!=data.get("num_tx")):
        raise incomplete()
    ids=[hashid(x) for x in ids]
    if len(set(ids))!=len(ids): raise ValueError("Duplicate TXID")
    hashid(b.get("blockHash"))
    root=hashid(b.get("merkleRoot"))
    if len(ids)==count:
        if merkle(ids)!=root: raise ValueError("Merkle mismatch")
        return b,ids

    # Upstream default.controller.ts and default.service.ts:
    # cursor is a zero-based transaction offset (skip); size is take.
    # Request bounded pages explicitly, starting at offset zero.
    collected=[]
    seen=set()
    while len(collected)<count:
        cursor=len(collected)
        size=min(100,count-cursor)
        result=api.get(path+"?cursor="+str(cursor)+"&size="+str(size))
        payload=result.get("data") or {}
        part=payload.get("tx")
        if (result.get("code")!=0 or payload.get("num_tx")!=count
            or not isinstance(part,list) or not part or len(part)>size):
            raise ValueError(str(incomplete())+"; invalid cursor page at "+str(cursor))
        part=[hashid(x) for x in part]
        if len(set(part))!=len(part) or seen.intersection(part):
            raise ValueError(str(incomplete())+"; repeated or overlapping cursor page at "+str(cursor))
        collected.extend(part)
        seen.update(part)
    if merkle(collected)!=root:
        raise ValueError("Merkle mismatch after cursor pagination")
    return b,collected


def save(root,tx):
    year=dt.datetime.fromtimestamp(tx["blockTime"],dt.timezone.utc).year
    if root.name!="chisel_"+str(year): raise ValueError("Archive year mismatch")
    base=root/"data"/"transactions"/"mvc"
    height=str(tx["blockHeight"])
    name=tx["txid"]+".json"
    iso=dt.datetime.fromtimestamp(tx["blockTime"],dt.timezone.utc).isocalendar()
    weekly=base/f"{iso.year:04d}-W{iso.week:02d}"/height
    path=base/str(tx["blockHeight"]//1000)/height/name
    for existing in (path, base/height/name, weekly/name, weekly/tx["txid"][:2]/name, base/height/tx["txid"][:2]/name):
        if existing.exists():
            old=json.loads(existing.read_text())
            if old.get("hex")!=tx["hex"] or old.get("blockHash")!=tx["blockHash"]: raise ValueError("Archive conflict")
            return False
    path.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.NamedTemporaryFile(mode="w",encoding="utf-8",dir=path.parent,delete=False) as f:
        temp=Path(f.name)
        json.dump(tx,f,ensure_ascii=False,indent=2)
        f.write("\n")
    try: os.link(temp,path)
    finally: temp.unlink()
    return True

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--start",type=int)
    p.add_argument("--blocks",type=int,default=100)
    p.add_argument("--direction",choices=["backward","forward"],default="backward")
    p.add_argument("--archives",type=Path,help="Parent of existing chisel_YEAR checkouts; omit for dry run")
    p.add_argument("--delay",type=float,default=.25)
    p.add_argument("--min-bytes",type=int,default=1000)
    p.add_argument("--all",action="store_true",help="Save all verified transactions, including coinbase")
    a=p.parse_args()
    if not 1<=a.blocks<=10000 or not a.delay>=.1 or a.min_bytes<1: p.error("Invalid scan limits")
    api=API(a.delay)
    info=api.get("/block/info")
    if info.get("chain")!="main": raise ValueError("Expected mainnet")
    tip=int(info["blocks"])
    start=a.start if a.start is not None else tip
    if not 1<=start<=tip: p.error("Start outside chain")
    step=-1 if a.direction=="backward" else 1
    total={"blocks":0,"transactions":0,"selected":0,"written":0}
    for height in range(start,start+step*a.blocks,step):
        if not 1<=height<=tip: break
        b,ids=block_ids(api,height)
        stamp=int(b["timestamp"])//1000
        year=dt.datetime.fromtimestamp(stamp,dt.timezone.utc).year
        if a.archives:
            root=a.archives.expanduser()/("chisel_"+str(year))
            if not root.is_dir(): raise ValueError("Missing archive: "+str(root))
        selected=[]
        for ordinal,txid in enumerate(ids):
            tx=decode(bytes.fromhex(api.get("/tx/"+txid+"/raw")["hex"]))
            if tx["txid"]!=txid: raise ValueError("TXID mismatch: "+txid)
            why=reasons(tx,a.min_bytes)
            total["transactions"]+=1
            if why or a.all:
                tx.update(blockHeight=height,blockHash=b["blockHash"],blockTime=stamp,
                          blockOrdinal=ordinal,source=BASE,txidVerified=True,selectionReasons=why or ["all"])
                selected.append(tx)
        if api.get("/block/"+str(height)).get("blockHash")!=b["blockHash"]: raise ValueError("Block changed")
        for tx in selected:
            if a.archives: total["written"]+=int(save(root,tx))
        total["selected"]+=len(selected)
        total["blocks"]+=1
        print(json.dumps({"height":height,"year":year,"txCount":len(ids),"selected":len(selected),
                          "selection":[{"txid":t["txid"],"size":t["size"],"reasons":t["selectionReasons"]} for t in selected]}),flush=True)
    print(json.dumps(total),flush=True)

if __name__=="__main__": main()
