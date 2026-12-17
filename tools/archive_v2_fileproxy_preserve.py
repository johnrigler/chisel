#!/usr/bin/env python3
"""Privately preserve the dirty FileProxy checkout without stopping its service."""
import argparse
import json
import os
from pathlib import Path
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_preserve import capture, digest, git, snapshot

GATE="606e5f900207d32f45f85652bbcaa9b6701550d9"


def preserve(root,state):
    if root.name!="fileProxy" or state.is_symlink() or not state.is_dir() or state.stat().st_mode&0o077:
        raise ValueError("unexpected private checkpoint location")
    before=snapshot(root)
    info=capture(root,state,before[0])
    if before!=snapshot(root):
        raise ValueError("checkout changed during checkpoint")
    target=state/"fileProxy"
    bundle=target/"local-head.bundle"
    git(root,"bundle","create",str(bundle),"HEAD")
    git(root,"bundle","verify",str(bundle))
    if before!=snapshot(root):
        raise ValueError("checkout changed while sealing history")
    manifest=json.loads((target/"manifest.json").read_text())
    manifest["artifactDigests"]["local-head.bundle"]=digest(bundle)
    # Never expose the raw bundle, diff, file names, revision or its private digest.
    (target/"sealed-manifest.json").write_text(json.dumps(manifest,sort_keys=True)+"\n")
    frozen=json.loads((target/"sealed-manifest.json").read_text())
    if any(digest(target/name)!=h for name,h in frozen["artifactDigests"].items()):
        raise ValueError("private checkpoint digest verification failed")
    return {"status":"private-checkpoint-verified","trackedEditsPreserved":bool(before[2] or before[3]),
            "trackedPatchSections":int(bool(before[2]))+int(bool(before[3])),
            "untrackedFilesSaved":info["savedFiles"],"localHeadBundled":True,
            "reviewedGateAlreadyCheckedOut":before[0]==GATE,
            "needsRecheckAfterWriterDrain":True,"writerPaused":False,"productionChanges":False}


def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--state",required=True,type=Path)
    args=ap.parse_args()
    try:
        root=(Path.home()/"mnt/fileProxy").resolve(strict=True)
        print(json.dumps(preserve(root,args.state),sort_keys=True),flush=True)
    except (ValueError,OSError,subprocess.SubprocessError,KeyError) as err:
        print(json.dumps({"status":"blocked","reason":type(err).__name__,"productionChanges":False}),flush=True)
        return 2
    return 0


if __name__=="__main__":
    raise SystemExit(main())
