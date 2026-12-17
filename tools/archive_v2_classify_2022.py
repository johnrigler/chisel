#!/usr/bin/env python3
"""Host-only evidence classification. Never change source, sealed files, or SQLite."""
import argparse
from collections import Counter, defaultdict
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import re
import sqlite3
import stat
import subprocess
import tarfile
import tempfile

PUBLIC = "d00425b476126ce019805686af84e76f81ab393d"
STAGE = "35fc3d1061b56de8d55528094fcf6eac8d5bfb88"
STAGE_SHA = "e2ea41733561d09a0b273b3fbd0707fc4c1f1e1702efaf764d5705f4187dc018"
SEALED = "e748df383ec839364531e4a264cf12b548a57f584402bd55167b3cd90369b71c"
LOCAL = "13417891e41ff69229b16e57c9b0b8a6cc809228"
HEX = re.compile(r"[0-9a-f]{40}")
TXID = re.compile(r"[0-9a-f]{64}")
COINS = frozenset("bsv bitcoin mvc litecoin digibyte dogecoin ravencoin xec ecash evm litecoinTestnet bsvTestnet".split())
RECORD = re.compile(r"(?:0x)?([0-9a-f]{64})(\.meta\.json|\.json|\.tx|\.hex)")

def require(ok, code):
    if not ok:
        raise ValueError(code)

def pathcheck(s):
    p = PurePosixPath(s)
    require(p.parts and not p.is_absolute() and p.as_posix() == s and
            all(x not in ("..",".git") for x in p.parts) and "\x00" not in s, "bad-path")
    return s

def private(p):
    st = p.lstat()
    require(stat.S_ISDIR(st.st_mode) and st.st_uid == os.getuid() and
            not st.st_mode & 0o077, "private-directory")

def file_state(p):
    st = p.lstat()
    require(stat.S_ISREG(st.st_mode), "nonregular-input")
    return st.st_dev, st.st_ino, st.st_size, st.st_mtime_ns, st.st_ctime_ns

def digest(p):
    before = file_state(p)
    with p.open("rb") as fh:
        obj = hashlib.sha256()
        for b in iter(lambda:fh.read(1<<20),b""):obj.update(b)
        h = obj.hexdigest()
    require(file_state(p) == before, "input-changed")
    return h

def git(repo, *a, data=None):
    env = {"PATH":"/usr/bin:/bin", "LANG":"C.UTF-8", "GIT_ALLOW_PROTOCOL":"",
           "GIT_NO_LAZY_FETCH":"1", "GIT_OPTIONAL_LOCKS":"0", "GIT_TERMINAL_PROMPT":"0",
           "GIT_CONFIG_GLOBAL":"/dev/null", "GIT_CONFIG_NOSYSTEM":"1", "GIT_CONFIG_SYSTEM":"/dev/null"}
    return subprocess.check_output(["git","-C",str(repo),"-c","core.hooksPath=/dev/null",
                                    "-c","core.fsmonitor=false",*a], input=data, env=env,
                                   stderr=subprocess.DEVNULL, timeout=300)

def tree(repo, ref):
    output = {}
    for line in git(repo,"ls-tree","-rz",ref).split(b"\0"):
        if not line:
            continue
        info, raw = line.split(b"\t",1)
        mode,kind,oid = info.decode().split()
        p=pathcheck(raw.decode())
        require(p not in output and HEX.fullmatch(oid), "bad-tree")
        output[p]=(mode,kind,oid)
    return output

def tree_digest(entries):
    h=hashlib.sha256()
    for p, v in sorted(entries.items()):
        h.update(f"{' '.join(v)}\t{p}\0".encode())
    return h.hexdigest()

def tar_inventory(path):
    result={}
    for_stage={}
    with tarfile.open(path,"r:") as archive:
        for info in archive:
            name=pathcheck(info.name)
            require(name not in result and (info.isfile() or info.issym()),"bad-tar")
            if info.issym():
                b=info.linkname.encode()
                oid=hashlib.sha1(f"blob {len(b)}\0".encode()+b).hexdigest()
                result[name]=("120000","blob",oid,hashlib.sha256(b).hexdigest())
                continue
            require(0 <= info.size <= 16*1024**3,"tar-size")
            mode="100755" if info.mode & 0o111 else "100644"
            h=hashlib.sha1(f"blob {info.size}\0".encode()); s=hashlib.sha256()
            stream=archive.extractfile(info)
            small = bytearray() if info.size <= 16*1024**2 and position(name) and position(name)[0]=="evm" else None
            with stream:
                for b in iter(lambda:stream.read(1<<20),b""):
                    h.update(b);s.update(b)
                    if small is not None:small.extend(b)
            result[name]=(mode,"blob",h.hexdigest(),s.hexdigest())
            if small is not None:for_stage[name]=bytes(small)
    return result,for_stage

