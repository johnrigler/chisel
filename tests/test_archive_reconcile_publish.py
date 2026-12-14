import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from archive_reconcile_publish import candidate, publish


class RecoveryPublishTest(unittest.TestCase):
    def test_capture_validation_rejects_wrong_height_and_reflected_secret(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp).resolve()
            path = "data/transactions/evm/137/37526/37526180/" + "a"*64 + ".json"
            p = root / path
            p.parent.mkdir(parents=True)
            p.write_text(json.dumps({"hash": "0x" + "a"*64}))
            metadata = lambda *args, **kwargs: ("evm", 137, bytes.fromhex("a"*64), 1672543473, 37526180)
            self.assertEqual(candidate(root, path, "2023", metadata, [])[0][4], 37526180)
            with self.assertRaisesRegex(ValueError, "Credential reflection"):
                candidate(root, path, "2023", metadata, [b"hash"])
            with self.assertRaisesRegex(ValueError, "Block directory"):
                candidate(root, path, "2023", lambda *a, **kw: ("evm", 137, b"x"*32, 1672543473, 1), [])

    def test_no_capture_does_not_fetch_or_push(self):
        root = Path("/tmp/chisel_2023")
        with patch("archive_reconcile_publish.git", return_value=str(root)) as git, \
             patch("archive_reconcile_publish.check_origin"), \
             patch("archive_reconcile_publish.paths", return_value=[]):
            self.assertEqual(publish(root, "2023", None, None, []), {"year": "2023", "published": 0, "alreadyRemote": 0})
            self.assertEqual(git.call_count, 1)


if __name__ == "__main__":
    unittest.main()
