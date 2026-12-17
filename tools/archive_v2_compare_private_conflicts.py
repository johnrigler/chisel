"""Compare preserved conflict stages without exporting manifests, values, or patch text."""
import argparse
from collections import Counter
import difflib
import json
from pathlib import Path
import re
import subprocess
import sys

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_prepare import ROOT, public_tip
from archive_v2_reconcile_rehearsal import run_git, SHA

WORKFLOWS={"archive-indexes.yml","refresh-weekly.yml","pages.yml","bsv-ingest.yml",
           "mvc-ingest.yml","thunderword-ingest.yml","archive-v2-preflight.yml"}
MANIFEST_KEYS={"schema","scope","timeField","timezone","legacyBefore","unknownBlockTime",
               "core","catalog","repository","ref","version","manifest","index","transactions","assets"}
MISSING=object()


def strict_json(data):
    def pairs(items):
        d=dict(items)
        if len(d)!=len(items): raise ValueError("duplicate JSON key")
        return d
    return json.loads(data,object_pairs_hook=pairs)


def json_changes(base, other, prefix=()):
    if isinstance(base,dict) and isinstance(other,dict):
        d={}
        for k in sorted(base.keys()|other.keys()):
            d.update(json_changes(base.get(k,MISSING),other.get(k,MISSING),prefix+(k,)))
        return d
    if type(base)==type(other) and base==other:
        return {}
    return {prefix:other}


def overlap(a,b):
    return {p for p in a for q in b if (p[:len(q)]==q or q[:len(p)]==p)
            and (p!=q or type(a[p])!=type(b[q]) or a[p]!=b[q])}


def manifest_compare(base, public, local):
    a,b,c=map(strict_json,(base,public,local))
    if not all(isinstance(x,dict) for x in (a,b,c)):raise ValueError("invalid archive manifest")
    remote_changes=json_changes(a,b); local_changes=json_changes(a,c)
    conflicted=overlap(local_changes,remote_changes)
    def labels(paths):
        return sorted({".".join(p) if p and len(p)<=3 and all(k in MANIFEST_KEYS for k in p) else "other" for p in paths})
    return {"localFieldsChanged":labels(local_changes),"publicFieldsChanged":labels(remote_changes),
            "differentEditsToSameField":labels(conflicted),"simpleLosslessMergePossible":not conflicted}


def workflow_compare(base, public, local):
    def normalized(x):
        # Ignore CRLF and trailing spaces only; preserve indentation and line order.
        return [s.rstrip() for s in x.decode("utf-8").splitlines()]
    b,p,l=map(normalized,(base,public,local))
    def groups(a,c):
        changes=Counter()
        for line in difflib.ndiff(a,c):
            if line[:2] not in ("+ ","- "):continue
            data=line[2:].strip()
            if not data or data.startswith("#"): label="comment-or-empty"
            elif re.match(r"(?:-\s*)?cron\s*:",data):label="schedule"
            elif re.match(r"(?:permissions|contents|actions|id-token|pages)\s*:",data):label="permissions"
            elif re.match(r"(?:on|push|workflow_run|workflow_dispatch|branches|paths|workflows)\s*:",data):label="triggers"
            elif re.match(r"(?:-\s*)?(?:uses|ref|repository|sparse-checkout|persist-credentials)\s*:",data):label="dependency-pin"
            elif re.match(r"(?:-\s*)?(?:name|id|concurrency|group|timeout-minutes|runs-on)\s*:",data):label="workflow-metadata"
            elif re.match(r"(?:run|if|env|with|jobs|steps|needs)\s*:",data):label="execution-shape"
            else:label="other-lines"
            changes[label]+=1
        return dict(changes)
    return {"localLineKinds":groups(b,l),"publicLineKinds":groups(b,p),
            "matchingIgnoringLineEndingsAndTrailingSpace":p==l,
            "localMatchesAncestorIgnoringFormatting":b==l}


def blob(root,index,mode,oid):
    if mode not in ("100644","100755") or not SHA.fullmatch(oid):
        raise ValueError("nonregular stage")
    r=run_git(root,index,"cat-file","-s",oid)
    if r.returncode or not r.stdout.strip().isdigit() or int(r.stdout)>1024*1024:
        raise ValueError("bounded operand required")
    r=run_git(root,index,"cat-file","blob",oid)
    if r.returncode:raise ValueError("operand unavailable")
    return r.stdout


def compare(root, state, index):
    doc=strict_json(state.read_bytes())
    remote=doc["publicBase"]
    year=int(root.name.removeprefix("chisel_"))
    if not SHA.fullmatch(remote) or public_tip(root,year)!=remote:
        return {"year":year,"status":"stale"}
    rows=[]
    for record in doc["details"]:
        path=record["path"]
        if path=="archive.json":
            handler=manifest_compare
        elif path.startswith(".github/workflows/") and path.removeprefix(".github/workflows/") in WORKFLOWS:
            handler=workflow_compare
        else:
            rows.append({"kind":record["kind"],"status":"not-reviewed"})
            continue
        pinned=run_git(root,index,"cat-file","-e",remote+":"+path)
        if pinned.returncode:
            rows.append({"kind":record["kind"],"status":"not-public-at-pin"})
            continue
        stages=record["indexStages"]
        if set(stages)!={"1","2","3"}:
            rows.append({"path":path,"status":"stage-missing"})
            continue
        operands=[blob(root,index,*stages[stage]) for stage in ("1","2","3")]
        rows.append({"path":path,**handler(*operands)})
    return {"year":year,"status":"compared","cases":rows}


def main():
    import tempfile
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--classified",type=Path,required=True)
    p.add_argument("--state",type=Path,required=True)
    d=p.parse_args()
    for root in (d.classified,d.state):
        if not root.is_dir() or root.is_symlink() or root.stat().st_mode & 0o077:
            raise SystemExit("private state directory required")
    count=0
    with tempfile.TemporaryDirectory(dir=d.state) as temp:
        for year in (2019,2020,2021,2022,2027):
            name=f"chisel_{year}"
            f=d.classified/(name+"-conflicts.json")
            try:
                if f.is_symlink():raise ValueError("unexpected checkpoint")
                result=compare(ROOT/name,f,Path(temp)/"index")
            except (OSError,ValueError,KeyError,TypeError,subprocess.SubprocessError) as exc:
                result={"year":year,"status":"blocked","reason":type(exc).__name__}
            count+=result["status"]=="compared"
            print(json.dumps(result,sort_keys=True),flush=True)
    print(json.dumps({"summary":"archive-v2-private-conflict-compare-v1","archivesCompared":count,
                      "localContentsPublished":False,"archivesPublished":False},sort_keys=True),flush=True)
    return 0 if count==5 else 2


if __name__=="__main__":
    raise SystemExit(main())
