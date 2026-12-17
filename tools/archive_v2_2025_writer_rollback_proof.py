#!/usr/bin/env python3
"""Run the exact 2025 V2 maintenance step against a private local-only remote."""
import argparse
import contextlib
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_canary_2025_draft_v4 import OLD, ROOT, ANCHORPATH, canonical_state, need
from archive_v2_prepare import public_tip

SHA=re.compile(r"[0-9a-f]{40}")
WRITER=".github/workflows/archive-indexes.yml"
SHADOW_BLOB="4d2d9ea3ac1e0c3a7020946bc12ac4136d916e33"
ANCHOR_BLOB="a6aec4138dda437828a3e4e3f3fd90dc0e38efa5"

def command(repo,*args,env,data=None,code=0):
    r=subprocess.run(["git","--no-optional-locks","-C",str(repo),*args],env=env,input=data,
        stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,timeout=55)
    need(r.returncode==code,"private-git-step-failed")
    return r.stdout

def run_script(repo,text,env):
    q=subprocess.run(["/bin/bash","-e","-o","pipefail","-c",text],cwd=repo,env=env,
        stdin=subprocess.DEVNULL,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=85)
    need(q.returncode==0,"writer-step-failed")

def main(staged,scratch):
    scratch=canonical_state(scratch)
    staged=canonical_state(staged)
    root=(ROOT/"chisel_2025").resolve(strict=True)
    need(public_tip(root,2025)==OLD,"public-year-drift")
    capsule=staged/"draft-identity.json"
    need(capsule.is_file() and not capsule.is_symlink() and capsule.stat().st_size<4096,"invalid-draft-marker")
    marker=json.loads(capsule.read_bytes())
    tree=marker["tree"]
    need(bool(SHA.fullmatch(tree)) and marker["source"]==OLD and marker["activationReady"] is False,
         "invalid-draft-identity")
    objects=staged/"objects"
    need(objects.is_dir() and not objects.is_symlink(),"invalid-draft-objects")
    env={"PATH":"/usr/bin:/bin","HOME":str(scratch/"home"),"LC_ALL":"C.UTF-8",
         "GIT_CONFIG_NOSYSTEM":"1","GIT_CONFIG_GLOBAL":"/dev/null","GIT_TERMINAL_PROMPT":"0",
         "GIT_ALLOW_PROTOCOL":"file","GIT_CONFIG_COUNT":"1","GIT_CONFIG_KEY_0":"core.hooksPath",
         "GIT_CONFIG_VALUE_0":"/dev/null","PYTHONDONTWRITEBYTECODE":"1",
         "GIT_AUTHOR_NAME":"Private archive fixture","GIT_AUTHOR_EMAIL":"fixture@example.invalid",
         "GIT_COMMITTER_NAME":"Private archive fixture","GIT_COMMITTER_EMAIL":"fixture@example.invalid"}
    (scratch/"home").mkdir(mode=0o700)
    baseline_dir=Path(command(root,"rev-parse","--path-format=absolute","--git-path","objects",env=env).decode().strip())
    need(baseline_dir.is_dir() and not baseline_dir.is_symlink(),"invalid-source-object-store")
    need(not any("\n" in str(p) or ":" in str(p) for p in (baseline_dir,objects)),"invalid-alternate")
    origin=scratch/"fixture-origin.git"
    origin.mkdir(mode=0o700)
    command(origin,"init","--bare","--initial-branch=main","--quiet",env=env)
    (origin/"objects/info/alternates").write_text(f"{baseline_dir}\n{objects}\n")
    def oid(repo,*args):
        v=command(repo,*args,env=env).decode().strip()
        need(bool(SHA.fullmatch(v)),"non-oid-response")
        return v
    def tip():
        return oid(origin,"rev-parse","refs/heads/main")
    old_tree=oid(origin,"rev-parse",OLD+"^{tree}")
    command(origin,"update-ref","refs/heads/main",OLD,env=env)
    work=scratch/"chisel_2025"
    work.mkdir(mode=0o700)
    command(work,"init","--initial-branch=main","--quiet",env=env)
    (work/".git/objects/info/alternates").write_text(str(origin/"objects")+"\n")
    command(work,"remote","add","origin",str(origin),env=env)
    command(work,"checkout","--quiet","-b","main",OLD,env=env)
    need(command(work,"remote","get-url","--push","origin",env=env).decode().strip()==str(origin),
         "shadow-remote-not-local")
    candidate=oid(work,"commit-tree",tree,"-p",OLD,"-m","Private canary activation rehearsal")
    command(work,"merge","--ff-only","--quiet",candidate,env=env)
    command(work,"push","--quiet","origin","HEAD:refs/heads/main",env=env)
    need(tip()==candidate and oid(work,"rev-parse",f"HEAD:{ANCHORPATH}")==ANCHOR_BLOB,
         "candidate-activation-drift")

    # Only run the vetted, byte-matched checked-out YAML step, and only
    # with an absolute private local fixture origin plus GIT_ALLOW_PROTOCOL=file.
    import yaml
    workflow_bytes=(work/WRITER).read_bytes()
    expected=Path(__file__).resolve().with_name("archive_v2_2025_writer.yml").read_bytes()
    need(workflow_bytes==expected,"writer-template-byte-drift")
    wk=yaml.load(workflow_bytes,Loader=yaml.BaseLoader)["jobs"]["refresh"]["steps"]
    layout=next(x for x in wk if x.get("id")=="layout")
    writer=next(x for x in wk if x.get("name")=="Refresh V2 derived indexes only")
    weekly=Path(__file__).resolve().with_name("archive_weekly.py").read_bytes()
    oid_week=hashlib.sha1(f"blob {len(weekly)}\0".encode()+weekly).hexdigest()
    need(oid_week=="c4f71a8e5573631bea216072a12ae4bb537a1858","weekly-helper-byte-drift")
    helper=scratch/"catalog-tools/tools"
    helper.mkdir(parents=True,mode=0o700)
    (helper/"archive_weekly.py").write_bytes(weekly)

    # Simulate a stale derived shard as an ordinary separate commit on the
    # private remote. Actual writer must regenerate the exact candidate tree.
    rel="data/index/custody/26.json"
    (work/rel).write_bytes(b"{}\n")
    command(work,"add","--",rel,env=env)
    command(work,"commit","--quiet","-m","Fixture stale derived shard",env=env)
    stale=oid(work,"rev-parse","HEAD")
    command(work,"push","--quiet","origin","HEAD:refs/heads/main",env=env)
    record=scratch/"github-output"
    record.touch(mode=0o600)
    run_script(work,layout["run"],{**env,"GITHUB_OUTPUT":str(record)})
    need(record.read_text().splitlines()==["mode=v2","base="+stale],"writer-layout-guard-drift")
    run_script(work,writer["run"],{**env,"EXPECTED":stale})
    checked=oid(work,"rev-parse","HEAD")
    need(oid(work,"rev-parse","HEAD^")==stale and checked==tip() and oid(work,"rev-parse","HEAD^{tree}")==tree,
         "writer-result-not-exact-expected-tree")
    # Run again; a matching derivation must make no new commit.
    run_script(work,writer["run"],{**env,"EXPECTED":checked})
    need(tip()==checked and oid(work,"rev-parse","HEAD")==checked,"writer-not-idempotent")

    def undo(expected_head):
        if tip()!=expected_head or oid(work,"rev-parse","HEAD")!=expected_head:
            return False
        rollback=oid(work,"commit-tree",old_tree,"-p",expected_head,"-m","Private rollback rehearsal")
        command(work,"merge","--ff-only","--quiet",rollback,env=env)
        command(work,"push","--quiet","origin","HEAD:refs/heads/main",env=env)
        need(tip()==rollback and oid(work,"rev-parse","HEAD^{tree}")==old_tree,
             "rollback-tree-not-exact")
        return True

    need(not undo(candidate) and tip()==checked,"stale-rollback-not-guarded")
    need(undo(checked),"private-rollback-not-completed")
    need(public_tip(root,2025)==OLD,"public-year-drift-after-fixture")
    return {"status":"private-writer-and-rollback-verified","sourceRevision":OLD,
            "privateFastForward":True,"writerRepairedExactTree":True,"writerIdempotent":True,
            "staleRollbackRejected":True,"rollbackRestoredExactV1Tree":True,
            "actualGithubActionsExecuted":False,"annualRefChanged":False,"fileProxyChanged":False}

if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--draft",type=Path,required=True)
    p.add_argument("--state",type=Path,required=True)
    a=p.parse_args()
    try:
        print(json.dumps(main(a.draft,a.state),sort_keys=True),flush=True)
    except (OSError,AttributeError,KeyError,ValueError,TypeError,StopIteration,subprocess.SubprocessError) as e:
        known={"private-git-step-failed","writer-step-failed","public-year-drift","invalid-draft-marker",
               "invalid-draft-identity","invalid-draft-objects","shadow-remote-not-local",
               "writer-template-byte-drift","writer-result-not-exact-expected-tree","writer-not-idempotent",
               "stale-rollback-not-guarded","rollback-tree-not-exact","public-year-drift-after-fixture"}
        detail=str(e) if type(e) is ValueError and str(e) in known else type(e).__name__
        print(json.dumps({"status":"blocked","reason":detail,"annualRefChanged":False},sort_keys=True),flush=True)
        raise SystemExit(2)
