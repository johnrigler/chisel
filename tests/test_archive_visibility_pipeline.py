import hashlib
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"tools"))
from archive_visibility_classify import make_row,ensure_db
from archive_visibility_publish_classified import row_for_publish
from archive_visibility_promote import verify_inventory,TXID,HEIGHT
import archive_visibility_sweep as sweep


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
