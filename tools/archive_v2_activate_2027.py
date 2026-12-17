#!/usr/bin/env python3
"""Publish only the verified 2027 draft via an ordinary fast-forward."""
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
from archive_v2_canary_2027_full_candidate import BASE as OLD, DERIVED, status as porcelain
from archive_v2_canary_2023_draft import ROOT,canonical_state,need
from archive_v2_preserve import capture as seal_local, snapshot
from archive_v2_empty_cohort_vendor_graft import jload,PIN,VERSION
from archive_v2_pages import MARKER,strict_marker,inventory
from archive_v2_prepare import public_tip

REPO="johnrigler/chisel_2027"
URL="https://github.com/"+REPO+".git"
WORKFLOW=449390964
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
    source=(ROOT/"chisel_2027").resolve(strict=True)
    seal=outage/"post-stop-queue-seal.json"
    need(seal.is_file() and not seal.is_symlink() and seal.stat().st_size<4096,"fileproxy-outage-seal-missing")
    need(offline_listener(),"fileproxy-not-verified-offline")
    need(public_tip(source,2027)==OLD,"2027-public-revision-changed")
    previous_21=(ROOT/"chisel_2021").resolve(strict=True)
    need(public_tip(previous_21,2021)=="3d422ab15aa87aaece298866bc268e99fec71b4d","2021-prior-live-ref-drift")
    previous_20=(ROOT/"chisel_2020").resolve(strict=True)
    need(public_tip(previous_20,2020)=="144c33e45ca8e7641aa8265376779546d928e6c8","2020-prior-live-ref-drift")
    previous_23=(ROOT/"chisel_2023").resolve(strict=True)
    need(public_tip(previous_23,2023)=="856272bbae4975aa903934da6fa5a315759b6546","2023-prior-live-ref-drift")
    previous=(ROOT/"chisel_2024").resolve(strict=True)
    need(public_tip(previous,2024)=="2c6260e30d1126fb1361146a0710800969961593","2024-prior-live-ref-drift")
    prior=(ROOT/"chisel_2025").resolve(strict=True)
    need(public_tip(prior,2025)=="1ba16e99828dde0b4fd3e92c7a04d15693888948","2025-prior-live-ref-drift")
    remote=cmd(["git","-C",str(source),"remote","get-url","--push","origin"]).decode().strip()
    need(remote in (URL,URL.removesuffix(".git"),"git@github.com:johnrigler/chisel_2027.git",
                    "git@github.com:johnrigler/chisel_2027","ssh://git@github.com/johnrigler/chisel_2027.git",
                    "ssh://git@github.com/johnrigler/chisel_2027"),"2027-push-remote-not-canonical")
    before=snapshot(source)
    old_oid=before[0]
    source_rows=[r for r in porcelain(source).split(b"\0") if r]
    reviewed={"archive.json","archive_core.py","build_archive.py",".github/workflows/pages.yml"}
    need(len(source_rows)==118 and all(os.fsdecode(r[3:]) in reviewed or r[3:].startswith(b"core/") for r in source_rows),
         "2027-local-work-needs-preservation")
    need(all(n in reviewed or n.startswith("core/") for n in before[-1]),"2027-local-untracked-scope-drift")
    need(subprocess.run(["git","-C",str(source),"merge-base","--is-ancestor",old_oid,OLD],
             stdin=subprocess.DEVNULL,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=8).returncode==0,
             "2027-local-commit-needs-preservation")
    capsule=draft/"draft-identity.json"
    need(capsule.is_file() and not capsule.is_symlink() and capsule.stat().st_size<4096,"2027-draft-identity-missing")
    meta=jload(capsule.read_bytes())
    tree="a8d74f0ebe51ff931e8cae41cf3e5125dee3d2c1"
    candidate="7e54f0c6f6fe279a6b311208cd196419b14d30b0"
    need(meta.get("tree")==tree and meta.get("privateCommit")==candidate and meta.get("base")==OLD
         and meta.get("published") is False and meta.get("writerIdempotent") is True
         and meta.get("writerWhitelisted") is True and meta.get("sealedManifestMerged") is True
         and meta.get("localHeadAncestorOfFrozenBase") is True and meta.get("localChangedPaths")==118
         and meta.get("localChangedPathsOutsideReviewedConfig")==0,"2027-draft-proof-mismatch")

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
    new_objects=draft/"chisel_2027"/".git"/"objects"
    need(all(x.is_dir() and not x.is_symlink() and "\n" not in str(x) and ":" not in str(x)
             for x in (old_objects,new_objects)),"invalid-2027-object-alternates")
    (scratch_git/".git/objects/info/alternates").write_text(f"{old_objects}\n{new_objects}\n")
    need(git("rev-parse",candidate+"^{tree}").decode().strip()==tree,"2027-candidate-tree-mismatch")
    strict_marker(git("show",f"{tree}:{MARKER}"))
    public=jload(git("show",f"{OLD}:archive.json"))
    public["core"]={"repository":"johnrigler/chisel","ref":PIN,"version":VERSION,"mode":"vendored"}
    public["catalog"]["transactions"]="./"
    # Strong public-data boundary: no new private field or value may be exported.
    need(jload(git("show",f"{tree}:archive.json"))==public,"2027-manifest-needs-public-scope-review")
    for path,basename in ((".github/workflows/archive-indexes.yml","archive_v2_2027_writer.yml"),
                          (".github/workflows/pages.yml","archive_v2_2027_pages.yml")):
        need(git("show",f"{tree}:{path}")==Path(__file__).resolve().with_name(basename).read_bytes(),
             "2027-draft-workflow-not-reviewed")
    entries=[]
    for raw in git("ls-tree","-r","-z",tree).split(b"\0"):
        if raw:
            mode_path,name=raw.split(b"\t",1)
            entries.append((mode_path.split()[0].decode(),name.decode()))
    networks,custody=inventory(entries)
    need(not networks and not custody,"2027-candidate-already-has-custody")
    empty="data/transactions/index.html"
    names={p.decode() for p in git("diff-tree","-r","--name-only","--no-renames","-z",OLD+"^{tree}",tree).split(b"\0") if p}
    anchors={MARKER,"archive.json","archive_core.py","archive_layout.py","refresh_v2_custody.py","build_archive.py",
             "data/index.html",empty,".github/workflows/pages.yml",".github/workflows/archive-indexes.yml"}
    need(anchors<=names and all(n in anchors or n.startswith("core/") or DERIVED.fullmatch(n.encode())
         for n in names),"2027-candidate-path-out-of-scope")
    need(git("rev-parse",f"{OLD}:{empty}").decode().strip()=="16121e71d158800b98da95f5430e1f9f07485028",
         "2027-empty-placeholder-baseline-drift")
    need(not any(n in names for n in ("data/manifest.json",".gitignore")),"2027-unreviewed-main-change")
    need(all(m in ("100644","100755") for m,n in entries if n in names),"2027-added-file-mode")
    print(json.dumps({"status":"2027-draft-scope-proved","changedPaths":len(names),"publicationManifestOnlyPublicFields":True}),flush=True)
    original=workflow()
    need(original in ("active","disabled_manually","disabled_inactivity"),"2027-writer-state-unknown")
    need(idle(),"2027-writer-currently-nonterminal")
    if not apply:
        return {"status":"2027-ready-for-narrow-activation","localScopeReviewed":True,"writerState":original,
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
            log("disabling-only-2027-index-writer")
            cmd(["gh","api","--method","PUT",WRITER+"/disable"])
            changed=True
            need(workflow()=="disabled_manually","2027-writer-disable-not-verified")
        need(idle(),"2027-writer-did-not-drain")
        time.sleep(12)
        need(idle() and offline_listener() and public_tip(source,2027)==OLD and snapshot(source)==before,
             "2027-source-or-writer-changed-after-drain")
        checkpoint_root=state/"fresh-local-preservation"
        checkpoint_root.mkdir(mode=0o700)
        backup=seal_local(source,checkpoint_root,old_oid)
        need(backup.get("status")=="checkpointed" and snapshot(source)==before,"2027-fresh-checkpoint-failed")
        print(json.dumps({"status":"2027-current-local-work-sealed","privateSavedFiles":backup["savedFiles"]}),flush=True)
        if changed:need(workflow()=="disabled_manually","2027-writer-resumed-unexpectedly")
        commit=git("commit-tree",tree,"-p",OLD,"-m","Activate the verified 2027 Archive V2 layout").decode().strip()
        need(bool(SHA.fullmatch(commit)),"unexpected-2027-commit-id")
        possible_publish=True
        log("attempting-normal-fast-forward",commit)
        git("push",remote,f"{commit}:refs/heads/main")
        need(public_tip(source,2027)==commit,"2027-push-not-verified")
        log("pushed-writer-still-held",commit)
        return {"status":"2027-layout-published-awaiting-live-verification",
                "sourceRevision":OLD,"annualRevision":commit,"fileProxyOffline":True,
                "annualWriterHeld":True,"pagesDeploymentVerified":False}
    finally:
        # Never re-enable anything after an ambiguous push. If we never
        # attempted publication, restore only the originally-active exact writer.
        if changed and not possible_publish:
            if public_tip(source,2027)==OLD and workflow()=="disabled_manually":
                cmd(["gh","api","--method","PUT",WRITER+"/enable"])
                need(workflow()=="active","2027-writer-original-state-not-restored")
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
        known={"fileproxy-outage-seal-missing","fileproxy-not-verified-offline","2027-public-revision-changed",
               "2027-local-work-needs-preservation","2027-local-commit-needs-preservation","2027-candidate-path-out-of-scope",
               "2027-writer-currently-nonterminal","2027-writer-disable-not-verified","2027-writer-did-not-drain",
               "2027-source-or-writer-changed-after-drain","2027-push-not-verified","2027-writer-original-state-not-restored"}
        reason=str(e) if type(e) is ValueError and str(e) in known else type(e).__name__
        print(json.dumps({"status":"held-or-unverified","reason":reason,
                         "checkAnnualRefBeforeRetry":True},sort_keys=True),flush=True)
        raise SystemExit(2)
