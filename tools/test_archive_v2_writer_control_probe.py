from pathlib import Path
from types import SimpleNamespace
import unittest
from unittest.mock import patch
from archive_v2_writer_control_probe import github_authority

class ProbeTest(unittest.TestCase):
    def test_real_home_not_inherited_tokens_and_no_write_probe(self):
        envs=[]
        args=[]
        def read(command,env,*,capture=False):
            args.append(command)
            envs.append(env)
            return SimpleNamespace(returncode=0,stdout=b'{"admin":true}')
        with patch("archive_v2_writer_control_probe.shutil.which",return_value="/usr/bin/gh"),              patch("archive_v2_writer_control_probe.gh_read",side_effect=read),              patch.dict("os.environ",{"GH_TOKEN":"should-not-pass","GITHUB_TOKEN":"should-not-pass"}):
            o=github_authority(Path("/home/fixture"))
        self.assertTrue(o["authenticatedReadOk"])
        self.assertFalse(o["proofOfMutationPermission"])
        self.assertEqual(len(o["repositories"]),9)
        self.assertTrue(all(x["reportedAdmin"] for x in o["repositories"]))
        self.assertTrue(all(e["HOME"]=="/home/fixture" and "GH_TOKEN" not in e and "GITHUB_TOKEN" not in e for e in envs))
        self.assertFalse(any("--method" in a for a in args))
