from pathlib import Path
import subprocess
import tarfile
import tempfile
import unittest

from archive_v2_preserve import capture, snapshot


class PreserveTest(unittest.TestCase):
    def test_preserves_commits_staged_unstaged_and_untracked(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / "chisel_2026"
            root.mkdir()
            state = Path(tmp) / "preserve"
            state.mkdir()
            def git(*a):
                return subprocess.check_output(["git","-C",str(root),"-c","user.name=Test","-c","user.email=test@example.invalid",*a],stderr=subprocess.DEVNULL).decode().strip()
            git("init","-q")
            git("remote","add","origin","https://github.com/johnrigler/chisel_2026.git")
            (root/"file").write_text("base\n")
            git("add","file")
            git("commit","-qm","base")
            base=git("rev-parse","HEAD")
            (root/"file").write_text("local commit\n")
            git("commit","-qam","local")
            head=git("rev-parse","HEAD")
            (root/"file").write_text("staged\n")
            git("add","file")
            (root/"file").write_text("unstaged\n")
            (root/"fo o").write_bytes(b"\x00untracked exact")
            before=snapshot(root)
            result=capture(root,state,head,base)
            self.assertEqual(result["savedFiles"],1)
            self.assertTrue(result["localCommitsBundled"])
            self.assertEqual(snapshot(root),before)
            saved=state/root.name
            self.assertIn(b"+staged",(saved/"staged.patch").read_bytes())
            self.assertIn(b"+unstaged",(saved/"unstaged.patch").read_bytes())
            with tarfile.open(saved/"untracked.tar") as tar:
                self.assertEqual(tar.extractfile("fo o").read(),b"\x00untracked exact")
