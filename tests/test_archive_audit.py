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

    def test_v2_committed_inventory_is_chain_aware(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp) / "chisel_2026"
            root.mkdir()
            subprocess.run(["git", "init", "-q", str(root)], check=True)
            def put(name, value):
                p = root / name
                p.parent.mkdir(parents=True, exist_ok=True)
                p.write_text(json.dumps(value))
            a, b = "a"*64, "b"*64
            put("archive-layout.json", {"schema":"chisel-archive-layout-v2","pathBase":"root"})
            put("archive.json", {})
            put("data/manifest.json", {"records":1,"defaultIndex":"index/portal.index.json"})
            put(f"evm/137/1/1000/{a}.json", {})
            put(f"evm/8453/1/1000/{a}.json", {})
            put(f"xec/1/1000/{b}.tx", {})
            put(f"xec/1/1000/{b}.meta.json", {})
            put("data/index/custody/manifest.json", {"records":3,"files":3})
            for i in range(256):
                prefix=f"{i:02x}"
                rows=([{"coin":"evm","chainId":chain,"txid":a,
                    "paths":[f"evm/{chain}/1/1000/{a}.json"]} for chain in (137,8453)] if prefix=="aa"
                    else [{"coin":"ecash","txid":b,"paths":[f"xec/1/1000/{b}.tx"]}] if prefix=="bb" else [])
                put(f"data/index/custody/{prefix}.json",{"schema":"chisel-custody-shard-v1","year":2026,
                    "prefix":prefix,"pathBase":"root","records":rows})
            put("data/index/portal.index.json", {"transactions":[{"coin":"evm","chainId":137,
                "txid":"0x"+a,"rawPath":f"evm/137/1/1000/{a}.json","summary":{"blockTime":1795341920}}]})
            subprocess.run(["git","-C",str(root),"add","."],check=True)
            subprocess.run(["git","-C",str(root),"-c","user.name=Test","-c","user.email=test@example.invalid",
                "commit","-qm","fixture"],check=True)
            # An unpublished file must not count as committed archive custody.
            put("bsv/1/1000/"+a+".json", {})
            report=audit(root)
            self.assertEqual(report["pathBase"],"root")
            self.assertEqual(report["uniquePathIdentities"],3)
            self.assertEqual(report["networkCoverage"]["ecash"]["unindexed"],1)
            self.assertEqual(report["networkCoverage"]["evm/8453"]["unindexed"],1)
            self.assertEqual(report["networkCoverage"]["evm/137"]["unindexed"],0)
            self.assertEqual(report["issues"],{})

    def test_paths(self):
        for path in ("../x", "/x", "a/../x", "https://example.org", "a\\b", ""):
            self.assertFalse(safe_path(path))
        self.assertTrue(safe_path("transactions/bsv/abc.json"))


if __name__ == "__main__":
    unittest.main()
