#!/usr/bin/env python3
"""Prepare the pinned Mogwai read-only native mailbox helper as John only.

No mailbox content, login credentials, token bytes, or host paths are emitted.
Existing unrecognized native files are preserved and cause a closed failure.
"""
import hashlib
import json
import os
import pwd
import re
import secrets
import shutil
import stat
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

MOGWAI_REVISION = "afea7db08e138768bac721f878ce6a91de1561c5"
FILES = {
    "native-ssh/server/mogwai-native-ssh.py": ("ebd7e191b0577a36f32f9b33c4408b4440ab3c99", 1233, ".local/bin/mogwai-native-ssh", 0o700),
    "termux/rigler_inbox.py": ("a2d49421e002c04bdce2b0b03b68c81bee99999c", 10151, ".local/lib/mogwai-native-ssh/rigler_inbox.py", 0o600),
    "termux/rigler_mail.py": ("8e91c7af40e61c47629256d69def64d0bed6a7bb", 1763, ".local/lib/mogwai-native-ssh/rigler_mail.py", 0o600),
    "termux/proton_mail.py": ("af89af26835e5507a274a3c2eef1672e700ab276", 7820, ".local/lib/mogwai-native-ssh/proton_mail.py", 0o600),
    "tools/install-native-inbox.sh": ("4b4e610a685ba00f9f59a8cdfe24bb8afc1b7d36", 849, None, None),
}
PREVIOUS_INBOX = "0328d09e39e69a545653509720cf213a037a7170"
TOKEN_RE = re.compile(rb"[A-Za-z0-9_-]{32,128}\n?")


def blob(data):
    return hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()


def directory(path, mode=None, absent_ok=False):
    try:
        info = path.lstat()
    except FileNotFoundError:
        if absent_ok:
            return False
        raise
    if not stat.S_ISDIR(info.st_mode) or info.st_uid != os.getuid() or info.st_mode & 0o022:
        raise ValueError("unsafe-directory")
    if mode is not None and stat.S_IMODE(info.st_mode) != mode:
        raise ValueError("invalid-directory-mode")
    return True


