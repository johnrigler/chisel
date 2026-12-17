#!/usr/bin/env python3
"""Rehearse four reconstructed sidecars against exact public raw/JSON proofs."""
import argparse
import datetime
import hashlib
import json
import os
from pathlib import Path
import re
import sqlite3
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
from archive_v2_fileproxy_native_pair_proof import track, blob_hash
from archive_v2_fileproxy_shadow_index import check_db, bounded_child
from mvc_wire import wire_from_record

PAIR_PROOF="70082e66c71b19d38237d1baaf52d8da107fd9fb"
METAS=json.loads("{\"2019/bsv/566/566492/b742886801560f57b4dc824ce3a1719613d8b2d38530909fe988c1ca04cc82af.meta.json\":{\"schema\":\"chisel-native-transaction-v1\",\"coin\":\"bsv\",\"txid\":\"b742886801560f57b4dc824ce3a1719613d8b2d38530909fe988c1ca04cc82af\",\"txidVerified\":true,\"txidAlgorithm\":\"sha256d\",\"wireSha256\":\"d41b4dbdfe15ad4bd00aa81eacb6e8691851356e626c2fd360efe401aef31751\",\"size\":17360,\"blockHeight\":566492,\"blockTime\":1548248044,\"blockHash\":\"000000000000000006cfc5b97a070212957574975f3b03d92fe4e009301b786d\",\"metadataProvenance\":{\"kind\":\"pinned-public-archive-json\",\"jsonBlob\":\"f25b71a51735d21d438724deff57f1c06af6aa4c\",\"rawBlob\":\"793f76729f9694a72d26f5a58372f3eb8f8d13f7\",\"archiveRevision\":\"fcdf1a229bb19e0b6a606aad0335eca4c9f04dd4\",\"independentInclusionVerified\":false}},\"2026/bsv/976/976367/002a8f76e179adf95e4b179831fb87bbb65a31bb2e6cadad6d4a88bf0668eaa1.meta.json\":{\"schema\":\"chisel-native-transaction-v1\",\"coin\":\"bsv\",\"txid\":\"002a8f76e179adf95e4b179831fb87bbb65a31bb2e6cadad6d4a88bf0668eaa1\",\"txidVerified\":true,\"txidAlgorithm\":\"sha256d\",\"wireSha256\":\"afed7b4d85cefd8e004e072c78d945f257bd931257cc0fea72b78242330995f4\",\"size\":682,\"blockHeight\":976367,\"blockTime\":1795197437,\"blockHash\":\"00000000000000000f41e860c6243fb68428f7e2ef2f77a4b943e8f8cd0412f3\",\"metadataProvenance\":{\"kind\":\"pinned-public-archive-json\",\"jsonBlob\":\"219ba376a8f3de7bd5cae111fbd03259a8c72b22\",\"rawBlob\":\"be2979cbf4a0b4ae97b64bd6fa3195aab585eed7\",\"archiveRevision\":\"bc80e9b34a32947628aca08acec7079a8ae45327\",\"independentInclusionVerified\":false}},\"2026/bsv/976/976662/82630acc3c5d284ba07520a6dad3d749be32c67acee2ea308c438614c509837c.meta.json\":{\"schema\":\"chisel-native-transaction-v1\",\"coin\":\"bsv\",\"txid\":\"82630acc3c5d284ba07520a6dad3d749be32c67acee2ea308c438614c509837c\",\"txidVerified\":true,\"txidAlgorithm\":\"sha256d\",\"wireSha256\":\"4028019de0ca797364e31173ce07d99450e8b0470a66de0c5cf8d4bfabce857e\",\"size\":247767,\"blockHeight\":976662,\"blockTime\":1795383804,\"blockHash\":\"00000000000000002153d61aa16761df29d6ba13b9d9ffec61e7b2b08d5f0be6\",\"metadataProvenance\":{\"kind\":\"pinned-public-archive-json\",\"jsonBlob\":\"e4c1d649bb45625adb72ac82be9df5bcea1972f4\",\"rawBlob\":\"f8c60927045f6268a1fd189eb1124a440e605319\",\"archiveRevision\":\"bc80e9b34a32947628aca08acec7079a8ae45327\",\"independentInclusionVerified\":false}},\"2026/mvc/202/202077/31d2c2200e80245eabd83df9a77896369b6d0893ff1c6d5fb39b728d06a48a6b.meta.json\":{\"schema\":\"chisel-native-transaction-v1\",\"coin\":\"mvc\",\"txid\":\"31d2c2200e80245eabd83df9a77896369b6d0893ff1c6d5fb39b728d06a48a6b\",\"txidVerified\":true,\"txidAlgorithm\":\"mvc-metatxid\",\"wireSha256\":\"e0d39178e2b3d4f59f7292a159f2b2df55ae7d7ca1515b800eb3aaf42dfde6e4\",\"size\":204115,\"blockHeight\":202077,\"blockTime\":1796651619,\"blockHash\":\"000000000000002af06fabd1fd4e593bb0d1f838cd8ffbeb3631094da7a11306\",\"metadataProvenance\":{\"kind\":\"pinned-public-archive-json\",\"jsonBlob\":\"3320dc67cc82b2edbe96426c5882a3bb3e502132\",\"rawBlob\":\"dba815b700ae54c671cc5a6639f9791171c033b5\",\"archiveRevision\":\"bc80e9b34a32947628aca08acec7079a8ae45327\",\"independentInclusionVerified\":false},\"blockOrdinal\":30,\"source\":\"https://api.microvisionchain.com/open-api-mvc\"}}")
TOTALS={2019:(22285,22286),2026:(67021,67024)}

