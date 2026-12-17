#!/usr/bin/env python3
"""Test replay of a sealed archive checkpoint in isolated Git indexes; publish no bytes."""
import argparse
from collections import Counter
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import re
import subprocess
import sys
import tarfile
import tempfile

sys.path.insert(0, str(Path(__file__).resolve().parent))
from archive_v2_prepare import ROOT, public_tip
from archive_v2_preserve import digest, snapshot, checked_path

SHA=re.compile(r"[0-9a-f]{40}")


def run_git(root, index, *args):
    env={**os.environ,"GIT_INDEX_FILE":str(index),"GIT_OPTIONAL_LOCKS":"0"}
    return subprocess.run(["git","-C",str(root),"-c","core.hooksPath=/dev/null",*args],
                          env=env,capture_output=True,timeout=150)


def tar_overlaps(tar_path, tracked):
    conflicts=duplicates=0
    directories={parent.as_posix() for file in tracked for parent in PurePosixPath(file).parents}
    with tarfile.open(tar_path, "r") as t:
        for m in t:
            p=PurePosixPath(m.name)
            if p.is_absolute() or str(p)!=m.name or ".." in p.parts or not (m.isfile() or m.issym()):
                raise ValueError("invalid private checkpoint member")
            if m.name not in tracked:
                # An untracked file may block creation of a tracked directory.
                if any(parent.as_posix() in tracked for parent in p.parents if parent != PurePosixPath(".")):
                    conflicts += 1
                elif m.name in directories:
                    conflicts += 1
                continue
            mode, oid = tracked[m.name]
            if m.issym():
                data=os.fsencode(m.linkname)
                expected_mode="120000"
                blob=hashlib.sha1(f"blob {len(data)}\0".encode()+data).hexdigest()
            else:
                expected_mode="100755" if m.mode & 0o100 else "100644"
                h=hashlib.sha1(f"blob {m.size}\0".encode())
                with t.extractfile(m) as f:
                    for chunk in iter(lambda:f.read(1024*1024),b""):
                        h.update(chunk)
                blob=h.hexdigest()
            if (mode,oid)==(expected_mode,blob): duplicates+=1
            else: conflicts+=1
    return conflicts,duplicates


def conflicts_by_kind(root,index):
    kinds=Counter()
    cmd=run_git(root,index,"ls-files","-u","-z")
    if cmd.returncode:
        return {}
    names={os.fsdecode(line.split(b"\t",1)[1]) for line in cmd.stdout.split(b"\0") if b"\t" in line}
    for name in names:
        if name.startswith("data/transactions/"):
            group="transaction-custody"
        elif name.startswith("data/coverage/"):
            group="scanner-coverage"
        elif name.startswith("data/index/selected/"):
            group="curation"
        elif name.startswith(("data/index/","data/manifest","data/weekly.manifest")):
            group="derived-catalog"
        else:
            group="other"
        kinds[group]+=1
    return dict(kinds)


