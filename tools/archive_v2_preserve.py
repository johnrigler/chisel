#!/usr/bin/env python3
"""Create a private preliminary preservation checkpoint; never change a checkout."""
import argparse
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import stat
import subprocess
import tarfile

ROOT = Path(__file__).resolve().parents[2]
YEARS = range(2019, 2028)
CUSTODY_PATHS = ("data/transactions", "data/coverage", "data/index/selected",
                  "bsv", "mvc", "bitcoin", "litecoin", "dogecoin", "digibyte", "ravencoin",
                  "evm", "xec", "ecash", "bsvTestnet", "litecoinTestnet")
GIT = ("git","--no-optional-locks")


def git(root, *args):
    return subprocess.check_output([*GIT,"-C",str(root),"-c","core.hooksPath=/dev/null",*args],
                                   stderr=subprocess.DEVNULL, timeout=180)


def snapshot(root):
    head = git(root,"rev-parse","HEAD").decode().strip()
    if not re.fullmatch(r"[0-9a-f]{40}",head):
        raise ValueError("invalid revision")
    index = git(root,"ls-files","-s","-z")
    flags = ("--no-ext-diff","--no-textconv","--binary","--full-index")
    staged = git(root,"diff","--cached",*flags)
    unstaged = git(root,"diff",*flags)
    extra = git(root,"ls-files","-z","--others","--exclude-standard")
    ignored = git(root,"ls-files","-z","--others","--ignored","--exclude-standard","--",*CUSTODY_PATHS)
    files = sorted({os.fsdecode(x) for x in (extra+ignored).split(b"\0") if x})
    return head,index,staged,unstaged,files


def checked_path(root, name):
    rel = PurePosixPath(name)
    if (not rel.parts or rel.is_absolute() or str(rel) != name or
            any(p in ("..",".git") for p in rel.parts)):
        raise ValueError("unsafe snapshot path")
    source = root.joinpath(*rel.parts)
    if source.parent.resolve(strict=True) != source.parent:
        raise ValueError("symlinked parent in snapshot")
    meta = source.lstat()
    if not (stat.S_ISREG(meta.st_mode) or stat.S_ISLNK(meta.st_mode)):
        raise ValueError("unsupported untracked file")
    return source, (meta.st_ino,meta.st_mode,meta.st_size,meta.st_mtime_ns,meta.st_ctime_ns)


def digest(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for piece in iter(lambda:f.read(1024*1024),b""):
            h.update(piece)
    return h.hexdigest()


def capture(root, state, expected, bundled_against=None):
    name = root.name
    if root.is_symlink() or Path(git(root,"rev-parse","--show-toplevel").decode().strip()) != root:
        raise ValueError("unverified archive checkout")
    origin = git(root,"remote","get-url","origin").decode().strip().rstrip("/")
    https = f"https://github.com/johnrigler/{name}"
    ssh = f"git@github.com:johnrigler/{name}"
    if origin not in {https, https+".git", ssh, ssh+".git",
                      f"ssh://git@github.com/johnrigler/{name}", f"ssh://git@github.com/johnrigler/{name}.git"}:
        raise ValueError("unexpected archive origin")
    before = snapshot(root)
    head,index,staged,unstaged,names = before
    if head != expected:
        raise ValueError("local head changed since rehearsal")
    sources = {name:checked_path(root,name)[1] for name in names}
    space = sum(v[2] for v in sources.values()) + len(index) + len(staged) + len(unstaged)
    if space + 512*1024**2 >= shutil.disk_usage(state).free:
        raise ValueError("insufficient free space")
    target = state / name
    target.mkdir(mode=0o700)
    for path, byte in {"index-entries.z":index,"staged.patch":staged,"unstaged.patch":unstaged}.items():
        (target/path).write_bytes(byte)
    if bundled_against:
        git(root,"bundle","create",str(target/"local-only.bundle"),"HEAD","^"+bundled_against)
        git(root,"bundle","verify",str(target/"local-only.bundle"))
    with tarfile.open(target/"untracked.tar", mode="x", dereference=False) as archive:
        for rel in names:
            source,meta = checked_path(root,rel)
            if meta != sources[rel]:
                raise ValueError("file changed during snapshot")
            archive.add(source, arcname=rel, recursive=False)
    checked = {rel:checked_path(root,rel)[1] for rel in names}
    after = snapshot(root)
    if after != before or checked != sources:
        raise ValueError("checkout changed during snapshot")
    with tarfile.open(target/"untracked.tar", "r") as archive:
        if sorted(m.name for m in archive) != names:
            raise ValueError("saved file inventory differs")
    artifacts = {f.name:digest(f) for f in sorted(target.iterdir())}
    manifest = {"archive":name,"localRevision":head,"base":bundled_against,
                "artifactDigests":artifacts,"fileCount":len(names)}
    data = json.dumps(manifest,sort_keys=True).encode()+b"\n"
    (target/"manifest.json").write_bytes(data)
    return {"archive":name,"status":"checkpointed","localRevision":head,"savedFiles":len(names),
            "localCommitsBundled":bool(bundled_against),"manifestSha256":hashlib.sha256(data).hexdigest()}


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--state",required=True,type=Path)
    args = ap.parse_args()
    state = args.state
    if not state.is_dir() or state.is_symlink() or state.stat().st_mode & 0o077:
        raise SystemExit("private checkpoint directory required")
    receipt = Path(__file__).resolve().parents[1]/"debug/archive-v2-cutover-rehearsal-v1.ts"
    lines = receipt.read_text().splitlines()
    if "CHISEL ARCHIVE STAGE EXIT CODE=0" not in lines:
        raise SystemExit("reviewed rehearsal is unavailable")
    rows = {j["year"]:j for j in (json.loads(l) for l in lines if l.startswith("{")) if "year" in j}
    count = 0
    for year in YEARS:
        try:
            r = rows[year]
            if r.get("status") != "staged":
                raise ValueError("rehearsal did not stage this archive")
            report = capture(ROOT/f"chisel_{year}",state,r["localRevision"],
                             r["publicRevision"] if r["local"]["ahead"] else None)
            count += 1
        except (OSError, ValueError, KeyError, subprocess.SubprocessError) as exc:
            report = {"archive":f"chisel_{year}","status":"blocked","reason":type(exc).__name__}
            if type(exc) is ValueError and str(exc) in {
                "checkout changed during snapshot","file changed during snapshot",
                "local head changed since rehearsal","insufficient free space","unsupported untracked file",
                "symlinked parent in snapshot","saved file inventory differs","unexpected archive origin"}:
                report["reason"] = str(exc)
        print(json.dumps(report,sort_keys=True),flush=True)
    print(json.dumps({"summary":"archive-v2-preservation-v1","sourceRevision":os.environ.get("SOURCE_REVISION"),
                       "verifiedPreliminaryCheckpoints":count,"writersPaused":False,"archivesPublished":False,
                       "mustRecheckAfterWriterDrain":True},sort_keys=True),flush=True)
    return 0 if count == len(YEARS) else 2


if __name__ == "__main__":
    raise SystemExit(main())
