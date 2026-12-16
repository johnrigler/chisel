import unittest
import xec_payout_probe as p
from test_xec_asset_probe import b,n

class PayoutTests(unittest.TestCase):
    def test_address_and_change(self):
        script=p.script_for(p.ADDRESS)
        self.assertEqual(len(script),25)
        self.assertEqual(script[:3],b"\x76\xa9\x14")
        tx=b(1,b"x"*32)+b(3,b(3,script)+n(4,10000))+b(4,b(2,script)+n(1,2000))+b(4,b(2,b"\x51")+n(1,7000))+b(8,n(3,1797370000))
        row,err=p.payout(tx,script)
        self.assertIsNone(err)
        self.assertEqual(row["xecSats"],7000)
        self.assertEqual(row["xecOutputs"],1)
    def test_mixed(self):
        script=p.script_for(p.ADDRESS)
        tx=b(3,b(3,b"\x51"))+b(8,n(3,1797370000))
        self.assertEqual(p.payout(tx,script)[1],"other-or-mixed-inputs")
    def test_bad_checksum(self):
        with self.assertRaises(ValueError):
            p.script_for(p.ADDRESS[:-1]+"q")
    def test_token_dust(self):
        script=p.script_for(p.ADDRESS)
        token=b(1,b"ab"*32)+n(4,123)
        tx=b(3,b(3,script))+b(4,b(2,b"\x51")+n(1,546)+b(5,token))+b(8,n(3,1797370000))
        row,_=p.payout(tx,script)
        self.assertEqual(row["xecSats"],0)
        self.assertEqual(row["tokenDustSats"],546)
        self.assertEqual(row["tokens"]["ab"*32],123)

if __name__=="__main__":
    unittest.main()
