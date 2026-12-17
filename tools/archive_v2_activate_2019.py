#!/usr/bin/env python3
"""2019 exact activation library: dry-run by default; apply only via trusted root dispatcher."""
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
import time

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_2019_host_byte_parity import NEW as NODE,identity,tree
from archive_v2_classify_2022 import digest,private,require,tree_digest
from archive_v2_guard_2019 import verify_local
from archive_v2_pages import MARKER,strict_marker,inventory
from archive_v2_prepare import ROOT,public_tip

OLD="9c7f3d282c24b432f0b481839de59e9e1a349a5c"
LOCAL="6cd87a0caa1e0317d638cb2a0adc76203304e317"
STAGE="54be9f326a415c8e521ee006bf82b57d0ad5a8d9"
FINAL="666019c9103b5815a1609b3524afebebb0ebaacd"
FINAL_DIGEST="561355fab956772b3b479892a69f2d0f43cf4a49db74f7c5d2a37dcc5e61f92e"
SEAL="4635a265e29bdac6255b933b2b7a0a542c92b8c2159b1bbecb0fe25ed37d04b4"
PROMO="data/index/promoted.bsv.json"
PROMO_BLOB="1f6f71cea911def836ef65b4f0385ab04a8a653b"
PROJ_SHA="2a18a7108172fe76e67c09a40abe8ed68f16733d2171b762805c98c08378bffa"
REPLAY_SHA="56b63ef8bb4a5b750ff24e9683e6c82f0ed1f1e6918774f3b5fb4846bed8cddc"
PROOF_COMMIT="f7b946b4f7fa3d353fb7b6e84f1d2ee481e79ad0"
PROOF_BLOB="6e127c660ed1e94e197a35696ea27ed73cd26006"
PROOF_PATH="debug/archive-v2-2019-final-promotion-v1.ts"
CORE="5892bc6b1af27d0f55695a7df645509e22dec000"
ANCHOR="bsv/566/566492/b742886801560f57b4dc824ce3a1719613d8b2d38530909fe988c1ca04cc82af.tx"
REPO="johnrigler/chisel_2019"
URL="https://github.com/"+REPO+".git"
REMOTE={s+x for s in ("https://github.com/"+REPO,"git@github.com:"+REPO,"ssh://git@github.com/"+REPO) for x in ("",".git")}
WRITERS={449390796:".github/workflows/archive-indexes.yml",449390856:".github/workflows/refresh-weekly.yml"}
WORKFLOW_SHA={".github/workflows/archive-indexes.yml":"b582419885db7c81db8dd9fb2cfa2c576ec64c9fb6401016f1360646c9f405d6",
    ".github/workflows/refresh-weekly.yml":"26dec9eaca48390be73af03bf393c23a09441dd8278222b93def9354b09d4bcb",
    ".github/workflows/pages.yml":"9dad055ba8aeac8eeb48caac491a1a3db569faf4246dbb92621271a858c2efc5"}
STATUSES=("queued","in_progress","waiting","pending","requested","action_required")
KNOWN_STATES={"active","disabled_manually","disabled_inactivity"}
SHA=re.compile(r"[0-9a-f]{40}")
SAFE_INHERITED={"GIT_CONFIG_NOSYSTEM","GIT_CONFIG_GLOBAL","GIT_NO_LAZY_FETCH","GIT_TERMINAL_PROMPT"}

def call(argv,*,env=None,data=None,timeout=35):
    return subprocess.check_output(argv,input=data,env=env,stderr=subprocess.DEVNULL,timeout=timeout)

def parse(b):
    def pairs(seq):
        d=dict(seq);require(len(d)==len(seq),"duplicate-proof-key");return d
    return json.loads(b,object_pairs_hook=pairs)
def sha(b):return hashlib.sha256(b).hexdigest()
def commands(repo):
    env={**os.environ,"GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_NOSYSTEM":"1","GIT_NO_LAZY_FETCH":"1",
         "GIT_OPTIONAL_LOCKS":"0","GIT_TERMINAL_PROMPT":"0","GIT_ALLOW_PROTOCOL":"https:ssh",
         "GIT_SSH_COMMAND":"ssh -o BatchMode=yes","GIT_AUTHOR_NAME":"Chisel archive operations",
         "GIT_AUTHOR_EMAIL":"archive-ops@users.noreply.github.com","GIT_COMMITTER_NAME":"Chisel archive operations",
         "GIT_COMMITTER_EMAIL":"archive-ops@users.noreply.github.com","GH_PROMPT_DISABLED":"1"}
    def git(*a,data=None,timeout=60,hook=None):
        return call(["git","--no-replace-objects","-C",str(repo),"-c",
                     "core.hooksPath="+(str(hook) if hook else "/dev/null"),"-c",
                     "credential.helper=","-c","credential.helper=!gh auth git-credential",*a],
                    env=env,data=data,timeout=timeout)
    return git
