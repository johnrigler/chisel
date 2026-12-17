"""Exercise the real archive CLI with the existing Pages sparse file set."""
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

REPO = Path(__file__).resolve().parents[1]


class SparseV1(unittest.TestCase):
    def test_legacy_generator_sparse_cli_and_v2_fail_closed(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            core = root/"core"
            archive = root/"archive"
            archive.mkdir()
            for f in ("tools/archive_browse.py","js/chisel.utxo.wire.js","js/chisel.bsv.media.js",
                      "js/chisel.portal.payload.js","js/chisel.transform.js"):
                path = core/f
                path.parent.mkdir(parents=True,exist_ok=True)
                shutil.copyfile(REPO/f,path)
            def git(*args):
                subprocess.run(["git","-C",str(archive),"-c","user.name=fixture",
                                "-c","user.email=fixture@example.invalid",*args],
                               capture_output=True,check=True)
            git("init")
            git("commit","--allow-empty","-m","v1")
            def run(output):
                return subprocess.run([sys.executable,"-I",str(core/"tools/archive_browse.py"),
                                       str(archive),str(output),"johnrigler/chisel_2026","--remote-metadata"],
                                      capture_output=True,text=True,check=False)
            output=root/"v1"
            result=run(output)
            self.assertEqual(result.returncode,0,result.stderr)
            self.assertTrue((output/"index.html").is_file())
            self.assertTrue((output/"wire.html").is_file())
            self.assertFalse((output/"archive-layout.json").exists())
            (archive/"archive-layout.json").write_text('{"schema":"chisel-archive-layout-v2","pathBase":"root"}')
            git("add","archive-layout.json")
            git("commit","-m","v2 fixture")
            output=root/"v2"
            result=run(output)
            self.assertEqual(result.returncode,2,result.stderr)
            self.assertIn("V2 archive marker requires the archive_v2_pages generator",result.stderr)
            self.assertFalse(output.exists())


if __name__=="__main__":
    unittest.main()
