"""Reconcile existing curated BSV rows against exact source and staged custody."""
import copy
import re
from archive_v2_pages import coordinates

OLD = re.compile(r"transactions/bsv/([0-9a-f]{2})/([0-9a-f]{64})\.json")

def reconcile(doc, year, exact_paths, read_old, read_new, parse):
    result = copy.deepcopy(doc)
    rows = result if isinstance(result, list) else result["transactions"]
    seen = set()
    for row in rows:
        legacy = row["rawPath"]
        match = OLD.fullmatch(legacy)
        txid = row["txid"]
        summary = row["summary"]
        if (not match or match.groups() != (txid[:2], txid)
                or txid in seen or row["coin"] != "bsv" or summary["coin"] != "bsv"
                or summary["txid"] != txid):
            raise ValueError("invalid legacy curated BSV identity")
        seen.add(txid)
        target = exact_paths[legacy]
        parsed = coordinates(target)
        if not parsed or (parsed[0], parsed[2], parsed[3]) != ("bsv", txid, "json"):
            raise ValueError("invalid staged BSV coordinates")
        height = parsed[1]
        old = read_old("data/" + legacy)
        if old != read_new(target):
            raise ValueError("canonical BSV blob bytes changed")
        raw = parse(old)
        def agrees(obj, key):
            val = obj[key]
            return type(val) in (int, str) and str(val) == str(height)
        if raw["txid"] != txid or raw.get("hash", txid) != txid or not agrees(summary, "blockHeight"):
            raise ValueError("inconsistent BSV custody identity")
        facts = [(raw,k) for k in ("blockheight","blockHeight") if k in raw]
        if isinstance(raw.get("summary"),dict) and "blockHeight" in raw["summary"]:
            facts.append((raw["summary"],"blockHeight"))
        if not facts or not all(agrees(obj,key) for obj,key in facts):
            raise ValueError("missing or inconsistent BSV custody height")
        row.update(rawPath=target, archivePathBase="root", archiveYear=year)
    return result
