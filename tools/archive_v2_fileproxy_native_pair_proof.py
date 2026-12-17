#!/usr/bin/env python3
"""Prove which public native captures lack sidecars and look for exact historical pairs."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
import tempfile

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT, commands, inherited_worker, parse, private_state, public_tip, require
from archive_v2_guard_2019 import locks, offline
from archive_v2_full_history_transport_2026 import reconcile, workflow_status, original_writer_shape
from archive_v2_public_closure_2026 import WRITERS, local_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_fileproxy_local_cohort import PINS, TARGET_FP
from archive_v2_preserve import digest

DIAG="b1429258db9d7ec70616dd06f52c70cecf333e74"
NATIVE=re.compile(r"(bsv|mvc)/([0-9]+)/([0-9]+)/([0-9a-f]{64})\.tx")
REGULAR={"100644","100755"}

def tree_items(out):
    for b in out.split(b"\0"):
        if not b:continue
        h,p=b.split(b"\t",1)
        mode,kind,oid=h.decode("ascii").split()
        if kind=="blob":yield os.fsdecode(p),mode,oid

def track(g,ref,path):
    r=list(tree_items(g("ls-tree","-z",ref,"--",path)))
    require(len(r)<=1,"ambiguous-tracked-capture")
    return r[0] if r else None

def kind(path):
    try:m=path.lstat().st_mode
    except FileNotFoundError:return "absent"
    if stat.S_ISREG(m):return "regular"
    if stat.S_ISLNK(m):return "symlink"
    return "other"

def blob_hash(data):
    return hashlib.sha1(b"blob "+str(len(data)).encode("ascii")+b"\0"+data).hexdigest()

def detail(g,tc,archive,year,rel,scratch):
    m=NATIVE.fullmatch(rel)
    require(m and int(m[3])//1000==int(m[2]),"diagnosed-path-outside-native-custody")
    coin,_,height,txid=m.groups()
    pin=PINS[year]
    raw_path=archive/rel;side=raw_path.with_suffix(".meta.json");new_side=side.relative_to(archive).as_posix()
    raw=track(g,pin,rel)
    require(raw and raw[0]==rel and raw[1] in REGULAR and kind(raw_path)=="regular" and
            raw_path.resolve(strict=True)==raw_path,"capture-is-not-regular-public-git-blob")
    require(raw_path.stat().st_size<=64*1024*1024,"public-native-proof-size-limit")
    payload=g("cat-file","blob",raw[2],timeout=90)
    require(blob_hash(payload)==raw[2] and hashlib.sha256(payload).hexdigest()==digest(raw_path),
            "public-native-bytes-do-not-match-pinned-git")
    raw_sha=hashlib.sha256(payload).hexdigest()
    side_kind=kind(side)
    committed_side=track(g,pin,new_side)
    require(side_kind!="regular" and ((side_kind=="absent" and committed_side is None) or
            (side_kind=="symlink" and committed_side and committed_side[1]=="120000")),
            "public-sidecar-state-mismatch")
    revs=g("rev-list","--parents","-1",pin).decode().split()
    require(len(revs)==2 and revs[0]==pin,"public-revision-parent-ambiguous")
    parent=revs[1]
    candidates={}
    sameid_json=0;related_blocks={}
    for ref in (pin,parent):
        for path,mode,oid in tree_items(g("ls-tree","-rz",ref,timeout=170)):
            if mode not in REGULAR:continue
            name=path.rsplit("/",1)[-1]
            if name==txid+".meta.json":candidates.setdefault(oid,[]).append((ref,path))
            if name==txid+".json":sameid_json+=1
            if name in ("block.json","archive.json") and path.split("/")[-2:-1]==[height]:
                bits=path.split("/")
                if coin in bits:related_blocks.setdefault(oid,[]).append((ref,path))
    usable=[];invalid_count=0
    with tempfile.TemporaryDirectory(dir=scratch,prefix="public-pair-") as td:
        t=Path(td)/f"{txid}.tx"; t.write_bytes(payload)
        for oid, sources in sorted(candidates.items()):
            try:
                blob=g("cat-file","blob",oid,timeout=25)
                if len(blob)>1024*1024 or blob_hash(blob)!=oid:raise ValueError("sidecar-object-drift")
                t.with_suffix(".meta.json").write_bytes(blob)
                tc.read_native_capture(t,rel,str(year),path_base="root")
                usable.append(dict(oid=oid,sha256=hashlib.sha256(blob).hexdigest(),sourceRevision=sources[0][0],
                                   sourcePath=sources[0][1]))
            except (ValueError,UnicodeError,subprocess.SubprocessError):
                invalid_count+=1
    # Inventory metadata is not enough to claim a block inclusion or create a sidecar.
    time_fields=set()
    for oid in related_blocks:
        if int(g("cat-file","-s",oid,timeout=18).strip())>1024*1024:continue
        try: doc=parse(g("cat-file","blob",oid,timeout=18))
        except (ValueError,UnicodeError):continue
        if not isinstance(doc,dict):continue
        time_fields.update(k for k in ("blockTime","blocktime","timestamp","time") if isinstance(doc.get(k),int))
    result=dict(year=year,coin=coin,path=rel,publicRevision=pin,publicParent=parent,rawBlob=raw[2],
                wireSha256=raw_sha,wireBytes=len(payload),sidecarKind=side_kind,sidecarsPassingPinnedReader=len(usable),
                invalidHistoricalSidecarVariants=invalid_count,matchingTransactionJsonPaths=sameid_json,
                relatedPublicBlockObjects=len(related_blocks),blockInventoryTimeFields=sorted(time_fields),
                bsvTxidVerified=(hashlib.sha256(bytes.fromhex(raw_sha)).digest()[::-1].hex()==txid) if coin=="bsv" else None)
    return result,dict(public=result,recoveryCandidates=usable,
                       relatedBlockSources=[dict(oid=key,sources=value) for key,value in sorted(related_blocks.items())])

def run(a):
    root=private_state(a.dispatch_state);state=private_state(a.state);core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"nonempty-native-pair-state")
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-fileproxy-index-diagnosis-v1.ts").strip().decode()==DIAG,
            "prior-diagnosis-terminal-drift")
    diag=private_state(root/"archive-v2-fileproxy-index-diagnosis-v1")
    shadow=private_state(root/"archive-v2-fileproxy-shadow-index-v1")
    summary=parse((diag/"diagnosis.json").read_bytes())["summary"]
    proof=parse((shadow/"shadow-identity.json").read_bytes())
    require(summary.get("diagnosedYears")==2 and summary.get("verifiedUnchangedCatalogs")==7 and
            not summary.get("switchedRoots") and not summary.get("startedService"),"unexpected-private-diagnosis-summary")
    pool=private_state(Path(proof["pool"])); prepared=private_state(pool/"prepared")
    require(pool.parent==ROOT and pool.name.startswith(".archive-v2-prepared-local-"),"prepared-pool-outside-scope")
    fp=private_state(prepared/"fileProxy")
    require(commands(fp)("rev-parse","HEAD").decode().strip()==TARGET_FP and
            not commands(fp)("status","--porcelain","--untracked-files=all").strip(),"fileproxy-review-candidate-drift")
    worker=inherited_worker(root); ctl=private_state(Path.home().resolve()/".config/fileproxy")
    live=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    with locks(ctl):
        base,_,bad=queue_snapshot(ctl)
        require(len(base)==3 and not bad,"fileproxy-pair-proof-queue-drift")
        def guard():
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(live,0).values()),
                    "fileproxy-pair-proof-runtime-fence")
            queue_guard(ctl,base)
            require(all(public_tip(ROOT/f"chisel_{y}",y)==pin for y,pin in PINS.items()),"public-cohort-ref-drift")
            workflow_status({n:"disabled_manually" for n in WRITERS},idle=False)
            reconcile(root,core);original_writer_shape(local_inventory(),held=True)
        guard()
        sys.path.insert(0,str(fp))
        from fileproxy import transaction_catalog as tc
        evidence=[]
        for year,count in ((2019,1),(2026,3)):
            name=f"chisel_{year}"; prior=diag/(name+".private-issues.jsonl"); archive=prepared/name;g=commands(archive)
            require(not prior.is_symlink() and prior.stat().st_size<64*1024,"unsafe-prior-evidence")
            rejects=[parse(x.encode("utf-8")) for x in prior.read_text().splitlines() if x]
            require(len(rejects)==count and len({x["relative"] for x in rejects})==count and
                    all(r.get("code")=="native-pair-missing-or-symlinked" and r.get("kind")=="reject" for r in rejects),
                    "unexpected-native-reject-set")
            require(g("rev-parse","HEAD").decode().strip()==PINS[year] and
                    not g("status","--porcelain","--untracked-files=all",timeout=165),"prepared-tree-drift")
            for item in rejects:
                row,full=detail(g,tc,archive,year,item["relative"],state)
                evidence.append(full)
                print(json.dumps(dict(status="pinned-public-pair-proof",**row),sort_keys=True),flush=True)
        guard()
        (state/"native-pair-proof.json").write_text(json.dumps(evidence,sort_keys=True)+"\n")
        print(json.dumps(dict(status="pinned-public-pair-proof-complete",cases=len(evidence),
            provenReusable=sum(len(x["recoveryCandidates"])==1 for x in evidence),archiveChanges=False,
            startedFileProxy=False),sort_keys=True),flush=True)
    return 0

if __name__=="__main__":
    ap=argparse.ArgumentParser()
    for key in ("state","core","dispatch-state"):ap.add_argument("--"+key,type=Path,required=True)
    try:raise SystemExit(run(ap.parse_args()))
    except (OSError,ValueError,TypeError,KeyError,AttributeError,subprocess.SubprocessError) as exc:
        tag=str(exc) if type(exc) is ValueError and re.fullmatch("[a-z0-9-]{2,80}",str(exc)) else type(exc).__name__
        print(json.dumps(dict(status="public-pair-proof-held",reason=tag,startedFileProxy=False)),flush=True)
        raise SystemExit(2)
