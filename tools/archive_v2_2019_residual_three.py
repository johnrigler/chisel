#!/usr/bin/env python3
"""Read-only classification of the three exact residual 2019 sealed tar members."""
import argparse
from collections import Counter
import hashlib
import json
import os
from pathlib import Path,PurePosixPath
import re
import stat
import sys
import tarfile

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_classify_2022 import digest,git,private,require

EVIDENCE="f58c2ad90f4c129c109757231d6115bd1ba9961cb6e5f17f36a5faf351587f63"
SEAL="4635a265e29bdac6255b933b2b7a0a542c92b8c2159b1bbecb0fe25ed37d04b4"
SEALED_HEAD="6cd87a0caa1e0317d638cb2a0adc76203304e317"
RECEIPT_COMMIT="93611bfbfc327ca80a54406f510605b5d670248c"
RECEIPT_BLOB="a506fa8cffb19af49982817230e844d395efb7c8"
HELPERS={"ee263f0f135433f4771a25ec5cb4bc581e99b6ab","6ce6a7984ec6756ee63dfaadbb9058de334166ca",
         "78460061cd7c13a8e1b994920ac6558a34da5e0a","7297fe82e53d155edb99d649144bf44aa8d6cba6"}
COUNTS={"identical-retained":29,"verified-old-vendor-snapshot":85,"exact-reviewed-vendor-helper":1,
        "known-vendored-builder":1,"known-vendored-pages-and-release-tests":1,
        "known-vendored-archive-config":1,"unknown-or-unique-untracked":3}

def parse(data):
    def pairs(seq):
        d=dict(seq);require(len(d)==len(seq),"duplicate-json-key");return d
    return json.loads(data,object_pairs_hook=pairs)

def proven_receipt(core):
    require(git(core,"--no-replace-objects","cat-file","-t",RECEIPT_COMMIT)==b"commit\n","missing-receipt-commit")
    receipt="debug/archive-v2-2019-public-vendor-proof-v1.ts"
    raw=git(core,"--no-replace-objects","ls-tree","-z",RECEIPT_COMMIT,"--",receipt)
    require(raw==f"100644 blob {RECEIPT_BLOB}\t{receipt}\0".encode(),"missing-exact-receipt-blob")
    data=git(core,"--no-replace-objects","cat-file","blob",RECEIPT_BLOB)
    require(len(data)<64*1024 and re.search(rb"CHISEL [A-Z0-9 _-]+ EXIT CODE=0",data),"receipt-not-terminal-success")
    matched=[]
    for line in data.splitlines():
        if line.startswith(b"{"):
            try:d=parse(line)
            except ValueError:continue
            if d.get("status")=="private-classification-complete":matched.append(d)
    require(len(matched)==1,"receipt-verdict-missing")
    verdict=matched[0]
    require(verdict["publicVendorEvidenceCategory"]=="exact-public-snapshot" and verdict["unresolved"]==3 and
            verdict["classified"]==121 and verdict["recognized"]==118 and verdict["counts"]==COUNTS,"receipt-category-drift")

def safe_path(name):
    p=PurePosixPath(name)
    return bool(p.parts and not p.is_absolute() and p.as_posix()==name and "\0" not in name
                and "\n" not in name and not any(k in ("..",".git") for k in p.parts))
def known_helper(v):
    e=v.get("sealed")
    return v["path"]=="archive_core.py" and isinstance(e,list) and len(e)==3 and \
        e[:2]==["100644","blob"] and e[2] in HELPERS

def label(path,mode,size,head):
    # Fixed category strings only. These are conservative distinctions, not
    # assertions about secrets/data and not permission to discard any member.
    s=PurePosixPath(path.lower()); b=s.name
    if (any(p in {".ssh",".gnupg",".aws",".secrets","secrets","credentials",".config"} for p in s.parts)
            or b==".env" or b.startswith((".env.","id_rsa","id_ed25519","credentials","secrets","private_key","private-key"))
            or s.suffix in {".pem",".key",".p12",".pfx",".jks"}):
        return "potential-credential-scope"
    if mode=="120000":return "unresolved-symlink"
    if s.parts[0] in {"bsv","bitcoin","litecoin","mvc","xec","evm","chisel_data","curated","metadata"} or \
            path.startswith(("data/transactions/","data/artifacts/","data/index/","data/coverage/")):
        return "archive-custody-or-index"
    if head.startswith(b"SQLite format 3\0") or s.suffix in {".sqlite",".sqlite3",".db"} or b.endswith(("-wal","-shm","-journal")):
        return "local-store-or-journal"
    if path.startswith((".github/","tools/","scripts/")) or s.suffix in {".bash",".sh",".py",".pl",".rb",".js",".mjs",".cjs",".ts",".zsh"}:
        return "source-or-workflow"
    if "__pycache__" in s.parts or s.suffix in {".pyc",".pyo"}:return "generated-python-cache"
    if mode=="100755" or head.startswith((b"#!",b"\x7fELF")):return "executable-or-script"
    if s.suffix in {".txt",".md",".rst",".adoc"}:return "documentation-or-text"
    if s.suffix in {".json",".yaml",".yml",".toml",".ini",".conf",".cfg"} or b.startswith("."):
        return "configuration-or-metadata"
    if head.startswith((b"PK\x03\x04",b"\x1f\x8b",b"7z\xbc\xaf\x27\x1c",b"BZh")) or s.suffix in {".tar",".gz",".zip",".xz",".bz2",".7z"}:
        return "archive-package"
    if size==0:return "empty-unknown-file"
    return "opaque-unresolved"

