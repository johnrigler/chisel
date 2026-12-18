import hashlib
import json
from pathlib import Path
import sys
import tempfile
import unittest
from datetime import datetime,timezone

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"tools"))
import xec_chat_backfill as b
from test_xec_chat_capture import bfield,ifield,varint

def fixture(script,nonce=0):
    prev=bytes([nonce])*32
    sig=b"\x02ab"
    seq=0xffffffff
    amount=550
    raw=(b.u32(2)+b.compact(1)+prev+b.u32(nonce)+b.varbytes(sig)+b.u32(seq)+b.compact(2)
         +b.u64(0)+b.varbytes(script)+b.u64(amount)+b.varbytes(b"\x51")+b.u32(nonce))
    h=hashlib.sha256(hashlib.sha256(raw).digest()).digest()
    stamp=int(datetime(2025,12,1,tzinfo=timezone.utc).timestamp())+nonce
    tx=(bfield(1,h)+ifield(2,2)+bfield(3,bfield(1,bfield(1,prev)+ifield(2,nonce))+bfield(2,sig)+ifield(5,seq))
        +bfield(4,bfield(2,script))+bfield(4,ifield(1,amount)+bfield(2,b"\x51"))
        +ifield(5,nonce)+bfield(8,ifield(1,920001+nonce)+bfield(2,b"x"*32)+ifield(3,stamp))+ifield(11,len(raw)))
    return tx,raw

class TestBackfill(unittest.TestCase):
    def test_native_roundtrip(self):
        tx,raw=fixture(bytes.fromhex("6a046368617404706f7374026869"),7)
        self.assertEqual(b.native_from_proto(tx),raw)
        # A mutated version value fails the exact TXID check.
        bad=tx.replace(ifield(2,2),ifield(2,3),1)
        with self.assertRaises(ValueError):b.native_from_proto(bad)
    def test_compact_and_text(self):
        self.assertEqual(b.compact(253),b"\xfd\xfd\x00")
        self.assertEqual(b.compact(65536),b"\xfe\x00\x00\x01\x00")
        text="hello 👩‍💻\n"
        s=b"\x6a\x04chat\x04post"+b.varbytes(text.encode())
        self.assertEqual(b.public_chat([s])[0]["message"],text)
        self.assertEqual(b.public_chat([b"\x6a\x04chat\x04rply\x02hi"]),[])
        self.assertEqual(b.public_chat([b"\x6a\x04chat\x04post\x01\xff"]),[])
        self.assertEqual(b.public_chat([b"\x6a\x04chat\x02hi"])[0]["action"],"message")
    def test_bounded_capture_and_resume(self):
        a,ar=fixture(b"\x6a\x04chat\x04post\x02hi",0)
        x,xr=fixture(b"\x6a\x04chat\x04post\x02yo",1)
        z,zr=fixture(b"\x6a\x04chat\x04rply\x02hi",2)
        class P:
            def _get(self,path):
                self.path=path
                return bfield(1,a)+bfield(1,x)+bfield(1,z)+ifield(2,1)+ifield(3,3)
        with tempfile.TemporaryDirectory() as folder:
            stage=Path(folder)
            anchor={b.txhash(ar):b.digest(ar)}
            r=b.run(P(),stage,anchor)
            self.assertEqual(r["nativeAnchorsVerified"],1)
            self.assertEqual(r["newReadableTransactions"],1)
            self.assertEqual(r["unclassifiedTransactions"],1)
            self.assertEqual(r["observedMarkerShapes"],{"pushes-3-rply":1,"pushes-3-post":1})
            self.assertEqual(r,b.run(P(),stage,anchor))
            data=(stage/"manifest.json").read_bytes()
            self.assertEqual(b.digest(data),r["manifestSha256"])
            rec=json.loads(data)["records"][0]
            self.assertEqual((stage/"2025"/rec["path"]).read_bytes(),xr)
            self.assertNotIn("message",rec)
            self.assertEqual(r["nextOlderPage"],None)
            with self.assertRaises(ValueError):b.run(P(),stage,{b.txhash(ar):"0"*64})
    def test_page_count(self):
        class P:
            def _get(self,path):return ifield(2,2)+ifield(3,1)
        with self.assertRaises(ValueError):b.get_page(P(),0)
if __name__=="__main__":unittest.main()