def payload(meta):
    return (json.dumps(meta,sort_keys=True,separators=(",",":"))+"\n").encode()

def verify(archive,g,tc,year,rel,docmeta):
    para=docmeta["metadataProvenance"]
    require(para["archiveRevision"]==PINS[year],"metadata-pinned-public-revision-drift")
    require(rel==rel.lower() and rel.endswith(".meta.json"),"noncanonical-sidecar-filename")
    rawrel=rel[:-10]+".tx";jsonrel=rel[:-10]+".json"
    raw=archive/rawrel; j=archive/jsonrel; out=archive/rel
    require(not os.path.lexists(out) and raw.resolve(strict=True)==raw and j.resolve(strict=True)==j,
            "missing-or-noncanonical-originals")
    for p,sub,expected in ((raw,rawrel,para["rawBlob"]),(j,jsonrel,para["jsonBlob"])):
        item=track(g,PINS[year],sub)
        require(item is not None and item[1]=="100644" and item[2]==expected and
                p.stat().st_size <= 64*1024*1024 and blob_hash(p.read_bytes())==expected,"public-input-bytes-mismatch")
    rawdata=raw.read_bytes();parsed=parse(j.read_bytes())
    currency, chain, tx, ts, height, size, _=tc.read_metadata(j,jsonrel,str(year),path_base="root")
    require(currency==docmeta["coin"] and chain==0 and tx.hex()==docmeta["txid"] and ts==docmeta["blockTime"] and
            height==docmeta["blockHeight"] and size==len(rawdata)==docmeta["size"] and
            datetime.datetime.fromtimestamp(ts,datetime.timezone.utc).year==year and
            hashlib.sha256(rawdata).hexdigest()==docmeta["wireSha256"],"public-json-and-wire-identity-mismatch")
    require((parsed.get("blockHash") or parsed.get("blockhash"))==docmeta["blockHash"] and
            re.fullmatch("[a-f0-9]{64}",docmeta["blockHash"]),"archived-block-hash-mismatch")
    if currency=="mvc":
        require(wire_from_record(parsed)==rawdata and parsed.get("blockOrdinal")==docmeta["blockOrdinal"] and
                parsed.get("source")==docmeta["source"],"public-mvc-decode-mismatch")
    else:
        require(hashlib.sha256(hashlib.sha256(rawdata).digest()).digest()[::-1]==tx,"public-bsv-txid-mismatch")
    with out.open("xb") as stream:stream.write(payload(docmeta))
    pair,_,_=tc.read_native_capture(raw,rawrel,str(year),path_base="root")
    require(pair[:6]==(currency,chain,tx,ts,height,size),"rebuilt-pair-validation-mismatch")
    return dict(year=year,path=rel,sidecarBlob=blob_hash(payload(docmeta)),
                sourceJsonBlob=para["jsonBlob"],txidVerified=True,independentInclusionVerified=False)

