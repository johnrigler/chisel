import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
import unittest

from archive_v2_pages import build, coordinates, inventory, strict_marker, block_summaries

class V2PagesTest(unittest.TestCase):
    def test_fail_closed_and_alias(self):
        with self.assertRaises(ValueError):
            strict_marker(b'{"schema":"chisel-archive-layout-v2","pathBase":"root","pathBase":"root"}')
        for path in ("data/transactions/.keep", "ecash/0/1/archive.json", "xec/0/1000/archive.json"):
            with self.assertRaises(ValueError):
                inventory([("100644", path)])
        self.assertIsNone(coordinates("evm/0/0/999/archive.json"))
        self.assertEqual(coordinates("evm/137/1/1000/block.json"), ("evm/137", 1000, None, "block.json"))

    def test_summary_projection_only_committed_matching_coordinates(self):
        a="a"*64;b="b"*64
        def row(txid,kind,height=1000):
            return {"archivePathBase":"root","txid":txid,"rawPath":f"bsv/1/1000/{txid}.tx",
                    "summary":{"txid":txid,"blockHeight":height,"recordKind":kind,"opReturnText":"字"*500,"title":"Decoded"}}
        result=block_summaries({"transactions":[row(a,"text"),row(b,"image"),row(a,"text",1001)]},{"bsv":{1000:{a:1}}})
        self.assertEqual(set(result[("bsv",1000)]),{a})
        self.assertEqual(len(result[("bsv",1000)][a]["text"]),240)
        self.assertIsNone(block_summaries({"transactions":[row(a,"text"),row(a,"image")]},{"bsv":{1000:{a:1}}})[("bsv",1000)][a])

    def test_standalone_root_build_with_native_record(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / "repo"
            root.mkdir()
            def git(*a):
                return subprocess.check_output(["git", "-C", str(root), *a], stderr=subprocess.DEVNULL).decode().strip()
            git("init", "-q")
            (root / "archive-layout.json").write_text('{"schema":"chisel-archive-layout-v2","pathBase":"root"}')
            raw = bytes.fromhex("0100000001" + "00"*32 + "ffffffff0100ffffffff01" + "00"*8
                                + "086a066f66666c696e" + "00000000")
            txid = hashlib.sha256(hashlib.sha256(raw).digest()).digest()[::-1].hex()
            rel = Path(f"xec/1/1000/{txid}.tx")
            (root / rel).parent.mkdir(parents=True)
            (root / rel).write_bytes(raw)
            catalog=root/"data/index/portal.index.json";catalog.parent.mkdir(parents=True)
            catalog.write_text(json.dumps({"transactions":[{"archivePathBase":"root","txid":txid,"rawPath":str(rel),"summary":{"txid":txid,"blockHeight":1000,"recordKind":"text","title":"A memory","opReturnText":"你好 <script>","transactionBytes":len(raw)}}]}))
            git("add", ".")
            git("-c","user.name=Test","-c","user.email=test@example.invalid","commit","-qm","v2")
            output = Path(tmp) / "site"
            build(root, output, "johnrigler/chisel_2026", git("rev-parse","HEAD"), portable=True)
            self.assertEqual(json.loads((output / "data/index/archive-v2/xec/1/1000.json").read_text()),{txid:1})
            self.assertEqual((output / rel).read_bytes(),raw)
            enriched=json.loads((output/"data/index/archive-v2/xec/1/1000.summary.json").read_text())
            self.assertEqual(enriched["revision"],git("rev-parse","HEAD"))
            self.assertEqual(enriched["records"][txid]["text"],"你好 <script>")
            self.assertEqual(enriched["records"][txid]["kind"],"text")
            self.assertEqual(json.loads((output/"data/index/archive-v2/revision.json").read_text())["revision"],enriched["revision"])
            index=(output/"index.html").read_text()
            for asset in ("chisel.content-guard.js","chisel.evm.decode.js","chisel.portal.html.js","chisel.youtube-player.js","chisel.vocaroo.js","chisel.archive.v2.js"):
                self.assertTrue((output/asset).is_file())
                self.assertIn(asset,index)
            self.assertLess(index.index("chisel.content-guard.js"),index.index("chisel.archive.v2.js"))
            for old in ("wire.html", "json.html", "data/transactions", "xec/1/1000/index.html"):
                self.assertFalse((output/old).exists())
