"""Check/rewrite custody references in reviewed catalog JSON, not ledger payloads."""
import argparse
import json
from pathlib import Path

from archive_v2_pages import coordinates


def remapping(plan):
    result = {}
    if plan.get("schema") != "chisel-archive-v2-relocation-plan-v1":
        raise ValueError("unsupported plan")
    for target, sources in plan["groups"].items():
        if coordinates(target) is None:
            raise ValueError("invalid v2 destination")
        for path, _mode, _oid in sources:
            variants = (path, path.removeprefix("data/"), "data-root:"+path.removeprefix("data/"))
            for value in variants:
                if value in result and result[value] != target:
                    raise ValueError("conflicting catalog path mapping")
                result[value] = target
        if target in result and result[target] != target:
            raise ValueError("conflicting catalog destination")
        result[target] = target
    return result


def rewrite(doc, moves):
    """Unmapped custody references block; unrelated URLs and metadata are untouched."""
    counts = {"rewritten": 0, "validated": 0, "unresolved": 0}
    def walk(value):
        if isinstance(value, list):
            return [walk(v) for v in value]
        if not isinstance(value, dict):
            return value
        out = {}
        for key, val in value.items():
            if (key in ("rawPath","archivePath") and isinstance(val,str) and val and
                    (val in moves or val.startswith(("data/transactions/","transactions/","data-root:transactions/")) or
                     coordinates(val) is not None)):
                if val in moves:
                    out[key] = moves[val]
                    counts["validated"] += 1
                    counts["rewritten"] += moves[val] != val
                else:
                    out[key] = val
                    counts["unresolved"] += 1
            elif key == "path" and isinstance(val, str) and val in moves:
                out[key] = moves[val]
                counts["validated"] += 1
                counts["rewritten"] += moves[val] != val
            else:
                out[key] = walk(val)
        return out
    return walk(doc), counts


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("plan",type=Path)
    p.add_argument("catalog",type=Path,help="Reviewed index/manifest JSON only; never feed raw ledger captures")
    p.add_argument("--output",type=Path,help="Write a new staged catalog, never edit a source file")
    a = p.parse_args()
    updated, counts = rewrite(json.loads(a.catalog.read_text()),remapping(json.loads(a.plan.read_text())))
    print(json.dumps(counts,sort_keys=True))
    if counts["unresolved"]:
        return 2
    if a.output:
        with a.output.open("x",encoding="utf-8") as target:
            json.dump(updated,target,ensure_ascii=False,indent=2)
            target.write("\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
