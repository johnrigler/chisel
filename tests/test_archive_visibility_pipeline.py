import hashlib
import json
from pathlib import Path
import sys
import subprocess
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"tools"))
from archive_visibility_classify import make_row,ensure_db
from archive_visibility_publish_classified import row_for_publish
from archive_visibility_promote import verify_inventory,TXID,HEIGHT
import archive_visibility_sweep as sweep
from archive_visibility_fastforward import divergence_report


class VisibilityPipelineTests(unittest.TestCase):
    def test_exact_source_row_and_no_invented_title(self):
        txid="a"*64;rel=f"bsv/1/1000/{txid}.json"
        meta=("bsv",0,bytes.fromhex(txid),1795341920,1000,42,rel)
        row=make_row(txid,rel,meta,{"kind":"text","text":"line 1\nline 2"})
        self.assertEqual(row["summary"]["opReturnText"],"line 1\nline 2")
        self.assertNotIn("title",row["summary"])
        self.assertEqual(row["summary"]["archiveRepresentation"],"archived-json")
        paths={rel:"b"*40};digest=hashlib.sha256(("b"*40+":").encode()).hexdigest()
        self.assertEqual(row_for_publish(txid,rel,digest,json.dumps(row),paths,lambda _:None),row)
        self.assertIsNone(row_for_publish(txid,rel,digest,json.dumps(row),{rel:"c"*40},lambda _:None))
        self.assertIsNone(make_row(txid,rel,meta,{"kind":"unknown","title":""}))

    def test_merkle_inventory_tamper_rejected(self):
        other="a"*64
        root=hashlib.sha256(hashlib.sha256(bytes.fromhex(TXID)[::-1]+bytes.fromhex(other)[::-1]).digest()).digest()[::-1].hex()
        doc={"blockHash":"b"*64,"blockTime":1795341920,"blockOrdinal":0}
        inventory={"schema":"chisel-block-inventory-v1","coin":"mvc","height":HEIGHT,"blockHash":doc["blockHash"],
                   "blockTime":doc["blockTime"],"ordering":"consensus","txids":[TXID,other],"transactionCount":2,"merkleRoot":root}
        self.assertEqual(verify_inventory(inventory,doc),0)
        inventory["txids"][1]="c"*64
        with self.assertRaisesRegex(ValueError,"merkle"):verify_inventory(inventory,doc)

    def test_divergence_counts_without_mutating_refs_or_exposing_paths(self):
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            def git(*args):
                return subprocess.check_output(["git","-C",td,*args],stderr=subprocess.DEVNULL).decode().strip()
            def write(rel,body):
                p=root/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(body)
            def commit(msg):
                git("add",".");git("-c","user.name=Test","-c","user.email=test@example.invalid","commit","-qm",msg)
                return git("rev-parse","HEAD")
            git("init","-q","-b","main")
            write("archive-layout.json",'{"schema":"chisel-archive-layout-v2","pathBase":"root"}')
            common="bsv/1/1000/"+"a"*64+".json"
            write(common,"original");base=commit("base")
            git("switch","-qc","public");write(common,"updated");write("mvc/1/1001/"+"b"*64+".json","public");public=commit("public")
            git("switch","-q","main");write(common,"local change");write("bsv/1/1001/"+"c"*64+".json","private");write("data/index/example.json","index");write("mvc/1/1002/block.json",'{"schema":"chisel-block-inventory-v1","ordering":"consensus","height":1002,"txids":[]}');local=commit("local")
            before=git("show-ref")
            result=divergence_report(root,local,public)
            self.assertEqual(result["commonAncestor"],base)
            self.assertEqual(result["localOnlyPaths"],1)
            self.assertEqual(result["publicOnlyPaths"],1)
            self.assertEqual(result["samePathDifferentBlob"],1)
            self.assertEqual(result["localChangedPathCounts"],{"bsv both":1,"bsv local-only":1,"derived-index local-only":1,"mvc local-only":1})
            self.assertNotIn("cccccccc",json.dumps(result))
            self.assertEqual(result["canonicalBlockMetadataChanges"][0]["height"],1002)
            self.assertIsNone(result["canonicalBlockMetadataChanges"][0]["publicBlob"])
            self.assertEqual(git("show-ref"),before)
            self.assertEqual(git("status","--porcelain"),"")

    def test_resumable_state_and_grouped_sweep(self):
        with tempfile.TemporaryDirectory() as td:
            state=Path(td)
            with ensure_db(state/"s.sqlite3") as db:
                db.execute("INSERT INTO classification VALUES (?,?,?,?,?,?,?)",("a"*64,"path","digest","parser","eligible","{}",123))
            with ensure_db(state/"s.sqlite3") as db:
                self.assertEqual(db.execute("SELECT count(*) FROM classification").fetchone()[0],1)
            def result(core,name,args,timeout):
                return {"archive_visibility_fastforward.py":(0,{"stage":"local-archive-current"}),
                        "archive_visibility_classify.py":(0,{"stage":"bounded-existing-bsv-classification","examinedThisBatch":80,"cumulativeCounts":{"eligible":80}}),
                        "archive_visibility_publish_classified.py":(0,{"stage":"classified-portal-rows-published","newBsvRecords":80})}[name]
            with patch.object(sweep,"call",side_effect=result) as c,patch.object(sweep.time,"time",return_value=100000):
                sweep.run(state,state)
                self.assertEqual([x.args[1] for x in c.call_args_list],["archive_visibility_fastforward.py","archive_visibility_classify.py"])
                self.assertFalse((state/"archive-visibility-sweep-pending.json").exists())
            with patch.object(sweep,"call",side_effect=result) as c,patch.object(sweep.time,"time",return_value=101801):
                sweep.run(state,state)
                self.assertEqual(c.call_args_list[-1].args[1],"archive_visibility_publish_classified.py")
            with patch.object(sweep,"call") as c:
                sweep.run(state,state)
                c.assert_not_called()


if __name__=="__main__":unittest.main()