def gh(path,method="GET"):
    env={**os.environ,"GH_PROMPT_DISABLED":"1"}
    return call(["gh","api","--hostname","github.com","--method",method,path],env=env)
def ep(i):return f"repos/{REPO}/actions/workflows/{i}"
def workflow_states():
    result={}
    for i,p in WRITERS.items():
        r=parse(gh(ep(i)))
        require(r.get("id")==i and r.get("path")==p and r.get("state") in KNOWN_STATES,"annual-writer-identity")
        result[i]=r["state"]
    return result
def idle():
    for i in WRITERS:
        for status in STATUSES:
            if int(parse(gh(f"{ep(i)}/runs?status={status}&per_page=1"))["total_count"]):return False
    return True
def public_repo():
    r=parse(gh(f"repos/{REPO}"))
    require(r.get("full_name")==REPO and r.get("private") is False and r.get("default_branch")=="main",
            "annual-github-identity")

def private_state(p):
    private(p)
    return p.resolve(strict=True)
def inherited_worker(dispatch_state):
    root=private_state(dispatch_state)
    s=(root/"worker.lock").lstat();f=os.fstat(8)
    require(stat.S_ISREG(s.st_mode) and s.st_uid==os.getuid() and s.st_nlink==1 and
            (s.st_dev,s.st_ino)==(f.st_dev,f.st_ino),"worker-lock-identity")
    try:fcntl.flock(8,fcntl.LOCK_EX|fcntl.LOCK_NB)
    except BlockingIOError:raise ValueError("worker-lock-not-held") from None
    return (s.st_dev,s.st_ino)

def file_ref(p):
    st=p.lstat()
    require(stat.S_ISREG(st.st_mode) and st.st_uid==os.getuid(),"unsafe-proof-file")
    return st.st_dev,st.st_ino,st.st_size,st.st_mtime_ns,st.st_ctime_ns

def seal_record(sealed):
    marker=sealed/"manifest.json"
    require(file_ref(marker)[2]<=65536 and digest(marker)==SEAL,"local-seal-manifest")
    m=parse(marker.read_bytes())
    require(m["archive"]=="chisel_2019" and m["localRevision"]==LOCAL and m["base"] is None
            and m["fileCount"]==118 and set(m["artifactDigests"])==
            {"index-entries.z","staged.patch","unstaged.patch","untracked.tar"},"local-seal-contract")
    for name,proof in m["artifactDigests"].items():
        file_ref(sealed/name)
        require(digest(sealed/name)==proof,"local-seal-artifact")
    return m

def verify_frozen(source,sealed):
    m=seal_record(sealed)
    before=verify_local(source,sealed)
    require(before[0]==LOCAL and len(before[4])==118 and seal_record(sealed)==m,"live-preservation-drift")
    return True

def proof_fields(r):
    strings={"status":"private-promotion-draft-verified","source":OLD,"stage":STAGE,"tree":FINAL,
             "parentDraftTree":NODE,"treeManifestSha256":FINAL_DIGEST,"promotionBlob":PROMO_BLOB,
             "publicProjectionSha256":PROJ_SHA,"publicReplaySha256":REPLAY_SHA}
    return all(r.get(k)==v for k,v in strings.items()) and r.get("promotionRecords")==10717 and \
        r.get("rendererBlocks")==2401 and all(r.get(k) is True for k in
        ("actualRendererParity","actualWriterParity","historicalWeeklyMarkerNoop","manifestBytesUnchanged",
         "noAddedPagesSurface","nodeProofInputsUnchanged","privateMetadataIdentityOnly")) and \
        r.get("activationReady") is False and r.get("published") is False
def validate_proof(draft,chisel):
    for name in ("draft-identity.json","promotion-verification.json"):
        require(file_ref(draft/name)[2]<32768,"oversized-draft-proof")
    identity_doc=parse((draft/"draft-identity.json").read_bytes())
    verification=parse((draft/"promotion-verification.json").read_bytes())
    require(identity_doc["tree"]==FINAL and identity_doc["source"]==OLD and identity_doc["stage"]==STAGE and
            identity_doc["treeManifestSha256"]==FINAL_DIGEST and identity_doc["activationReady"] is False and
            identity_doc["published"] is False and proof_fields(verification),"private-final-draft-proof")
    g=commands(chisel)
    entry=g("ls-tree","-z",PROOF_COMMIT,"--",PROOF_PATH)
    require(entry==f"100644 blob {PROOF_BLOB}\t{PROOF_PATH}\0".encode(),"public-final-proof-pin")
    b=g("cat-file","blob",PROOF_BLOB)
    require(len(b)<32768 and b"CHISEL ARCHIVE STAGE EXIT CODE=0" in b,"final-rehearsal-not-terminal")
    rows=[parse(line) for line in b.splitlines() if line.startswith(b"{")]
    require(len(rows)==1 and proof_fields(rows[0]) and rows[0]==verification,"final-private-public-proof-drift")

