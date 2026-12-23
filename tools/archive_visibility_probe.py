#!/usr/bin/env python3
"""Read-only local Archive V2 audit and bounded BSV interpretation sample.

Uses FileProxy's registered roots, existing SQLite catalog and Chisel shared
transform. No provider requests, new index, raw writes, or public payload output.
"""
from collections import Counter
from pathlib import Path
import json
import sqlite3
import subprocess
import sys


def run(fp, chisel):
    sys.path.insert(0, str(fp))
    from fileproxy.archive_audit import audit_root, archive_year, local_path, transaction_catalog_path, row_identity
    from fileproxy.archive_paths import detect_layout
    from fileproxy.core import load_config, roots_from
    from fileproxy.js_bridge import transform_file, runner_path
    cfg = load_config()
    options = [(name,base) for name,base in roots_from(cfg).items() if archive_year(name,base) == "2026"]
    if len(options) != 1:
        raise ValueError("registered-2026-root-ambiguous")
    name, base = options[0]
    layout = detect_layout(base)
    if layout.path_base != "root":
        raise ValueError("root-layout-required")
    revision = subprocess.check_output(["git","-C",str(layout.repo),"rev-parse","HEAD"],text=True,timeout=8).strip()
    result = audit_root(name,base,"2026")
    fields = ("raw_inventory_complete","unique_transactions","index_complete","indexed_transactions",
              "unindexed_transactions","currency_coverage","stale_raw_paths","missing_raw_files")
    print(json.dumps({"stage":"local-archive-audit","archiveRevision":revision,
                      **{k:result.get(k) for k in fields}},sort_keys=True),flush=True)
    if not (result.get("raw_inventory_complete") and result.get("index_complete")):
        raise ValueError("local-audit-incomplete")
    dbpath = transaction_catalog_path(base)
    if dbpath.is_symlink() or not dbpath.is_file():
        raise ValueError("local-transaction-catalog-unavailable")
    raw_index = json.loads((layout.assets/"index/portal.index.json").read_text())
    rows = raw_index if isinstance(raw_index,list) else raw_index["transactions"]
    selected = {k[2] for row in rows if (k:=row_identity(row,path_base="root")) and k[0]=="bsv"}
    counts = Counter()
    examined = 0
    runner = runner_path(cfg,chisel)
    with sqlite3.connect(dbpath.as_uri()+"?mode=ro",uri=True) as db:
        catalog_count = db.execute("SELECT count(*) FROM transactions WHERE currency='bsv' AND chain_id=0").fetchone()[0]
        for binary_id, rel, size in db.execute("SELECT txid, raw_path, transaction_bytes FROM transactions "
                 "WHERE currency='bsv' AND chain_id=0 ORDER BY transaction_bytes DESC,txid LIMIT 2000"):
            ident = binary_id.hex()
            if ident in selected:
                continue
            # Avoid fetching or rendering large or withdrawn content. A missing
            # title or unknown protocol remains unclassified, not a fabricated label.
            examined += 1
            try:
                raw = local_path(layout.custody_base, rel)
                result = transform_file(runner, raw, ident, timeout=8,
                                        relative=rel, year="2026", path_base="root")
                kind = result.get("kind")
                counts[kind if kind in ("image","text","encrypted","file","unknown","yaml","json","code") else "other"] += 1
                if not result.get("title"):
                    counts["withoutTitle"] += 1
            except (ValueError,OSError,sqlite3.Error):
                counts["unavailableOrInvalid"] += 1
            if examined >= 8:
                break
    print(json.dumps({"stage":"bounded-unindexed-bsv-interpretation","archiveRevision":revision,
                      "catalogBsvRows":catalog_count,"sampleExamined":examined,
                      "sampleCounts":dict(counts),"providerRequests":0,
                      "scope":"largest unindexed among first 2000 catalog entries; not population estimate; no publication"},
                     sort_keys=True),flush=True)


if __name__=="__main__":
    try:
        run(Path(sys.argv[1]).resolve(strict=True),Path(sys.argv[2]).resolve(strict=True))
    except (OSError,ValueError,KeyError,sqlite3.Error,subprocess.SubprocessError) as exc:
        print(json.dumps({"stage":"probe-blocked","reason":type(exc).__name__}),flush=True)
        sys.exit(1)