def run(a):
    core=a.core.resolve(strict=True);state=private_state(a.state);root=private_state(a.dispatch_state)
    require(not any(state.iterdir()),"nonempty-sidecar-rehearsal-state")
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-fileproxy-native-pair-proof-v1.ts").decode().strip()
            ==PAIR_PROOF,"pair-proof-drift")
    upstream=private_state(root/"archive-v2-fileproxy-shadow-index-v1")
    proof=parse((upstream/"shadow-identity.json").read_bytes())
    pool=private_state(Path(proof["pool"])); prep=private_state(pool/"prepared")
    require(pool.parent==ROOT and pool.name.startswith(".archive-v2-prepared-local-") and
            proof["summary"]["verifiedCatalogs"]==7 and not proof["summary"]["activeRootsChanged"],"shadow-proof-drift")
    source=private_state(prep/"fileProxy"); fg=commands(source)
    require(fg("rev-parse","HEAD").decode().strip()==TARGET_FP and
            not fg("status","--porcelain","--untracked-files=all").strip(),"tested-source-changed")
    worker=inherited_worker(root);ctl=private_state(Path.home().resolve()/".config/fileproxy")
    fp=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    h=state/"home";h.mkdir(); cfg=state/"config.json"
    env={"PATH":"/usr/bin:/bin","HOME":str(h),"LANG":"C.UTF-8","PYTHONDONTWRITEBYTECODE":"1"}
    with locks(ctl):
        base,_,bad=queue_snapshot(ctl)
        require(len(base)==3 and not bad,"queue-not-stable")
        def fence():
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(fp,0).values()),"runtime-fence")
            queue_guard(ctl,base);reconcile(root,core);original_writer_shape(local_inventory(),held=True)
            require(all(public_tip(ROOT/f"chisel_{y}",y)==r for y,r in PINS.items()),"public-release-pins-moved")
            workflow_status({n:"disabled_manually" for n in WRITERS},idle=False)
        fence()
        for k in proof["catalogs"]:
            p=prep/f"chisel_{k['year']}_transactions.sqlite3"
            require(p.is_file() and not p.is_symlink() and digest(p)==k["dbSha256"],"existing-catalog-changed")
        scratch=Path(tempfile.mkdtemp(prefix="sidecar-rehearsal-",dir=pool));private_state(scratch)
        cfg.write_text(json.dumps(dict(version=1,roots={f"chisel_{y}":str(scratch/f"chisel_{y}") for y in TOTALS}))+"\n")
        sys.path.insert(0,str(source))
        from fileproxy import transaction_catalog as tc
        rows=[]; sidecars=[]
        for y,(expected_count,expected_copies) in TOTALS.items():
            start=prep/f"chisel_{y}";sg=commands(start);name=f"chisel_{y}"; new=scratch/name
            require(sg("rev-parse","HEAD").decode().strip()==PINS[y] and
                    not sg("status","--porcelain","--untracked-files=all",timeout=170),"prepared-root-drift")
            # Checkout into an inactive, private worktree; never change the prepared archive or its ref.
            # Force hooks off including post-checkout. Do not carry a global Git config.
            scoped={**env,"GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_NOSYSTEM":"1","GIT_TERMINAL_PROMPT":"0"}
            result=bounded_child(["git","-C",str(start),"-c","core.hooksPath=/dev/null","worktree","add",
                  "--detach","--quiet",str(new),PINS[y]],start,scoped,360,state/(name+".private-git-stderr"))
            require(result.returncode==0,"private-rehearsal-checkout-failed")
            g=commands(new)
            require(g("rev-parse","HEAD").decode().strip()==PINS[y] and
                    not g("status","--porcelain","--untracked-files=all",timeout=170),"private-worktree-not-pristine")
            for k,v in METAS.items():
                year,rel=k.split("/",1)
                if int(year)!=y:continue
                row=verify(new,g,tc,y,rel,v)
                sidecars.append(row);print(json.dumps(dict(status="reconstructed-sidecar-verified",**row),sort_keys=True),flush=True)
            result=bounded_child(["python3","-B","fp.py","--config",str(cfg),"archive-build",name],
                                 source,env,480,state/(name+".private-build-stderr"))
            require(result.returncode==0,"reconstructed-catalog-build-failed")
            output=check_db(scratch/(name+"_transactions.sqlite3"),new,y)
            require((output["records"],output["copies"])==(expected_count,expected_copies),"reconstructed-catalog-count-drift")
            rows.append(output);print(json.dumps(dict(status="reconstructed-shadow-catalog-passed",**output),sort_keys=True),flush=True)
        fence()
        require(len(sidecars)==4 and len(rows)==2,"reconstruction-proof-incomplete")
        result=dict(status="four-pinned-sidecars-reconstructed-offline",catalogsBuilt=2,
                    previousCatalogsPreserved=7,publicChanges=False,activeChanges=False)
        (state/"repair-proof.json").write_text(json.dumps(dict(scratch=str(scratch),sidecars=sidecars,catalogs=rows,summary=result),
                                                sort_keys=True)+"\n")
        print(json.dumps(result,sort_keys=True),flush=True)
    return 0

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    for k in ("state","core","dispatch-state"):parser.add_argument("--"+k,type=Path,required=True)
    try:raise SystemExit(run(parser.parse_args()))
    except (OSError,ValueError,TypeError,KeyError,AttributeError,subprocess.SubprocessError,sqlite3.Error) as e:
        code=str(e) if type(e) is ValueError and re.fullmatch("[a-z0-9-]{2,86}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="sidecar-reconstruction-held",reason=code,publicChanges=False)),flush=True)
        raise SystemExit(2)
