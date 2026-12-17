import json
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

from archive_v2_config_preview import (V2_PIN,V2_VERSION,git_blob_digest,manifest_preview,
                                      preview_year,PAGES)


class PrivatePreviewTest(unittest.TestCase):
    def test_known_pin_policy_preserves_unique_local_and_public_changes(self):
        a=b'{"core":{"ref":"base","version":"1"},"catalog":{"index":"old"}}'
        b=b'{"core":{"ref":"public","version":"2"},"catalog":{"index":"public"}}'
        c=b'{"core":{"ref":"local","version":"3"},"catalog":{"index":"old"},"field":"local"}'
        out,blocked=manifest_preview([a,b,c])
        self.assertFalse(blocked)
        self.assertEqual(out["core"],{"ref":V2_PIN,"version":V2_VERSION})
        self.assertEqual(out["field"],"local")
        self.assertEqual(out["catalog"]["index"],"public")
        other=c.replace(b'"old"',b'"local-index"')
        self.assertEqual(manifest_preview([a,b,other])[1],[("catalog","index")])

    def test_workflow_preview_seals_operator_variants_without_checkout_change(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)/"chisel_2019";root.mkdir()
            private=Path(d)/"private";private.mkdir()
            def git(*args,input=None):
                return subprocess.check_output(["git","-C",str(root),"-c","user.name=Fixture","-c","user.email=fixture@example.invalid",*args],input=input,stderr=subprocess.DEVNULL).decode().strip()
            git("init","-q"); source=root/PAGES
            source.parent.mkdir(parents=True); orig=b"old pages\n"
            source.write_bytes(orig);git("add",".");git("commit","-qm","fixture")
            head=git("rev-parse","HEAD")
            states={str(i):["100644",git("hash-object","-w","--stdin",input=blob)]
                    for i,blob in enumerate((orig,orig,b"operator changes\n"),1)}
            conflict=Path(d)/"classified.json"
            conflict.write_text(json.dumps({"publicBase":head,"details":[{"path":PAGES,"indexStages":states}]}))
            with patch("archive_v2_config_preview.public_tip",return_value=head):
                result=preview_year(root,2019,{"ref":head,"publicBlob":git_blob_digest(orig),
                      "candidate":f"new pages\n# step archive-layout.json {V2_PIN}\n"},conflict,private)
            self.assertFalse(result["pagesCleanMerge"])
            self.assertEqual(result["localVariantsSealed"],1)
            self.assertEqual(source.read_bytes(),orig)
            self.assertEqual(git("status","--porcelain"),"")
            self.assertEqual(git("rev-parse","HEAD"),head)
