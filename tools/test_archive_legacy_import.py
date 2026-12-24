import copy,json,unittest
from archive_legacy_import import inspect_record,stripped_ltc,hash_id,merge_catalog,merge_custody

class LegacyImport(unittest.TestCase):
    def record(self):
        j={"version":2,"locktime":0,"size":61,"weight":244,"fee":200,"status":{"confirmed":True,"block_height":3185458,"block_time":1790542333,"block_hash":"ab"*32},"vin":[{"txid":"11"*32,"vout":1,"scriptsig":"","sequence":4294967295,"prevout":{"value":1200}}],"vout":[{"value":1000,"scriptpubkey":"51"}]}
        j["txid"]=hash_id(stripped_ltc(j))
        return j
    def parse(self,j):
        return inspect_record("litecoin","name-"+j["txid"][:12]+".json",json.dumps(j).encode())
    def test_exact_identity_and_fee(self):
        j=self.record();p,r=self.parse(j)
        self.assertEqual(p,f'litecoin/3185/3185458/{j["txid"]}.json')
        self.assertEqual(r["summary"]["feeAtomic"],200)
    def test_tampering(self):
        for key in ("fee","block_time","script"):
            j=self.record()
            if key=="fee":j["fee"]=1
            elif key=="block_time":j["status"]["block_time"]=1
            else:j["vout"][0]["scriptpubkey"]="52"
            with self.assertRaises(ValueError): self.parse(j)
    def test_dedup_and_conflict(self):
        _,r=self.parse(self.record());d={"transactions":[]};m={"records":0}
        self.assertEqual(merge_catalog(d,m,[r]),[r]);self.assertEqual(merge_catalog(d,m,[r]),[])
        bad=copy.deepcopy(r);bad["rawPath"]="bad"
        with self.assertRaises(ValueError):merge_catalog(d,m,[bad])
        cm={"schema":"chisel-custody-v1","year":2026,"pathBase":"root","records":0,"files":0};pre=r["txid"][:2]
        shards={pre:{"prefix":pre,"year":2026,"pathBase":"root","records":[]}}
        self.assertEqual(merge_custody(cm,shards,[r]),1);self.assertEqual(merge_custody(cm,shards,[r]),0)
        with self.assertRaises(ValueError):merge_custody(cm,shards,[bad])
if __name__=="__main__":unittest.main()
