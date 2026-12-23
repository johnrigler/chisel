#!/usr/bin/env python3
"""Read-only inventory of committed annual archive files and index coverage.

Run on any clean Git checkout; no API, server, packages, or database needed.
Counts are custody observations, not a claim of complete blockchain coverage.
"""
import argparse
from collections import Counter
import datetime as dt
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import subprocess
from archive_v2_pages import coordinates, strict_marker

TXID = re.compile(r"(?:0x)?[0-9a-f]{64}", re.I)
NAME = re.compile(r"chisel_(?:[0-9]{4}|legacy)")
UTC = dt.timezone.utc


def tracked(root):
    out = subprocess.check_output(["git", "-C", str(root), "ls-tree", "-r", "--name-only", "-z", "HEAD"])
    return {p for p in out.decode("utf-8").split("\0") if p}


def safe_path(name):
    if not isinstance(name, str) or not name or "\\" in name or ":" in name:
        return False
    p = PurePosixPath(name)
    return not p.is_absolute() and ".." not in p.parts and p.as_posix() == name


def identity(path, root_layout=False):
    if root_layout:
        item = coordinates(path)
        if item and item[2] and item[3] in ("tx", "json"):
            network, _, txid, _ = item
            return ("ecash" if network == "xec" else network), txid
        return None
    p = PurePosixPath(path)
    if p.suffix not in (".json", ".tx") or not TXID.fullmatch(p.stem):
        return None
    if len(p.parts) >= 4 and p.parts[:2] == ("data", "transactions"):
        coin = p.parts[2]
        if coin == "evm" and p.parts[3].isdigit():
            coin += "/" + p.parts[3]
        return coin, p.stem.lower().removeprefix("0x")
    return None


def committed(root, path):
    return subprocess.check_output(["git", "-C", str(root), "show", "HEAD:" + path])



def in_year(value, name):
    if not isinstance(value, (int, float)) or isinstance(value, bool) or value <= 0:
        return False
    try:
        year = dt.datetime.fromtimestamp(value, UTC).year
    except (ValueError, OverflowError, OSError):
        return False
    return year < 2019 if name == "chisel_legacy" else year == int(name[-4:])


