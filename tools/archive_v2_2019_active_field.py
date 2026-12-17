#!/usr/bin/env python3
"""Identify only the fixed public manifest field behind 2019's active residual."""
import argparse
import ast
from collections import Counter
import hashlib
import json
from pathlib import Path,PurePosixPath
import re
import sys
import tarfile
from types import SimpleNamespace
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_classify_2022 import digest,git,private,require
from archive_v2_2019_residual_three import EVIDENCE,SEAL,SEALED_HEAD,assess,known_helper,parse,proven_receipt,safe_path
from archive_v2_2019_host_byte_parity import OLD,NEW,identity,tree,sameexcept
from archive_v2_2019_residual_disposition import ref_check,active_refs,scope

PUBLIC="9c7f3d282c24b432f0b481839de59e9e1a349a5c"
DISPOSITION="39f0aec0f4bacba06c94cb260f1cb1dbb51d8042"
DISPOSITION_BLOB="27260259d4ab4611c1369edabaa170847d3e8625"
RECEIPT_PATH="debug/archive-v2-2019-residual-disposition-v1.ts"
MANIFEST="data/manifest.json"
MANIFEST_BLOB="5bd04b2fbd0d7490ab7d5c59465881780deaeb98"
PORTAL="data/index/portal.index.json"
SHA=re.compile(r"[0-9a-f]{40}")
TX=re.compile(r"[0-9a-f]{64}")
MAX_INDEX=64*1024**2

def decision_receipt(core):
    entry=git(core,"--no-replace-objects","ls-tree","-z",DISPOSITION,"--",RECEIPT_PATH)
    require(entry==f"100644 blob {DISPOSITION_BLOB}\t{RECEIPT_PATH}\0".encode(),"disposition-receipt-pin")
    raw=git(core,"--no-replace-objects","cat-file","blob",DISPOSITION_BLOB)
    require(len(raw)<65536 and b"CHISEL ARCHIVE STAGE EXIT CODE=0" in raw,"disposition-receipt-terminal")
    rows=[parse(l) for l in raw.splitlines() if l.startswith(b"{")]
    require(len(rows)==1 and rows[0]["status"]=="private-residual-disposition-proof" and
            rows[0]["activationBlockingHolds"]==3 and rows[0]["privatelyPreservedInVerifiedSeal"]==3 and
            rows[0]["annualReaderWriterScopeCounts"]==
            {"explicit-active-reference":1,"not-in-reviewed-active-namespace":2},"disposition-receipt-shape")

def direct_ref(d,keys,base=""):
    item=d
    for key in keys:
        if not isinstance(item,dict):return None
        item=item.get(key)
    if not isinstance(item,str) or ":" in item:return None
    value=item.removeprefix("./").rstrip("/")
    if not safe_path(value):return None
    return base+value

def field(new,candidate,active):
    def get(p):
        require(p in candidate,"reader-config-absent")
        b=git(new,"--no-replace-objects","show",NEW+":"+p)
        require(len(b)<2*1024**2,"reader-config-oversize")
        return parse(b)
    manifest=get(MANIFEST); archive=get("archive.json")
    weekly=get("data/weekly.manifest.json")
    pairs=[("promotedIndex",direct_ref(manifest,("promotedIndex",),"data/")),
           ("defaultIndex",direct_ref(manifest,("defaultIndex",),"data/")),
           ("weeklyDefaultIndex",direct_ref(weekly,("defaultIndex",),"data/")),
           ("archiveCatalogIndex",direct_ref(archive,("catalog","index"))),
           ("archiveCatalogManifest",direct_ref(archive,("catalog","manifest"))),
           ("archiveCustodyRoot",direct_ref(archive,("catalog","transactions")))]
    names={n for n,p in pairs if p==active}
    if any(isinstance(x,dict) and direct_ref(x,("path",),"data/")==active for x in weekly.get("pages",[])):
        names.add("weeklyPagePath")
    return (next(iter(names)) if len(names)==1 else "unknown-or-multiple-public-fields"),manifest

