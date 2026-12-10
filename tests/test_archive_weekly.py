import datetime as dt
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("archive_weekly", Path(__file__).resolve().parents[1] / "tools/archive_weekly.py")
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)

class WeeklyTests(unittest.TestCase):
    def row(self, stamp, number, coin="mvc", text=""):
        return {"txid": f"{number:064x}", "coin": coin,
                "summary": {"blockTime": stamp, "opReturnText": text}}

    def test_iso_boundary_preserves_calendar_year(self):
        ts = dt.datetime(2027, 1, 1, tzinfo=dt.timezone.utc).timestamp()
        row = self.row(ts, 1)
        groups = mod.partition([row], 2027)
        self.assertEqual(groups[("2026-W53", "mvc")], [row])
        with self.assertRaises(ValueError):
            mod.partition([row], 2026)

    def test_bounded_pages_and_source_unchanged(self):
        ts = dt.datetime(2026, 12, 10, tzinfo=dt.timezone.utc).timestamp()
        rows = [self.row(ts, n, text="x"*2000) for n in range(600)]
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)/"chisel_2026"
            index = root/"data/index/portal.index.json"
            index.parent.mkdir(parents=True)
            original = json.dumps({"transactions": rows}).encode()
            index.write_bytes(original)
            source, raw, files, manifest = mod.prepare(root)
            self.assertEqual(raw, original)
            for coin in ("all", "mvc"):
                shards = [p for p in manifest["pages"] if p["coin"] == coin]
                self.assertEqual(sum(p["records"] for p in shards), len(rows))
                seen = []
                for p in shards:
                    self.assertLessEqual(p["records"], mod.MAX_ROWS)
                    self.assertLessEqual(p["bytes"], mod.MAX_BYTES)
                    seen.extend(r["txid"] for r in json.loads(files[p["path"]])["transactions"])
                self.assertEqual(len(set(seen)), len(rows))
            for path, payload in files.items():
                self.assertTrue(mod.write(root,path,payload))
                self.assertFalse(mod.write(root,path,payload))
            self.assertEqual(source.read_bytes(), original)

if __name__ == "__main__":
    unittest.main()
