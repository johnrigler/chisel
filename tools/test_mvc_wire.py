import json
import tempfile
import unittest
from pathlib import Path
from mvc_skulker import decode
from mvc_wire import inspect, pack, wire_from_record


def sample(version):
    # One coinbase input, one zero-value OP_RETURN output.
    return (version.to_bytes(4, "little") + b"\x01" + b"\x00" * 32 +
            b"\xff" * 4 + b"\x01\x00" + b"\xff" * 4 +
            b"\x01" + b"\x00" * 8 + b"\x01\x6a" + b"\x00" * 4)


class WireTests(unittest.TestCase):
    def test_both_consensus_id_algorithms(self):
        for version, algorithm in ((1, "sha256d"), (10, "mvc-metatxid")):
            raw = sample(version)
            record = decode(raw)
            self.assertEqual(record["txidAlgorithm"], algorithm)
            with tempfile.TemporaryDirectory() as tmp:
                source = Path(tmp) / "original.json"
                dest = Path(tmp) / (record["txid"] + ".tx")
                source.write_text(json.dumps(record))
                self.assertEqual(pack(source, dest), len(raw))
                self.assertEqual(dest.read_bytes(), raw)
                self.assertEqual(inspect(dest), record)
                self.assertTrue(source.exists())
                with self.assertRaises(FileExistsError):
                    pack(source, dest)

    def test_reject_wrong_id_and_inconsistent_metadata(self):
        record = decode(sample(10))
        with self.assertRaises(ValueError):
            wire_from_record(dict(record, txid="0" * 64))
        with self.assertRaises(ValueError):
            wire_from_record(dict(record, size=0))


if __name__ == "__main__":
    unittest.main()
