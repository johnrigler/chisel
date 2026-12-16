import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"tools"))
from archive_v2_stage import edit_tree, staged_tree, tree_entries, approved_destination, ANCHOR, ANCHOR_HEX, ANCHOR_JSON, ANCHOR_NATIVE

ID="00009123a7d7331ae72422b2277b64394a5295b33345f0b113269fbd93fb0cbe"
A=("100644","blob","a"*40)
B=("100644","blob","b"*40)

class StageTests(unittest.TestCase):
    def test_stage_backup_only_if_byte_identical_and_reviewed(self):
        p=f"data/transactions/bsv/00/{ID}.json"
        old=f"data/transactions/bsv.old/{ID}.json"
        dest=f"bsv/724/724881/{ID}.json"
        plan={"groups":{dest:[[p,A[0],A[2]]]},"generatedHtml":[],"issues":{"unknownLedgerPaths":[old]}}
        expected,removed,added,_=edit_tree(2022,{p:A,old:A},plan,lambda _:None)
        self.assertEqual(expected,{dest:A})
        self.assertEqual(removed,{old,p})
        with self.assertRaisesRegex(ValueError,"unreviewed blocker"):
            edit_tree(2022,{p:A,old:B},plan,lambda _:None)

    def test_anchor_conversion_is_explicit_and_requires_correct_companion(self):
        dest=ANCHOR_NATIVE.removesuffix(".tx")+".json"
        plan={"groups":{dest:[[ANCHOR_JSON,A[0],A[2]]]},"generatedHtml":[],"issues":{"unclassified":[ANCHOR_HEX]}}
        expected,removed,added,converted=edit_tree(2019,{ANCHOR_JSON:A,ANCHOR_HEX:B},
            plan,lambda entry:(B,{"txid":ANCHOR}))
        self.assertEqual(expected,{dest:A,ANCHOR_NATIVE:B})
        self.assertEqual(removed,{ANCHOR_JSON,ANCHOR_HEX})
        self.assertEqual(converted,[{"txid":ANCHOR}])
        with self.assertRaisesRegex(ValueError,"anchor destination"):
            edit_tree(2019,{ANCHOR_HEX:B},{**plan,"groups":{}},lambda entry:(B,{}))

    def test_isolated_git_tree_changes_neither_checkout_nor_index(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)/"repo";root.mkdir()
            def git(*args):
                return subprocess.check_output(["git","-C",str(root),*args],stderr=subprocess.DEVNULL).decode().strip()
            git("init","-b","main");git("config","user.name","test");git("config","user.email","test@example.org")
            old=f"data/transactions/bsv/00/{ID}.json";dest=f"bsv/724/724881/{ID}.json"
            (root/old).parent.mkdir(parents=True);(root/old).write_bytes(b"transaction bytes")
            html="data/transactions/bsv/index.html";(root/html).write_text("generated")
            (root/"AGENTS.md").write_text("keep")
            git("add",".");git("commit","-m","fixture");rev=git("rev-parse","HEAD")
            entries=tree_entries(root,rev);mode,kind,oid=entries[old]
            (root/"AGENTS.md").write_text("unpublished local work")
            status=git("status","--porcelain")
            plan={"groups":{dest:[[old,mode,oid]]},"generatedHtml":[html],"issues":{}}
            expected,removed,added,_=edit_tree(2022,entries,plan,lambda _:None)
            tree,digest=staged_tree(root,rev,entries,expected,removed,added,Path(tmp))
            self.assertEqual(tree_entries(root,tree),expected)
            self.assertEqual(tree_entries(root,tree)[dest],entries[old])
            self.assertEqual(git("rev-parse","HEAD"),rev)
            self.assertEqual(git("status","--porcelain"),status)
            self.assertTrue((root/old).is_file())
            self.assertFalse((root/dest).exists())
            self.assertEqual((root/"AGENTS.md").read_text(),"unpublished local work")
            self.assertEqual(len(digest),64)

    def test_evm_chain_and_partition(self):
        self.assertTrue(approved_destination("evm/137/100/100000/"+ID+".json"))
        self.assertFalse(approved_destination("evm/100/100000/"+ID+".json"))
        self.assertFalse(approved_destination("bsv/101/100000/"+ID+".json"))

if __name__=="__main__":
    unittest.main()
