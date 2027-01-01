#!/usr/bin/env python3
"""Read-only Chisel annual archive access; no Mogwai runtime dependency."""
import argparse
from contextlib import closing
import json
import os
from pathlib import Path
import re
import sqlite3
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

YEARS = range(2019, 2028)
COIN = re.compile(r"[a-zA-Z0-9_-]{1,32}")
TXID = re.compile(r"[0-9a-fA-F]{64}")


def inside(root, relative):
    path = (root / relative).resolve()
    if root not in path.parents:
        raise ValueError("Path outside archive")
    return path


class Archives:
    def __init__(self, parent):
        self.parent = Path(parent).expanduser().resolve()

    def root(self, year):
        if year not in YEARS:
            raise ValueError("Unknown archive year")
        return inside(self.parent, f"chisel_{year}")

    def status(self):
        result = []
        for year in YEARS:
            root = self.root(year)
            db = inside(root, "catalog.sqlite3")
            result.append({"year": year, "repository": f"johnrigler/chisel_{year}",
                           "present": root.is_dir(), "catalog": db.is_file(),
                           "download": f"https://github.com/johnrigler/chisel_{year}/blob/main/catalog.sqlite3"})
        return result

    def search(self, years, query="", coin="", limit=50, min_size=0):
        if coin and not COIN.fullmatch(coin):
            raise ValueError("Invalid currency")
        if len(query) > 256 or not 1 <= limit <= 200 or min_size < 0:
            raise ValueError("Invalid search parameters")
        rows, unavailable = [], []
        prefix = "transactions/" + (coin + "/" if coin else "")
        for year in sorted(years, reverse=True):
            try:
                root = self.root(year)
                db = inside(root, "catalog.sqlite3")
                if not db.is_file():
                    unavailable.append({"year": year, "reason": "catalog missing"})
                    continue
                with closing(sqlite3.connect(db.as_uri() + "?mode=ro", uri=True, timeout=1)) as conn:
                    conn.execute("PRAGMA query_only=ON")
                    conn.execute("PRAGMA trusted_schema=OFF")
                    deadline = time.monotonic() + 2
                    conn.set_progress_handler(lambda: int(time.monotonic() > deadline), 1000)
                    records = conn.execute(
                        "SELECT path, bytes, mime FROM files "
                        "WHERE substr(path,1,?)=? AND instr(lower(path),lower(?))>0 "
                        "AND bytes>=? ORDER BY bytes DESC,path LIMIT ?",
                        (len(prefix), prefix, query, min_size, limit + 1))
                    for path, size, mime in records:
                        if ".." in Path(path).parts or not path.startswith(prefix):
                            continue
                        rows.append({"year": year, "path": path, "bytes": size, "mime": mime})
            except (OSError, ValueError, sqlite3.Error):
                unavailable.append({"year": year, "reason": "catalog unreadable or incompatible"})
        rows.sort(key=lambda row: (-row["bytes"], -row["year"], row["path"]))
        return {"records": rows[:limit], "truncated": len(rows) > limit,
                "unavailable": unavailable}

    def transaction(self, year, coin, txid):
        if not COIN.fullmatch(coin) or not TXID.fullmatch(txid):
            raise ValueError("Invalid currency or txid")
        root = self.root(year)
        txid = txid.lower()
        paths = [f"transactions/{coin}/{txid[:2]}/{txid}.json",
                 f"transactions/{coin}/{txid}.json"]
        for row in self.search([year], txid, coin, 200)["records"]:
            if Path(row["path"]).name.lower() == txid + ".json":
                paths.append(row["path"])
        for relative in paths:
            path = inside(root, relative)
            if not path.is_file():
                continue
            if path.stat().st_size > 64 * 1024 * 1024:
                raise ValueError("Transaction exceeds 64 MiB; retrieve directly from archive")
            return json.loads(path.read_bytes())
        return None


def serve(archives, host, port):
    class Handler(BaseHTTPRequestHandler):
        def send_json(self, status, data):
            payload = json.dumps(data, separators=(",", ":")).encode()
            self.send_response(status)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)

        def do_GET(self):
            try:
                parsed = urlsplit(self.path)
                args = parse_qs(parsed.query, max_num_fields=12)
                def get(key, default=""):
                    return args.get(key, [default])[0]
                year = int(get("year")) if get("year") else None
                years = [year] if year is not None else list(YEARS)
                if year is not None and year not in YEARS:
                    raise ValueError("Unknown archive year")
                if parsed.path == "/archives":
                    return self.send_json(200, {"repositories": archives.status()})
                if parsed.path == "/archives/search":
                    return self.send_json(200, archives.search(
                        years, get("q"), get("coin"), int(get("limit", "50")),
                        int(get("min_size", "0"))))
                if parsed.path == "/archives/tx":
                    if year is None:
                        raise ValueError("year required")
                    result = archives.transaction(year, get("coin"), get("txid"))
                    return self.send_json(200 if result is not None else 404,
                                          result if result is not None else {"error": "not found"})
                self.send_json(404, {"error": "unknown endpoint"})
            except (ValueError, OSError, sqlite3.Error):
                self.send_json(400, {"error": "Invalid request or unavailable archive"})

    ThreadingHTTPServer((host, port), Handler).serve_forever()


def self_test():
    import tempfile
    with tempfile.TemporaryDirectory() as directory:
        archives = Archives(directory)
        root = archives.root(2019)
        txid = "ab" * 32
        relative = f"transactions/bsv/ab/{txid}.json"
        path = root / relative
        path.parent.mkdir(parents=True)
        path.write_text(json.dumps({"txid": txid}))
        with closing(sqlite3.connect(root / "catalog.sqlite3")) as conn:
            conn.execute("CREATE TABLE files(path TEXT, bytes INTEGER, mime TEXT)")
            conn.executemany("INSERT INTO files VALUES(?,?,?)", [
                (relative, 100, "application/json"), ("private.txt", 999, "text/plain")])
            conn.commit()
        assert archives.status()[0]["catalog"]
        assert archives.search([2019, 2020], "", "bsv")["records"][0]["path"] == relative
        assert archives.search([2019], "", min_size=101)["records"] == []
        assert archives.search([2019], "private")["records"] == []
        assert archives.search([2020])["unavailable"][0]["year"] == 2020
        assert archives.transaction(2019, "bsv", txid)["txid"] == txid
        try:
            archives.transaction(2019, "../", txid)
        except ValueError:
            pass
        else:
            raise AssertionError("invalid coin accepted")
    print("Annual archive self-test passed")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", default=os.environ.get("CHISEL_ARCHIVE_ROOT", "~"))
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=7800)
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args()
    if args.self_test:
        self_test()
    else:
        serve(Archives(args.root), args.host, args.port)


if __name__ == "__main__":
    main()
