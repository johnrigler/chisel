import unittest
from archive_v2_compare_private_conflicts import manifest_compare,workflow_compare

class SafeCompare(unittest.TestCase):
    def test_fields_not_values_and_no_silent_conflict(self):
        r=manifest_compare(b'{"core":{"ref":"base"}}',b'{"core":{"ref":"public"}}',b'{"core":{"ref":"secret fixture"}}')
        self.assertFalse(r["simpleLosslessMergePossible"])
        self.assertEqual(r["differentEditsToSameField"],["core.ref"])
        self.assertNotIn("secret",str(r))
        t=manifest_compare(b'{"core":{"ref":"base"}}',b'{"core":{"ref":"public"}}',b'{"core":{"ref":"base"},"other":"fixture"}')
        self.assertTrue(t["simpleLosslessMergePossible"])
    def test_workflow_normalized_no_values(self):
        r=workflow_compare(b"- cron: baseline",b"- cron: public",b"- cron: private-fixture")
        self.assertEqual(r["localLineKinds"],{"schedule":2})
        self.assertNotIn("private",str(r))
        self.assertFalse(r["matchingIgnoringLineEndingsAndTrailingSpace"])
