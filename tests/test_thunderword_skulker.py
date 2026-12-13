import sys
from pathlib import Path
import tempfile
import unittest
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"tools"))
import thunderword_skulker as t

def fixture(witness=False):
    vin=bytes.fromhex("01"+"11"*32+"0000000000ffffffff")
    outs=bytes.fromhex("02"+"580200000000000019"+t.MARKER+"0000000000000000046a026869")
    stripped=b"\x02\0\0\0"+vin+outs+b"\0"*4
    raw=b"\x02\0\0\0\0\x01"+vin+outs+b"\x01\x01\x01"+b"\0"*4 if witness else stripped
    return raw,t.dsha(stripped)[::-1].hex()

class Tests(unittest.TestCase):
    def test_wire(self):
        for witness in (False,True):
            raw,txid=fixture(witness)
            tx=t.decode(raw)
            self.assertEqual(tx["txid"],txid)
            self.assertEqual(tx["segwit"],witness)
            self.assertEqual(tx["vout"][0]["scriptPubKey"]["hex"],t.MARKER)
            self.assertEqual(tx["vout"][1]["scriptPubKey"]["asm"],"OP_RETURN 6869")
    def test_ingest_and_resume(self):
        raw,txid=fixture(True)
        row={"txid":txid,"status":{"confirmed":True,"block_height":979463,"block_time":1796819920,"block_hash":"a"*64}}
        class API:
            def page(self,after): return [] if after else [row]
            def get(self,path,raw=False): return wire
        wire=raw
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)/"chisel_2026";root.mkdir()
            api=API()
            self.assertEqual(t.scan(root,api,apply=True,limit=1)["added"],1)
            self.assertEqual(t.scan(root,api,apply=True,limit=1)["added"],0)
            index=t.read(root/"data/index/portal.index.json",{})
            self.assertEqual(index["transactions"][0]["summary"]["opReturnText"],"hi")
            self.assertEqual(len(list((root/"data/transactions").rglob("*.json"))),1)
            self.assertTrue(t.read(root/"data/coverage/bitcoin/thunderword.json",{})["backfillDone"])
    def test_failure_does_not_advance(self):
        wire,txid=fixture()
        class API:
            def page(self,after): return [{"txid":txid,"status":{"confirmed":True,"block_height":1,"block_time":1796819920,"block_hash":"a"*64}}]
            def get(self,path,raw=False): return wire[:-1]
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)/"chisel_2026";root.mkdir()
            r=t.scan(root,API(),apply=True)
            self.assertEqual(r["examined"],0)
            self.assertFalse((root/"data/coverage/bitcoin/thunderword.json").exists())

if __name__=="__main__": unittest.main()
