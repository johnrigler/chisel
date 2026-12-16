import unittest
import xec_asset_probe as p

def v(num):
    out = bytearray()
    while num >= 128:
        out.append((num & 127) | 128)
        num >>= 7
    out.append(num)
    return bytes(out)

def b(field, value):
    return v(field * 8 + 2) + v(len(value)) + value

def n(field, value):
    return v(field * 8) + v(value)

class ProbeTests(unittest.TestCase):
    def test_public_probe(self):
        ids = [bytes([i])*32 for i in range(1, 4)]
        def fetch(path):
            if path == "/blockchain-info":
                return b(1, b"x"*32)+n(2, 999999)
            if path.startswith("/plugin/agora/groups?"):
                prefix = b"F" if "prefix=46" in path else b"G"
                return b(1,b(1,prefix+ids[0])) + b(2,prefix+ids[1])
            tid = path.split("/")[-1]
            return b(1,tid.encode()) + b(2,n(2,0)) + b(3,b(1,b"MOCK")+b(2,b"Mock token")+n(8,2))
        r = p.run(fetch)
        self.assertEqual(r["status"], "ok")
        self.assertTrue(r["fungible"]["morePages"])
        self.assertEqual(r["fungible"]["metadata"][0]["protocol"], "ALP")
        self.assertEqual(r["nftGroups"]["sampleCount"], 1)

    def test_malformed_group(self):
        with self.assertRaises(ValueError):
            p.groups(b(1,b(1,b"G"+b"x"*32)),b"F")
        with self.assertRaises(ValueError):
            list(p.fields(b"\x0a\xff"))
    def test_token_id_mismatch(self):
        with self.assertRaises(ValueError):
            p.metadata(b(1,b"invalid"), "00"*32)
    def test_failure_report_redacted(self):
        def fail(path):
            raise OSError("sensitive")
        r = p.run(fail)
        self.assertEqual(r["status"], "failed")
        self.assertNotIn("sensitive", str(r))

if __name__ == "__main__":
    unittest.main()