def forwarder_candidate_collision(path,candidate):
    # Exact paths, tracked file/symlink parents, and candidate children all
    # make a later local checkout nontrivial. The read-only proof never merges it.
    bits=PurePosixPath(path)
    return path in candidate or any(str(p) in candidate for p in bits.parents if str(p)!=".") or \
        any(p.startswith(path+"/") for p in candidate)

def historical_exact(archive, active, item):
    # Positive exact proof only, limited to immutable public-main ancestry.
    # Missing/shallow history is not proof that bytes were never public.
    # Never derive any ref from the sealed file.
    oid=item["sealed"][2]
    try:
        seen=git(archive,"--no-replace-objects","log","--full-history","--format=%H",
                 "--max-count=129",PUBLIC,"--",active).decode().splitlines()
        for h in seen[:128]:
            require(SHA.fullmatch(h),"history-shape")
            row=git(archive,"--no-replace-objects","ls-tree","-z",h,"--",active)
            if row==f'100644 blob {oid}\t{active}\0'.encode():return True
    except Exception:pass
    return False

def rowkey(row):
    s=row["summary"];id=row["txid"]
    require(TX.fullmatch(id) and row["coin"]==s["coin"]=="bsv" and s["txid"]==id,"private-row-identity")
    return id

def allowed_routes(id,year,row):
    s=row["summary"]; height=s.get("blockHeight")
    require(type(height) is int and height>0,"record-height")
    root=f"bsv/{height//1000}/{height}/{id}.json"
    old=f"transactions/bsv/{id}.json"
    alt=f"transactions/bsv/{id[:2]}/{id}.json"
    require(row.get("rawPath") in (root,old,alt) and row.get("archivePathBase") in (None,"root") and
            row.get("archiveYear") in (None,year),"private-row-routing")
    return root

def public_subset(index,official,manifest):
    try:
        doc=parse(index);pub=parse(official)
        items=doc if isinstance(doc,list) else doc["transactions"]
        clean={rowkey(row):row for row in pub["transactions"]}
        if not isinstance(items,list) or not items or len(items)>22285:return False,False
        ids=set(); layout={"rawPath","archivePathBase","archiveYear"}
        for r in items:
            key=rowkey(r)
            require(key not in ids and key in clean and allowed_routes(key,2019,r)==clean[key]["rawPath"],"private-row-not-public")
            ids.add(key)
            require({k:v for k,v in r.items() if k not in layout}==
                    {k:v for k,v in clean[key].items() if k not in layout},"private-row-metadata")
        # True here does not disclose membership/order/other private envelope
        # fields and emphatically does not authorize projection publication.
        return True,(manifest.get("promotedRecords")==len(items))
    except Exception:return False,False

