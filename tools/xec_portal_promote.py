"""Promote a reviewed set of existing XEC messages; never write custody."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

ARCHIVE = "https://github.com/johnrigler/chisel_2026.git"
PUSH = "git@github.com:johnrigler/chisel_2026.git"
SELECTED = "data/index/selected/ecash.json"
FULL = "data/index/portal.index.json"
MANIFEST = "data/manifest.json"
WEEKLY = "data/weekly.manifest.json"
ALLOWED = re.compile(r"data/(?:manifest\.json|weekly\.manifest\.json|index/(?:portal\.index\.json|selected/ecash\.json|weekly/\d{4}-W\d{2}/[a-z0-9_-]+-\d{4}-[a-f0-9]{16}\.json))")
PATH = re.compile(r"xec/(\d+)/(\d+)/([0-9a-f]{64})\.tx")


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def dump(path, doc):
    path.write_text(json.dumps(doc, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


def promote(archive, reviewed):
    marker = {"schema":"chisel-archive-layout-v2","pathBase":"root"}
    if read(archive / "archive-layout.json") != marker or (archive / "data/transactions").exists():
        raise ValueError("A clean V2 archive is required")
    selected, full, manifest = [read(archive / f) for f in (SELECTED, FULL, MANIFEST)]
    if selected["schema"] != "chisel-curated-portal-selection-v1" or manifest["defaultIndex"] != "index/portal.index.json":
        raise ValueError("Unexpected Portal catalog schema")
    if manifest["records"] != len(full["transactions"]):
        raise ValueError("Manifest already disagrees with current Portal index")
    proposed = {}
    for item in reviewed:
        row, digest = item["row"], item["wireSha256"]
        match = PATH.fullmatch(row["rawPath"])
        if not match:
            raise ValueError("Unexpected custody path")
        bucket, height, txid = match.groups()
        summary = row["summary"]
        if (int(height)//1000 != int(bucket) or summary["blockHeight"] != int(height)
            or summary["txid"] != txid or row["txid"] != txid or row["coin"] != "ecash"
            or row["archiveYear"] != 2026 or row["archivePathBase"] != "root"
            or not summary["opReturnText"] or txid in proposed):
            raise ValueError("Invalid or duplicate eCash Portal row")
        wire = (archive / row["rawPath"]).read_bytes()
        meta = read((archive / row["rawPath"]).with_suffix(".meta.json"))
        if (hashlib.sha256(wire).hexdigest() != digest or meta["wireSha256"] != digest
            or hashlib.sha256(hashlib.sha256(wire).digest()).digest()[::-1].hex() != txid
            or meta["txid"] != txid or meta["blockHeight"] != int(height)
            or meta["blockTime"] != summary["blockTime"] or meta["size"] != len(wire)
            or "xec-communication-001-public-drop" not in meta["selectionReasons"]):
            raise ValueError("Archived bytes or provenance changed")
        proposed[txid] = row
    if len(proposed) != 9:
        raise ValueError("Expected exactly nine reviewed records")
    old_count = len(full["transactions"])
    counts = []
    for doc in (selected, full):
        before = len(doc["transactions"])
        for row in doc["transactions"]:
            if row.get("coin") in ("xec","ecash") and row.get("txid") in proposed:
                if row != proposed[row["txid"]]:
                    raise ValueError("Existing eCash summary conflicts with reviewed record")
        found = {row["txid"] for row in doc["transactions"] if row.get("coin") in ("xec","ecash")}
        new = [row for txid, row in proposed.items() if txid not in found]
        doc["transactions"].extend(new)
        counts.append(len(doc["transactions"])-before)
    if counts[0] != counts[1]:
        raise ValueError("Curated and full index disagree on the incoming rows")
    if counts[0]:
        manifest["records"] = len(full["transactions"])
        for name,doc in zip((SELECTED,FULL,MANIFEST),(selected,full,manifest)):
            dump(archive / name,doc)
        subprocess.run([sys.executable, "-B", "core/tools/archive_weekly.py", ".", "--apply"],
                       cwd=archive, check=True, timeout=240, stdout=subprocess.DEVNULL)
    return {"added":counts[0],"before":old_count,"after":len(full["transactions"]),
            "ecashRows":sum(r.get("coin") in ("xec","ecash") for r in full["transactions"]),
            "providerRequests":0,"blockchainBroadcasts":0}


def git(cwd,*cmd):
    return subprocess.check_output(["git","-C",str(cwd),*cmd],timeout=470)


def main():
    p=argparse.ArgumentParser()
    p.add_argument("--core",type=Path,required=True)
    p.add_argument("--state",type=Path,required=True)
    a=p.parse_args()
    rows=read(a.core/"tools/xec_portal_reviewed_2026.json")
    root=a.state/"chisel_2026"
    git(a.state,"clone","--depth=1","--filter=blob:none","--no-checkout","--branch","main","--no-tags",ARCHIVE,str(root))
    git(root,"sparse-checkout","init","--no-cone")
    git(root,"sparse-checkout","set","/archive-layout.json","/data/manifest.json","/data/weekly.manifest.json",
        "/data/index/portal.index.json","/data/index/selected/ecash.json","/data/index/weekly/",
        "/core/tools/archive_weekly.py","/xec/")
    git(root,"checkout","main")
    head=git(root,"rev-parse","HEAD").decode().strip()
    if git(root,"status","--porcelain"):
        raise ValueError("Expected clean isolated archive")
    if git(root,"ls-tree","HEAD","data/transactions"):
        raise ValueError("Legacy custody present in Git")
    proof=promote(root,rows)
    changes=git(root,"status","--porcelain=v1","-z","--untracked-files=all")
    paths=[]
    for status in changes.decode().split("\0"):
        if not status:
            continue
        name=status[3:]
        if status[:3] not in (" M ","?? ") or not ALLOWED.fullmatch(name):
            raise ValueError("Unexpected file change: "+name)
        paths.append(name)
    if paths:
        git(root,"add","--",*paths)
        git(root,"-c","user.name=Chisel dispatcher","-c","user.email=chisel-dispatcher@users.noreply.github.com",
            "commit","-m","Surface nine verified eCash messages in the 2026 Portal")
        rev=git(root,"rev-parse","HEAD").decode().strip()
        if git(root,"rev-parse","HEAD^").decode().strip()!=head:
            raise ValueError("Expected exact fast-forward")
        if git(root,"ls-remote",ARCHIVE,"refs/heads/main").decode().split()[0]!=head:
            raise ValueError("Archive advanced before publication; no push")
        git(root,"push",PUSH,rev+":refs/heads/main")
    else:
        if proof["added"]:
            raise ValueError("Expected catalog changes")
        rev=head
    if git(root,"ls-remote",ARCHIVE,"refs/heads/main").decode().split()[0]!=rev:
        raise ValueError("Expected revision not verified on archive main")
    print(json.dumps({"schema":"chisel-xec-portal-promotion-v1","archiveBase":head,"archiveRevision":rev,
                      "catalogFilesChanged":len(paths),**proof}),flush=True)


if __name__ == "__main__":
    main()
