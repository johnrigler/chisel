#!/usr/bin/env python3
"""Carry a known release test contract into private Pages candidates only."""
import argparse
import copy
import json
from pathlib import Path
import re
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from archive_v2_pages_semantic_preview import load_yaml
from archive_v2_pages_qualify import YEARS, PIN, checked_dir, read_sealed, resolve, write

NODE = "actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38"
RUN = "node --test core/tests/evm-write.test.mjs core/tests/version-release.test.mjs"
SPARSE = (
    "tests/evm-write.test.mjs", "tests/version-release.test.mjs",
    "js/chisel.evm.contracts.js", "js/chisel.evm.write.js", "js/chisel.version.js",
    "index.html", "js/app.js", "qrScan.html", "evm.html",
)
CATEGORIES = frozenset({"run", "uses", "with", "env", "if", "steps", "permissions",
                        "concurrency", "name", "on", "jobs", "needs", "runs-on"})


def normalize_step(step):
    return {k: v for k, v in step.items() if k != "name"}


def known_release_pair(steps):
    found = []
    for i in range(len(steps)-1):
        x, y = steps[i:i+2]
        if (normalize_step(x) == {"uses": NODE, "with": {"node-version": "24", "package-manager-cache": False}}
                and normalize_step(y) == {"run": RUN}):
            found.append(i)
    return found[0] if len(found) == 1 else None


def remove_exact_contract(document):
    doc = copy.deepcopy(document)
    matches = [(job, i) for job, value in doc["jobs"].items()
               if (i := known_release_pair(value.get("steps", []))) is not None]
    if len(matches) != 1:
        return doc, False
    job, i = matches[0]
    del doc["jobs"][job]["steps"][i:i+2]
    return doc, True


def public_contract_candidate(reviewed):
    doc = copy.deepcopy(reviewed)
    job = doc["jobs"]["package"]
    steps = job["steps"]
    checkouts = [s for s in steps if isinstance(s.get("uses"), str)
                 and s["uses"].startswith("actions/checkout@")
                 and s.get("with", {}).get("path") == "core"]
    renders = [i for i, s in enumerate(steps) if s.get("name") == "Verify and render static directory pages"]
    if len(checkouts) != 1 or len(renders) != 1:
        raise ValueError("ambiguous reviewed Pages contract")
    checkout = checkouts[0]
    conditions = steps[renders[0]].get("if")
    if conditions != checkout.get("if") or not isinstance(conditions, str):
        raise ValueError("runner condition differs")
    existing = checkout["with"]["sparse-checkout"].splitlines()
    checkout["with"]["sparse-checkout"] = "\n".join(dict.fromkeys([*existing, *SPARSE]))+"\n"
    steps[renders[0]:renders[0]] = [
        {"name":"Set up Node for retained archive release checks", "if":conditions,
         "uses":NODE, "with":{"node-version":"24","package-manager-cache":False}},
        {"name":"Verify EVM duplicate protection and release", "if":conditions,"run":RUN},
    ]
    return doc


def differences(a, b, out, limit=256):
    if a == b or sum(out.values()) >= limit:
        return
    if isinstance(a,dict) and isinstance(b,dict):
        for key in sorted(a.keys()|b.keys()):
            if key not in a or key not in b:
                field = key if key in CATEGORIES else "other-field"
                out[field] = out.get(field,0)+1
            else:
                differences(a[key],b[key],out,limit)
    elif isinstance(a,list) and isinstance(b,list):
        # Align by unique stable step names/IDs for a bounded aggregate. These
        # private names and any shell bodies stay out of the public receipt.
        def index(items):
            d = {}
            for i, x in enumerate(items):
                if not isinstance(x,dict):
                    return None
                k = x.get("id") or x.get("name") or str(x.get("uses","")).split("@")[0]+":"+str(x.get("with",{}).get("path",""))
                if not k or k in d:
                    return None
                d[k] = (i,x)
            return d
        x, y = index(a), index(b)
        if x is None or y is None:
            out["opaque-list"] = out.get("opaque-list",0)+1
            return
        both = x.keys() & y.keys()
        out["added-steps"] = out.get("added-steps",0)+len(y.keys()-x.keys())
        out["removed-steps"] = out.get("removed-steps",0)+len(x.keys()-y.keys())
        if [k for k in x if k in both] != [k for k in y if k in both]:
            out["step-order"] = out.get("step-order",0)+1
        for k in both:
            differences(x[k][1],y[k][1],out,limit)
    else:
        out["changed-values"] = out.get("changed-values",0)+1


def process(root, output, year, yaml):
    p = root/f"chisel_{year}"
    checked_dir(p)
    reviewed_path = p/"candidate-pages.yml"
    reviewed_bytes = read_sealed(p,reviewed_path)
    if PIN.encode() not in reviewed_bytes or b"archive-layout.json" not in reviewed_bytes:
        raise ValueError("unexpected renderer pin")
    reviewed = load_yaml(reviewed_path,yaml)
    based = load_yaml(p/"candidate-after-local-commit-base.yml",yaml)
    old_local_sets = []
    for a in p.glob("conflict-*-ancestor.sealed"):
        l = a.with_name(a.name.replace("-ancestor.sealed","-local.sealed"))
        read_sealed(p,a)
        read_sealed(p,l)
        try:
            old_local_sets.append((load_yaml(a,yaml),load_yaml(l,yaml)))
        except (ValueError,yaml.YAMLError):
            continue
    if len(old_local_sets)!=1 or based!=reviewed:
        raise ValueError("unknown committed or unpublished operands")
    ancestor, local = old_local_sets[0]
    d={}
    differences(ancestor,local,d)
    a, a_known = remove_exact_contract(ancestor)
    l, l_known = remove_exact_contract(local)
    _, proposed_status, count, unknown = resolve(a,reviewed,l)
    out=output/f"chisel_{year}"
    out.mkdir(mode=0o700)
    candidate = l_known and not unknown and proposed_status in (
        "reviewed-template-equivalent","reviewed-template-covers-action-pins")
    if candidate:
        checked = public_contract_candidate(reviewed)
        write(out/"private-release-contract-pages.yml",
              yaml.safe_dump(checked,sort_keys=False,allow_unicode=True).encode())
    report={"year":year,"knownReleasePairBefore":a_known,"knownReleasePairAfter":l_known,
            "candidate":candidate,"diffCounts":d,"remaining":len(unknown),
            "coveredPinChanges":count,"published":False}
    write(out/"disposition.json",(json.dumps(report,sort_keys=True)+"\n").encode())
    return report


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--preview",type=Path,required=True)
    p.add_argument("--state",type=Path,required=True)
    a=p.parse_args()
    checked_dir(a.preview)
    checked_dir(a.state)
    import yaml
    n=0
    for year in YEARS:
        try:
            status=process(a.preview,a.state,year,yaml)
        except (OSError,ValueError,TypeError,AttributeError,KeyError,yaml.YAMLError):
            status={"year":year,"candidate":False,"status":"private-review-needed","published":False}
        print(json.dumps(status,sort_keys=True),flush=True)
        n+=status.get("candidate") is True
    print(json.dumps({"summary":"archive-v2-pages-release-contract-v1","reviewCandidates":n,"published":False}),flush=True)
    return 0 if n==len(YEARS) else 2


if __name__=="__main__":
    raise SystemExit(main())
