#!/usr/bin/env python3
"""Fixed, bounded read-only comparison of FileProxy request and SQLite latency."""
from contextlib import closing
import json
import os
from pathlib import Path
import re
import sqlite3
import subprocess
import tempfile
import time

LIMIT = 100
BODY_LIMIT = 2 * 1024 * 1024
CONFIG_LIMIT = 1024 * 1024
MAX_CATALOGS = 12
SQL_BUDGET = 2.0
ROUTES = (
    ("daemon", "http://127.0.0.1:47799", ()),
    ("apache-loopback", "https://rigler.org/fileproxy",
     ("--resolve", "rigler.org:443:127.0.0.1")),
    ("public-hostname", "https://rigler.org/fileproxy", ()),
)
ENDPOINTS = (
    ("ping", "/ping"),
    ("annual-index", "/tx-index?coin=&source=annual&network=utxo&limit=100&cursor="),
)
TIMINGS = ("dnsMs", "connectMs", "tlsMs", "firstByteMs", "totalMs")
WRITE_OUT = "%{http_code}\t%{time_namelookup}\t%{time_connect}\t%{time_appconnect}\t%{time_starttransfer}\t%{time_total}\t%{size_download}"
# Mirrors fileproxy/archive_listing.py's first-page UTXO selection. The
# extra candidate establishes hasMore; no transaction body is read.
SQL = ("SELECT block_time, currency, chain_id, txid, block_height, "
       "transaction_bytes, raw_path FROM transactions WHERE currency != 'evm' "
       "ORDER BY block_time DESC, currency, chain_id, txid LIMIT ?")
ARCHIVE = re.compile(r"chisel[_-]?(\d{4}|legacy)", re.I)
SCHEMAS = {"chisel-transactions-v1", "chisel-transactions-v2"}


def elapsed(start):
    return round((time.monotonic() - start) * 1000, 2)


def response_summary(endpoint, payload):
    """Allowlist scalars only; discard paths, IDs, cursors, keys, and bodies."""
    if not isinstance(payload, dict):
        return {"jsonObject": False}
    out = {"jsonObject": True, "ok": payload.get("ok") is True}
    if endpoint == "annual-index":
        rows = payload.get("transactions")
        out["records"] = len(rows) if isinstance(rows, list) else None
        out["annualSqlite"] = payload.get("catalogSource") == "annual-sqlite"
        out["hasMore"] = payload.get("hasMore") is True
        coverage = payload.get("archiveLookup")
        if isinstance(coverage, dict):
            out["coverageCounts"] = {
                key: len(coverage[key]) if isinstance(coverage.get(key), list) else None
                for key in ("searched", "unavailable", "errors")
            }
    return out


def http_sample(route, endpoint, sample):
    label, base, args = route
    kind, suffix = endpoint
    out = {"kind": "http", "route": label, "endpoint": kind, "sample": sample}
    start = time.monotonic()
    try:
        # A private temporary file is removed immediately. Never print the
        # response body, headers, curl stderr, redirect URLs, or credentials.
        with tempfile.TemporaryDirectory(prefix="chisel-fp-probe-") as directory:
            body = Path(directory) / "response"
            command = [
                "curl", "--disable", "--silent", "--noproxy", "*",
                "--proto", "=http,https", "--connect-timeout", "3",
                "--max-time", "8", "--max-filesize", str(BODY_LIMIT),
                "--header", "Accept: application/json",
                "--header", "Cache-Control: no-cache", "--output", str(body),
                "--write-out", WRITE_OUT, *args, base + suffix,
            ]
            result = subprocess.run(command, stdout=subprocess.PIPE,
                                    stderr=subprocess.DEVNULL, timeout=10,
                                    check=False)
            out["curlExit"] = result.returncode
            fields = result.stdout.decode("ascii").strip().split("\t")
            if len(fields) == 7:
                out["httpStatus"] = int(fields[0])
                out.update({key: round(float(value) * 1000, 2)
                            for key, value in zip(TIMINGS, fields[1:6])})
                out["bytes"] = int(float(fields[6]))
            if (result.returncode == 0 and out.get("httpStatus") == 200
                    and body.is_file() and body.stat().st_size <= BODY_LIMIT):
                out.update(response_summary(kind, json.loads(body.read_bytes())))
    except (OSError, subprocess.TimeoutExpired, ValueError, UnicodeError) as error:
        out["errorType"] = type(error).__name__
    out["wallMs"] = elapsed(start)
    return out


