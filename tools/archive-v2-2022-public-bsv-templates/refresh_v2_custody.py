"""Regenerate derived root-relative V2 custody shards and enrich existing Portal catalog refs."""
from collections import defaultdict
import json
from pathlib import PurePosixPath
import re
import subprocess
import tempfile

from archive_layout import NETWORKS, active_path_base

TXID=re.compile(r"[0-9a-f]{64}")
DECIMAL=re.compile(r"0|[1-9][0-9]*")
EVM_CHAIN=re.compile(r"[1-9][0-9]*")


def physical_identity(relative):
    parts=PurePosixPath(relative).parts
    if len(parts) not in (4,5) or parts[0] not in NETWORKS.values() or PurePosixPath(relative).as_posix()!=relative:
        return None
    coin=parts[0]
    if (coin=="evm")!=(len(parts)==5):
        return None
    chain=0
    if coin=="evm":
        if not EVM_CHAIN.fullmatch(parts[1]):
            return None
        chain=int(parts[1])
    bucket,height,name=parts[-3:]
    if not DECIMAL.fullmatch(bucket) or not DECIMAL.fullmatch(height) or int(height)//1000!=int(bucket):
        return None
    suffix,sep,fmt=name.rpartition(".")
    if not sep or fmt not in ("tx","json") or not TXID.fullmatch(suffix):
        return None
    return ("ecash" if coin=="xec" else coin,chain,suffix)


def row_identity(row):
    summary=row.get("summary") or {}
    coin=row.get("coin") or summary.get("coin") or ""
    txid=str(row.get("txid") or summary.get("txid") or "").lower().removeprefix("0x")
    if coin in ("xec","ecash"):coin="ecash"
    chain=row.get("chainId") or summary.get("chainId") or 0
    if (coin=="evm" and not EVM_CHAIN.fullmatch(str(chain))) or not TXID.fullmatch(txid):
        raise ValueError("Portal row requires an exact transaction and network identity")
    return coin,int(chain) if coin=="evm" else 0,txid


def index_custody(tracked,root):
    groups=defaultdict(list)
    for name in tracked:
        if not name or name.split("/")[0] not in NETWORKS.values():
            continue
        p=root/name
        if p.is_symlink() or not p.is_file() or any(par.is_symlink() for par in p.parents):
            raise ValueError("Missing or symlinked root custody")
        key=physical_identity(name)
        if key is not None:
            groups[key].append(name)
        elif p.name not in ("block.json","archive.json") and not p.name.endswith(".meta.json"):
            raise ValueError("Unrecognized tracked V2 file")
    for copies in groups.values():
        copies.sort(key=lambda p:(not p.endswith(".tx"),p))
    return groups


def annotate_rows(doc,groups,year):
    rows=doc if isinstance(doc,list) else doc["transactions"]
    for row in rows:
        key=row_identity(row)
        copies=groups.get(key)
        if not copies:
            raise ValueError("Portal row is not backed by exact root custody")
        previous=row.get("rawPath")
        # A curated existing format takes precedence when it remains one of
        # the approved exact paths. Otherwise use native-first canonical data.
        row.update(rawPath=previous if previous in copies else copies[0],archivePathBase="root",archiveYear=year)
    return len(rows)


def dump(path,value):
    path.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.NamedTemporaryFile(mode="w",encoding="utf-8",dir=path.parent,delete=False) as f:
        json.dump(value,f,ensure_ascii=False,separators=(",",":"));f.write("\n")
        tmp=f.name
    from pathlib import Path
    p=Path(tmp)
    try:
        p.chmod(0o644)
        p.replace(path)
    finally:
        p.unlink(missing_ok=True)


def refresh_v2(root):
    if active_path_base(root)!="root":
        raise ValueError("V2 marker required")
    name=root.name if root.name.startswith("chisel_") else ""
    year=int(name.removeprefix("chisel_"))
    tracked=subprocess.check_output(["git","-C",str(root),"ls-files","-z"]).decode().split("\0")
    groups=index_custody(tracked,root)
    targets=[root/"data/index/portal.index.json"]+sorted((root/"data/index/selected").glob("*.json"))
    updates=[]
    for p in targets:
        if p.exists():
            if p.is_symlink():raise ValueError("Symlinked Portal catalog")
            original=json.loads(p.read_text())
            annotate_rows(original,groups,year)
            updates.append((p,original))
    shards=defaultdict(list)
    for (coin,chain,txid),copies in sorted(groups.items()):
        row={"coin":coin,"txid":txid,"paths":copies,"archivePathBase":"root"}
        if chain:row["chainId"]=chain
        shards[txid[:2]].append(row)
    base=root/"data/index/custody"
    for i in range(256):
        prefix=f"{i:02x}"
        dump(base/(prefix+".json"),{"schema":"chisel-custody-shard-v1","year":year,"prefix":prefix,
                                  "pathBase":"root","records":shards[prefix]})
    dump(base/"manifest.json",{"schema":"chisel-custody-v1","year":year,"pathBase":"root",
                              "records":len(groups),"files":sum(map(len,groups.values())),
                              "shardPattern":"{prefix}.json"})
    for p,d in updates:dump(p,d)
    return {"year":year,"pathBase":"root","records":len(groups),"catalogsUpdated":len(updates)}
