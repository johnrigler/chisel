#!/usr/bin/env python3
"""Read-only github.com capabilities for the already authorized 2019 publish."""
import argparse
import json
import os
from pathlib import Path
import re
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import OLD,ROOT,REPO,commands,inherited_worker,private_state,require,workflow_states,idle,public_tip

def execute(*args,timeout=20):
    try:
        p=subprocess.run(args,env={**os.environ,"GH_PROMPT_DISABLED":"1","GIT_TERMINAL_PROMPT":"0",
            "LC_ALL":"C"},timeout=timeout,capture_output=True,check=False)
        return p.returncode,p.stdout,p.stderr
    except (OSError,subprocess.TimeoutExpired):return None,b"",b""

def scope_flags(response):
    head=re.split(br"\r?\n\r?\n",response,maxsplit=1)[0]
    hdr=re.search(br"(?im)^x-oauth-scopes:[ \t]*([^\r\n]*)\r?$",head)
    if not hdr:return {"classicOAuthScopeHeader":False,"workflowScope":None,"repositoryWriteScope":None}
    values={v.strip().lower() for v in hdr[1].split(b",") if v.strip()}
    return {"classicOAuthScopeHeader":True,"workflowScope":b"workflow" in values,
        "repositoryWriteScope":bool(values&{b"repo",b"public_repo"})}

def run(path):
    root=private_state(path); inherited_worker(root)
    annual=(ROOT/"chisel_2019").resolve(strict=True)
    # No credential getter or token output. Only normal read-only GitHub API queries.
    u,body,_=execute("gh","api","--hostname","github.com","--method","GET","user","--jq",".login")
    r,response,_=execute("gh","api","--hostname","github.com","--method","GET","--include","repos/"+REPO)
    permissions={}
    if r==0:
        segments=re.split(br"\r?\n\r?\n",response,maxsplit=1)
        if len(segments)==2:
            obj=json.loads(segments[1]);require(obj.get("full_name")==REPO,"annual-repo-identity")
            permissions=obj.get("permissions",{})
    data={"status":"2019-publish-access-observed","httpsGitHubOwnerConfirmed":u==0 and body.strip()==b"johnrigler",
        "repositoryPushPermission":permissions.get("push"),
        "annualMain":public_tip(annual,2019),"annualWriters":list(workflow_states().values()),"annualWritersIdle":idle(),
        "annualMutation":False,**scope_flags(response if r==0 else b"")}
    endpoint="git@github.com:"+REPO+".git"
    # Existing host keys only, no client key provisioning, no host-key trust changes.
    ssh=["ssh","-o","BatchMode=yes","-o","StrictHostKeyChecking=yes","-o","ConnectTimeout=7"]
    code,so,se=execute(*ssh,"-T","git@github.com",timeout=14)
    out=so+se
    owner=code in (0,1) and bool(re.search(br"(?m)^Hi johnrigler! You've successfully authenticated",out))
    repo_key=code in (0,1) and bool(re.search(br"(?m)^Hi johnrigler/chisel_2019! You've successfully authenticated",out))
    data["sshCredentialIdentity"]="repository-owner" if owner else "same-repo-deploy-key" if repo_key else "not-proved"
    if owner or repo_key:
        env={**os.environ,"GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_NOSYSTEM":"1","GIT_TERMINAL_PROMPT":"0",
             "GIT_ALLOW_PROTOCOL":"ssh","GIT_SSH_COMMAND":" ".join(ssh)}
        rr=subprocess.run(["git","ls-remote","--exit-code",endpoint,"refs/heads/main"],env=env,
            timeout=18,capture_output=True,check=False)
        data["sshAnnualRefMatchesHTTPS"]=rr.returncode==0 and rr.stdout.strip()==f"{data['annualMain']}\trefs/heads/main".encode()
    return data

if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("--state",type=Path,required=True)
    try:print(json.dumps(run(p.parse_args().state),sort_keys=True),flush=True)
    except (OSError,KeyError,ValueError,TypeError,subprocess.SubprocessError) as e:
        print(json.dumps({"status":"2019-publish-access-unverified","reason":type(e).__name__,
            "annualMutation":False},sort_keys=True),flush=True)
        raise SystemExit(2)
