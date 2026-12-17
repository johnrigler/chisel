#!/usr/bin/env python3
"""Private cutover config previews; no service, checkout, ref, or deployment changes."""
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
from archive_v2_prepare import ROOT, public_tip
from archive_v2_compare_private_conflicts import strict_json
from archive_v2_reconcile_rehearsal import run_git, SHA

V2_PIN="5892bc6b1af27d0f55695a7df645509e22dec000"
V2_VERSION="2.10.50"
MISSING=object()
PAGES=".github/workflows/pages.yml"
CONFLICTS={2019:1,2020:2,2021:2,2022:1,2027:2}


def git_blob_digest(data):
    return hashlib.sha1(f"blob {len(data)}\0".encode()+data).hexdigest()


def merge_json(base,public,local,path=()):
    # These two fields are deliberate V2 pin choices in the preview only.
    if path==("core","ref"): return V2_PIN,[]
    if path==("core","version"): return V2_VERSION,[]
    if all(isinstance(x,dict) for x in (base,public,local)):
        out={};blocked=[]
        for key in sorted(base.keys()|public.keys()|local.keys()):
            m,err=merge_json(base.get(key,MISSING),public.get(key,MISSING),local.get(key,MISSING),(*path,key))
            blocked.extend(err)
            if m is not MISSING:out[key]=m
        return out,blocked
    def equal(a,b):
        return type(a) is type(b) and a==b
    if equal(public,local) or equal(local,base):return public,[]
    if equal(public,base):return local,[]
    return public,[path]


def manifest_preview(blobs):
    a,b,c=[strict_json(blob) for blob in blobs]
    if not all(isinstance(x,dict) and isinstance(x.get("core"),dict) for x in (a,b,c)):
        raise ValueError("unexpected archive manifest shape")
    # A nested merger preserves non-overlapping local fields even when
    # the outer object is otherwise unchanged. Unknown collisions block.
    data,blocked=merge_json(a,b,c)
    data["core"].update(ref=V2_PIN,version=V2_VERSION)
    return data,blocked


def git_bytes(repo,idx,*args):
    result=run_git(repo,idx,*args)
    if result.returncode:
        raise ValueError("source object unavailable")
    return result.stdout


def public_pages(repo,idx,ref,expected):
    with_ref=git_bytes(repo,idx,"show",f"{ref}:{PAGES}")
    if git_blob_digest(with_ref)!=expected:
        raise ValueError("stale public workflow blob")
    return with_ref


def variants(repo,idx,result):
    if set(result)!={"1","2","3"}:
        raise ValueError("three source stages not available")
    out=[]
    for num in ("1","2","3"):
        mode,oid=result[num]
        if mode not in ("100644","100755") or not SHA.fullmatch(oid):
            raise ValueError("unexpected conflict operand")
        size=int(git_bytes(repo,idx,"cat-file","-s",oid))
        if size>1024*1024:
            raise ValueError("oversized conflict operand")
        content=git_bytes(repo,idx,"cat-file","blob",oid)
        if len(content)!=size or git_blob_digest(content)!=oid:
            raise ValueError("conflict operand integrity mismatch")
        out.append(content)
    return out


def raw_write(dest,content):
    with dest.open("xb") as f:
        f.write(content)


def preview_year(repo,year,row,classification,state):
    ref=row["ref"]
    if not SHA.fullmatch(ref) or public_tip(repo,year)!=ref:
        return {"year":year,"status":"stale-public-ref"}
    out=state/f"chisel_{year}"
    out.mkdir(mode=0o700,parents=False)
    idx=out/"unused-index"
    public=public_pages(repo,idx,ref,row["publicBlob"])
    candidate=row["candidate"].encode()
    if not all(x in candidate for x in (V2_PIN.encode(),b"step",b"archive-layout.json")):
        raise ValueError("missing reviewed V2 Pages pin")
    raw_write(out/"published-pages.yml",public)
    raw_write(out/"candidate-pages.yml",candidate)
    result={"year":year,"status":"preview-only","sourceRef":ref,
            "pagesCandidateSha256":hashlib.sha256(candidate).hexdigest(),"localVariantsSealed":0,
            "pagesCleanMerge":None,"archiveManifestCleanMerge":None,"published":False}
    if year not in CONFLICTS:
        return result
    if classification.is_symlink() or classification.stat().st_size>1024*1024:
        raise ValueError("unsafe private conflict manifest")
    info=strict_json(classification.read_bytes())
    records=info["details"]
    if info["publicBase"]!=ref or len(records)!=CONFLICTS[year] or len({d["path"] for d in records})!=len(records):
        raise ValueError("stale private conflict manifest")
    for n,rec in enumerate(records):
        ops=variants(repo,idx,rec["indexStages"])
        for k,raw in zip(("ancestor","candidate-base","local"),ops):
            raw_write(out/f"conflict-{n}-{k}.sealed",raw)
        result["localVariantsSealed"]+=1
        if rec["path"]==PAGES:
            # Include any local commit-side changes first, then the unstaged
            # patch. Never erase either by treating the public ref as stage 2.
            a=out/f"conflict-{n}-ancestor.sealed"
            merged_base=out/"candidate-after-local-commit-base.yml"
            m=subprocess.run(["git","merge-file","-p","-L","proposed-v2","-L","published-v1",
                              "-L","previous-replay-base",str(out/"candidate-pages.yml"),
                              str(out/"published-pages.yml"),str(out/f"conflict-{n}-candidate-base.sealed")],
                             capture_output=True,timeout=15)
            raw_write(merged_base,m.stdout)
            if m.returncode:
                if not m.stdout: raise ValueError("Pages base merge failed")
                result["pagesCleanMerge"]=False
                continue
            merge=subprocess.run(["git","merge-file","-p","-L","proposed-v2","-L","old-local-base",
                                  "-L","unpublished",str(merged_base),str(a),str(out/f"conflict-{n}-local.sealed")],
                                 capture_output=True,timeout=15)
            if not merge.stdout:raise ValueError("Pages local merge failed")
            raw_write(out/"merged-pages-private-review.yml",merge.stdout)
            result["pagesCleanMerge"]=merge.returncode==0
        elif rec["path"]=="archive.json":
            data,keys=manifest_preview(ops)
            raw_write(out/"archive-json-v2-private-review.json",
                      (json.dumps({"preview":data,"unresolvedFieldPaths":keys},indent=2,sort_keys=True)+"\n").encode())
            result.update(archiveManifestCleanMerge=not keys,archiveManifestOtherCollisions=len(keys))
        else:
            result["unexpectedConflictPath"]=True
    return result


