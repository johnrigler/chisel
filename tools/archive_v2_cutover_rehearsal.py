#!/usr/bin/env python3
"""Prepare/stage current annual Git trees using existing V2 helpers; no live writes."""
import argparse
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from archive_v2_prepare import ROOT, prepare, public_tip, run_git
from archive_v2_stage import load_plan, stage_year


YEARS = tuple(range(2019, 2028))


def emit(payload):
    print(json.dumps(payload, sort_keys=True), flush=True)


def summarize_local(root, result):
    """Counts only. Never print unpublished path names, file bytes or origin URLs."""
    args = ["rev-list", "--left-right", "--count",
            result["localRevision"] + "..." + result["publicRevision"]]
    ahead, behind = map(int, run_git(root, *args).decode().split())
    return {"ahead": ahead, "behind": behind, "changes": result["changes"],
            "checkoutReady": result["checkoutReady"]}


def run(state):
    plans, staged = state / "plans", state / "staged"
    plans.mkdir(mode=0o700)
    staged.mkdir(mode=0o700)
    rows = []
    for year in YEARS:
        root = ROOT / f"chisel_{year}"
        summary = {"year": year}
        try:
            result = prepare(root, year, plans)
            if not result.get("planSha256") or not result.get("checkoutStable"):
                summary["status"] = "plan-unavailable-or-unstable"
            else:
                summary.update(publicRevision=result["publicRevision"],
                               localRevision=result["localRevision"],
                               local=summarize_local(root, result),
                               planCounts=result["counts"],
                               planSha256=result["planSha256"])
                plan = load_plan(plans, year, result)
                stage = stage_year(year, root, plan, result, staged)
                summary.update({k: stage[k] for k in ("status", "tree", "treeManifestSha256",
                                "canonicalDestinationFiles", "retiredPaths", "checkoutStable", "remoteStable")
                                if k in stage})
        except (ValueError, OSError, subprocess.SubprocessError) as exc:
            summary.update(status="blocked", error=type(exc).__name__)
            if isinstance(exc, ValueError) and str(exc) in {
                    "unreviewed blocker", "anchor destination or companion JSON ambiguous",
                    "existing destination not in group", "staged tree comparison failed",
                    "stale or invalid plan"}:
                summary["reason"] = str(exc)
        rows.append(summary)
        emit(summary)
    stable = True
    for row in rows:
        try:
            stable &= row.get("publicRevision") == public_tip(ROOT / f"chisel_{row['year']}", row["year"])
        except (OSError, ValueError, subprocess.SubprocessError):
            stable = False
    staged_count = sum(row["status"] == "staged" for row in rows)
    emit({"summary": "archive-v2-cutover-rehearsal-v1", "revision": os.environ.get("SOURCE_REVISION"),
          "stagedYears": staged_count, "stablePublicHeads": stable,
          "localReadyYears": sum(bool(row.get("local", {}).get("checkoutReady")) for row in rows),
          "canonicalFiles": sum(row.get("canonicalDestinationFiles", 0) for row in rows),
          "stateVolumeFreeBytes": shutil.disk_usage(state).free,
          "writersPaused": False, "archivesPublished": False,
          "readerWriterRegressionVerified": False, "unpublishedBytesBackedUp": False})
    return 0 if staged_count == len(YEARS) and stable else 2


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--state", type=Path, required=True)
    p = ap.parse_args().state
    if not p.is_dir() or p.is_symlink() or p.stat().st_mode & 0o077:
        raise SystemExit("private state directory required")
    return run(p)


if __name__ == "__main__":
    raise SystemExit(main())
