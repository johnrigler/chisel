#!/usr/bin/env python3
"""Read-only inventory of committed annual archive files and index coverage.

Run on any clean Git checkout; no API, server, packages, or database needed.
Counts are custody observations, not a claim of complete blockchain coverage.
"""
import argparse
from collections import Counter
import datetime as dt
import json
from pathlib import Path, PurePosixPath
import re
import subprocess

TXID = re.compile(r"(?:0x)?[0-9a-f]{64}", re.I)
NAME = re.compile(r"chisel_(?:[0-9]{4}|legacy)")
UTC = dt.timezone.utc


def tracked(root):
    out = subprocess.check_output(["git", "-C", str(root), "ls-files", "-z"])
    return {p for p in out.decode("utf-8").split("\0") if p}


def safe_path(name):
    if not isinstance(name, str) or not name or "\\" in name or ":" in name:
        return False
    p = PurePosixPath(name)
    return not p.is_absolute() and ".." not in p.parts and p.as_posix() == name


def identity(path):
    p = PurePosixPath(path)
    if p.suffix != ".json" or not TXID.fullmatch(p.stem):
        return None
    if len(p.parts) >= 4 and p.parts[:2] == ("data", "transactions"):
        return p.parts[2], p.stem.lower()
    return None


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
    counts = Counter()
    other = Counter()
    copies = Counter()
    paths_by_id = {}
    for path in sorted(files):
        key = identity(path)
        if key:
            counts[key[0]] += 1
            copies[key] += 1
            paths_by_id.setdefault(key, []).append(path)
        elif PurePosixPath(path).suffix == ".json" and TXID.fullmatch(PurePosixPath(path).stem):
            other["/".join(PurePosixPath(path).parts[:2])] += 1
    cfg = json.loads((root / "archive.json").read_text())
    manifest = json.loads((root / "data/manifest.json").read_text())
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

    for relative in locations:
        path = "data/" + relative
        if path not in files or not (root / path).is_file() or (root / path).is_symlink():
            issue("missing_index", path)
            continue
        doc = json.loads((root / path).read_text())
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
            key = (coin, txid.lower())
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
            raw = "data/" + raw
            if raw not in files:
                issue("missing_raw_file", raw)
            elif identity(raw) != key:
                issue("raw_path_identity_mismatch", raw)
    if manifest.get("records") != count:
        issue("manifest_count_mismatch", f"declared={manifest.get('records')} actual={count}")
    return {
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
