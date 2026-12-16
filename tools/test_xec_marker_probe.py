import unittest
import xec_marker_probe as m
from test_xec_asset_probe import b

def tx(script):
    return b(4,b(2,script))

class MarkerTests(unittest.TestCase):
    def test_drop(self):
        self.assertEqual(m.drop_token(tx(b"\x6a\x04drop\x20"+b"x"*32)),("78"*32))
        self.assertIsNone(m.drop_token(tx(b"\x6a\x04drop\x01x")))
    def test_xecx_spec_example(self):
        txdata=tx(bytes.fromhex("6a501f5845435800a42d2300000000000e21fdc39e01000000000000000000000000"))
        self.assertEqual(m.xecx_metadata(txdata),{"minEligibleTokenSats":2305444,"eligibleTokenSats":1781404606734,"ineligibleTokenSats":0,"excludedHolders":0})
    def test_malformed(self):
        with self.assertRaises(ValueError): m.pushes(b"\x6a\x20x")
        self.assertIsNone(m.xecx_metadata(tx(b"\x6a\x50\x05XECX\x01")))
    def test_reject_other_prefix(self):
        self.assertIsNone(m.drop_token(tx(b"\x6a\x04test\x20"+b"x"*32)))
if __name__=="__main__": unittest.main()
