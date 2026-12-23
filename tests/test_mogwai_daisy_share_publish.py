import base64
from datetime import datetime,timezone,timedelta
import hashlib
import json
import os
from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"tools"))
from mogwai_daisy_share_publish import (ROOT,REPO_ID,receive,publish,run,verify_private,
    BlockedShareError,TransientShareError)


ID="f7c5b853-00a5-41c9-99f4-cfe5d52e5cc9"
NOW=datetime(2026,12,23,21,49,tzinfo=timezone.utc)
COMMIT="a"*40


def receipt(fields=None):
    return (json.dumps({"schema":"mogwai-share-v1","id":ID,"receivedAt":"2026-12-23T21:49:00.000Z",
                        "fields":fields or {"text":"任意 text <script> never execute"}},ensure_ascii=False,sort_keys=True,indent=2)+"\n").encode()

class FakeGithub:
    def __init__(self):
        self.files={};self.puts=0;self.private=True;self.unavailable=False
    def __call__(self,path,method="GET",payload=None):
        if path=="user":return {"login":"johnrigler"}
        if path=="repos/"+ROOT:return {"id":REPO_ID,"full_name":ROOT,"private":self.private,"visibility":"private" if self.private else "public","default_branch":"main","permissions":{"push":True}}
        if "/commits?" in path:return [{"sha":COMMIT}]
        target=path.split("?")[0]
        if method=="PUT":
            if self.unavailable:raise TransientShareError("github-request-failed")
            self.puts+=1;self.files[target]=payload["content"]
            data=base64.b64decode(payload["content"])
            sha=hashlib.sha1(f"blob {len(data)}\0".encode()+data).hexdigest()
            return {"commit":{"sha":COMMIT},"content":{"sha":sha}}
        if target in self.files:return {"type":"file","encoding":"base64","content":self.files[target]}
        return None

class DaisyShares(unittest.TestCase):
    def test_private_verification_and_iso_determinism(self):
        api=FakeGithub()
        self.assertTrue(verify_private(api))
        path,h=receive(receipt(),ID)
        self.assertTrue(path.startswith("52/mogwai/inbox/share-"))
        self.assertEqual(h,hashlib.sha256(receipt()).hexdigest())
        api.private=False
        with self.assertRaises(BlockedShareError):publish(path,receipt(),api)
        self.assertEqual(api.puts,0)
        with self.assertRaises(BlockedShareError):receive(receipt(),"../secret")
        with self.assertRaises(BlockedShareError):receive(b'{"schema":1,"schema":2}',ID)

    def test_append_only_exact_readback_and_idempotence(self):
        api=FakeGithub();path,_=receive(receipt(),ID)
        self.assertEqual(publish(path,receipt(),api),(COMMIT,False))
        self.assertEqual(publish(path,receipt(),api),(COMMIT,True))
        self.assertEqual(api.puts,1)
        with self.assertRaisesRegex(BlockedShareError,"daisy-path-conflict"):
            publish(path,receipt({"text":"different"}),api)

    def test_private_queue_preserves_receipt_and_resume(self):
        with tempfile.TemporaryDirectory() as td:
            root=Path(td);queue=root/"mogwai-share-inbox";queue.mkdir(mode=0o700)
            source=queue/(ID+".json");source.write_bytes(receipt());source.chmod(0o600)
            api=FakeGithub();api.unavailable=True
            report=run(root,api,NOW)
            self.assertEqual(report["retrying"],1);self.assertEqual(api.puts,0)
            self.assertEqual(run(root,api,NOW)["processed"],0)
            api.unavailable=False
            report=run(root,api,NOW+timedelta(minutes=6))
            self.assertEqual(report["published"],1)
            status=root/"mogwai-share-results"/source.name
            self.assertEqual(status.stat().st_mode&0o777,0o600)
            doc=json.loads(status.read_text());self.assertEqual(doc["status"],"published")
            self.assertEqual(doc["commit"],COMMIT);self.assertEqual(source.read_bytes(),receipt())
            self.assertEqual(run(root,api,NOW+timedelta(minutes=12))["processed"],0)

    def test_world_readable_receipt_never_published(self):
        with tempfile.TemporaryDirectory() as td:
            root=Path(td);queue=root/"mogwai-share-inbox";queue.mkdir(mode=0o700)
            source=queue/(ID+".json");source.write_bytes(receipt());source.chmod(0o644)
            api=FakeGithub();r=run(root,api,NOW)
            self.assertEqual(r["blocked"],1);self.assertEqual(api.puts,0)

if __name__=="__main__":unittest.main()
