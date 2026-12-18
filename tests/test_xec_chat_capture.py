import hashlib
import sys
from pathlib import Path
import unittest
from datetime import datetime, timezone

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"tools"))
import xec_chat_capture as c

def varint(n):
    return bytes([n]) if n<128 else bytes([(n&127)|128])+varint(n>>7)
def bfield(k,b):return varint(k*8+2)+varint(len(b))+b
def ifield(k,n):return varint(k*8)+varint(n)
def native(script):
    return bytes.fromhex("0100000001")+"\0".encode()*36+b"\0"+b"\xff"*4+b"\x01"+b"\0"*8+bytes([len(script)])+script+b"\0"*4

class TestChatCapture(unittest.TestCase):
    def test_text_and_extra_fields(self):
        s=bytes.fromhex("6a04636861740268690178")
        self.assertEqual(c.marker_rows([s]),[{"output":0,"format":"classic-text-extra-fields","pushLengths":[4,2,1],"message":"hi"}])
    def test_opaque_and_empp(self):
        self.assertEqual(c.marker_rows([bytes.fromhex("6a046368617401ff")])[0]["format"],"classic-unknown")
        self.assertEqual(c.marker_rows([bytes.fromhex("6a50056368617478")])[0]["format"],"empp-unknown")
        self.assertEqual(c.marker_rows([bytes.fromhex("6a0464726f70026869")]),[])
    def test_native_parse(self):
        s=bytes.fromhex("6a0463686174026869")
        raw=native(s);self.assertEqual(c.native_outputs(raw),[s])
        with self.assertRaises(ValueError): c.native_outputs(raw+b"\0")
        with self.assertRaises(ValueError): c.native_outputs(raw[:-1])
    def test_native_validation(self):
        s=bytes.fromhex("6a0463686174026869")
        raw=native(s)
        ident=hashlib.sha256(hashlib.sha256(raw).digest()).digest()
        stamp=int(datetime(2026,7,24,tzinfo=timezone.utc).timestamp())
        tx=bfield(1,ident)+bfield(4,bfield(2,s))+bfield(8,ifield(1,960000)+bfield(2,b"x"*32)+ifield(3,stamp))
        class P:
            def raw_tx(self,txid):return bfield(1,raw)
        y,p,r,m,rows=c.capture(P(),tx)
        self.assertEqual(y,2026);self.assertEqual(r,raw);self.assertEqual(rows[0]["message"],"hi")
        self.assertTrue(p.endswith(ident[::-1].hex()+".tx"))
        class Bad:
            def raw_tx(self,txid):return bfield(1,raw[:-1]+b"1")
        with self.assertRaises(ValueError):c.capture(Bad(),tx)

if __name__=="__main__":unittest.main()
