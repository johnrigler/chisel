import tempfile
from pathlib import Path
import unittest

from xec_public_announcement_benchmark import scan_block, aggregate, kinds, SIZE, Gap, private_workload_path


def varint(n):
    r = bytearray()
    while n > 127:
        r.append((n & 127) | 128)
        n >>= 7
    r.append(n)
    return bytes(r)


def tag(k, value):
    if isinstance(value, bytes):
        return varint((k<<3)|2) + varint(len(value)) + value
    return varint(k<<3) + varint(value)


HEIGHT = 990100
STMP = 1770000000
HASH = b"H"*32
PARENT = b"P"*32
TX_A = b"A"*32
TX_B = b"B"*32
FUNDING = b"\x76\xa9\x14"+b"X"*20+b"\x88\xac"
MESSAGE = b"\x6a\x02\x6d\x02\x05hello"


def make_tx(txid, height=HEIGHT):
    meta = tag(1,height)+tag(2,HASH)+tag(3,STMP)
    return tag(1,txid)+tag(3,tag(3,FUNDING))+tag(4,tag(2,MESSAGE))+tag(8,meta)


class Fake:
    def __init__(self, rows=None, reorg=False, total=2, total_outputs=None):
        self.rows = [make_tx(TX_A),make_tx(TX_B)] if rows is None else rows
        self.reorg = reorg
        self.at_height_reads = 0
        self.pages_read = 0
        self.total = total
        self.total_outputs = total if total_outputs is None else total_outputs

    def block_at_height(self,height):
        self.at_height_reads += 1
        ident = b"Z"*32 if self.reorg and self.at_height_reads > 1 else HASH
        return tag(1,tag(1,ident)+tag(2,PARENT)+tag(3,height)+tag(5,STMP)+tag(7,self.total)+tag(9,self.total_outputs))

    def block_transactions(self,ident,page,size):
        assert ident==HASH[::-1].hex() and page==0 and size==SIZE
        self.pages_read += 1
        return b"".join(tag(1,r) for r in self.rows)+tag(2,1)+tag(3,self.total)


class AnnouncementBlockTests(unittest.TestCase):
    def scan(self,p):
        return scan_block(p,HEIGHT,"recent",100,clock=lambda:101,timer=iter([10,12]).__next__)

    def test_exact_coverage_and_funding_dedup(self):
        p=Fake()
        w=self.scan(p)
        a=aggregate([w],"recent")
        self.assertEqual(p.at_height_reads,2)
        self.assertEqual(a["verifiedBlocks"],[HEIGHT])
        self.assertEqual(a["transactions"],2)
        self.assertEqual(a["outputs"],2)
        self.assertEqual(a["classifications"]["cashtab-message"],2)
        self.assertEqual(a["opReturnOutputs"],2)
        self.assertEqual(a["observedDistinctFundingScripts"],1)
        self.assertEqual(a["transactionsPerSecond"],1)
        self.assertEqual(a["timeToFirstMessageSeconds"],1)

    def test_reorg_invalidates_coverage_and_discoveries(self):
        w=self.scan(Fake(reorg=True))
        a=aggregate([w],"recent")
        self.assertEqual(a["gaps"],[{"height":HEIGHT,"reason":"canonical-block-changed"}])
        self.assertEqual(a["messageTransactions"],0)

    def test_pagination_height_and_txid_gaps(self):
        for p,gap in [
            (Fake(rows=[make_tx(TX_A)]),"paged-coverage-mismatch"),
            (Fake(rows=[make_tx(TX_A),make_tx(TX_A)]),"duplicate-transaction"),
            (Fake(rows=[make_tx(TX_A),make_tx(TX_B,HEIGHT+1)]),"transaction-block-mismatch"),
            (Fake(total=301),"block-exceeds-page-bound"),
            (Fake(total_outputs=3),"block-count-mismatch"),
        ]:
            self.assertEqual(self.scan(p)["gap"],gap)

    def test_existing_mount_alias_is_resolved_but_workload_symlink_is_refused(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)/"real"
            root.mkdir(mode=0o700)
            alias = Path(temp)/"alias"
            alias.symlink_to(root, target_is_directory=True)
            actual = private_workload_path(alias/"benchmark")
            self.assertEqual(actual, root/"benchmark")
            redirected = root/"wrong"
            redirected.symlink_to(actual, target_is_directory=True)
            with self.assertRaisesRegex(Gap, "invalid-private-workload-directory"):
                private_workload_path(redirected)

    def test_plain_and_unknown_stay_separate(self):
        v=list(kinds([(b"\x6a\x0bhello world",0,False),(b"\x6a\x01\x00",0,False),
                      (b"\x51",1,False)]))
        self.assertEqual(v,[("plain","hello world"),("unknown",None)])


if __name__ == "__main__":
    unittest.main()
