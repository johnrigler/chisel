#!/usr/bin/env python3
"""Compose/test the exact 2026 V2 candidate without checking out raw custody."""
import argparse
from collections import defaultdict
import hashlib
import io
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tarfile
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT, commands, inherited_worker, parse, private_state, public_tip, require
from archive_v2_current_preflight_2026_v2 import CURRENT, PUBLIC
from archive_v2_guard_2019 import locks, offline
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard
from archive_v2_preserve import digest

STAGE="d3b38e45b96036bbb090bb49fd3cc50cc79b6f4d"
STAGE_SUM="404919e25bfe3602d66cd663cb69967ccf00a09eecc7f3da9483345a27cd5b11"
PLAN="83213dede5ed36739d2b171de2ab9148fb2c0ca41bf35746c312d1357cef2ac1"
DB="b3c46bdfb9aeac33a93d981be033180cac3228b502016721bff4d17c2e866944"
SEAL="e311729dacd49f0cae732fcc6b354e826e84517e4d1f333c28b91780e96f0bcf"
SQL_TERM="ddbd6f987d69726de6c62199197582fa025311b2"
CUSTODY_TERM="a2653ec6411faf899651fae4f6d9666986efc4ea"
OVERLAY="96f9c41a732bc54c376474f8107b859afcccab66"
VENDOR="8eecba2ba10d4cea0eba7ea03e9196fd9023672c"
VENDOR_PARENT="92d82c91203556ccc3daeee098d4e8bd57b85828"
OWNER="johnrigler/chisel_2026"
MARKER=b'{"pathBase":"root","schema":"chisel-archive-layout-v2"}\n'
SCOPE={
".github/workflows/archive-indexes.yml",".github/workflows/mvc-ingest.yml",".github/workflows/pages.yml",
"archive_core.py","archive_layout.py","archive.json","audit_mvc.py","enrich_utxo.cjs","refresh_v2_custody.py",
"relocate_v2_catalog_2026.py","run_thunderword_local.py","run_utxo_local.py","test_archive_v2_active_writers.py",
"test_relocate_v2_catalog_2026.py","thunderword_ingest.py","utxo_ingest.py"}
TEST_INPUTS=("native_custody.py","selective_scan.py","test_mvc_ingest.py","test_bsv_ingest.py","test_thunderword_ingest.py")
CATALOG=("data/index/portal.index.json","data/index/selected/ecash.json")
DERIVED=re.compile(r"data/(?:index/portal\.index\.json|index/selected/ecash\.json|weekly\.manifest\.json|index/custody/(?:manifest|[0-9a-f]{2})\.json|index/weekly/[0-9]{4}-W[0-9]{2}/[a-zA-Z0-9_-]+-[0-9]{4}-[0-9a-f]{16}\.json)")
SAMPLED=frozenset(("bsv","mvc","bitcoin","evm/137","xec"))

def byte_map(g,ref):
    out={}
    for raw in g("ls-tree","-r","-z",ref,timeout=100).split(b"\0"):
        if not raw:continue
        meta,path=raw.split(b"\t",1)
        name=path.decode()
        require(name not in out,"duplicate-tree-path")
        out[name]=tuple(meta.decode().split())
    return out

def envelope(doc,old):
    require(doc.get("schema")=="chisel-2026-v2-code-overlay-rehearsal-v1" and doc.get("year")==2026
            and doc.get("annualPublicBase")==PUBLIC and doc.get("verifiedHostCustodyTree")==STAGE
            and doc.get("portableCore",{}).get("sourceTree")==VENDOR and set(doc.get("files",{}))==SCOPE,"overlay-identity")
    for path,change in doc["files"].items():
        require(set(change)=={"baseBlob","content"} and change["baseBlob"]==(old[path][2] if path in old else None)
            and isinstance(change["content"],str) and 0<len(change["content"].encode())<=65536,"overlay-preimage-or-bounds")
    return doc["files"]

