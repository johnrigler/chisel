#!/usr/bin/env python3
"""Publish only the verified 2023 draft via an ordinary fast-forward."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import time

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_canary_2023_draft import OLD,ROOT,ANCHORPATH,canonical_state,need
from archive_v2_prepare import public_tip

REPO="johnrigler/chisel_2023"
URL="https://github.com/"+REPO+".git"
WORKFLOW=449390857
SHA=re.compile(r"[a-f0-9]{40}")
WRITER=f"repos/{REPO}/actions/workflows/{WORKFLOW}"
STATUSES=("queued","in_progress","waiting","pending","requested","action_required")

def cmd(argv,timeout=25,env=None,data=None):
    return subprocess.check_output(argv,env=env,input=data,stderr=subprocess.DEVNULL,timeout=timeout)

def gh_get(path):
    return json.loads(cmd(["gh","api","--method","GET",path]))

def workflow():
    d=gh_get(WRITER)
    need(d.get("id")==WORKFLOW and d.get("path")==".github/workflows/archive-indexes.yml","unknown-writer-identity")
    return d["state"]

def idle():
    for state in STATUSES:
        data=gh_get(f"{WRITER}/runs?status={state}&per_page=1")
        if int(data["total_count"]):
            return False
    return True

def offline_listener():
    return cmd(["ss","-H","-ltnp","sport = :47799"],timeout=6)==b""

def main(draft,outage,state,apply):
    state=canonical_state(state)
    draft=canonical_state(draft)
    outage=canonical_state(outage)
    # No inherited ref, index, SSH or Git environment may redirect the action.
    for k in os.environ:
        need(not k.startswith("GIT_") or k in ("GIT_CONFIG_NOSYSTEM","GIT_CONFIG_GLOBAL","GIT_NO_LAZY_FETCH","GIT_TERMINAL_PROMPT"),
             "unexpected-git-environment")
    source=(ROOT/"chisel_2023").resolve(strict=True)
    seal=outage/"post-stop-queue-seal.json"
    need(seal.is_file() and not seal.is_symlink() and seal.stat().st_size<4096,"fileproxy-outage-seal-missing")
    need(offline_listener(),"fileproxy-not-verified-offline")
    need(public_tip(source,2023)==OLD,"2023-public-revision-changed")
    previous=(ROOT/"chisel_2024").resolve(strict=True)
    need(public_tip(previous,2024)=="2c6260e30d1126fb1361146a0710800969961593","2024-prior-live-ref-drift")
    prior=(ROOT/"chisel_2025").resolve(strict=True)
    need(public_tip(prior,2025)=="1ba16e99828dde0b4fd3e92c7a04d15693888948","2025-prior-live-ref-drift")
    remote=cmd(["git","-C",str(source),"remote","get-url","--push","origin"]).decode().strip()
    need(remote in (URL,URL.removesuffix(".git"),"git@github.com:johnrigler/chisel_2023.git",
                    "git@github.com:johnrigler/chisel_2023","ssh://git@github.com/johnrigler/chisel_2023.git",
                    "ssh://git@github.com/johnrigler/chisel_2023"),"2023-push-remote-not-canonical")
    old_oid=cmd(["git","-C",str(source),"rev-parse","HEAD"]).decode().strip()
    def source_clean():
        return not cmd(["git","--no-optional-locks","-C",str(source),"status","--porcelain=v1","-z","--untracked-files=all"])
    need(source_clean(),"2023-local-work-needs-preservation")
    need(subprocess.run(["git","-C",str(source),"merge-base","--is-ancestor",old_oid,OLD],
             stdin=subprocess.DEVNULL,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=8).returncode==0,
             "2023-local-commit-needs-preservation")
    capsule=draft/"draft-identity.json"
    need(capsule.is_file() and not capsule.is_symlink() and capsule.stat().st_size<4096,"2023-draft-identity-missing")
    meta=json.loads(capsule.read_bytes())
    tree=meta["tree"]
    need(tree=="12707464c3ad164b9492c02261e9dbca6a60695c","draft-tree-differs-from-tested-2023")
    need(meta["source"]==OLD and bool(SHA.fullmatch(tree)) and meta["activationReady"] is False,"unexpected-2023-draft-identity")

    scratch_git=state/"push-scratch"
    scratch_git.mkdir(mode=0o700)
    env={**os.environ,"GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_NOSYSTEM":"1",
         "GIT_ALLOW_PROTOCOL":"https:ssh","GIT_SSH_COMMAND":"ssh -o BatchMode=yes","GIT_AUTHOR_NAME":"Chisel archive operations",
         "GIT_AUTHOR_EMAIL":"archive-ops@users.noreply.github.com","GIT_COMMITTER_NAME":"Chisel archive operations",
         "GIT_COMMITTER_EMAIL":"archive-ops@users.noreply.github.com"}
    def git(*a,data=None):
        return cmd(["git","-C",str(scratch_git),"-c","core.hooksPath=/dev/null",
                    "-c","credential.helper=","-c","credential.helper=!gh auth git-credential",*a],
                   env=env,timeout=50,data=data)
    git("init","--quiet")
    old_objects=Path(cmd(["git","-C",str(source),"rev-parse","--path-format=absolute","--git-path","objects"]).decode().strip())
    new_objects=draft/"objects"
    need(all(x.is_dir() and not x.is_symlink() and "\n" not in str(x) and ":" not in str(x)
             for x in (old_objects,new_objects)),"invalid-2023-object-alternates")
    (scratch_git/".git/objects/info/alternates").write_text(f"{old_objects}\n{new_objects}\n")
    need(git("rev-parse",f"{tree}:{ANCHORPATH}").decode().strip()=="ea305b6b8acc614816b903cf5e1771315874c8f7",
         "2023-canary-sample-mismatch")
    from archive_v2_pages import MARKER,strict_marker
    strict_marker(git("show",f"{tree}:{MARKER}"))
    writer=git("show",f"{tree}:.github/workflows/archive-indexes.yml")
    need(writer==Path(__file__).resolve().with_name("archive_v2_2023_writer.yml").read_bytes(),"2023-draft-writer-not-reviewed")
    v1_tree=git("rev-parse",OLD+"^{tree}").decode().strip()
    delta=git("diff-tree","-r","--name-only","--no-renames","-z",v1_tree,tree)
    names={p.decode() for p in delta.split(b"\0") if p}
    need({MARKER,"archive.json","refresh_v2_custody.py","archive_layout.py",
          ".github/workflows/pages.yml",".github/workflows/archive-indexes.yml",ANCHORPATH} <= names,
         "2023-candidate-delta-incomplete")
    allowed=re.compile(r"(?:archive-layout\.json|archive\.json|archive_layout\.py|refresh_v2_custody\.py|build_archive\.py|"
        r"\.github/workflows/(?:pages|archive-indexes)\.yml|data/(?:index\.html|weekly\.manifest\.json|"
        r"index/(?:portal\.index\.json|custody/(?:[0-9a-f]{2}|manifest)\.json|"
        r"weekly/(?:2023-W[0-9]{2}|2022-W52)/(?:all|evm)-[0-9]{4}-[0-9a-f]{16}\.json)|"
        r"transactions/(?:index\.html|evm/(?:(?:[0-9]+/)*(?:index\.html|[0-9a-f]{64}\.json)|137/gomez-0x5a2220d56f56/(?:index\.html|00f4c59e35faf3424ebc9790f8c08457d3ef45d11dbef183ca38319cdec74557\.json))))|"
        r"evm/137/[0-9]+/[0-9]+/[0-9a-f]{64}\.json)")
    need(len(names)==1262 and all(allowed.fullmatch(x) for x in names),"2023-candidate-path-out-of-scope")
    original=workflow()
    need(original in ("active","disabled_manually","disabled_inactivity"),"2023-writer-state-unknown")
    need(idle(),"2023-writer-currently-nonterminal")
    if not apply:
        return {"status":"2023-ready-for-narrow-activation","localClean":True,"writerState":original,
                "reviewedTree":True,"fileProxyOffline":True,"annualRefsChanged":False}

    record=state/"transition.json"
    def log(status,commit=None):
        with record.open("a",encoding="utf-8") as o:
            json.dump({"status":status,"source":OLD,"tree":tree,"originalWriter":original,"commit":commit},o)
            o.write("\n");o.flush();os.fsync(o.fileno())

    log("checked-existing-state")
    changed=False
    possible_publish=False
    try:
        if original=="active":
            log("disabling-only-2023-index-writer")
            cmd(["gh","api","--method","PUT",WRITER+"/disable"])
            changed=True
            need(workflow()=="disabled_manually","2023-writer-disable-not-verified")
        need(idle(),"2023-writer-did-not-drain")
        time.sleep(12)
        need(idle() and offline_listener() and public_tip(source,2023)==OLD and source_clean(),
             "2023-source-or-writer-changed-after-drain")
        if changed:need(workflow()=="disabled_manually","2023-writer-resumed-unexpectedly")
        commit=git("commit-tree",tree,"-p",OLD,"-m","Activate the verified 2023 Archive V2 layout").decode().strip()
        need(bool(SHA.fullmatch(commit)),"unexpected-2023-commit-id")
        possible_publish=True
        log("attempting-normal-fast-forward",commit)
        git("push",remote,f"{commit}:refs/heads/main")
        need(public_tip(source,2023)==commit,"2023-push-not-verified")
        log("pushed-writer-still-held",commit)
        return {"status":"2023-layout-published-awaiting-live-verification",
                "sourceRevision":OLD,"annualRevision":commit,"fileProxyOffline":True,
                "annualWriterHeld":True,"pagesDeploymentVerified":False}
    finally:
        # Never re-enable anything after an ambiguous push. If we never
        # attempted publication, restore only the originally-active exact writer.
        if changed and not possible_publish:
            if public_tip(source,2023)==OLD and workflow()=="disabled_manually":
                cmd(["gh","api","--method","PUT",WRITER+"/enable"])
                need(workflow()=="active","2023-writer-original-state-not-restored")
                log("pre-publication-writer-restored")

if __name__=="__main__":
    a=argparse.ArgumentParser(description=__doc__)
    a.add_argument("--draft",type=Path,required=True)
    a.add_argument("--outage",type=Path,required=True)
    a.add_argument("--state",type=Path,required=True)
    a.add_argument("--apply",action="store_true")
    z=a.parse_args()
    try:
        print(json.dumps(main(z.draft,z.outage,z.state,z.apply),sort_keys=True),flush=True)
    except (OSError,ValueError,TypeError,KeyError,subprocess.SubprocessError) as e:
        known={"fileproxy-outage-seal-missing","fileproxy-not-verified-offline","2023-public-revision-changed",
               "2023-local-work-needs-preservation","2023-local-commit-needs-preservation","2023-candidate-path-out-of-scope",
               "2023-writer-currently-nonterminal","2023-writer-disable-not-verified","2023-writer-did-not-drain",
               "2023-source-or-writer-changed-after-drain","2023-push-not-verified","2023-writer-original-state-not-restored"}
        reason=str(e) if type(e) is ValueError and str(e) in known else type(e).__name__
        print(json.dumps({"status":"held-or-unverified","reason":reason,
                         "checkAnnualRefBeforeRetry":True},sort_keys=True),flush=True)
        raise SystemExit(2)
