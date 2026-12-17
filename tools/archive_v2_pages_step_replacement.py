#!/usr/bin/env python3
"""Inspect exact sealed Pages step replacements and authenticated anchor settings."""
import argparse
import json
import os
from pathlib import Path
import pwd
import re
import subprocess
import sys

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_pages_qualify import YEARS, checked_dir, read_sealed, write
from archive_v2_pages_semantic_preview import load_yaml

PUBLIC_REPO = "repos/johnrigler/chisel_2026"
ACTION = re.compile(r"actions/(checkout|setup-node|configure-pages|upload-pages-artifact|deploy-pages)@(.+)")
STEP_FLAGS = {
    "vetted-manifest-core": r"archive\.json",
    "build-archive": r"\bbuild_archive\.py\b",
    "build-directory": r"\b(?:build_directory|archive_browse)\.py\b",
    "resolve-revision": r"\b(?:GITHUB_SHA|GITHUB_OUTPUT|rev-parse|ls-remote)\b",
    "runtime-dependency": r"\b(?:git (?:clone|fetch|checkout)|gh api|curl|wget)\b",
    "tests": r"\b(?:node --test|test_archive_browse\.py|pytest|unittest)\b",
    "artifact": r"\b(?:tar|sha256sum|archive-layout\.json)\b",
}


def same_step(a,b):
    # The stable workflow identity is its id or declared step name; unnamed
    # official action uses and role's checkout path distinguish duplicates.
    def key(s):
        if not isinstance(s,dict):
            raise ValueError("invalid step")
        a = s.get("uses","")
        w = s.get("with",{})
        return s.get("id") or s.get("name") or (a.split("@")[0], w.get("path",""))
    return key(a)==key(b)


def edits(a,b):
    old=a["jobs"];new=b["jobs"]
    if old.keys()!=new.keys():
        raise ValueError("job set differs")
    results=[]
    for k in old:
        x=old[k];y=new[k]
        a_steps=x["steps"];b_steps=y["steps"]
        if len(a_steps)>48 or len(b_steps)>48:
            raise ValueError("too many steps")
        if {k:v for k,v in x.items() if k!="steps"}!={k:v for k,v in y.items() if k!="steps"}:
            raise ValueError("job options differ")
        used=set();matched=[]
        for i,r in enumerate(a_steps):
            current=[j for j,s in enumerate(b_steps) if same_step(r,s)]
            if len(current)>1 or (current and current[0] in used):
                raise ValueError("ambiguous step")
            if current:
                j=current[0];used.add(j)
                matched.append((i,j))
        if any(matched[i][1]>matched[i+1][1] for i in range(len(matched)-1)):
            raise ValueError("step order differs")
        keys={i for i,_ in matched}
        results += [(k,"removed",a_steps[i]) for i in range(len(a_steps)) if i not in keys]
        results += [(k,"added",b_steps[j]) for j in range(len(b_steps)) if j not in used]
        results += [(k,"edited",b_steps[j]) for i,j in matched if a_steps[i]!=b_steps[j]]
    return results


def profile(step):
    w=step.get("with",{})
    if not isinstance(w,dict):
        raise ValueError("invalid action options")
    if "uses" in step:
        m=ACTION.fullmatch(step["uses"])
        if not m:
            return {"kind":"other-action"}
        if m.group(1)!="checkout":
            return {"kind":m.group(1)}
        repo=w.get("repository")
        r=w.get("ref","")
        path=w.get("path")
        return {"kind":"checkout",
                "repository":("same-repository" if repo is None else
                              "published-chisel-core" if repo=="johnrigler/chisel" else
                              "workflow-step-output" if isinstance(repo,str) and repo.startswith("${{ steps.") else "other"),
                "revision":("default" if not r else "exact" if re.fullmatch(r"[0-9a-f]{40}",r) else
                            "workflow-step-output" if r.startswith("${{ steps.") else "other"),
                "path":("default" if path is None else "core" if path=="core" else "other"),
                "persistsCredentials":w.get("persist-credentials",True) is not False,
                "sparse":bool(w.get("sparse-checkout"))}
    if "run" in step:
        s=step["run"]
        return {"kind":"shell","recognizedIndicators":[k for k,m in STEP_FLAGS.items() if re.search(m,s)],
                "unknownShellBehavior":True}
    return {"kind":"other"}


