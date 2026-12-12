#!/usr/bin/env python3
"""Real MVC MetaID JPEG regression: native bytes and browser decoder parity.

Use a local archive checkout or the pinned original JSON file. No archive writes.
Node is used only to execute the browser's vanilla JavaScript in this test.
"""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile

from archive_browse import WIRE_JS
from mvc_skulker import pushes
from mvc_wire import pack, inspect

TXID = "31d2c2200e80245eabd83df9a77896369b6d0893ff1c6d5fb39b728d06a48a6b"
RELATIVE = Path("data/transactions/mvc/2026-W50/202077") / (TXID + ".json")


def jpeg(record):
    output = record["vout"][1]["scriptPubKey"]
    script = bytes.fromhex(output["hex"])
    if not script.startswith(b"\x00\x6a"):
        raise ValueError("Expected MetaID data output")
    fields = list(pushes(script[2:]))
    if fields[:-1] != [b"metaid", b"create", b"/file", b"0", b"1.0", b"image/jpeg;binary"]:
        raise ValueError("Unexpected MetaID file envelope")
    data = fields[-1]
    if len(data) != 203825 or not data.startswith(b"\xff\xd8") or not data.endswith(b"\xff\xd9"):
        raise ValueError("Unexpected JPEG payload")
    return data


def check(source):
    record = json.loads(source.read_text(encoding="utf-8"))
    if record["txid"] != TXID or record["blockHeight"] != 202077 or record["version"] != 10:
        raise ValueError("Wrong regression fixture")
    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp) / (TXID + ".tx")
        native_size = pack(source, path)
        if native_size != 204115:
            raise ValueError("Unexpected native size")
        native = inspect(path)
        js = "globalThis.crypto = require('node:crypto').webcrypto;\n" + WIRE_JS + r"""
globalThis.CHISEL_UTXO_WIRE.decodeTransaction(Uint8Array.from(require('node:fs').readFileSync(0)), 'mvc')
  .then(tx=>process.stdout.write(JSON.stringify(tx)))
  .catch(err=>{console.error(err);process.exitCode=1;});
"""
        browser = json.loads(subprocess.run(["node", "-e", js], input=path.read_bytes(),
                                            check=True, capture_output=True).stdout)
        for key in ("coin", "txid", "version", "size", "vin", "locktime", "txidAlgorithm"):
            if browser[key] != native[key]:
                raise ValueError("Browser decoder differs: " + key)
        if len(browser["vout"]) != len(native["vout"]):
            raise ValueError("Browser output count differs")
        for b, n in zip(browser["vout"], native["vout"]):
            if (b["n"], int(b["valueSat"]), b["scriptPubKey"]["hex"]) != (
                    n["n"], n["valueSat"], n["scriptPubKey"]["hex"]):
                raise ValueError("Browser output differs")
        original_jpeg = jpeg(record)
        if jpeg(native) != original_jpeg or jpeg(browser) != original_jpeg:
            raise ValueError("JPEG payload changed")
        print(f"Verified TXID: {TXID}")
        print(f"JSON: {source.stat().st_size:,} bytes; native: {native_size:,} bytes")
        print(f"Identical JPEG: {len(original_jpeg):,} bytes")
        print("JPEG SHA-256:", hashlib.sha256(original_jpeg).hexdigest())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Archive checkout or original JSON file")
    args = parser.parse_args()
    check(args.source / RELATIVE if args.source.is_dir() else args.source)