def public_default_replay(repo, legacy, entries, public_manifest, sealed_digest, sealed_entry):
    """Reconstruct exact legacy promotion bytes ONLY from official public inputs."""
    source="promote.py"
    expect="935640926e4c2867cb855e47bd1bba3d0124daa2"
    require(legacy[source]==("100644","blob",expect),"promotion-writer-pin")
    code=git(repo,"--no-replace-objects","show",PUBLIC+":"+source)
    require(hashlib.sha1(f"blob {len(code)}\0".encode()+code).hexdigest()==expect,"promotion-writer-bytes")
    fns=[n for n in ast.parse(code,filename="public-promotion.py").body
         if isinstance(n,ast.FunctionDef) and n.name=="classify"]
    require(len(fns)==1 and not fns[0].decorator_list,"promotion-classifier-shape")
    ns={"re":re,"WORDS":re.compile(r"[^\W\d_]+(?:['’][^\W\d_]+)?",re.UNICODE)}
    exec(compile(ast.Module(body=fns,type_ignores=[]),"public-promotion-classify.py","exec"),ns)
    args=SimpleNamespace(min_chars=40,min_words=6)
    body=git(repo,"--no-replace-objects","show",PUBLIC+":"+PORTAL)
    upgraded=git(repo,"--no-replace-objects","show",NEW+":"+PORTAL)
    require(len(body)<=MAX_INDEX and len(upgraded)<=MAX_INDEX,"public-portal-size")
    original=parse(body);candidate=parse(upgraded)
    by={rowkey(r):r for r in candidate["transactions"]}
    require(len(by)==len(candidate["transactions"])==22285,"candidate-record-count")
    seen=set(); subset=[]; v2=[]
    for row in original["transactions"]:
        tid=str(row.get("txid",""))
        if row.get("coin")!="bsv" or not TX.fullmatch(tid) or tid in seen:continue
        seen.add(tid)
        direct=f"data/transactions/bsv/{tid}.json"
        shard=f"data/transactions/bsv/{tid[:2]}/{tid}.json"
        hit=legacy.get(direct)
        if hit and hit[:2]==("100644","blob"):
            include=True; src=hit
        elif (src:=legacy.get(shard)) and src[:2]==("100644","blob"):
            include=bool(ns["classify"](row.get("summary") or {},args))
        else:continue
        if not include:continue
        subset.append({**row,"rawPath":direct.removeprefix("data/")})
        normalized=by[tid]
        target=allowed_routes(tid,2019,row)
        require(normalized["rawPath"]==target and entries.get(target)==src,"promoted-canonical-byte-proof")
        v2.append(normalized)
    data=(json.dumps({**original,"transactions":subset},ensure_ascii=True,indent=2)+"\n").encode()
    matches=hashlib.sha256(data).hexdigest()==sealed_digest and \
            hashlib.sha1(f"blob {len(data)}\0".encode()+data).hexdigest()==sealed_entry[2]
    declared=bool(subset) and len(subset)==public_manifest.get("promotedRecords")
    return declared,matches,bool(declared and matches and len(v2)==len(subset))

