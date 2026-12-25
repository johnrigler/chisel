#!/usr/bin/env python3
"""Read-only, redacted readiness check for separately enrolled Mogwai WebRTC peer."""
import importlib.metadata
import json
import os
from pathlib import Path
import pwd
import shutil
import stat
import sys

def meta(path, mode, *, directory=False, size=None):
    try:
        s = path.lstat()
    except FileNotFoundError:
        return "absent"
    except OSError:
        return "unavailable"
    correct_type = stat.S_ISDIR(s.st_mode) if directory else stat.S_ISREG(s.st_mode)
    if not correct_type or s.st_uid != os.getuid() or stat.S_IMODE(s.st_mode) != mode:
        return "unsafe"
    if not directory and (s.st_nlink != 1 or (size is not None and not size[0] <= s.st_size <= size[1])):
        return "unsafe"
    return "metadata-ok"

def package(name):
    try:
        v = importlib.metadata.version(name)
        return v if len(v) <= 40 and all(c.isascii() and (c.isalnum() or c in ".+-") for c in v) else "unknown"
    except importlib.metadata.PackageNotFoundError:
        return "absent"

def inspect():
    uid = os.getuid()
    account = pwd.getpwuid(uid)
    home = Path(account.pw_dir)
    result = {
        "schema": "mogwai-webrtc-readiness-v1",
        "expectedJohn": account.pw_name == "john",
        "nonroot": uid != 0,
        "homeMatches": home == Path.home(),
        "homeCanonical": home.resolve() == home,
        "python": ".".join(map(str, sys.version_info[:3])),
        "aiortc": package("aiortc"), "cryptography": package("cryptography"),
        "sshExecutable": bool(shutil.which("ssh", path="/usr/bin:/bin")),
        "sshdExecutable": bool(shutil.which("sshd", path="/usr/sbin:/sbin")),
    }
    if not all(result[k] for k in ("expectedJohn", "nonroot", "homeMatches", "homeCanonical")):
        return result
    root = home / ".config" / "mogwai-webrtc-peer"
    result["peerDirectory"] = meta(root, 0o700, directory=True)
    if result["peerDirectory"] == "metadata-ok":
        result["operationalKeyMetadata"] = meta(root / "identity.key", 0o600, size=(32, 32))
        result["trustedPeerMetadata"] = meta(root / "trusted-peer", 0o600, size=(72, 80))
    # Check potential private storage separation from existing served roots,
    # without opening credentials, key contents or any served files.
    try:
        sys.path.insert(0, str(home / "mnt" / "fileProxy"))
        from fileproxy.core import load_config, roots_from
        from fileproxy.server import chisel
        roots = [Path(p).resolve() for p in (*roots_from(load_config()).values(), *chisel.ALLOWED_SOURCE_ROOTS)]
        dest = root.resolve()
        result["privateRootDisjoint"] = not any(p == dest or p in dest.parents or dest in p.parents for p in roots)
    except Exception:
        result["privateRootDisjoint"] = "unavailable"
    return result

if __name__ == "__main__":
    print(json.dumps(inspect(), sort_keys=True))
