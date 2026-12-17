#!/usr/bin/env python3
"""Read-only writer control probe with no credential or process details in output."""
import json
import os
from pathlib import Path
import pwd
import shutil
import subprocess
import sys

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_config_preview import writer_capabilities


def gh_read(command, env, *, capture=False):
    return subprocess.run(["gh",*command],stdin=subprocess.DEVNULL,
                          stdout=subprocess.PIPE if capture else subprocess.DEVNULL,
                          stderr=subprocess.DEVNULL,env=env,timeout=12)


def clean_home():
    p=Path(pwd.getpwuid(os.getuid()).pw_dir)
    if not p.is_absolute() or not p.is_dir() or p.stat().st_uid!=os.getuid():
        raise ValueError("unverified dispatcher home")
    return p


def github_authority(home):
    env={**os.environ,"HOME":str(home),"GH_PROMPT_DISABLED":"1","GH_NO_UPDATE_NOTIFIER":"1",
         "GH_NO_EXTENSION_UPDATE_NOTIFIER":"1"}
    for key in ("GH_TOKEN","GITHUB_TOKEN","GH_ENTERPRISE_TOKEN","GITHUB_ENTERPRISE_TOKEN","GH_CONFIG_DIR"):
        env.pop(key,None)
    if not shutil.which("gh"):
        return {"cliInstalled":False,"proofOfMutationPermission":False}
    auth=gh_read(["auth","status","--hostname","github.com"],env).returncode==0
    who=gh_read(["api","--hostname","github.com","user","--silent"],env).returncode==0 if auth else False
    result={"cliInstalled":True,"standardHomeChecked":True,"authStatusOk":auth,"authenticatedReadOk":who,
            "proofOfMutationPermission":False,"workflowMutationsAttempted":False}
    if not who:
        return result
    rows=[]
    for year in range(2019,2028):
        r=gh_read(["api","--hostname","github.com",f"repos/johnrigler/chisel_{year}","--jq",".permissions"],env,capture=True)
        try:
            perms=json.loads(r.stdout) if r.returncode==0 else None
        except ValueError:
            perms=None
        rows.append({"year":year,"permissionsReadable":isinstance(perms,dict),
                     "reportedAdmin":isinstance(perms,dict) and perms.get("admin") is True,
                     "reportedMaintain":isinstance(perms,dict) and perms.get("maintain") is True})
    result["repositories"]=rows
    return result


def main():
    host=writer_capabilities(check_gh=False)
    try:
        g=github_authority(clean_home())
    except (ValueError,OSError,subprocess.SubprocessError) as exc:
        g={"probeError":type(exc).__name__,"proofOfMutationPermission":False,"workflowMutationsAttempted":False}
    print(json.dumps({"summary":"archive-v2-production-control-probe-v1","host":host,"github":g,
                      "servicesModified":False,"actionsModified":False},sort_keys=True),flush=True)
    return 0


if __name__=="__main__":
    raise SystemExit(main())
