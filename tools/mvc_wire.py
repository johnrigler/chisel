#!/usr/bin/env python3
"""Experimental lossless MVC wire-format conversion; no archive migration.

The .tx file is exactly the serialized network transaction, not a new
container format. Block membership, source and selection metadata remain
in the original archive JSON. Never overwrite either file.
"""
import argparse
import json
from pathlib import Path
import re
import sys

from mvc_skulker import decode


def wire_from_record(record):
    if record.get("coin") != "mvc":
        raise ValueError("Expected MVC archive record")
    txid = record.get("txid")
    if not isinstance(txid, str) or not re.fullmatch(r"[0-9a-f]{64}", txid):
        raise ValueError("Invalid archived TXID")
    raw = bytes.fromhex(record["hex"])
    parsed = decode(raw)
    if parsed["txid"] != txid:
        raise ValueError("Serialized transaction does not match archived TXID")
    for field in ("version", "size", "vin", "vout", "locktime", "txidAlgorithm"):
        if field in record and record[field] != parsed[field]:
            raise ValueError("Archived decoded field differs: " + field)
    return raw


def pack(source, destination):
    source = Path(source)
    destination = Path(destination)
    record = json.loads(source.read_text(encoding="utf-8"))
    raw = wire_from_record(record)
    if destination.name != record["txid"] + ".tx":
        raise ValueError("Destination must be <verified TXID>.tx")
    with destination.open("xb") as stream:
        stream.write(raw)
    return len(raw)


def inspect(source):
    source = Path(source)
    parsed = decode(source.read_bytes())
    if source.name != parsed["txid"] + ".tx":
        raise ValueError("Filename does not match verified TXID")
    return parsed


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="operation", required=True)
    p = sub.add_parser("pack", help="verify JSON and export native transaction bytes")
    p.add_argument("source", type=Path)
    p.add_argument("destination", type=Path)
    p = sub.add_parser("inspect", help="verify and decode a native MVC transaction")
    p.add_argument("source", type=Path)
    args = parser.parse_args()
    try:
        if args.operation == "pack":
            size = pack(args.source, args.destination)
            before = args.source.stat().st_size
            print(f"{before:,} JSON bytes -> {size:,} native bytes; original retained")
        else:
            print(json.dumps(inspect(args.source), indent=2))
    except (OSError, ValueError, KeyError, TypeError) as exc:
        parser.exit(1, f"mvc_wire: {exc}\n")


if __name__ == "__main__":
    main()
