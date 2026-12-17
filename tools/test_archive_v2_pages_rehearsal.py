import hashlib
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

from archive_v2_pages_rehearsal import rehearsal
from archive_v2_prepare import tree_entries


class PrivateRehearsalTest(unittest.TestCase):
    def test_fixture_uses_isolated_marker_without_changing_worktree(self):
        with tempfile.TemporaryDirectory() as tmp:
            base=Path(tmp); repo=base/"chisel_2020"; repo.mkdir(); state=base/"private";state.mkdir()
            def git(*cmd):
                return subprocess.check_output(["git","-C",str(repo),"-c","user.name=Fixture","-c","user.email=fixture@example.invalid",*cmd],stderr=subprocess.DEVNULL).decode().strip()
            git("init","-q")
            p=repo/"bsv/0/999";p.mkdir(parents=True)
            (p/("a"*64+".json")).write_text("{}")
            git("add",".");git("commit","-qm","stage")
            head=git("rev-parse","HEAD");tree=git("rev-parse","HEAD^{tree}")
            h=hashlib.sha256()
            for n,(mode,kind,oid) in sorted(tree_entries(repo,tree).items()):
                h.update(f"{mode} {kind} {oid}\t{n}\0".encode())
            row={"publicRevision":head,"tree":tree,"treeManifestSha256":h.hexdigest()}
            with patch("archive_v2_pages_rehearsal.public_tip",return_value=head):
                r=rehearsal(repo,2020,row,state)
            self.assertEqual(r["rootBlocks"],1)
            self.assertTrue((state/"chisel_2020/archive-layout.json").is_file())
            self.assertFalse((repo/"archive-layout.json").exists())
            self.assertEqual(git("status","--porcelain"),"")
            self.assertEqual(git("rev-parse","HEAD"),head)
