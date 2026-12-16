import unittest
import xec_voice_probe as v
from unittest.mock import patch

def varint(x):
    b=bytearray()
    while x>127:b.append((x&127)|128);x>>=7
    b.append(x);return bytes(b)
def f(k,x):
    return varint(k<<3 | (2 if isinstance(x,bytes) else 0))+(varint(len(x))+x if isinstance(x,bytes) else varint(x))
def push(b):
    return bytes([len(b)])+b if len(b)<76 else b"\x4c"+bytes([len(b)])+b
def op(*args):return b"\x6a"+b"".join(push(b) for b in args)
def tx(ident, when, inputs, outputs):
    return f(1,bytes.fromhex(ident)[::-1])+b"".join(f(3,f(3,s)) for s in inputs)+b"".join(f(4,f(2,s)+f(1,n)) for s,n in outputs)+(f(8,f(3,when)) if when else b"")
R=b"\x76\xa9\x14"+b"\x11"*20+b"\x88\xac"
Q=b"\x76\xa9\x14"+b"\x22"*20+b"\x88\xac"
A="a"*64;B="b"*64;C="c"*64;D="d"*64
ANCHOR=tx(v.ORIGINAL,100,[v.SCRIPT],[(op(b"drop",b"x"*32,b"Please star my GitHub project"),0),(R,100),(v.SCRIPT,200)])
REPLY=tx(A,110,[R],[(op(bytes.fromhex("6d02"),b"example-github-id"),0),(v.SCRIPT,546)])
OTHER=tx(B,112,[Q],[(op(bytes.fromhex("6d02"),b"GitHub: someone"),0),(v.SCRIPT,546)])
PAYOUT=tx(C,120,[v.SCRIPT],[(R,10_000_000)])
PRE=tx(D,90,[R],[(op(bytes.fromhex("6d02"),b"oldhandle"),0),(v.SCRIPT,546)])
def fetch(path):
    if path=="/tx/"+v.ORIGINAL:return ANCHOR
    return b"".join(f(1,t) for t in (PAYOUT,OTHER,REPLY,ANCHOR,PRE))+f(2,1)+f(3,5)
class TestVoice(unittest.TestCase):
    def test_correlation_and_privacy(self):
        r=v.scan(fetch)
        self.assertTrue(r["completeReportedHistory"])
        self.assertEqual(r["candidateReplyCount"],2)
        self.assertEqual(r["recipientMatchedCandidateCount"],1)
        self.assertEqual(r["candidateRepliesWithLater100kOutput"],1)
        self.assertEqual(r["incomingMessageCounts"]["cashtab-message"],3)
        self.assertEqual(r["outgoingMessages"][0]["kind"],"drop")
        self.assertNotIn("example-github-id",str(r))
        self.assertNotIn(R.hex(),str(r))
    def test_reject_anchor(self):
        r=v.scan(lambda _:tx(v.ORIGINAL,100,[R],[(v.SCRIPT,100)]))
        self.assertEqual(r["status"],"failed")
        self.assertEqual(r["transactionsRead"],0)
    def test_limited_coverage(self):
        with patch.object(v,"MAX_PAGES",1):
            r=v.scan(lambda p:ANCHOR if p.startswith("/tx/") else f(1,REPLY)+f(2,3)+f(3,55))
        self.assertFalse(r["completeReportedHistory"])
        self.assertEqual(r["stopReason"],"page-budget")
    def test_binary_not_text(self):
        self.assertEqual(list(v.messages([(op(b"SLP\0",b"x"*32,b"github"),0,False)])),[])
if __name__=="__main__":unittest.main()
