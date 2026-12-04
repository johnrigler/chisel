"""Synthetic offline release distribution tests."""
import importlib.util
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest

path = Path(__file__).resolve().parents[1] / "tools/archive_core.py"
spec = importlib.util.spec_from_file_location("archive_core", path)
A = importlib.util.module_from_spec(spec)
spec.loader.exec_module(A)


def git(root, *args):
    return subprocess.check_output(["git", "-C", str(root), *args])


def init(root):
    root.mkdir()
    git(root, "init", "-q")
    git(root, "config", "user.name", "Fixture")
    git(root, "config", "user.email", "fixture@example.invalid")


def commit(root):
    git(root, "add", ".")
    git(root, "commit", "-qm", "fixture")


class ReleaseTests(unittest.TestCase):
    def test_independent_snapshot(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            source = base / "chisel"
            init(source)
            for name in A.REQUIRED:
                file = source / name
                file.parent.mkdir(parents=True, exist_ok=True)
                file.write_text("const version = '2.9.75';\n"
                                if name == "chisel.version.js" else "fixture\n")
            (source / "data").mkdir()
            (source / "data/not-reader.json").write_text("{}")
            commit(source)

            repo = base / "chisel_2026"
            init(repo)
            (repo / "archive.json").write_text(json.dumps({
                "schema": "chisel-archive-v1",
                "core": {"repository": "example/chisel",
                         "ref": "old", "version": "2.9.40"}}))
            (repo / "build_archive.py").write_text(A.OLD_CHECK + "\n")
            wf = repo / ".github/workflows/pages.yml"
            wf.parent.mkdir(parents=True)
            wf.write_text("      - name: Read pinned core\n"
                          "        id: core\n"
                          "      - uses: actions/checkout@v4\n"
                          "        with:\n"
                          "          repository: example/chisel\n"
                          "          ref: abc\n"
                          "          path: core\n"
                          "      - uses: actions/configure-pages@v5\n"
                          "      - run: python3 build_archive.py core _site\n")
            (repo / "data").mkdir()
            (repo / "data/record.json").write_bytes(b'{"ledger":"updated"}')
            self.assertEqual(git(repo, "status", "--porcelain", "--", "data"),
                             before)
            self.assertEqual((repo / "data/new.json").read_bytes(),
                             b'{"ledger":"new"}')
            self.assertEqual((repo / "data/untracked.json").read_bytes(),
                             b'{"ledger":"untracked"}')
            commit(repo)
            dest = base / "snapshot"
            meta = A.snapshot(source, "HEAD", dest)
            # The transaction indexer may have unstaged and staged changes.
            (repo / "data/record.json").write_bytes(b'{"ledger":"updated"}')
            (repo / "data/new.json").write_bytes(b'{"ledger":"new"}')
            git(repo, "add", "data/new.json")
            (repo / "data/untracked.json").write_bytes(b'{"ledger":"untracked"}')
            before = git(repo, "status", "--porcelain", "--", "data")
            changes = A.plan(repo, meta)
            self.assertFalse((repo / "core").exists())
            A.apply(repo, changes, dest)
            shutil.rmtree(source)
            cfg = json.loads((repo / "archive.json").read_text())
            self.assertEqual(A.verify(repo / "core", cfg["core"]), meta)
            self.assertNotIn("path: core", wf.read_text())
            self.assertIn("Verify vendored", wf.read_text())
            self.assertFalse((repo / "core/data").exists())
            self.assertEqual((repo / "data/record.json").read_bytes(),
                             b'{"ledger":"unchanged"}')
            commit(repo)
            A.plan(repo, meta)
            # A dirty managed file is blocked even if the data is clean.
            cfg_path = repo / "archive.json"
            cfg_path.write_text(cfg_path.read_text() + "\n")
            with self.assertRaisesRegex(ValueError, "archive.json"):
                A.plan(repo, meta)
            git(repo, "restore", "archive.json")
            # Staging a change is not permission to overwrite it.
            (repo / "build_archive.py").write_text("local edit")
            git(repo, "add", "build_archive.py")
            with self.assertRaisesRegex(ValueError, "build_archive.py"):
                A.plan(repo, meta)
            git(repo, "restore", "--staged", "--worktree", "build_archive.py")
            # An ignored file inside the managed core is also a conflict.
            (repo / ".gitignore").write_text("*.tmp\n")
            (repo / "core/local.tmp").write_text("local file")
            with self.assertRaisesRegex(ValueError, "local.tmp"):
                A.plan(repo, meta)
            (repo / "core/local.tmp").unlink()
            # Recheck managed paths at apply time as well.
            changes = A.plan(repo, meta)
            (repo / "archive_core.py").write_text("local change")
            with self.assertRaisesRegex(ValueError, "archive_core.py"):
                A.apply(repo, changes, dest)
            git(repo, "restore", "archive_core.py")
            (repo / "core/app.js").write_text("tampered")
            with self.assertRaises(ValueError):
                A.verify(repo / "core", cfg["core"])
            with self.assertRaises(ValueError):
                A.plan(repo, meta)


if __name__ == "__main__":
    unittest.main()