def position(p):
    t=p.split("/")
    if t[:2]==["data","transactions"]:t=t[2:]
    if len(t)<2 or t[0] not in COINS|{"bsv.old"}:return None
    fmt=RECORD.fullmatch(t[-1])
    if not fmt:return None
    coin=t[0]
    if coin=="bsv.old":coin="bsv"
    if coin=="ecash":coin="xec"
    if coin=="evm" and (len(t)<3 or not re.fullmatch(r"[1-9][0-9]*",t[1])):return None
    return (coin,int(t[1]) if coin=="evm" else 0,*fmt.groups())

def custody_scope(p):
    return p.startswith(("data/transactions/","data/coverage/","data/index/selected/")) or p.split("/",1)[0] in COINS

def canonical(p):
    ident=position(p)
    if not ident:return None
    coin, chain, _, _=ident
    t=p.split("/")
    if p.startswith("data/") or len(t)!=(5 if chain else 4):return None
    a,b=t[-3:-1]
    if not re.fullmatch(r"0|[1-9][0-9]*",a) or not re.fullmatch(r"0|[1-9][0-9]*",b):return None
    return int(b) if int(a)==int(b)//1000 else None

def source_path(p):
    pathcheck(p)
    return "data/"+p if p.startswith("transactions/") else p

def raw_evm(raw, txid, height):
    def pairs(seq):
        d=dict(seq)
        if len(d)!=len(seq):raise ValueError()
        return d
    def number(v):
        if type(v) is int:return v
        if type(v) is str and re.fullmatch(r"0x[0-9a-fA-F]+|[0-9]+",v):
            return int(v,16 if v.startswith("0x") else 10)
        return None
    if not raw:return False
    try:
        d=json.loads(raw,object_pairs_hook=pairs)
        nodes=[n for n in (d,d.get("tx"),d.get("summary")) if isinstance(n,dict)]
        ids={str(n[k]).lower().removeprefix("0x") for n in nodes for k in ("txid","hash") if k in n}
        chains={number(n["chainId"]) for n in nodes if "chainId" in n}
        heights={number(n[k]) for n in nodes for k in ("blockHeight","blockNumber","blockheight") if k in n}
        return ids=={txid} and chains=={137} and heights=={height}
    except (ValueError,AttributeError,UnicodeError,TypeError):
        return False