def scope_proof(scratch):
    g=commands(scratch)
    old=tree(scratch,OLD);node=tree(scratch,NODE);final=tree(scratch,FINAL)
    require(tree_digest(final)==FINAL_DIGEST and PROMO not in node and
            final=={**node,PROMO:("100644","blob",PROMO_BLOB)},"final-not-exact-promotion-overlay")
    require(old["data/manifest.json"]==final["data/manifest.json"] and
            final[ANCHOR]==("100644","blob","793f76729f9694a72d26f5a58372f3eb8f8d13f7"),"canonical-metadata-or-anchor-drift")
    strict_marker(g("show",f"{FINAL}:{MARKER}"))
    pub=parse(g("show",f"{OLD}:archive.json"))
    pub["core"]={"repository":"johnrigler/chisel","ref":CORE,"version":"2.10.50","mode":"vendored"}
    pub["catalog"]["transactions"]="./"
    require(parse(g("show",f"{FINAL}:archive.json"))==pub,"unreviewed-public-manifest")
    for p,h in WORKFLOW_SHA.items():
        require(sha(g("show",f"{FINAL}:{p}"))==h,"unreviewed-annual-workflow")
    networks,paths=inventory([(v[0],p) for p,v in final.items()])
    require(set(networks)=={"bsv"} and len(networks["bsv"])==2401 and len(paths)==22286,
            "unexpected-annual-v2-inventory")
    p=g("show",f"{FINAL}:{PROMO}",timeout=90)
    require(sha(p)==PROJ_SHA and len(parse(p)["transactions"])==10717,"promotion-bytes-drift")
    for name in old.keys()|final.keys():
        if name.startswith(("curated/","chisel_data/","data/artifacts/")):
            require(old.get(name)==final.get(name),"curated-public-data-drift")

def scratch_repo(state,source,draft):
    p=state/"public-push-scratch";p.mkdir(mode=0o700)
    commands(p)("init","-q","--template=")
    a=Path(commands(source)("rev-parse","--path-format=absolute","--git-path","objects").decode().strip())
    b=draft/"objects/.git/objects"
    require(all(x.resolve()==x and x.is_dir() and "\n" not in str(x) and ":" not in str(x) for x in (a,b)),
            "object-alternates-not-canonical")
    (p/".git/objects/info/alternates").write_text(f"{a}\n{b}\n")
    return p

def hook_text(new):
    require(SHA.fullmatch(new),"invalid-public-commit")
    # No force: Git receive-pack compares against the advertised oid. The hook
    # rejects the attempt if that advertisement wasn't our exact OLD oid.
    return f"""#!/bin/sh
set -eu
IFS=' ' read -r local_ref local_oid remote_ref remote_oid extra
test -z "$extra"
test "$local_oid" = {new}
test "$remote_ref" = refs/heads/main
test "$remote_oid" = {OLD}
if IFS= read -r unwanted; then exit 1; fi
"""

