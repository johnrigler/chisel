#!/usr/bin/env python3
"""Metadata-only Content Guard audit. No blobs, provider calls or locators in output."""
import argparse
import json
import subprocess
from pathlib import Path
from content_guard import restricted


def audit(checkouts):
    total = 0
    matched = 0
    unavailable = 0
    for checkout in checkouts:
        try:
            data = subprocess.check_output(
                ["git", "-C", str(checkout), "ls-tree", "-r", "-z", "--name-only", "HEAD"],
                stderr=subprocess.DEVNULL,
            )
        except (OSError, subprocess.CalledProcessError):
            unavailable += 1
            continue
        for raw in data.split(b"\0"):
            if not raw:
                continue
            total += 1
            name = raw.decode("utf-8", errors="replace")
            if restricted(name):
                matched += 1
    return {"schema": "chisel-content-guard-audit-v2", "repositoriesChecked": len(checkouts)-unavailable,
            "repositoriesUnavailable": unavailable, "pathsChecked": total, "restrictedPaths": matched}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("checkouts", type=Path, nargs="+")
    result = audit(parser.parse_args().checkouts)
    print(json.dumps(result, sort_keys=True))
    return int(bool(result["restrictedPaths"] or result["repositoriesUnavailable"]))


if __name__ == "__main__":
    raise SystemExit(main())
