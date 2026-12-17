"""Private 2022 custody union; exact stage + Polygon carry; no refs or network."""
import argparse, contextlib, datetime, hashlib, io, json, os, re, stat, subprocess, sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
import archive_v2_2022_polygon_private_carry as carry

WORKFLOWS={
 ".github/workflows/pages.yml":("archive_v2_2022_pages.yml","63b69c0481e47943f2e36b8d6de7db1fce4a1a78"),
 ".github/workflows/archive-indexes.yml":("archive_v2_2022_writer.yml","8d4149dfb9da7f3c3328c73e027b6f51494b4011"),
 ".github/workflows/weekly-catalog.yml":("archive_v2_bsv_legacy_weekly.yml","26afbc2d81ddef16dcebe21cff3ce26e968dde88")}
# Resolve legacy weekly workflow filename by reviewed old blob, not filename guess.
WEEKLY_OLD="6200904b9964c896926f7429e3e8ed1f02492dba"
OLD={".github/workflows/pages.yml":"0ff09c05372a61b75ce2a2cca49d8c018da7010f",
     ".github/workflows/archive-indexes.yml":"ff139385be726bf904d6be8d87e4a877f0b22a8f"}
NO_REF={"PATH":"/usr/bin:/bin","GIT_ALLOW_PROTOCOL":"","GIT_NO_LAZY_FETCH":"1",
        "GIT_TERMINAL_PROMPT":"0","GIT_OPTIONAL_LOCKS":"0","GIT_CONFIG_GLOBAL":"/dev/null",
        "GIT_CONFIG_NOSYSTEM":"1","GIT_AUTHOR_NAME":"Private archive rehearsal",
        "GIT_AUTHOR_EMAIL":"rehearsal@example.invalid","GIT_COMMITTER_NAME":"Private archive rehearsal",
        "GIT_COMMITTER_EMAIL":"rehearsal@example.invalid"}
PROJ={"coin","chainId","txid","blockHeight","archiveYear","archivePathBase","rawPath"}

def block_time(doc):
    # Chain fields only: no arbitrary metadata dates, ingestion timestamps or ms guesses.
    nodes=[doc]+[doc[k] for k in ("tx","summary") if isinstance(doc.get(k),dict)]
    values=[n[key] for n in nodes for key in ("blockTime","blockTimestamp") if key in n]
    if not values:return "missing",None
    stamps=set()
    for v in values:
        if type(v)is str and re.fullmatch(r"(?:0x[0-9a-fA-F]+|[0-9]+)",v):
            v=int(v,16 if v.startswith("0x") else 10)
        if type(v)is not int or not 1640995200 <= v < 1672531200:return "invalid",None
        stamps.add(v)
    if len(stamps)!=1:return "conflicting",None
    return "sealed-chain-timestamp",stamps.pop()

def git(repo,*args,env=NO_REF,data=None):
    return subprocess.check_output(["git","-C",str(repo),"-c","core.hooksPath=/dev/null",
        "-c","core.fsmonitor=false",*args],input=data,env=env,stderr=subprocess.DEVNULL,timeout=300)

def sha(b):return hashlib.sha1(f"blob {len(b)}\0".encode()+b).hexdigest()
def dump(d):return (json.dumps(d,sort_keys=True,separators=(",",":"),ensure_ascii=False)+"\n").encode()
def bound(p,limit):
    st=carry.state(p)
    carry.req(st[2]<=limit,"input-too-large")
    with carry.fdopen(p) as f:b=f.read(limit+1)
    carry.req(carry.state(p)==st,"input-changed")
    return b

def parsed_tree(repo,ref,env=NO_REF):
    d={}
    for line in git(repo,"ls-tree","-rz",ref,env=env).split(b"\0"):
        if line:
            meta,p=line.split(b"\t",1)
            d[carry.path(p.decode()).as_posix()]=meta.decode().split()
    return d

