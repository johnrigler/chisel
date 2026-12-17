"""Build an isolated public-BSV-only 2022 candidate, without publishing or mutating live refs."""
import argparse,hashlib,json,os,re,stat,subprocess,sys
from collections import Counter
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
import archive_core as ac
import archive_v2_2022_polygon_private_carry as carry
import bsv_portal

PIN="5892bc6b1af27d0f55695a7df645509e22dec000"
VERSION="2.10.50"
PUBLIC=carry.PUBLIC
STAGE=carry.STAGE
CORE={"repository":"johnrigler/chisel","ref":PIN,"version":VERSION,"mode":"vendored"}
HELPERS={"archive_layout.py":"9d82d71a44558938ef5104ac2e6d85736a053d52",
         "refresh_v2_custody.py":"74460c843068545c2fabd711f61e68478c552f25"}
EXTRAS=("tools/archive_v2_pages.py","tools/archive_browse.py","tools/archive_weekly.py",
        "tools/test_archive_v2_pages.py")
WORKFLOW={
 ".github/workflows/pages.yml":("archive_v2_2022_pages.yml","0ff09c05372a61b75ce2a2cca49d8c018da7010f","e44ab216a9be5d4e41afa790fec43609d96e72a7"),
 ".github/workflows/archive-indexes.yml":("archive_v2_2022_writer.yml","ff139385be726bf904d6be8d87e4a877f0b22a8f","f042743aaab89752fb21ad707bfd14aa986148a9"),
 ".github/workflows/refresh-weekly.yml":("archive_v2_bsv_legacy_weekly.yml","6200904b9964c896926f7429e3e8ed1f02492dba","646c656caec5f2bb285f9e2c21fbd081db5b1df2")}
ENV={"PATH":"/usr/bin:/bin","GIT_ALLOW_PROTOCOL":"","GIT_NO_LAZY_FETCH":"1","GIT_NO_REPLACE_OBJECTS":"1","GIT_OPTIONAL_LOCKS":"0",
 "GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_SYSTEM":"/dev/null","GIT_CONFIG_NOSYSTEM":"1","GIT_TERMINAL_PROMPT":"0",
 "GIT_AUTHOR_NAME":"Private archive rehearsal","GIT_AUTHOR_EMAIL":"archive-rehearsal@example.invalid",
 "GIT_COMMITTER_NAME":"Private archive rehearsal","GIT_COMMITTER_EMAIL":"archive-rehearsal@example.invalid"}
LAYOUT={"schema":"chisel-archive-layout-v2","pathBase":"root"}
PORTAL="data/index/portal.index.json"

def req(ok,tag):
    if not ok:raise ValueError(tag)
def git(root,*args,env=ENV,data=None):
    return subprocess.check_output(["git","-C",str(root),"-c","core.hooksPath=/dev/null","-c","core.fsmonitor=false",*args],
        input=data,env=env,stderr=subprocess.PIPE,timeout=300)
def sha(b):return hashlib.sha1(f"blob {len(b)}\0".encode()+b).hexdigest()
def encode(v):return (json.dumps(v,ensure_ascii=True,separators=(",",":"),sort_keys=True)+"\n").encode()
def read(p,limit=16*1024**2):
    before=carry.state(p)
    req(p==p.resolve(strict=True) and before[2]<=limit,"invalid-input")
    with carry.fdopen(p) as f:b=f.read(limit+1)
    req(before==carry.state(p),"input-changed")
    return b
def blob(repo,ref,path,want=None):
    size=int(git(repo,"cat-file","-s",f"{ref}:{path}"))
    req(0<=size<=16*1024**2,"blob-size")
    b=git(repo,"show",f"{ref}:{path}")
    req(len(b)==size and (want is None or sha(b)==want),"blob-drift")
    return b
def tree(repo,ref,env=ENV):
    result={}
    for row in git(repo,"ls-tree","-rz",ref,env=env).split(b"\0"):
        if row:
            meta,raw=row.split(b"\t",1)
            p=carry.path(raw.decode()).as_posix()
            req(p not in result,"tree-duplicate")
            result[p]=tuple(meta.decode().split())
    return result
def independent_paths(a):
    for p in (a.repo,a.chisel,a.templates,a.manifest.parent,a.copies,a.evidence.parent,a.out):
        req(p.resolve(strict=True)==p and p.is_dir() and not p.is_symlink(),"noncanonical-path")
        if p!=a.out:req(not (p.is_relative_to(a.out) or a.out.is_relative_to(p)),"out-overlap")
    st=a.out.lstat()
    req(st.st_uid==os.getuid() and not st.st_mode&0o077 and not any(a.out.iterdir()),"private-empty-output")
