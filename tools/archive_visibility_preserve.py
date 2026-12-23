#!/usr/bin/env python3
"""Preserve the exact reviewed local-only MVC capture, without publishing.

A private Git ref protects the full original local history. A separate private
candidate commit based only on public main contains the canonical raw pair.
Only validated structural metadata and aggregate kind are printed.
"""
import base64
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
import tempfile

from archive_visibility_reconcile import URL, git, tree
from archive_v2_pages import coordinates

LOCAL="cf1e538fa35c709ba05fbd5cbfc605d3e8cc47ef"
PUBLIC="c15f90f39386c2d1ff6e5b90f0f33034bd99addd"
BACKUP="refs/heads/archive-visibility-preserved-20261223"
CANDIDATE="refs/heads/archive-visibility-candidate-20261223"


def ensure_ref(repo, name, oid):
    prior=git(repo,"rev-parse","--verify",name,check=False)
    if prior.returncode==0:
        if prior.stdout.decode().strip()!=oid:
            raise ValueError("preservation-ref-conflict")
    else:
        git(repo,"update-ref",name,oid,"0"*40)


def exact_pair(a,b):
    extra=set(a)-set(b)
    if len(extra)!=2 or any(a[p]!=b[p] for p in a.keys()&b.keys()):
        raise ValueError("custody-comparison-drift")
    wire=next((p for p in extra if p.endswith(".tx")),None)
    if not wire or wire.removesuffix(".tx")+".meta.json" not in extra:
        raise ValueError("native-pair-required")
    row=coordinates(wire)
    if not row or row[0]!="mvc" or row[3]!="tx":
        raise ValueError("mvc-native-pair-required")
    return wire,wire.removesuffix(".tx")+".meta.json",row


def candidate_commit(repo, a, pair, public, state):
    # A temporary Git index (not the repository's active index) ensures the
    # candidate cannot contain local-only history, files or unrelated edits.
    with tempfile.TemporaryDirectory(prefix="archive-candidate-",dir=state) as tmp:
        env={**os.environ,"GIT_INDEX_FILE":str(Path(tmp)/"index"),
             "GIT_TERMINAL_PROMPT":"0","GIT_OPTIONAL_LOCKS":"0"}
        def g(*args):
            return subprocess.check_output(["git","-C",str(repo),*args],env=env,stderr=subprocess.DEVNULL,timeout=90).decode().strip()
        g("read-tree",public)
        for path in pair:
            g("update-index","--add","--cacheinfo",f"100644,{a[path]},{path}")
        oid=g("write-tree")
        old=git(repo,"rev-parse","--verify",CANDIDATE,check=False)
        if old.returncode==0:
            commit=old.stdout.decode().strip()
            if g("rev-parse",commit+"^{tree}")!=oid or g("rev-parse",commit+"^")!=public:
                raise ValueError("candidate-ref-conflict")
        else:
            commit=g("commit-tree",oid,"-p",public,"-m","Preserve verified local MVC native record")
        if set(g("diff-tree","--no-commit-id","--name-only","-r",public,commit).splitlines())!=set(pair):
            raise ValueError("candidate-diff-not-exact")
        ensure_ref(repo,CANDIDATE,commit)
        return commit


