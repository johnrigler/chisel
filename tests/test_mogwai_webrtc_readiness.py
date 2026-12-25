import importlib.util
from pathlib import Path
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("readiness", Path(__file__).resolve().parents[1] / "debug" / "diagnose-mogwai-webrtc-peer.py")
readiness = importlib.util.module_from_spec(spec)
spec.loader.exec_module(readiness)

class ReadinessTest(unittest.TestCase):
    def test_metadata_only(self):
        with tempfile.TemporaryDirectory() as t:
            root=Path(t)
            root.chmod(0o700)
            self.assertEqual(readiness.meta(root,0o700,directory=True),"metadata-ok")
            key=root/"identity.key"
            self.assertEqual(readiness.meta(key,0o600,size=(32,32)),"absent")
            key.write_bytes(b"X"*32)
            key.chmod(0o600)
            self.assertEqual(readiness.meta(key,0o600,size=(32,32)),"metadata-ok")
            key.chmod(0o644)
            self.assertEqual(readiness.meta(key,0o600,size=(32,32)),"unsafe")
            ref=root/"symlink"
            ref.symlink_to(key)
            self.assertEqual(readiness.meta(ref,0o600,size=(32,32)),"unsafe")
    def test_package_metadata_missing(self):
        self.assertEqual(readiness.package("nonexistent-mogwai-fixture-2026"),"absent")