def retained_private(a):
    req(a.copies.stat().st_uid==os.getuid() and not a.copies.stat().st_mode&0o077,"carry-not-private")
    verdict=carry.jsonread(read(a.copies/"verified.json",1<<18))
    req(verdict.get("status")=="private-carry-verified" and verdict.get("count")==150 and
        verdict.get("nativeBytesIdentical") is True and verdict.get("published") is False,"carry-receipt")
    ev=carry.read_pinned(a.evidence,carry.EVIDENCE,64*1024**2)
    approved=carry.approved(ev)
    for rel,txid,h,oid,digest in approved.values():
        b=read(a.copies/"custody"/carry.path(rel),16*1024**2)
        req(hashlib.sha256(b).hexdigest()==digest and sha(b)==oid,"private-retention-drift")
    req(len(approved)==150,"private-retention-count")
def projected_manifest(a):
    old=carry.jsonread(blob(a.repo,PUBLIC,"archive.json","9d3c2d8705c8cec5f5f53888db1d7e61eb197bde"))
    old["core"]=CORE
    old["catalog"]["transactions"]="./"
    r=carry.jsonread(read(a.manifest,1<<18))
    req(r.get("unresolvedFieldPaths")==[] and r.get("preview")==old,"manifest-not-approved")
    return encode(old)
def bsv_rows(repo):
    prior=lambda p:blob(repo,PUBLIC,p)
    stage=lambda p:blob(repo,STAGE,p)
    doc=carry.jsonread(prior(PORTAL))
    rows=doc["transactions"]
    req(len(rows)==4,"bsv-row-count")
    paths={}
    for r in rows:
        h=r["summary"]["blockHeight"];stamp=r["summary"]["blockTime"];txid=r["txid"]
        req((type(h)is int or (type(h)is str and bool(re.fullmatch("[0-9]+",h))))
            and int(h)>=0 and type(stamp)is int and 1640995200<=stamp<1672531200
            and re.fullmatch("[0-9a-f]{64}",txid),"public-bsv-chronology")
        paths[r["rawPath"]]=f"bsv/{int(h)//1000}/{h}/{txid}.json"
    result=bsv_portal.reconcile(doc,2022,paths,prior,stage,carry.jsonread)
    return encode(result),[r["rawPath"] for r in result["transactions"]]
CURRENT="initial"
def step(tag):
    global CURRENT
    CURRENT=tag
    print(json.dumps({"phase":tag,"published":False},sort_keys=True),flush=True)

