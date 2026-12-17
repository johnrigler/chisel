"""Finalize the exact offline rehearsal outputs in a private Git object directory; no refs."""
import argparse, datetime, hashlib,json,os,re,stat,subprocess
from pathlib import Path

BASE="d00425b476126ce019805686af84e76f81ab393d"
STAGE="35fc3d1061b56de8d55528094fcf6eac8d5bfb88"
STAGE_SHA="e2ea41733561d09a0b273b3fbd0707fc4c1f1e1702efaf764d5705f4187dc018"
WHEN="2026-12-17T08:08:50+00:00"
TX=re.compile(r"bsv/(0|[1-9][0-9]*)/(0|[1-9][0-9]*)/([0-9a-f]{64})\.json")
SHA=re.compile(r"[0-9a-f]{40}")
PORTAL="data/index/portal.index.json"
WEEK="data/weekly.manifest.json"
CUST="data/index/custody/"
PINS={".github/workflows/pages.yml":"e44ab216a9be5d4e41afa790fec43609d96e72a7",
      ".github/workflows/archive-indexes.yml":"f042743aaab89752fb21ad707bfd14aa986148a9",
      ".github/workflows/refresh-weekly.yml":"646c656caec5f2bb285f9e2c21fbd081db5b1df2"}
ENV={"PATH":"/usr/bin:/bin","GIT_ALLOW_PROTOCOL":"","GIT_NO_LAZY_FETCH":"1","GIT_NO_REPLACE_OBJECTS":"1",
     "GIT_CONFIG_NOSYSTEM":"1","GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_SYSTEM":"/dev/null",
     "GIT_OPTIONAL_LOCKS":"0","GIT_TERMINAL_PROMPT":"0",
     "GIT_AUTHOR_NAME":"Archive migration","GIT_COMMITTER_NAME":"Archive migration",
     "GIT_AUTHOR_EMAIL":"archive-migration@example.invalid","GIT_COMMITTER_EMAIL":"archive-migration@example.invalid",
     "GIT_AUTHOR_DATE":WHEN,"GIT_COMMITTER_DATE":WHEN}

def req(x,why):
    if not x:raise ValueError(why)
