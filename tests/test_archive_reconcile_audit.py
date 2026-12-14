import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from archive_reconcile_audit import audit


class ReconcileAuditTest(unittest.TestCase):
    def test_new_duplicate_invalid_and_unrelated(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp).resolve()
            a = "a" * 64
            b = "b" * 64
            c = "c" * 64
            d = "d" * 64
            paths = [f"data/transactions/evm/137/{n}/{tx}.json"
                     for n, tx in [(1, a), (2, b), (3, a), (4, c), (5, c), (6, d)]]
            for path in paths:
                p = root / path
                p.parent.mkdir(parents=True, exist_ok=True)
                p.write_text("{}")
            def key(relative):
                return ("evm", "137", Path(relative).stem)
            def metadata(p, relative, year):
                if Path(relative).stem == d:
                    raise ValueError("UTC archive year mismatch")
                return ("evm", 137, b"x" * 32, 1700000000, 123, 2, relative)
            replies = [str(root), paths[0] + "\0", "\0".join(paths[1:] + ["debug.log"]) + "\0", "main", "abc", ""]
            with patch("archive_reconcile_audit.git", side_effect=replies):
                report = audit(root, "2023", key, metadata, None)
            self.assertEqual(report["counts"], {
                "new_valid_identity": 1, "already_tracked_identity": 1,
                "duplicate_untracked_identity": 2, "invalid_or_review": 1,
                "other_untracked": 1})
            self.assertEqual(report["untracked_paths"], 6)


if __name__ == "__main__":
    unittest.main()