def materialize(root,name,data):
    p=root/name
    require(p.is_relative_to(root) and p.resolve()==p and not p.exists(),"unexpected-scratch-target")
    p.parent.mkdir(parents=True,exist_ok=True)
    p.write_bytes(data)

def child(args,cwd,env=None,timeout=180):
    p=subprocess.run(args,cwd=cwd,env=env,stdin=subprocess.DEVNULL,capture_output=True,timeout=timeout,check=False)
    return p

def test(cmd,cwd,env,category):
    p=child(cmd,cwd,env=env)
    require(p.returncode==0,category)
    return p.stdout+p.stderr

def stage_private(a):
    state=private_state(a.state);dispatch=private_state(a.dispatch_state);core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"nonempty-assembly")
    cg=commands(core)
    for name,oid in (("debug/archive-v2-2026-current-private-preflight-v2.ts",CUSTODY_TERM),
                     ("debug/archive-v2-2026-private-sqlite-backup-v2.ts",SQL_TERM),
                     ("tools/archive_v2_2026_rehearsal_overlay.json",OVERLAY)):
        require(cg("rev-parse","HEAD:"+name).strip().decode()==oid,"pinned-core-input-drift")
    overlay=parse(cg("show","HEAD:tools/archive_v2_2026_rehearsal_overlay.json"))
    prior=private_state(dispatch/"archive-v2-2026-current-private-preflight-v2")
    p=prior/"plans/2026.json"
    require(digest(p)==PLAN and digest(prior/"chisel_2026/manifest.json")==SEAL,"private-plan-or-file-proof-drift")
    row=parse((prior/"stage-identity.json").read_bytes())
    require(row.get("tree")==STAGE and row.get("treeManifestSha256")==STAGE_SUM and
        row.get("publicRevision")==PUBLIC and row.get("published") is False,"stage-identity-drift")
    db=private_state(dispatch/"archive-v2-2026-private-sqlite-backup-v1")/"annual-2026.sqlite3"
    require(digest(db)==DB,"private-database-backup-drift")
    worker=inherited_worker(dispatch)
    src=(ROOT/"chisel_2026").resolve(strict=True)
    control=private_state(Path.home().resolve()/".config/fileproxy")
    live=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    def guard(base):
        require(inherited_worker(dispatch)==worker and offline() and not any(writer_inventory(live,0).values()),"runtime-fence")
        queue_guard(control,base)
        require(public_tip(src,2026)==PUBLIC and all(public_tip((ROOT/f"chisel_{y}").resolve(strict=True),y)==head
            for y,head in CURRENT.items()),"public-archive-ref-drift")
    with locks(control):
        base,_,bad=queue_snapshot(control)
        require(len(base)==3 and not bad,"unstable-queue-start")
        guard(base)
        work=state/"chisel_2026";work.mkdir(mode=0o700)
        g=commands(work)
        g("init","--quiet","--template=")
        donor=private_state(dispatch/"archive-v2-2022-public-bsv-only-private-draft-v4")/"draft/chisel_2022"
        dg=commands(donor)
        require(dg("rev-parse","HEAD","HEAD:core").decode().split()==[VENDOR_PARENT,VENDOR],"approved-vendor-not-found")
        alts=[prior/"private-git-stage/.git/objects",donor/".git/objects"]
        require(all(p.is_dir() and p.resolve(strict=True)==p and "\n" not in str(p) for p in alts),"private-alternate-location")
        (work/".git/objects/info/alternates").write_text("".join(str(i)+"\n" for i in alts))
        staged=byte_map(g,STAGE)
        sha=hashlib.sha256()
        for path,meta in sorted(staged.items()):sha.update((" ".join(meta)+"\t"+path+"\0").encode())
        require(sha.hexdigest()==STAGE_SUM,"staged-tree-inventory-drift")
        changes=envelope(overlay,byte_map(g,PUBLIC))
        g("read-tree",STAGE,timeout=140)
        g("read-tree","--prefix=core/",VENDOR,timeout=140)
        with tarfile.open(fileobj=io.BytesIO(g("archive","--format=tar","--prefix=core/",VENDOR,timeout=100))) as tar:
            for m in tar:
                if m.isdir():continue
                require(m.isfile() and m.name.startswith("core/") and m.size<=16<<20,"unapproved-vendored-file")
                with tar.extractfile(m) as body:materialize(work,m.name,body.read())
        for name,item in changes.items():materialize(work,name,item["content"].encode())
        materialize(work,"archive-layout.json",MARKER)
        for name in (*TEST_INPUTS,*CATALOG,"data/manifest.json"):
            materialize(work,name,g("show",PUBLIC+":"+name,timeout=90))
        environ={**os.environ,"PYTHONDONTWRITEBYTECODE":"1","PYTHONPATH":str(core/"tools")}
        test(["python3","-B","archive_core.py","verify","core","archive.json"],work,environ,"vendored-core-verification")
        test(["python3","-B","-m","unittest","test_mvc_ingest","test_bsv_ingest","test_thunderword_ingest",
              "test_archive_v2_active_writers","test_relocate_v2_catalog_2026"],work,environ,"annual-writer-test-failed")
        test(["node","--check","enrich_utxo.cjs"],work,environ,"annual-enricher-syntax")
        test(["python3","-B","relocate_v2_catalog_2026.py","--root",str(work),"--plan",str(p),"--expected","22412"],
             work,environ,"exact-curated-rows-relocation-failed")
        sys.path.insert(0,str(work))
        from refresh_v2_custody import physical_identity, dump
        groups=defaultdict(list)
        for path,meta in staged.items():
            k=physical_identity(path)
            if k is not None:
                require(meta[:2]==("100644","blob"),"unexpected-staged-custody-mode")
                groups[k].append(path)
        shards=defaultdict(list)
        for (coin,chain,txid),paths in sorted(groups.items()):
            paths.sort(key=lambda p:(not p.endswith(".tx"),p))
            row={"coin":coin,"txid":txid,"paths":paths,"archivePathBase":"root"}
            if chain:row["chainId"]=chain
            shards[txid[:2]].append(row)
        custody=work/"data/index/custody"
        for n in range(256):
            prefix=f"{n:02x}"
            dump(custody/(prefix+".json"),{"schema":"chisel-custody-shard-v1","year":2026,"prefix":prefix,
                 "pathBase":"root","records":shards[prefix]})
        dump(custody/"manifest.json",{"schema":"chisel-custody-v1","year":2026,"pathBase":"root",
             "records":len(groups),"files":sum(map(len,groups.values())),"shardPattern":"{prefix}.json"})
        test(["python3","-B","core/tools/archive_weekly.py",".","--apply"],work,environ,"weekly-regeneration-failed")
        staged_files=set(CATALOG)|{str(p.relative_to(work)) for basepath in (custody,work/"data/index/weekly")
                 for p in basepath.rglob("*.json")} | {"data/weekly.manifest.json"}
        require(all(DERIVED.fullmatch(x) for x in staged_files) and len(staged_files)>257,"derived-path-scope")
        before_hash={name:digest(work/name) for name in staged_files}
        test(["python3","-B","core/tools/archive_weekly.py",".","--apply"],work,environ,"weekly-idempotence-failed")
        require(all(digest(work/name)==h for name,h in before_hash.items()),"derived-byte-instability")
        retired_derived={name for name in staged if name.startswith(("data/index/weekly/","data/index/custody/"))
                         and DERIVED.fullmatch(name) and name not in staged_files}
        g("add","--",*sorted(set(changes)|staged_files|{"archive-layout.json"}),timeout=140)
        if retired_derived:g("update-index","--force-remove","--",*sorted(retired_derived),timeout=100)
        final_tree=g("write-tree",timeout=120).decode().strip()
        newer=byte_map(g,final_tree)
        diff={p for p in newer.keys()|staged.keys() if newer.get(p)!=staged.get(p)}
        require(diff.issubset(set(changes)|staged_files|retired_derived|{"archive-layout.json"}|
                    {k for k in newer if k.startswith("core/")}),"candidate-delta-scope")
        require(g("rev-parse",f"{final_tree}:core").decode().strip()==VENDOR,"candidate-vendor-drift")
        stamp=g("show","-s","--format=%ct",PUBLIC).decode().strip()
        require(re.fullmatch(r"[0-9]{10}",stamp),"invalid-source-stamp")
        commit_env={**environ,"GIT_AUTHOR_NAME":"Chisel archive operations","GIT_COMMITTER_NAME":"Chisel archive operations",
             "GIT_AUTHOR_EMAIL":"archive-ops@users.noreply.github.com","GIT_COMMITTER_EMAIL":"archive-ops@users.noreply.github.com",
             "GIT_AUTHOR_DATE":stamp+" +0000","GIT_COMMITTER_DATE":stamp+" +0000"}
        q=subprocess.run(["git","-C",str(work),"commit-tree",final_tree,"-p",PUBLIC],
              env=commit_env,input=b"Publish reviewed 2026 archive layout v2\n",capture_output=True,timeout=35,check=True)
        final=q.stdout.decode().strip()
        require(g("show","-s","--format=%P %T",final).decode().strip()==f"{PUBLIC} {final_tree}","candidate-parent-mismatch")
        test(["python3","-B","core/tools/test_archive_v2_pages.py","-v"],work,environ,"vendored-pages-tests-failed")
        render='import sys; from pathlib import Path; sys.path.insert(0,str(Path("core/tools").resolve())); from archive_v2_pages import build; build(Path("."),Path(sys.argv[1]),sys.argv[2],sys.argv[3])'
        site=state/"site"
        test(["python3","-B","-I","-c",render,str(site),OWNER,final],work,environ,"annual-v2-pages-build-failed")
        nets=json.loads((site/"data/index/archive-v2/networks.json").read_text())
        require(SAMPLED.issubset(nets) and all(nets[k] for k in SAMPLED) and
                f"https://raw.githubusercontent.com/{OWNER}/{final}/" in (site/"index.html").read_text(),"deployed-sample-routes-not-built")
        for coin in SAMPLED:
            h=nets[coin][0]
            coords=json.loads((site/f"data/index/archive-v2/{coin}/{h//1000}/{h}.json").read_text())
            txid,flag=next(iter(coords.items()))
            p=f"{coin}/{h//1000}/{h}/{txid}."+("tx" if flag&1 else "json")
            require(bool(g("cat-file","blob",f"{final}:{p}",timeout=45)),"canonical-reader-sample-empty")
        require(digest(db)==DB and digest(prior/"chisel_2026/manifest.json")==SEAL,"preservation-drift-after-assembly")
        guard(base)
        answer=dict(status="2026-private-standalone-candidate-verified",publicBase=PUBLIC,candidate=final,tree=final_tree,
             custodyStage=STAGE,vendorTree=VENDOR,derivedFiles=len(staged_files),retiredDerived=len(retired_derived),
             recordGroups=len(groups),portalRows=22412,readerNetworks=len(nets),testedNetworks=sorted(SAMPLED),
             writerTests=25,pagesBuilt=True,published=False,activationReady=False)
        (state/"candidate-identity.json").write_text(json.dumps(answer,sort_keys=True)+"\n")
        return answer

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for arg in ("state","dispatch-state","core"):p.add_argument("--"+arg,type=Path,required=True)
    try:print(json.dumps(stage_private(p.parse_args()),sort_keys=True),flush=True)
    except (ValueError,OSError,TypeError,KeyError,AttributeError,subprocess.SubprocessError,tarfile.TarError) as e:
        reason=str(e) if type(e) is ValueError and re.fullmatch(r"[a-z0-9-]{2,75}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="2026-private-assembly-held",reason=reason,published=False),sort_keys=True),flush=True)
        raise SystemExit(2)