def scope(a):
    step("validate-isolated-paths")
    independent_paths(a)
    for k in ("GIT_DIR","GIT_WORK_TREE","GIT_INDEX_FILE","GIT_OBJECT_DIRECTORY","GIT_ALTERNATE_OBJECT_DIRECTORIES"):
        os.environ.pop(k,None)
    os.environ.update({k:v for k,v in ENV.items() if k.startswith("GIT_")})
    step("verify-held-private-identity")
    retained_private(a)
    step("verify-public-stage")
    carry.stage_check(a.repo,[])
    staged=tree(a.repo,STAGE)
    req(not any(p.startswith(("evm/","data/transactions/")) for p in staged),"not-public-bsv-stage")
    step("verify-stage-object-sizes")
    sizes=git(a.repo,"ls-tree","-rlz",STAGE).split(b"\0")
    payload=0
    for row in sizes:
        if not row:continue
        meta,_=row.split(b"\t",1)
        size=meta.split()[-1]
        req(size.isdigit(),"unknown-stage-size")
        payload+=int(size)
    disk=os.statvfs(a.out)
    req(2*payload+1024**3<=min(disk.f_bavail*disk.f_frsize,24*1024**3)
        and disk.f_favail>=len(staged)+20000,"insufficient-private-scratch")
    pub=tree(a.repo,PUBLIC)
    # Validate stage's non-custody surface, not just its count.
    noncustody=lambda n:not n.startswith(("bsv/","data/transactions/"))
    req({p:v for p,v in staged.items() if noncustody(p)}=={p:v for p,v in pub.items() if noncustody(p)},
        "stage-noncustody-changed")
    step("verify-public-portal-rows")
    portal,targets=bsv_rows(a.repo)
    candidate=a.out/"chisel_2022";candidate.mkdir(mode=0o700)
    git(candidate,"init","-q","--template=")
    snapshot=a.out/"reviewed-core"
    step("build-pinned-public-vendor")
    meta=ac.snapshot(a.chisel,PIN,snapshot)
    req(meta["ref"]==PIN and meta["version"]==VERSION,"vendor-revision-drift")
    for p in EXTRAS:
        q=snapshot/p;q.parent.mkdir(exist_ok=True)
        with q.open("xb") as f:f.write(blob(a.chisel,PIN,p))
    meta["sha256"]=ac.inventory(snapshot)
    (snapshot/ac.MARKER).write_text(ac.dump(meta))
    ac.verify(snapshot,CORE)
    files={PORTAL:portal,"archive-layout.json":encode(LAYOUT),"archive.json":projected_manifest(a),
           "archive_core.py":blob(a.chisel,PIN,"tools/archive_core.py","ee263f0f135433f4771a25ec5cb4bc581e99b6ab")}
    for path in sorted(snapshot.rglob("*")):
        if path.is_file():files["core/"+path.relative_to(snapshot).as_posix()]=read(path,64*1024**2)
    req(not any(p.startswith("core/") for p in staged),"stage-vendor-already-exists")
    step("pin-public-workflow-helpers")
    for p,h in HELPERS.items():
        raw=read(a.templates/p,256<<10)
        req(sha(raw)==h,"public-helper-blob-drift")
        files[p]=raw
    step("pin-annual-workflow-templates")
    for p,(name,old,want) in WORKFLOW.items():
        blob(a.repo,PUBLIC,p,old)
        raw=read(a.templates/name,256<<10)
        req(sha(raw)==want,"workflow-pin-drift")
        files[p]=raw
    step("pin-original-legacy-builder")
    path="build_archive.py"
    old=blob(a.repo,PUBLIC,path,"11ff94ef552a9b67ef4591e181174365f0db54d2")
    anchor=b"ROOT = Path(__file__).resolve().parent\n"
    req(old.count(anchor)==1,"legacy-builder-drift")
    files[path]=old.replace(anchor,anchor+b'if (ROOT / "archive-layout.json").exists() or (ROOT / "archive-layout.json").is_symlink():\n    raise SystemExit("Use the vendored V2 renderer for a root-layout archive.")\n',1)
    require_path=lambda p:carry.path(p).as_posix()
    req(all(require_path(p)==p and not p.startswith(("bsv/","evm/")) for p in files),"overlay-scope")
    step("prepare-candidate-index")
    alternate=git(a.repo,"rev-parse","--path-format=absolute","--git-path","objects").decode().strip()
    req(Path(alternate).is_dir() and Path(alternate).resolve()==Path(alternate) and
        not any(x in alternate for x in ":\r\n"),"public-object-source")
    e={**ENV,"GIT_ALTERNATE_OBJECT_DIRECTORIES":alternate}
    # read-tree populates only fresh scratch .git/index and does not change refs.
    git(candidate,"read-tree",STAGE,env=e)
    batch=bytearray()
    replacements={}
    for p,body in sorted(files.items()):
        oid=git(candidate,"hash-object","-w","--stdin",env=e,data=body).decode().strip()
        req(oid==sha(body),"private-blob-write")
        batch.extend(f"100644 {oid}\t{p}\0".encode())
        replacements[p]=("100644","blob",oid)
    step("compare-exact-tree")
    git(candidate,"update-index","-z","--index-info",env=e,data=bytes(batch))
    tree_id=git(candidate,"write-tree",env=e).decode().strip()
    req(tree(candidate,tree_id,e)==dict(staged,**replacements),"exact-overlay-drift")
    step("pin-only-public-parent")
    commit=git(candidate,"commit-tree",tree_id,"-p",PUBLIC,env=e,data=b"Private 2022 public BSV-only rehearsal\n").decode().strip()
    req(git(candidate,"rev-list","--parents","-n","1",commit,env=e).decode().strip()==f"{commit} {PUBLIC}",
        "unexpected-publication-ancestry")
    # Make candidate fully independent. Pack only reachable objects, not the alternate dir.
    # No --thin: a full reachable pack must install without the alternate.
    step("pack-candidate-object-closure")
    pack=a.out/"candidate-reachable.pack"
    with pack.open("xb") as f:
        subprocess.run(["git","-C",str(candidate),"pack-objects","--stdout","--revs","--threads=1"],
            env=e,input=(commit+"\n").encode(),stdout=f,stderr=subprocess.DEVNULL,timeout=3600,check=True)
    step("import-standalone-closure")
    with pack.open("rb") as f:
        subprocess.run(["git","-C",str(candidate),"index-pack","--stdin"],env=ENV,stdin=f,
            stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=3600,check=True)
    pack.unlink()
    req(not (candidate/".git/objects/info/alternates").exists(),"private-alternate-configured")
    step("check-standalone-closure")
    git(candidate,"fsck","--connectivity-only","--no-reflogs",commit)
    req(tree(candidate,commit)==dict(staged,**replacements),"standalone-tree-drift")
    step("materialize-full-public-worktree")
    # read-tree above preloaded the disposable index without populating the worktree.
    # Replace only files in this new, private, no-remote clone, never an annual checkout.
    req(candidate.parent == a.out and candidate.name == "chisel_2022" and
        candidate.resolve(strict=True) == candidate and not git(candidate,"remote"),
        "not-disposable-checkout")
    req(not (candidate/".git/objects/info/alternates").exists()
        and {item.name for item in candidate.iterdir()}=={".git"}, "scratch-worktree-not-fresh")
    git(candidate,"checkout","--force","--detach",commit)
    req(git(candidate,"rev-parse","HEAD").decode().strip()==commit and not git(candidate,"status","--porcelain"),"scratch-checkout-drift")
    ac.verify(candidate/"core",CORE)
    env={**os.environ,**ENV,"PYTHONDONTWRITEBYTECODE":"1"}
    step("test-pinned-reader")
    subprocess.run([sys.executable,"-B","core/tools/test_archive_v2_pages.py","-v"],cwd=candidate,env=env,
        stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=240,check=True)
    body=("import sys; from pathlib import Path; sys.path.insert(0,str(Path('core/tools').resolve())); "
          "from archive_v2_pages import build; build(Path('.'),Path(sys.argv[1]),'johnrigler/chisel_2022',sys.argv[2])")
    step("render-public-bsv-reader")
    site=a.out/"site"
    subprocess.run([sys.executable,"-B","-I","-c",body,str(site),commit],cwd=candidate,env=env,
        stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=1200,check=True)
    networks=carry.jsonread(read(site/"data/index/archive-v2/networks.json"))
    req(set(networks)=={"bsv"} and not (site/"data/transactions").exists(),"pages-has-excluded-custody")
    for p in targets:
        q=Path(p)
        shard=(site/"data/index/archive-v2"/q.parent).with_suffix(".json")
        req(carry.jsonread(read(shard)).get(q.stem)==2,"curated-record-not-rendered")
    req(not git(candidate,"status","--porcelain") and not git(candidate,"remote"),"scratch-not-isolated")
    report={"status":"private-bsv-draft-verified","sourceRevision":PUBLIC,"stageTree":STAGE,
            "privateCommit":commit,"candidateTree":tree_id,"bsvCustody":243775,"polygonHeld":150,
            "portalRows":4,"offlinePagesVerified":True,"independentObjectClosure":True,
            "derivedWriterVerified":False,"published":False,"activationReady":False}
    with (a.out/"draft-identity.json").open("xb") as f:f.write(encode(report))
    return report

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for n in ("repo","chisel","templates","manifest","copies","evidence","out"):
        p.add_argument("--"+n,type=Path,required=True)
    a=p.parse_args();os.umask(0o077)
    try:
        result=scope(a)
        print(json.dumps({k:v for k,v in result.items() if k not in {"privateCommit","candidateTree"}},sort_keys=True))
    except (OSError,ValueError,TypeError,KeyError,AttributeError,subprocess.SubprocessError,RecursionError) as e:
        err={"status":"private-bsv-draft-blocked","errorClass":type(e).__name__,"phase":CURRENT,"published":False}
        if isinstance(e,subprocess.CalledProcessError):
            stderr=(e.stderr or b"").lower()
            tags=((b"disk quota","quota"),(b"no space left","capacity"),(b"not a git repository","repository"),
                  (b"not a valid object","object-unavailable"),(b"not a valid tree object","object-unavailable"),
                  (b"not a tree object","object-unavailable"),(b"bad object","object-unavailable"),
                  (b"exists on disk","path-unavailable"),(b"permission denied","permission"),
                  (b"could not read","input-read"),(b"invalid option","unsupported-runtime"),
                  (b"unknown option","unsupported-runtime"),(b"unknown switch","unsupported-runtime"))
            err["diagnosticCategory"]=next((tag for needle,tag in tags if needle in stderr),"unclassified-subprocess-failure")
            err["exitCode"]=e.returncode
        if type(e)is ValueError and re.fullmatch("[a-z-]{2,60}",str(e)):err["reason"]=str(e)
        print(json.dumps(err,sort_keys=True))
        raise SystemExit(2)
