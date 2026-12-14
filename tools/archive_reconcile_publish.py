#!/usr/bin/env python3
"""Publish recovered Polygon JSON captures against current remote main.
Original annual working trees are not edited. No provider API requests.
"""
import argparse
from collections import defaultdict
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile

from archive_reconcile_audit import git, paths, CORE

POLYGON_PATH = re.compile(r"data/transactions/evm/137/(\d+)/(\d+)/([0-9a-f]{64})\.json")


def check_origin(root, year):
    name = "johnrigler/chisel_" + year
    allowed = {prefix + name + suffix for prefix in
               ("https://github.com/", "git@github.com:", "ssh://git@github.com/")
               for suffix in ("", ".git")}
    for flags in ((), ("--push",)):
        if git(root, "remote", "get-url", *flags, "origin").strip() not in allowed:
            raise ValueError("Unexpected annual origin")


def candidate(root, path, year, read_metadata, secrets):
    match = POLYGON_PATH.fullmatch(path)
    if not match:
        raise ValueError("Not a recovered Polygon capture path")
    p = root / path
    if p.resolve() != p or not p.is_file() or p.stat().st_size > 12 * 1024 * 1024:
        raise ValueError("Invalid capture path or size")
    raw = p.read_bytes()
    if any(secret and secret in raw for secret in secrets):
        raise ValueError("Credential reflection in capture")
    doc = json.loads(raw)
    meta = read_metadata(p, path.removeprefix("data/"), year, doc=doc)
    if meta[4] is None or meta[4] != int(match[2]) or meta[4] // 1000 != int(match[1]):
        raise ValueError("Block directory does not match metadata")
    return meta, raw


def publish(root, year, read_metadata, file_identity, secrets):
    if Path(git(root, "rev-parse", "--show-toplevel").strip()).resolve() != root:
        raise ValueError("Not an independent annual checkout")
    check_origin(root, year)
    candidates = {}
    for path in paths(root, "--others", "--exclude-standard", "--", "data/transactions"):
        if not POLYGON_PATH.fullmatch(path):
            raise ValueError("Unexpected untracked transaction type; inspect audit")
        meta, raw = candidate(root, path, year, read_metadata, secrets)
        key = ("evm", "137", meta[2].hex())
        if key in candidates:
            raise ValueError("Duplicate local transaction identity")
        candidates[key] = (path, meta, raw)
    if len(candidates) > 1000:
        raise ValueError("Recovery batch exceeds 1000 captures")
    print(json.dumps({"year": year, "validatedLocal": len(candidates)}), flush=True)
    if not candidates:
        return {"year": year, "published": 0, "alreadyRemote": 0}
    git(root, "fetch", "origin", "main")
    upstream = git(root, "rev-parse", "origin/main").strip()
    # A detached worktree is an isolated checkout, not an alternate branch.
    # The original dirty checkout, index and unpublished files stay intact.
    with tempfile.TemporaryDirectory(prefix="chisel-reconcile-") as temp:
        work = Path(temp) / ("chisel_" + year)
        git(root, "worktree", "add", "--detach", str(work), upstream)
        try:
            existing = defaultdict(list)
            for path in paths(work, "--", "data/transactions"):
                key = file_identity(path.removeprefix("data/"))
                if key:
                    existing[key].append(path)
            added = []
            already = 0
            for key, (path, meta, raw) in sorted(candidates.items()):
                if key in existing:
                    for old in existing[key]:
                        oldpath = work / old
                        if oldpath.suffix != ".json" or oldpath.resolve() != oldpath or not oldpath.is_file():
                            raise ValueError("Remote identity needs review")
                        remote_meta = read_metadata(oldpath, old.removeprefix("data/"), year)
                        if remote_meta[:5] != meta[:5]:
                            raise ValueError("Remote identity metadata conflict")
                    already += 1
                    continue
                dest = work / path
                if dest.resolve() != dest or dest.exists():
                    raise ValueError("Remote path collision")
                dest.parent.mkdir(parents=True, exist_ok=True)
                with dest.open("xb") as out:
                    out.write(raw)
                added.append(path)
            if added:
                for offset in range(0, len(added), 100):
                    git(work, "add", "--", *added[offset:offset+100])
                staged = set(git(work, "diff", "--cached", "--name-only", "-z").split("\0")) - {""}
                if staged != set(added):
                    raise ValueError("Unexpected staged paths")
                git(work, "commit", "-m", "Recover validated local Polygon transaction captures")
                commit = git(work, "rev-parse", "HEAD").strip()
                check_origin(work, year)
                # Ordinary fast-forward push. Concurrent upstream changes cause
                # rejection; local source files remain available for retry.
                git(work, "push", "origin", "HEAD:main")
            else:
                commit = upstream
            return {"year": year, "published": len(added), "alreadyRemote": already,
                    "commit": commit, "localCheckoutPreserved": True}
        finally:
            # Only remove our isolated temporary checkout, never the source.
            git(root, "worktree", "remove", "--force", str(work))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("years", nargs="+", choices=["2023", "2024", "2025"])
    parser.add_argument("--fileproxy", type=Path, default=CORE.parent / "fileProxy")
    args = parser.parse_args()
    sys.path.insert(0, str(args.fileproxy.resolve()))
    from fileproxy.core import load_config, roots_from
    from fileproxy.archive_audit import archive_year, file_identity
    from fileproxy.transaction_catalog import read_metadata
    from fileproxy.providers import settings
    # Read configured secrets only to reject accidental reflection in captures.
    # No network or quota use.
    secrets = [v.encode() for v in settings().values() if v]
    roots = roots_from(load_config())
    reports, failures = [], []
    for year in dict.fromkeys(args.years):
        try:
            matches = [base for name, base in roots.items() if archive_year(name, base) == year]
            if len(matches) != 1:
                raise ValueError("Missing or ambiguous registered archive")
            base = matches[0]
            root = (base.parent if base.name == "data" else base).resolve()
            result = publish(root, year, read_metadata, file_identity, secrets)
            reports.append(result)
            print(json.dumps(result), flush=True)
        except (OSError, ValueError, TypeError, KeyError, subprocess.CalledProcessError) as exc:
            reason = str(exc) if type(exc) is ValueError else type(exc).__name__
            failures.append({"year": year, "error": reason})
            print(json.dumps(failures[-1]), flush=True)
    print(json.dumps({"ok": not failures, "archives": reports, "errors": failures,
                      "published": sum(r["published"] for r in reports),
                      "providerRequests": 0}, indent=2), flush=True)
    if not failures:
        print("CHISEL DEBUG COMPLETE", flush=True)
    return int(bool(failures))


if __name__ == "__main__":
    sys.exit(main())