def validated_rows(copies,evidence):
    ev=carry.read_pinned(evidence,carry.EVIDENCE,64*1024**2)
    expected={v[0]:v for v in carry.approved(ev).values()}
    rows=carry.jsonread(bound(copies/"candidate-index-rows.json",1<<20))
    carry.req(isinstance(rows,list) and len(rows)==len(expected)==150,"carry-index-count")
    files={}
    dates={}
    for r in rows:
        carry.req(set(r)==PROJ and r["rawPath"] in expected,"carry-index-fields")
        rel,txid,h,oid,digest=expected.pop(r["rawPath"])
        exact=dict(coin="evm",chainId=137,txid=txid,blockHeight=h,
                   archiveYear=2022,archivePathBase="root",rawPath=rel)
        carry.req(r==exact and type(r["blockHeight"]) is int,"carry-index-drift")
        raw=bound(copies/"custody"/carry.path(rel),carry.MAX_RAW)
        carry.req(sha(raw)==oid and hashlib.sha256(raw).hexdigest()==digest,"carry-content-drift")
        carry.identity(raw,txid,h)
        category,stamp=block_time(carry.jsonread(raw))
        dates[category]=dates.get(category,0)+1
        if stamp is not None:r["blockTime"]=stamp
        files[rel]=raw
    carry.req(not expected,"carry-bijection")
    return rows,files,dates
def projection(repo,staged,rows,templates,private_manifest):
    import bsv_portal
    from archive_v2_pages import SCHEMA
    import yaml
    old=lambda p:git(repo,"show",f"{carry.PUBLIC}:{p}")
    new=lambda p:git(repo,"show",f"{carry.STAGE}:{p}")
    portal="data/index/portal.index.json"
    doc=carry.jsonread(old(portal))
    carry.req(isinstance(doc,dict) and len(doc["transactions"])==4,"curated-bsv-count")
    paths={}
    for r in doc["transactions"]:
        h=int(r["summary"]["blockHeight"])
        paths[r["rawPath"]]=f'bsv/{h//1000}/{h}/{r["txid"]}.json'
    index=bsv_portal.reconcile(doc,2022,paths,old,new,carry.jsonread)
    index["transactions"]+=rows
    index["records"]=len(index["transactions"])
    old_cfg=carry.jsonread(old("archive.json"))
    check=carry.jsonread(bound(private_manifest,1<<18))
    local=check.get("preview")
    carry.req(isinstance(local,dict) and check.get("unresolvedFieldPaths")==[],"private-manifest-unresolved")
    keycategories={"core","catalog","schema","scope","timeField","timezone","legacyBefore","unknownBlockTime"}
    carry.req(set(local)==set(old_cfg) and set(local)<=keycategories,"private-manifest-schema-drift")
    diffs=sorted(k for k in keycategories if local.get(k)!=old_cfg.get(k))
    # The frozen template is not proof an unexpected private field is appropriate for public.
    carry.req(set(diffs)<={"core","catalog"},"private-config-category-needs-review")
    carry.req(local["core"]=={"repository":"johnrigler/chisel","ref":"5892bc6b1af27d0f55695a7df645509e22dec000",
                "version":"2.10.50","mode":"vendored"} and
              dict(old_cfg["catalog"],transactions="./")==local["catalog"],"private-manifest-value-needs-review")
    overlays={portal:dump(index),"archive-layout.json":dump(SCHEMA),"archive.json":dump(local)}
    workflows=dict(WORKFLOWS)
    weekly_config=workflows.pop(".github/workflows/weekly-catalog.yml")
    match=[p for p,e in staged.items() if p.startswith(".github/workflows/") and e[2]==WEEKLY_OLD]
    carry.req(len(match)==1,"legacy-weekly-id-drift")
    workflows[match[0]]=weekly_config
    for p,(name,oid) in workflows.items():
        original=old(p)
        carry.req(sha(original)==OLD.get(p,WEEKLY_OLD),"old-workflow-drift")
        candidate=bound(templates/name,256<<10)
        carry.req(sha(candidate)==oid,"vetted-template-drift")
        before=yaml.load(original,Loader=yaml.BaseLoader); after=yaml.load(candidate,Loader=yaml.BaseLoader)
        carry.req(before["on"].get("schedule")==after["on"].get("schedule"),"workflow-cron-drift")
        for job in after["jobs"].values():
            for step in job["steps"]:
                if "run" in step:subprocess.run(["bash","-n"],input=step["run"],text=True,check=True,stderr=subprocess.DEVNULL)
        overlays[p]=candidate
    return overlays, {"changedCategories":diffs,"otherCategoriesHeldForReview":0}

