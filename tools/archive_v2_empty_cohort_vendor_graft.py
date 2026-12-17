"""Private empty-archive vendor graft. Imports reviewed archive_core from pinned Chisel.
No workflow execution, refs, pushes or writes to a target checkout. Existing local archive remains untouched.
"""
from pathlib import Path
import json, re, stat, subprocess
import archive_core as ac

PIN = "5892bc6b1af27d0f55695a7df645509e22dec000"
VERSION = "2.10.50"
YEAR_HEADS = {2020:"31d6bd7664d6456fbb893bbad3e4920ec905cf35",
              2021:"d1c1e0ba0489d69bb81273d6d0993ecfd5fcab05",
              2027:"12c76f6bfa7d7381e2c61099fc323d8fca5fc347"}
CORE_EXTRAS = ("tools/archive_v2_pages.py","tools/archive_browse.py",
               "tools/test_archive_v2_pages.py","tools/archive_weekly.py")
PAGES_ASSETS = ("chisel.archive.v2.js","chisel.utxo.wire.js","chisel.bsv.media.js",
                "chisel.portal.payload.js","chisel.transform.js")
LAYOUT = {"schema":"chisel-archive-layout-v2","pathBase":"root"}
EMPTY_HTML = {2020:"d8ba3cdd783c1c2088dd1c4899f42fdccbd87fbe",
              2021:"90d06434528ff93c48aa04f615510f2621afb173",
              2027:"16121e71d158800b98da95f5430e1f9f07485028"}

def jload(raw):
    def pairs(rows):
        d={}
        for k,v in rows:
            if k in d: raise ValueError("duplicate JSON key")
            d[k]=v
        return d
    return json.loads(raw,object_pairs_hook=pairs)

def blob(checkout, ref, path):
    row=ac.git(checkout,"ls-tree","-z",ref,"--",path,binary=True)
    if not re.fullmatch(rb"100644 blob [0-9a-f]{40}\t"+re.escape(path.encode())+rb"\0",row):
        raise ValueError("not a regular pinned blob")
    return ac.git(checkout,"show",f"{ref}:{path}",binary=True)

def check_base(repo, year, ref):
    if ref != YEAR_HEADS[year] or ac.git(repo,"rev-parse","--verify",ref+"^{commit}")!=ref:
        raise ValueError("empty cohort base must be reviewed again")
    names=ac.git(repo,"ls-tree","-r","--name-only","-z",ref,binary=True).decode().split("\0")
    networks=set("bitcoin bsv mvc xec ecash evm litecoin litecoinTestnet bsvTestnet digibyte dogecoin ravencoin".split())
    old=[n for n in names if n.startswith("data/transactions/")]
    if old!=["data/transactions/index.html"] or any(n.split("/")[0] in networks for n in names):
        raise ValueError("unexpected custody")
    if ac.git(repo,"rev-parse",f"{ref}:{old[0]}")!=EMPTY_HTML[year] or "archive-layout.json" in names:
        raise ValueError("unexpected legacy placeholder or marker")
    for path, keys in {"data/index/portal.index.json":("records","transactions"),
                       "data/weekly.manifest.json":("records","pages"),
                       "data/index/custody/manifest.json":("records","files","portalRows")}.items():
        doc=jload(blob(repo,ref,path))
        if any(doc.get(k) not in (0,[]) for k in keys):
            raise ValueError("unexpected nonempty or unknown inventory")
    return old[0]

def graft(source, target_repo, year, target_ref, lease, out):
    # Lease originates from separately authenticated preserved local evidence.
    # User changes not byte-identical to their claimed upstream pin are not retired.
    old_html=check_base(target_repo,year,target_ref)
    expected=lease["legacyCore"]
    if expected.get("repository")!="johnrigler/chisel" or expected.get("mode")!="vendored":
        raise ValueError("not a reviewed vendored lease")
    old=Path(lease["privateCore"])
    core_meta=ac.verify(old,expected)
    if not re.fullmatch("[0-9a-f]{40}",core_meta["ref"]):
        raise ValueError("legacy snapshot ref not exact")
    # Always rederive the old snapshot from its full authenticated Git object.
    # Do not trust the mutable manifest merely because its current core verifies.
    # Exact required coverage and no custom paths must hold to replace whole core.
    out.mkdir(mode=0o700,exist_ok=False)
    baseline=ac.snapshot(source,core_meta["ref"],out/"old-control")
    if baseline!=core_meta: raise ValueError("legacy vendored bytes differ; preserve and reconcile")
    new=out/"core"
    meta=ac.snapshot(source,PIN,new)
    if (meta["ref"],meta["version"])!=(PIN,VERSION): raise ValueError("unexpected reviewed release")
    for name in CORE_EXTRAS:
        dst=new/name
        dst.parent.mkdir(exist_ok=True)
        with dst.open("xb") as f: f.write(blob(source,PIN,name))
    if not all((new/"js"/p).is_file() for p in PAGES_ASSETS): raise ValueError("missing V2 assets")
    meta["sha256"]=ac.inventory(new)
    (new/ac.MARKER).write_text(ac.dump(meta))
    cfg=jload(blob(target_repo,target_ref,"archive.json"))
    cfg["core"].update(repository="johnrigler/chisel",ref=PIN,version=VERSION,mode="vendored")
    cfg["catalog"]["transactions"]="./"
    ac.verify(new,cfg["core"])
    (out/"archive.json").write_text(ac.dump(cfg))
    (out/"archive-layout.json").write_text(ac.dump(LAYOUT))
    return {"year":year,"base":target_ref,"deleteOnly":old_html,"publicationReady":False}
