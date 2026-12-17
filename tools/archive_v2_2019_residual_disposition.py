#!/usr/bin/env python3
"""Narrow, read-only disposition proof for the 2019 sealed residual three."""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path,PurePosixPath
import re
import sys
import tarfile

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_classify_2022 import digest,git,private,require
from archive_v2_2019_residual_three import (
    EVIDENCE,SEAL,SEALED_HEAD,assess,known_helper,parse,proven_receipt,safe_path,
)
from archive_v2_2019_host_byte_parity import OLD,NEW,CORE,identity,tree,sameexcept

PUBLIC="9c7f3d282c24b432f0b481839de59e9e1a349a5c"
RECEIPT="708ec09b58e57c2e5a8bf4156e9f5a1d416f50bb"
RECEIPT_BLOB="669aeea3342598d3b87eed5a44514834f9601398"
RECEIPT_PATH="debug/archive-v2-2019-last-preflight-v2.ts"
ACTUAL_COHORT="85547923bf84ec7f7873b4bb45be453988ceae23416ada690a49549ae8210bd4"
OLD_CATEGORIES={"archive-custody-or-index":1,"archive-package":1,"unresolved-symlink":1}
ACTIVE_TOP={"data","bsv","bitcoin","mvc","litecoin","digibyte","dogecoin","ravencoin","xec","ecash",
            "evm","chisel_data","curated","metadata","index","core",".github","tools","scripts"}
FIXED_FIELDS={
    "archive.json":("",),
    "data/manifest.json":("data/",),
    "chisel.portal.config.json":("",),
    "data/weekly.manifest.json":("data/",),
    "data/index/custody/manifest.json":("data/index/custody/",),
}
ACTIVE_ROOT_FILES={"archive-layout.json","archive.json","chisel.portal.config.json","build_archive.py",
                   "archive_layout.py","refresh_v2_custody.py","archive_core.py","index.html"}
MANAGED_OLD_DATA=re.compile(r"data/transactions/bsv/(?:(?P<shard>[0-9a-f]{2})/)?(?P<id>[0-9a-f]{64})\.(?P<fmt>json|tx)")
MANAGED_NEW_DATA=re.compile(r"bsv/(0|[1-9][0-9]*)/([1-9][0-9]*)/([0-9a-f]{64})\.(json|tx)")
DERIVED_V1=re.compile(r"data/index/(?:custody/(?:manifest|[0-9a-f]{2})\.json|weekly/2019-W[0-9]{2}/(?:all|bsv)-[0-9]{4}-[0-9a-f]{16}\.json)")
# Only mechanical bytecode for the already-vetted annual helper is eligible
# for the explicit private-cache exception; arbitrary .pyc is never assumed disposable.
CACHE=re.compile(r"__pycache__/archive_core\.cpython-[0-9]{2,3}(?:\.opt-[12])?\.pyc")

def ref_check(core):
    ent=git(core,"--no-replace-objects","ls-tree","-z",RECEIPT,"--",RECEIPT_PATH)
    require(ent==f"100644 blob {RECEIPT_BLOB}\t{RECEIPT_PATH}\0".encode(),"last-preflight-pin")
    raw=git(core,"--no-replace-objects","cat-file","blob",RECEIPT_BLOB)
    require(len(raw)<64*1024 and b"CHISEL ARCHIVE STAGE EXIT CODE=0" in raw,"last-preflight-not-terminal")
    rows=[parse(s) for s in raw.splitlines() if s.startswith(b"{")]
    first=[r for r in rows if r.get("status")=="three-residuals-classified"]
    last=[r for r in rows if r.get("status")=="private-host-vendor-byte-proof"]
    require(len(first)==len(last)==1 and first[0].get("categoryCounts")==OLD_CATEGORIES and first[0]["classified"]==3
            and last[0]["tree"]==NEW and last[0]["verifiedVendorFiles"]==132 and last[0]["wholeVendorExact"] is True
            and last[0]["nodeCohortFiles"]==10 and last[0]["nodeCohortSha256"]==ACTUAL_COHORT
            and last[0]["productionPagesNode24Retained"] is True,"last-preflight-shape")

def active_refs(repo,entries):
    refs=set()
    def visit(o,bases):
        if isinstance(o,dict):
            for v in o.values():visit(v,bases)
        elif isinstance(o,list):
            for v in o:visit(v,bases)
        elif isinstance(o,str) and 0<len(o)<1024 and "\\" not in o and "\0" not in o:
            p=o.removeprefix("./").rstrip("/")
            if safe_path(p) and ":" not in p and ("/" in p or "." in p):
                refs.add(p)
                for b in bases:refs.add(b+p)
    for p,bases in FIXED_FIELDS.items():
        require(p in entries,"active-config-missing")
        b=git(repo,"--no-replace-objects","show",NEW+":"+p)
        require(len(b)<2*1024**2,"active-config-oversize")
        visit(parse(b),bases)
    return refs

def intersects(p, paths):
    return any(p==q or p.startswith(q+"/") or q.startswith(p+"/") for q in paths)

def scope(p,refs):
    top=p.split("/",1)[0]
    if intersects(p,refs):return "explicit-active-reference"
    if top in ACTIVE_TOP or p in ACTIVE_ROOT_FILES:return "active-archive-namespace"
    return "not-in-reviewed-active-namespace"

