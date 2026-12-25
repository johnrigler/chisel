#!/usr/bin/env python3
"""Fetch and run the exact owner-authorized Mogwai private staging helper."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import urllib.request

REV = "45f1d7a3df684d5c313136012a2edc9d3301c0c7"
FILES = {
    "stage_webrtc_runtime.py": "8d2b313da546557d8b8e1fcc3eba2160564fe55a",
    "webrtc-runtime.lock": "1adbf743bedcf8a6f20a715f4ff3e83b004c8fa4",
}

def blob(data):
    return hashlib.sha1(b"blob " + str(len(data)).encode() + b"\0" + data).hexdigest()

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

def fetch(name, expected):
    with urllib.request.build_opener(NoRedirect()).open(
        f"https://raw.githubusercontent.com/johnrigler/mogwai/{REV}/tools/{name}", timeout=15
    ) as response:
        data = response.read(100_001)
    if len(data) > 100_000 or blob(data) != expected:
        raise ValueError("unverified-source")
    return data

def main():
    step="pinned-source"
    try:
        with tempfile.TemporaryDirectory(prefix="mogwai-runtime-source-") as temp:
            root = Path(temp)
            for name,expected in FILES.items():
                (root/name).write_bytes(fetch(name,expected))
            step="runtime-stage"
            run = subprocess.run([sys.executable, "-B", str(root/"stage_webrtc_runtime.py")],
                                 stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                                 timeout=320, check=False)
            if len(run.stdout)>4096:
                raise ValueError("malformed-receipt")
            # The runtime may emit a framework startup line before the final
            # JSON receipt. Validate only the final nonempty line and never
            # echo any earlier output or error strings.
            lines=run.stdout.splitlines()
            data=json.loads(lines[-1])
            allowed={"schema","stage","sourceRevision","lockSha256","aiortc","cryptography","bootstrapPip","loopbackTests",
                     "serverEnrollment","serviceStarted","keysEnrolled","ready"}
            if not isinstance(data,dict) or not set(data)<=allowed or data.get("schema")!="mogwai-webrtc-runtime-v1":
                raise ValueError("malformed-receipt")
            # Validate known receipt values before making them public; no
            # arbitrary command output, credential or path is echoed.
            stages={"check-owner","check-storage","create-runtime","download-source","create-venv","bootstrap-pip",
                    "install-wheels","dependency-check","local-tests","ready"}
            stage=data.get("stage")
            if stage not in stages or any(data.get(k) is not False for k in ("serverEnrollment","serviceStarted","keysEnrolled")):
                raise ValueError("malformed-receipt")
            if run.returncode==0:
                expected={"schema":"mogwai-webrtc-runtime-v1","stage":"ready",
                          "sourceRevision":"e78693377e3f8c3d8ad1ce88c8bca455c6b3fa94",
                          "lockSha256":"2f283574c80f4aa5ffd7d0e17af53380da159addb1ed0036bf0d1b30867083f0",
                          "aiortc":"1.18.0","cryptography":"50.0.0","bootstrapPip":"26.3","loopbackTests":6,
                          "serverEnrollment":False,"serviceStarted":False,"keysEnrolled":False}
                if data!=expected:raise ValueError("malformed-receipt")
                print(json.dumps(data,sort_keys=True));return 0
            print(json.dumps({"schema":"mogwai-webrtc-runtime-v1","stage":stage,"ready":False,
                              "serverEnrollment":False,"serviceStarted":False,"keysEnrolled":False},sort_keys=True))
            return 1
    except Exception:
        print(json.dumps({"schema":"mogwai-webrtc-runtime-v1","stage":step,"ready":False,
                          "serverEnrollment":False,"serviceStarted":False,"keysEnrolled":False},sort_keys=True))
        return 1

if __name__=="__main__":
    raise SystemExit(main())