def writer_capabilities(*, check_gh=True):
    patterns={"fileproxyServe":(b"fp.py",b"serve"),"targetedMvcCapture":(b"mvc-capture",),
              "addressScan":(b"address-scan.sh",),"skulker":(b"utxo_ingest.py",),
              "archiveDispatcher":(b"debug/dispatch.sh",)}
    counts=dict.fromkeys(patterns,0)
    for proc in Path("/proc").glob("[0-9]*"):
        try:
            if proc.stat().st_uid!=os.getuid():continue
            cmd=(proc/"cmdline").read_bytes().split(b"\0")
            command=cmd[1:]
            for k,terms in patterns.items():
                if any(arg.rsplit(b"/",1)[-1]==terms[0] or arg.endswith(b"/"+terms[0]) for arg in command):
                    if len(terms)==1 or terms[1] in command:counts[k]+=1
        except OSError:
            continue
    result={"sameUserProcessMatches":counts,"provedWriterDrain":False,
            "githubActionsMutationPermissionVerified":False,"pausePerformed":False}
    if shutil.which("crontab"):
        p=subprocess.run(["crontab","-l"],capture_output=True,timeout=8)
        rows=[l for l in p.stdout.splitlines() if not l.lstrip().startswith(b"#")]
        result["readActiveUserCron"]=p.returncode==0
        result["archiveCronMatches"]={k:sum(1 for l in rows if marker in l) for k,marker in
          (("dispatcher",b"dispatch.sh"),("address",b"address-scan.sh"),("fileproxyDiagnostics",b"fileproxy.diagnostics"),
           ("skulker",b"utxo_ingest.py"))}
    if check_gh and shutil.which("gh"):
        p=subprocess.run(["gh","api","user","--silent"],stdin=subprocess.DEVNULL,stdout=subprocess.DEVNULL,
                         stderr=subprocess.DEVNULL,timeout=12)
        result["githubCliAuthenticatedRead"]=p.returncode==0
    return result


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--classified",type=Path,required=True)
    p.add_argument("--state",type=Path,required=True)
    a=p.parse_args()
    for root in (a.classified,a.state):
        if not root.is_dir() or root.is_symlink() or root.stat().st_mode&0o077:
            raise SystemExit("private directories required")
    candidates=strict_json(Path(__file__).resolve().with_name("archive_v2_pages_preview_inputs.json").read_bytes())
    count=0
    for y in range(2019,2028):
        name=f"chisel_{y}"
        try:
            result=preview_year(ROOT/name,y,candidates[str(y)],a.classified/f"{name}-conflicts.json",a.state)
        except (OSError,ValueError,KeyError,TypeError,subprocess.SubprocessError) as e:
            result={"year":y,"status":"blocked","reason":type(e).__name__}
        count+=result["status"]=="preview-only"
        print(json.dumps(result,sort_keys=True),flush=True)
    try: controls=writer_capabilities()
    except (OSError,subprocess.SubprocessError): controls={"read":"incomplete","pausePerformed":False}
    print(json.dumps({"summary":"archive-v2-config-preview-v1","previewYears":count,"archivesPublished":False,
                      "privateSourcePublished":False,"writerControlEvidence":controls},sort_keys=True),flush=True)
    return 0 if count==9 else 2


if __name__=="__main__":
    raise SystemExit(main())