def run(state,core):
    fp=(Path.home()/"mnt/fileProxy").resolve(strict=True)
    sys.path.insert(0,str(fp))
    from fileproxy.core import load_config,roots_from
    from fileproxy.archive_audit import archive_year
    from fileproxy.archive_paths import detect_layout
    from fileproxy.content_guard import require_available
    from fileproxy.transaction_catalog import read_native_capture
    from fileproxy.js_bridge import runner_path
    roots=[base for name,base in roots_from(load_config()).items() if archive_year(name,base)=="2026"]
    if len(roots)!=1:raise ValueError("ambiguous-archive")
    repo=detect_layout(roots[0]).repo
    if git(repo,"branch","--show-current").stdout.strip()!=b"main" or git(repo,"rev-parse","HEAD").stdout.decode().strip()!=LOCAL:
        raise ValueError("local-ref-drift")
    if git(repo,"status","--porcelain=v1","--untracked-files=normal").stdout:
        raise ValueError("local-worktree-dirty")
    remote,ref=git(repo,"ls-remote","--exit-code",URL,"refs/heads/main",timeout=30).stdout.decode().split()
    if remote!=PUBLIC or ref!="refs/heads/main":raise ValueError("public-ref-drift")
    a,ai=tree(repo,LOCAL);b,bi=tree(repo,PUBLIC)
    if len(ai-bi)!=1 or len(bi-ai)!=1671:raise ValueError("identity-comparison-drift")
    wire,sidecar,row=exact_pair(a,b)
    identity=row[2];require_available(identity)
    # Protect all old commits even if the later candidate or classification fails.
    ensure_ref(repo,BACKUP,LOCAL)
    for rel in (wire,sidecar):
        path=repo/rel
        st=path.lstat()
        if not stat.S_ISREG(st.st_mode) or path.resolve()!=path:
            raise ValueError("nonregular-custody")
        if git(repo,"hash-object","--",rel).stdout.decode().strip()!=a[rel]:
            raise ValueError("worktree-blob-drift")
    meta,doc,raw=read_native_capture(repo/wire,wire,"2026",include_bytes=True,path_base="root")
    if doc.get("blockHeight")!=row[1] or not re.fullmatch(r"[a-f0-9]{64}",str(doc.get("blockHash",""))):
        raise ValueError("missing-block-metadata")
    # Native interpreter independently recomputes the MVC txid and transforms
    # the content. Do not emit the returned payload or guessed titles.
    runner=runner_path(load_config(),core)
    result=subprocess.run(["node",str(runner),"mvc","--native"],input=json.dumps({"metadata":doc,"wireBase64":base64.b64encode(raw).decode("ascii")}).encode(),
                          capture_output=True,check=True,timeout=25)
    decoded=json.loads(result.stdout)
    if decoded.get("schema")!="chisel-transform-v1" or decoded.get("coin")!="mvc" or decoded.get("txid")!=identity:
        raise ValueError("native-transform-mismatch")
    if git(repo,"rev-parse","HEAD").stdout.decode().strip()!=LOCAL or git(repo,"status","--porcelain=v1","--untracked-files=normal").stdout:
        raise ValueError("local-worktree-drift")
    # Reject unexpected sidecar fields before staging a potential public commit.
    allowed={"schema","coin","txid","txidAlgorithm","txidVerified","wireSha256","size","version",
             "blockHash","blockHeight","blockOrdinal","blockTime","selectionReasons","source","verification"}
    if set(doc)-allowed:raise ValueError("sidecar-review-required")
    source=doc.get("source")
    if source not in ("https://api.microvisionchain.com/open-api-mvc","https://api.microvisionchain.com"):
        raise ValueError("sidecar-source-review-required")
    reasons=doc.get("selectionReasons",[])
    if not isinstance(reasons,list) or any(not isinstance(v,str) or not re.fullmatch(r"[a-z0-9-]{1,64}",v) for v in reasons):
        raise ValueError("selection-reason-review-required")
    if "verification" in doc and doc["verification"]!="txid-and-provider-merkle":
        raise ValueError("verification-review-required")
    commit=candidate_commit(repo,a,(wire,sidecar),PUBLIC,state)
    kind=decoded.get("kind")
    print(json.dumps({"stage":"local-only-native-preserved","localRevision":LOCAL,"publicRevision":PUBLIC,
                      "backupRefVerified":True,"candidate":commit,"txid":identity,"height":row[1],
                      "wireSha256":hashlib.sha256(raw).hexdigest(),"nativeBytes":len(raw),
                      "kind":kind if kind in {"text","image","file","unknown","encrypted","yaml","json","code"} else "other",
                      "titlePresent":bool(decoded.get("title")),"blockInclusionIndependentlyVerified":False,
                      "nativeIdentityVerified":True,"providerRequests":0,"publicRefsChanged":False,"activeCheckoutChanged":False},sort_keys=True),flush=True)


if __name__=="__main__":
    try:run(Path(sys.argv[1]).resolve(strict=True),Path(sys.argv[2]).resolve(strict=True))
    except (ValueError,OSError,subprocess.SubprocessError,KeyError,TypeError) as e:
        reason=str(e) if type(e)==ValueError and re.fullmatch(r"[a-z-]{3,80}",str(e)) else type(e).__name__
        print(json.dumps({"stage":"preservation-blocked","reason":reason}),flush=True)
        sys.exit(1)
