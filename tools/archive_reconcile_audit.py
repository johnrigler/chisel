#!/usr/bin/env python3
"""Read-only Git inventory of unpublished annual captures. No network or writes."""
import argparse
from collections import Counter, defaultdict
import json
import os
from pathlib import Path
import re
import subprocess
import sys

CORE = Path(__file__).resolve().parents[1]
SAMPLE = 8


def git(root, *args):
    return subprocess.check_output(["git", "-C", str(root), *args],
                                   stderr=subprocess.DEVNULL).decode("utf-8")


def paths(root, *args):
    return [p for p in git(root, "ls-files", "-z", *args).split("\0") if p]


def audit(root, year, file_identity, read_metadata, read_native_capture):
    if Path(git(root, "rev-parse", "--show-toplevel").strip()).resolve() != root:
        raise ValueError("Not an independent archive")
    tracked = paths(root, "--", "data/transactions")
    untracked = paths(root, "--others", "--exclude-standard")
    identities = defaultdict(list)
    for path in tracked:
        key = file_identity(path.removeprefix("data/"))
        if key:
            identities[key].append(path)
    counts, sizes, samples = Counter(), Counter(), defaultdict(list)
    candidates = defaultdict(list)
    for path in untracked:
        p = root / path
        if not path.startswith("data/transactions/"):
            counts["other_untracked"] += 1
            if len(samples["other_untracked"]) < SAMPLE:
                samples["other_untracked"].append(path)
            continue
        rel = path.removeprefix("data/")
        key = file_identity(rel)
        try:
            if p.resolve() != p or not p.is_file():
                raise ValueError("Nonregular or redirected path")
            if path.endswith(".meta.json") and (root / path.removesuffix(".meta.json")).with_suffix(".tx").is_file():
                counts["native_sidecar"] += 1
                continue
            if not key:
                raise ValueError("Unrecognized transaction pathname")
            if p.suffix == ".tx":
                meta, _, _ = read_native_capture(p, rel, year)
            else:
                if p.stat().st_size > 12 * 1024 * 1024:
                    raise ValueError("Oversize JSON capture")
                meta = read_metadata(p, rel, year)
            if meta[4] is None:
                raise ValueError("Missing block height")
            candidates[key].append((path, meta, p.stat().st_size))
        except (OSError, ValueError, TypeError, UnicodeError, KeyError, OverflowError) as exc:
            counts["invalid_or_review"] += 1
            if len(samples["invalid_or_review"]) < SAMPLE:
                samples["invalid_or_review"].append({"path": path, "reason": type(exc).__name__ + ": " + str(exc)[:140] if isinstance(exc, ValueError) and not isinstance(exc, json.JSONDecodeError) else type(exc).__name__})
    for key, rows in candidates.items():
        for path, meta, size in rows:
            if key in identities:
                category = "already_tracked_identity"
            elif len(rows) != 1:
                category = "duplicate_untracked_identity"
            else:
                category = "new_valid_identity"
            counts[category] += 1
            sizes[category] += size
            if len(samples[category]) < SAMPLE:
                samples[category].append({"path": path, "coin": key[0],
                                          "blockTime": meta[3], "blockHeight": meta[4]})
    return {"year": year, "branch": git(root, "branch", "--show-current").strip(),
            "head": git(root, "rev-parse", "HEAD").strip(),
            "tracked_transaction_paths": len(tracked),
            "untracked_paths": len(untracked),
            "tracked_changes": len(git(root, "status", "--porcelain", "--untracked-files=no").splitlines()),
            "counts": dict(counts), "bytes": dict(sizes), "samples": dict(samples),
            "verification": "local filename, network, block timestamp and height consistency; not independent chain verification"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("years", nargs="+")
    parser.add_argument("--fileproxy", type=Path, default=CORE.parent / "fileProxy")
    args = parser.parse_args()
    sys.path.insert(0, str(args.fileproxy.resolve()))
    from fileproxy.core import load_config, roots_from
    from fileproxy.archive_audit import archive_year, file_identity
    from fileproxy.transaction_catalog import read_metadata, read_native_capture
    roots = roots_from(load_config())
    failures = 0
    for year in dict.fromkeys(args.years):
        if not re.fullmatch(r"20[0-9]{2}|legacy", year):
            parser.error("Invalid archive year")
        try:
            matches = [base for name, base in roots.items() if archive_year(name, base) == year]
            if len(matches) != 1:
                raise ValueError("Missing or ambiguous registered archive")
            base = matches[0]
            root = (base.parent if base.name == "data" else base).resolve()
            print(json.dumps(audit(root, year, file_identity, read_metadata, read_native_capture), indent=2), flush=True)
        except (OSError, ValueError, subprocess.CalledProcessError) as exc:
            failures += 1
            print(json.dumps({"year": year, "error": type(exc).__name__}), flush=True)
    print(json.dumps({"complete": not failures, "failedArchives": failures, "readOnly": True}), flush=True)
    return int(bool(failures))


if __name__ == "__main__":
    sys.exit(main())
