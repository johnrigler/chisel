#!/usr/bin/env python3
"""Refresh observed archive routing hints from local published catalogs.

These are custody ranges, not consensus calendar-year boundary heights.
Run from the Chisel checkout: python3 tools/archive_block_ranges.py --root ..
Use --apply to update the shared portal config; otherwise print only.
"""
import argparse
import json
from pathlib import Path

COINS = {"bitcoin", "litecoin", "litecoinTestnet", "digibyte", "ravencoin",
         "bsv", "bsvTestnet", "mvc", "dogecoin", "ecash", "evm"}


def collect(root, previous):
    table = {coin: {row[0]: list(row) for row in ranges}
             for coin, ranges in previous.items()}
    for year in range(2019, 2028):
        path = root / f"chisel_{year}" / "data/index/portal.index.json"
        if not path.is_file():
            continue
        document = json.loads(path.read_text(encoding="utf-8"))
        rows = document if isinstance(document, list) else document.get("transactions", [])
        for row in rows:
            summary = row.get("summary") or {}
            coin = row.get("coin") or summary.get("coin")
            height = summary.get("blockHeight", row.get("blockHeight"))
            if coin not in COINS or type(height) is not int or height < 0:
                continue
            if coin == "evm" and str(row.get("chainId", summary.get("chainId", 137))) != "137":
                continue
            bounds = table.setdefault(coin, {}).setdefault(year, [year, height, height])
            bounds[1] = min(bounds[1], height)
            if bounds[2] is not None:
                bounds[2] = max(bounds[2], height)
    return {coin: [years[y] for y in sorted(years)] for coin, years in sorted(table.items())}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(".."))
    parser.add_argument("--config", type=Path, default=Path("chisel.portal.config.json"))
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    config = json.loads(args.config.read_text(encoding="utf-8"))
    result = collect(args.root, config.get("archiveBlockRanges", {}))
    print(json.dumps(result, indent=2))
    if args.apply:
        config["archiveBlockRanges"] = result
        config["archiveBlockRangeKind"] = "observed-published-coverage"
        temporary = args.config.with_suffix(".tmp")
        temporary.write_text(json.dumps(config, indent=2) + "\n", encoding="utf-8")
        temporary.replace(args.config)


if __name__ == "__main__":
    main()