def private_file(path, mode, limit=20000, absent_ok=False):
    try:
        fd = os.open(path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
    except FileNotFoundError:
        if absent_ok:
            return None
        raise
    with os.fdopen(fd, "rb") as f:
        s = os.fstat(f.fileno())
        if not stat.S_ISREG(s.st_mode) or s.st_uid != os.getuid() or stat.S_IMODE(s.st_mode) != mode or s.st_nlink != 1 or not 0 < s.st_size <= limit:
            raise ValueError("unsafe-file")
        data = f.read(limit + 1)
        if len(data) != s.st_size or os.fstat(f.fileno()).st_mtime_ns != s.st_mtime_ns:
            raise ValueError("file-changed")
        return data


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def download(path, expected, size):
    url = f"https://raw.githubusercontent.com/johnrigler/mogwai/{MOGWAI_REVISION}/{path}"
    opener = urllib.request.build_opener(NoRedirect)
    with opener.open(urllib.request.Request(url, headers={"User-Agent": "Mogwai-pinned-helper-install"}), timeout=8) as response:
        if response.status != 200:
            raise ValueError("pinned-source-unavailable")
        data = response.read(size + 1)
    if len(data) != size or blob(data) != expected:
        raise ValueError("pinned-blob-mismatch")
    return data


def prepare(fp):
    uid = os.getuid()
    account = pwd.getpwuid(uid)
    home = Path(account.pw_dir)
    if uid == 0 or account.pw_name != "john" or home != Path.home() or home.resolve(strict=True) != home:
        raise ValueError("mailbox-principal-not-verified")
    directory(home)
    private = home / ".config/fileproxy"
    directory(home / ".config")
    directory(private, 0o700)
    # Check all relevant helper directories before any installation. Existing
    # owner directories may be 0755 except the installed private module directory.
    for rel in (".local", ".local/bin", ".local/lib"):
        directory(home / rel, absent_ok=True)
    directory(home / ".local/lib/mogwai-native-ssh", 0o700, absent_ok=True)
    # Keep all helpers and mail-token storage away from FileProxy roots.
    sys.path.insert(0, str(fp))
    from fileproxy.core import load_config, roots_from
    from fileproxy.server import chisel
    roots = [Path(root).resolve() for root in (*roots_from(load_config()).values(), *chisel.ALLOWED_SOURCE_ROOTS)]
    for dest in (private, home / ".local/bin/mogwai-native-ssh", home / ".local/lib/mogwai-native-ssh"):
        d = dest.resolve()
        if any(r == d or r in d.parents or d in r.parents for r in roots):
            raise ValueError("private-mail-path-overlaps-served-root")
    if not shutil.which("doveadm", path="/usr/bin:/usr/sbin:/bin:/sbin") or not os.access("/usr/bin/python3", os.X_OK):
        raise ValueError("mail-helper-runtime-unavailable")
    missing_or_changed = False
    for path, (expected, size, rel, mode) in FILES.items():
        if rel is None:
            continue
        existing = private_file(home / rel, mode, absent_ok=True)
        if existing is None:
            missing_or_changed = True
            continue
        old = blob(existing)
        if old != expected:
            if path != "termux/rigler_inbox.py" or old != PREVIOUS_INBOX:
                raise ValueError("unrecognized-local-helper-preserved")
            missing_or_changed = True
    if missing_or_changed:
        with tempfile.TemporaryDirectory(prefix=".mail-helper-", dir=private) as temp:
            tmp = Path(temp)
            for name, (expected, size, _, _) in FILES.items():
                target = tmp / name
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(download(name, expected, size))
            result = subprocess.run(["/bin/bash", str(tmp / "tools/install-native-inbox.sh")], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=20)
            if result.returncode:
                raise ValueError("reviewed-helper-installer-failed")
    for path, (expected, size, rel, mode) in FILES.items():
        if rel is not None and blob(private_file(home / rel, mode)) != expected:
            raise ValueError("installed-helper-mismatch")
    # Execute only the helper's fixed hostname operation as setup sanity.
    result = subprocess.run([str(home / ".local/bin/mogwai-native-ssh")], env={"HOME":str(home),"PATH":"/usr/bin:/usr/sbin:/bin:/sbin","SSH_ORIGINAL_COMMAND":"hostname","PYTHONDONTWRITEBYTECODE":"1"}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=10)
    if result.returncode:
        raise ValueError("native-helper-sanity-failed")
    # Dedicated browser mail credential, never renew or reuse an existing share
    # secret; only create if not present. It is never copied into Git/logs.
    mail_path = private / "mogwai-mail-token"
    share = private_file(private / "mogwai-share-token", 0o600, 129)
    existing = private_file(mail_path, 0o600, 129, absent_ok=True)
    created = existing is None
    if created:
        value = (secrets.token_urlsafe(32) + "\n").encode("ascii")
        fd = os.open(mail_path, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600)
        with os.fdopen(fd,"wb") as f:
            f.write(value); f.flush(); os.fsync(f.fileno())
    else:
        value = existing
    if not TOKEN_RE.fullmatch(value) or value.rstrip(b"\n") == share.rstrip(b"\n") or private_file(mail_path,0o600,129) != value:
        raise ValueError("invalid-or-shared-mail-token")
    print(json.dumps({"stage":"mogwai-mail-helper-prepared","principalVerified":True,"pinnedHelperVerified":True,"installedOrUpdated":missing_or_changed,"dedicatedTokenAvailable":True,"tokenCreated":created,"secretsPrinted":False,"mailRead":False}))


if __name__ == "__main__":
    try:
        if len(sys.argv) != 2:
            raise ValueError("invalid-arguments")
        prepare(Path(sys.argv[1]).resolve(strict=True))
    except (OSError, ValueError, RuntimeError, subprocess.SubprocessError, ImportError):
        print(json.dumps({"stage":"mogwai-mail-helper-preflight-blocked","reason":"owner-helper-token-or-root-check-failed"}))
        raise SystemExit(1)
