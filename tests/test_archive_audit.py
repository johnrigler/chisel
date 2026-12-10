import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from archive_audit import audit, safe_path


class ArchiveAuditTests(unittest.TestCase):
    def test_counts_and_missing_paths(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp) / "chisel_2026"
            root.mkdir()
            subprocess.run(["git", "init", "-q", str(root)], check=True)

            def put(name, value):
                p = root / name
                p.parent.mkdir(parents=True, exist_ok=True)
                p.write_text(json.dumps(value))

            a, b, c = "a" * 64, "b" * 64, "c" * 64
            first = "transactions/bsv/1/aa/" + a + ".json"
            put("data/" + first, {})
            put("data/transactions/bsv/2/bb/" + b + ".json", {})
            put("transactions/old/" + b + ".json", {})
            put("archive.json", {"core": {"version": "2.9.74"}})
            put("data/manifest.json", {"records": 1, "defaultIndex": "index/portal.index.json"})
            rows = [
                {"coin": "bsv", "txid": a, "rawPath": first,
                 "summary": {"blockTime": 1795341920}},
                {"coin": "bsv", "txid": c, "rawPath": "transactions/bsv/" + c + ".json",
                 "summary": {"blockTime": 1}},
            ]
            put("data/index/portal.index.json", {"transactions": rows})
            subprocess.run(["git", "-C", str(root), "add", "."], check=True)
            subprocess.run(["git", "-C", str(root), "-c", "user.name=Test",
                            "-c", "user.email=test@example.invalid", "commit", "-qm", "fixture"], check=True)
            report = audit(root)
            self.assertEqual(report["trackedTransactionFiles"], 2)
            self.assertEqual(report["indexRows"], 2)
            self.assertEqual(report["unindexedPathIdentities"], 1)
            self.assertEqual(report["otherTxidNamedJsonFiles"], {"transactions/old": 1})
            self.assertEqual(report["issues"]["missing_raw_file"], 1)
            self.assertEqual(report["issues"]["manifest_count_mismatch"], 1)
            self.assertEqual(report["issues"]["unverified_or_wrong_year"], 1)

    def test_paths(self):
        for path in ("../x", "/x", "a/../x", "https://example.org", "a\\b", ""):
            self.assertFalse(safe_path(path))
        self.assertTrue(safe_path("transactions/bsv/abc.json"))


if __name__ == "__main__":
    unittest.main()