def inspect_file(p,limit):
    st=p.lstat()
    req(p==p.resolve(strict=True) and stat.S_ISREG(st.st_mode) and 0<=st.st_size<=limit,"unreviewed-file")
    fd=os.open(p,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
    with os.fdopen(fd,"rb") as f:
        actual=os.fstat(f.fileno())
        req((actual.st_dev,actual.st_ino)==(st.st_dev,st.st_ino),"file-race")
        b=f.read(limit+1)
    after=p.lstat()
    req(len(b)==st.st_size and (st.st_mtime_ns,st.st_ctime_ns)==(after.st_mtime_ns,after.st_ctime_ns),"file-drift")
    return b
def dec(b):
    def pairs(p):
        d=dict(p);req(len(p)==len(d),"duplicate-json");return d
    def reject(_):raise ValueError("constant-json")
    return json.loads(b.decode("utf-8"),object_pairs_hook=pairs,parse_constant=reject)
def enc(o):return (json.dumps(o,sort_keys=True,separators=(",",":"))+"\n").encode()
def git(root,*args,env=ENV,data=None):
    return subprocess.check_output(["git","-C",str(root),"-c","core.hooksPath=/dev/null","-c","core.fsmonitor=false",*args],
        input=data,env=env,timeout=300,stderr=subprocess.DEVNULL)
def tree(root,ref,env=ENV):
    d={}
    for item in git(root,"ls-tree","-rz",ref,env=env).split(b"\0"):
        if item:
            proof,p=item.split(b"\t",1);d[p.decode()]=tuple(proof.decode().split())
    return d
def blob_id(b):return hashlib.sha1(f"blob {len(b)}\0".encode()+b).hexdigest()
def h(b):return hashlib.sha256(b).hexdigest()
def status(root):return git(root,"status","--porcelain=v1","-z","--untracked-files=all","--ignored")

def expected_derived(root,bsv,portal,changes):
    data={}
    def take(name,limit=8<<20):
        b=inspect_file(root/name,limit);data[name]=b;return dec(b)
    count=len(bsv)
    req(take(CUST+"manifest.json")=={"schema":"chisel-custody-v1","year":2022,"pathBase":"root",
        "records":count,"files":count,"shardPattern":"{prefix}.json"},"custody-manifest")
    seen=set()
    for i in range(256):
        prefix=f"{i:02x}"
        d=take(CUST+prefix+".json")
        req(set(d)=={"schema","year","prefix","pathBase","records"} and
            (d["schema"],d["year"],d["prefix"],d["pathBase"])==("chisel-custody-shard-v1",2022,prefix,"root"),
            "custody-shard")
        for row in d["records"]:
            txid=row["txid"]
            req(txid[:2]==prefix and txid not in seen and txid in bsv and row==
                {"coin":"bsv","txid":txid,"paths":[bsv[txid]],"archivePathBase":"root"},"custody-row")
            seen.add(txid)
    req(seen==set(bsv),"custody-inventory")
    w=take(WEEK)
    req(set(w)=={"schema","year","source","sourceSha256","sourceBytes","records","defaultIndex","remoteBaseUrls","pages"}
        and (w["schema"],w["year"],w["source"],w["sourceSha256"],w["sourceBytes"],w["records"],w["remoteBaseUrls"])
        ==("chisel-weekly-index-v1",2022,"index/portal.index.json",h(portal),len(portal),4,[]),"weekly-source")
    rows=dec(portal)["transactions"]
    stamps={r["summary"]["blockTime"] for r in rows}
    req(len(rows)==4 and all(type(t)is int and 1640995200<=t<1672531200 for t in stamps),"curated-chronology")
    ids={r["txid"]:r for r in rows}
    req(len(ids)==4 and all(r["coin"]=="bsv" and r["rawPath"]==bsv.get(r["txid"]) for r in rows),"curated-rows")
    weeks={datetime.datetime.fromtimestamp(t,datetime.timezone.utc).isocalendar()[:2] for t in stamps}
    req(len(weeks)==1,"curated-week")
    yy,ww=weeks.pop();week=f"{yy}-W{ww:02d}"
    req(len(w["pages"])==2 and {p["coin"] for p in w["pages"]}=={"bsv","all"},"weekly-count")
    for p in w["pages"]:
        coin=p["coin"]; digest=p["sha256"]
        req(set(p)=={"week","coin","page","path","records","bytes","sha256"} and
            bool(re.fullmatch("[a-f0-9]{64}",digest)) and p["path"]==f"index/weekly/{week}/{coin}-0001-{digest[:16]}.json"
            and (p["week"],p["page"],p["records"])==(week,1,4),"weekly-path")
        path="data/"+p["path"];d=take(path)
        req(len(data[path])==p["bytes"] and h(data[path])==digest and
            set(d)=={"transactions"} and len(d["transactions"])==4 and
            {r["txid"]:r for r in d["transactions"]}==ids,"weekly-bytes")
        if coin=="all":req(w["defaultIndex"]==p["path"],"weekly-default")
    req(set(data)==changes and len(data)==260,"derived-path-delta")
    return data
def assemble(a):
    draft,wr=dec(inspect_file(a.draft_identity,65536)),dec(inspect_file(a.writer_identity,65536))
    rev=draft["privateCommit"];tid=draft["candidateTree"]
    req(SHA.fullmatch(rev) and SHA.fullmatch(tid) and draft["status"]=="private-bsv-draft-verified"
        and draft["sourceRevision"]==BASE and draft["stageTree"]==STAGE and draft["bsvCustody"]==243775
        and draft["portalRows"]==4 and draft["polygonHeld"]==150 and draft["published"] is False
        and draft["activationReady"] is False,"draft-identity")
    req(wr=={"phase":"offline-rehearsal-passed","revision":rev,"bsvFiles":243775,"curatedRows":4,"pagesSamples":4,
            "changedDerivedFiles":260,"writerIdempotent":True,"legacyGatePassed":True,"published":False},"writer-identity")
    for p in (a.root,a.out,a.stage_repo):
        req(p.is_dir() and p==p.resolve(strict=True),"canonical-directories")
        if p!=a.out:req(not a.out.is_relative_to(p) and not p.is_relative_to(a.out),"output-overlap")
    st=a.out.lstat()
    req(st.st_uid==os.getuid() and not st.st_mode&0o077 and not any(a.out.iterdir()),"private-empty-output")
    req(a.root.name=="chisel_2022" and (a.root/".git").is_dir() and not (a.root/".git").is_symlink()
        and not git(a.root,"remote").strip() and not git(a.root,"branch","--show-current").strip()
        and not (a.root/".git/objects/info/alternates").exists()
        and not (a.root/".git/objects/info/alternates").is_symlink(),"draft-not-standalone")
    req(git(a.root,"rev-parse","HEAD","HEAD^{tree}").decode().split()==[rev,tid] and
        git(a.root,"rev-list","--parents","-n1",rev).decode().split()==[rev,BASE] and
        not git(a.root,"diff","--cached","--name-only").strip(),"draft-head-drift")
    stage=tree(a.stage_repo,STAGE)
    raw=(f"{' '.join(val)}\t{key}\0".encode() for key,val in sorted(stage.items()))
    stamp=hashlib.sha256()
    for r in raw:stamp.update(r)
    req(stamp.hexdigest()==STAGE_SHA,"stage-map-drift")
    t=tree(a.root,rev)
    req({p:v for p,v in t.items() if p.startswith("bsv/")}==
        {p:v for p,v in stage.items() if p.startswith("bsv/")} and
        not any(p.startswith(("data/transactions/","evm/","xec/","ecash/")) for p in t),"custody-tree-drift")
    bsv={}
    for p in t:
        if not p.startswith("bsv/"):continue
        m=TX.fullmatch(p)
        req(bool(m) and int(m[1])==int(m[2])//1000 and m[3] not in bsv and t[p][0:2]==("100644","blob"),"bsv-coordinate")
        bsv[m[3]]=p
    req(len(bsv)==243775 and all(t[p]==("100644","blob",oid) for p,oid in PINS.items()),"bsv-inventory")
    before=status(a.root)
    changes=set()
    for item in before.split(b"\0"):
        if item:
            req(item[:3] in (b" M ",b"?? ") and item[3:].decode() not in changes,"unreviewed-status")
            changes.add(item[3:].decode())
    req(len(changes)==260 and all(p.startswith((CUST,"data/index/weekly/")) or p==WEEK for p in changes),
        "writer-status-scope")
    portal=git(a.root,"show",f"{rev}:{PORTAL}")
    req(inspect_file(a.root/PORTAL,4<<20)==portal,"curated-portal-drift")
    old={r["txid"]:r for r in dec(git(a.root,"show",f"{BASE}:{PORTAL}"))["transactions"]}
    for r in dec(portal)["transactions"]:
        own=dict(old[r["txid"]])
        own.update(archivePathBase="root",archiveYear=2022,rawPath=bsv[r["txid"]])
        req(r==own,"curated-source-drift")
    files=expected_derived(a.root,bsv,portal,changes)
    objects=a.out/"objects";objects.mkdir(mode=0o700)
    orig=Path(git(a.root,"rev-parse","--path-format=absolute","--git-path","objects").decode().strip())
    req(orig==orig.resolve(strict=True) and orig.is_dir() and ":" not in str(orig) and "\n" not in str(orig),"object-path")
    e={**ENV,"GIT_INDEX_FILE":str(a.out/"final.index"),"GIT_OBJECT_DIRECTORY":str(objects),
       "GIT_ALTERNATE_OBJECT_DIRECTORIES":str(orig)}
    git(a.root,"read-tree",rev,env=e)
    batch=bytearray();replace={}
    for p,b in sorted(files.items()):
        oid=git(a.root,"hash-object","-w","--stdin",env=e,data=b).decode().strip()
        req(oid==blob_id(b),"generated-blob-drift")
        batch.extend(f"100644 {oid}\t{p}\0".encode())
        replace[p]=("100644","blob",oid)
    git(a.root,"update-index","-z","--index-info",env=e,data=bytes(batch))
    tid2=git(a.root,"write-tree",env=e).decode().strip()
    req(tree(a.root,tid2,env=e)==dict(t,**replace),"final-tree-delta")
    c=git(a.root,"commit-tree",tid2,"-p",BASE,env=e,data=b"Publish reviewed 2022 BSV archive layout v2\n").decode().strip()
    req(git(a.root,"rev-list","--parents","-n","1",c,env=e).decode().split()==[c,BASE],"final-parent")
    req(before==status(a.root) and all(inspect_file(a.root/p,8<<20)==b for p,b in files.items()),"scratch-changed")
    return {"status":"private-final-candidate-verified","privateDraftCommit":rev,"finalCommit":c,"finalTree":tid2,
            "parent":BASE,"bsvCustody":243775,"curatedRows":4,"weeklyPages":2,"custodyShards":256,
            "addedDerivedFiles":260,"derivedDigest":h(enc({p:h(b) for p,b in sorted(files.items())})),
            "polygonRecordsInFinal":0,"polygonRecordsHeldPrivately":150,"published":False,"activationReady":False}

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for n in ("root","stage-repo","draft-identity","writer-identity","out"):
        p.add_argument("--"+n,type=Path,required=True)
    a=p.parse_args();os.umask(0o077)
    try:
        proof=assemble(a)
        with (a.out/"final-identity.json").open("xb") as f:f.write(enc(proof))
        print(json.dumps(proof,sort_keys=True))
    except (OSError,ValueError,TypeError,KeyError,AttributeError,RecursionError,subprocess.SubprocessError) as e:
        allowed={"draft-identity","writer-identity","draft-not-standalone","writer-status-scope",
                 "curated-source-drift","final-tree-delta","scratch-changed","stage-map-drift",
                 "custody-inventory","derived-path-delta","weekly-bytes","weekly-source"}
        print(json.dumps({"status":"private-final-candidate-blocked",
              "category":str(e) if type(e)is ValueError and str(e) in allowed else type(e).__name__,"published":False}))
        raise SystemExit(2)
