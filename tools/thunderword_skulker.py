#!/usr/bin/env python3
"""Bounded Bitcoin Main Thunderword address ingestion; no node, wallet or FileProxy."""
import argparse
import datetime as dt
import hashlib
import json
from pathlib import Path
import re
import tempfile
import time
from urllib.request import Request, urlopen
from mvc_skulker import Reader, pushes

ADDRESS = "1111111111111111111114oLvT2"
MARKER = "76a914" + "00" * 20 + "88ac"
BASE = "https://mempool.space/api"
UTC = dt.timezone.utc
MAX_RAW = 4_000_000

def hashid(value):
    if not isinstance(value, str) or not re.fullmatch(r"[0-9a-f]{64}", value):
        raise ValueError("Invalid hash")
    return value

def dsha(raw):
    return hashlib.sha256(hashlib.sha256(raw).digest()).digest()

def decode(raw):
    """Verify legacy or witness TXID from wire bytes, retain original witness."""
    r = Reader(raw)
    version = r.take(4)
    witness = raw[4:6] == b"\x00\x01"
    if witness:
        r.take(2)
    start = r.i
    n = r.compact()
    if not n or n > len(raw)//41:
        raise ValueError("Invalid input count")
    vin = []
    for _ in range(n):
        prev = r.take(32)
        index = r.num(4)
        script = r.script()
        seq = r.num(4)
        vin.append({"txid":prev[::-1].hex(),"vout":index,"scriptSig":{"hex":script.hex()},"sequence":seq})
    count = r.compact()
    if not count or count > len(raw)//9:
        raise ValueError("Invalid output count")
    vout = []
    for i in range(count):
        sats = r.num(8)
        if sats > 21_000_000*100_000_000:
            raise ValueError("Invalid output amount")
        script = r.script()
        spk = {"hex":script.hex()}
        if script.startswith(b"\x6a"):
            spk.update(type="nulldata",asm="OP_RETURN "+" ".join(p.hex() for p in pushes(script[1:])))
        elif script.hex() == MARKER:
            spk.update(type="pubkeyhash",addresses=[ADDRESS])
        vout.append({"n":i,"valueSat":sats,"value":sats/100_000_000,"scriptPubKey":spk})
    end = r.i
    if witness:
        any_items = False
        for item in vin:
            count = r.compact()
            if count > len(raw)-r.i:
                raise ValueError("Invalid witness count")
            item["txinwitness"] = [r.script().hex() for _ in range(count)]
            any_items |= bool(count)
        if not any_items:
            raise ValueError("Superfluous witness marker")
    lock = r.take(4)
    if r.i != len(raw):
        raise ValueError("Trailing transaction data")
    stripped = version + raw[start:end] + lock
    return {"coin":"bitcoin","txid":dsha(stripped)[::-1].hex(),"hash":dsha(raw)[::-1].hex(),
            "version":int.from_bytes(version,"little",signed=True),"size":len(raw),"hex":raw.hex(),
            "vin":vin,"vout":vout,"locktime":int.from_bytes(lock,"little"),"segwit":witness,
            "txidVerified":True,"txidAlgorithm":"sha256d-stripped" if witness else "sha256d"}

class API:
    def __init__(self, deadline, delay=.25):
        self.deadline, self.delay = deadline, delay
    def get(self, path, raw=False):
        remaining = self.deadline-time.monotonic()
        if remaining < 2:
            raise TimeoutError("Slice time budget reached")
        time.sleep(self.delay)
        with urlopen(Request(BASE+path,headers={"User-Agent":"Chisel-Thunderword/1","Accept":"text/plain" if raw else "application/json"}),timeout=min(15,remaining)) as response:
            body = response.read(2*MAX_RAW+1024)
        if raw:
            text = body.decode("ascii").strip()
            if not re.fullmatch(r"(?:[0-9a-fA-F]{2})+",text) or len(text)>2*MAX_RAW:
                raise ValueError("Invalid raw transaction")
            return bytes.fromhex(text)
        return json.loads(body)
    def page(self, after):
        rows = self.get("/address/"+ADDRESS+"/txs/chain"+("/"+hashid(after) if after else ""))
        if not isinstance(rows,list) or len(rows)>25:
            raise ValueError("Unexpected address page")
        ids = [hashid(row["txid"]) for row in rows]
        if len(set(ids)) != len(ids) or after in ids:
            raise ValueError("Repeated cursor or transaction")
        return rows

