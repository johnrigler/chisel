#!/usr/bin/env python3
"""Synchronize recovered annual archives and refresh FileProxy catalogs.
Preserve local changes in Git stashes; never publish them or rewrite history.
"""
import argparse
import datetime as dt
import json
from pathlib import Path
import sqlite3
import subprocess
import sys

from archive_reconcile_audit import CORE, git
from archive_reconcile_publish import check_origin


def ref(root, name):
    try:
        return git(root, "rev-parse", "--verify", name).strip()
    except subprocess.CalledProcessError:
        return None


def sync_archive(root, year):
    if Path(git(root, "rev-parse", "--show-toplevel").strip()).resolve() != root:
        raise ValueError("Not an independent annual checkout")
    if git(root, "branch", "--show-current").strip() != "main":
        raise ValueError("Annual checkout is not on main")
    check_origin(root, year)
    git(root, "fetch", "origin", "main")
    head, upstream = ref(root, "HEAD"), ref(root, "origin/main")
    if not head or not upstream:
        raise ValueError("Missing local or upstream revision")
    ahead, behind = map(int, git(root, "rev-list", "--left-right", "--count",
                                 "HEAD...origin/main").split())
    print(json.dumps({"year": year, "before": head, "upstream": upstream,
                      "ahead": ahead, "behind": behind}), flush=True)
    if ahead:
        raise ValueError("Local commits ahead or divergent; original checkout retained")
    if git(root, "ls-files", "--unmerged").strip():
        raise ValueError("Unmerged files; original checkout retained")
    # Do not interfere with interrupted Git operations.
    for marker in ("MERGE_HEAD", "CHERRY_PICK_HEAD", "REVERT_HEAD", "rebase-merge", "rebase-apply"):
        path = Path(git(root, "rev-parse", "--git-path", marker).strip())
        if not path.is_absolute():
            path = root / path
        if path.exists():
            raise ValueError("Git operation in progress; original checkout retained")
    changes = git(root, "status", "--porcelain", "--untracked-files=all")
    stash = None
    if changes:
        prior = ref(root, "refs/stash")
        label = "Chisel archive recovery " + year + " " + dt.datetime.now(dt.timezone.utc).isoformat()
        git(root, "stash", "push", "--include-untracked", "-m", label)
        stash = ref(root, "refs/stash")
        if not stash or stash == prior:
            raise ValueError("Local backup stash could not be verified")
        print(json.dumps({"year": year, "preservedStash": stash,
                          "originalStatusLines": len(changes.splitlines())}), flush=True)
        if git(root, "status", "--porcelain", "--untracked-files=all"):
            raise ValueError("Checkout remains modified after stashing; backup retained")
    # Never overwrite ignored files that happen to collide with upstream.
    git(root, "merge", "--ff-only", "--no-overwrite-ignore", "origin/main")
    if ref(root, "HEAD") != upstream:
        raise ValueError("Local checkout does not match fetched main")
    if git(root, "status", "--porcelain", "--untracked-files=normal"):
        raise ValueError("Unexpected changes after fast-forward")
    return {"year": year, "head": upstream, "fastForwarded": behind,
            "preservedStash": stash, "clean": True}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("years", nargs="+", choices=["2023", "2024", "2025"])
    parser.add_argument("--fileproxy", type=Path, default=CORE.parent / "fileProxy")
    args = parser.parse_args()
    sys.path.insert(0, str(args.fileproxy.resolve()))
    from fileproxy.core import load_config, roots_from
    from fileproxy.archive_audit import archive_year
    from fileproxy.transaction_catalog import build_archives
    config = load_config()
    roots = roots_from(config)
    reports, failures = [], []
    for year in dict.fromkeys(args.years):
        result = None
        try:
            matches = [(name, base) for name, base in roots.items() if archive_year(name, base) == year]
            if len(matches) != 1:
                raise ValueError("Missing or ambiguous registered archive")
            name, base = matches[0]
            root = (base.parent if base.name == "data" else base).resolve()
            result = sync_archive(root, year)
            print(json.dumps(result), flush=True)
            print(json.dumps({"year": year, "catalog": "rebuilding"}), flush=True)
            catalog = build_archives(config, [name])["archives"][0]
            # Report counts and health, not local paths or content.
            result["catalog"] = {k: catalog.get(k, 0) for k in
                                 ("raw_files", "accepted_files", "rejected_files",
                                  "unique_transactions", "duplicate_raw_files",
                                  "metadata_conflicts", "database_bytes", "currencies")}
            reports.append(result)
            print(json.dumps(result), flush=True)
            if catalog.get("rejected_files") or catalog.get("metadata_conflicts"):
                failures.append({"year": year, "error": "Catalog rebuilt with validation issues; review"})
        except (OSError, ValueError, TypeError, KeyError, sqlite3.Error, subprocess.CalledProcessError) as exc:
            reason = str(exc) if type(exc) is ValueError else type(exc).__name__
            failure = {"year": year, "error": reason}
            if result:
                failure["sync"] = result
            failures.append(failure)
            print(json.dumps(failure), flush=True)
    print(json.dumps({"ok": not failures, "archives": reports, "errors": failures,
                      "providerRequests": 0}, indent=2), flush=True)
    if not failures:
        print("CHISEL DEBUG COMPLETE", flush=True)
    return int(bool(failures))


if __name__ == "__main__":
    sys.exit(main())
