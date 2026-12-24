import hashlib
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
import content_guard
import content_guard_audit
import archive_v2_pages

SYNTHETIC = "ab" * 32
FINGERPRINT = hashlib.sha256(hashlib.sha256(("chisel-restriction-v1:" + SYNTHETIC).encode("ascii")).digest()).hexdigest()


class ContentGuardV2Tests(unittest.TestCase):
    def test_double_hash_and_exact_rejection(self):
        with patch.object(content_guard, "_LOOKUP", content_guard._prefix_index({FINGERPRINT})):
            self.assertTrue(content_guard.restricted(SYNTHETIC.upper()))
            self.assertTrue(content_guard.restricted("https://example.invalid/" + SYNTHETIC + ".json"))
            self.assertFalse(content_guard.restricted("cd" * 32))
            with self.assertRaisesRegex(content_guard.ContentUnavailable, "^Content unavailable\\.$"):
                content_guard.require_available(SYNTHETIC)

    def test_prefix_collision_does_not_block(self):
        collision = FINGERPRINT[:8] + ("0" * 56 if FINGERPRINT[8:] != "0" * 56 else "1" * 56)
        with patch.object(content_guard, "_LOOKUP", content_guard._prefix_index({collision})):
            self.assertFalse(content_guard.restricted(SYNTHETIC))

    def test_builder_omits_restricted_native_sidecar_and_json_paths(self):
        root = "bsv/123/123456/"
        normal = "cd" * 32
        entries = [("100644", root + SYNTHETIC + suffix) for suffix in (".tx", ".meta.json", ".json")]
        entries.append(("100644", root + normal + ".json"))
        with patch.object(content_guard, "_LOOKUP", content_guard._prefix_index({FINGERPRINT})):
            inventory, accepted = archive_v2_pages.inventory(entries)
            self.assertEqual(accepted, [root + normal + ".json"])
            self.assertEqual(set(inventory["bsv"][123456]), {normal})

    def test_metadata_only_audit_aggregates_no_locator(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp)
            subprocess.run(["git", "init", "-q", str(path)], check=True)
            (path / (SYNTHETIC + ".json")).write_text("synthetic test fixture")
            (path / "ordinary.txt").write_text("test")
            subprocess.run(["git", "-C", str(path), "add", "."], check=True)
            subprocess.run(["git", "-C", str(path), "-c", "user.email=test@example.invalid",
                            "-c", "user.name=Test", "commit", "-qm", "fixture"], check=True)
            with patch.object(content_guard, "_LOOKUP", content_guard._prefix_index({FINGERPRINT})):
                result = content_guard_audit.audit([path])
            self.assertEqual(result["restrictedPaths"], 1)
            self.assertEqual(result["pathsChecked"], 2)
            self.assertNotIn(SYNTHETIC, str(result))


if __name__ == "__main__":
    unittest.main()
