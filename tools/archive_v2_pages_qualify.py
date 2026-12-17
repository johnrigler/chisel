#!/usr/bin/env python3
"""Prepare sealed Pages candidates; never execute local workflows or change refs."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from archive_v2_pages_semantic_preview import equal, load_yaml, merge

YEARS = (2019, 2020, 2021, 2022, 2027)
PIN = "5892bc6b1af27d0f55695a7df645509e22dec000"
ACTION = re.compile(r"(actions/(?:checkout|setup-node|configure-pages|upload-pages-artifact|deploy-pages))@([^@\s]+)")


def steps(doc):
    for job in doc["jobs"].values():
        if isinstance(job, dict):
            for step in job.get("steps", []):
                if isinstance(step, dict):
                    yield step


def reviewed_actions(doc):
    return {m.group(0) for s in steps(doc)
            if (m := ACTION.fullmatch(str(s.get("uses", ""))))
            and re.fullmatch(r"[0-9a-f]{40}", m.group(2))}


def residual(a, l, pins, path=()):
    if equal(a, l):
        return 0, []
    if isinstance(a, dict) and isinstance(l, dict) and a.keys() == l.keys():
        parts = [residual(a[k], l[k], pins, (*path, k)) for k in a]
    elif isinstance(a, list) and isinstance(l, list) and len(a) == len(l):
        parts = [residual(x, y, pins, (*path, i)) for i, (x, y) in enumerate(zip(a, l))]
    elif path and path[-1] == "uses" and isinstance(l, str) and l in pins and (
            m := ACTION.fullmatch(a) if isinstance(a, str) else None):
        # A built-in dependency upgrade is accounted for only if the exact
        # same official action/version is already present in the reviewed workflow.
        if ACTION.fullmatch(l).group(1) == m.group(1):
            return 1, []
        parts = [(0, [path])]
    else:
        parts = [(0, [path])]
    return sum(n for n, _ in parts), [p for _, ps in parts for p in ps]


def checked_dir(path):
    if not path.is_dir() or path.is_symlink() or path.stat().st_mode & 0o077:
        raise ValueError("nonprivate directory")


def read_sealed(directory, path, *, limit=128*1024):
    if path.parent != directory or path.is_symlink() or not path.is_file() or path.stat().st_size > limit:
        raise ValueError("invalid sealed operand")
    return path.read_bytes()


def write(path, bytes_):
    with path.open("xb") as stream:
        stream.write(bytes_)


def resolve(a, p, l):
    picked, conflicts = merge(a, p, l)
    # Structural private previews can carry unique settings forward, but they
    # must not elevate permissions or change triggers/concurrency implicitly.
    for k in ("permissions", "on", "concurrency"):
        if not equal(p.get(k), picked.get(k)):
            conflicts.append((k,))
    if not conflicts:
        if equal(p, picked):
            return p, "reviewed-template-equivalent", 0, []
        # A merge with local-only additions is a review artifact. It is never
        # the ready-to-deploy workflow, because private material may be present.
        return picked, "private-carried-forward-review", 0, [("local",)]
    count, remaining = residual(a, l, reviewed_actions(p))
    if count and not remaining:
        return p, "reviewed-template-covers-action-pins", count, []
    return picked, "unique-or-ambiguous", count, remaining or conflicts


def process(preview, output, year, yaml):
    src = preview/f"chisel_{year}"
    checked_dir(src)
    out = output/f"chisel_{year}"
    out.mkdir(mode=0o700)
    public = src/"published-pages.yml"
    candidate = src/"candidate-pages.yml"
    base_after = src/"candidate-after-local-commit-base.yml"
    a_inputs = []
    for ancestor in sorted(src.glob("conflict-*-ancestor.sealed")):
        stem = ancestor.name.removesuffix("-ancestor.sealed")
        triple = [src/f"{stem}-{suffix}.sealed" for suffix in ("ancestor", "candidate-base", "local")]
        raw = [read_sealed(src, p) for p in triple]
        try:
            docs = [load_yaml(p, yaml) for p in triple]
        except (ValueError, yaml.YAMLError):
            continue
        a_inputs.append((docs, raw))
    if len(a_inputs) != 1:
        raise ValueError("Pages operands not unique")
    (a, commit_base, l), raw = a_inputs[0]
    for n, data in zip(("ancestor", "candidate-base", "local"), raw):
        write(out/f"{n}.sealed", data)
    # Check the Pages template and committed local behavior separately. A
    # clean three-way text merge is not proof of permission to publish them.
    public_raw, reviewed_raw, based_raw = [read_sealed(src, p) for p in (public, candidate, base_after)]
    if PIN.encode() not in reviewed_raw or b"archive-layout.json" not in reviewed_raw:
        raise ValueError("unexpected reviewed candidate")
    published, reviewed, based = [load_yaml(p, yaml) for p in (public, candidate, base_after)]
    # If the committed side differs from current production, certify it as
    # redundant independently. Otherwise keep its exact draft for review.
    _, committed_status, _, committed_unknown = resolve(published, reviewed, commit_base)
    committed_clear = not committed_unknown and equal(based, reviewed)
    if not committed_clear:
        write(out/"committed-side-private.yml", based_raw)
        return {"year":year,"status":"committed-side-review","published":False}
    picked, status, pins, unknown = resolve(a, reviewed, l)
    details = {"sourceDigests":[hashlib.sha256(x).hexdigest() for x in [*raw, public_raw, reviewed_raw, based_raw]],
               "unresolvedPaths":unknown,"status":status}
    write(out/"disposition.json", (json.dumps(details, sort_keys=True)+"\n").encode())
    if not unknown:
        write(out/"qualified-private-candidate.yml", reviewed_raw)
    else:
        write(out/"unqualified-private-review.yml", yaml.safe_dump(picked, sort_keys=False).encode())
    return {"year":year,"status":status,"qualified":not unknown,"committedSide":committed_status,
            "exactReviewedPinChanges":pins,"unresolvedCount":len(unknown),"published":False}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--preview", type=Path, required=True)
    parser.add_argument("--state", type=Path, required=True)
    args = parser.parse_args()
    checked_dir(args.preview)
    checked_dir(args.state)
    try:
        import yaml
    except ImportError:
        print('{"summary":"archive-v2-pages-qualify-v1","status":"yaml-parser-unavailable","published":false}')
        return 2
    qualified = 0
    for year in YEARS:
        try:
            result = process(args.preview, args.state, year, yaml)
        except (OSError, ValueError, TypeError, KeyError, yaml.YAMLError):
            result = {"year":year,"status":"invalid-or-unavailable-private-operands","published":False}
        qualified += result.get("qualified") is True
        print(json.dumps(result, sort_keys=True), flush=True)
    print(json.dumps({"summary":"archive-v2-pages-qualify-v1","qualifiedYears":qualified,
                      "published":False}, sort_keys=True), flush=True)
    return 0 if qualified == len(YEARS) else 2


if __name__ == "__main__":
    raise SystemExit(main())
