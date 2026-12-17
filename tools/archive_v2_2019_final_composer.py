#!/usr/bin/env python3
"""Build the approved public-only 2019 canonical promoted index in private scratch."""
import argparse
import ast
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
from types import SimpleNamespace

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_classify_2022 import digest,git,private,require,tree_digest
from archive_v2_2019_host_byte_parity import OLD,NEW,identity,tree,sameexcept
from archive_v2_2019_residual_three import EVIDENCE,SEAL,SEALED_HEAD,parse
from archive_weekly import encode

PUBLIC="9c7f3d282c24b432f0b481839de59e9e1a349a5c"
STAGE="54be9f326a415c8e521ee006bf82b57d0ad5a8d9"
CORE="5892bc6b1af27d0f55695a7df645509e22dec000"
PROOF="a822ffbc54e7a212f36db83297dc3231982819b0"
RECEIPT="debug/archive-v2-2019-active-field-v1.ts"
PROOF_BLOB="2f5a9bf07a3a19292b749ea2a2296105892d2318"
MANIFEST="data/manifest.json"
MANIFEST_BLOB="5bd04b2fbd0d7490ab7d5c59465881780deaeb98"
PORTAL="data/index/portal.index.json"
PORTAL_PUBLIC_BLOB="33a5f5026e01b104b487bd69ac5d568c2e81ba57"
PROMOTION="data/index/promoted.bsv.json"
PROMOTE_TOOL="935640926e4c2867cb855e47bd1bba3d0124daa2"
WRITER="a62d7d1643c09246afdec4069811ca86206a40aa"
RENDERER={"archive_browse.py":"16c51197b41c67750322b0f6f7b60549fb3ef507",
          "archive_v2_pages.py":"8bd18468e99c72c2844f1f304a4229e99ddad6dc"}
ANCHOR="b742886801560f57b4dc824ce3a1719613d8b2d38530909fe988c1ca04cc82af"
TX=re.compile(r"[0-9a-f]{64}")
SHA=re.compile(r"[0-9a-f]{40}")
ENV={"PATH":"/usr/bin:/bin","LANG":"C.UTF-8","GIT_ALLOW_PROTOCOL":"","GIT_NO_LAZY_FETCH":"1",
     "GIT_OPTIONAL_LOCKS":"0","GIT_TERMINAL_PROMPT":"0","GIT_CONFIG_GLOBAL":"/dev/null",
     "GIT_CONFIG_NOSYSTEM":"1","PYTHONDONTWRITEBYTECODE":"1"}
MAX=64*1024**2

def oid(b):return hashlib.sha1(f"blob {len(b)}\0".encode()+b).hexdigest()
def sha(b):return hashlib.sha256(b).hexdigest()

def proof_receipt(chisel):
    entry=git(chisel,"--no-replace-objects","ls-tree","-z",PROOF,"--",RECEIPT)
    require(entry==f"100644 blob {PROOF_BLOB}\t{RECEIPT}\0".encode(),"public-field-receipt-pin")
    raw=git(chisel,"--no-replace-objects","cat-file","blob",PROOF_BLOB)
    require(len(raw)<65536 and b"CHISEL ARCHIVE STAGE EXIT CODE=0" in raw,"field-proof-not-terminal")
    rows=[parse(b) for b in raw.splitlines() if b.startswith(b"{")]
    require(len(rows)==1,"field-proof-row-count")
    r=rows[0]
    require(r["status"]=="private-active-field-proof" and r["manifestField"]=="promotedIndex"
            and r["canonicalProjectionReadyWithoutPrivateInput"] is True
            and r["publicDefaultReplayMatchesSealedByteForByte"] is True
            and r["publicDefaultReplayMatchesManifestDeclaration"] is True
            and r["candidateBytesAtReference"] is False and r["ordinaryPublicBytesAtReference"] is False
            and r["outsideReviewedScopeSealed"]==2 and r["outsideCandidatePathConflicts"]==0
            and r["activationReady"] is False and r["published"] is False,"field-proof-drift")

def blob(repo, entries, p, cap=MAX):
    mode,kind,h=entries[p]
    require((mode,kind)==("100644","blob") and SHA.fullmatch(h),"unexpected-git-input")
    require(int(git(repo,"--no-replace-objects","cat-file","-s",h))<=cap,"public-input-too-large")
    raw=git(repo,"--no-replace-objects","cat-file","blob",h)
    require(oid(raw)==h,"public-input-hash")
    return raw