def catalog_year(name, root):
    for candidate in (name, root.name, root.parent.name if root.name == "data" else ""):
        match = ARCHIVE.fullmatch(candidate)
        if match:
            return match.group(1).lower()
    return None


def registered_catalogs(config_path):
    """Mirror the default FileProxy root mapping, not an archive tree scan."""
    with config_path.open("rb") as stream:
        raw = stream.read(CONFIG_LIMIT + 1)
    if len(raw) > CONFIG_LIMIT:
        raise ValueError("oversize configuration")
    config = json.loads(raw)
    roots = config.get("roots") if isinstance(config, dict) else None
    if not isinstance(roots, dict):
        raise ValueError("invalid roots")
    seen = set()
    matches = []
    for name, value in sorted(roots.items()):
        if not isinstance(value, str):
            continue
        root = Path(os.path.expandvars(value)).expanduser().resolve()
        year = catalog_year(name, root)
        if year is None:
            continue
        repo = root.parent if root.name == "data" else root
        dbpath = repo.parent / (repo.name + "_transactions.sqlite3")
        if dbpath not in seen:
            seen.add(dbpath)
            matches.append((year, dbpath))
    return matches[:MAX_CATALOGS], max(0, len(matches) - MAX_CATALOGS)


def sql_sample(year, dbpath):
    out = {"kind": "sqlite", "year": year}
    start = time.monotonic()
    try:
        if dbpath.is_symlink() or not dbpath.is_file():
            out["status"] = "unavailable"
            return out
        deadline = start + SQL_BUDGET
        with closing(sqlite3.connect(dbpath.resolve().as_uri() + "?mode=ro",
                                     uri=True, timeout=0.25)) as db:
            db.execute("PRAGMA query_only=ON")
            db.execute("PRAGMA temp_store=MEMORY")
            db.set_progress_handler(lambda: int(time.monotonic() >= deadline), 1000)
            meta = dict(db.execute("SELECT key, value FROM metadata "
                                   "WHERE key IN ('schema','year','path_base')"))
            if (meta.get("schema") not in SCHEMAS or meta.get("year") != year
                    or meta.get("path_base") != "data"):
                out["status"] = "unexpected-metadata"
                return out
            plan = db.execute("EXPLAIN QUERY PLAN " + SQL, (LIMIT + 1,)).fetchall()
            detail = [str(row[3]).upper() for row in plan]
            out["temporarySort"] = any("TEMP B-TREE" in item for item in detail)
            query_started = time.monotonic()
            records = db.execute(SQL, (LIMIT + 1,)).fetchall()
            out.update(status="ok", queryMs=elapsed(query_started),
                       candidates=len(records))
    except (OSError, sqlite3.Error, ValueError) as error:
        out["status"] = "error"
        out["errorType"] = type(error).__name__
    finally:
        out["totalMs"] = elapsed(start)
    return out


def emit(value):
    print(json.dumps(value, separators=(",", ":"), sort_keys=True), flush=True)


def main():
    emit({"schema": "chisel-fileproxy-latency-v1", "httpSamplesPerRouteEndpoint": 2,
          "catalogLimit": MAX_CATALOGS, "rowsPerQuery": LIMIT + 1})
    for sample in (1, 2):
        for route in ROUTES:
            for endpoint in ENDPOINTS:
                emit(http_sample(route, endpoint, sample))
    sql_start = time.monotonic()
    try:
        # Default config is used by the documented fp.py serve invocation.
        # A deployment with --config or FILEPROXY_CONFIG may differ.
        catalogs, skipped = registered_catalogs(Path.home() / ".config/fileproxy/config.json")
        emit({"kind": "sqlite-coverage", "config": "default", "catalogs": len(catalogs),
              "skipped": skipped})
        for year, dbpath in catalogs:
            emit(sql_sample(year, dbpath))
    except (OSError, ValueError, RuntimeError) as error:
        emit({"kind": "sqlite-coverage", "config": "default", "errorType": type(error).__name__})
    emit({"kind": "complete", "sqlPhaseMs": elapsed(sql_start)})


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        # Do not let an unexpected traceback expose private config or paths.
        emit({"kind": "fatal", "errorType": type(error).__name__})
        raise SystemExit(1) from None
