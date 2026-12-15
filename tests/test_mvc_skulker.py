import hashlib
import importlib.util
import pathlib
import unittest
import sys
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parents[1]/"tools"))
spec=importlib.util.spec_from_file_location("mvc",pathlib.Path(__file__).resolve().parents[1]/"tools/mvc_skulker.py")
mvc=importlib.util.module_from_spec(spec)
spec.loader.exec_module(mvc)
RAW=bytes.fromhex("01000000015476ebb5964c698b04bd377752186e05d50a74b4265d3e1d1df08e36e66d52a2000000006b483045022100fb7af1a1672d33ffe50947c2e9057da9d6297ae7588256ec341928e8d3978a9702204b659407a4b3186651817579aa48886bfd6d444ae25015c93b1d511fcc1bb8ca41210322dbba3731da22d07639448cff9ab6296733361ce5f905b6d68fa97ddccaf869ffffffff01005bd48d2e0000001976a91420b2ad801e27f6af43a7b06ce2583772734f675988ac00000000")
class Tests(unittest.TestCase):
    def test_observed_v1(self):
        tx=mvc.decode(RAW)
        self.assertEqual(tx["size"],192)
        self.assertEqual(tx["txid"],"7b4ce99a312f5c6070395ca9756e8fcab1cf04d9b167627f87d4616fce3068c6")
        self.assertEqual(mvc.reasons(tx,1000),[])
    def test_synthetic_v10(self):
        raw=b"\x0a\0\0\0"+RAW[4:]
        h=lambda b: hashlib.sha256(b).digest()
        root=raw[:4]+raw[-4:]+b"\x01\0\0\0"*2
        root+=h(raw[5:41]+raw[149:153])+h(h(raw[42:149]))+h(raw[154:162]+h(raw[163:188]))
        self.assertEqual(mvc.decode(raw)["txid"],h(h(root))[::-1].hex())
    def test_explicit_chain_controls_txid_algorithm(self):
        raw=b"\x0a\0\0\0"+RAW[4:]
        digest=hashlib.sha256(hashlib.sha256(raw).digest()).digest()[::-1].hex()
        bsv=mvc.decode(raw, "bsv")
        meta=mvc.decode(raw, "mvc")
        self.assertEqual((bsv["coin"], bsv["txidAlgorithm"], bsv["txid"]),
                         ("bsv", "sha256d", digest))
        self.assertEqual((meta["coin"], meta["txidAlgorithm"]),
                         ("mvc", "mvc-metatxid"))
        self.assertNotEqual(bsv["txid"], meta["txid"])
        self.assertEqual(mvc.decode(RAW, "bsv")["txid"], mvc.decode(RAW)["txid"])
        with self.assertRaisesRegex(ValueError, "Unsupported wire ledger"):
            mvc.decode(raw, "bitcoin")
    def test_large_coinbase_selection(self):
        tx={"vin":[{"coinbase":"abcd"}],"size":100}
        self.assertEqual(mvc.reasons(tx,1000),[])
        tx["size"]=1024*1024
        self.assertEqual(mvc.reasons(tx,1000),["large-coinbase"])
    def test_singleton_merkle_recovery(self):
        txid=mvc.decode(RAW)["txid"]
        calls=[]
        class API:
            def get(self,path):
                calls.append(path)
                if path!="/block/202051":
                    raise AssertionError("Singleton must not call enumeration endpoint")
                return {"height":202051,"txCount":1,"blockHash":"b"*64,"merkleRoot":txid}
        block,ids=mvc.block_ids(API(),202051)
        self.assertEqual(ids,[txid])
        self.assertEqual(mvc.merkle(ids),block["merkleRoot"])
        self.assertEqual(calls,["/block/202051"])
    def test_singleton_rejects_bad_metadata(self):
        class API:
            def get(self,path):
                return {"height":2,"txCount":1,"blockHash":"b"*64,"merkleRoot":"c"*64}
        with self.assertRaises(ValueError):
            mvc.block_ids(API(),1)
    def test_incomplete_enumeration(self):
        class API:
            def get(self,path):
                if path.endswith("/tx"):
                    return {"code":0,"data":{"num_tx":100,"tx":["a"*64]}}
                return {"height":1,"txCount":100,"blockHash":"b"*64,"merkleRoot":"c"*64}
        with self.assertRaisesRegex(ValueError, r'"returned": 1'):
            mvc.block_ids(API(),1)
    def test_paginated_enumeration(self):
        from urllib.parse import urlsplit, parse_qs
        ids=[hashlib.sha256(str(i).encode()).hexdigest() for i in range(236)]
        calls=[]
        class API:
            def get(self,path):
                url=urlsplit(path)
                if not url.path.endswith("/tx"):
                    return {"height":1,"txCount":len(ids),"blockHash":"b"*64,"merkleRoot":mvc.merkle(ids)}
                query=parse_qs(url.query)
                cursor=int(query.get("cursor",[0])[0])
                size=int(query.get("size",[10])[0])
                calls.append((cursor,size))
                # Simulate an independent server-side page limit.
                return {"code":0,"data":{"num_tx":len(ids),"tx":ids[cursor:cursor+min(size,50)]}}
        self.assertEqual(mvc.block_ids(API(),1)[1],ids)
        self.assertEqual(calls,[(0,10),(0,100),(50,100),(100,100),(150,86),(200,36)])
    def test_truncation(self):
        with self.assertRaises(ValueError): mvc.decode(RAW[:-1])
    def test_push(self):
        self.assertEqual(list(mvc.pushes(b"\x03abc\x4c\x02de")),[b"abc",b"de"])
if __name__=="__main__": unittest.main()
