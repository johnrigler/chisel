import json
from pathlib import Path
import unittest
from unittest.mock import patch
from tempfile import TemporaryDirectory

import xec_incremental_ingestion as job
import xec_incremental_publish as publisher
from xec_chat_publish import merge, verified_json_alias


class IncrementalDropTests(unittest.TestCase):
    def setUp(self):
        self.script=bytes.fromhex("6a0464726f7020"+"11"*32+"026869")
        self.a="a"*64
        self.b="b"*64

    def test_native_message_only(self):
        self.assertEqual(job.drop_messages([self.script]),[(0,"11"*32,"hi")])
        self.assertEqual(job.drop_messages([self.script[:-3]+b"\x01\x00",b"\x51"]),[])

    def test_survey_pin(self):
        raw=Path("debug/xec-marker-index-001-v1.ts").read_bytes()
        self.assertEqual(len(job.survey_anchors(raw)),2)
        with self.assertRaises(ValueError):
            job.survey_anchors(raw+b" ")

    def test_missing_overlap_stops_before_writes(self):
        with TemporaryDirectory() as d, patch.object(job,"get_page",return_value=([self.a],1,1)), \
            patch.object(job,"txid",side_effect=lambda x:x), patch.object(job,"block",return_value=(100,1767225600)):
            with self.assertRaisesRegex(ValueError,"overlap"):
                job.capture(None,Path(d),{self.a:100,self.b:100})
            self.assertEqual(list(Path(d).iterdir()),[])

    def test_count_shift_stops_before_writes(self):
        with TemporaryDirectory() as d, patch.object(job,"get_page",side_effect=[([],26,2),([],27,2)]):
            with self.assertRaisesRegex(ValueError,"count changed"):
                job.capture(None,Path(d),{})
            self.assertEqual(list(Path(d).iterdir()),[])

    def test_exact_json_alias_keeps_curated_row_and_rejects_mismatch(self):
        raw=b"native transaction"
        with TemporaryDirectory() as d:
            root=Path(d)
            p=f"xec/1/1000/{self.a}"
            item=dict(path=p+".tx",txid=self.a,height=1000,blockHash=self.b,blockTime=1767225600)
            expected=dict(schema="chisel-verified-utxo-json-capture-v1",coin="ecash",txid=self.a,
                          txidVerified=True,txidAlgorithm="sha256d",wireSha256=job.digest(raw),
                          size=len(raw),blockHeight=1000,blockTime=item["blockTime"],
                          blockHash=self.b,hex=raw.hex())
            alias=root/(p+".json"); alias.parent.mkdir(parents=True)
            alias.write_text(json.dumps(expected))
            previous=dict(txid=self.a,coin="ecash",rawPath=p+".json",title="keep")
            candidate=dict(txid=self.a,coin="ecash",rawPath=p+".tx")
            def confirm(old,new):
                return old["rawPath"]==verified_json_alias(root,item,raw)
            self.assertEqual(merge([previous],[candidate],confirm),[previous])
            with self.assertRaisesRegex(ValueError,"custody-conflict"):
                merge([previous],[candidate])
            for key,value in (("hex","00"),("blockHash","c"*64),("blockHeight",1001)):
                alias.write_text(json.dumps(dict(expected,**{key:value})))
                with self.assertRaisesRegex(ValueError,"custody-conflict"):
                    merge([previous],[candidate],confirm)

    def test_publication_requires_terminal_digest_and_refuses_checkpoint_advance(self):
        report=dict(schema=job.SCHEMA,workload=job.WORKLOAD,status="ok",surveyOverlap=2,
                    checkpointAdvanced=False,sampled=2,selected=0)
        data=json.dumps(dict(coverage=report,records=[])).encode()
        receipt=json.dumps(dict(report,manifestSha256=job.digest(data))).encode()
        ok=receipt+b"\nCHISEL XEC INCREMENTAL INGESTION EXIT CODE=0\n"
        self.assertEqual(publisher.records(ok,data),[])
        for bad, manifest in ((ok.replace(b"CODE=0",b"CODE=1"),data),(ok,data+b" "),
                              (ok.replace(b'"checkpointAdvanced": false',b'"checkpointAdvanced": true'),data)):
            with self.assertRaises(ValueError):
                publisher.records(bad,manifest)


if __name__=="__main__":
    unittest.main()
