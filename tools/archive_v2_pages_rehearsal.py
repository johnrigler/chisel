#!/usr/bin/env python3
"""Render sealed V2 candidate trees in private storage; publish only counts."""
import argparse
from contextlib import redirect_stdout
import hashlib
import io
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_pages import MARKER,SCHEMA,build
from archive_v2_prepare import ROOT,public_tip,tree_entries

SHA=re.compile(r"[0-9a-f]{40}")


def add_test_marker(repo, row, state):
    tree=row["tree"]
    if not SHA.fullmatch(tree):
        raise ValueError("invalid rehearsal tree")
    entries=tree_entries(repo,tree)
    digest=hashlib.sha256()
    for name,(mode,kind,oid) in sorted(entries.items()):
        digest.update(f"{mode} {kind} {oid}\t{name}\0".encode())
    if digest.hexdigest()!=row["treeManifestSha256"] or MARKER in entries:
        raise ValueError("rehearsal digest or marker mismatch")
    with tempfile.TemporaryDirectory(dir=state) as work:
        env={**os.environ,"GIT_INDEX_FILE":str(Path(work)/"index"),"GIT_OPTIONAL_LOCKS":"0"}
        def git(*args,data=None):
            return subprocess.check_output(["git","-C",str(repo),"-c","core.hooksPath=/dev/null",*args],
                                           input=data,env=env,stderr=subprocess.DEVNULL,timeout=120).decode().strip()
        git("read-tree",tree)
        blob=git("hash-object","-w","--stdin",data=json.dumps(SCHEMA).encode()+b"\n")
        git("update-index","--add","--cacheinfo",f"100644,{blob},{MARKER}")
        candidate=git("write-tree")
        # Exact original entries plus one temporary marker, no overwrites.
        check=tree_entries(repo,candidate)
        if check.pop(MARKER,None)!=("100644","blob",blob) or check!=entries:
            raise ValueError("marker test changed unrelated entries")
        return candidate


def rehearsal(repo,year,row,state):
    if public_tip(repo,year)!=row["publicRevision"]:
        return {"year":year,"status":"stale-public-ref"}
    candidate=add_test_marker(repo,row,state)
    output=state/f"chisel_{year}"
    with redirect_stdout(io.StringIO()):
        build(repo,output,f"johnrigler/chisel_{year}",candidate)
    networks=json.loads((output/"data/index/archive-v2/networks.json").read_text())
    ready=all((output / name).exists() for name in ("index.html",".nojekyll",MARKER,"chisel.archive.v2.js"))
    if not ready or any((output/name).exists() for name in ("wire.html","json.html","data/transactions")):
        raise ValueError("incorrect V2 page layout")
    count=sum(len(v) for v in networks.values())
    # Recheck every directory target is materialized, also for empty years.
    for n,heights in networks.items():
        for h in heights:
            path=output/"data/index/archive-v2"/n/str(h//1000)/(str(h)+".json")
            if not path.is_file():
                raise ValueError("missing generated block catalog")
    xec_anchor=False
    if year==2026:
        block=output/"data/index/archive-v2/xec/966/966139.json"
        if block.exists():
            anchor="6a8bcab90a39afb366e5488cb30e52052551f7491d484185b8b834e9c805e607"
            xec_anchor=anchor in json.loads(block.read_text())
    return {"year":year,"status":"rendered","publicRevision":row["publicRevision"],
            "rootBlocks":count,"ledgerGroups":len(networks),"containsKnownXecCatalogRow":xec_anchor,
            "testMarkerPublished":False,"archivePublished":False,"publicRefsStable":public_tip(repo,year)==row["publicRevision"]}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--state",type=Path,required=True)
    a=p.parse_args()
    if not a.state.is_dir() or a.state.is_symlink() or a.state.stat().st_mode&0o077:
        raise SystemExit("private output required")
    f=Path(__file__).resolve().parents[1]/"debug/archive-v2-cutover-rehearsal-v1.ts"
    lines=f.read_text().splitlines()
    if "CHISEL ARCHIVE STAGE EXIT CODE=0" not in lines:
        raise SystemExit("successful staging receipt required")
    rows={r["year"]:r for r in (json.loads(x) for x in lines if x.startswith("{")) if r.get("status")=="staged"}
    passed=0
    for y in range(2019,2028):
        try:
            result=rehearsal(ROOT/f"chisel_{y}",y,rows[y],a.state)
        except (OSError,ValueError,KeyError,subprocess.SubprocessError) as e:
            result={"year":y,"status":"blocked","reason":type(e).__name__}
            if str(e) in {"Multiple custody layouts in V2 tree","Noncanonical file in V2 custody tree",
                           "Nonregular file in root custody","Static archive exceeds publication budget",
                           "rehearsal digest or marker mismatch","marker test changed unrelated entries",
                           "incorrect V2 page layout","missing generated block catalog"}:
                result["reason"]=str(e)
        passed+=result["status"]=="rendered" and result.get("publicRefsStable") is True
        print(json.dumps(result,sort_keys=True),flush=True)
    print(json.dumps({"summary":"archive-v2-pages-rehearsal-v1","renderedYears":passed,
                      "filesOrRefsPublished":False,"browserOrDeploymentVerified":False},sort_keys=True),flush=True)
    return 0 if passed==9 else 2


if __name__=="__main__":
    raise SystemExit(main())
