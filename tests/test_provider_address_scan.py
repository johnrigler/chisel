import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from provider_address_scan import POLYGON, polygon_capture, bitcoin_capture

class AddressCaptureTests(unittest.TestCase):
    def test_polygon_preserves_native_calldata_and_timestamp(self):
        address = POLYGON["mogwai"]
        raw = {"hash": "0x" + "a"*64, "from": "0x" + "b"*40,
               "to": address, "timeStamp": "1735689600", "blockNumber": "123", "input": "0x12345678"}
        packet = polygon_capture(raw, "mogwai", address)
        self.assertEqual(packet["chainId"], 137)
        self.assertEqual(packet["tx"], raw)
        self.assertEqual(packet["summary"]["blockTime"], 1735689600)
        self.assertEqual(packet["summary"]["inputBytes"], 4)
        with self.assertRaises(ValueError):
            polygon_capture(raw, "gomez", POLYGON["gomez"])

    def test_unconfirmed_bitcoin_not_archived(self):
        class NoNetwork:
            def get(self, *args):
                raise AssertionError("Unconfirmed address row must not be fetched")
        self.assertIsNone(bitcoin_capture({"hash": "a"*64, "block_id": -1}, NoNetwork()))
