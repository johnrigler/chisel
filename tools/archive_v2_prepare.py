#!/usr/bin/env python3
"""Prepare exact, revision-pinned archive v2 relocation plans on rigler.org.

No checkout, staging, archive publication, provider query, or service restart.
Only public Git objects may be fetched, without moving refs or FETCH_HEAD.
The complete plans are kept under private dispatcher state; the transcript
contains bounded public Git paths and counts, never transaction payloads.
"""
import argparse
import collections
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import re
import subprocess
import sys

# Reuse the established catalog schema and height rules from the local audit.
sys.path.insert(0, str(Path(__file__).resolve().parent))
from archive_v2_local_audit import COINS, RECORD, ROOT, catalog, height

MAX_FALLBACK = 1000
MAX_METADATA = 16 * 1024 * 1024
SHA = re.compile(r"[0-9a-f]{40}")
SAFE_MODE = {"100644", "100755"}

def run_git(root, *args, timeout=30):
    return subprocess.check_output(
        ["git", "--no-optional-locks", "-C", str(root),
         "-c", "credential.helper=", "-c", "core.hooksPath=/dev/null", *args],
        stderr=subprocess.DEVNULL, timeout=timeout)

def public_tip(root, year):
    url = f"https://github.com/johnrigler/chisel_{year}.git"
    response = run_git(root, "ls-remote", "--exit-code", url, "refs/heads/main",
                       timeout=25).decode().strip().split()
    if len(response) != 2 or not SHA.fullmatch(response[0]) or response[1] != "refs/heads/main":
        raise ValueError("invalid public main ref")
    return response[0]

def ensure_commit(root, year, revision):
    try:
        run_git(root, "cat-file", "-e", revision + "^{commit}")
        return False
    except subprocess.CalledProcessError:
        # Fetch only objects from the canonical public repository, no checkout
        # or remote tracking refs. Do not update FETCH_HEAD or prune objects.
        run_git(root, "fetch", "--no-write-fetch-head", "--no-tags",
                "--no-recurse-submodules", "--no-auto-maintenance", "--no-prune",
                f"https://github.com/johnrigler/chisel_{year}.git",
                "refs/heads/main", timeout=90)
        run_git(root, "cat-file", "-e", revision + "^{commit}")
        return True

def tree_entries(root, revision):
    entries = {}
    for item in run_git(root, "ls-tree", "-r", "-z", revision, timeout=90).split(b"\0"):
        if not item:
            continue
        meta, path = item.split(b"\t", 1)
        mode, kind, oid = meta.decode("ascii").split()
        entries[path.decode("utf-8")] = (mode, kind, oid)
    return entries

def metadata_height(document):
    if not isinstance(document, dict):
        return None
    tx = document.get("tx")
    nodes = [document, document.get("summary"), document.get("status"), tx]
    if isinstance(tx, dict):
        nodes.append(tx.get("status"))
    values = {h for n in nodes if isinstance(n, dict)
              for k in ("blockHeight", "blockheight", "block_height", "blockNumber", "height")
              if (h := height(n.get(k))) is not None}
    return next(iter(values)) if len(values) == 1 else None

def metadata_reader(root):
    def read(entry):
        if not entry or entry[0] not in SAFE_MODE or entry[1] != "blob":
            return None
        oid = entry[2]
        try:
            size = int(run_git(root, "cat-file", "-s", oid))
            if size > MAX_METADATA:
                return None
            return metadata_height(json.loads(run_git(root, "cat-file", "blob", oid)))
        except (OSError, ValueError, UnicodeError, subprocess.SubprocessError):
            return None
    return read

def checkout_status(root):
    head = run_git(root, "rev-parse", "HEAD").decode().strip()
    branch = run_git(root, "branch", "--show-current").decode().strip()
    # Do not emit origin URLs or untracked filenames into public results.
    origin = run_git(root, "remote", "get-url", "origin").decode().strip()
    changes = run_git(root, "status", "--porcelain=v1", "-z", "--untracked-files=all",
                      timeout=90).split(b"\0")
    counts = collections.Counter()
    skip = False
    for item in changes:
        if skip:
            skip = False
            continue
        if not item:
            continue
        code = item[:2].decode("ascii", errors="replace")
        counts["untracked" if code == "??" else "tracked"] += 1
        skip = "R" in code or "C" in code
    return head, branch, origin, dict(counts)

