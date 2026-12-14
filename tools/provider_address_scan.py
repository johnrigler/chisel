#!/usr/bin/env python3
"""Bounded keyed address capture; FileProxy owns immutable annual writes.
Run on rigler.org, not GitHub Actions. --push commits only this batch's files.
"""
import argparse
import datetime as dt
import json
from pathlib import Path
import re
import subprocess
import sys
import time

from thunderword_skulker import ADDRESS, API, MARKER, atomic, decode_btc, stamp_info, summarize

POLYGON = {
    "gomez": "0x5a2220d56f56db9C9F5B0cb83ff35b42746503a2",
    "jethro": "0x0076416C84c7151CaEfA74C3e09d6eBF2f296BA0",
    "mogwai": "0x683cfA103FE5DbD0a47402d78Fbf818D4160B1d3",
    "polygon-main-thunderword": "0x1111111111111111111111111111111111111111",
    "m64-symbol": "0xe6e9df9f49b1ab4417129454991466adc9923f8c",
    "m64-svg-icons": "0xd78e182813cd4e964aa382d6a81f9efbb10648bd",
}
CORE = Path(__file__).resolve().parents[1]
UTC = dt.timezone.utc


def git(repo, *args):
    return subprocess.check_output(["git", "-C", str(repo), *args], text=True).strip()


def check_publish_worktree(repo):
    if git(repo, "branch", "--show-current") != "main":
        raise ValueError("Expected main branch: " + repo.name)
    # Never consume the operator's staged changes. Unrelated unstaged files
    # and untracked files outside the archive data tree are not ours to publish.
    staged = git(repo, "diff", "--cached", "--name-status")
    if staged:
        raise ValueError("Existing staged changes: " + staged[:1500])
    data_changes = git(repo, "status", "--porcelain", "--untracked-files=normal", "--", "data")
    if data_changes:
        raise ValueError("Existing archive data changes: " + data_changes[:1500])
    unrelated = git(repo, "status", "--porcelain", "--untracked-files=normal")
    if unrelated:
        print(json.dumps({"archive": repo.name, "preservingLocalChanges": unrelated[:1500]}), flush=True)


def preflight(repo, publish):
    if git(repo, "rev-parse", "--show-toplevel") != str(repo):
        raise ValueError("Not an independent archive checkout")
    if not publish:
        return False
    check_publish_worktree(repo)
    remote = git(repo, "remote", "get-url", "origin")
    if not re.fullmatch(r"(?:https://github\.com/|git@github\.com:|ssh://git@github\.com/)johnrigler/" + re.escape(repo.name) + r"(?:\.git)?/?", remote, re.I):
        raise ValueError("Unexpected archive origin: " + repo.name)
    git(repo, "fetch", "origin", "main")
    head, upstream = git(repo, "rev-parse", "HEAD"), git(repo, "rev-parse", "origin/main")
    if head == upstream:
        return False
    local_only, remote_only = map(int, git(repo, "rev-list", "--left-right", "--count", "HEAD...origin/main").split())
    if local_only:
        raise ValueError(f"Local commits ahead={local_only}, behind={remote_only}; review before publishing: {repo.name}")
    # Fast-forward only. Git itself refuses overwriting local modifications.
    archive_changed = bool(git(repo, "diff", "--name-only", "HEAD", "origin/main", "--", "data/transactions"))
    git(repo, "merge", "--ff-only", "origin/main")
    check_publish_worktree(repo)
    print(json.dumps({"archive": repo.name, "fastForwarded": remote_only,
                      "catalogRebuildRequired": archive_changed}), flush=True)
    return archive_changed


