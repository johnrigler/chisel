#!/usr/bin/env python3
"""Rehearse old and new vetted FileProxy releases on isolated loopback sockets."""
import json
import os
from pathlib import Path
import signal
import socket
import subprocess
import sys
import time
import urllib.request

class Blocked(Exception):
    pass

def need(condition, reason):
    if not condition:
        raise Blocked(reason)

def reserve():
    sock = socket.socket()
    sock.bind(("127.0.0.1", 0))
    sock.listen()
    if sock.getsockname()[1] == 47799:
        sock.close()
        raise Blocked("fixture-port-disallowed")
    return sock

def owns_listener(proc, port):
    need(port != 47799, "fixture-port-disallowed")
    address = f"0100007F:{port:04X}"
    try:
        rows = Path(f"/proc/{proc.pid}/net/tcp").read_text().splitlines()[1:]
        listener = {f"socket:[{r[9]}]" for row in rows if (r := row.split()) and r[1] == address and r[3] == "0A"}
        for fd in Path(f"/proc/{proc.pid}/fd").iterdir():
            try:
                if os.readlink(fd) in listener:
                    return True
            except FileNotFoundError:
                continue
    except FileNotFoundError:
        return False
    return False

def spawn(source, home, port):
    need(port > 1023 and port != 47799, "fixture-port-disallowed")
    need((source / "fp.py").is_file() and not (source / "fp.py").is_symlink(), "fixture-source-invalid")
    env = {"PATH": "/usr/bin:/bin", "LC_ALL": "C.UTF-8", "HOME": str(home),
           "TMPDIR": str(home), "PYTHONDONTWRITEBYTECODE": "1"}
    return subprocess.Popen([sys.executable, "-B", str(source / "fp.py"), "serve", "--port", str(port)],
                            cwd=home, env=env, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL,
                            stderr=subprocess.DEVNULL, start_new_session=True, close_fds=True)

def stop(proc):
    if proc.poll() is None:
        pidfd = os.pidfd_open(proc.pid)
        try:
            if proc.poll() is None:
                try:
                    signal.pidfd_send_signal(pidfd, signal.SIGTERM)
                except ProcessLookupError:
                    pass
        finally:
            os.close(pidfd)
    try:
        proc.wait(timeout=5)
    except subprocess.TimeoutExpired:
        raise Blocked("fixture-stop-timed-out") from None

def get(opener, port, path):
    with opener.open(f"http://127.0.0.1:{port}{path}", timeout=0.7) as response:
        return json.loads(response.read(65537))

def healthy(opener, proc, port, expected):
    deadline = time.monotonic() + 12
    while time.monotonic() < deadline:
        need(proc.poll() is None, "fixture-unexpected-child-exit")
        if owns_listener(proc, port):
            try:
                ping = get(opener, port, "/ping")
                health = get(opener, port, "/v1/health")
            except (OSError, ValueError):
                time.sleep(.15)
                continue
            need(ping.get("ok") is True and health.get("ok") is True and health.get("roots") == [], "fixture-unhealthy-response")
            need(expected in (ping.get("version"), ping.get("fileProxyVersion")) and
                 health.get("fileProxyVersion") == expected, "fixture-version-mismatch")
            return
        time.sleep(.15)
    raise Blocked("fixture-readiness-timed-out")

def main(work):
    need(hasattr(os, "pidfd_open") and hasattr(signal, "pidfd_send_signal"), "fixture-pidfd-unavailable")
    old, new, home = work / "old", work / "new", work / "home"
    need(home.is_dir() and not home.is_symlink() and not tuple(home.iterdir()), "fixture-home-not-empty")
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    with reserve() as sock:
        port = sock.getsockname()[1]
    proc = spawn(old, home, port)
    try:
        healthy(opener, proc, port, "1.0.22")
    finally:
        stop(proc)
    # Exercise a genuine startup failure (the next fixture port is occupied),
    # without risking a production socket or treating unrelated HTTP as healthy.
    with reserve() as occupied:
        denied = spawn(new, home, occupied.getsockname()[1])
        try:
            need(denied.wait(timeout=8) != 0, "fixture-occupied-bind-unexpectedly-succeeded")
        except subprocess.TimeoutExpired:
            raise Blocked("fixture-occupied-bind-did-not-fail") from None
        finally:
            stop(denied)
    for source, version in [(old, "1.0.22"), (new, "1.0.24")]:
        # Use a fresh port for each launch: TCP TIME_WAIT and unrelated bind races
        # must not turn this into a test against an unidentified listener.
        with reserve() as sock:
            port = sock.getsockname()[1]
        proc = spawn(source, home, port)
        try:
            healthy(opener, proc, port, version)
        finally:
            stop(proc)
    return {"status":"fixture-verified", "oldLaunch":True, "candidateBindFailedAsExpected":True,
            "oldRelaunch":True, "candidateLaunch":True, "pidfdStop":True,
            "productionChanges":False,"productionSourceParityProven":False}

try:
    result = main(Path(sys.argv[1]).resolve())
except Blocked as exc:
    print(json.dumps({"status":"blocked","reason":str(exc),"productionChanges":False}), flush=True)
    raise SystemExit(78)
except (OSError, ValueError, TypeError, KeyError, IndexError) as exc:
    print(json.dumps({"status":"blocked","exceptionClass":type(exc).__name__,"productionChanges":False}), flush=True)
    raise SystemExit(78)
print(json.dumps(result, sort_keys=True), flush=True)