def strategy(source):
    # This exact pinned public function alone is evaluated. Its main(),
    # historical writes, and any sealed code are never evaluated.
    nodes=[n for n in ast.parse(source,filename="public-promote.py").body
           if isinstance(n,ast.FunctionDef) and n.name=="classify"]
    require(len(nodes)==1 and not nodes[0].decorator_list,"promotion-function-shape")
    ns={"re":re,"WORDS":re.compile(r"[^\W\d_]+(?:['’][^\W\d_]+)?",re.UNICODE)}
    exec(compile(ast.Module(body=nodes,type_ignores=[]),"public-promote-classify.py","exec"),ns)
    return ns["classify"]

def projected(legacy,candidate,orig_bytes,canonical_bytes,manifest,source,expected_count=10717):
    """Pure projection. No private params, paths, historical body, or callbacks."""
    require(manifest.get("promotedIndex")=="index/promoted.bsv.json" and
            manifest.get("promotedRecords")==expected_count and manifest.get("defaultIndex")=="index/portal.index.json",
            "public-manifest-fields")
    old=parse(orig_bytes); new=parse(canonical_bytes)
    ox=old["transactions"]; nx=new["transactions"]
    require(len(ox)==len(nx)==22285,"full-public-catalog-count")
    keys=lambda r:r["txid"]
    up={keys(row):row for row in nx}
    require(len(up)==len(nx) and len({keys(r) for r in ox})==len(ox),"duplicate-full-catalog-id")
    classify=strategy(source);args=SimpleNamespace(min_chars=40,min_words=6)
    legacy_members=[]; published=[]
    routing={"rawPath","archivePathBase","archiveYear"}
    for row in ox:
        tid=keys(row)
        require(TX.fullmatch(tid) and row["coin"]=="bsv","public-old-identity")
        s=row["summary"];h=s["blockHeight"]
        require(s["coin"]=="bsv" and s["txid"]==tid and type(h) is int and h>0,"public-old-block")
        direct=f"data/transactions/bsv/{tid}.json";shard=f"data/transactions/bsv/{tid[:2]}/{tid}.json"
        regular=lambda e:e is not None and e[:2]==("100644","blob")
        direct_entry=legacy.get(direct);shard_entry=legacy.get(shard)
        if regular(direct_entry):chosen=direct_entry
        elif regular(shard_entry) and classify(s,args):chosen=shard_entry
        else:continue
        require(row["rawPath"] in (direct.removeprefix("data/"),shard.removeprefix("data/")),"public-old-routing")
        new_row=up[tid]
        target=f"bsv/{h//1000}/{h}/{tid}.json"
        require(new_row["rawPath"]==target and new_row["archivePathBase"]=="root" and new_row["archiveYear"]==2019
                and candidate.get(target)==chosen and
                {k:v for k,v in row.items() if k not in routing}==
                {k:v for k,v in new_row.items() if k not in routing},"canonical-row-or-byte-drift")
        legacy_members.append({**row,"rawPath":direct.removeprefix("data/")})
        published.append(new_row)
    require(len(legacy_members)==len(published)==expected_count,"promotion-selection-count")
    # Legacy serialization is exact public historical promotion output. The new
    # selection preserves order and reuses canonical candidate row objects.
    replay=(json.dumps({**old,"transactions":legacy_members},ensure_ascii=True,indent=2)+"\n").encode()
    output=encode({**new,"transactions":published})
    require(len(output)<=MAX and len(replay)<=MAX,"projection-size")
    return replay,output

def verify_identity_metadata(old_draft,sealed,replay_sha,replay_oid):
    """No private row, path value, archive payload, or source file is imported."""
    private(sealed)
    e=old_draft/"2019-preservation-review.json";m=sealed/"manifest.json"
    require(digest(e)==EVIDENCE and digest(m)==SEAL,"seal-metadata-proof")
    manifest=parse(m.read_bytes());doc=parse(e.read_bytes())
    require(doc["seal"]==SEAL and manifest["localRevision"]==SEALED_HEAD and
            manifest["archive"]=="chisel_2019" and manifest["fileCount"]==118,"seal-metadata-contract")
    # The selector is a public manifest path, not a path read from the seal.
    selected=[r for r in doc["details"] if r["phase"]=="untracked" and
              r["classification"]=="noncustody-review" and r["path"]==PROMOTION]
    require(len(selected)==1 and selected[0]["sha256"]==replay_sha and
            selected[0]["sealed"]==["100644","blob",replay_oid],"public-replay-identity-not-exact")
    require(digest(e)==EVIDENCE and digest(m)==SEAL,"sealed-metadata-changed")
    # Existing seal retained; this operation intentionally never opens tar.

