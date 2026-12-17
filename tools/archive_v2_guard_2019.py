#!/usr/bin/env python3
"""Read-only readiness evidence for the exact 2019 publish candidate, no controls changed."""
import argparse
import contextlib
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
import tarfile

sys.path.insert(0, str(Path(__file__).resolve().parent))
from archive_v2_classify_2022 import digest, git, private, require
from archive_v2_preserve import checked_path, snapshot
from archive_v2_fileproxy_cutover_stop import seal_queue
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_prepare import public_tip

OLD="9c7f3d282c24b432f0b481839de59e9e1a349a5c"
LOCAL="6cd87a0caa1e0317d638cb2a0adc76203304e317"
TREE="666019c9103b5815a1609b3524afebebb0ebaacd"
T_SHA="561355fab956772b3b479892a69f2d0f43cf4a49db74f7c5d2a37dcc5e61f92e"
PROMOTION="1f6f71cea911def836ef65b4f0385ab04a8a653b"
SEAL="4635a265e29bdac6255b933b2b7a0a542c92b8c2159b1bbecb0fe25ed37d04b4"
WRITERS={449390796:".github/workflows/archive-indexes.yml",449390856:".github/workflows/refresh-weekly.yml"}
PRIOR={2020:"144c33e45ca8e7641aa8265376779546d928e6c8",2021:"3d422ab15aa87aaece298866bc268e99fec71b4d",
       2023:"856272bbae4975aa903934da6fa5a315759b6546",2024:"2c6260e30d1126fb1361146a0710800969961593",
       2025:"1ba16e99828dde0b4fd3e92c7a04d15693888948",2027:"a2ab82c9999db58e68ebe41dd2df48337cb9abb9"}
NONTERMINAL=("queued","in_progress","waiting","pending","requested","action_required")

def call(argv):
    return subprocess.check_output(argv,stderr=subprocess.DEVNULL,timeout=25)
def gh(path):
    return json.loads(call(["gh","api","--method","GET",path]))
def offline():
    return call(["ss","-H","-ltnp","sport = :47799"])==b""

@contextlib.contextmanager
def locks(root):
    held=[]
    try:
        for name in ("mvc-candidates.lock","address-scan.lock"):
            p=root/name
            fd=os.open(p,os.O_RDWR|os.O_NOFOLLOW|os.O_CLOEXEC)
            held.append(fd)
            a=os.fstat(fd);b=p.lstat()
            require(stat.S_ISREG(a.st_mode) and a.st_uid==os.getuid() and a.st_nlink==1
                    and (a.st_dev,a.st_ino)==(b.st_dev,b.st_ino),"writer-lock-identity")
            try:fcntl.flock(fd,fcntl.LOCK_EX|fcntl.LOCK_NB)
            except BlockingIOError as e:raise ValueError("writer-lock-busy") from e
        yield
    finally:
        for f in held:os.close(f)

