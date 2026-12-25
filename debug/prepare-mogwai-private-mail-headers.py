#!/usr/bin/env python3
"""Install the pinned Mogwai read-only helper into private service storage.

No mailbox content, login credentials, token bytes, or host paths are emitted.
Existing unrecognized private helper files are preserved and cause a closed failure.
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

MOGWAI_REVISION = "c0a931728f862903fa3286c3bf9314a2ee03ed3e"
FILES = {
    "native-ssh/server/mogwai-native-ssh.py": ("8f614ba0e54bf6fda1c656c11429e178103870fc", 1793, "mogwai-mail-helper/mogwai-native-ssh", 0o700),
    "termux/rigler_inbox.py": ("a2d49421e002c04bdce2b0b03b68c81bee99999c", 10151, "mogwai-mail-helper/lib/rigler_inbox.py", 0o600),
    "termux/rigler_mail.py": ("8e91c7af40e61c47629256d69def64d0bed6a7bb", 1763, "mogwai-mail-helper/lib/rigler_mail.py", 0o600),
    "termux/proton_mail.py": ("af89af26835e5507a274a3c2eef1672e700ab276", 7820, "mogwai-mail-helper/lib/proton_mail.py", 0o600),
}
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
    helper_root=private/"mogwai-mail-helper"
    library=helper_root/"lib"
    directory(helper_root,0o700,absent_ok=True)
    directory(library,0o700,absent_ok=True)
    # Keep all helper and token storage away from every configured or served root.
    sys.path.insert(0, str(fp))
    from fileproxy.core import load_config, roots_from
    from fileproxy.server import chisel
    roots = [Path(root).resolve() for root in (*roots_from(load_config()).values(), *chisel.ALLOWED_SOURCE_ROOTS)]
    d=private.resolve()
    if any(r == d or r in d.parents or d in r.parents for r in roots):
        raise ValueError("private-mail-path-overlaps-served-root")
    if not shutil.which("doveadm", path="/usr/bin:/usr/sbin:/bin:/sbin") or not os.access("/usr/bin/python3", os.X_OK):
        raise ValueError("mail-helper-runtime-unavailable")
    # Download all missing source before changing any files. Never overwrite a
    # preexisting unknown private helper or module, and never touch ~/.local.
    pending={}
    for path, (expected, size, rel, mode) in FILES.items():
        existing=private_file(private/rel, mode, absent_ok=True)
        if existing is None:
            pending[rel]=(download(path,expected,size),mode)
        elif blob(existing)!=expected:
            raise ValueError("unrecognized-local-helper-preserved")
    for d in (helper_root,library):
        d.mkdir(mode=0o700,exist_ok=True)
        directory(d,0o700)
    for rel,(data,mode) in pending.items():
        dest=private/rel
        fd,name=tempfile.mkstemp(prefix=".mail-helper-",dir=dest.parent)
        try:
            with os.fdopen(fd,"wb") as f:
                os.fchmod(f.fileno(),mode);f.write(data);f.flush();os.fsync(f.fileno())
            os.link(name,dest,follow_symlinks=False)
        finally:
            Path(name).unlink(missing_ok=True)
    for _,(expected, size, rel, mode) in FILES.items():
        if blob(private_file(private/rel,mode))!=expected:
            raise ValueError("installed-helper-mismatch")
    missing_or_changed=bool(pending)
    result=subprocess.run([str(helper_root/"mogwai-native-ssh")],env={"HOME":str(home),"PATH":"/usr/bin:/usr/sbin:/bin:/sbin","SSH_ORIGINAL_COMMAND":"hostname","PYTHONDONTWRITEBYTECODE":"1","PYTHONNOUSERSITE":"1"},stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=10)
    if result.returncode:
        raise ValueError("private-helper-sanity-failed")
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
