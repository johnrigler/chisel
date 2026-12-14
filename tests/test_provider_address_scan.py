import sys
import unittest
from unittest.mock import patch
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from provider_address_scan import POLYGON, polygon_capture, bitcoin_capture, preflight, check_publish_worktree

class AddressCaptureTests(unittest.TestCase):
    def test_polygon_preserves_native_calldata_and_timestamp(self):
        address = POLYGON["mogwai"]
        raw = {"hash": "0x" + "a"*64, "from": "0x" + "b"*40,
               "to": address, "timeStamp": "1735689600", "blockNumber": "123", "input": "0x12345678"}
        packet = polygon_capture(raw, "mogwai", address)
        self.assertEqual(packet["chainId"], 137)
        self.assertEqual(packet["tx"], raw)
        self.assertEqual(packet["summary"]["blockTime"], 1735689600)
        self.assertEqual(packet["summary"]["inputBytes"], 4)
        with self.assertRaises(ValueError):
            polygon_capture(raw, "gomez", POLYGON["gomez"])

    def test_unconfirmed_bitcoin_not_archived(self):
        class NoNetwork:
            def get(self, *args):
                raise AssertionError("Unconfirmed address row must not be fetched")
        self.assertIsNone(bitcoin_capture({"hash": "a"*64, "block_id": -1}, NoNetwork()))

    def test_unrelated_worktree_changes_are_preserved(self):
        with patch("provider_address_scan.git", side_effect=["main", "", "", "?? transactions.sqlite3"]) as git:
            check_publish_worktree(Path("/tmp/chisel_2023"))
        self.assertEqual(git.call_count, 4)

    def test_existing_data_and_staged_changes_are_blocked(self):
        for responses, message in ((["main", "M README.md"], "staged changes"),
                                   (["main", "", "?? data/transactions/"], "archive data changes")):
            with patch("provider_address_scan.git", side_effect=responses):
                with self.assertRaisesRegex(ValueError, message):
                    check_publish_worktree(Path("/tmp/chisel_2023"))

    def test_behind_archive_fast_forwards_and_requests_catalog_rebuild(self):
        repo = Path("/tmp/chisel_2026")
        replies = [str(repo), "https://github.com/johnrigler/chisel_2026.git", "",
                   "old", "new", "0 2", "data/transactions/bitcoin/example.json", ""]
        with patch("provider_address_scan.check_publish_worktree") as check, \
             patch("provider_address_scan.git", side_effect=replies) as git:
            self.assertTrue(preflight(repo, True))
        git.assert_any_call(repo, "merge", "--ff-only", "origin/main")
        self.assertEqual(check.call_count, 2)

    def test_ahead_or_diverged_archive_never_merges_or_pushes(self):
        repo = Path("/tmp/chisel_2026")
        replies = [str(repo), "https://github.com/johnrigler/chisel_2026.git", "",
                   "old", "new", "1 2"]
        with patch("provider_address_scan.check_publish_worktree"), \
             patch("provider_address_scan.git", side_effect=replies) as git:
            with self.assertRaisesRegex(ValueError, "ahead=1, behind=2"):
                preflight(repo, True)
        self.assertFalse(any(call.args[1] in ("merge", "push") for call in git.call_args_list))
