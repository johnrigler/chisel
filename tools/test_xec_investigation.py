import hashlib
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import xec_investigation as x
from test_xec_voice_probe import f, op, A, B, C, R

MESSAGE = b"Please star my GitHub project"
ANCHOR = x.voice.ORIGINAL
BLOCK = f(8, f(1, 999_999) + f(2, b"b" * 32) + f(3, 1_782_028_800))
def address_output(script, sats=20, child=None):
    return f(4, f(2, script) + f(1, sats) + (f(4, f(1, bytes.fromhex(child)[::-1])) if child else b""))
def anchor():
    return (f(1, bytes.fromhex(ANCHOR)[::-1]) +
            f(3, f(3, x.voice.SCRIPT) + f(1, f(1, bytes.fromhex(A)[::-1]))) +
            address_output(R, child=B) + address_output(R, child=C) +
            address_output(op(b"drop", b"x" * 32, MESSAGE), sats=0) + BLOCK)

class Fake:
    def tx(self, txid):
        return anchor()
    def history(self, script, page, page_size):
        return f(1, anchor()) + f(2, 300) + f(3, 5990)
    def status(self):
        return {"requests": 1}

class Investigation(unittest.TestCase):
    def test_anchor_and_graph(self):
        with patch.object(x, "KNOWN_MESSAGE", hashlib.sha256(MESSAGE).hexdigest()):
            result, pending = x.make_expander(Fake())("tx:" + ANCHOR, 0)
        self.assertEqual(result["recipientScripts"], 1)
        self.assertTrue({"tx:" + A, "tx:" + B, "tx:" + C}.issubset(pending))
        self.assertIn(("h:recipient:" + R.hex() + ":0", 0), pending)
        self.assertEqual(result["height"], 999999)
        self.assertEqual(result["opReturns"], 1)
        with self.assertRaises(ValueError):
            x.make_expander(Fake())("tx:" + ANCHOR, 0)

    def test_history_with_bounds_and_no_sensitive_fields(self):
        key = "h:recipient:" + R.hex() + ":1"
        value, pending = x.make_expander(Fake())(key, 0)
        report, _ = x.summarize({"status": "bounded", "coverage": {},
                                  "records": [{"key": key, "observation": value}]}, Fake())
        self.assertFalse(pending)
        self.assertTrue(report["history"][0]["capped"])
        self.assertFalse(report["history"][0]["completeReportedHistory"])
        self.assertNotIn(R.hex(), str(report))
        self.assertNotIn(MESSAGE.decode(), str(report))
        self.assertEqual(report["uniqueTransactions"], 1)

    def test_expand_selection_only_from_confirmed_funded_matching_sender_drops(self):
        rows = [
            {"txid": f"{i:064x}", "height": 999999, "timestamp": 1782028800,
             "direction": "funded", "messages": [{"kind": "drop", "gitHubRelated": True}]}
            for i in range(1, 11)
        ]
        rows.extend([
            dict(rows[0], txid="a" * 64, direction="received"),
            dict(rows[0], txid="b" * 64, height=None),
            dict(rows[0], txid="c" * 64, messages=[{"kind": "drop", "gitHubRelated": False}]),
        ])
        page = {"role": "sender", "providerReportedCount": len(rows),
                "providerReportedPages": 1, "sampleCapReached": False, "transactions": rows}
        checkpoint = {"status": "bounded-sample-finished", "coverage": {},
                      "records": [{"key": "h:sender:fixture:0", "observation": page}]}
        report, default = x.summarize(checkpoint, Fake())
        _, expanded = x.summarize(checkpoint, Fake(), archive_limit=10)
        self.assertEqual(len(default), 6)
        self.assertEqual(set(expanded), {row["txid"] for row in rows[:10]})
        self.assertEqual(len(report["history"][0]["publicSenderDropCandidates"]), 10)

    def test_raw_stage_requires_txid_match_and_never_overwrites(self):
        data = b"mock-native-data"
        txid = hashlib.sha256(hashlib.sha256(data).digest()).digest()[::-1].hex()
        capture = {txid: {"height": 1_001_999, "timestamp": 1_782_028_800, "blockHash": "f" * 64}}
        class Provider:
            def raw_tx(self, ident):
                return f(1, data)
        with tempfile.TemporaryDirectory() as d:
            base = Path(d)
            rows = x.stage_raw(base, Provider(), capture)
            self.assertEqual(rows[0]["path"], f"xec/1001/1001999/{txid}.tx")
            dest = base / "archive-v2-stage/2026" / rows[0]["path"]
            self.assertEqual(dest.read_bytes(), data)
            meta = json.loads(dest.with_suffix(".meta.json").read_text())
            self.assertEqual(meta["wireSha256"], hashlib.sha256(data).hexdigest())
            self.assertEqual(meta["blockHeight"], 1_001_999)
            self.assertTrue(meta["txidVerified"])
            x.stage_raw(base, Provider(), capture)
            dest.write_bytes(b"existing")
            with self.assertRaisesRegex(ValueError, "conflict"):
                x.stage_raw(base, Provider(), capture)
            with self.assertRaisesRegex(ValueError, "raw-txid-mismatch"):
                x.stage_raw(base, Provider(), {"a" * 64: capture[txid]})
            self.assertEqual(dest.read_bytes(), b"existing")
            errors = []
            self.assertEqual(x.stage_raw(base, Provider(), {"a" * 64: capture[txid]}, errors), [])
            self.assertEqual(errors[0]["reason"], "raw-txid-mismatch")
            class WireProvider:
                def raw_tx(self, ident):
                    return data
            with tempfile.TemporaryDirectory() as direct:
                self.assertEqual(len(x.stage_raw(Path(direct), WireProvider(), capture)), 1)
