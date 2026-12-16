#!/usr/bin/env python3
"""Stage archive v2 root-custody trees in isolated Git indexes.

No annual commits, refs, pushes, working-tree moves, or live index changes.
These are data trees for review, not publishable application releases yet.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_prepare import ROOT, COINS, RECORD, public_tip, tree_entries, checkout_status, run_git

ANCHOR="b742886801560f57b4dc824ce3a1719613d8b2d38530909fe988c1ca04cc82af"
ANCHOR_HEX=f"data/transactions/bsv/{ANCHOR}.hex"
ANCHOR_JSON=f"data/transactions/bsv/{ANCHOR}.json"
ANCHOR_NATIVE=f"bsv/566/566492/{ANCHOR}.tx"
KNOWN_BACKUP_IDS={
    "00009123a7d7331ae72422b2277b64394a5295b33345f0b113269fbd93fb0cbe",
    "0000ee47b528f609ce7784fc90a2e137edfae13eb348596acbdb3bd5dbccc666",
    "00010fabaa244e67e3f9254e94f1243e6110e8810b43d7643c210c95ed535a45",
    "0001621d28520f6c958f9f907d9e00f3350c8b16e41472ab3e0b9a7fbcb9d89a",
}
def approved_destination(path):
    parts=path.split("/")
    if not parts or parts[0] not in COINS:
        return False
    coin=parts.pop(0)
    if coin=="evm":
        if not parts or not re.fullmatch(r"[1-9][0-9]*",parts.pop(0)):
            return False
    if len(parts)!=3:
        return False
    partition,block,name=parts
    if not re.fullmatch(r"0|[1-9][0-9]*",partition) or not re.fullmatch(r"0|[1-9][0-9]*",block):
        return False
    if int(partition)!=int(block)//1000:
        return False
    return bool(re.fullmatch(r"[0-9a-f]{64}(?:\.json|\.tx|\.meta\.json)",name)
                or name in ("block.json","archive.json"))

def trusted_plans(transcript):
    lines=transcript.splitlines()
    if "CHISEL ARCHIVE PLAN EXIT CODE=0" not in lines:
        raise ValueError("relocation preparation did not complete")
    results={}
    for line in lines:
        if line.startswith("{"):
            data=json.loads(line)
            if "planSha256" in data:
                year=data["year"]
                if year in results:
                    raise ValueError("duplicate plan result")
                results[year]=data
    return results

def load_plan(directory,year,result):
    raw=(directory/f"{year}.json").read_bytes()
    if hashlib.sha256(raw).hexdigest()!=result["planSha256"]:
        raise ValueError("plan digest mismatch")
    plan=json.loads(raw)
    if (plan.get("schema")!="chisel-archive-v2-relocation-plan-v1" or
        plan.get("publicRevision")!=result["publicRevision"] or plan.get("year")!=year or
        not plan.get("stable")):
        raise ValueError("stale or invalid plan")
    return plan

def edit_tree(year, entries, plan, decode_anchor):
    removals=set()
    additions={}
    seen=set()
    source_to_dest={}
    conversions=[]
    for dest,sources in plan["groups"].items():
        if not approved_destination(dest) or not sources:
            raise ValueError("invalid plan destination")
        first=sources[0][1:]
        for p,mode,oid in sources:
            if p in seen or [mode,oid]!=first or entries.get(p)!=(mode,"blob",oid):
                raise ValueError("source changed or repeated")
            seen.add(p)
            source_to_dest[p]=dest
            if p!=dest:
                removals.add(p)
        if dest in entries and dest not in {p for p,_,_ in sources}:
            raise ValueError("existing destination not in group")
        additions[dest]=(first[0],"blob",first[1])
    for p in plan["generatedHtml"]:
        if p in seen or p not in entries or not p.endswith((".html",".htm")):
            raise ValueError("invalid generated HTML path")
        if not (p.startswith("data/transactions/") or p.split("/")[0] in COINS):
            raise ValueError("HTML outside custody tree")
        removals.add(p)
    # Fixed decisions: no general old-directory sweep or extension converter.
    for kind,paths in plan["issues"].items():
        for p in paths:
            if year==2022 and kind=="unknownLedgerPaths" and isinstance(p,str):
                txid=Path(p).stem
                active=f"data/transactions/bsv/{txid[:2]}/{txid}.json"
                if (txid in KNOWN_BACKUP_IDS and p==f"data/transactions/bsv.old/{txid}.json"
                        and active in source_to_dest and entries.get(p)==entries.get(active)):
                    removals.add(p)
                    continue
            if year==2019 and kind=="unclassified" and p==ANCHOR_HEX:
                if (source_to_dest.get(ANCHOR_JSON)!=ANCHOR_NATIVE.removesuffix(".tx")+".json"
                    or ANCHOR_NATIVE in additions or ANCHOR_NATIVE in entries):
                    raise ValueError("anchor destination or companion JSON ambiguous")
                entry,details=decode_anchor(entries[p])
                additions[ANCHOR_NATIVE]=entry
                removals.add(p)
                conversions.append(details)
                continue
            raise ValueError("unreviewed blocker")
    if removals.intersection(additions):
        raise ValueError("move addition/removal overlap")
    expected={p:entry for p,entry in entries.items() if p not in removals}
    expected.update(additions)
    return expected,removals,additions,conversions

def decode_bsv_anchor(root,entry):
    mode,kind,oid=entry
    if mode not in ("100644","100755") or kind!="blob":
        raise ValueError("unexpected hex source mode")
    if int(run_git(root,"cat-file","-s",oid))>2*1024*1024:
        raise ValueError("unexpected hex size")
    text=run_git(root,"cat-file","blob",oid).decode("ascii").strip()
    if not re.fullmatch(r"(?:[0-9a-fA-F]{2})+",text):
        raise ValueError("not a hex transaction")
    body=bytes.fromhex(text)
    txid=hashlib.sha256(hashlib.sha256(body).digest()).digest()[::-1].hex()
    digest=hashlib.sha256(body).hexdigest()
    if txid!=ANCHOR or len(body)!=17360 or digest!="d41b4dbdfe15ad4bd00aa81eacb6e8691851356e626c2fd360efe401aef31751":
        raise ValueError("anchor bytes differ from reviewed record")
    blob=subprocess.check_output(["git","-C",str(root),"hash-object","-w","--stdin"],
        input=body,stderr=subprocess.DEVNULL,timeout=30).decode().strip()
    return ("100644","blob",blob),{"source":ANCHOR_HEX,"destination":ANCHOR_NATIVE,
        "sourceBlob":oid,"nativeBlob":blob,"nativeBytes":len(body),"nativeSha256":digest,"txid":txid}

def staged_tree(root,revision,entries,expected,removals,additions,directory):
    with tempfile.TemporaryDirectory(prefix="index-",dir=directory) as temp:
        idx=Path(temp)/"index"
        env={**os.environ,"GIT_INDEX_FILE":str(idx),"GIT_OPTIONAL_LOCKS":"0"}
        def git(*args,input=None,timeout=120):
            return subprocess.check_output(["git","-C",str(root),"-c","core.hooksPath=/dev/null",*args],
                input=input,stderr=subprocess.DEVNULL,env=env,timeout=timeout)
        git("read-tree",revision)
        zero="0"*40
        batch=bytearray()
        for p in sorted(removals):
            batch.extend(f"0 {zero}\t{p}\0".encode())
        for p,(mode,_,oid) in sorted(additions.items()):
            if entries.get(p)!=(mode,"blob",oid):
                batch.extend(f"{mode} {oid}\t{p}\0".encode())
        if batch:
            git("update-index","-z","--index-info",input=bytes(batch))
        tree=git("write-tree").decode().strip()
        actual=tree_entries(root,tree)
        if actual!=expected:
            raise ValueError("staged tree comparison failed")
        manifest=hashlib.sha256()
        for path,(mode,kind,oid) in sorted(actual.items()):
            manifest.update(f"{mode} {kind} {oid}\t{path}\0".encode())
        return tree,manifest.hexdigest()

def stage_year(year,root,plan,result,directory):
    revision=plan["publicRevision"]
    if public_tip(root,year)!=revision:
        return {"year":year,"status":"stale-public-revision"}
    before=checkout_status(root)
    entries=tree_entries(root,revision)
    expected,removals,additions,conversions=edit_tree(year,entries,plan,lambda entry:decode_bsv_anchor(root,entry))
    tree,digest=staged_tree(root,revision,entries,expected,removals,additions,directory)
    after=checkout_status(root)
    remote_stable=public_tip(root,year)==revision
    report={"year":year,"status":"staged" if remote_stable else "stale-after-staging",
        "publicRevision":revision,"tree":tree,"treeManifestSha256":digest,
        "planSha256":result["planSha256"],"sourceTreeEntries":len(entries),
        "stagedTreeEntries":len(expected),"retiredPaths":len(removals),
        "canonicalDestinationFiles":len(additions),"generatedHtmlCandidates":len(plan["generatedHtml"]),
        "nativeConversions":conversions,"checkoutStable":before==after,"remoteStable":remote_stable,
        "published":False,"scope":"isolated Git object tree; exact mode/blob comparison; no full raw-byte SHA256 or chain validation"}
    (directory/f"{year}.json").write_text(json.dumps(report,sort_keys=True)+"\n")
    return report

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--plan-dir",type=Path,required=True)
    ap.add_argument("--stage-dir",type=Path,required=True)
    args=ap.parse_args()
    for d in (args.plan_dir,args.stage_dir):
        if not d.is_dir() or d.is_symlink() or d.stat().st_mode & 0o077:
            raise SystemExit("private state directory required")
    transcript=Path(__file__).resolve().parents[1]/"debug/archive-v2-plan-v1.ts"
    results=trusted_plans(transcript.read_text())
    print("CHISEL ARCHIVE V2 STAGING",flush=True)
    print("sourceRevision="+os.environ.get("SOURCE_REVISION","unknown"),flush=True)
    for year in range(2019,2028):
        try:
            if year not in results:
                raise ValueError("missing plan")
            plan=load_plan(args.plan_dir,year,results[year])
            report=stage_year(year,ROOT/f"chisel_{year}",plan,results[year],args.stage_dir)
        except (OSError,ValueError,UnicodeError,subprocess.SubprocessError) as exc:
            report={"year":year,"status":"blocked","error":str(exc) if isinstance(exc,ValueError) else type(exc).__name__}
            # Do not expose arbitrary exception values, e.g. private path errors.
            if report["error"] not in {"missing plan","plan digest mismatch","stale or invalid plan",
                "invalid plan destination","source changed or repeated","existing destination not in group",
                "invalid generated HTML path","HTML outside custody tree","anchor destination or companion JSON ambiguous",
                "unreviewed blocker","move addition/removal overlap","unexpected hex source mode","unexpected hex size",
                "not a hex transaction","anchor bytes differ from reviewed record","staged tree comparison failed"}:
                report["error"]=type(exc).__name__
        print(json.dumps(report,sort_keys=True),flush=True)
    print("CHISEL DEBUG COMPLETE",flush=True)

if __name__=="__main__":
    main()