def compose(a):
    from archive_v2_pages import build
    for p in (a.out,a.copies):
        st=p.lstat()
        carry.req(stat.S_ISDIR(st.st_mode) and st.st_uid==os.getuid() and not st.st_mode&0o077 and p.resolve()==p,"private-path")
    carry.req(not any(a.out.is_relative_to(p.resolve()) or p.resolve().is_relative_to(a.out)
                      for p in (a.repo,a.copies,a.evidence.parent,a.templates,a.manifest.parent)),"overlapping-paths")
    rows,polygon,dates=validated_rows(a.copies,a.evidence)
    carry.stage_check(a.repo,polygon)
    staged=parsed_tree(a.repo,carry.STAGE)
    overlays,config=projection(a.repo,staged,rows,a.templates,a.manifest)
    carry.req(not polygon.keys()&overlays.keys(),"overlay-collision")
    all_files={**polygon,**overlays}
    objects=a.out/"objects";objects.mkdir(mode=0o700)
    orig=git(a.repo,"rev-parse","--path-format=absolute","--git-path","objects").decode().strip()
    carry.req(Path(orig).is_dir() and not any(x in orig for x in ":\r\n"),"object-store")
    env={**NO_REF,"GIT_INDEX_FILE":str(a.out/"candidate.index"),"GIT_OBJECT_DIRECTORY":str(objects),
         "GIT_ALTERNATE_OBJECT_DIRECTORIES":orig}
    git(a.repo,"read-tree",carry.STAGE,env=env)
    batch=bytearray()
    for p,b in sorted(all_files.items()):
        oid=git(a.repo,"hash-object","-w","--stdin",env=env,data=b).decode().strip()
        carry.req(oid==sha(b),"private-object-mismatch")
        batch.extend(f"100644 {oid}\t{p}\0".encode())
    git(a.repo,"update-index","-z","--index-info",env=env,data=bytes(batch))
    tree=git(a.repo,"write-tree",env=env).decode().strip()
    actual=parsed_tree(a.repo,tree,env)
    expected=dict(staged,**{p:["100644","blob",sha(b)] for p,b in all_files.items()})
    carry.req(actual==expected,"private-custody-drift")
    commit=git(a.repo,"commit-tree",tree,"-p",carry.PUBLIC,env=env,data=b"Private 2022 combined rehearsal\n").decode().strip()
    live_env={k:os.environ.get(k) for k in env}
    try:
        os.environ.update(env)
        target=a.out/"site"
        with redirect_stdout(io.StringIO()):build(a.repo,target,"johnrigler/chisel_2022",commit)
        for p in polygon:
            file=Path(p); shard=(target/"data/index/archive-v2"/file.parent).with_suffix(".json")
            carry.req(carry.jsonread(bound(shard,8<<20)).get(file.stem)==2,"pages-polygon-missing")
        root=carry.jsonread(bound(target/"data/index/archive-v2/networks.json",16<<20))
        carry.req("bsv" in root and "evm/137" in root and not (target/"data/transactions").exists(),"pages-union-drift")
    finally:
        for k,val in live_env.items():
            if val is None:os.environ.pop(k,None)
            else:os.environ[k]=val
    return {"status":"private-union-rendered","candidateTree":tree,"privateCommit":commit,
            "bsvCustody":243775,"polygonCustody":150,"portalRows":154,"blockTimeCategories":dates,
            "privateConfigCategories":config,"weeklyReady":dates.get("sealed-chain-timestamp")==150,
            "derivedWriterVerified":False,"allLocalNoncustodyReplayed":False,"rawPublicationReviewed":False,
            "published":False}

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for arg in ("repo","copies","evidence","templates","manifest","out"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args();os.umask(0o077)
    try:
        for name in ("out","copies","templates"):
            item=getattr(a,name)
            check=item.lstat()
            carry.req(stat.S_ISDIR(check.st_mode) and check.st_uid==os.getuid() and not check.st_mode&0o077,"private-input-dir")
            setattr(a,name,item.resolve(strict=True))
        a.repo=a.repo.resolve(strict=True)
        carry.req(a.repo.name=="chisel_2022","archive-root")
        res=compose(a)
        with (a.out/"union-identity.json").open("xb") as target:target.write(dump(res))
        print(json.dumps({k:v for k,v in res.items() if k not in ("privateCommit","candidateTree")},sort_keys=True))
    except (OSError,ValueError,AttributeError,KeyError,TypeError,subprocess.SubprocessError,RecursionError) as e:
        err={"status":"private-union-blocked","errorClass":type(e).__name__,"published":False}
        if type(e) is ValueError and re.fullmatch(r"[a-z-]{2,55}",str(e)):err["reason"]=str(e)
        print(json.dumps(err,sort_keys=True))
        raise SystemExit(2)