def replay(root, state, prior, remote, index_dir, *, three_way=False):
    raw=(state/"manifest.json").read_bytes()
    if hashlib.sha256(raw).hexdigest()!=prior["manifestSha256"]:
        raise ValueError("preservation manifest digest mismatch")
    doc=json.loads(raw)
    head=doc["localRevision"]
    if doc.get("archive")!=root.name or not SHA.fullmatch(head) or head!=prior["localRevision"] or not SHA.fullmatch(remote):
        raise ValueError("preservation identity mismatch")
    allowed={"index-entries.z","staged.patch","unstaged.patch","untracked.tar","local-only.bundle"}
    files=doc["artifactDigests"]
    if set(files) != allowed-({"local-only.bundle"} if not prior["localCommitsBundled"] else set()):
        raise ValueError("unexpected preservation manifest fields")
    for name,checksum in files.items():
        file=state/name
        if file.is_symlink() or digest(file)!=checksum:
            raise ValueError("preservation artifact digest mismatch")
    # Ensure there were no intervening changes after checkpoint (this is not
    # proof of a drained writer fence, which belongs to the production gate).
    now,index,staged,unstaged,names=snapshot(root)
    worktree_same=(now==head and index==(state/"index-entries.z").read_bytes() and
                   staged==(state/"staged.patch").read_bytes() and unstaged==(state/"unstaged.patch").read_bytes())
    with tarfile.open(state/"untracked.tar","r") as t:
        members={m.name:m for m in t}
        worktree_same &= sorted(members)==names
        if worktree_same:
            for name,m in members.items():
                p, _=checked_path(root,name)
                if m.issym():
                    worktree_same &= p.is_symlink() and p.readlink()==Path(m.linkname)
                elif m.isfile() and not p.is_symlink():
                    h=hashlib.sha256()
                    with t.extractfile(m) as f:
                        for chunk in iter(lambda:f.read(1024*1024),b""):h.update(chunk)
                    worktree_same &= h.hexdigest()==digest(p)
                else: worktree_same=False
    with tempfile.TemporaryDirectory(dir=index_dir) as tmp:
        idx=Path(tmp)/"index"
        candidate=remote
        if prior["localCommitsBundled"]:
            if run_git(root,idx,"bundle","verify",str(state/"local-only.bundle")).returncode:
                raise ValueError("unreadable local commit bundle")
            merged=run_git(root,idx,"merge-tree","--write-tree",remote,head)
            if merged.returncode:
                return {"status":"conflict","phase":"local-commits","worktreeSame":bool(worktree_same)}
            candidate=merged.stdout.decode("ascii").splitlines()[0]
            if not SHA.fullmatch(candidate):raise ValueError("invalid candidate tree")
        if run_git(root,idx,"read-tree",candidate).returncode:
            raise ValueError("unable to seed private index")
        for patch in ("staged.patch","unstaged.patch"):
            p=state/patch
            args = ("--3way",) if three_way else ()
            if p.stat().st_size and run_git(root,idx,"apply","--cached",*args,"--whitespace=nowarn",str(p)).returncode:
                return {"status":"conflict","phase":patch,"worktreeSame":bool(worktree_same),
                        "conflictKinds":conflicts_by_kind(root,idx)}
        ls=run_git(root,idx,"ls-files","-s","-z")
        if ls.returncode:
            raise ValueError("unable to inspect private candidate")
        files={}
        for line in ls.stdout.split(b"\0"):
            if line:
                info,name=line.split(b"\t",1)
                mode,oid,_=info.decode().split()
                files[os.fsdecode(name)]=(mode,oid)
        conflicts,duplicates=tar_overlaps(state/"untracked.tar",files)
        return {"status":"conflict" if conflicts else "replayed",
                "untrackedConflicts":conflicts,"untrackedIdentical":duplicates,
                "worktreeSame":bool(worktree_same)}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    for arg in ("preserved","state"):
        p.add_argument("--"+arg,type=Path,required=True)
    p.add_argument("--three-way",action="store_true")
    a=p.parse_args()
    for directory in (a.preserved,a.state):
        if not directory.is_dir() or directory.is_symlink() or directory.stat().st_mode & 0o077:
            raise SystemExit("private checkpoint directory required")
    debug=Path(__file__).resolve().parents[1]/"debug"
    def rows(filename,key):
        lines=(debug/filename).read_text().splitlines()
        if "CHISEL ARCHIVE STAGE EXIT CODE=0" not in lines:
            raise ValueError("required receipt not successful")
        return {r[key]:r for r in (json.loads(l) for l in lines if l.startswith("{")) if key in r}
    planned=rows("archive-v2-cutover-rehearsal-v1.ts","year")
    preserved=rows("archive-v2-preservation-v1.ts","archive")
    clean=0
    for year in range(2019,2028):
        name=f"chisel_{year}"
        root=ROOT/name
        result={"year":year}
        try:
            revision=planned[year]["publicRevision"]
            if public_tip(root,year)!=revision: result["status"]="stale-public-revision"
            else: result.update(replay(root,a.preserved/name,preserved[name],revision,a.state,three_way=a.three_way))
        except (OSError,ValueError,KeyError,TypeError,subprocess.SubprocessError) as exc:
            result.update(status="blocked",reason=type(exc).__name__)
        clean += result["status"]=="replayed"
        print(json.dumps(result,sort_keys=True),flush=True)
    print(json.dumps({"summary":"archive-v2-reconcile-rehearsal-v1","replayedYears":clean,
                      "writersPaused":False,"archivesPublished":False,
                      "untrackedFilesRestored":False,"threeWay":a.three_way},sort_keys=True),flush=True)
    return 0 if clean==9 else 2


if __name__=="__main__":
    raise SystemExit(main())
