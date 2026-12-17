import importlib.util
from pathlib import Path
import unittest

p=Path(__file__).with_name("archive_v2_pages_qualify.py")
spec=importlib.util.spec_from_file_location("qualify",p)
q=importlib.util.module_from_spec(spec)
spec.loader.exec_module(q)
pin="a"*40

def workflow(job, steps, **kw):
    return {"jobs":{job:{"steps":steps}},**kw}

class Qualification(unittest.TestCase):
    def setUp(self):
        self.older=workflow("build",[{"uses":"actions/checkout@v4"},{"name":"Build","run":"legacy"}])
        self.reviewed=workflow("package",[{"uses":"actions/checkout@"+pin},{"name":"Render","run":"v2"}])
    def test_only_reviewed_exact_pin_can_be_superseded(self):
        local=workflow("build",[{"uses":"actions/checkout@"+pin},{"name":"Build","run":"legacy"}])
        self.assertEqual(q.resolve(self.older,self.reviewed,local),(self.reviewed,"reviewed-template-covers-action-pins",1,[]))
    def test_exact_pin_alone_is_not_blanket_waiver(self):
        local=workflow("build",[{"uses":"actions/checkout@"+pin},{"name":"Build","run":"unique"}])
        self.assertEqual(q.resolve(self.older,self.reviewed,local)[1],"unique-or-ambiguous")
    def test_unknown_release_version_is_blocked(self):
        local=workflow("build",[{"uses":"actions/checkout@v9"},{"name":"Build","run":"legacy"}])
        self.assertEqual(q.resolve(self.older,self.reviewed,local)[1],"unique-or-ambiguous")
    def test_permission_delta_not_qualified(self):
        local={**self.older,"permissions":{"contents":"write"}}
        self.assertTrue(q.resolve(self.older,self.reviewed,local)[-1])
    def test_clean_private_merge_retained_for_review_only(self):
        local={**self.older,"name":"private name"}
        result,status,_,unknown=q.resolve(self.older,self.reviewed,local)
        self.assertEqual(result["name"],"private name")
        self.assertEqual(status,"private-carried-forward-review")
        self.assertTrue(unknown)
    def test_unchanged_local_exact_template_wins(self):
        self.assertEqual(q.resolve(self.older,self.reviewed,self.older),
                         (self.reviewed,"reviewed-template-equivalent",0,[]))
    def test_nested_unexpected_actions_cannot_match_pins(self):
        a=workflow("build",[{"uses":"evil/checkout@v4"}])
        l=workflow("build",[{"uses":"actions/checkout@"+pin}])
        self.assertTrue(q.resolve(a,self.reviewed,l)[-1])

if __name__=="__main__":
    unittest.main()
