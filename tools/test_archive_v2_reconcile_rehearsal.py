from pathlib import Path
import subprocess
import tempfile
import unittest

from archive_v2_preserve import capture
from archive_v2_reconcile_rehearsal import replay


class ShadowReplayTest(unittest.TestCase):
    def test_no_live_changes_and_reports_conflicting_untracked_bytes(self):
        with tempfile.TemporaryDirectory() as work:
            root=Path(work)/"chisel_2026"; root.mkdir()
            state=Path(work)/"preserved"; state.mkdir()
            def git(*a):
                return subprocess.check_output(["git","-C",str(root),"-c","user.name=Test","-c","user.email=test@example.invalid",*a],stderr=subprocess.DEVNULL).decode().strip()
            git("init","-q")
            git("remote","add","origin","https://github.com/johnrigler/chisel_2026.git")
            (root/"tracked").write_text("base\n");git("add",".");git("commit","-qm","base")
            base=git("rev-parse","HEAD")
            git("checkout","-qb","other")
            (root/"untracked").write_bytes(b"different")
            git("add",".");git("commit","-qm","remote");remote=git("rev-parse","HEAD")
            git("checkout","--detach",base)
            (root/"tracked").write_text("staged\n");git("add","tracked")
            (root/"tracked").write_text("unstaged\n")
            (root/"untracked").write_bytes(b"original")
            saved=capture(root,state,base)
            plain=replay(root,state/root.name,saved,base,state)
            self.assertEqual(plain["status"],"replayed")
            self.assertTrue(plain["worktreeSame"])
            overlap=replay(root,state/root.name,saved,remote,state)
            self.assertEqual(overlap["untrackedConflicts"],1)
            self.assertEqual((root/"tracked").read_text(),"unstaged\n")
            self.assertEqual((root/"untracked").read_bytes(),b"original")
            self.assertEqual(git("rev-parse","HEAD"),base)
            merge=replay(root,state/root.name,saved,remote,state,three_way=True)
            self.assertEqual(merge["untrackedConflicts"],1)
            self.assertEqual(merge["phase"] if "phase" in merge else None,None)

    def test_classification_retains_private_index_stages_and_known_public_names(self):
        import json
        with tempfile.TemporaryDirectory() as work:
            root=Path(work)/"chisel_2019"; root.mkdir()
            state=Path(work)/"preserved"; state.mkdir()
            def git(*a):
                return subprocess.check_output(["git","-C",str(root),"-c","user.name=Test","-c","user.email=test@example.invalid",*a],stderr=subprocess.DEVNULL).decode().strip()
            git("init","-q")
            git("remote","add","origin","https://github.com/johnrigler/chisel_2019.git")
            f=root/"README.md"; f.write_text("baseline\n")
            git("add",".");git("commit","-qm","base")
            base=git("rev-parse","HEAD")
            git("checkout","-qb","other"); f.write_text("public edit\n")
            git("commit","-qam","remote"); remote=git("rev-parse","HEAD")
            git("checkout","--detach",base); f.write_text("local edit\n")
            (root/"untracked").write_text("keep this unchanged")
            saved=capture(root,state,base)
            out=replay(root,state/root.name,saved,remote,state,three_way=True,classify=True)
            self.assertEqual(out["classifiedConflicts"],{"documentation":1})
            self.assertEqual(out["knownPublicConflictPaths"],[{"path":"README.md","kind":"documentation"}])
            self.assertEqual(out["untrackedConflictsBeforeFailedPatch"],0)
            private=json.loads((state/"chisel_2019-conflicts.json").read_text())
            self.assertEqual(set(private["details"][0]["indexStages"]),{"1","2","3"})
            self.assertEqual(f.read_text(),"local edit\n")
