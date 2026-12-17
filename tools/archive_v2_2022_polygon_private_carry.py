"""Extract precisely reviewed 2022 Polygon bytes from a sealed tar, privately; no publication."""
import argparse, hashlib, io, json, os, re, stat, subprocess, tarfile
from pathlib import Path, PurePosixPath

PUBLIC="d00425b476126ce019805686af84e76f81ab393d"
STAGE="35fc3d1061b56de8d55528094fcf6eac8d5bfb88"
STAGE_SHA="e2ea41733561d09a0b273b3fbd0707fc4c1f1e1702efaf764d5705f4187dc018"
SEALED="e748df383ec839364531e4a264cf12b548a57f584402bd55167b3cd90369b71c"
EVIDENCE="1cb9f4e77fc6b8070c8448d9a7dd43006b0bd7f2cd8772e7aa0700337b09fed9"
LOCAL="13417891e41ff69229b16e57c9b0b8a6cc809228"
TXID=re.compile("[a-f0-9]{64}")
HEX=re.compile("[a-f0-9]{40}")
ARTIFACTS="index-entries.z staged.patch unstaged.patch untracked.tar local-only.bundle".split()
MAX_RAW=16*1024**2
TOTAL=150

def req(value,msg):
    if not value:raise ValueError(msg)

def path(raw):
    p=PurePosixPath(raw)
    req(p.parts and not p.is_absolute() and p.as_posix()==raw and
        all(x not in (".","..",".git") for x in p.parts) and not any(ord(c)<32 for c in raw),"path")
    return p

def jsonread(raw):
    def pairs(rows):
        d={}
        for k,v in rows:
            req(k not in d,"duplicate-json")
            d[k]=v
        return d
    def bad(_):raise ValueError("invalid-json-number")
    return json.loads(raw.decode("utf-8"),object_pairs_hook=pairs,parse_constant=bad)

def identity(raw,txid,height):
    v=jsonread(raw)
    req(isinstance(v,dict),"raw-envelope")
    nodes=[v]+[v[k] for k in ("tx","summary") if isinstance(v.get(k),dict)]
    def num(x):
        if type(x)is int:return x
        if type(x)is str and re.fullmatch("(?:0x[0-9a-fA-F]+|[0-9]+)",x):
            return int(x,16 if x.startswith("0x") else 10)
        return None
    req({str(n[k]).lower().removeprefix("0x") for n in nodes for k in ("txid","hash") if k in n}=={txid}
        and {num(n["chainId"]) for n in nodes if "chainId" in n}=={137}
        and {num(n[k]) for n in nodes for k in ("blockHeight","blockNumber","blockheight") if k in n}=={height},
        "raw-identity")

def state(p):
    s=p.lstat()
    req(stat.S_ISREG(s.st_mode),"input-not-regular")
    return (s.st_dev,s.st_ino,s.st_size,s.st_mtime_ns,s.st_ctime_ns)

