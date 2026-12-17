#!/usr/bin/env python3
"""Private 2019 proof of actual annual index writer and legacy weekly no-op."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_classify_2022 import git, tree, private, require
import yaml

DRAFT="157aa8a77dd4e170f4960529e01a71589c4d027c"
OLD="9c7f3d282c24b432f0b481839de59e9e1a349a5c"
STAGE="54be9f326a415c8e521ee006bf82b57d0ad5a8d9"
WRITER="b582419885db7c81db8dd9fb2cfa2c576ec64c9fb6401016f1360646c9f405d6"
WEEKLY="26dec9eaca48390be73af03bf393c23a09441dd8278222b93def9354b09d4bcb"
WEEKLY_CORE="2064bd8ce3b677a9aa5de103d55b247a366cc470"
MARKER="archive-layout.json"

ENV={"PATH":"/usr/bin:/bin","LANG":"C.UTF-8","GIT_ALLOW_PROTOCOL":"","GIT_NO_LAZY_FETCH":"1",
     "GIT_OPTIONAL_LOCKS":"0","GIT_TERMINAL_PROMPT":"0","GIT_CONFIG_GLOBAL":"/dev/null",
     "GIT_CONFIG_NOSYSTEM":"1","PYTHONDONTWRITEBYTECODE":"1"}

def sha(b):return hashlib.sha256(b).hexdigest()

def scripts(writer, weekly):
    w=yaml.safe_load(writer); q=yaml.safe_load(weekly)
    allsteps=w["jobs"]["refresh"]["steps"]
    layout=[s for s in allsteps if s.get("id")=="layout"]
    v2=[s for s in allsteps if s.get("name")=="Refresh V2 derived indexes only"]
    require(len(layout)==len(v2)==1 and layout[0]["working-directory"]==v2[0]["working-directory"]=="chisel_2019"
            and v2[0]["if"]=="steps.layout.outputs.mode == 'v2'","writer-step-shape")
    idx=v2[0]["run"]
    anchor="git config user.name 'github-actions[bot]'"
    require(idx.count(anchor)==1,"writer-boundary")
    prefix,tail=idx.split(anchor)
    require(not re.search(r"\bgit (?:push|fetch|pull|ls-remote|commit|config)\b",prefix)
            and "git diff --cached --quiet" in prefix and "git push origin HEAD:refs/heads/main" in tail,"writer-boundary-safety")
    legacy=[s["run"] for s in q["jobs"]["refresh"]["steps"] if s.get("name")=="Regenerate and publish derived weekly catalogs"]
    require(len(legacy)==1 and legacy[0].index("exit 0")<legacy[0].index("git push"),"weekly-step-shape")
    return layout[0]["run"],prefix,legacy[0]

def bash(code,cwd,**extra):
    return subprocess.run(["/bin/bash","--noprofile","--norc","-se"],input=code,text=True,cwd=cwd,
                          env={**ENV,**extra},capture_output=True,check=True,timeout=480)

def proof(a):
    private(a.draft);private(a.state)
    state=a.state.resolve(strict=True);draft=a.draft.resolve(strict=True);core=a.chisel.resolve(strict=True)
    require(state!=draft and not state.is_relative_to(draft) and not state.is_relative_to(core),"unsafe-output")
    identity=json.loads((draft/"draft-identity.json").read_bytes())
    require(identity["tree"]==a.tree and identity["source"]==OLD and identity["stage"]==STAGE
            and identity["activationReady"] is False and re.fullmatch("[0-9a-f]{40}",a.tree),"draft-identity")
    objects=draft/"objects/.git/objects"
    require(objects.resolve()==objects and objects.is_dir() and "\n" not in str(objects),"draft-object-store")
    original=draft/"objects"
    attrs=tree(original,a.tree)
    writer=git(original,"show",a.tree+":.github/workflows/archive-indexes.yml")
    weekly=git(original,"show",a.tree+":.github/workflows/refresh-weekly.yml")
    require((sha(writer),sha(weekly))==(WRITER,WEEKLY),"workflow-bytes")
    layout_script,writer_prefix,weekly_script=scripts(writer,weekly)
    path=state/"chisel_2019";path.mkdir(mode=0o700)
    git(path,"init","-q","--template=")
    (path/".git/objects/info/alternates").write_text(str(objects)+"\n")
    chosen=[(p,h) for p,(_,kind,h) in attrs.items() if kind=="blob" and
            (p.startswith(("bsv/","data/index/")) or p in (MARKER,"data/weekly.manifest.json","archive_layout.py","refresh_v2_custody.py"))]
    sizes=git(path,"cat-file","--batch-check=%(objecttype) %(objectsize)",data=("\n".join(h for p,h in chosen)+"\n").encode())
    sizes=sizes.decode().splitlines()
    require(len(sizes)==len(chosen) and all(re.fullmatch("blob [0-9]+",x) for x in sizes),"scratch-objects-unavailable")
    require(shutil.disk_usage(state).free > sum(int(x.split()[1]) for x in sizes)+512*1024**2,"scratch-space")
    for k,v in {"user.name":"Archive test","user.email":"archive-test@example.invalid"}.items():
        git(path,"config",k,v)
    c=git(path,"commit-tree",a.tree,"-p",OLD,"-m","2019 isolated writer proof").decode().strip()
    git(path,"sparse-checkout","set","--no-cone","/bsv/","/data/index/","/data/weekly.manifest.json",
                                                "/archive-layout.json","/archive_layout.py","/refresh_v2_custody.py")
    git(path,"checkout","--detach",c)
    require(not git(path,"status","--porcelain"),"writer-input-dirty")
    # Configure no remotes and cut the exact workflow body before all Git
    # config/commit/network commands. The real entry's stage allowlist is executed.
    require(not git(path,"remote"),"unexpected-worktree-remotes")
    src=git(core,"show",WEEKLY_CORE+":tools/archive_weekly.py")
    f=state/"catalog-tools/tools/archive_weekly.py";f.parent.mkdir(parents=True);f.write_bytes(src)
    output=state/"layout-outputs"
    bash(layout_script,path,GITHUB_OUTPUT=str(output))
    require(output.read_text()==f"mode=v2\nbase={c}\n","writer-layout-not-v2")
    bash(writer_prefix,path,EXPECTED=c)
    require(not git(path,"diff","--cached","--name-only","-z") and
            not git(path,"status","--porcelain"),"writer-draft-not-idempotent")
    # Run the complete second workflow's script on a marker-bearing isolated
    # directory. No repository, catalog tools or remotes exist under this cwd.
    legacy=state/"legacy-noop";root=legacy/"archive";root.mkdir(parents=True)
    (root/MARKER).write_bytes((path/MARKER).read_bytes())
    before=(root/MARKER).read_bytes()
    p=bash(weekly_script,legacy,GITHUB_REPOSITORY="johnrigler/chisel_2019")
    require(p.stdout.strip()=="Annual index maintenance owns weekly updates for root-layout archives."
            and list(legacy.iterdir())==[root] and list(root.iterdir())==[root/MARKER]
            and (root/MARKER).read_bytes()==before,"legacy-weekly-not-noop")
    return {"status":"private-writer-proof","archiveIndexExactV2Steps":True,"writerAllowlistRan":True,
            "derivedIndexIdempotent":True,"weeklyMarkerNoop":True,"privatelyMaterializedFiles":len(chosen),
            "sourceOrRemoteChanged":False,"published":False,"activationReady":False}

def main():
    p=argparse.ArgumentParser()
    for n in ("draft","state","chisel"):p.add_argument("--"+n,required=True,type=Path)
    p.add_argument("--tree",default=DRAFT)
    try:r=proof(p.parse_args())
    except Exception as e:
        r={"status":"blocked-private-writer-proof","published":False,"reasonClass":type(e).__name__}
        if type(e) is ValueError and re.fullmatch("[a-z-]+",str(e)):r["reason"]=str(e)
    print(json.dumps(r,sort_keys=True))
    return 0 if r["status"]=="private-writer-proof" else 2
if __name__=="__main__":sys.exit(main())