def build_plan(entries, lookup, read_metadata, max_fallback=MAX_FALLBACK):
    """Return all exact source/destination/blob groups plus explicit blockers."""
    groups = collections.defaultdict(list)
    issues = collections.defaultdict(list)
    generated = []
    counts = collections.Counter()
    for p, entry in sorted(entries.items()):
        parts = PurePosixPath(p).parts
        legacy = parts[:2] == ("data", "transactions")
        if legacy:
            tail = list(parts[2:])
        elif parts and parts[0] in COINS:
            tail = list(parts)
        else:
            continue
        if p.endswith((".html", ".htm")):
            generated.append(p)
            continue
        if len(tail) < 2:
            issues["unclassified"].append(p)
            continue
        coin = tail.pop(0)
        if coin not in COINS:
            issues["unknownLedgerPaths"].append(p)
            continue
        chain = 0
        prefix = "xec" if coin == "ecash" else coin
        if coin == "evm":
            if not tail or not re.fullmatch(r"[1-9][0-9]*", tail[0]):
                issues["unresolvedChainId"].append(p)
                continue
            chain = int(tail.pop(0))
            prefix += "/" + str(chain)
        if not tail:
            issues["unclassified"].append(p)
            continue
        name = tail.pop()
        m = RECORD.fullmatch(name)
        if not m and name not in ("block.json", "archive.json"):
            issues["unclassified"].append(p)
            continue
        if entry[0] not in SAFE_MODE or entry[1] != "blob":
            issues["nonregular"].append(p)
            continue
        if m:
            counts["transactionFiles"] += 1
            if tail and tail[-1].lower() == m[1][:2].lower():
                # A true partition/height pair wins over an accidental TXID
                # byte match. A single numeric byte is not a block coordinate.
                if not (len(tail) == 2 and tail[-1].isdigit() and tail[-2].isdigit()
                        and int(tail[-1]) // 1000 == int(tail[-2])):
                    tail.pop()
        h = None
        if len(tail) == 2 and tail[-1].isdigit() and tail[-2].isdigit():
            if int(tail[-1]) // 1000 == int(tail[-2]):
                h = height(tail[-1])
        # The exact FileProxy copy name (not transaction ID alone) is required.
        if m:
            raw = p.removeprefix("data/")
            dbpath = raw.removesuffix(".meta.json") + ".tx" if name.endswith(".meta.json") else raw
            key = (coin.lower(), chain, m[1].lower(), dbpath)
            dh = lookup.get(key)
            if key in lookup and dh is None:
                issues["ambiguousCatalogHeight"].append(p)
                continue
            if h is not None and dh is not None and h != dh:
                issues["pathCatalogDisagreements"].append(p)
                continue
            if h is None and dh is not None:
                h = dh
                counts["heightRecoveredFromCatalog"] += 1
        if h is None and counts["metadataFallbackReads"] < max_fallback:
            counts["metadataFallbackReads"] += 1
            candidate = p.removesuffix(".tx") + ".meta.json" if name.endswith(".tx") else p
            h = read_metadata(entries.get(candidate))
            if h is not None:
                counts["heightRecoveredFromMetadata"] += 1
        if h is None:
            issues["unresolvedHeight"].append(p)
            continue
        if m:
            name = m[1].lower() + m[2].lower()
        dest = f"{prefix}/{h//1000}/{h}/{name}"
        groups[dest].append([p, entry[0], entry[2]])
    resolved = {}
    for dest, sources in sorted(groups.items()):
        if len({(mode, oid) for _,mode,oid in sources}) > 1 or (
                dest in entries and not any(p == dest for p, _, _ in sources)):
            issues["destinationConflicts"].append({"destination":dest, "sources":sources})
            continue
        resolved[dest] = sources
        counts["resolvedSourceFiles"] += len(sources)
        counts["duplicatesToRetire"] += len(sources) - 1
        if any(p == dest for p, _, _ in sources):
            counts["alreadyCanonical"] += 1
        else:
            counts["moves"] += 1
    counts["canonicalDestinations"] = len(resolved)
    counts["generatedHtmlCandidates"] = len(generated)
    counts.update({k:len(v) for k,v in issues.items()})
    return {"groups":resolved, "issues":dict(issues), "generatedHtml":generated,
            "counts":dict(counts)}

def write_plan(directory, year, plan):
    path = directory / f"{year}.json"
    temp = directory / f".{year}.tmp"
    digest = hashlib.sha256()
    # Stream rather than materialize a second giant JSON string in memory.
    with temp.open("wb") as out:
        encoder = json.JSONEncoder(sort_keys=True, separators=(",", ":"), ensure_ascii=True)
        for chunk in encoder.iterencode(plan):
            data = chunk.encode("utf-8")
            out.write(data)
            digest.update(data)
        out.write(b"\n")
        digest.update(b"\n")
    os.replace(temp, path)
    return digest.hexdigest()

def prepare(root, year, directory):
    if not root.is_dir() or root.resolve() != root:
        return {"year":year,"available":False,"checkoutReady":False}
    if Path(run_git(root,"rev-parse","--show-toplevel").decode().strip()).resolve() != root:
        return {"year":year,"available":False,"error":"not-independent-checkout"}
    local, branch, origin, changes = checkout_status(root)
    allowed = {f"https://github.com/johnrigler/chisel_{year}{ext}" for ext in ("",".git")}
    allowed |= {f"git@github.com:johnrigler/chisel_{year}{ext}" for ext in ("",".git")}
    allowed |= {f"ssh://git@github.com/johnrigler/chisel_{year}{ext}" for ext in ("",".git")}
    origin_ok = origin in allowed
    if not origin_ok:
        return {"year":year,"available":True,"checkoutReady":False,
                "error":"unexpected-origin","localRevision":local,"changes":changes}
    remote = public_tip(root, year)
    fetched = ensure_commit(root, year, remote)
    db, lookup = catalog(root)
    entries = tree_entries(root, remote)
    plan = build_plan(entries,lookup,metadata_reader(root))
    local_after, branch_after, origin_after, changes_after = checkout_status(root)
    remote_after = public_tip(root, year)
    stable = (local == local_after and branch == branch_after and origin == origin_after
              and changes == changes_after and remote == remote_after)
    checkout_ready = stable and local == remote and branch == "main" and not changes
    plan.update({"schema":"chisel-archive-v2-relocation-plan-v1", "year":year,
                 "publicRevision":remote,"localRevision":local,
                 "stable":stable,"checkoutReady":checkout_ready})
    digest = write_plan(directory,year,plan)
    return {"year":year,"available":True,"localRevision":local,"publicRevision":remote,
            "remoteStable":remote==remote_after,"checkoutStable":stable,
            "objectsFetched":fetched,"catalog":db,"trackedFiles":len(entries),
            "checkoutReady":checkout_ready,"changes":changes,
            "planSha256":digest,"counts":plan["counts"],
            "blockerExamples":{k:[({**x,"sources":x["sources"][:8]} if isinstance(x,dict) else x)
                                  for x in v[:10]] for k,v in plan["issues"].items()},
            "planHasBlockers":bool(plan["issues"]),
            "applyAuthorized":False}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--plan-dir", required=True, type=Path)
    args = parser.parse_args()
    directory = args.plan_dir.resolve(strict=True)
    if not directory.is_dir() or directory.stat().st_mode & 0o077:
        raise SystemExit("Private plan directory required")
    print("CHISEL ARCHIVE V2 RELOCATION PREPARATION",flush=True)
    print("sourceRevision="+os.environ.get("SOURCE_REVISION","unknown"),flush=True)
    for year in range(2019,2028):
        try:
            result = prepare(ROOT / f"chisel_{year}",year,directory)
        except (OSError, ValueError, UnicodeError, subprocess.SubprocessError) as exc:
            # Never report command lines, Git error output, or private paths.
            result = {"year":year,"error":type(exc).__name__,"checkoutReady":False}
        print(json.dumps(result,sort_keys=True),flush=True)
    print("CHISEL DEBUG COMPLETE",flush=True)

if __name__ == "__main__":
    main()
