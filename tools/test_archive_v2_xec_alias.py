import unittest

from archive_v2_prepare import build_plan
from archive_v2_stage import approved_destination


class XecAlias(unittest.TestCase):
    def test_ecash_moves_to_only_xec(self):
        tail = "1/1000/" + "a" * 64 + ".json"
        old = "data/transactions/ecash/" + tail
        entry = ("100644", "blob", "b" * 40)
        plan = build_plan({old: entry}, {}, lambda _entry: None)
        self.assertFalse(plan["issues"])
        self.assertEqual(set(plan["groups"]), {"xec/" + tail})
        self.assertTrue(approved_destination("xec/" + tail))
        self.assertFalse(approved_destination("xec/0/1000/" + "a" * 64 + ".json"))

    def test_alias_collision_blocks_when_content_differs(self):
        tail = "1/1000/" + "a" * 64 + ".json"
        entries = {"data/transactions/ecash/" + tail: ("100644", "blob", "b" * 40),
                   "xec/" + tail: ("100644", "blob", "c" * 40)}
        plan = build_plan(entries, {}, lambda _entry: None)
        self.assertFalse(plan["groups"])
        self.assertEqual(plan["counts"]["destinationConflicts"], 1)
