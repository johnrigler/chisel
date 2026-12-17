#!/usr/bin/env python3
"""Resume only a confirmed, private 2025 fast-forward after its first transport failed."""
import argparse,json,os,re,subprocess,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2025 import OLD,ROOT,URL,workflow,offline_listener,public_tip,idle,need
from archive_v2_canary_2025_draft_v4 import canonical_state

GITURLS={URL,URL.removesuffix(".git"),"git@github.com:johnrigler/chisel_2025.git",
         "git@github.com:johnrigler/chisel_2025","ssh://git@github.com/johnrigler/chisel_2025",
         "ssh://git@github.com/johnrigler/chisel_2025.git"}
SSH="git@github.com:johnrigler/chisel_2025.git"
SHA=re.compile(r"[0-9a-f]{40}")
def run(argv,env=None,timeout=30):
    return subprocess.run(argv,stdin=subprocess.DEVNULL,stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,env=env,timeout=timeout)
def get(repo,*args):
    r=run(["git","--no-optional-locks","-C",str(repo),*args])
    need(r.returncode==0,"isolated-git-read-failed")
    return r.stdout.decode().strip()
def failure(err):
    s=err.lower()
    if b"workflow" in s and any(x in s for x in (b"refus",b"permission",b"scope")):return "workflow-write-permission"
    if any(x in s for x in (b"permission denied",b"not authorized",b"authentication failed",b"could not read username",b"403",b"repository not found")):return "git-auth-not-approved"
    if any(x in s for x in (b"non-fast-forward",b"fetch first",b"stale info")):return "remote-branch-advanced"
    if any(x in s for x in (b"shallow",b"missing",b"unpacker error",b"object does not exist")):return "git-object-transfer"
    if any(x in s for x in (b"could not resolve",b"connection",b"timed out",b"host key")):return "transport-unavailable"
    if any(x in s for x in (b"protected branch",b"repository rule")):return "repository-rule"
    return "unclassified-git-transport"

def main(previous):
    path=canonical_state(previous)
    need(offline_listener(),"fileproxy-not-verified-offline")
    source=(ROOT/"chisel_2025").resolve(strict=True)
    need(public_tip(source,2025)==OLD,"annual-source-changed")
    need(not get(source,"status","--porcelain=v1","--untracked-files=all"),"2025-local-edits-need-preservation")
    need(workflow()=="disabled_manually" and idle(),"annual-writer-not-held")
    journal=path/"transition.json"
    need(journal.is_file() and not journal.is_symlink() and journal.stat().st_size<32768,"prior-transition-not-sealed")
    rows=[json.loads(l) for l in journal.read_text().splitlines() if l.strip()]
    phases=[r["status"] for r in rows]
    print(json.dumps({"priorPhases":phases if phases==["checked-existing-state","disabling-only-2025-index-writer","attempting-normal-fast-forward"] else ["unexpected"]}),flush=True)
    need(phases==["checked-existing-state","disabling-only-2025-index-writer","attempting-normal-fast-forward"],
         "prior-publication-not-exactly-attempted")
    prior=rows[-1]
    o=path/"operator-outage"/"post-stop-queue-seal.json"
    need(o.is_file() and not o.is_symlink() and o.stat().st_size<4096,"missing-outage-seal")
    commit,tree=prior["commit"],prior["tree"]
    need(prior["source"]==OLD and bool(SHA.fullmatch(commit)) and bool(SHA.fullmatch(tree)),
         "transition-identities-unverified")
    scratch=path/"push-scratch"
    need(scratch.is_dir() and not scratch.is_symlink(),"private-push-scratch-missing")
    need(get(scratch,"rev-parse",commit+"^")==OLD and get(scratch,"rev-parse",commit+"^{tree}")==tree,
         "pinned-candidate-object-not-verified")
    current=get(source,"remote","get-url","--push","origin")
    need(current in GITURLS,"annual-push-remote-not-canonical")
    env={**os.environ,"GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_NOSYSTEM":"1","GIT_TERMINAL_PROMPT":"0",
         "GIT_ALLOW_PROTOCOL":"https:ssh","GIT_SSH_COMMAND":"ssh -o BatchMode=yes"}
    targets=[current]+([SSH] if current.startswith("https:") else [])
    for target in targets:
        need(offline_listener() and workflow()=="disabled_manually" and idle() and public_tip(source,2025)==OLD,
             "annual-or-outage-state-drift")
        r=run(["git","-C",str(scratch),"-c","core.hooksPath=/dev/null","-c","credential.helper=",
               "-c","credential.helper=!gh auth git-credential","push",target,f"{commit}:refs/heads/main"],env=env,timeout=45)
        live=public_tip(source,2025)
        if live==commit:
            print(json.dumps({"status":"2025-layout-published-awaiting-live-verification","annualRevision":commit,
                            "fileProxyOffline":True,"annualWriterHeld":True,"pagesDeploymentVerified":False}),flush=True)
            return 0
        if r.returncode==0 or live!=OLD:
            raise ValueError("remote-branch-advanced")
        reason=failure(r.stderr)
        print(json.dumps({"status":"publish-transport-not-accepted","reason":reason,
                          "transport":"https" if target.startswith("https:") else "ssh"}),flush=True)
        if reason not in ("workflow-write-permission","git-auth-not-approved","transport-unavailable"):
            break
    return 2

if __name__=="__main__":
    a=argparse.ArgumentParser(description=__doc__);a.add_argument("--previous",type=Path,required=True)
    z=a.parse_args()
    try:raise SystemExit(main(z.previous))
    except (OSError,ValueError,TypeError,KeyError,AttributeError,subprocess.SubprocessError) as e:
        known={"fileproxy-not-verified-offline","annual-source-changed","2025-local-edits-need-preservation",
               "annual-writer-not-held","prior-transition-not-sealed","prior-publication-not-exactly-attempted",
               "missing-outage-seal","transition-identities-unverified","private-push-scratch-missing",
               "pinned-candidate-object-not-verified","annual-push-remote-not-canonical",
               "annual-or-outage-state-drift","remote-branch-advanced","isolated-git-read-failed"}
        print(json.dumps({"status":"held","reason":str(e) if type(e) is ValueError and str(e) in known else type(e).__name__}),flush=True)
        raise SystemExit(2)
