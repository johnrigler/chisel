import unittest
from archive_v2_references import remapping, rewrite


class CatalogReferencesTest(unittest.TestCase):
    def test_curated_alias_and_pending_path_are_explicit(self):
        suffix=f"/966/966139/{'a'*64}.json"
        source="transactions/ecash"+suffix
        target="xec"+suffix
        plan={"schema":"chisel-archive-v2-relocation-plan-v1",
              "groups":{target:[["data/"+source,"100644","b"*40]]}}
        result, counts=rewrite({"transactions":[{"rawPath":source,"opReturnText":"message "+source},
                                  {"archivePath":"data-root:"+source},{"rawPath":"transactions/unknown/"+suffix}]},remapping(plan))
        self.assertEqual(counts,{"rewritten":2,"validated":2,"unresolved":1})
        self.assertEqual(result["transactions"][0]["rawPath"],target)
        self.assertEqual(result["transactions"][0]["opReturnText"],"message "+source)
        self.assertEqual(result["transactions"][1]["archivePath"],target)
