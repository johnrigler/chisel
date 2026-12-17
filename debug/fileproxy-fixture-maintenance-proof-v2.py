python
#!/usr/bin/env python3
"""Private-fixture FileProxy archive-maintenance proof; no sockets or services."""
import io
import json
import os
from pathlib import Path
import runpy
import subprocess
import sys
import time


def validate(source, workspace):
    source, workspace = Path(source).resolve(strict=True), Path(workspace).resolve(strict=True)
    if source != workspace / "source" or Path(os.environ["HOME"]).resolve() != workspace / "home":
        raise ValueError("isolated fixture required")
    if Path.cwd().resolve() != workspace or not (source / "fp.py").is_file():
        raise ValueError("isolated fp.py entry point required")
    return source, workspace


def overlap_worker(source, base):
    # Delay only this fixture's data copy, after put() acquired its real
    # cross-process shared writer lease. No lock or decision is mocked.
    sys.path.insert(0, str(source))
    from fileproxy import core
    real_mkstemp = core.tempfile.mkstemp
    def fixture_barrier(*args, **kwargs):
        if Path(kwargs.get("dir") or "").resolve() == base / "chisel_2026":
            (base / "writer.entered").touch(exist_ok=False)
            end = time.monotonic() + 12
            while not (base / "writer.release").is_file():
                if time.monotonic() >= end:
                    raise TimeoutError("fixture wait exceeded bound")
                time.sleep(0.02)
        return real_mkstemp(*args, **kwargs)
    core.tempfile.mkstemp = fixture_barrier
    sys.argv = [str(source / "fp.py"), "--config", str(base / "fixture.json"),
                "put", "chisel_2026", str(base / "input.txt"), "proof.txt"]
    runpy.run_path(str(source / "fp.py"), run_name="__main__")


def check(test, label):
    if not test:
        raise RuntimeError(label)


def proof(source, base):
    cfg = base / "fixture.json"
    annual = base / "chisel_2026"
    annual.mkdir(mode=0o700)
    other = base / "other"
    other.mkdir(mode=0o700)
    cfg.write_text(json.dumps({"roots": {"chisel_2026": str(annual), "other": str(other)}}))
    inp = base / "input.txt"
    inp.write_text("archive maintenance fixture\n")
    py = [sys.executable, "-E", "-s", "-B"]
    cli = [*py, str(source / "fp.py"), "--config", str(cfg)]
    def command(*args, expected=0, message=None):
        r = subprocess.run([*cli, *args], capture_output=True, text=True, timeout=10)
        if r.returncode != expected:
            raise RuntimeError("unexpected-cli-exit-" + args[0])
        if message and message not in (r.stderr + r.stdout):
            raise RuntimeError("expected-cli-diagnostic-missing")
        return json.loads(r.stdout) if expected == 0 else None

    owner = "archive-v2-fixture"
    pause = (base / "home" / ".config" / "fileproxy" / "archive-write.paused")
    def verify_owner():
        s = command("archive-maintenance", "status", "--timeout", "0")
        check(s["paused"] is True and s["owner"] == owner and s["writersDrainedAtCheck"] is True,
              "pause-owner-or-drain-mismatch")

    with subprocess.Popen([*py, __file__, str(source), str(base), "worker"],
                          stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True) as writer:
        try:
            end = time.monotonic() + 6
            while not (base / "writer.entered").is_file():
                check(writer.poll() is None and time.monotonic() < end,
                      "cli-writer-did-not-enter-fixture-barrier")
                time.sleep(0.02)
            command("archive-maintenance", "pause", "--owner", owner, "--timeout", "0",
                    expected=1, message="Archive writers still active")
            check(not pause.exists() and not (annual / "proof.txt").exists(),
                  "failed-pause-changed-writer-state")
            (base / "writer.release").touch(exist_ok=False)
            writer.communicate(timeout=6)
            check(writer.returncode == 0 and (annual / "proof.txt").read_bytes() == inp.read_bytes(),
                  "cli-writer-did-not-finish")
        finally:
            if writer.poll() is None:
                writer.kill()

    command("archive-maintenance", "pause", "--owner", owner, "--timeout", "0")
    verify_owner()
    command("archive-maintenance", "resume", "--owner", "fixture-wrong-owner", "--timeout", "0",
            expected=1, message="different owner")
    verify_owner()
    command("put", "chisel_2026", str(inp), "blocked.txt", expected=1, message="Archive writes are paused")
    command("put", "other", str(inp), "allowed.txt")
    check(not (annual / "blocked.txt").exists() and (other / "allowed.txt").is_file(),
          "cli-annual-scope-mismatch")

    sys.path.insert(0, str(source))
    from fileproxy.server import make_handler
    Handler = make_handler(str(cfg), None, local=True)
    def request(verb, path, doc=None):
        handler = object.__new__(Handler)
        payload = json.dumps(doc).encode() if doc is not None else b""
        handler.path = path
        handler.headers = {"Content-Length": str(len(payload))}
        handler.rfile = io.BytesIO(payload)
        # Only transport and auth handshake are simulated: no bind, socket,
        # tokens, daemon or production credentials. Actual methods run.
        handler.local_write_allowed = lambda: True
        out = []
        handler.response = lambda payload, status=200: out.append((status, payload))
        getattr(handler, "do_" + verb)()
        check(len(out) == 1, "unexpected-http-response-count")
        return out[0]
    code, health = request("GET", "/v1/health")
    check(code == 200 and health["ok"] is True and health["roots"] == ["chisel_2026", "other"],
          "read-while-paused-failed")
    code, error = request("POST", "/v1/archive-tx", {})
    check(code == 503 and error["error"] == "Archive writes are paused", "native-archive-route-was-not-paused")
    code, error = request("POST", "/v1/put", {"root": "chisel_2026", "path": "http-blocked.txt", "text": "fixture"})
    check(code == 503 and not (annual / "http-blocked.txt").exists(), "annual-http-scope-bypassed-gate")
    code, _ = request("POST", "/v1/put", {"root": "other", "path": "http-allowed.txt", "text": "fixture"})
    check(code == 200 and (other / "http-allowed.txt").is_file(), "nonannual-http-write-blocked")

    command("archive-maintenance", "resume", "--owner", owner, "--timeout", "0")
    s = command("archive-maintenance", "status", "--timeout", "0")
    check(s["paused"] is False and s["owner"] is None and not pause.exists(), "exact-resume-failed")
    command("put", "chisel_2026", str(inp), "after.txt")
    check((annual / "after.txt").is_file(), "post-resume-write-failed")
    print(json.dumps({"status":"ok", "cliWriterDrain":True, "wrongOwnerRejected":True,
                      "exactResume":True, "httpReadWhilePaused":200, "httpArchiveWriteWhilePaused":503,
                      "httpNonannualWriteWhilePaused":200, "realSocketsOpened":False,
                      "productionRootsTouched":False}, sort_keys=True))


if __name__ == "__main__":
    try:
        source, base = validate(sys.argv[1], sys.argv[2])
        if len(sys.argv) == 4 and sys.argv[3] == "worker":
            overlap_worker(source, base)
        else:
            proof(source, base)
    except Exception as error:
        # The fixed RuntimeError's label is safe; no trace, local paths or stderr.
        label = str(error) if type(error) is RuntimeError else ""
        if not label or not all(x.isascii() and (x.islower() or x == "-") for x in label) or len(label)>55:
            label = type(error).__name__
        print(json.dumps({"status":"failed", "reason":label}, sort_keys=True), flush=True)
        sys.exit(1)