def atomic(path, obj):
    if any(p.is_symlink() for p in (path,*path.parents)):
        raise ValueError("Symlink in archive path")
    path.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.NamedTemporaryFile(mode="w",encoding="utf-8",dir=path.parent,delete=False) as f:
        tmp=Path(f.name)
        json.dump(obj,f,ensure_ascii=False,indent=2)
        f.write("\n")
    try:
        tmp.chmod(0o644)
        tmp.replace(path)
    finally:
        tmp.unlink(missing_ok=True)

def read(path, default):
    return json.loads(path.read_text()) if path.exists() else default

def metadata(row):
    status=row["status"]
    height,stamp=status["block_height"],status["block_time"]
    if status.get("confirmed") is not True or type(height) is not int or height<0 or type(stamp) is not int or stamp<=0:
        raise ValueError("Expected confirmed transaction metadata")
    return height,stamp,hashid(status["block_hash"])

def record(root, api, row, rows):
    txid=hashid(row["txid"])
    height,stamp,block=metadata(row)
    date=dt.datetime.fromtimestamp(stamp,UTC)
    iso=date.isocalendar()
    folder=Path("transactions/bitcoin")/f"{iso.year:04d}-W{iso.week:02d}"/str(height)/txid[:2]
    relative=folder/(txid+".json")
    key=("bitcoin",txid)
    # Existing archive records are immutable; resolve their existing path.
    if key in rows:
        relative=Path(rows[key]["rawPath"])
        if relative.is_absolute() or ".." in relative.parts or relative.parts[:2]!=("transactions","bitcoin"):
            raise ValueError("Invalid existing Bitcoin raw path")
    path=root/"data"/relative
    if path.exists():
        old=read(path,{})
        tx=decode(bytes.fromhex(old["hex"]))
        if tx["txid"]!=txid or old.get("blockHash")!=block:
            raise ValueError("Existing transaction differs; inspect possible reorg")
    else:
        tx=decode(api.get("/tx/"+txid+"/hex",raw=True))
        if tx["txid"]!=txid:
            raise ValueError("Raw TXID mismatch")
    if not any(v["scriptPubKey"]["hex"]==MARKER for v in tx["vout"]):
        raise ValueError("Address history entry does not pay the Main Thunderword")
    tx.update(blockHeight=height,blockTime=stamp,blockHash=block,source=BASE,
              selectionReasons=["main-thunderword"],indexAddress=ADDRESS)
    data=[]
    for v in tx["vout"]:
        script=bytes.fromhex(v["scriptPubKey"]["hex"])
        if script.startswith(b"\x6a"):
            data.append(b"".join(pushes(script[1:])))
    texts=[]
    for payload in data:
        try:
            s=payload.decode("utf-8")
            if all(c.isprintable() or c in "\r\n\t" for c in s):
                texts.append(s)
        except UnicodeDecodeError:
            pass
    summary={"coin":"bitcoin","ticker":"BTC","txid":txid,"blockTime":stamp,"blockHeight":height,
             "transactionBytes":tx["size"],"title":"Bitcoin Main Thunderword",
             "opReturnBytes":sum(map(len,data))}
    if texts:
        summary.update(opReturnText="\n".join(texts)[:4096],title=texts[0].splitlines()[0][:160] if texts[0].splitlines() else summary["title"])
    if not path.exists():
        atomic(path,tx)
    if key not in rows:
        rows[key]={"coin":"bitcoin","ticker":"BTC","txid":txid,"sourceId":"bitcoin",
                   "rawPath":relative.as_posix(),"streamLabel":"Bitcoin Main Thunderword","summary":summary,
                   "index":{"coin":"bitcoin","address":ADDRESS}}
    return txid

