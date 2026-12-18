import hashlib
import json
import sys
import types
import unittest
from unittest.mock import patch
from pathlib import Path

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"tools"))
# Mock only host/Git helpers. These tests exercise deterministic receipt,
# native projection and merge; they cannot certify the live dispatcher.
from test_xec_chat_capture import native
def require(condition,reason):
    if not condition:raise ValueError(reason)
a=types.ModuleType("archive_v2_activate_2019")
a.require=require;a.parse=json.loads
for key in ("commands","gh","inherited_worker","private_state"):setattr(a,key,None)
b=types.ModuleType("xec_v2_publish_communication")
for key in ("install","allowed_changes","regular"):setattr(b,key,None)
with patch.dict(sys.modules,{a.__name__:a,b.__name__:b}):
    import xec_chat_publish as p
    sys.modules.pop("xec_chat_publish",None)

class TestPublication(unittest.TestCase):
    def fixture(self):
        raw=native(bytes.fromhex("6a046368617404706f7374026869"))
        i=hashlib.sha256(hashlib.sha256(raw).digest()).digest()[::-1].hex()
        h=960000;t=1784851200;sha=p.digest(raw)
        r={"txid":i,"height":h,"year":2026,"blockTime":t,"path":f"xec/960/960000/{i}.tx","wireSha256":sha,"bytes":len(raw),
           "markers":[{"output":0,"format":"classic-text-extra-fields","pushLengths":[4,4,2]}]}
        m={"schema":"chisel-native-transaction-v1","coin":"xec","txid":i,"blockHeight":h,"blockTime":t,
            "source":"chronik","size":len(raw),"blockHash":"a"*64,"selectionReasons":["xec-chat-marker"],"wireSha256":sha,"txidVerified":True}
        return r,raw,m
    def test_projection_and_merge(self):
        r,raw,m=self.fixture();row=p.projection(r,raw,m)
        self.assertEqual(row["summary"]["opReturnText"],"hi")
        self.assertIn("candidate",row["summary"]["title"])
        self.assertEqual(row["summary"]["recordType"]["subtypes"],["post"])
        doc={"records":0,"transactions":[]}
        p.merge(doc,[row]);p.merge(doc,[row])
        self.assertEqual(doc["records"],1)
        self.assertEqual(doc["transactions"][0],row)
        with self.assertRaises(ValueError):p.projection(r,raw+b"x",m)
    def test_receipt(self):
        r,_,_=self.fixture()
        report={"schema":"chisel-xec-chat-capture-v1","workload":"xec-chat-capture-001","status":"ok","records":[r]}
        def raw():return json.dumps(report).encode()+b"\nCHISEL XEC CHAT CAPTURE EXIT CODE=0\n"
        self.assertEqual(p.read_receipt(raw()),[r])
        r["path"]="../outside.tx"
        with self.assertRaises(ValueError):p.read_receipt(raw())
    def test_merge_conflict(self):
        r,raw,m=self.fixture();row=p.projection(r,raw,m);bad={**row,"rawPath":"other"}
        with self.assertRaises(ValueError):p.merge({"transactions":[bad]},[row])
if __name__=="__main__":unittest.main()
