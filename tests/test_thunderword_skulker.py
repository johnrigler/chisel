import json
from pathlib import Path
import sys
import tempfile
import unittest
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"tools"))
from thunderword_skulker import *

def raw(witness=False):
    body=b"\x01"+b"\x22"*32+b"\x00"*4+b"\x00"+b"\xff"*4+b"\x02"
    body+=(600).to_bytes(8,"little")+bytes([len(MARKER)])+MARKER
    body+=b"\x00"*8+b"\x04\x6a\x02hi"
    return b"\x02\x00\x00\x00"+(b"\x00\x01" if witness else b"")+body+(b"\x01\x01\x01" if witness else b"")+b"\x00"*4

class TestThunderword(unittest.TestCase):
    def test_witness_txid(self):
        a,b=decode_btc(raw()),decode_btc(raw(True))
        self.assertEqual(a["txid"],b["txid"])
        self.assertNotEqual(dsha(raw(True))[::-1].hex(),b["txid"])
        self.assertEqual(b["vin"][0]["txinwitness"],["01"])
    def test_archive_and_cursor(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)/"chisel_2026"
            atomic(root/"data/index/portal.index.json",{"version":1,"transactions":[]})
            atomic(root/"data/manifest.json",{"records":0})
            txid=decode_btc(raw())["txid"]
            class Fake:
                def page(self,after):
                    return [] if after else [{"txid":txid,"status":{"confirmed":True,"block_time":1796000000,"block_height":1,"block_hash":"ab"*32}}]
                def raw(self,txid):return raw()
            result=scan(root,Fake())
            self.assertEqual(result["written"],1)
            rows=json.loads((root/"data/index/portal.index.json").read_text())["transactions"]
            self.assertEqual(rows[0]["summary"]["opReturnText"],"hi")
            self.assertTrue((root/"data"/rows[0]["rawPath"]).is_file())
            self.assertEqual(scan(root,Fake())["written"],0)
            self.assertEqual(scan(root,Fake(),"head")["written"],0)
if __name__=="__main__":unittest.main()
