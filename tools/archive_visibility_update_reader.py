#!/usr/bin/env python3
"""Repin only the 2026 vendored annual renderer to reviewed Chisel release.

Use the existing archive core snapshot and independent V2 build; stage only
managed reader files in an alternate index. No raw data or active checkout
changes, no external blockchain requests, no new active archive tree.
"""
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile

import archive_core
from archive_visibility_reconcile import git, URL
from archive_visibility_fastforward import current_tip,assert_clean
from archive_visibility_publish_classified import git_tree

PIN="521b54034188f250f0c2e3f772e55dd2f6b9955e"
VERSION="2.11.16"
OLD="5892bc6b1af27d0f55695a7df645509e22dec000"
OLD_VERSION="2.10.50"
TOOLS=("tools/archive_browse.py","tools/archive_v2_pages.py","tools/archive_weekly.py","tools/test_archive_v2_pages.py")
PAGES=".github/workflows/pages.yml"
INDEXES=".github/workflows/archive-indexes.yml"


def snapshot(core,vendor):
    meta=archive_core.snapshot(core,PIN,vendor)
    if meta["version"]!=VERSION or meta["ref"]!=PIN:raise ValueError("core-pin-version-mismatch")
    for rel in TOOLS:
        p=vendor/rel;p.parent.mkdir(parents=True,exist_ok=True)
        p.write_bytes(git(core,"show",PIN+":"+rel).stdout)
    meta["sha256"]=archive_core.inventory(vendor)
    (vendor/"RELEASE.json").write_text(archive_core.dump(meta))
    archive_core.verify(vendor,{"ref":PIN,"version":VERSION,"mode":"vendored"})


def patch_pins(cfg,pages,indexes):
    old={"repository":"johnrigler/chisel","ref":OLD,"version":OLD_VERSION,"mode":"vendored"}
    if cfg.get("core")!=old or pages.count(OLD)!=1 or pages.count(OLD_VERSION)!=1 or indexes.count(OLD)!=1 or indexes.count(OLD_VERSION)!=1:
        raise ValueError("existing-pin-contract-drift")
    cfg["core"]={**old,"ref":PIN,"version":VERSION}
    pages=pages.replace(OLD,PIN).replace(OLD_VERSION,VERSION)
    old_command="python3 -B vendored/core/tools/test_archive_v2_pages.py -v"
    if pages.count(old_command)!=1:raise ValueError("pages-test-command-drift")
    pages=pages.replace(old_command,"python3 -B -m unittest discover -s vendored/core/tools -p test_archive_v2_pages.py -v")
    indexes=indexes.replace(OLD,PIN).replace(OLD_VERSION,VERSION)
    return { "archive.json":(json.dumps(cfg,indent=2)+"\n").encode(),
             PAGES:pages.encode(),INDEXES:indexes.encode()}