def activate(draft,state,sealed,chisel,dispatch_state,live_guard,*,apply=False,approval=None):
    """Root supplies live_guard()->True while *continuously holding* FileProxy locks.
    Function is dry by default. Applying also requires approval == FINAL in the
    trusted root dispatcher after authorization; never take approval from an inbox.
    The callable must recheck operator stop, matching queue evidence and prior
    live annual refs on every invocation, without acquiring/releasing the lease.
    No CLI intentionally; a trusted dispatcher adapter supplies guard and approval.
    """
    require(callable(live_guard) and (not apply or approval==FINAL),"apply-not-explicitly-approved")
    require(all(not v.startswith("GIT_") or v in SAFE_INHERITED for v in os.environ),"inherited-git-override")
    worker=inherited_worker(dispatch_state)
    draft=private_state(draft);state=private_state(state);sealed=private_state(sealed);core=chisel.resolve(strict=True)
    source=(ROOT/"chisel_2019").resolve(strict=True)
    require(not any(state.is_relative_to(p) or p.is_relative_to(state) for p in (draft,source,sealed,core))
            and not list(state.iterdir()),"unsafe-activation-scratch")
    require(draft.name=="draft" and draft.parent.name=="archive-v2-2019-final-promotion-v1","unexpected-final-private-state")
    g_source=commands(source)
    require(g_source("rev-parse","--show-toplevel").decode().strip()==str(source) and
            all(g_source("remote","get-url",*mode,"origin").decode().strip() in REMOTE for mode in ((),("--push",))),
            "source-checkout-or-origin")
    def check_operator():
        require(inherited_worker(dispatch_state)==worker and live_guard() is True,"live-operational-guard")
        require(call(["ss","-H","-ltnp","sport = :47799"],timeout=6)==b"","fileproxy-listener-active")
    check_operator();public_repo()
    require(public_tip(source,2019)==OLD,"annual-public-head-drift")
    verify_frozen(source,sealed);validate_proof(draft,core)
    scratch=scratch_repo(state,source,draft);g=commands(scratch);scope_proof(scratch)
    require(g("merge-base","--is-ancestor",LOCAL,OLD)==b"","unexpected-local-commit")
    original=workflow_states()
    require(idle(),"one-or-more-writers-running")
    if not apply:
        check_operator()
        return {"status":"2019-dry-run-ready","tree":FINAL,"writerCount":2,"originalStates":list(original.values()),
                "localSealComparedByteForByte":True,"annualRefsChanged":False,"published":False}

    logpath=state/"activation-transition.jsonl"
    def log(event,commit=None):
        fd=os.open(logpath,os.O_WRONLY|os.O_CREAT|os.O_APPEND|os.O_NOFOLLOW,0o600)
        with os.fdopen(fd,"a") as f:
            f.write(json.dumps({"event":event,"tree":FINAL,"baseline":OLD,"originalStates":original,"commit":commit},sort_keys=True)+"\n")
            f.flush();os.fsync(f.fileno())
    log("pre-publication-verified")
    changed=[];attempted=False;commit=None
    try:
        check_operator()
        require(workflow_states()==original and idle() and public_tip(source,2019)==OLD,"writer-fence-input-drift")
        for i,old in original.items():
            if old=="active":
                log("begin-writer-disable-"+str(i))
                gh(ep(i)+"/disable","PUT")
                changed.append(i)
                require(workflow_states()[i]=="disabled_manually","annual-writer-disable-failed")
        expected={i:"disabled_manually" if old=="active" else old for i,old in original.items()}
        for _ in range(7):
            if idle():break
            time.sleep(5)
        else:raise ValueError("annual-writers-did-not-drain")
        time.sleep(12)
        check_operator()
        require(workflow_states()==expected and idle() and public_tip(source,2019)==OLD,"annual-writer-fence-lost")
        commit=g("commit-tree",FINAL,"-p",OLD,"-m","Activate the verified 2019 Archive V2 layout").decode().strip()
        require(SHA.fullmatch(commit) and g("show","-s","--format=%P",commit).decode().strip()==OLD and
                g("show","-s","--format=%T",commit).decode().strip()==FINAL,"public-commit-proof")
        hook=scratch/"guard-hooks";hook.mkdir(mode=0o700)
        path=hook/"pre-push"
        fd=os.open(path,os.O_WRONLY|os.O_CREAT|os.O_EXCL|os.O_NOFOLLOW,0o700)
        with os.fdopen(fd,"w") as f:f.write(hook_text(commit))
        # Freshly hash exact tracked/untracked state while both writers are
        # held. Guard must also recheck FileProxy/queues/previous cohort here.
        verify_frozen(source,sealed);validate_proof(draft,core);check_operator()
        require(workflow_states()==expected and idle() and public_tip(source,2019)==OLD,"pre-push-fence-lost")
        attempted=True
        log("normal-fast-forward-attempt",commit)
        g("push","--porcelain","--no-follow-tags","--recurse-submodules=no",
          URL,f"{commit}:refs/heads/main",hook=hook,timeout=180)
        require(public_tip(source,2019)==commit,"annual-public-push-not-proved")
        log("public-main-confirmed-keep-writers-held",commit)
        check_operator()
        require(workflow_states()==expected and idle() and verify_frozen(source,sealed),"post-push-state-drift")
        return {"status":"2019-public-commit-verified-pages-pending","sourceRevision":OLD,"annualRevision":commit,
                "tree":FINAL,"annualWriterCountHeld":2,"localFilesUnchanged":True,"pagesDeploymentVerified":False,
                "published":True}
    finally:
        # Never re-enable after an ambiguous push or after any confirmed push.
        # Failure before push: only restore positively changed, originally-active
        # writers if main still matches its exact old oid.
        if changed and not attempted:
            can_restore=False
            try:can_restore=public_tip(source,2019)==OLD
            except Exception:pass
            if can_restore:
                for i in reversed(changed):
                    try:
                        current=workflow_states()[i]
                        if current=="disabled_manually":
                            gh(ep(i)+"/enable","PUT")
                            require(workflow_states()[i]=="active","writer-rollback-failed")
                            log("pre-push-original-writer-restored-"+str(i))
                    except Exception:
                        log("pre-push-writer-rollback-unverified-"+str(i))