def review(repo, sealed, database, out, *, public=PUBLIC, stage=STAGE, stage_sha=STAGE_SHA,
           sealed_sha=SEALED, expected_local=LOCAL, expected_count=265):
    private(sealed);private(out)
    repo=repo.resolve(strict=True);sealed=sealed.resolve(strict=True);out=out.resolve(strict=True)
    require(not out.is_relative_to(repo) and not out.is_relative_to(sealed),"private-output-location")
    require(Path(git(repo,"rev-parse","--show-toplevel").decode().strip())==repo,"archive-not-independent")
    url=git(repo,"remote","get-url","origin").decode().strip()
    allowed={base+ext for base in ("https://github.com/johnrigler/chisel_2022",
                                  "git@github.com:johnrigler/chisel_2022",
                                  "ssh://git@github.com/johnrigler/chisel_2022") for ext in ("",".git")}
    require(url in allowed,"archive-origin")
    file_state(database);database=database.resolve(strict=True)
    m=sealed/"manifest.json"
    require(digest(m)==sealed_sha,"seal-digest")
    doc=json.loads(m.read_bytes())
    names={"index-entries.z","staged.patch","unstaged.patch","untracked.tar","local-only.bundle"}
    require(doc["archive"]==repo.name=="chisel_2022" and doc["base"]==public and
            doc["localRevision"]==expected_local and set(doc["artifactDigests"])==names and
            doc["fileCount"]==expected_count,"seal-identity")
    for n,check in doc["artifactDigests"].items():
        require(digest(sealed/n)==check,"seal-artifacts")
    object_store=Path(git(repo,"rev-parse","--path-format=absolute","--git-path","objects").decode().strip())
    require(object_store.is_dir() and object_store.resolve()==object_store and "\n" not in str(object_store),"objects")
    with tempfile.TemporaryDirectory(dir=out,prefix="object-review-") as td:
        t=Path(td)
        git(t,"init","-q","--template=")
        (t/".git/objects/info/alternates").parent.mkdir(exist_ok=True)
        (t/".git/objects/info/alternates").write_text(str(object_store)+"\n")
        bundle=sealed/"local-only.bundle"
        heads=git(t,"bundle","list-heads",str(bundle)).decode().splitlines()
        require(heads==[expected_local+" HEAD"],"bundle-head")
        git(t,"bundle","verify",str(bundle))
        git(t,"bundle","unbundle",str(bundle))
        pub=tree(t,public); staged=tree(t,stage)
        require(tree_digest(staged)==stage_sha,"stage-digest")
        base=git(t,"merge-base",public,expected_local).decode().strip()
        require(HEX.fullmatch(base),"merge-base")
        count=int(git(t,"rev-list","--count",public+".."+expected_local))
        src_base=tree(t,base)
        local=tree(t,expected_local)
        git(t,"read-tree",expected_local)
        snapshots=[("local-commits",src_base,local)]
        prev=local
        for n in ("staged","unstaged"):
            patch=sealed/(n+".patch")
            if patch.stat().st_size:
                git(t,"apply","--cached","--binary","--whitespace=nowarn",str(patch))
            if n=="staged":
                require(git(t,"ls-files","-s","-z")== (sealed/"index-entries.z").read_bytes(),"sealed-index")
            nxt=tree(t,git(t,"write-tree").decode().strip())
            snapshots.append((n,prev,nxt));prev=nxt
        tar,tar_bytes=tar_inventory(sealed/"untracked.tar")
        require(len(tar)==expected_count,"tar-count")
        stage_names=defaultdict(list)
        for path,ent in staged.items():
            if canonical(path) is not None:
                stage_names[position(path)].append((path,ent))
        def classify(path, ent):
            if ent is None:return "deleted-tracked-review",None
            if pub.get(path)==ent and staged.get(path)==ent:return "identical-unchanged",path
            if custody_scope(path):
                matches=[p for p,e in stage_names.get(position(path),[]) if e==ent]
                if len(matches)==1:return "identical-rerouted",matches[0]
                return ("unresolved-custody" if len(matches)>1 or position(path) is None
                        or ent[0] not in ("100644","100755") else "unique-or-divergent-custody"),None
            return "noncustody-review",None
        evidence=[]; totals=Counter()
        for src,a,b in snapshots+[("untracked",{}, {p:v[:3] for p,v in tar.items()})]:
            for p in sorted(a.keys()|b.keys()):
                if a.get(p)==b.get(p):continue
                result,target=classify(p,b.get(p))
                totals[(src,result)]+=1
                evidence.append({"layer":src,"path":p,"result":result,"destination":target,
                                 "before":a.get(p),"sealed":b.get(p),
                                 **({"sha256":tar[p][3]} if src=="untracked" else {})})
        db_state=file_state(database)
        def inactive_wal():
            for suffix in ("-wal","-journal"):
                f=database.with_name(database.name+suffix)
                if f.exists() or f.is_symlink():
                    require(file_state(f)[2]==0,"active-sqlite-sidecar")
        inactive_wal()
        with sqlite3.connect(database.as_uri()+"?mode=ro&immutable=1",uri=True) as db:
            db.execute("PRAGMA query_only=ON")
            rows=db.execute("SELECT lower(hex(txid)),block_height FROM transactions WHERE lower(currency)='evm' AND chain_id=137 ORDER BY 1").fetchall()
            copies=db.execute("SELECT lower(hex(txid)),raw_path,block_height FROM copies WHERE lower(currency)='evm' AND chain_id=137 ORDER BY 1,2").fetchall()
        inactive_wal()
        require(file_state(database)==db_state,"sqlite-changed")
        by=defaultdict(list)
        for txid,path,h in copies:by[txid].append((path,h))
        # Include sealed names beyond SQLite's references, but only exact network/txid names.
        sealed_by=defaultdict(list)
        historical=defaultdict(set)
        for layer,a,b in snapshots:
            for p,e in b.items():
                if a.get(p)!=e and (i:=position(p)) and i[:2]==("evm",137):
                    historical[p].add(e)
        for p in prev.keys()|tar.keys()|pub.keys()|historical.keys():
            ident=position(p)
            if ident and ident[:2]==("evm",137):sealed_by[ident[2]].append(p)
        seen=set(); rows_out=[]; sums=Counter()
        def blob(e):
            if not e or e[0] not in ("100644","100755") or e[1]!="blob":return None
            size=int(git(t,"cat-file","-s",e[2]))
            if size>16*1024**2:return None
            return git(t,"cat-file","blob",e[2])
        for txid,h in rows:
            require(TXID.fullmatch(txid) and txid not in seen,"sqlite-identity")
            seen.add(txid)
            refs=by[txid]; candidates={p for p in sealed_by[txid]}; contradictions=False
            for raw,h2 in refs:
                try:
                    p=source_path(raw);ident=position(p)
                    if not ident or ident[:3]!=("evm",137,txid) or h2!=h:
                        contradictions=True;continue
                    candidates.add(p)
                except (ValueError,TypeError,AttributeError):
                    contradictions=True
            matches=defaultdict(set); invalid=[]; present=[]
            for p in sorted(candidates):
                versions=[("public",pub.get(p)),("sealed-tracked",prev.get(p)),("sealed-untracked",tar.get(p))]
                versions.extend(("sealed-earlier-layer",e) for e in sorted(historical.get(p,set())) if prev.get(p)!=e)
                for src,e in versions:
                    if not e:continue
                    present.append((src,p,e[2]))
                    b=tar_bytes.get(p) if src=="sealed-untracked" else blob(e)
                    if not raw_evm(b,txid,h):invalid.append((src,p,e[2]))
                    else:matches[src].add(e[2])
            all_oids=set().union(*matches.values())
            if type(h) is not int or h<1 or contradictions or invalid or len(all_oids)>1:
                result="unresolved"
            elif "public" in matches:
                result="public-verified"
            elif matches:
                result="sealed-bytes-verified"
            else:
                result="index-only"
            sums[result]+=1
            rows_out.append({"txid":txid,"height":h,"result":result,"sqliteCopies":refs,
                             "byteObjects":present,"invalidObjects":invalid})
        require(all(digest(sealed/n)==check for n,check in doc["artifactDigests"].items()) and
                digest(m)==sealed_sha,"seal-changed")
        payload={"source":public,"stage":stage,"local":expected_local,"mergeBase":base,"sealedDigest":sealed_sha,
                 "localAheadCommits":count,"preservation":evidence,"polygon":rows_out,
                 "polygonCopyOnly":sorted(set(by)-seen)}
        p=out/"2022-classification.json"
        fd=os.open(p,os.O_WRONLY|os.O_CREAT|os.O_EXCL|os.O_NOFOLLOW,0o600)
        with os.fdopen(fd,"w") as stream:json.dump(payload,stream,sort_keys=True,ensure_ascii=True)
        return {"year":2022,"status":"classified-private-only","localAheadCommits":count,
                "preservationCounts":{"|".join(k):n for k,n in sorted(totals.items())},
                "polygonRows":len(rows),"historicalPolygonCountMatches":len(rows)==150,
                "polygonCopyOnly":len(set(by)-seen),"polygonCounts":dict(sums),
                "privateEvidenceSha256":digest(p),"published":False}

def main():
    ap=argparse.ArgumentParser()
    for x in ("archive","sealed","sqlite","out"):ap.add_argument("--"+x,type=Path,required=True)
    a=ap.parse_args()
    try:
        result=review(a.archive,a.sealed,a.sqlite,a.out)
    except Exception as e:
        result={"year":2022,"status":"blocked-no-publication","reasonClass":type(e).__name__}
        allowed={"seal-digest","seal-identity","seal-artifacts","stage-digest","bundle-head","sqlite-identity",
                 "active-sqlite-sidecar","sealed-index","sqlite-changed","private-directory","seal-changed"}
        if type(e) is ValueError and str(e) in allowed:result["reason"]=str(e)
    print(json.dumps(result,sort_keys=True))
    return 0 if result["status"]=="classified-private-only" else 2

if __name__=="__main__":raise SystemExit(main())
