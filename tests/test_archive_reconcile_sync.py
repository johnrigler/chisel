import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from archive_reconcile_sync import sync_archive


def git(root, *args):
    return subprocess.check_output(["git", "-C", str(root), *args],
                                   stderr=subprocess.DEVNULL, text=True).strip()


class RecoverySyncTest(unittest.TestCase):
    def test_preserves_dirty_checkout_and_untracked_remote_collision(self):
        with tempfile.TemporaryDirectory() as tmp:
            upstream = Path(tmp) / "upstream"
            upstream.mkdir()
            git(upstream, "init", "-b", "main")
            git(upstream, "config", "user.name", "Test")
            git(upstream, "config", "user.email", "test@example.invalid")
            (upstream / "notes").write_text("original")
            git(upstream, "add", "notes")
            git(upstream, "commit", "-m", "initial")
            local = Path(tmp) / "chisel_2023"
            git(upstream, "clone", str(upstream), str(local))
            git(local, "config", "user.name", "Test")
            git(local, "config", "user.email", "test@example.invalid")
            (upstream / "capture.json").write_text("published")
            git(upstream, "add", "capture.json")
            git(upstream, "commit", "-m", "published capture")
            (local / "notes").write_text("local changes")
            (local / "capture.json").write_text("published")
            (local / "local-only").write_text("preserved")
            with patch("archive_reconcile_sync.check_origin"):
                result = sync_archive(local, "2023")
            self.assertEqual(result["fastForwarded"], 1)
            self.assertEqual(git(local, "status", "--porcelain"), "")
            self.assertEqual((local / "capture.json").read_text(), "published")
            stash = result["preservedStash"]
            self.assertEqual(git(local, "show", stash + ":notes"), "local changes")
            self.assertEqual(git(local, "show", stash + "^3:local-only"), "preserved")
            self.assertEqual(git(local, "show", stash + "^3:capture.json"), "published")
            (local / "notes").write_text("local commit")
            git(local, "add", "notes")
            git(local, "commit", "-m", "local change")
            before = git(local, "rev-parse", "HEAD")
            (local / "unpublished").write_text("keep")
            with patch("archive_reconcile_sync.check_origin"):
                with self.assertRaisesRegex(ValueError, "ahead or divergent"):
                    sync_archive(local, "2023")
            self.assertEqual(git(local, "rev-parse", "HEAD"), before)
            self.assertEqual((local / "unpublished").read_text(), "keep")
            self.assertEqual(git(local, "rev-parse", "refs/stash"), stash)


if __name__ == "__main__":
    unittest.main()
