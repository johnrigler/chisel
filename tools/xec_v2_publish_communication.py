#!/usr/bin/env python3
"""Publish only the receipt-pinned native eCash archive captures; no chain writes."""
import argparse
import json
import os
from pathlib import Path
import re
import subprocess
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT, commands, gh, inherited_worker, parse, private_state, require
from archive_v2_fileproxy_switch_preflight import TARGET_FP

ARCHIVE = "johnrigler/chisel_2026"
URI = f"https://github.com/{ARCHIVE}.git"
STAGING = "8d983d84d63ae373667eabd144f384bf01568639"
RESTORED = "0d930f49df3e220a40be04308ee47c3d2b7f92ea"
FP_CATALOG = "df5802ec8e34bd3d5078082c79e0aca544c52b95"
MARKER = {"pathBase": "root", "schema": "chisel-archive-layout-v2"}
VENDOR = ["archive_core.py", "archive_layout.py", "refresh_v2_custody.py", "core/tools/archive_weekly.py"]
ROW = re.compile(r"xec/([0-9]{3})/([0-9]{6})/([0-9a-f]{64})\.tx")
DERIVED = re.compile(r"data/(?:index/portal\.index\.json|index/selected/ecash\.json|weekly\.manifest\.json|index/custody/(?:manifest|[0-9a-f]{2})\.json|index/weekly/[0-9]{4}-W[0-9]{2}/[a-z0-9_-]+-[0-9]{4}-[0-9a-f]{16}\.json)")

def records(raw):
    require(b"CHISEL XEC INVESTIGATION EXIT CODE=0" in raw, "staging-receipt-exit")
    reports = [parse(line) for line in raw.splitlines() if line.startswith(b"{")]
    require(len(reports) == 1, "staging-receipt-count")
    report = reports[0]
    ar = report["archive"]
    require(report["schema"] == "chisel-xec-investigation-v1" and
            report["workload"] == "xec-communication-001" and report["anchor"]["verified"] is True and
            ar["status"] == "staged-only" and not ar["failures"] and len(ar["records"]) == 10, "staging-coverage")
    seen = set()
    for r in ar["records"]:
        m = ROW.fullmatch(r["path"])
        require(m and int(m[1]) == int(m[2]) // 1000 and m[3] == r["txid"] and
                r["archive"] == "chisel_2026" and r["metadata"] == r["path"][:-3] + ".meta.json" and
                r["txid"] not in seen and type(r["bytes"]) is int and 10 <= r["bytes"] <= 1048576 and
                re.fullmatch(r"[0-9a-f]{64}", r["blockHash"]), "staging-coordinate")
        seen.add(r["txid"])
    return ar["records"]

def existing(path):
    return os.path.lexists(path)

def regular(root, name):
    path = root / name
    m = path.lstat()
    require(path.resolve(strict=True) == path and path.is_file() and not path.is_symlink() and
            m.st_uid == os.getuid() and m.st_nlink == 1, "capture-not-owned-regular")
    return path

def approved_files(source, receipts, check):
    result = {}
    checksums = {}
    for r in receipts:
        raw = regular(source, r["path"])
        sidecar = regular(source, r["metadata"])
        row, doc, payload = check(raw, r["path"], 2026, path_base="root", include_bytes=True)
        require(doc.get("blockHash") == r["blockHash"] and row[5] == r["bytes"] and doc.get("coin") == "xec" and
                doc.get("blockHeight") == int(raw.parent.name) and doc.get("source") == "chronik" and
                doc.get("selectionReasons") == ["xec-communication-001-public-drop"], "receipt-native-mismatch")
        result[r["path"]] = payload
        result[r["metadata"]] = sidecar.read_bytes()
        require(parse(result[r["metadata"]]) == doc, "metadata-changed-during-read")
        checksums[r["txid"]] = doc["wireSha256"]
    return result, checksums

def install(root, files):
    new = set()
    for name, data in files.items():
        dst = root / name
        require(dst.resolve() == dst, "archive-target-symlink")
        if existing(dst):
            require(regular(root, name).read_bytes() == data, "existing-custody-conflict")
        else:
            new.add(name)
    for name in sorted(new):
        dst = root / name
        dst.parent.mkdir(parents=True, exist_ok=True)
        with dst.open("xb") as f:
            f.write(files[name])
    return new

def allowed_changes(raw, new):
    custody = set()
    fields = raw.decode().split("\0")
    require(fields[-1] == "" and len(fields) % 2 == 1, "git-delta-format")
    for status, name in zip(fields[::2], fields[1::2]):
        if name in new:
            require(status == "A", "replaced-archive-custody")
            custody.add(name)
        else:
            require(status in ("A", "M") and DERIVED.fullmatch(name), "unrelated-archive-delta")
    require(custody == new, "missing-capture-in-delta")

