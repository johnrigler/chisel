import hashlib
import json
from pathlib import Path
import tempfile
import unittest
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from archive_v2_prepare import build_plan, metadata_height, write_plan

ID = "ab" * 32
OTHER = "12" * 32
A = ("100644", "blob", "a" * 40)
B = ("100644", "blob", "b" * 40)

class PlanTests(unittest.TestCase):
    def test_exact_catalog_recovers_historical_height_and_canonical_partition(self):
        path = "data/transactions/bsv/ab/" + ID + ".json"
        dest = "bsv/575/575045/" + ID + ".json"
        r = build_plan({path:A}, {("bsv",0,ID,path.removeprefix("data/")):575045}, lambda _:None)
        self.assertEqual(r["groups"][dest], [[path,A[0],A[2]]])
        self.assertEqual(r["counts"]["moves"],1)
        self.assertEqual(r["issues"],{})

    def test_root_and_legacy_same_blob_deduplicate_not_overwrite(self):
        dest = "mvc/202/202179/" + ID + ".tx"
        old = "data/transactions/" + dest
        r = build_plan({old:A,dest:A}, {}, lambda _:None)
        self.assertEqual(r["counts"]["duplicatesToRetire"],1)
        self.assertEqual(r["counts"]["alreadyCanonical"],1)
        self.assertEqual(len(r["groups"][dest]),2)
        r = build_plan({old:A,dest:B}, {}, lambda _:None)
        self.assertNotIn(dest,r["groups"])
        self.assertEqual(r["counts"]["destinationConflicts"],1)

    def test_ambiguous_numeric_prefix_needs_catalog_and_wrong_height_blocks(self):
        p = "data/transactions/bsv/12/" + OTHER + ".json"
        r = build_plan({p:A}, {}, lambda _:None)
        self.assertEqual(r["issues"]["unresolvedHeight"],[p])
        p = "data/transactions/bsv/976/976603/" + ID + ".tx"
        key = ("bsv",0,ID,p.removeprefix("data/"))
        r = build_plan({p:A},{key:976604},lambda _:None)
        self.assertEqual(r["issues"]["pathCatalogDisagreements"],[p])
        r = build_plan({p:A},{key:None},lambda _:None)
        self.assertEqual(r["issues"]["ambiguousCatalogHeight"],[p])

    def test_native_sidecar_and_evm_chain_are_kept(self):
        tx = "data/transactions/mvc/" + ID + ".tx"
        meta = tx.removesuffix(".tx") + ".meta.json"
        evm = "data/transactions/evm/137/90000/90000123/" + OTHER + ".json"
        r = build_plan({tx:A,meta:B,evm:A},{},lambda entry:202179 if entry==B else None)
        self.assertIn("mvc/202/202179/"+ID+".tx",r["groups"])
        self.assertIn("mvc/202/202179/"+ID+".meta.json",r["groups"])
        self.assertIn("evm/137/90000/90000123/"+OTHER+".json",r["groups"])

    def test_unclassified_nonregular_and_html_not_treated_as_transactions(self):
        wrong = "data/transactions/unknown/123/" + ID + ".json"
        note = "data/transactions/bsv/info.txt"
        html = "data/transactions/bsv/index.html"
        symlink = "bsv/976/976603/" + ID + ".json"
        r = build_plan({wrong:A,note:A,html:A,symlink:("120000","blob",A[2])},{},lambda _:None)
        self.assertEqual(r["groups"],{})
        self.assertEqual(r["generatedHtml"],[html])
        self.assertEqual(r["issues"]["unknownLedgerPaths"],[wrong])
        self.assertEqual(r["issues"]["unclassified"],[note])
        self.assertEqual(r["issues"]["nonregular"],[symlink])

    def test_plan_digest_binds_exact_file_and_metadata_disagreement_is_not_guessed(self):
        with tempfile.TemporaryDirectory() as tmp:
            d = Path(tmp)
            data = {"groups":{"bsv/1/1001/"+ID+".json":[["old",A[0],A[2]]]}, "issues":{}}
            digest = write_plan(d,2026,data)
            raw = (d/"2026.json").read_bytes()
            self.assertEqual(digest,hashlib.sha256(raw).hexdigest())
            self.assertEqual(json.loads(raw),data)
        self.assertIsNone(metadata_height({"blockHeight":1001,"tx":{"blockHeight":1002}}))
        self.assertEqual(metadata_height({"blockHeight":"0x3e9"}),1001)

if __name__ == "__main__":
    unittest.main()