def scan(root,api,*,direction="backfill",limit=25,apply=False,start_after=None):
    year=int(root.name.removeprefix("chisel_"))
    checkpoint=root/"data/coverage/bitcoin/thunderword.json"
    index_path=root/"data/index/portal.index.json"
    manifest_path=root/"data/manifest.json"
    state=read(checkpoint,{"schema":"chisel-thunderword-cursor-v1","coin":"bitcoin","address":ADDRESS})
    if state.get("address")!=ADDRESS or state.get("coin")!="bitcoin":
        raise ValueError("Wrong checkpoint identity")
    index=read(index_path,{"version":1,"transactions":[]})
    manifest=read(manifest_path,{"version":1,"defaultIndex":"index/portal.index.json"})
    rows={(row["coin"],row["txid"]):row for row in index["transactions"]}
    before=len(rows)
    if start_after is not None and (direction!="backfill" or state.get("backfillAfter") or state.get("backfillDone")):
        raise ValueError("--start-after only initializes a fresh backfill")
    after=(state.get("backfillAfter") or start_after) if direction=="backfill" else state.get("latestAfter")
    if direction=="backfill" and state.get("backfillDone"):
        return {"direction":direction,"done":True,"added":0}
    anchor=state.get("head")
    top=state.get("latestTop")
    processed=0
    stop=None
    while processed<limit:
        try:
            page=api.page(after)
            if not page:
                stop="history-end"
                break
            if direction=="latest" and top is None:
                top=page[0]["txid"]
            if direction=="backfill" and not after and not anchor:
                anchor=page[0]["txid"]
            for row in page:
                if processed>=limit:
                    break
                txid=hashid(row["txid"])
                if direction=="latest" and txid==anchor:
                    stop="head-reached"
                    break
                _,stamp,_=metadata(row)
                actual=dt.datetime.fromtimestamp(stamp,UTC).year
                if actual<year:
                    stop="year-boundary"
                    break
                if actual==year:
                    if apply:
                        record(root,api,row,rows)
                    else:
                        print("candidate",txid,stamp)
                after=txid
                processed+=1
            if stop:
                break
        except (OSError,ValueError,KeyError,TypeError) as exc:
            stop="retry: "+str(exc)
            break
    if direction=="backfill":
        if after:
            state["backfillAfter"]=after
        if anchor and not state.get("head"):
            state["head"]=anchor
        if stop in ("year-boundary","history-end"):
            state["backfillDone"]=True
            state["boundaryAfter"]=after
    else:
        if stop in ("head-reached","history-end","year-boundary"):
            if top:
                state["head"]=top
            state.pop("latestAfter",None)
            state.pop("latestTop",None)
        else:
            if after:
                state["latestAfter"]=after
            if top:
                state["latestTop"]=top
    if apply:
        if len(rows)!=before:
            index["transactions"]=list(rows.values())
            atomic(index_path,index)
            manifest["records"]=len(rows)
            atomic(manifest_path,manifest)
        # Cursor is last, so a crash can only cause a repeat, not skip custody.
        if processed or stop in ("head-reached","history-end","year-boundary"):
            state["lastStop"]=stop or "batch-limit"
            atomic(checkpoint,state)
    result={"direction":direction,"examined":processed,"added":len(rows)-before,"after":after,"stop":stop or "batch-limit","apply":apply}
    print(json.dumps(result),flush=True)
    return result

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--archive",required=True,type=Path)
    p.add_argument("--direction",choices=["latest","backfill"],default="backfill")
    p.add_argument("--limit",type=int,default=25)
    p.add_argument("--seconds",type=int,default=75)
    p.add_argument("--start-after",help="Prior year's boundary cursor for fresh older archive")
    p.add_argument("--apply",action="store_true")
    args=p.parse_args()
    root=args.archive.resolve()
    if not root.is_dir() or not re.fullmatch(r"chisel_\d{4}",root.name) or not (root/"data/index/portal.index.json").is_file():
        p.error("Expected existing chisel_YEAR archive with catalog")
    if not 1<=args.limit<=100 or not 5<=args.seconds<=180:
        p.error("Invalid batch limits")
    result=scan(root,API(time.monotonic()+args.seconds),direction=args.direction,limit=args.limit,apply=args.apply,start_after=args.start_after)
    if str(result.get("stop","")).startswith("retry:"):
        return 75
    return 0

if __name__=="__main__":
    raise SystemExit(main())
