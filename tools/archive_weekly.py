#!/usr/bin/env python3
"""Generate optional ISO-week and currency catalog shards from an annual index.

No network, no raw transaction reads, no dependencies, no automatic commit.
The existing manifest and full index remain unchanged.
"""
import argparse
import datetime as dt
import hashlib
import json
from pathlib import Path
import re
import sys
import tempfile
from collections import defaultdict

UTC = dt.timezone.utc

def encode(doc):
    return (json.dumps(doc, ensure_ascii=False, separators=(",", ":")) + "\n").encode("utf-8")

def partition(rows, year):
    groups = defaultdict(list)
    for row in rows:
        summary = row.get("summary") or {}
        stamp = summary.get("blockTime") or row.get("blockTime")
        if isinstance(stamp, bool) or not isinstance(stamp, (int, float)):
            raise ValueError("Missing blockTime for " + str(row.get("txid")))
        day = dt.datetime.fromtimestamp(stamp, UTC)
        if day.year != year:
            raise ValueError("Out-of-year blockTime for " + str(row.get("txid")))
        iso = day.isocalendar()
        week = f"{iso.year:04d}-W{iso.week:02d}"
        coin = str(row.get("coin") or summary.get("coin") or "").lower()
        if not re.fullmatch(r"[a-z0-9_-]+", coin):
            raise ValueError("Missing or invalid currency for " + str(row.get("txid")))
        groups[(week, "all")].append(row)
        if coin == "all":
            raise ValueError("Reserved currency all")
        groups[(week, coin)].append(row)
    return groups

def prepare(root):
    year = int(root.name.removeprefix("chisel_"))
    data = root / "data"
    source = data / "index/portal.index.json"
    raw = source.read_bytes()
    doc = json.loads(raw)
    rows = doc if isinstance(doc, list) else doc["transactions"]
    groups = partition(rows, year)
    files = {}
    pages = []
    for (week, coin), records in sorted(groups.items(), reverse=True):
        payload = encode({"transactions": records})
        digest = hashlib.sha256(payload).hexdigest()
        rel = f"index/weekly/{week}/{coin}-{digest[:16]}.json"
        files[rel] = payload
        pages.append({"week": week, "coin": coin, "path": rel,
                      "records": len(records), "bytes": len(payload), "sha256": digest})
    if not rows:
        payload = encode({"transactions": []})
        files["index/weekly/empty.json"] = payload
    default = next((p["path"] for p in pages if p["coin"] == "all"), "index/weekly/empty.json")
    manifest = {"schema": "chisel-weekly-index-v1", "year": year,
                "source": "index/portal.index.json",
                "sourceSha256": hashlib.sha256(raw).hexdigest(),
                "sourceBytes": len(raw), "records": len(rows),
                "defaultIndex": default, "remoteBaseUrls": [], "pages": pages}
    files["weekly.manifest.json"] = encode(manifest)
    return source, raw, files, manifest

def write(root, rel, payload):
    dest = root / "data" / rel
    if any(p.is_symlink() for p in [dest, *dest.parents] if p != root and p.is_relative_to(root)):
        raise ValueError("Symlink in output: " + str(dest))
    if dest.is_file() and dest.read_bytes() == payload:
        return False
    dest.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=dest.parent, delete=False) as f:
        tmp = Path(f.name)
        f.write(payload)
    try:
        tmp.replace(dest)
    finally:
        tmp.unlink(missing_ok=True)
    return True

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    root = args.archive.resolve()
    if not re.fullmatch(r"chisel_\d{4}", root.name):
        parser.error("Expected annual archive checkout named chisel_YYYY")
    source, raw, files, manifest = prepare(root)
    print(f"Source: {manifest['records']:,} records, {len(raw):,} bytes")
    for p in manifest["pages"]:
        print(f"{p['week']} {p['coin']:12s} {p['records']:7,d} rows {p['bytes']:10,d} bytes")
    print(f"{len(files)-1} catalog shards; original index preserved.")
    if args.apply:
        changed = 0
        # Immutable shard filenames allow readers of a previous manifest to
        # complete their requests. No obsolete shards are deleted here.
        for rel, payload in files.items():
            if rel != "weekly.manifest.json":
                changed += write(root, rel, payload)
        if source.read_bytes() != raw:
            raise SystemExit("Source changed during generation; rerun before publishing")
        changed += write(root, "weekly.manifest.json", files["weekly.manifest.json"])
        print(f"Changed {changed} files. Review and stage only data/weekly.manifest.json and data/index/weekly/")
    else:
        print("Dry run. Add --apply to write derived catalogs.")

if __name__ == "__main__":
    main()
