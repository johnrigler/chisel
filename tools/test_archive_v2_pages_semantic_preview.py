from pathlib import Path
import tempfile
import unittest
from archive_v2_pages_semantic_preview import merge,load_yaml

class WorkflowReview(unittest.TestCase):
    def test_nonoverlapping_fields_and_steps(self):
        a={"jobs":{"build":{"steps":[{"id":"build","run":"A"},{"id":"deploy","run":"B"}]}}}
        b={"jobs":{"build":{"steps":[{"id":"build","run":"A"},{"id":"gate","run":"gate"},{"id":"deploy","run":"V2"}]}}}
        c={"jobs":{"build":{"steps":[{"id":"build","run":"local build"},{"id":"deploy","run":"B"}]}}}
        m,x=merge(a,b,c)
        self.assertFalse(x)
        s=m["jobs"]["build"]["steps"]
        self.assertEqual([z["id"] for z in s],["build","gate","deploy"])
        self.assertEqual([z["run"] for z in s],["local build","gate","V2"])
    def test_overlapping_steps_require_review(self):
        a={"jobs":{"j":{"steps":[{"id":"a","run":"old"}]}}}
        b={"jobs":{"j":{"steps":[{"id":"a","run":"public"}]}}}
        c={"jobs":{"j":{"steps":[{"id":"a","run":"local"}]}}}
        _,x=merge(a,b,c)
        self.assertEqual(x,[("jobs","j","steps","id:a","run")])
    def test_yaml_event_key_and_no_aliases(self):
        try:import yaml
        except ImportError:self.skipTest("offline YAML parser unavailable")
        with tempfile.TemporaryDirectory() as d:
            path=Path(d)/"pages.yml";path.write_text("on: push\njobs: {}\n")
            self.assertIn("on",load_yaml(path,yaml))
            path.write_text("on: &a push\nfoo: *a\njobs: {}\n")
            with self.assertRaisesRegex(ValueError,"aliases"):
                load_yaml(path,yaml)