def run(a):
    proven_receipt(a.chisel);ref_check(a.chisel);decision_receipt(a.chisel)
    private(a.sealed)
    old=identity(a.old_draft,OLD);new=identity(a.draft,NEW)
    entries=tree(new,NEW);legacy=tree(new,PUBLIC)
    require(sameexcept(tree(old,OLD),entries,".github/workflows/pages.yml") and
            legacy[MANIFEST][2]==entries[MANIFEST][2]==MANIFEST_BLOB,"public-manifest-drift")
    refs=active_refs(new,entries)
    ev=a.old_draft/"2019-preservation-review.json";sm=a.sealed/"manifest.json";tar=a.sealed/"untracked.tar"
    require(digest(ev)==EVIDENCE and digest(sm)==SEAL,"seal-digests")
    doc=parse(ev.read_bytes());meta=parse(sm.read_bytes())
    require(doc["seal"]==SEAL and meta["archive"]=="chisel_2019" and meta["localRevision"]==SEALED_HEAD
            and meta["base"] is None and meta["fileCount"]==118,"seal-contract")
    rows=doc["details"]
    require(len(rows)==121 and len({(r["phase"],r["path"]) for r in rows})==121 and
            Counter((r["phase"],r["classification"]) for r in rows)==
             {("unstaged","noncustody-review"):3,("untracked","noncustody-review"):89,
              ("untracked","identical-retained"):29},"sealed-coverage")
    pool=[r for r in rows if r["phase"]=="untracked" and r["classification"]=="noncustody-review"]
    require(sum(r["path"].startswith("core/") for r in pool)==85 and sum(known_helper(r) for r in pool)==1,"covered-count")
    selected={r["path"]:r for r in pool if not r["path"].startswith("core/") and not known_helper(r)}
    require(len(selected)==3 and all(safe_path(p) for p in selected),"residual-count")
    active=[p for p in selected if scope(p,refs)=="explicit-active-reference"]
    outside=[p for p in selected if scope(p,refs)=="not-in-reviewed-active-namespace"]
    require(len(active)==1 and len(outside)==2,"scope-drift")
    active=active[0]; field_name,manifest=field(new,entries,active)
    tar_sha=digest(tar);require(tar_sha==meta["artifactDigests"]["untracked.tar"],"tar-pin")
    residual_category=Counter();seen=set(); private_index=None
    with tarfile.open(tar,"r:") as bundle:
        for member in bundle:
            if member.name not in selected:continue
            require(member.name not in seen,"duplicate-residual")
            seen.add(member.name)
            cat=assess(member,bundle,selected[member.name]);residual_category[cat]+=1
            if member.name==active and field_name=="promotedIndex" and cat=="archive-custody-or-index" and \
               member.isfile() and 0<member.size<=MAX_INDEX:
                # No other body is parsed; output only comparison booleans.
                with bundle.extractfile(member) as f:private_index=f.read(MAX_INDEX+1)
                require(len(private_index)==member.size and hashlib.sha256(private_index).hexdigest()==
                        selected[active]["sha256"],"private-index-identity")
    require(seen==set(selected) and residual_category==
            {"archive-custody-or-index":1,"archive-package":1,"unresolved-symlink":1},"residual-drift")
    host_archive=a.archive.resolve(strict=True)
    require(host_archive.name=="chisel_2019" and
            git(host_archive,"rev-parse","--show-toplevel").decode().strip()==str(host_archive),"unexpected-archive")
    public_known=historical_exact(host_archive,active,selected[active])
    public_rows=None; declaration_count_matches=None
    if private_index is not None:
        public_index=git(new,"--no-replace-objects","show",NEW+":"+PORTAL)
        require(len(public_index)<=MAX_INDEX,"candidate-index-size")
        public_rows,declaration_count_matches=public_subset(private_index,public_index,manifest)
    public_replay=None; replay_count=None; canonical=None
    if field_name=="promotedIndex":
        replay_count,public_replay,canonical=public_default_replay(new,legacy,entries,manifest,
                                                     selected[active]["sha256"],selected[active]["sealed"])
    require((digest(ev),digest(sm),digest(tar))==(EVIDENCE,SEAL,tar_sha),"seal-changed")
    conflicts=sum(forwarder_candidate_collision(p,entries) for p in outside)
    return {"status":"private-active-field-proof","manifestField":field_name,
            "ordinaryPublicBytesAtReference":active in legacy,"candidateBytesAtReference":active in entries,
            "sealedExactObjectFoundInPublicMainAncestry":public_known,
            "sealedRowsMatchPublicCanonicalRecordData":public_rows,
            "sealedCountMatchesPublicManifestDeclaration":declaration_count_matches,
            "publicDefaultReplayMatchesManifestDeclaration":replay_count,"publicDefaultReplayMatchesSealedByteForByte":public_replay,
            "canonicalProjectionReadyWithoutPrivateInput":canonical,
            "selectionOrderProvenPublicOrRegenerable":bool(public_known or public_replay),
            "outsideReviewedScopeSealed":2,"outsideCandidatePathConflicts":conflicts,
            "privateOriginalsUntouched":True,"published":False,"activationReady":False}

def main():
    p=argparse.ArgumentParser()
    for n in ("old-draft","draft","sealed","chisel","archive"):p.add_argument("--"+n,required=True,type=Path)
    try:r=run(p.parse_args())
    except Exception as e:
        r={"status":"blocked-active-field-proof","reasonClass":type(e).__name__,
           "activationReady":False,"published":False}
        if type(e) is ValueError and re.fullmatch("[a-z-]+",str(e)):r["reason"]=str(e)
    print(json.dumps(r,sort_keys=True))
    return 0 if r["status"]=="private-active-field-proof" else 2
if __name__=="__main__":sys.exit(main())