def run(core,state):
    fp=(Path.home()/"mnt/fileProxy").resolve(strict=True);sys.path.insert(0,str(fp))
    from fileproxy.core import load_config,roots_from
    from fileproxy.archive_audit import archive_year
    from fileproxy.archive_paths import detect_layout
    roots=[base for name,base in roots_from(load_config()).items() if archive_year(name,base)=="2026"]
    if len(roots)!=1:raise ValueError("ambiguous-root")
    repo=detect_layout(roots[0]).repo
    for opt in ((),("--push",)):
        origin=git(repo,"remote","get-url",*opt,"origin").stdout.decode().strip()
        if origin not in (URL,URL.removesuffix(".git"),"git@github.com:johnrigler/chisel_2026","git@github.com:johnrigler/chisel_2026.git"):
            raise ValueError("archive-origin-drift")
    if git(core,"merge-base","--is-ancestor",PIN,"HEAD",check=False).returncode:raise ValueError("reviewed-core-unavailable")
    public=current_tip(repo)
    git(repo,"fetch","--no-tags","--no-write-fetch-head",URL,public,timeout=180)
    # Exact existing verifier remains unchanged.
    if git(repo,"rev-parse",public+":archive_core.py").stdout.decode().strip()!="ee263f0f135433f4771a25ec5cb4bc581e99b6ab":
        raise ValueError("annual-core-verifier-drift")
    files=patch_pins(json.loads(git(repo,"show",public+":archive.json").stdout),
                     git(repo,"show",public+":"+PAGES).stdout.decode(),
                     git(repo,"show",public+":"+INDEXES).stdout.decode())
    with tempfile.TemporaryDirectory(prefix="archive-reader-release-",dir=state) as td:
        tmp=Path(td);vendor=tmp/"core";snapshot(core,vendor)
        test=subprocess.run(["python3","-B","-m","unittest","discover","-s",str(vendor/"tools"),"-p","test_archive_v2_pages.py","-v"],
                            capture_output=True,check=True,timeout=90)
        # Build the independent Pages site against exact public raw tree metadata.
        subprocess.run(["python3","-B","-I","-c",
            'import sys;from pathlib import Path;sys.path.insert(0,sys.argv[1]);from archive_v2_pages import build;build(Path(sys.argv[2]),Path(sys.argv[3]),"johnrigler/chisel_2026",sys.argv[4])',
            str(vendor/"tools"),str(repo),str(tmp/"site"),public],capture_output=True,check=True,timeout=120)
        published_html=(tmp/"site/index.html").read_text()
        if not all(x in published_html for x in ("chisel.content-guard.js","chisel.evm.decode.js","chisel.portal.html.js","chisel.youtube-player.js","chisel.vocaroo.js","chisel.archive.v2.js")):
            raise ValueError("shared-reader-assets-missing")
        tree_before=git_tree(repo,public,"core")
        env={**os.environ,"GIT_INDEX_FILE":str(tmp/"index"),"GIT_OPTIONAL_LOCKS":"0","GIT_TERMINAL_PROMPT":"0"}
        def g(*args,input=None):
            return subprocess.check_output(["git","-C",str(repo),*args],input=input,env=env,stderr=subprocess.DEVNULL,timeout=120).decode().strip()
        g("read-tree",public)
        desired={}
        for path in sorted(vendor.rglob("*")):
            if path.is_file():
                name="core/"+path.relative_to(vendor).as_posix()
                desired[name]=path.read_bytes()
        desired.update(files)
        for rel in sorted(set(tree_before)-set(desired)):
            g("update-index","--force-remove","--",rel)
        for rel,payload in desired.items():
            oid=hashlib.sha1(f"blob {len(payload)}\0".encode()+payload).hexdigest()
            if tree_before.get(rel)==oid:continue
            if g("hash-object","-w","--stdin",input=payload)!=oid:raise ValueError("managed-blob-mismatch")
            g("update-index","--add","--cacheinfo",f"100644,{oid},{rel}")
        commit=g("commit-tree",g("write-tree"),"-p",public,"-m","Upgrade annual archive shared reader to Chisel "+VERSION)
        diff=set(g("diff-tree","--no-commit-id","--name-only","-r",public,commit).splitlines())
        if not diff or any(not (p.startswith("core/") or p in files) for p in diff):
            raise ValueError("non-reader-publication-diff")
        if current_tip(repo)!=public:raise ValueError("public-main-advanced")
        git(repo,"push","--quiet","origin",commit+":refs/heads/main",timeout=100)
        live=current_tip(repo)
        if live!=commit:
            git(repo,"fetch","--no-tags","--no-write-fetch-head",URL,live,timeout=90)
            if git(repo,"merge-base","--is-ancestor",commit,live,check=False).returncode:
                raise ValueError("reader-publication-not-verified")
    print(json.dumps({"stage":"annual-reader-release-published","publicRevision":commit,"priorRevision":public,
                      "coreRef":PIN,"version":VERSION,"managedDiffPaths":len(diff),
                      "independentPagesBuild":True,"rawCustodyChanges":0,"providerRequests":0},sort_keys=True),flush=True)


if __name__=="__main__":
    try:run(Path(sys.argv[1]).resolve(strict=True),Path(sys.argv[2]).resolve(strict=True))
    except (OSError,ValueError,subprocess.SubprocessError,KeyError,TypeError) as e:
        reason=str(e) if type(e)==ValueError and re.fullmatch(r"[a-z-]{3,80}",str(e)) else type(e).__name__
        print(json.dumps({"stage":"annual-reader-release-blocked","reason":reason}),flush=True);sys.exit(1)