def candidate_redirect(p, ent, candidate):
    m=MANAGED_OLD_DATA.fullmatch(p)
    if not m or m["shard"] not in (None,m["id"][:2]):return False
    ids=[(q,v) for q,v in candidate.items() if q.endswith(f"/{m['id']}.{m['fmt']}")
         and (z:=MANAGED_NEW_DATA.fullmatch(q)) and int(z[1])==int(z[2])//1000]
    return len(ids)==1 and ent==ids[0][1] and ent[:2]==("100644","blob")

def classify(item, category, legacy, candidate, refs):
    p=item["path"]; entry=tuple(item["sealed"])
    region=scope(p,refs)
    after=candidate.get(p)
    # Exact public preservation at the same path wins, without reading link
    # targets or unpacking content. But never treat a published symlink as
    # validation of its link target or of active archive reads through it.
    if after==entry and entry[:2] in {("100644","blob"),("100755","blob")}:
        return "exact-candidate-bytes",region,False
    if category=="archive-custody-or-index":
        if candidate_redirect(p,entry,candidate):return "exact-canonical-custody-reroute",region,False
        # The audited 2019 tree replaced exact old public derived pages/shards.
        # Deletions are acceptable only when the private bytes are that exact
        # old Git object and the audited candidate has the replacement manifest.
        if (legacy.get(p)==entry and entry[:2]==("100644","blob") and
            ((DERIVED_V1.fullmatch(p) and "data/weekly.manifest.json" in candidate
               and "data/index/custody/manifest.json" in candidate) or
             (p=="data/weekly.manifest.json" and candidate.get(p) is not None)) and
            (p not in refs or candidate.get(p) is not None)):
            return "already-audited-derived-v1-object",region,False
        return "private-custody-or-index-unique-or-unresolved",region,True
    if category=="archive-package":
        # A generic archive extension proves neither inactivity nor redundant
        # contents. Don't unpack. Preserve only its exact sealed bytes.
        if region=="not-in-reviewed-active-namespace" and any(
                row==entry and row[:2]==("100644","blob") for row in candidate.values()):
            return "exact-package-bytes-retained-elsewhere",region,False
        return "private-opaque-package-provenance-unresolved",region,True
    require(category=="unresolved-symlink","unexpected-residual-class")
    # Never read live symlinks and never lexically use the sealed target for
    # Git or filesystem lookup. Matching link text isn't a target proof.
    return "private-link-target-not-evaluated",region,True

def run(a):
    proven_receipt(a.chisel);ref_check(a.chisel)
    private(a.sealed)
    old=identity(a.old_draft,OLD); new=identity(a.draft,NEW)
    prev=tree(old,OLD); candidate=tree(new,NEW)
    require(sameexcept(prev,candidate,".github/workflows/pages.yml"),"draft-diff-drift")
    legacy=tree(new,PUBLIC)
    refs=active_refs(new,candidate)
    e=a.old_draft/"2019-preservation-review.json";m=a.sealed/"manifest.json"; t=a.sealed/"untracked.tar"
    require(digest(e)==EVIDENCE and digest(m)==SEAL,"seal-identity")
    ev=parse(e.read_bytes());meta=parse(m.read_bytes())
    require(ev["seal"]==SEAL and meta["archive"]=="chisel_2019" and meta["localRevision"]==SEALED_HEAD
            and meta["base"] is None and meta["fileCount"]==118,"seal-contract")
    rows=ev["details"]
    require(len(rows)==121 and len({(r["phase"],r["path"]) for r in rows})==121 and
            Counter((r["phase"],r["classification"]) for r in rows)==
            {("unstaged","noncustody-review"):3,("untracked","noncustody-review"):89,
             ("untracked","identical-retained"):29},"evidence-coverage")
    pool=[r for r in rows if r["phase"]=="untracked" and r["classification"]=="noncustody-review"]
    require(sum(r["path"].startswith("core/") for r in pool)==85 and sum(known_helper(r) for r in pool)==1,"covered-evidence-count")
    selected={r["path"]:r for r in pool if not r["path"].startswith("core/") and not known_helper(r)}
    require(len(selected)==3 and all(safe_path(p) for p in selected),"residual-selection")
    th=digest(t);require(th==meta["artifactDigests"]["untracked.tar"],"tar-drift")
    categories=Counter();disposition=Counter();active=Counter();seen=set();blocked=0
    with tarfile.open(t,"r:") as bundle:
        for member in bundle:
            if member.name not in selected:continue
            require(member.name not in seen,"duplicate-residual")
            it=selected[member.name]; cat=assess(member,bundle,it)
            verdict,region,hold=classify(it,cat,legacy,candidate,refs)
            blocked+=int(hold);categories[cat]+=1;disposition[verdict]+=1;active[region]+=1;seen.add(member.name)
    require(seen==set(selected) and categories==OLD_CATEGORIES and
            (digest(t),digest(e),digest(m))==(th,EVIDENCE,SEAL),"residual-drift")
    return {"status":"private-residual-disposition-proof","categoryCounts":dict(categories),
            "dispositionCounts":dict(disposition),"annualReaderWriterScopeCounts":dict(active),
            "activationBlockingHolds":blocked,"privatelyPreservedInVerifiedSeal":3,
            "unknownPackagesUnpacked":False,"linkTargetsFollowed":False,
            "scopeLimitedToReviewedAnnualInputs":True,"activationReady":False,"published":False}

def main():
    p=argparse.ArgumentParser()
    for n in ("old-draft","draft","sealed","chisel"):p.add_argument("--"+n,required=True,type=Path)
    try:r=run(p.parse_args())
    except Exception as e:
        r={"status":"blocked-private-residual-proof","reasonClass":type(e).__name__,
           "activationReady":False,"published":False}
        if type(e) is ValueError and re.fullmatch("[a-z-]+",str(e)):r["reason"]=str(e)
    print(json.dumps(r,sort_keys=True))
    return 0 if r["status"]=="private-residual-disposition-proof" else 2
if __name__=="__main__":sys.exit(main())
