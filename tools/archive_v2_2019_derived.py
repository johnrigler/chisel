"""Pure 2019 metadata/index overlay. No I/O beyond supplied callbacks/scratch."""
from collections import Counter, defaultdict
import hashlib
import json
import re

ANCHOR="b742886801560f57b4dc824ce3a1719613d8b2d38530909fe988c1ca04cc82af"
AN=f"bsv/566/566492/{ANCHOR}"
PORTAL="data/index/portal.index.json"
SECOND="index/bsv.json"
WEEKLY="data/weekly.manifest.json"
SHARDS="data/index/custody/"
LEGACY=re.compile(r"transactions/bsv/(?:(?P<shard>[0-9a-f]{2})/)?(?P<txid>[0-9a-f]{64})\.json")
WEEK=re.compile(r"index/weekly/(2019-W[0-9]{2})/(all|bsv)-[0-9]{4}-([0-9a-f]{16})\.json")
sha=lambda b:hashlib.sha256(b).hexdigest()

def need(ok, code):
    if not ok: raise ValueError(code)

def unpack(raw):
    def pairs(seq):
        d=dict(seq);need(len(d)==len(seq),"duplicate-json-key");return d
    return json.loads(raw,object_pairs_hook=pairs)

def old_alias(ref, tid):
    m=LEGACY.fullmatch(ref)
    return bool(m and m["txid"]==tid and m["shard"] in (None,tid[:2]))

def prepare_overlay(source, stage, read, scratch, encode, weekly_prepare, annotate):
    """source/stage are verified pinned Git maps path -> (mode, type, oid).
    read(path) independently reads and verifies exact source mode/oid. Scratch
    is owner-private and already named chisel_2019. Caller only uses output
    in an isolated Git overlay, never in the real worktree or object database."""
    original=read(PORTAL)
    portal=unpack(original)
    old_rows={x["txid"]:x for x in unpack(original)["transactions"]}
    need(len(old_rows)==len(portal["transactions"])==22285,"catalog-count")
    groups={}; mappings={}
    for row in portal["transactions"]:
        s=row["summary"];tid=row["txid"];h=s["blockHeight"]
        need(type(h) is int and h>0 and row["coin"]==s["coin"]=="bsv"
             and s["txid"]==tid and old_alias(row["rawPath"],tid),"catalog-row")
        old="data/"+row["rawPath"]; new=f"bsv/{h//1000}/{h}/{tid}.json"
        need(old in source and source[old][:2]==("100644","blob") and source[old]==stage.get(new),"moved-blob-mismatch")
        mappings[tid]=new;row["rawPath"]=new
        groups[("bsv",0,tid)]=[new]
    need(stage[AN+".tx"]==("100644","blob","793f76729f9694a72d26f5a58372f3eb8f8d13f7") and mappings[ANCHOR]==AN+".json","native-anchor")
    groups[("bsv",0,ANCHOR)].insert(0,AN+".tx")
    need(annotate(portal,groups,2019)==22285,"annotation-count")
    second=unpack(read(SECOND))
    need(len(second["transactions"])==len({r["txid"] for r in second["transactions"]})==13,"second-catalog-count")
    for row in second["transactions"]:
        tid=row["txid"];s=row["summary"]
        need(row["coin"]==s["coin"]=="bsv" and s["txid"]==tid and old_alias(row["rawPath"],tid)
             and s["blockHeight"]==old_rows[tid]["summary"]["blockHeight"],"second-catalog-row")
        row["rawPath"]=mappings[tid]
    need(annotate(second,groups,2019)==13,"second-annotation-count")
    old_week=unpack(read(WEEKLY)); old_paths=set(); counts=Counter()
    need(old_week["year"]==2019 and old_week["sourceBytes"]==len(original) and old_week["sourceSha256"]==sha(original)
         and old_week["records"]==22285 and len(old_week["pages"])==186,"weekly-source")
    for page in old_week["pages"]:
        p=page["path"];m=WEEK.fullmatch(p)
        need(m and p not in old_paths and (m[1],m[2])==(page["week"],page["coin"]),"invalid-weekly-page")
        body=read("data/"+p);rows=unpack(body)["transactions"]
        need(sha(body)==page["sha256"] and m[3]==sha(body)[:16] and len(body)==page["bytes"]
             and len(rows)==page["records"] and all(old_rows.get(r["txid"])==r for r in rows),"weekly-mismatch")
        for row in rows: counts[(page["coin"],row["txid"])]+=1
        old_paths.add(p)
    need(old_week["defaultIndex"] in old_paths and len(counts)==44570 and set(counts.values())=={1},"weekly-coverage")
    retire={"data/"+p for p in old_paths}
    need({p for p in stage if p.startswith("data/index/weekly/")}==retire,"unreviewed-weekly-files")
    custody=unpack(read(SHARDS+"manifest.json"))
    need(custody["year"]==2019 and custody["records"]==custody["files"]==22285,"custody-manifest")
    seen=set();changes={}
    ordered=defaultdict(list)
    for tid in sorted(mappings):ordered[tid[:2]].append(tid)
    for i in range(256):
        prefix=f"{i:02x}";p=SHARDS+prefix+".json"
        old=unpack(read(p))
        need(old["year"]==2019 and old["prefix"]==prefix,"custody-shard-header")
        for row in old["records"]:
            tid=row["txid"];paths=row["paths"]
            need(row["coin"]=="bsv" and tid.startswith(prefix) and tid not in seen and tid in mappings
                 and len(paths)==1 and old_alias(paths[0],tid),"custody-shard-row")
            seen.add(tid)
        rows=[{"coin":"bsv","txid":t,"paths":groups[("bsv",0,t)],"archivePathBase":"root"} for t in ordered[prefix]]
        changes[p]=encode({"schema":"chisel-custody-shard-v1","year":2019,"prefix":prefix,"pathBase":"root","records":rows})
    need(seen==set(mappings),"custody-coverage")
    changes[SHARDS+"manifest.json"]=encode({"schema":"chisel-custody-v1","year":2019,"pathBase":"root",
                                             "records":22285,"files":22286,"shardPattern":"{prefix}.json"})
    local=scratch/PORTAL;local.parent.mkdir(parents=True,exist_ok=True)
    with local.open("xb") as f:f.write(encode(portal))
    _,raw,weekly,summary=weekly_prepare(scratch)
    need(summary["records"]==22285 and sum(p["records"] for p in summary["pages"])==44570
         and summary["sourceSha256"]==sha(raw) and not old_paths.intersection(weekly),"weekly-output")
    changes.update({"data/"+p:b for p,b in weekly.items()})
    changes[PORTAL]=raw;changes[SECOND]=encode(second)
    nav=read("data/index.html");needle=b'<a href="transactions/index.html">transactions/</a>'
    need(source["data/index.html"][2]=="68a9ce84b29ae7440049d1e3a3756a028033a8d1" and nav.count(needle)==1,"data-landing")
    changes["data/index.html"]=nav.replace(needle,b'<a href="../index.html">transaction directory</a>',1)
    digests=[p.rsplit("/",1)[-1].encode() for p in old_paths]
    for p in ("data/index/index.html","data/index/custody/index.html","data/manifest.json",
              "chisel.portal.config.json","data/index/artifacts.bsv.json"):
        body=read(p)
        need(b"transactions/index.html" not in body and not any(d in body for d in digests),"retained-link")
    return changes,retire,{"portal":22285,"secondary":13,"weeklyRetired":186,"weeklyGenerated":len(summary["pages"]),"custodyShards":256}