def create_file(path,value):
    fd=os.open(path,os.O_WRONLY|os.O_CREAT|os.O_EXCL|os.O_NOFOLLOW,0o600)
    with os.fdopen(fd,"wb") as f:f.write(value)

def approved_driver(p,h):
    require(p.resolve()==p and p.is_file() and p.stat().st_size<=128*1024 and oid(p.read_bytes())==h,
            "reviewed-driver-mismatch")
    return p

def renderer(rebuilt,pre,private_result,chisel):
    vendor=pre/"core";require(not vendor.is_symlink() and vendor.is_dir(),"vendored-not-regular")
    for f,h in RENDERER.items():
        path=vendor/"tools"/f
        approved_driver(path,h)
        require(oid(git(chisel,"--no-replace-objects","show",CORE+":tools/"+f))==h,"public-renderer-pin")
    files=("chisel.archive.v2.js","chisel.utxo.wire.js","chisel.bsv.media.js",
           "chisel.portal.payload.js","chisel.transform.js")
    for f in files:
        p=vendor/"js"/f
        require(p.resolve()==p and p.is_file() and p.stat().st_size<=8*1024**2 and
                p.read_bytes()==git(chisel,"--no-replace-objects","show",CORE+":js/"+f),"public-renderer-asset")
    # Use isolated Python, with precisely the two reviewed runtime modules
    # available via the previously verified annual-owned tools directory.
    boot=("import sys,runpy; from pathlib import Path;"
          " p=Path(sys.argv.pop(1)); sys.path.insert(0,str(p.parent));"
          " runpy.run_path(str(p),run_name='__main__')")
    subprocess.run([sys.executable,"-B","-I","-c",boot,str(vendor/"tools/archive_browse.py"),
                    str(rebuilt),str(private_result/"site"),"johnrigler/chisel_2019"],
                   cwd=private_result,env=ENV,check=True,capture_output=True,timeout=300)
    def index_inventory(folder):
        require(folder.resolve()==folder and folder.is_dir(),"renderer-index-directory")
        found={}
        for p in sorted(folder.rglob("*")):
            require(not p.is_symlink(),"renderer-index-symlink")
            if p.is_file():
                require(p.suffix==".json","unexpected-renderer-index-file")
                found[p.relative_to(folder).as_posix()]=digest(p)
        return found
    pp=pre/"site/data/index/archive-v2";nn=private_result/"site/data/index/archive-v2"
    require(index_inventory(pp)==index_inventory(nn),"generated-renderer-index-delta")
    own=parse((nn/"networks.json").read_bytes())
    sample=parse((nn/"bsv/566/566492.json").read_bytes())
    require(len(own["bsv"])==2401 and sample[ANCHOR]==3 and (private_result/"site/.nojekyll").is_file(),"renderer-anchor")
    require(not (private_result/"site"/PROMOTION).exists(),"unexpected-promotion-pages-surface")
    require(all(digest(pre/"site"/n)==digest(private_result/"site"/n) for n in (*files,"archive.css")),
            "generated-renderer-assets-drift")