def run(args):
    core = args.core.resolve(strict=True)
    d = private_state(args.dispatch_state)
    inherited_worker(d)
    state = private_state(args.state)
    require(not any(state.iterdir()), "publish-state-not-empty")
    c = commands(core)
    a = "debug/xec-communication-001-staging-v3.ts"
    w = "debug/archive-v2-fileproxy-restore-original-writers-v1.ts"
    require(c("rev-parse", "HEAD:"+a).decode().strip() == STAGING and
            c("rev-parse", "HEAD:"+w).decode().strip() == RESTORED, "receipt-pin-drift")
    live = c("show", "HEAD:"+w)
    require(b"CHISEL ARCHIVE STAGE EXIT CODE=0" in live and b'"workflowCount": 8' in live and
            b'"fileProxyWritePauseReleased": true' in live and b'"exactOriginalAddressScanCronRestored": true' in live,
            "writer-restoration-unverified")
    receipts = records(c("show", "HEAD:"+a))
    fp = ROOT / "fileProxy"
    f = commands(fp)
    require(f("rev-parse", "HEAD").decode().strip() == TARGET_FP and
            not f("status", "--porcelain", "--untracked-files=no") and
            f("hash-object", str(fp/"fileproxy/transaction_catalog.py")).decode().strip() == FP_CATALOG,
            "live-native-validator-not-pinned")
    sys.path.insert(0, str(fp))
    from fileproxy.transaction_catalog import read_native_capture
    payloads, checksums = approved_files(private_state(d/"xec-communication-001"/"archive-v2-stage"/"2026"),
                                        receipts, read_native_capture)
    api = parse(gh("repos/"+ARCHIVE))
    require(api["full_name"] == ARCHIVE and api["private"] is False and api["default_branch"] == "main",
            "archive-repo-identity")
    # Public inputs only. Do not read or modify the active archive worktree.
    archive = state / "chisel_2026"
    commands(state)("clone", "--depth=1", "--branch=main", "--no-tags", URI, str(archive), timeout=500)
    g = commands(archive)
    tip = g("rev-parse", "HEAD").decode().strip()
    require(re.fullmatch("[0-9a-f]{40}", tip) and not g("status", "--porcelain") and
            parse(g("show", "HEAD:archive-layout.json")) == MARKER and
            not g("ls-tree", "HEAD", "--", "data/transactions"), "current-v2-archive-not-proven")
    for p in VENDOR + ["archive.json"]:
        # Verify filesystem contents against Git and verify the reviewed annual index tools.
        actual = g("hash-object", str(archive/p)).strip()
        require(actual == g("rev-parse", "HEAD:"+p).strip(), "vendored-generator-worktree-drift")
        expected = {"archive_core.py":"ee263f0f135433f4771a25ec5cb4bc581e99b6ab",
                    "archive_layout.py":"9d82d71a44558938ef5104ac2e6d85736a053d52",
                    "archive.json":"e04f472da1ad1294c7db0e71a3439f4726dbe759",
                    "refresh_v2_custody.py":"74460c843068545c2fabd711f61e68478c552f25",
                    "core/tools/archive_weekly.py":"c4f71a8e5573631bea216072a12ae4bb537a1858"}.get(p)
        if expected:
            require(actual.decode() == expected, "annual-generator-drift")
    new = install(archive, payloads)
    if not new:
        commit = tip
    else:
        g("add", "--", *sorted(new))
        def python(*cmd):
            subprocess.run([sys.executable, "-B", *cmd], cwd=archive, check=True,
                           timeout=380, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        python("archive_core.py", "verify", "core", "archive.json")
        # Match the annual maintenance workflow; do not introduce an alternate generator.
        python("-c", "from pathlib import Path; from refresh_v2_custody import refresh_v2; refresh_v2(Path.cwd())")
        python("core/tools/archive_weekly.py", ".", "--apply")
        g("add", "--", "data/index/portal.index.json", "data/index/selected/ecash.json",
          "data/index/custody", "data/index/weekly", "data/weekly.manifest.json")
        allowed_changes(g("diff", "--cached", "--name-status", "-z", "--no-renames"), new)
        for r in receipts:
            shard = parse((archive / "data/index/custody" / (r["txid"][:2]+".json")).read_bytes())
            require(any(p["coin"] == "ecash" and p["txid"] == r["txid"] and r["path"] in p["paths"]
                        for p in shard["records"]), "derived-custody-missing")
        g("commit", "-m", "Archive ten verified eCash communication captures in V2")
        commit = g("rev-parse", "HEAD").decode().strip()
        require(g("rev-parse", "HEAD^").decode().strip() == tip, "non-fast-forward-candidate")
    proof = dict(schema="chisel-xec-v2-publication-v1", base=tip, revision=commit,
                 nativeCaptures=len(receipts), newCustodyFiles=len(new), wireSha256=checksums,
                 providerRequests=0, blockchainBroadcasts=0)
    (state/"prepared-publication.json").write_text(json.dumps(proof)+"\n")
    print(json.dumps({**proof, "status": "validated-publication-candidate"}), flush=True)
    def remote():
        return g("ls-remote", "--exit-code", URI, "refs/heads/main").decode().split()[0]
    require(remote() == tip, "archive-main-advanced-before-push")
    if new:
        push = f"git@github.com:{ARCHIVE}.git"
        g("push", push, f"{commit}:refs/heads/main", timeout=160)
    remote_commit = remote()
    require(remote_commit == commit, "published-tip-needs-reconciliation")
    (state/"published.json").write_text(json.dumps(proof)+"\n")
    print(json.dumps({**proof, "status": "published-on-github"}), flush=True)

def main(argv=None):
    p = argparse.ArgumentParser()
    for arg in ("core", "state", "dispatch-state"):
        p.add_argument("--"+arg, type=Path, required=True)
    try:
        run(p.parse_args(argv))
    except (OSError, subprocess.SubprocessError, ValueError, KeyError, TypeError) as exc:
        detail = str(exc)
        error = detail if type(exc) is ValueError and re.fullmatch("[a-z0-9-]{3,90}", detail) else type(exc).__name__
        print(json.dumps({"status":"not-verified","reason":error}), flush=True)
        return 2
    return 0

if __name__ == "__main__":
    sys.exit(main())