def verify_local(source,sealed):
    manifest=sealed/"manifest.json"
    require(digest(manifest)==SEAL,"preservation-seal-drift")
    metadata=json.loads(manifest.read_bytes())
    require(metadata["archive"]=="chisel_2019" and metadata["localRevision"]==LOCAL and
            metadata["base"] is None and metadata["fileCount"]==118,"preservation-envelope-drift")
    artifacts=metadata["artifactDigests"]
    require(set(artifacts)=={"index-entries.z","staged.patch","unstaged.patch","untracked.tar"},"unexpected-sealed-artifacts")
    before=snapshot(source)
    rev,index,staged,unstaged,names=before
    require(rev==LOCAL and len(names)==118,"local-archive-shape-changed")
    for name,raw in (("index-entries.z",index),("staged.patch",staged),("unstaged.patch",unstaged)):
        require(hashlib.sha256(raw).hexdigest()==artifacts[name],"local-tracked-state-changed")
    tar=sealed/"untracked.tar"
    require(digest(tar)==artifacts[tar.name],"sealed-untracked-bytes-changed")
    seen=set()
    with tarfile.open(tar,"r:") as archive:
        for item in archive:
            require(item.name not in seen and item.name in names,"private-untracked-inventory-drift")
            seen.add(item.name)
            p,info=checked_path(source,item.name)
            current=p.lstat()
            if item.issym():
                require(stat.S_ISLNK(current.st_mode) and os.readlink(p)==item.linkname,"local-link-text-changed")
            else:
                require(item.isfile() and stat.S_ISREG(current.st_mode) and current.st_size==item.size
                        and bool(current.st_mode&0o111)==bool(item.mode&0o111),"local-untracked-mode-changed")
                fd=os.open(p,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
                with os.fdopen(fd,"rb") as live, archive.extractfile(item) as backup:
                    require((os.fstat(live.fileno()).st_ino,os.fstat(live.fileno()).st_dev)==
                            (current.st_ino,current.st_dev),"untracked-file-replaced")
                    require(hashlib.file_digest(live,"sha256").digest()==hashlib.file_digest(backup,"sha256").digest(),
                            "local-untracked-bytes-changed")
            require(checked_path(source,item.name)[1]==info,"local-untracked-changed-during-read")
    require(seen==set(names) and snapshot(source)==before and digest(manifest)==SEAL and
            digest(tar)==artifacts[tar.name],"local-preservation-changed-during-read")
    return before

def main(a):
    state=a.state.resolve(strict=True);draft=a.draft.resolve(strict=True);sealed=a.sealed.resolve(strict=True)
    for p in (state,draft,sealed):private(p)
    require(not state.is_relative_to(draft) and not state.is_relative_to(sealed),"private-workspace-overlap")
    home=Path.home().resolve(strict=True)
    mount=(home/"mnt").resolve(strict=True)
    source=(mount/"chisel_2019").resolve(strict=True)
    live=(mount/"fileProxy").resolve(strict=True)
    eq_home=home/".config/fileproxy";private(eq_home)
    require(eq_home.resolve()==eq_home,"untrusted-queue-directory")
    require(offline(),"operator-stop-not-observed")
    p=draft/"promotion-verification.json"
    require(p.is_file() and not p.is_symlink() and p.stat().st_size<8192,"draft-proof-missing")
    proof=json.loads(p.read_bytes())
    require(proof["source"]==OLD and proof["tree"]==TREE and proof["treeManifestSha256"]==T_SHA and
            proof["promotionBlob"]==PROMOTION and proof["promotionRecords"]==10717 and
            all(proof[x] is True for x in ("actualRendererParity","actualWriterParity","nodeProofInputsUnchanged","privateMetadataIdentityOnly")) and
            proof["published"] is False,"draft-proof-drift")
    require(git(draft/"objects","rev-parse",TREE+"^{tree}").decode().strip()==TREE,"private-candidate-drift")
    require(public_tip(source,2019)==OLD,"current-annual-public-drift")
    for year,head in PRIOR.items():
        require(public_tip((mount/f"chisel_{year}").resolve(strict=True),year)==head,"prior-live-cutover-drift")
    states={}
    for w,p in WRITERS.items():
        url=f"repos/johnrigler/chisel_2019/actions/workflows/{w}"
        row=gh(url)
        require(row["id"]==w and row["path"]==p and row["state"] in ("active","disabled_manually","disabled_inactivity"),
                "annual-writer-identity-not-proven")
        states[str(w)]=row["state"]
        for run in NONTERMINAL:
            require(gh(url+f"/runs?status={run}&per_page=1")["total_count"]==0,"annual-writer-not-idle")
    with locks(eq_home):
        require(offline() and not any(writer_inventory(live/"fp.py",0).values()),"fileproxy-or-scanner-not-idle")
        qa=state/"queue-a";qb=state/"queue-b"
        qa.mkdir(mode=0o700);qb.mkdir(mode=0o700)
        count=seal_queue(eq_home,qa)
        before=verify_local(source,sealed)
        require(offline() and not any(writer_inventory(live/"fp.py",0).values()),"runtime-drift")
        require(seal_queue(eq_home,qb)==count and
                (qa/"post-stop-queue-seal.json").read_bytes()==(qb/"post-stop-queue-seal.json").read_bytes(),"queue-changed")
        require(snapshot(source)==before and public_tip(source,2019)==OLD,"current-archive-drift")
    return {"status":"read-only-2019-live-guards-verified","sourceRevision":OLD,"tree":TREE,
            "annualWriters":states,"bothWritersIdle":True,"fileProxyOffline":True,"queueFilesStable":count,
            "knownLocalWritersInactive":True,"trackedAndUntrackedSealBytesMatch":True,"privateUntrackedCount":118,
            "priorLiveAnnualPins":6,"remoteMutation":False,"activationReady":False,"published":False}

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for name in ("draft","sealed","state"):p.add_argument("--"+name,required=True,type=Path)
    try:print(json.dumps(main(p.parse_args()),sort_keys=True),flush=True)
    except (OSError,ValueError,KeyError,TypeError,subprocess.SubprocessError) as e:
        label=str(e) if type(e) is ValueError and re.fullmatch("[a-z-]{2,55}",str(e)) else type(e).__name__
        print(json.dumps({"status":"read-only-2019-live-guards-held","reason":label,"published":False}),flush=True)
        raise SystemExit(2)
