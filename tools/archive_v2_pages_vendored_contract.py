#!/usr/bin/env python3
"""Verify exact vendored core contract indicators, without running any sealed command."""
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))

ALLOWED_BLOBS={
"ee263f0f135433f4771a25ec5cb4bc581e99b6ab","6ce6a7984ec6756ee63dfaadbb9058de334166ca",
"78460061cd7c13a8e1b994920ac6558a34da5e0a","7297fe82e53d155edb99d649144bf44aa8d6cba6"}
COMMAND=re.compile(r"python3[ \t]+(?:\./)?archive_core\.py[ \t]+verify[ \t]+(?:\./)?core[ \t]+(?:\./)?archive\.json")

def bounded(root, *parts):
    p=root
    for name in parts:
        p=p/name
        if p.is_symlink(): raise ValueError("unreviewed link")
    fd=os.open(p,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
    with os.fdopen(fd,"rb") as f:
        s=os.fstat(f.fileno())
        if not stat.S_ISREG(s.st_mode) or s.st_size>262144: raise ValueError("unreviewed file")
        result=f.read(262145)
        if len(result)>262144: raise ValueError("size limit")
        return result

def git_blob(data):
    return hashlib.sha1(b"blob "+str(len(data)).encode()+b"\0"+data).hexdigest()

def read_json(raw):
    def pairs(seq):
        d={}
        for k,v in seq:
            if k in d: raise ValueError("duplicate key")
            d[k]=v
        return d
    return json.loads(raw,object_pairs_hook=pairs)

def classify(text,local):
    exact=isinstance(text,str) and len(text)<1024 and bool(COMMAND.fullmatch(text.strip()))
    out={"exactKnownVendoredVerifier":exact,"localHelperMatchesReviewedBlob":False,
         "manifestRequestsVendored":False,"manifestAndReleaseAgree":False,
         "vendoredTreeValidated":False,"parityProven":False}
    if not exact: return out
    try:
        out["localHelperMatchesReviewedBlob"]=git_blob(bounded(local,"archive_core.py")) in ALLOWED_BLOBS
        cfg=read_json(bounded(local,"archive.json"))["core"]
        out["manifestRequestsVendored"]=cfg.get("mode")=="vendored"
        release=read_json(bounded(local,"core","RELEASE.json"))
        ref,version=cfg.get("ref"),cfg.get("version")
        out["manifestAndReleaseAgree"]=bool(out["manifestRequestsVendored"] and
            release.get("schema")=="chisel-reader-snapshot-v1" and isinstance(ref,str) and
            re.fullmatch(r"[0-9a-f]{40}",ref) and isinstance(version,str) and
            re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+",version) and
            ref==release.get("ref") and version==release.get("version"))
    except (OSError,ValueError,KeyError,AttributeError,RecursionError):
        pass
    return out

def main():
    import argparse
    from archive_v2_pages_manifest_candidates import checked_dir, shape, CONFLICT_YEARS
    import archive_v2_pages_manifest_candidates as prior
    import yaml
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--preview",required=True,type=Path)
    p.add_argument("--mount",required=True,type=Path)
    a=p.parse_args()
    checked_dir(a.preview)
    mount=a.mount.resolve(strict=True)
    count=0
    for year in sorted(CONFLICT_YEARS):
        local=mount/f"chisel_{year}"
        if not local.is_dir() or local.is_symlink():
            report={"status":"private-checkout-unavailable","parityProven":False}
        else:
            try:
                prior.recognize_added_shell=lambda text: classify(text,local)
                report=shape(a.preview/f"chisel_{year}",yaml)
                count+=1
            except (OSError,ValueError,KeyError,AttributeError,TypeError,yaml.YAMLError):
                report={"status":"private-step-unavailable","parityProven":False}
        print(json.dumps({"year":year,**report},sort_keys=True),flush=True)
    print(json.dumps({"checked":count,"oldShellExecuted":False,"published":False,
                      "summary":"archive-v2-pages-vendored-contract-v1"},sort_keys=True))
    return 0 if count==len(CONFLICT_YEARS) else 2
if __name__=="__main__": raise SystemExit(main())