def fdopen(p):
    fd=os.open(p,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
    f=os.fdopen(fd,"rb")
    if not stat.S_ISREG(os.fstat(fd).st_mode):
        f.close()
        raise ValueError("input-not-regular")
    return f

def hash_input(p):
    a=state(p)
    with fdopen(p) as f:
        h=hashlib.file_digest(f,"sha256").hexdigest()
    req(a==state(p),"input-changed")
    return h

def read_pinned(p,digest,max_size):
    a=state(p)
    req(a[2]<=max_size,"input-too-large")
    with fdopen(p) as f:b=f.read(max_size+1)
    req(a==state(p) and hashlib.sha256(b).hexdigest()==digest,"pinned-input-mismatch")
    return jsonread(b)

def approved(doc):
    req(doc["source"]==PUBLIC and doc["stage"]==STAGE and doc["local"]==LOCAL
        and doc["sealedDigest"]==SEALED and doc["localAheadCommits"]==2
        and doc["polygonCopyOnly"]==[] and len(doc["polygon"])==TOTAL,"evidence-identity")
    items=[x for x in doc["preservation"] if x["layer"]=="untracked"
           and x["result"]=="unique-or-divergent-custody"]
    req(len(items)==TOTAL and len({x["path"] for x in items})==TOTAL,"evidence-count")
    by={x["path"]:x for x in items}
    seen=set(); result={}
    for row in doc["polygon"]:
        txid,h=row["txid"],row["height"]
        req(TXID.fullmatch(txid) and txid not in seen and type(h)is int and 0<h<2**53
            and row["result"]=="sealed-bytes-verified" and row["invalidObjects"]==[],"evidence-row")
        seen.add(txid)
        choices=[(p,oid) for layer,p,oid in row["byteObjects"] if layer=="sealed-untracked"]
        req(len(choices)==1 and bool(choices[0][0] in by),"untracked-origin")
        name,oid=choices[0]
        rel=path(name)
        parts=rel.parts[2:] if rel.parts[:2]==("data","transactions") else rel.parts
        req(len(parts)>=3 and parts[:2]==("evm","137") and parts[-1] in (txid+".json","0x"+txid+".json")
            and HEX.fullmatch(oid),"polygon-source-path")
        e=by.pop(name)
        req(e["sealed"]==["100644","blob",oid] and e["before"] is None and TXID.fullmatch(e["sha256"])
            and {v[2] for v in row["byteObjects"]}=={oid},"polygon-source-proof")
        rel=f"evm/137/{h//1000}/{h}/{txid}.json"
        result[name]=(rel,txid,h,oid,e["sha256"])
    req(len(result)==TOTAL and not by,"evidence-bijection")
    return result

def stage_check(repo, destinations):
    cmd=["git","-C",str(repo),"-c","core.hooksPath=/dev/null","-c","core.fsmonitor=false"]
    env={"PATH":"/usr/bin:/bin","GIT_ALLOW_PROTOCOL":"","GIT_NO_LAZY_FETCH":"1","GIT_OPTIONAL_LOCKS":"0",
         "GIT_TERMINAL_PROMPT":"0","GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_NOSYSTEM":"1"}
    raw=subprocess.check_output([*cmd,"ls-tree","-rz",STAGE],env=env,timeout=300,stderr=subprocess.DEVNULL)
    h=hashlib.sha256();count=0
    wanted={d.casefold() for d in destinations}
    for row in raw.split(b"\0"):
        if not row:continue
        fields,name=row.split(b"\t",1)
        mode,kind,oid=fields.decode().split()
        name=path(name.decode()).as_posix()
        req(name.casefold() not in wanted,"canonical-target-collision")
        count+=name.startswith("bsv/") and name.endswith(".json") and mode=="100644" and kind=="blob"
        h.update(f"{mode} {kind} {oid}\t{name}\0".encode())
    # Git traversal can differ from whole-path lexicographic order at file/directory boundaries.
    rows=sorted((r for r in raw.split(b"\0") if r),key=lambda r:r.split(b"\t",1)[1])
    if h.hexdigest()!=STAGE_SHA:
        h=hashlib.sha256()
        for r in rows:h.update(r+b"\0")
    req(count==243775 and h.hexdigest()==STAGE_SHA,"stage-drift")

def extraction(repo,sealed,evidence,out):
    print(json.dumps({"phase":"verify-private-paths"}),flush=True)
    for d in (sealed,out):
        info=d.lstat()
        canonical=d.resolve(strict=True)
        req(not d.is_symlink() and d.samefile(canonical) and stat.S_ISDIR(info.st_mode) and info.st_uid==os.getuid()
            and not info.st_mode&0o077,"not-private")
    sealed=sealed.resolve(strict=True)
    out=out.resolve(strict=True)
    repo=repo.resolve(strict=True)
    req(not evidence.is_symlink(),"evidence-link")
    evidence=evidence.resolve(strict=True)
    req(not any(out.is_relative_to(x.resolve(strict=True)) or x.resolve(strict=True).is_relative_to(out)
                for x in (repo,sealed,evidence.parent)),"overlapping-input")
    print(json.dumps({"phase":"verify-sealed-inputs"}),flush=True)
    m=read_pinned(sealed/"manifest.json",SEALED,1<<20)
    req(m["archive"]=="chisel_2022" and m["base"]==PUBLIC and m["localRevision"]==LOCAL and
        m["fileCount"]==265 and set(m["artifactDigests"])==set(ARTIFACTS),"seal-identity")
    for n,d in m["artifactDigests"].items():req(hash_input(sealed/n)==d,"sealed-artifact-drift")
    ev=read_pinned(evidence,EVIDENCE,64*1024**2)
    print(json.dumps({"phase":"verify-exact-evidence-map"}),flush=True)
    approved_rows=approved(ev)
    print(json.dumps({"phase":"verify-pinned-bsv-stage"}),flush=True)
    stage_check(repo,[x[0] for x in approved_rows.values()])
    print(json.dumps({"phase":"verify-and-copy-record-bytes"}),flush=True)
    candidate=out/"polygon-carry"
    candidate.mkdir(mode=0o700)  # isolated fallback, never annual or sealed tree
    raw_root=candidate/"custody"
    seen=set(); summary=[]
    archive_path=sealed/"untracked.tar"
    tstate=state(archive_path)
    with fdopen(archive_path) as tf, tarfile.open(fileobj=tf,mode="r:") as tar:
        names=set()
        for member in tar:
            name=path(member.name).as_posix()
            req(name not in names,"duplicate-tar-path")
            names.add(name)
            if name not in approved_rows:continue  # noncustody stays sealed; never extractall
            rel,txid,h,oid,sha=approved_rows[name]
            req(member.isfile() and member.type in (tarfile.REGTYPE,tarfile.AREGTYPE) and
                not member.sparse and not member.mode&0o111 and 0<member.size<=MAX_RAW,"record-not-regular")
            with tar.extractfile(member) as f:body=f.read(MAX_RAW+1)
            req(len(body)==member.size and hashlib.sha256(body).hexdigest()==sha and
                hashlib.sha1(f"blob {len(body)}\0".encode()+body).hexdigest()==oid,"sealed-byte-drift")
            identity(body,txid,h)
            p=raw_root/path(rel)
            p.parent.mkdir(mode=0o700,parents=True,exist_ok=True)
            with os.fdopen(os.open(p,os.O_WRONLY|os.O_CREAT|os.O_EXCL|os.O_NOFOLLOW,0o600),"wb") as f:
                f.write(body)
            seen.add(name)
            # No raw text, addresses, calldata, URLs, provider fields or source paths.
            # Null timestamps are not added; weekly builder must obtain verified chronology.
            summary.append(dict(coin="evm",chainId=137,txid=txid,blockHeight=h,
                                archiveYear=2022,archivePathBase="root",rawPath=rel))
        req(len(names)==m["fileCount"] and seen==set(approved_rows),"tar-set-drift")
    req(tstate==state(archive_path) and hash_input(archive_path)==m["artifactDigests"]["untracked.tar"],
        "sealed-tar-changed")
    req(hash_input(evidence)==EVIDENCE and hash_input(sealed/"manifest.json")==SEALED,"source-changed")
    private_rows=json.dumps(sorted(summary,key=lambda x:x["txid"]),sort_keys=True,separators=(",",":"))
    with (candidate/"candidate-index-rows.json").open("x") as f:f.write(private_rows+"\n")
    # Only consumed after successful return and present receipt. Never publish this scratch.
    report={"status":"private-carry-verified","count":len(summary),"nativeBytesIdentical":True,
            "stageBsvCount":243775,"derivedRowsProjected":True,"chronologyVerified":False,
            "rawPublicationReviewed":False,"published":False}
    with (candidate/"verified.json").open("x") as f:json.dump(report,f,sort_keys=True)
    return report

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for name in ("repo","sealed","evidence","out"):p.add_argument("--"+name,type=Path,required=True)
    a=p.parse_args()
    os.umask(0o077)
    try:print(json.dumps(extraction(a.repo,a.sealed,a.evidence,a.out),sort_keys=True))
    except (OSError,TypeError,ValueError,KeyError,AttributeError,subprocess.SubprocessError,RecursionError,tarfile.TarError) as e:
        approved_reasons=set(["path","duplicate-json","raw-envelope","raw-identity","input-not-regular","input-changed","input-too-large","pinned-input-mismatch","evidence-identity","evidence-count","evidence-row","untracked-origin","polygon-source-path","polygon-source-proof","evidence-bijection","canonical-target-collision","stage-drift","not-private","evidence-link","overlapping-input","seal-identity","sealed-artifact-drift","duplicate-tar-path","record-not-regular","sealed-byte-drift","tar-set-drift","sealed-tar-changed","source-changed"])
        reason=str(e) if type(e) is ValueError and str(e) in approved_reasons else type(e).__name__
        print(json.dumps({"status":"private-carry-blocked","errorClass":type(e).__name__,"reason":reason,"published":False}))
        raise SystemExit(2)
