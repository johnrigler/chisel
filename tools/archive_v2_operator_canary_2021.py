#!/usr/bin/env python3
"""Honor operator-stopped FileProxy and publish only the inspected 2021 draft."""
import argparse
import fcntl
import json
import os
from pathlib import Path
import stat
import subprocess
import sys

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2021 import main as activate_2021, offline_listener
from archive_v2_canary_2023_draft import canonical_state, need
from archive_v2_fileproxy_cutover_stop import own_private, seal_queue
from archive_v2_fileproxy_runtime_preflight import writer_inventory

def acquire(root,name):
    # Trusted owner-only directory, exact named locks, no replacing an inode.
    # Mode inherited from the operator's umask is immaterial here; external
    # users cannot traverse this directory. Check the identity after open.
    path=root/name
    fd=os.open(path,os.O_RDWR|os.O_CREAT|os.O_NOFOLLOW|os.O_CLOEXEC,0o600)
    try:
        s=os.fstat(fd)
        p=path.lstat()
        need(stat.S_ISREG(s.st_mode) and s.st_uid==os.getuid() and s.st_nlink==1 and
             (s.st_dev,s.st_ino)==(p.st_dev,p.st_ino),"private-writer-lock-identity-not-proven")
        try:fcntl.flock(fd,fcntl.LOCK_EX|fcntl.LOCK_NB)
        except BlockingIOError:raise ValueError("private-writer-busy") from None
        return fd
    except BaseException:
        os.close(fd)
        raise

def main(draft,state):
    state=canonical_state(state)
    # No stop signal, no start, no Apache config changes.
    need(offline_listener(),"operator-stop-not-observed")
    home=Path.home().resolve(strict=True)
    private=home/".config/fileproxy"
    own_private(private)
    live=(home/"mnt/fileProxy").resolve(strict=True)
    held=[]
    try:
        for name in ("mvc-candidates.lock","address-scan.lock"):
            held.append(acquire(private,name))
        need(offline_listener(),"operator-stop-not-observed")
        need(not any(writer_inventory(live/"fp.py",0).values()),"other-known-writer-still-running")
        outage=state/"operator-outage"
        outage.mkdir(mode=0o700)
        sealed=seal_queue(private,outage)
        print(json.dumps({"status":"operator-fileproxy-outage-observed-and-queues-sealed",
                          "privateQueueFiles":sealed,"fileProxyRestarted":False},sort_keys=True),flush=True)
        result=activate_2021(draft,outage,state,True)
        print(json.dumps(result,sort_keys=True),flush=True)
    finally:
        for fd in held:os.close(fd)

if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--draft",required=True,type=Path)
    p.add_argument("--state",required=True,type=Path)
    a=p.parse_args()
    try:
        main(a.draft,a.state)
    except (OSError,ValueError,KeyError,TypeError,AttributeError,subprocess.SubprocessError) as e:
        known={"operator-stop-not-observed","private-writer-lock-identity-not-proven","private-writer-busy",
               "other-known-writer-still-running","2021-public-revision-changed","2021-local-work-needs-preservation",
               "2021-local-commit-needs-preservation","2021-writer-currently-nonterminal",
               "2021-writer-disable-not-verified","2021-writer-did-not-drain",
               "2021-source-or-writer-changed-after-drain","2021-push-not-verified",
               "2021-manifest-needs-public-scope-review","2021-candidate-path-out-of-scope","2021-local-untracked-scope-drift",
               "2021-candidate-already-has-custody","2021-fresh-checkpoint-failed","2021-draft-proof-mismatch"}
        reason=str(e) if type(e) is ValueError and str(e) in known else type(e).__name__
        print(json.dumps({"status":"held-or-unverified","reason":reason,"restartAttempted":False,
                          "checkAnnualRefBeforeRetry":True},sort_keys=True),flush=True)
        raise SystemExit(2)