def audit(root):
    name = root.name
    if not NAME.fullmatch(name):
        raise ValueError("Expected an annual checkout named chisel_YEAR or chisel_legacy")
    files = tracked(root)
    root_layout = "archive-layout.json" in files
    if root_layout:
        strict_marker(committed(root, "archive-layout.json"))
        if any(p.startswith(("data/transactions/", "ecash/")) for p in files):
            raise ValueError("Mixed custody layouts")
    counts = Counter()
    other = Counter()
    copies = Counter()
    paths_by_id = {}
    for path in sorted(files):
        key = identity(path, root_layout)
        if key:
            counts[key[0]] += 1
            copies[key] += 1
            paths_by_id.setdefault(key, []).append(path)
        elif PurePosixPath(path).suffix == ".json" and TXID.fullmatch(PurePosixPath(path).stem):
            other["/".join(PurePosixPath(path).parts[:2])] += 1
    cfg = json.loads(committed(root, "archive.json"))
    manifest = json.loads(committed(root, "data/manifest.json"))
    locations = [manifest["defaultIndex"]] + [p["path"] for p in manifest.get("pages", [])]
    if len(locations) != len(set(locations)):
        raise ValueError("Duplicate manifest index paths")
    if not all(safe_path(p) for p in locations):
        raise ValueError("Unsafe manifest index path")
    indexed = set()
    rows_by_coin = Counter()
    issues = Counter()
    samples = {}
    count = 0

    def issue(kind, detail):
        issues[kind] += 1
        samples.setdefault(kind, [])
        if len(samples[kind]) < 10:
            samples[kind].append(str(detail)[:300])

    primary_bytes = None
    for relative in locations:
        path = "data/" + relative
        if path not in files:
            issue("missing_index", path)
            continue
        payload = committed(root, path)
        if relative == "index/portal.index.json":
            primary_bytes = payload
        doc = json.loads(payload)
        rows = doc if isinstance(doc, list) else doc["transactions"]
        if not isinstance(rows, list):
            raise ValueError("Index transactions must be an array")
        for row in rows:
            count += 1
            summary = row.get("summary") or {}
            coin = row.get("coin") or summary.get("coin")
            txid = row.get("txid") or summary.get("txid")
            if not isinstance(coin, str) or not isinstance(txid, str) or not TXID.fullmatch(txid):
                issue("invalid_index_identity", txid)
                continue
            if coin == "evm":
                chain = row.get("chainId") or summary.get("chainId")
                if str(chain).isdigit():
                    coin += "/" + str(chain)
            if coin == "xec":
                coin = "ecash"
            key = (coin, txid.lower().removeprefix("0x"))
            rows_by_coin[coin] += 1
            if key in indexed:
                issue("duplicate_index_identity", key)
            indexed.add(key)
            stamp = summary.get("blockTime") or row.get("blockTime")
            if summary.get("blockTimeEstimated") or not in_year(stamp, name):
                issue("unverified_or_wrong_year", key)
            raw = row.get("rawPath")
            if not safe_path(raw):
                issue("missing_or_unsafe_raw_path", key)
                continue
            raw = raw if root_layout else "data/" + raw
            if raw not in files:
                issue("missing_raw_file", raw)
            elif identity(raw, root_layout) != key:
                issue("raw_path_identity_mismatch", raw)
    if manifest.get("records") != count:
        issue("manifest_count_mismatch", f"declared={manifest.get('records')} actual={count}")
    coverage = {}
    for network in sorted({k[0] for k in copies} | {k[0] for k in indexed}):
        stored = {k for k in copies if k[0] == network}
        shown = {k for k in indexed if k[0] == network}
        coverage[network] = {"stored": len(stored), "indexed": len(shown),
                             "unindexed": len(stored - shown), "unbacked": len(shown - stored)}
    if root_layout and "data/index/custody/manifest.json" in files:
        custody = json.loads(committed(root, "data/index/custody/manifest.json"))
        if custody.get("records") != len(copies) or custody.get("files") != sum(copies.values()):
            issue("custody_manifest_count_mismatch", "Physical tree and custody manifest differ")
        shard_paths = set()
        shard_ids = set()
        for prefix in (f"{n:02x}" for n in range(256)):
            path = f"data/index/custody/{prefix}.json"
            if path not in files:
                issue("missing_custody_shard", path)
                continue
            shard = json.loads(committed(root, path))
            if (shard.get("schema") != "chisel-custody-shard-v1" or shard.get("prefix") != prefix
                    or shard.get("pathBase") != "root" or str(shard.get("year")) != name[-4:]):
                issue("invalid_custody_shard", path)
                continue
            for record in shard.get("records", []):
                coin, txid = record.get("coin"), record.get("txid")
                if coin == "evm":
                    coin += "/" + str(record.get("chainId"))
                if coin == "xec":
                    coin = "ecash"
                key = (coin, txid)
                if key in shard_ids or not isinstance(txid,str) or not txid.startswith(prefix):
                    issue("invalid_custody_shard_identity", key)
                shard_ids.add(key)
                for raw in record.get("paths", []):
                    if not isinstance(raw,str) or identity(raw, True) != key or raw not in files:
                        issue("invalid_custody_shard_path", key)
                        continue
                    shard_paths.add(raw)
        if shard_ids != copies.keys():
            issue("custody_shard_identity_mismatch", f"missing={len(copies.keys()-shard_ids)} extra={len(shard_ids-copies.keys())}")
        physical = {p for paths in paths_by_id.values() for p in paths}
        if shard_paths != physical:
            issue("custody_shard_path_mismatch", f"missing={len(physical-shard_paths)} extra={len(shard_paths-physical)}")
    if "data/weekly.manifest.json" in files and primary_bytes is not None:
        weekly = json.loads(committed(root,"data/weekly.manifest.json"))
        if (weekly.get("records") != count or weekly.get("sourceBytes") != len(primary_bytes)
                or weekly.get("sourceSha256") != hashlib.sha256(primary_bytes).hexdigest()):
            issue("weekly_manifest_source_mismatch", "Weekly index is not derived from the current Portal index")
        all_pages = 0
        for page in weekly.get("pages", []):
            path = page.get("path")
            if not safe_path(path) or "data/" + path not in files:
                issue("missing_weekly_page", path)
            if page.get("coin") == "all":
                all_pages += page.get("records", 0)
        if all_pages != count:
            issue("weekly_manifest_count_mismatch", all_pages)
    return {
        "pathBase": "root" if root_layout else "data",
        "networkCoverage": coverage,
        "archive": name, "commit": subprocess.check_output(
            ["git", "-C", str(root), "rev-parse", "HEAD"], text=True).strip(),
        "core": cfg.get("core"), "manifestRecords": manifest.get("records"),
        "indexRows": count, "indexRowsByCoin": dict(sorted(rows_by_coin.items())),
        "trackedTransactionFiles": sum(counts.values()),
        "trackedFilesByDirectory": dict(sorted(counts.items())),
        "uniquePathIdentities": len(copies),
        "duplicatePathIdentities": sum(n > 1 for n in copies.values()),
        "unindexedPathIdentities": len(copies.keys() - indexed),
        "indexedWithoutCanonicalPathIdentity": len(indexed - copies.keys()),
        "otherTxidNamedJsonFiles": dict(sorted(other.items())),
        "issues": dict(sorted(issues.items())), "samples": samples,
        "scope": "Tracked filenames and declared default/page index rows only; no consensus verification or raw payload inspection.",
    }


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("archive", type=Path)
    p.add_argument("--output", type=Path)
    a = p.parse_args()
    result = audit(a.archive.resolve())
    rendered = json.dumps(result, indent=2, sort_keys=True) + "\n"
    if a.output:
        a.output.write_text(rendered)
    print(rendered, end="")


if __name__ == "__main__":
    main()