def polygon_capture(raw, name, address):
    txid = str(raw.get("hash", "")).lower().removeprefix("0x")
    if not re.fullmatch(r"[0-9a-f]{64}", txid):
        raise ValueError("Invalid Polygon transaction identity")
    stamp, height = int(raw["timeStamp"]), int(raw["blockNumber"])
    if stamp <= 0 or height <= 0:
        raise ValueError("Undated or unconfirmed Polygon transaction")
    if address.lower() not in [str(raw.get(k, "")).lower() for k in ("from", "to", "contractAddress")]:
        raise ValueError("Polygon history row does not match queried address")
    calldata = str(raw.get("input", "0x"))
    if not re.fullmatch(r"0x(?:[0-9a-fA-F]{2})*", calldata):
        raise ValueError("Invalid Polygon calldata")
    summary = {"txid": txid, "hash": "0x" + txid, "coin": "evm", "ticker": "POL",
               "chainId": 137, "contractName": name, "contractAddress": address,
               "blockTime": stamp, "blockHeight": height, "blockNumber": height,
               "title": name + " transaction", "methodId": calldata[:10] if len(calldata) >= 10 else "",
               "from": raw.get("from", ""), "to": raw.get("to", ""),
               "inputBytes": (len(calldata)-2)//2, "kind": "evm"}
    return {"coin": "evm", "chainId": 137, "txid": txid, "hash": "0x" + txid,
            "contract": {"name": name, "address": address, "queriedAddress": address},
            "source": {"kind": "etherscan-v2-account-txlist"}, "tx": raw, "summary": summary}


def bitcoin_capture(row, api):
    txid = str(row["hash"]).lower()
    # Use the keyed address query for discovery, public confirmed status and
    # exact raw wire bytes for independent TXID and output-script verification.
    if row.get("block_id") is not None and int(row["block_id"]) < 0:
        return None
    status = api.get("/tx/" + txid + "/status")
    if status.get("confirmed") is not True:
        return None
    _, stamp, height, block_hash = stamp_info({"txid": txid, "status": status})
    if row.get("block_id") is not None and int(row["block_id"]) != height:
        raise ValueError("Bitcoin provider block height disagreement")
    tx = decode_btc(api.raw(txid))
    if tx["txid"] != txid:
        raise ValueError("Bitcoin raw TXID mismatch")
    if not any(o["scriptPubKey"]["hex"] == MARKER.hex() for o in tx["vout"]):
        return None
    tx.update(blockHeight=height, blockHash=block_hash, blockTime=stamp,
              source="blockchair-address+mempool-wire", discoveryAddress=ADDRESS,
              selectionReasons=["main-thunderword-output"],
              blockMetadataSource="mempool-confirmed-status")
    return tx


def index_record(repo, capture, saved):
    path = repo / "data/index/portal.index.json"
    manifest = repo / "data/manifest.json"
    if not path.is_file() or not manifest.is_file():
        return []
    doc = json.loads(path.read_text())
    rows = doc if isinstance(doc, list) else doc["transactions"]
    coin, txid = capture["coin"], capture["txid"]
    for row in rows:
        if row.get("coin") == coin and str(row.get("txid", "")).lower().removeprefix("0x") == txid:
            if coin != "evm" or str(row.get("chainId") or (row.get("summary") or {}).get("chainId") or "137") == "137":
                return []
    summary = summarize(capture) if coin == "bitcoin" else capture["summary"]
    row = {"txid": txid, "coin": coin, "ticker": "BTC" if coin == "bitcoin" else "POL",
           "sourceId": "bitcoin" if coin == "bitcoin" else "evm",
           "rawPath": saved["archivePath"].removeprefix("data/"),
           "streamLabel": "Bitcoin Main Thunderword" if coin == "bitcoin" else capture["contract"]["name"],
           "summary": summary}
    if coin == "evm":
        row.update(chainId=137, contractName=capture["contract"]["name"],
                   contractAddress=capture["contract"]["address"])
    rows.append(row)
    info = json.loads(manifest.read_text())
    info["records"] = len(rows)
    atomic(path, doc)
    atomic(manifest, info)
    return [path.relative_to(repo).as_posix(), manifest.relative_to(repo).as_posix()]


def collect(args, providers, values):
    records, failures = [], []
    if args.target in ("all", "btc"):
        try:
            payload, code = providers.bitcoin_address_history(ADDRESS, values, args.offset, args.btc_limit)
            if code != 200:
                raise ValueError(payload["error"])
            print(json.dumps({"target": "btc", "address": ADDRESS, "received": len(payload["result"]),
                              "offset": args.offset}), flush=True)
            if not args.probe:
                api = API(seconds=180)
                for row in payload["result"]:
                    try:
                        capture = bitcoin_capture(row, api)
                        if capture:
                            records.append(capture)
                    except (OSError, ValueError, KeyError, TypeError) as exc:
                        failures.append("BTC capture failed: " + str(row.get("hash", "")))
        except (OSError, ValueError, KeyError, TypeError) as exc:
            failures.append("BTC address query: " + str(exc))
    if args.target != "btc":
        selected = POLYGON.items() if args.target in ("all", "polygon") else [(args.target, POLYGON[args.target])]
        for name, address in selected:
            try:
                # Respect FileProxy's shared minimum request interval.
                time.sleep(1.1)
                payload, code = providers.polygon_history(address, values, args.start_block, args.page, args.limit)
                if code != 200:
                    raise ValueError(payload["error"])
                print(json.dumps({"target": name, "address": address, "received": len(payload["result"]),
                                  "page": args.page}), flush=True)
                if not args.probe:
                    for row in payload["result"]:
                        records.append(polygon_capture(row, name, address))
            except (OSError, ValueError, KeyError, TypeError) as exc:
                failures.append(name + " address query or capture failed")
    return records, failures


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fileproxy", type=Path, default=CORE.parent / "fileProxy")
    parser.add_argument("--target", choices=["all", "btc", "polygon", *POLYGON], default="all")
    parser.add_argument("--page", type=int, default=1, help="Polygon history page, descending")
    parser.add_argument("--start-block", type=int, default=0)
    parser.add_argument("--limit", type=int, default=100)
    parser.add_argument("--offset", type=int, default=0, help="BTC address history offset")
    parser.add_argument("--btc-limit", type=int, default=10)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--probe", action="store_true", help="Test address endpoints, no writes")
    mode.add_argument("--write", action="store_true", help="Write local archives only")
    mode.add_argument("--push", action="store_true", help="Write, commit and push changed annual repos")
    args = parser.parse_args()
    if not 1 <= args.btc_limit <= 25 or not 1 <= args.limit <= 1000 or not 1 <= args.page <= 10000 or not 0 <= args.offset <= 1000000 or not 0 <= args.start_block <= 999999999:
        parser.error("Invalid bounded history arguments")
    sys.path.insert(0, str(args.fileproxy.expanduser().resolve()))
    from fileproxy import providers
    from fileproxy.core import DEFAULT_CONFIG, load_config, roots_from
    from fileproxy.archive_audit import archive_year
    from fileproxy.archive_lookup import lookup_transaction
    from fileproxy.archive_write import save_archive_transaction
    from fileproxy.transaction_catalog import block_timestamp, build_archives
    import sqlite3

    try:
        values = providers.settings()
    except (OSError, ValueError):
        parser.exit(1, "Private provider configuration unavailable\n")
    captures, failures = collect(args, providers, values)
    if args.probe:
        print(json.dumps({"ok": not failures, "errors": failures}), flush=True)
        return int(bool(failures))
    config = load_config(DEFAULT_CONFIG)
    roots = roots_from(config)
    groups = {}
    seen = set()
    for capture in captures:
        coin, txid = capture["coin"], capture["txid"]
        identity = (coin, capture.get("chainId"), txid)
        if identity in seen:
            continue
        seen.add(identity)
        stamp = block_timestamp(capture)
        year = str(dt.datetime.fromtimestamp(stamp, UTC).year)
        if int(year) < 2019:
            year = "legacy"
        groups.setdefault(year, []).append(capture)
    report = []
    for year, batch in sorted(groups.items()):
        paths = set()
        try:
            matches = [(name, root) for name, root in roots.items() if archive_year(name, root) == year]
            if len(matches) != 1:
                raise ValueError("Missing or ambiguous registered archive")
            name, repo = matches[0]
            if repo.name == "data":
                raise ValueError("Register full archive checkout rather than data directory")
            repo = repo.resolve()
            archive_changed = preflight(repo, args.push)
            # Refresh after incoming raw changes; never commit the external database.
            from fileproxy.archive_audit import transaction_catalog_path
            if archive_changed or not transaction_catalog_path(repo).is_file():
                build_archives(config, [name])
            # Restrict lookups to the correct UTC year.
            scoped = dict(config)
            scoped["roots"] = {name: str(repo)}
            for capture in batch:
                coin, txid = capture["coin"], capture["txid"]
                chain = capture.get("chainId")
                record, coverage = lookup_transaction(scoped, txid, coin, chain)
                if record:
                    saved = record
                elif coverage["indexed"] or coverage["errors"] or coverage["unavailable"]:
                    raise ValueError("Archive lookup incomplete; repair catalog before writing")
                else:
                    body = {"coin": coin, "txid": txid, "json": capture}
                    if chain:
                        body["chainId"] = chain
                    saved = save_archive_transaction(scoped, body)
                    if saved["created"]:
                        paths.add(saved["archivePath"])
                paths.update(index_record(repo, capture, saved))
            if args.push and paths:
                if git(repo, "diff", "--cached", "--name-only"):
                    raise ValueError("Index changed during capture; review staged files")
                git(repo, "add", "--", *sorted(paths))
                if git(repo, "diff", "--cached", "--name-only"):
                    git(repo, "commit", "-m", "Capture keyed Chisel address history", "--", *sorted(paths))
                    git(repo, "push", "origin", "HEAD:main")
            report.append({"year": year, "records": len(batch), "changedPaths": len(paths),
                           "pushed": bool(args.push and paths)})
        except (OSError, ValueError, KeyError, TypeError, sqlite3.Error, subprocess.CalledProcessError) as exc:
            failures.append(year + " archive batch failed; review local checkout: " + type(exc).__name__ + " " + (str(exc) if isinstance(exc, ValueError) else ""))
    print(json.dumps({"ok": not failures, "archives": report, "errors": failures}, indent=2), flush=True)
    return int(bool(failures))


if __name__ == "__main__":
    sys.exit(main())
