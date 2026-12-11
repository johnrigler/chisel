import tempfile
import unittest
from pathlib import Path
from archive_browse import build

class ArchiveBrowseTests(unittest.TestCase):
    def test_static_tree_and_record_links(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "site"
            txid = "a" * 64
            paths = ["data/transactions/mvc/2026-W50/123/" + txid + ".json",
                     "data/transactions/bsv/12/ab/other.json",
                     "data/index/weekly/2026-W50.json", "data/index.html",
                     "data/assets/mvc/<picture>.png"]
            build(paths, out, "johnrigler/chisel_2026", "b" * 40)
            root = (out / "index.html").read_text()
            self.assertIn("data/transactions/mvc/index.html", root)
            block = (out / "data/transactions/mvc/2026-W50/123/index.html").read_text()
            self.assertIn("View in Chisel", block)
            self.assertIn("raw.githubusercontent.com", block)
            self.assertIn("../index.html", block)
            self.assertNotIn("<script>", block)
            self.assertFalse((out / "data/index.html").read_text().find(">index.html</a>") >= 0)
            self.assertIn("&lt;picture&gt;", (out / "data/assets/mvc/index.html").read_text())
            self.assertFalse((out / "js").exists())
            self.assertFalse((out / "data/transactions/mvc/2026-W50/123" / (txid + ".json")).exists())

    def test_pagination(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "site"
            build([f"data/transactions/bsv/{n}/record.json" for n in range(205)],
                  out, "johnrigler/chisel_2019", "a" * 40)
            folder = out / "data/transactions/bsv"
            self.assertIn("page-2.html", (folder / "index.html").read_text())
            self.assertIn("204/index.html", (folder / "page-2.html").read_text())

if __name__ == "__main__":
    unittest.main()
