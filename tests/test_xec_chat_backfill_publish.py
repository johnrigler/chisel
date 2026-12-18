import json
from pathlib import Path
import sys
import unittest
from unittest.mock import patch

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"tools"))
from test_xec_chat_backfill import fixture
from test_xec_chat_publish import a,b,p
import xec_chat_backfill as c
with patch.dict(sys.modules,{a.__name__:a,b.__name__:b,"xec_chat_publish":p}):
    import xec_chat_backfill_publish as pub
    sys.modules.pop("xec_chat_backfill_publish",None)

class TestBackfillPublisher(unittest.TestCase):
    def fixture(self):
        tx,raw=fixture(b"\x6a\x04chat\x04post\x02hi",4)
        ident=c.txhash(raw);h,t=c.block(tx);sha=c.digest(raw)
        record={"year":2025,"path":f"xec/{h//1000}/{h}/{ident}.tx","height":h,"blockTime":t,
             "txid":ident,"wireSha256":sha,"bytes":len(raw),"markers":[{"output":0,"format":"classic-text-extra-fields","pushLengths":[4,4,2]}]}
        meta={"schema":"chisel-native-transaction-v1","coin":"xec","txid":ident,"blockHeight":h,
              "blockTime":t,"blockHash":"a"*64,"source":"chronik","size":len(raw),"wireSha256":sha,
              "selectionReasons":["xec-chat-marker"],"txidVerified":True}
        return record,raw,meta
    def test_native_projection(self):
        r,raw,meta=self.fixture()
        row=pub.backfill_projection(r,raw,meta)
        self.assertEqual(row["summary"]["opReturnText"],"hi")
        self.assertEqual(row["summary"]["title"],"eCashChat post")
        self.assertEqual(row["summary"]["recordType"]["payloadStatus"],"native-format-verified")
        with self.assertRaises(ValueError):pub.backfill_projection(r,raw+b"0",meta)
    def test_receipt_bound_manifest(self):
        r,_,_=self.fixture()
        coverage={"schema":c.SCHEMA,"workload":c.WORKLOAD,"status":"ok","nativeAnchorsVerified":12,
                  "scannedTransactions":13,"pageSize":100,"newReadableTransactions":1,"readableByYear":{"2025":1}}
        manifest={"schema":"chisel-xec-chat-backfill-manifest-v1","workload":c.WORKLOAD,"records":[r],"coverage":coverage}
        def sealed():
            raw=json.dumps(manifest).encode()
            report={**coverage,"manifestSha256":c.digest(raw),"provider":{}}
            receipt=json.dumps(report).encode()+b"\nCHISEL XEC CHAT BACKFILL EXIT CODE=0\n"
            return receipt,raw
        receipt,raw=sealed()
        self.assertEqual(pub.manifest_records(receipt,raw),[r])
        with self.assertRaises(ValueError):pub.manifest_records(receipt,raw+b" ")
        r["path"]="../unsafe.tx"
        with self.assertRaises(ValueError):pub.manifest_records(*sealed())
if __name__=="__main__":unittest.main()
