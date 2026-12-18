import unittest
from unittest.mock import patch
import xec_airdrop_cohort as c

def v(n):
    b=bytearray()
    while n >= 128:
        b.append((n&127)|128)
        n >>= 7
    b.append(n)
    return bytes(b)

def f(n,x):
    return v(n*8+2)+v(len(x))+x if isinstance(x,bytes) else v(n*8)+v(x)

S=bytes.fromhex("76a914"+"11"*20+"88ac")
T=f(1,c.TOKEN)+f(4,123)
def tx(i,h,delta):
    meta=f(1,h)+f(2,bytes(32))+f(3,1787000000+h*100)
    a=f(1,i.to_bytes(32,"little"))+f(8,meta)
    if delta>0:
        a+=f(4,f(2,S)+f(5,T))
    if delta<0:
        a+=f(3,f(3,S)+f(8,T))
    return a
class Fake:
    def __init__(self,txs): self.txs=txs; self.paths=[]
    def _get(self,path):
        self.paths.append(path)
        page=int(path.split("page=")[1].split("&")[0])
        chunk=self.txs[page*50:(page+1)*50]
        return b"".join(f(1,t) for t in chunk)+f(2,(len(self.txs)+49)//50)+f(3,len(self.txs))
class Test(unittest.TestCase):
    def test_acquisition(self):
        p=Fake([tx(1,5,0),tx(2,11,1),tx(3,21,0)])
        result=c.history(p,S,(10,20),3)
        self.assertEqual(result["before"],[False,True])
        self.assertTrue(result["complete"])
        self.assertIsNotNone(result["firstCreditDay"])
        self.assertIn("/confirmed-txs?",p.paths[0])
    def test_cutoff_ambiguity(self):
        result=c.history(Fake([tx(1,10,1),tx(2,21,0)]),S,(10,20),3)
        self.assertEqual(result["before"],[False,True])
        self.assertEqual(result["sameBlockChanges"],[True,False])
    def test_incomplete_history(self):
        result=c.history(Fake([tx(i+1,1+i,0) for i in range(100)]),S,(10,80),1)
        self.assertEqual(result["before"],[False,None])
        self.assertFalse(result["complete"])
    def test_negative_rejected(self):
        with self.assertRaises(ValueError):
            c.history(Fake([tx(1,5,-1)]),S,(10,20),3)
    def test_confirmed_route_validated(self):
        with self.assertRaises(ValueError):
            c.confirmed_page(Fake([]),b"abc",0)
    def test_no_address_in_result(self):
        result=c.history(Fake([tx(1,5,1)]),S,(10,20),3)
        self.assertNotIn(S.hex(),repr(result))
    def test_anchor_structure(self):
        raw=f(1,bytes.fromhex(c.ANCHORS[0])[::-1])+f(8,f(1,10)+f(2,bytes(32))+f(3,1787000000))
        raw+=f(3,f(3,c.SENDER))
        marker=b"\x6a\x04drop\x20"+bytes.fromhex(c.TOKEN.decode())+b"\x01a"
        raw+=f(4,f(2,marker))+f(4,f(1,10)+f(2,S))+f(4,f(1,100)+f(2,c.SENDER))
        class P:
            def tx(self,ident): return raw
        self.assertEqual(c.anchor(P(),c.ANCHORS[0])[2],{S:10})
if __name__=="__main__":
    unittest.main()