def review(root,output,year,yaml):
    d=root/f"chisel_{year}"
    checked_dir(d)
    work = []
    for a in sorted(d.glob("conflict-*-ancestor.sealed")):
        l=a.with_name(a.name.replace("-ancestor.sealed","-local.sealed"))
        read_sealed(d,a);read_sealed(d,l)
        try:
            work.append((load_yaml(a,yaml),load_yaml(l,yaml)))
        except (ValueError,yaml.YAMLError):
            continue
    if len(work)!=1:
        raise ValueError("sealed Pages pair unavailable")
    a,l=work[0]
    changes=edits(a,l)
    if not changes or len(changes)>12:
        raise ValueError("unexpected replacement shape")
    # Raw objects are already sealed by the existing preservation job. New
    # output contains only fixed categories; no names, commands, values or URLs.
    result={"year":year,"steps":[{"op":op,**profile(s)} for _,op,s in changes],
            "nonJobSettingsChanged":{k:v for k,v in a.items() if k!="jobs"}!={k:v for k,v in l.items() if k!="jobs"},
            "published":False}
    write(output/f"{year}-replacement-profile.json",(json.dumps(result,sort_keys=True)+"\n").encode())
    return result


def credential_env():
    # Cron's configured user's normal HOME only. Do not inherit the agent's
    # environment wholesale or log raw authentication or integration details.
    home=pwd.getpwuid(os.getuid()).pw_dir
    return {"HOME":home,"PATH":"/usr/bin:/bin","GH_NO_UPDATE_NOTIFIER":"1","GH_PROMPT_DISABLED":"1"}


def api(resource, env):
    try:
        r=subprocess.run(["gh","api","--method","GET",PUBLIC_REPO+resource],
                         env=env, stdin=subprocess.DEVNULL,capture_output=True,timeout=15)
        if r.returncode or len(r.stdout)>1024*1024:
            return None
        return json.loads(r.stdout)
    except (ValueError,OSError,subprocess.SubprocessError):
        return None


def settings():
    e=credential_env()
    pages=api("/pages",e)
    hooks=api("/hooks?per_page=100",e)
    repo=api("",e)
    source=pages.get("source") or {} if isinstance(pages,dict) else {}
    typ=pages.get("build_type") if isinstance(pages,dict) else None
    active=[h for h in hooks if h.get("active") is True] if isinstance(hooks,list) else None
    affected=sum(bool(set(item.get("events",[])) & {"*","push","create","release"}) for item in active) if active is not None else None
    return {"summary":"archive-maintenance-anchor-settings",
            "pagesSettingsReadable":isinstance(pages,dict),
            "pagesBuildType":typ if typ in ("workflow","legacy") else "unknown",
            "mainBranchSource":source.get("branch")=="main",
            "repoHooksReadable":active is not None,
            "activeTagCapableRepoHooks":affected,
            "hookInventoryUnderPageSize":isinstance(hooks,list) and len(hooks)<100,
            "repoAdminReported":isinstance(repo,dict) and repo.get("permissions",{}).get("admin") is True,
            "thirdPartyIntegrationsVerified":False,"tagCreated":False}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--preview",type=Path,required=True)
    parser.add_argument("--state",type=Path,required=True)
    args=parser.parse_args()
    checked_dir(args.preview);checked_dir(args.state)
    import yaml
    n=0
    for year in YEARS:
        try:
            result=review(args.preview,args.state,year,yaml)
            n+=1
        except (OSError,ValueError,TypeError,KeyError,AttributeError,yaml.YAMLError):
            result={"year":year,"status":"private-review-needed","published":False}
        print(json.dumps(result,sort_keys=True),flush=True)
    print(json.dumps(settings(),sort_keys=True),flush=True)
    print(json.dumps({"summary":"archive-v2-pages-step-replacement-v1","profiledYears":n,
                      "candidatesPublished":0,"repositorySettingsMutated":False},sort_keys=True),flush=True)
    return 0 if n==len(YEARS) else 2


if __name__=="__main__":
    raise SystemExit(main())
