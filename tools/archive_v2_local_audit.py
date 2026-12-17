#!/usr/bin/env python3
"""Read-only root-custody migration inventory; no API or archive mutation."""
import collections
import json
import os
from pathlib import Path, PurePosixPath
import re
import sqlite3
import subprocess

ROOT = Path(__file__).resolve().parents[2]
COINS = set("bitcoin bsv mvc litecoin digibyte dogecoin ravencoin ecash xec evm litecoinTestnet bsvTestnet".split())
RECORD = re.compile(r"(?:0x)?([0-9a-f]{64})(\.meta\.json|\.json|\.tx)$", re.I)
MAX_FALLBACK = 1000

def git(root, *args):
    return subprocess.check_output(["git", "--no-optional-locks", "-C", str(root), *args],
                                   stderr=subprocess.DEVNULL).decode("utf-8")

def height(value):
    if isinstance(value, str):
        try:
            value = int(value, 16 if value.lower().startswith("0x") else 10)
        except ValueError:
            return None
    return value if type(value) is int and 0 <= value <= 2**63-1 else None

def metadata_height(path):
    if not path.is_file() or path.resolve() != path or path.stat().st_size > 16*1024*1024:
        return None
    try:
        d = json.loads(path.read_text(encoding="utf-8"))
        if not isinstance(d, dict):
            return None
        tx = d.get("tx")
        nodes = [d, d.get("summary"), d.get("status"), tx]
        if isinstance(tx, dict):
            nodes.append(tx.get("status"))
        values = {h for n in nodes if isinstance(n, dict)
                  for k in ("blockHeight","blockheight","block_height","blockNumber","height")
                  if (h := height(n.get(k))) is not None}
        return next(iter(values)) if len(values) == 1 else None
    except (OSError, ValueError, TypeError, UnicodeError):
        return None

def catalog(root):
    db = root.parent / (root.name + "_transactions.sqlite3")
    summary = {"present": db.is_file() and not db.is_symlink()}
    rows = {}
    if not summary["present"]:
        return summary, rows
    try:
        with sqlite3.connect(db.as_uri()+"?mode=ro", uri=True, timeout=3) as conn:
            conn.execute("PRAGMA query_only=ON")
            summary["currencies"] = [
                {"coin": c, "chainId": chain, "records": n, "withHeight": known}
                for c, chain, n, known in conn.execute(
                    "SELECT currency,chain_id,count(*),count(block_height) FROM transactions GROUP BY currency,chain_id")
                if c.lower() in {x.lower() for x in COINS}]
            for coin, chain, txid, rel, h in conn.execute(
                    "SELECT currency,chain_id,lower(hex(txid)),raw_path,block_height FROM copies"):
                if height(h) is None or not isinstance(rel, str):
                    continue
                key = (coin.lower(), chain, txid, rel.removeprefix("data/"))
                if key in rows and rows[key] != h:
                    rows[key] = None
                else:
                    rows[key] = h
            summary["exactPathsWithHeight"] = sum(v is not None for v in rows.values())
    except (sqlite3.Error, OSError, TypeError, AttributeError) as exc:
        summary["error"] = type(exc).__name__
        rows.clear()
    return summary, rows

