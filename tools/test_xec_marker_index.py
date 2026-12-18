import unittest
import xec_marker_index as m

def v(n):
    b=bytearray()
    while n>=128: b.append((n&127)|128);n>>=7
    return bytes(b)+bytes([n])
def f(n,x):
    return v(n*8+2)+v(len(x))+x if isinstance(x,bytes) else v(n*8)+v(x)
T=bytes.fromhex("11"*32)
S=bytes.fromhex("76a914"+"22"*20+"88ac")
R=bytes.fromhex("76a914"+"33"*20+"88ac")
def tx(i,pushes,h=101):
    script=b"\x6a"+b"".join(bytes([len(p)])+p for p in pushes)
    block=f(1,h)+f(2,b"H"*32)+f(3,1787000000+h)
    return f(1,i.to_bytes(32,"little"))+f(3,f(3,S))+f(4,f(2,script))+f(4,f(1,700)+f(2,R))+f(8,block)
class Fake:
    def __init__(self,rows): self.rows=rows;self.paths=[]
    def _get(self,path):
        self.paths.append(path);p=int(path.split("page=")[1].split("&")[0])
        return b"".join(f(1,t) for t in self.rows[p*25:(p+1)*25])+f(2,(len(self.rows)+24)//25)+f(3,len(self.rows))
class Test(unittest.TestCase):
    def test_drop_distinction(self):
        p=Fake([tx(1,[b"drop",T,b"Hello"]),tx(2,[b"drop",T])])
        r=m.survey(p,"drop")
        self.assertEqual(r["reportedConfirmedTransactions"],2)
        self.assertEqual(r["matches"],{"message-airdrop":1,"airdrop-without-readable-message":1})
        self.assertEqual(r["publicAirdropCandidates"][0]["targetTokenId"],T.hex())
        self.assertEqual(r["publicAirdropCandidates"][0]["nonFundingP2pkhScripts"],1)
        self.assertNotIn(R.hex(),repr(r));self.assertNotIn("Hello",repr(r))
    def test_correct_native_message_prefix(self):
        r=m.survey(Fake([tx(1,[bytes.fromhex("00746162"),b"hi"])]),"cashtab-message")
        self.assertEqual(r["matches"],{"readable-message":1})
        self.assertNotIn("publicAirdropCandidates",r)
    def test_recent_bounded(self):
        r=m.survey(Fake([tx(i+1,[b"drop",T],i+101) for i in range(200)]),"drop")
        self.assertEqual(r["samplePages"],[2,3,4,5,6,7])
        self.assertEqual(r["transactionsRead"],150)
    def test_known_drop_empty_is_unverified(self):
        self.assertEqual(m.survey(Fake([]),"drop")["status"],"index-unverified")
    def test_invalid_utf8_is_not_message(self):
        r=m.survey(Fake([tx(1,[b"drop",T,b"\xff"])]),"drop")
        self.assertEqual(r["matches"],{"airdrop-without-readable-message":1})
if __name__=="__main__": unittest.main()
