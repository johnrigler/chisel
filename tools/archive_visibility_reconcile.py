#!/usr/bin/env python3
"""Compare registered local 2026 custody with current public Git tree.

Fetch only Git objects from canonical public origin; never merge, reset, stash,
publish, restart, read transaction payloads, or expose local paths.
"""
from collections import Counter
import json
import os
from pathlib import Path
import re
import subprocess
import sys
from archive_v2_pages import coordinates, strict_marker

URL = "https://github.com/johnrigler/chisel_2026.git"
SHA = re.compile(r"[a-f0-9]{40}")


def git(repo, *args, timeout=45, check=True):
    return subprocess.run(["git","-C",str(repo),*args],capture_output=True,check=check,timeout=timeout,
                          env={**os.environ,"GIT_TERMINAL_PROMPT":"0","GIT_OPTIONAL_LOCKS":"0"})


def tree(repo, revision):
    result = {}
    identities = set()
    strict_marker(git(repo,"show",revision+":archive-layout.json").stdout)
    for rec in git(repo,"ls-tree","-rz",revision,timeout=60).stdout.split(b"\0"):
        if not rec: continue
        meta, path = rec.split(b"\t",1)
        mode, kind, oid = meta.decode().split()
        path = path.decode()
        if path.startswith(("data/transactions/","ecash/")):
            raise ValueError("mixed-layout")
        c = coordinates(path)
        if not c or not c[2] or c[3] not in ("tx","json","meta.json"): continue
        if mode not in ("100644","100755") or kind!="blob":
            raise ValueError("unsafe-custody")
        result[path] = oid
        if c[3] != "meta.json": identities.add((c[0],c[2]))
    return result,identities


def compare(repo, local, public):
    if not SHA.fullmatch(local) or not SHA.fullmatch(public):
        raise ValueError("bad-revision")
    a,ai=tree(repo,local);b,bi=tree(repo,public)
    forward=git(repo,"merge-base","--is-ancestor",local,public,check=False).returncode
    reverse=git(repo,"merge-base","--is-ancestor",public,local,check=False).returncode
    if forward not in (0,1) or reverse not in (0,1):
        raise ValueError("ancestry-unavailable")
    dirty=git(repo,"status","--porcelain=v1","-z","--untracked-files=normal").stdout.split(b"\0")
    dirty_count=sum(bool(row) for row in dirty)
    overlaps=sum(a[p]!=b[p] for p in a.keys()&b.keys())
    return {"stage":"archive-visibility-reconcile","localRevision":local,"publicRevision":public,
            "fastForward":forward==0,"publicAncestorOfLocal":reverse==0,
            "localIdentities":len(ai),"publicIdentities":len(bi),
            "localOnlyByNetwork":dict(Counter(k[0] for k in ai-bi)),
            "publicOnlyByNetwork":dict(Counter(k[0] for k in bi-ai)),
            "localOnlyPaths":len(a.keys()-b.keys()),"publicOnlyPaths":len(b.keys()-a.keys()),
            "samePathDifferentBlob":overlaps,"dirtyStatusEntries":dirty_count,
            "rawReads":0,"providerRequests":0,"refsChanged":False}


def run():
    fp=(Path.home()/"mnt/fileProxy").resolve(strict=True); sys.path.insert(0,str(fp))
    from fileproxy.core import load_config,roots_from
    from fileproxy.archive_audit import archive_year
    from fileproxy.archive_paths import detect_layout
    matches=[base for name,base in roots_from(load_config()).items() if archive_year(name,base)=="2026"]
    if len(matches)!=1: raise ValueError("ambiguous-registration")
    repo=detect_layout(matches[0]).repo
    if git(repo,"branch","--show-current").stdout.strip()!=b"main": raise ValueError("local-not-main")
    origin=git(repo,"remote","get-url","origin").stdout.decode().strip()
    if origin not in (URL,URL.removesuffix(".git"),"git@github.com:johnrigler/chisel_2026.git","git@github.com:johnrigler/chisel_2026"):
        raise ValueError("wrong-origin")
    local=git(repo,"rev-parse","HEAD").stdout.decode().strip()
    public,ref=git(repo,"ls-remote","--exit-code",URL,"refs/heads/main",timeout=30).stdout.decode().split()
    if not SHA.fullmatch(public) or ref!="refs/heads/main":
        raise ValueError("public-ref-invalid")
    git(repo,"fetch","--no-tags","--no-write-fetch-head","--filter=blob:none",URL,public,timeout=220)
    if git(repo,"rev-parse","HEAD").stdout.decode().strip()!=local:
        raise ValueError("local-revision-changed")
    print(json.dumps(compare(repo,local,public),sort_keys=True),flush=True)


if __name__=="__main__":
    try:run()
    except (ValueError,OSError,subprocess.SubprocessError,KeyError) as e:
        print(json.dumps({"stage":"reconcile-blocked","reason":type(e).__name__}),flush=True)
        sys.exit(1)