def audit(root, year):
    if not root.is_dir() or root.resolve() != root:
        return {"year":year,"available":False}
    if Path(git(root,"rev-parse","--show-toplevel").strip()).resolve() != root:
        return {"year":year,"available":False,"error":"not-independent-checkout"}
    before = git(root,"rev-parse","HEAD").strip()
    db, lookup = catalog(root)
    entries = {}
    for item in git(root,"ls-files","--stage","-z").split("\0"):
        if item:
            head, path = item.split("\t",1)
            mode, oid, stage = head.split()
            entries[path] = (mode,oid,stage)
    counts = collections.Counter()
    coins = collections.Counter()
    destinations = collections.defaultdict(list)
    for path, entry in entries.items():
        parts = PurePosixPath(path).parts
        legacy = parts[:2] == ("data","transactions")
        if legacy:
            tail = list(parts[2:])
        elif parts and parts[0] in COINS:
            tail = list(parts)
        else:
            continue
        if len(tail) < 2:
            counts["unclassified"] += 1
            continue
        coin = tail.pop(0)
        if coin not in COINS:
            counts["unknownLedgerPaths"] += 1
            continue
        chain = 0
        prefix = coin
        if coin == "evm":
            if not tail or not re.fullmatch(r"[1-9][0-9]*",tail[0]):
                counts["unclassified"] += 1
                continue
            chain = int(tail.pop(0))
            prefix += "/" + str(chain)
        if not tail:
            counts["unclassified"] += 1
            continue
        name = tail.pop()
        if name.endswith(".html"):
            counts["generatedHtmlCandidates"] += 1
            continue
        m = RECORD.fullmatch(name)
        if not m and name not in ("block.json","archive.json"):
            counts["unclassified"] += 1
            continue
        if entry[0] not in ("100644","100755") or entry[2] != "0":
            counts["nonregularOrUnmerged"] += 1
            continue
        if m and tail and tail[-1].lower() == m[1][:2].lower():
            # A two-character numeric block can be legitimate if the
            # preceding partition agrees; otherwise treat as TXID prefix.
            if not (len(tail)>=2 and tail[-1].isdigit() and tail[-2].isdigit()
                    and int(tail[-1])//1000==int(tail[-2])):
                tail.pop()
        h = None
        if len(tail)>=2 and tail[-1].isdigit() and tail[-2].isdigit() and int(tail[-1])//1000==int(tail[-2]):
            h = height(tail[-1])
        if m:
            counts["transactionFiles"] += 1
            coins[coin] += 1
            raw = path.removeprefix("data/")
            dbpath = raw.removesuffix(".meta.json")+".tx" if name.endswith(".meta.json") else raw
            dh = lookup.get((coin.lower(),chain,m[1].lower(),dbpath))
            if h is not None and dh is not None and h != dh:
                counts["pathCatalogDisagreements"] += 1
                continue
            if h is None and dh is not None:
                h = dh
                counts["heightRecoveredFromCatalog"] += 1
        if h is None and counts["metadataFallbackReads"] < MAX_FALLBACK:
            counts["metadataFallbackReads"] += 1
            candidate = root / path
            if name.endswith(".tx"):
                candidate = candidate.with_suffix(".meta.json")
            h = metadata_height(candidate)
            if h is not None:
                counts["heightRecoveredFromMetadata"] += 1
        if h is None:
            counts["unresolved"] += 1
            continue
        if m:
            name = m[1].lower()+m[2].lower()
        dest = f"{prefix}/{h//1000}/{h}/{name}"
        destinations[dest].append((path,entry))
        counts["resolved"] += 1
    for dest, sources in destinations.items():
        if len({entry for _,entry in sources}) > 1 or (dest in entries and not any(p==dest for p,_ in sources)):
            counts["destinationConflicts"] += 1
        else:
            if not any(p==dest for p,_ in sources):
                counts["moves"] += 1
            if len(sources)>1:
                counts["identicalGitBlobGroups"] += 1
    changes = git(root,"status","--porcelain","-z","--untracked-files=all")
    counts["untracked"] = sum(x.startswith("?? ") for x in changes.split("\0"))
    counts["trackedStatusEntries"] = sum(bool(re.match(r"^[ MADRCU?!][ MADRCU?!] ",x)) and not x.startswith("?? ") for x in changes.split("\0"))
    after = git(root,"rev-parse","HEAD").strip()
    return {"year":year,"available":True,"revision":before,"revisionStable":before==after,
            "trackedFiles":len(entries),"catalog":db,"byCoin":dict(coins),"counts":dict(counts),
            "scope":"Git index paths and exact catalog copies; bounded metadata fallback; not byte or chain validation"}

def main():
    print("CHISEL ARCHIVE V2 LOCAL AUDIT",flush=True)
    for year in range(2019,2028):
        try:
            result=audit(ROOT / f"chisel_{year}",year)
        except (OSError, ValueError, subprocess.CalledProcessError, UnicodeError) as exc:
            result={"year":year,"error":type(exc).__name__}
        print(json.dumps(result,sort_keys=True),flush=True)
    print("CHISEL DEBUG COMPLETE",flush=True)

if __name__ == "__main__":
    main()
