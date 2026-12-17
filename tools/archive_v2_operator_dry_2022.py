#!/usr/bin/env python3
"""Dry-only production readiness for the exact public BSV-only 2022 candidate."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
import tarfile
from types import SimpleNamespace
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT,STATUSES,KNOWN_STATES,commands,gh,inherited_worker,parse,private_state,public_tip,require
from archive_v2_guard_2019 import PRIOR,locks,offline
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot,queue_openers
from archive_v2_preserve import checked_path,snapshot
from archive_v2_2022_polygon_private_carry import read_pinned,approved,hash_input
from archive_v2_2022_final_private_assembly import assemble,enc

OLD="d00425b476126ce019805686af84e76f81ab393d"
LOCAL="13417891e41ff69229b16e57c9b0b8a6cc809228"
FINAL="3cb2fde72887810ff55ad7334c4de3a4ef5a88eb"
TREE="9206fb5b51e902631e6c300975ecdf74a1ccc164"
SEAL="e748df383ec839364531e4a264cf12b548a57f584402bd55167b3cd90369b71c"
EVIDENCE="1cb9f4e77fc6b8070c8448d9a7dd43006b0bd7f2cd8772e7aa0700337b09fed9"
PREVIOUS="fcdf1a229bb19e0b6a606aad0335eca4c9f04dd4"
REPO="johnrigler/chisel_2022"
WRITERS={449390842:".github/workflows/archive-indexes.yml",449390876:".github/workflows/refresh-weekly.yml"}
ARTIFACTS={"index-entries.z","staged.patch","unstaged.patch","untracked.tar","local-only.bundle"}
EXPECTED={"status":"private-final-candidate-verified","privateDraftCommit":"92d82c91203556ccc3daeee098d4e8bd57b85828",
        "finalCommit":FINAL,"finalTree":TREE,"parent":OLD,"bsvCustody":243775,"curatedRows":4,"weeklyPages":2,"custodyShards":256,
        "addedDerivedFiles":260,"derivedDigest":"7ad855e93d105a6f53720999c677da332b5adcaa4f31de2ce6334b2855a8384b",
        "polygonRecordsInFinal":0,"polygonRecordsHeldPrivately":150,"published":False,"activationReady":False}

def check_writers():
    result=[]
    for num,path in WRITERS.items():
        ep=f"repos/{REPO}/actions/workflows/{num}"
        w=parse(gh(ep))
        require(w.get("id")==num and w.get("path")==path and w.get("state") in KNOWN_STATES,"writer-identity-drift")
        require(all(parse(gh(f"{ep}/runs?status={status}&per_page=1"))["total_count"]==0 for status in STATUSES),
            "nonterminal-writer-run")
        result.append(w["state"])
    return result

def verify_frozen(source,sealed,carry,mapfile):
    m=read_pinned(sealed/"manifest.json",SEAL,1<<20)
    require((m["archive"],m["base"],m["localRevision"],m["fileCount"])==("chisel_2022",OLD,LOCAL,265)
        and set(m["artifactDigests"])==ARTIFACTS,"preserved-envelope")
    for name,h in m["artifactDigests"].items():require(hash_input(sealed/name)==h,"sealed-artifact-drift")
    before=snapshot(source)
    rev,index,staged,unstaged,names=before
    require(rev==LOCAL and len(names)==265,"live-archive-shape-changed")
    for name,raw in (("index-entries.z",index),("staged.patch",staged),("unstaged.patch",unstaged)):
        require(hashlib.sha256(raw).hexdigest()==m["artifactDigests"][name],"live-tracked-state-changed")
    git=commands(source)
    refs=git("bundle","list-heads",str(sealed/"local-only.bundle")).decode().splitlines()
    require(any(row.split()[0]==LOCAL for row in refs if row.split())
        and git("rev-list","--count",OLD+".."+LOCAL).strip()==b"2","private-local-commits-changed")
    mapping=approved(read_pinned(mapfile,EVIDENCE,64<<20))
    require(len(mapping)==150 and set(mapping).issubset(names),"private-polygon-map")
    for dest,txid,height,oid,h in mapping.values():
        item=carry/"custody"/dest
        require(item.is_relative_to(carry) and item.resolve(strict=True)==item and hash_input(item)==h,"private-polygon-carry-drift")
    saw=set()
    with tarfile.open(sealed/"untracked.tar","r:") as archive:
        for member in archive:
            require(member.name in names and member.name not in saw,"private-untracked-set-drift")
            saw.add(member.name)
            p,info=checked_path(source,member.name); st=p.lstat()
            if member.issym():
                require(stat.S_ISLNK(st.st_mode) and os.readlink(p)==member.linkname,"local-link-drift")
            else:
                require(member.isfile() and stat.S_ISREG(st.st_mode) and st.st_size==member.size and
                        bool(st.st_mode&0o111)==bool(member.mode&0o111),"local-file-mode-drift")
                fd=os.open(p,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
                with os.fdopen(fd,"rb") as live,archive.extractfile(member) as saved:
                    fs=os.fstat(live.fileno())
                    require((fs.st_dev,fs.st_ino)==(st.st_dev,st.st_ino) and
                        hashlib.file_digest(live,"sha256").digest()==hashlib.file_digest(saved,"sha256").digest(),
                        "local-private-bytes-drift")
            require(checked_path(source,member.name)[1]==info,"private-file-drift-during-read")
    require(saw==set(names) and snapshot(source)==before and hash_input(sealed/"untracked.tar")==m["artifactDigests"]["untracked.tar"],
        "private-source-drift-during-read")

def verify_stage(root,state,source):
    old=private_state(root/"archive-v2-2022-final-bsv-assembly-v1")
    draft=private_state(root/"archive-v2-2022-public-bsv-only-private-draft-v4")
    stock=old/"final-identity.json"
    require(stock.resolve(strict=True)==stock and parse(stock.read_bytes())==EXPECTED,"retained-final-identity")
    out=state/"fresh-assembly";out.mkdir(mode=0o700)
    rebuilt=assemble(SimpleNamespace(root=draft/"draft/chisel_2022",stage_repo=source,
          draft_identity=draft/"draft/draft-identity.json",writer_identity=draft/"writer-identity.json",out=out))
    require(rebuilt==EXPECTED and stock.read_bytes()==enc(rebuilt),"deterministic-final-assembly-drift")
    (out/"final-identity.json").write_bytes(enc(rebuilt))
    return rebuilt

def run(a):
    state=private_state(a.out); root=private_state(a.dispatch_state)
    require(not any(state.iterdir()),"nonempty-dry-run")
    worker=inherited_worker(root)
    source=(ROOT/"chisel_2022").resolve(strict=True)
    control=private_state(Path.home().resolve()/".config/fileproxy")
    live=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    sealed=private_state(root/"archive-v2-preservation-v1/chisel_2022")
    carry=private_state(root/"archive-v2-2022-polygon-private-carry-v2/polygon-carry")
    mapfile=private_state(root/"archive-v2-2022-custody-classify-v1")/"2022-classification.json"
    with locks(control):
        baseline,_,unstable=queue_snapshot(control)
        require(len(baseline)==3 and not unstable,"queue-start-not-stable")
        def guard():
            current,inodes,unstable=queue_snapshot(control)
            require(not unstable and current==baseline and
                not any(access=="write-capable" for _,access,_ in queue_openers(inodes)),"queue-fence-drift")
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(live,0).values()),
                    "fileproxy-or-worker-fence")
            require(all(public_tip((ROOT/f"chisel_{y}").resolve(strict=True),y)==head for y,head in {**PRIOR,2019:PREVIOUS}.items()),
                    "prior-live-ref-drift")
            return check_writers()
        repo=parse(gh("repos/"+REPO))
        require(repo.get("full_name")==REPO and repo.get("private") is False and repo.get("default_branch")=="main","annual-identity")
        prior=parse(gh("repos/johnrigler/chisel_2019/actions/runs/50033216497"))
        require(prior.get("head_sha")==PREVIOUS and prior.get("conclusion")=="success","2019-live-proof-drift")
        require(public_tip(source,2022)==OLD,"2022-public-head-drift")
        writers=guard()
        verify_frozen(source,sealed,carry,mapfile)
        rebuilt=verify_stage(root,state,source)
        verify_frozen(source,sealed,carry,mapfile)
        require(guard()==writers and public_tip(source,2022)==OLD,"final-preflight-fence")
        return {"status":"2022-production-dry-ready","annualRevision":OLD,"candidate":rebuilt["finalCommit"],
             "tree":rebuilt["finalTree"],"bsvCustody":243775,"privatePolygonPreserved":150,
             "localUntrackedVerified":265,"privateCommitsPreserved":2,"originalStates":writers,"publicMutation":False}

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for n in ("out","dispatch-state"):p.add_argument("--"+n,type=Path,required=True)
    try:print(json.dumps(run(p.parse_args()),sort_keys=True),flush=True)
    except (OSError,ValueError,KeyError,TypeError,AttributeError,tarfile.TarError,subprocess.SubprocessError) as e:
        reason=str(e) if type(e) is ValueError and re.fullmatch("[a-z-]{2,75}",str(e)) else type(e).__name__
        print(json.dumps({"status":"2022-dry-run-held","reason":reason,"publicMutation":False},sort_keys=True),flush=True)
        raise SystemExit(2)
