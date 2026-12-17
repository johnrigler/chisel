#!/usr/bin/env python3
"""Proof-only FileProxy checkpoint replay; private scratch and no refs."""
import argparse, json, os, re, subprocess, tempfile, sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_preserve import digest
from archive_v2_reconcile_rehearsal import tar_overlaps

GATE = "606e5f900207d32f45f85652bbcaa9b6701550d9"
FILES = {"index-entries.z","staged.patch","unstaged.patch","untracked.tar","local-head.bundle"}

def replay(checkpoint, candidate, parent, pin=GATE):
    for p in (checkpoint, parent):
        if p.is_symlink() or not p.is_dir() or p.stat().st_uid != os.getuid() or p.stat().st_mode & 0o077:
            raise ValueError("private-directory-required")
    sealed = checkpoint/"sealed-manifest.json"
    if sealed.is_symlink() or not sealed.is_file() or sealed.stat().st_size > 65536:
        raise ValueError("invalid-seal")
    meta=json.loads(sealed.read_bytes())
    if set(meta["artifactDigests"]) != FILES or meta["archive"] != "fileProxy":
        raise ValueError("invalid-seal")
    for name,h in meta["artifactDigests"].items():
        p=checkpoint/name
        if p.is_symlink() or not p.is_file() or digest(p)!=h:
            raise ValueError("invalid-checkpoint-digest")
    head=meta["localRevision"]
    if not all(re.fullmatch("[0-9a-f]{40}", x) for x in (head,pin)):
        raise ValueError("invalid-revision")
    with tempfile.TemporaryDirectory(dir=parent) as tmp:
        scratch=Path(tmp)
        env={"PATH":"/usr/bin:/bin","HOME":str(scratch),"GIT_CONFIG_GLOBAL":"/dev/null",
             "GIT_CONFIG_NOSYSTEM":"1","GIT_NO_LAZY_FETCH":"1","GIT_TERMINAL_PROMPT":"0"}
        def git(*args,index=None,stdin=None):
            e=dict(env)
            if index: e["GIT_INDEX_FILE"]=str(scratch/index)
            return subprocess.check_output(["git","-c","core.hooksPath=/dev/null","-C",tmp,*args],
                                            env=e,input=stdin,stderr=subprocess.DEVNULL,timeout=180)
        git("init","--bare","--quiet")
        bundle=str(checkpoint/"local-head.bundle")
        git("bundle","verify",bundle)
        if git("bundle","list-heads",bundle).split() != [head.encode(),b"HEAD"]:
            raise ValueError("unexpected-bundle-heads")
        git("bundle","unbundle",bundle)
        git("-c","protocol.file.allow=always","fetch","--no-write-fetch-head","--no-tags",
            "--no-auto-maintenance","--no-recurse-submodules",str(candidate),pin)
        base=git("merge-base",head,pin).decode().strip()
        if not re.fullmatch("[0-9a-f]{40}",base):
            raise ValueError("no-single-merge-base")
        def diff(a,b,names=False):
            args=("--name-only","-z") if names else ("--binary","--full-index")
            return git("diff","--no-ext-diff","--no-textconv","--no-renames",*args,a,b,"--")
        def apply(idx,data):
            if data: git("apply","--cached","--whitespace=nowarn","-",index=idx,stdin=data)
        sp=(checkpoint/"staged.patch").read_bytes()
        up=(checkpoint/"unstaged.patch").read_bytes()
        git("read-tree",head,index="original")
        apply("original",sp)
        if git("ls-files","-s","-z",index="original") != (checkpoint/"index-entries.z").read_bytes():
            raise ValueError("staged-index-mismatch")
        staged=git("write-tree",index="original").decode().strip()
        apply("original",up)
        full=git("write-tree",index="original").decode().strip()
        names=lambda a,b: set(filter(None,diff(a,b,True).split(b"\0")))
        changed=names(base,pin)
        local=names(base,head)|names(head,staged)|names(staged,full)
        def overlaps(path, others):
            return any(path==o or path.startswith(o+b"/") or o.startswith(path+b"/") for o in others)
        overlap=sum(overlaps(p,changed) for p in local)
        if overlap:
            return {"status":"blocked","reason":"direct-tracked-overlap","overlapCount":overlap}
        git("read-tree",pin,index="candidate")
        for patch in (diff(base,head),sp,up):
            apply("candidate",patch)
        tracked={}
        for row in git("ls-files","-s","-z",index="candidate").split(b"\0"):
            if row:
                meta_,name=row.split(b"\t",1)
                mode,oid,stage=meta_.decode().split()
                if stage!="0": raise ValueError("unmerged-candidate")
                tracked[os.fsdecode(name)]=(mode,oid)
        conflicts,duplicates=tar_overlaps(checkpoint/"untracked.tar",tracked)
        if conflicts or duplicates:
            return {"status":"blocked","reason":"untracked-collides","conflicts":conflicts,"identical":duplicates}
        git("write-tree",index="candidate")
        if git("for-each-ref"):
            raise ValueError("unexpected-scratch-refs")
        return {"status":"scratch-tracked-replay-verified","untrackedExtractionPerformed":False,
                "productionChanges":False,"preservationRecheckRequiredAfterWriterDrain":True}

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for n in ("checkpoint","candidate","scratch-parent"):
        p.add_argument("--"+n,required=True,type=Path)
    a=p.parse_args()
    try:
        r=replay(a.checkpoint.resolve(),a.candidate.resolve(),a.scratch_parent.resolve())
    except (ValueError,KeyError,OSError,subprocess.SubprocessError) as exc:
        r={"status":"blocked","reason":type(exc).__name__,"productionChanges":False}
    print(json.dumps(r,sort_keys=True))
    raise SystemExit(2 if r["status"]=="blocked" else 0)