def assess(member,archive,item):
    ent=item["sealed"]
    require(isinstance(ent,list) and len(ent)==3 and ent[1]=="blob" and isinstance(item.get("sha256"),str),"residual-evidence-entry")
    mode="120000" if member.issym() else "100755" if member.mode&0o111 else "100644"
    require((member.isfile() or member.issym()) and mode==ent[0],"residual-file-type")
    if member.issym():
        encoded=member.linkname.encode()
        sha1=hashlib.sha1(f"blob {len(encoded)}\0".encode()+encoded).hexdigest()
        require(sha1==ent[2] and hashlib.sha256(encoded).hexdigest()==item["sha256"],"residual-sealed-identity")
        return label(item["path"],mode,len(encoded),b"")
    require(0<=member.size<=16*1024**3,"unsupported-residual-size")
    # Do not semantically inspect credentials; hash bytes only for integrity.
    preliminary=label(item["path"],mode,member.size,b"")
    allow_magic=preliminary not in {"potential-credential-scope","configuration-or-metadata","archive-custody-or-index"} 
    h=hashlib.sha1(f"blob {member.size}\0".encode());s=hashlib.sha256()
    with archive.extractfile(member) as stream:
        head=stream.read(16) if allow_magic else b""
        h.update(head);s.update(head);size=len(head)
        for chunk in iter(lambda:stream.read(1<<20),b""):
            h.update(chunk);s.update(chunk);size+=len(chunk)
    require(size==member.size and h.hexdigest()==ent[2] and s.hexdigest()==item["sha256"],"residual-sealed-identity")
    return label(item["path"],mode,size,head)

def run(a):
    private(a.sealed);private(a.old_draft)
    proven_receipt(a.chisel)
    evidence=a.old_draft/"2019-preservation-review.json"; marker=a.sealed/"manifest.json"
    require(digest(evidence)==EVIDENCE and digest(marker)==SEAL,"seal-provenance")
    doc=parse(evidence.read_bytes());meta=parse(marker.read_bytes())
    require(doc["seal"]==SEAL and meta["archive"]=="chisel_2019" and meta["localRevision"]==SEALED_HEAD
            and meta["base"] is None and meta["fileCount"]==118,"seal-contract")
    rows=doc["details"]
    require(len(rows)==121 and len({(r["phase"],r["path"]) for r in rows})==121 and
            Counter((r["phase"],r["classification"]) for r in rows)==
            {("unstaged","noncustody-review"):3,("untracked","noncustody-review"):89,
             ("untracked","identical-retained"):29},"evidence-coverage")
    pool=[r for r in rows if r["phase"]=="untracked" and r["classification"]=="noncustody-review"]
    covered_vendor=[r for r in pool if r["path"].startswith("core/")]
    covered_helpers=[r for r in pool if known_helper(r)]
    require(len(covered_vendor)==85 and len(covered_helpers)==1,"covered-evidence-count")
    # The exact prior public receipt already proved the complete core/ set.
    # Here we do not re-read or disclose its manifest or recognized bodies.
    selected={r["path"]:r for r in pool if not r["path"].startswith("core/") and not known_helper(r)}
    require(len(selected)==3 and all(safe_path(k) for k in selected),"residual-selection")
    tar=a.sealed/"untracked.tar";before=digest(tar)
    require(before==meta["artifactDigests"]["untracked.tar"],"sealed-tar-drift")
    seen=set();counts=Counter()
    with tarfile.open(tar,"r:") as bundle:
        for member in bundle:
            if member.name not in selected:continue
            require(member.name not in seen,"duplicate-residual-member")
            counts[assess(member,bundle,selected[member.name])]+=1;seen.add(member.name)
    require(seen==set(selected) and digest(tar)==before and digest(evidence)==EVIDENCE and digest(marker)==SEAL,
            "residual-input-changed")
    return {"status":"three-residuals-classified","classified":3,"categoryCounts":dict(counts),
            "stillRequiresDisposition":3,"activationReady":False,"published":False}

def main():
    p=argparse.ArgumentParser()
    for n in ("old-draft","sealed","chisel"):p.add_argument("--"+n,required=True,type=Path)
    try:r=run(p.parse_args())
    except Exception as e:
        r={"status":"blocked-residual-classification","reasonClass":type(e).__name__,
           "activationReady":False,"published":False}
        if type(e) is ValueError and re.fullmatch("[a-z-]+",str(e)):r["reason"]=str(e)
    print(json.dumps(r,sort_keys=True))
    return 0 if r["status"]=="three-residuals-classified" else 2
if __name__=="__main__":sys.exit(main())