def run(a):
    private(a.state);private(a.writer_state);private(a.draft);private(a.old_draft)
    state=a.state.resolve(strict=True);pre=a.draft.resolve(strict=True);old_draft=a.old_draft.resolve(strict=True)
    sealed=a.sealed.resolve(strict=True);chisel=a.chisel.resolve(strict=True)
    require(not any(state.is_relative_to(p) or p.is_relative_to(state) for p in (pre,old_draft,sealed,chisel))
            and not list(state.iterdir()),"scratch-must-be-new-and-private")
    writer_state=a.writer_state.resolve(strict=True)
    require(not any(writer_state.is_relative_to(p) or p.is_relative_to(writer_state) for p in
                    (state,pre,old_draft,sealed,chisel)) and not list(writer_state.iterdir()),"writer-scratch-must-be-new-and-private")
    proof_receipt(chisel)
    base=identity(pre,NEW);older=identity(old_draft,OLD)
    old_tree=tree(older,OLD);candidate=tree(base,NEW);legacy=tree(base,PUBLIC)
    require(sameexcept(old_tree,candidate,".github/workflows/pages.yml"),"node-baseline-not-pages-only")
    require(legacy[MANIFEST][2]==candidate[MANIFEST][2]==MANIFEST_BLOB and
            legacy[PORTAL][2]==PORTAL_PUBLIC_BLOB and legacy["promote.py"][2]==PROMOTE_TOOL
            and PROMOTION not in legacy and PROMOTION not in candidate,"public-promotion-input-pin")
    manifest=parse(blob(base,legacy,MANIFEST,64*1024))
    replay,out=projected(legacy,candidate,blob(base,legacy,PORTAL),blob(base,candidate,PORTAL),manifest,
                         blob(base,legacy,"promote.py",64*1024))
    # Only now touch sealed identity metadata, never row data or tar.
    verify_identity_metadata(old_draft,sealed,sha(replay),oid(replay))
    require(oid(out)!=oid(replay) and len(out)>0,"expected-layout-projection")
    repo=state/"objects";repo.mkdir(mode=0o700);git(repo,"init","-q","--template=")
    alt=base/".git/objects"
    require(alt.resolve()==alt and alt.is_dir() and "\n" not in str(alt),"candidate-alternate")
    (repo/".git/objects/info/alternates").write_text(str(alt)+"\n")
    gid=git(repo,"hash-object","-w","--stdin",data=out).decode().strip()
    require(gid==oid(out),"canonical-projection-git-hash")
    git(repo,"read-tree",NEW)
    git(repo,"update-index","-z","--index-info",data=f"100644 {gid}\t{PROMOTION}\0".encode())
    final=git(repo,"write-tree").decode().strip()
    actual=tree(repo,final)
    require(actual=={**candidate,PROMOTION:("100644","blob",gid)} and
            sameexcept(candidate,actual,PROMOTION) and actual[MANIFEST]==candidate[MANIFEST],"projection-delta-out-of-scope")
    gid=actual[PROMOTION][2]
    require(sha(blob(repo,actual,PROMOTION))==sha(out),"canonical-git-bytes")
    rec={"status":"private-2019-promotion-composed","source":PUBLIC,"stage":STAGE,"tree":final,
         "parentDraftTree":NEW,"treeManifestSha256":tree_digest(actual),"promotionRecords":10717,
         "promotionBlob":gid,"publicReplaySha256":sha(replay),"publicProjectionSha256":sha(out),
         "manifestBytesUnchanged":True,"published":False,"activationReady":False}
    create_file(state/"draft-identity.json",encode(rec))
    for k,v in {"user.name":"Archive V2 private rehearsal","user.email":"archive-test@example.invalid"}.items():
        git(repo,"config",k,v)
    rc=git(repo,"commit-tree",final,"-p",PUBLIC,"-m","2019 private canonical promotion rehearsal").decode().strip()
    git(repo,"update-ref","HEAD",rc)
    renderer(repo,pre,state,chisel)
    driver=approved_driver(Path(__file__).resolve().with_name("archive_v2_2019_writer_proof.py"),WRITER)
    p=subprocess.run([sys.executable,"-B","-I",str(driver),"--draft",str(state),"--state",str(writer_state),
                     "--chisel",str(chisel),"--tree",final],cwd=state,env=ENV,check=True,capture_output=True,timeout=1200)
    stat=parse(p.stdout.strip())
    require(stat["status"]=="private-writer-proof" and stat["archiveIndexExactV2Steps"] is True and
            stat["writerAllowlistRan"] is True and stat["derivedIndexIdempotent"] is True and
            stat["weeklyMarkerNoop"] is True and stat["sourceOrRemoteChanged"] is False,"actual-writer-proof")
    proof={**rec,"status":"private-promotion-draft-verified","privateMetadataIdentityOnly":True,
           "actualWriterParity":True,"historicalWeeklyMarkerNoop":True,"actualRendererParity":True,
           "noAddedPagesSurface":True,"rendererBlocks":2401,"nodeProofInputsUnchanged":True}
    create_file(state/"promotion-verification.json",encode(proof))
    return proof

def main():
    p=argparse.ArgumentParser()
    for n in ("old-draft","draft","sealed","chisel","state","writer-state"):p.add_argument("--"+n,required=True,type=Path)
    try:r=run(p.parse_args())
    except Exception as e:
        r={"status":"blocked-private-promotion-draft","reasonClass":type(e).__name__,"published":False,"activationReady":False}
        if type(e) is ValueError and re.fullmatch("[a-z-]+",str(e)):r["reason"]=str(e)
    print(json.dumps(r,sort_keys=True))
    return 0 if r["status"]=="private-promotion-draft-verified" else 2
if __name__=="__main__":sys.exit(main())
