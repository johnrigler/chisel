import tempfile
import subprocess
import shutil
import unittest
from pathlib import Path
from archive_browse import build, github_tree_sizes
import json
import re


def directory_payload(path):
    return json.loads(re.search(r'<script type="application/json" id="directory-data">(.*?)</script>', path.read_text(), re.S).group(1))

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
            self.assertIn("mvc", directory_payload(out / "index.html")["info"]["currencies"])
            block = (out / "data/transactions/mvc/0/123/index.html").read_text()
            self.assertIn("View in Chisel", (out / "directory.js").read_text())
            self.assertIn("raw.githubusercontent.com", (out / "directory.js").read_text())
            self.assertIn("directory.js", block)
            self.assertNotIn("Chisel application", block)
            self.assertIn("archive.css", block)
            self.assertNotIn("<style>", block)
            self.assertTrue((out / "archive.css").exists())
            self.assertIn("Open block directory", (out / "data/transactions/mvc/2026-W50/123/index.html").read_text())
            self.assertFalse((out / "data/index.html").read_text().find(">index.html</a>") >= 0)
            self.assertEqual(directory_payload(out / "data/assets/mvc/index.html")["files"][0][0], "<picture>.png")
            self.assertFalse((out / "js").exists())
            for name in ("chisel.bsv.media.js", "chisel.portal.payload.js", "chisel.transform.js"):
                self.assertEqual((out / name).read_bytes(), (Path(__file__).resolve().parents[1] / "js" / name).read_bytes())
                self.assertIn(name, (out / "wire.html").read_text())
            self.assertIn("transform.classifyRecord", (out / "wire-viewer.js").read_text())
            self.assertFalse((out / "data/transactions/mvc/2026-W50/123" / (txid + ".json")).exists())

    def test_mvc_legacy_prefix_flattens_without_changing_raw_url(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "site"
            txid = "a" * 64
            old = "data/transactions/mvc/123/aa/" + txid + ".json"
            build([old], out, "johnrigler/chisel_2026", "b" * 40, {old: 42})
            block = (out / "data/transactions/mvc/0/123/index.html").read_text()
            self.assertIn(old, block)
            self.assertEqual(directory_payload(out / "data/transactions/mvc/0/123/index.html")["files"][0][1], 42)
            self.assertNotIn('href="aa/index.html"', block)
            self.assertIn("Open block directory", (out / "data/transactions/mvc/123/aa/index.html").read_text())

    def test_mvc_partition_boundaries_and_preference(self):
        import json
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "site"
            txid = "c" * 64
            canonical = f"data/transactions/mvc/202/202999/{txid}.json"
            old = f"data/transactions/mvc/202999/{txid}.json"
            next_block = f"data/transactions/mvc/203000/{txid}.json"
            build([old, canonical, next_block], out, "johnrigler/chisel_2026", "b" * 40,
                  {old: 11, canonical: 22, next_block: 33})
            mvc = out / "data/transactions/mvc"
            self.assertEqual([r[0] for r in directory_payload(mvc / "index.html")["dirs"]], ["202", "203"])
            html = (mvc / "202/202999/index.html").read_text()
            self.assertEqual(directory_payload(mvc / "202/202999/index.html")["files"], [[txid + ".json", 22, None]])
            self.assertNotIn(old, html)
            self.assertTrue((mvc / "203/203000/index.html").exists())
            self.assertIn("Open block directory", (mvc / "202999/index.html").read_text())
            summary = json.loads((mvc / "202/summary.json").read_text())
            self.assertEqual(summary["preservedRecords"], 1)
            self.assertEqual(summary["archiveBytes"], 22)

    def test_rollups_and_sort_without_duplicate_pages(self):
        import json
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "site"
            paths = [f"data/transactions/mvc/2026-W50/123/{n:064x}.json" for n in range(205)]
            inventory = "data/transactions/mvc/2026-W50/123/block.json"
            sizes = {path: n * 100 for n, path in enumerate(paths)}
            sizes[inventory] = 200
            build(paths + [inventory], out, "johnrigler/chisel_2026", "a" * 40, sizes)
            folder = out / "data/transactions/mvc/0/123"
            html = (folder / "index.html").read_text()
            self.assertEqual(directory_payload(folder / "index.html")["files"][1][1], 100)
            self.assertEqual(len(directory_payload(folder / "index.html")["files"]), 205)
            self.assertIn("Size ↓", (out / "directory.js").read_text())
            self.assertIn("Directory summary", (out / "directory.js").read_text())
            self.assertEqual(directory_payload(folder / "index.html")["inventory"], inventory)
            self.assertNotIn("block.json", [r[0] for r in directory_payload(folder / "index.html")["files"]])
            self.assertFalse((folder / "size-largest.html").exists())
            root = json.loads((out / "summary.json").read_text())
            self.assertEqual(root["preservedRecords"],205)
            self.assertEqual(root["blockInventories"],1)
            self.assertEqual(root["archiveBytes"],sum(sizes[p] for p in paths))
            self.assertEqual(root["currencies"]["mvc"]["preservedRecords"],205)
            self.assertEqual(json.loads((folder.parent / "summary.json").read_text())["preservedRecords"],205)
            self.assertIn("Download original", (out / "json.html").read_text())
            self.assertTrue((out / "directory.js").exists())

    @unittest.skipUnless(shutil.which("node"), "Node unavailable")
    def test_json_format_preserves_tokens(self):
        from archive_browse import VIEWER_JS
        function = VIEWER_JS[VIEWER_JS.index("function formatJSON"):VIEWER_JS.index("if (typeof module")]
        script = function + r"""
const assert = require('node:assert/strict');
const raw = '{"n":9007199254740993,"n":1e+09,"s":"a\\\" b","a":[],"b":{}}';
const formatted = formatJSON(raw);
assert.ok(formatted.includes('9007199254740993'));
assert.ok(formatted.includes('1e+09'));
assert.ok(formatted.includes('\n  "n"'));
assert.ok(formatted.includes('[]'));
assert.deepEqual(JSON.parse(formatted), JSON.parse(raw));
"""
        subprocess.run(["node", "-e", script], check=True)

    def test_truncated_tree_sizes(self):
        root, child = "a" * 40, "b" * 40
        def get(sha, recursive):
            if sha == root and recursive:
                return {"truncated": True, "tree": []}
            if sha == root:
                return {"tree": [{"type": "tree", "path": "sub", "sha": child},
                                 {"type": "blob", "path": "zero.json", "size": 0}]}
            return {"tree": [{"type": "blob", "path": "item.json", "size": 123}]}
        self.assertEqual(github_tree_sizes("johnrigler/chisel_2026", root, get=get),
                         {"data/zero.json": 0, "data/sub/item.json": 123})

    def test_native_mvc_directory_entry(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "site"
            name = "a" * 64 + ".tx"
            path = "data/transactions/mvc/202/202173/" + name
            build([path], out, "johnrigler/chisel_2026", "b" * 40, {path: 62})
            payload = directory_payload(out / "data/transactions/mvc/202/202173/index.html")
            self.assertEqual(payload["files"], [[name, 62, None]])
            self.assertEqual(payload["info"]["preservedRecords"], 1)
            self.assertTrue((out / "utxo-wire.js").is_file())
            self.assertTrue((out / "wire-viewer.js").is_file())

    @unittest.skipUnless(shutil.which("node"), "Node unavailable")
    def test_native_mvc_consensus_ids(self):
        from archive_browse import WIRE_JS
        script = "globalThis.crypto = require('node:crypto').webcrypto;\n" + WIRE_JS + r"""
const assert = require('node:assert/strict');
(async () => {
const raw = Buffer.from('01000000010000000000000000000000000000000000000000000000000000000000000000ffffffff0100ffffffff010000000000000000016a00000000','hex');
const v1 = await globalThis.CHISEL_UTXO_WIRE.decodeTransaction(raw,'mvc');
assert.equal(v1.txid,'8852c721bf2490b029ec88295b7a851457a6f4686ac218a487b1f22d997f56be');
const v10 = Buffer.from(raw);v10[0]=10;
assert.equal((await globalThis.CHISEL_UTXO_WIRE.decodeTransaction(v10,'mvc')).txid,'fa4aa73ff575d8238338880cfbe1a5d2f35635dc0b8141f52837491dc2523334');
const bsv = await globalThis.CHISEL_UTXO_WIRE.decodeTransaction(v10,'bsv');
assert.equal(bsv.txid,require('node:crypto').createHash('sha256').update(require('node:crypto').createHash('sha256').update(v10).digest()).digest().reverse().toString('hex'));
assert.equal(bsv.txidAlgorithm,'sha256d');
assert.equal((await globalThis.CHISEL_UTXO_WIRE.decodeTransaction(raw,'bsv')).txid,v1.txid);
await assert.rejects(globalThis.CHISEL_UTXO_WIRE.decodeTransaction(raw,'bitcoin'));
await assert.rejects(globalThis.CHISEL_UTXO_WIRE.decodeTransaction(raw.subarray(0,-1),'mvc'));
})().catch(e=>{console.error(e);process.exitCode=1;});
"""
        subprocess.run(["node", "-e", script], check=True)

    @unittest.skipUnless(shutil.which("node"), "Node unavailable")
    def test_shared_directory_javascript_syntax(self):
        from archive_browse import DIRECTORY_JS
        with tempfile.TemporaryDirectory() as tmp:
            script = Path(tmp) / "directory.js"
            script.write_text(DIRECTORY_JS)
            subprocess.run(["node", "--check", str(script)], check=True)

    def test_script_data_escapes_html_delimiters(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "site"
            path = "data/assets/mvc/<script>.png"
            build([path], out, "johnrigler/chisel_2026", "b" * 40)
            page = out / "data/assets/mvc/index.html"
            self.assertNotIn("<script>.png", page.read_text())
            self.assertEqual(directory_payload(page)["files"][0][0], "<script>.png")

    def test_pagination(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "site"
            build([f"data/transactions/bsv/{n}/record.json" for n in range(205)],
                  out, "johnrigler/chisel_2019", "a" * 40)
            folder = out / "data/transactions/bsv"
            self.assertEqual(len(directory_payload(folder / "index.html")["dirs"]), 205)
            self.assertIn("index.html?page=2", (folder / "page-2.html").read_text())

if __name__ == "__main__":
    unittest.main()
