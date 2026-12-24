#!/usr/bin/env python3
"""Offline regression tests for the bounded DigiByte historical import."""
from collections import Counter
import copy
import json
from pathlib import Path
import unittest
import subprocess
import tempfile
from unittest.mock import patch
import archive_dgb_history_import as importer
from archive_dgb_history_import import (ADDRESS,BASE,MARKER,inspect_record,
    check_snapshot,merge_custody,canonical_row,source_fingerprint,EXPECTED)
from archive_legacy_import import stripped_ltc,hash_id

def synthetic():
    j={"txid":"","version":2,"locktime":0,"vin":[{"txid":"12"*32,
       "vout":0,"scriptsig":"51","sequence":4294967295,"is_coinbase":False,
       "prevout":{"value":20000}}],"vout":[{"value":6000,"scriptpubkey":MARKER,
       "scriptpubkey_address":ADDRESS},{"value":13800,"scriptpubkey":"51"}],
       "status":{"confirmed":True,"block_height":13019283,
       "block_time":1622171793,"block_hash":"34"*32},"fee":200}
    raw=stripped_ltc(j);j.update(txid=hash_id(raw),size=len(raw),weight=len(raw)*4)
    return j

class TestDGBHistory(unittest.TestCase):
    def test_marker_and_year(self):
        j=synthetic();year,path,row,value=inspect_record(j)
        self.assertEqual(year,2021);self.assertEqual(value,6000)
        self.assertEqual(row["summary"]["feeAtomic"],200)
        self.assertEqual(path,"digibyte/13019/13019283/"+j["txid"]+".json")
        self.assertEqual(bytes.fromhex(MARKER).hex(),"76a9144aca3a444eaea2bf25a7e573f74537c79b26c81888ac")
        self.assertEqual(canonical_row(row,year),("digibyte",j["txid"]))
    def test_tampering(self):
        for change in ("txid","script","address","fee","unconfirmed","witness","size"):
            j=synthetic()
            if change=="txid":j["txid"]="ff"*32
            if change=="script":j["vout"][0]["scriptpubkey"]="51";j["txid"]=hash_id(stripped_ltc(j))
            if change=="address":j["vout"][0]["scriptpubkey_address"]="fake"
            if change=="fee":j["fee"]+=1
            if change=="unconfirmed":j["status"]["confirmed"]=False
            if change=="witness":j["vin"][0]["witness"]=["00"]
            if change=="size":j["size"]+=1
            with self.assertRaises(ValueError,msg=change):inspect_record(j)
    def test_valid_witness(self):
        j=synthetic();j["vin"][0]["witness"]=["01","0203"]
        j["size"]+=8;j["weight"]+=8
        self.assertEqual(inspect_record(j)[2]["summary"]["txid"],j["txid"])
    def test_snapshot_and_duplicate(self):
        j=synthetic();snap={"schema":"chisel-dgb-address-history-v1","address":ADDRESS,
          "source":BASE,"addressStats":{"address":ADDRESS,"chain_stats":{"tx_count":1,
          "funded_txo_count":1,"funded_txo_sum":6000,"spent_txo_count":0},
          "mempool_stats":{"tx_count":0}},"pages":[[j],[]]}
        raw,rows=check_snapshot(snap,expected=1)
        self.assertEqual(len(raw),1);self.assertEqual(len(rows),1)
        same=copy.deepcopy(snap);same['capturedAt']=123
        self.assertEqual(source_fingerprint(snap),source_fingerprint(same))
        same['pages'][0][0]['fee']+=1
        self.assertNotEqual(source_fingerprint(snap),source_fingerprint(same))
        bad=copy.deepcopy(snap);bad["pages"][0].append(j)
        with self.assertRaises(ValueError):check_snapshot(bad,expected=1)
        bad=copy.deepcopy(snap);bad["addressStats"]["chain_stats"]["funded_txo_sum"]=2
        with self.assertRaises(ValueError):check_snapshot(bad,expected=1)
    def test_custody_idempotence_and_conflict(self):
        y,p,row,_=inspect_record(synthetic());prefix=row["txid"][:2]
        m={"schema":"chisel-custody-v1","year":y,"pathBase":"root","records":2,"files":2}
        s={prefix:{"schema":"chisel-custody-shard-v1","year":y,"prefix":prefix,
                   "pathBase":"root","records":[]}}
        self.assertEqual(merge_custody(m,s,[row],y),1)
        self.assertEqual(merge_custody(m,s,[row],y),0)
        self.assertEqual((m["records"],m["files"]),(3,3))
        s[prefix]["records"][0]["paths"]=["wrong.json"]
        with self.assertRaises(ValueError):merge_custody(m,s,[row],y)

    def test_real_git_alternate_index_and_idempotence(self):
        with tempfile.TemporaryDirectory() as temp:
            base=Path(temp);repo=base/"working";remote=base/"remote.git";state=base/"state";state.mkdir();(state/"sync.enabled").touch()
            def g(path,*args,**kw):
                return subprocess.run(["git","-C",str(path),*args],check=True,capture_output=True,**kw).stdout.decode().strip()
            subprocess.run(["git","init","--bare","--initial-branch=main",str(remote)],capture_output=True,check=True)
            subprocess.run(["git","init","--initial-branch=main",str(repo)],capture_output=True,check=True)
            g(repo,"config","user.name","Test");g(repo,"config","user.email","test@example.invalid")
            g(repo,"remote","add","origin",str(remote))
            obj=synthetic();year,path,row,_=inspect_record(obj);prefix=obj["txid"][:2]
            prior_id="aa"*32;prior_path="litecoin/1/1001/"+prior_id+".json"
            prior={"coin":"litecoin","ticker":"LTC","txid":prior_id,"archivePathBase":"root",
                "archiveYear":year,"rawPath":prior_path,"summary":{"coin":"litecoin","blockTime":1622171793,"blockHeight":1001}}
            def save(p,value):
                f=repo/p;f.parent.mkdir(parents=True,exist_ok=True);f.write_text(json.dumps(value)+"\n")
            save("archive-layout.json",{"schema":"chisel-archive-layout-v2","pathBase":"root"})
            save(prior_path,{"txid":prior_id});save(importer.CATALOG,{"transactions":[prior],"records":0})
            save(importer.MANIFEST,{"records":0})
            save(importer.CUSTODY+"manifest.json",{"schema":"chisel-custody-v1","year":year,"pathBase":"root","records":1,"files":1})
            save(importer.CUSTODY+prefix+".json",{"schema":"chisel-custody-shard-v1","year":year,
                "pathBase":"root","prefix":prefix,"records":[]})
            g(repo,"add",".");g(repo,"commit","-m","fixture");g(repo,"push","origin","main")
            before=g(repo,"rev-parse","HEAD")
            actual=importer.git
            canonical=f"https://github.com/johnrigler/chisel_{year}.git"
            def local_git(root,*args,**kwargs):
                if args[:2]==("remote","get-url"):
                    return subprocess.CompletedProcess(args,0,canonical.encode()+b"\n",b"")
                return actual(root,*[str(remote) if a==canonical else a for a in args],**kwargs)
            raw={path:importer.encode(obj)}
            with patch.object(importer,"git",side_effect=local_git):
                one=importer.publish_year(repo,year,[row],raw,state)
                two=importer.publish_year(repo,year,[row],raw,state)
            self.assertEqual(one["newNativeJson"],1);self.assertEqual(one["portalRecords"],2)
            self.assertEqual(one["previousManifestRecords"],0)
            self.assertEqual(two["newNativeJson"],0);self.assertEqual(one["revision"],two["revision"])
            self.assertEqual(g(repo,"rev-parse","HEAD"),before)
            self.assertEqual(g(repo,"show",one["revision"]+":"+prior_path),json.dumps({"txid":prior_id}))
            self.assertEqual(json.loads(g(repo,"show",one["revision"]+":"+path)),obj)
            self.assertEqual(json.loads(g(repo,"show",one["revision"]+":data/weekly.manifest.json"))["records"],2)

if __name__=="__main__":unittest.main()
