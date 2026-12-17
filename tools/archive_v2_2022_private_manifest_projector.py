"""Private 2022 synthetic manifest review from pinned preserved layer, never run sealed code."""
import argparse, copy, hashlib, json, os, re, stat, subprocess, sys, tempfile
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
import archive_v2_2022_polygon_private_carry as carry

PUBLIC_MANIFEST="9d3c2d8705c8cec5f5f53888db1d7e61eb197bde"
TARGET={"repository":"johnrigler/chisel","ref":"5892bc6b1af27d0f55695a7df645509e22dec000",
        "version":"2.10.50","mode":"vendored"}
NAMES=("archive.json","core/RELEASE.json")
ENV={"PATH":"/usr/bin:/bin","GIT_ALLOW_PROTOCOL":"","GIT_NO_LAZY_FETCH":"1",
     "GIT_TERMINAL_PROMPT":"0","GIT_OPTIONAL_LOCKS":"0","GIT_CONFIG_GLOBAL":"/dev/null",
     "GIT_CONFIG_NOSYSTEM":"1"}

def git(root,*a):
    return subprocess.check_output(["git","-C",str(root),"-c","core.hooksPath=/dev/null",
        "-c","core.fsmonitor=false",*a],env=ENV,stderr=subprocess.DEVNULL,timeout=180)

def req(v,tag):
    if not v:raise ValueError(tag)

def read_git(root,spec):
    size=int(git(root,"cat-file","-s",spec))
    req(0<size<=256*1024,"manifest-size")
    b=git(root,"cat-file","blob",spec)
    req(len(b)==size,"blob-size-drift")
    return b

def mode(root,p):
    rows=git(root,"ls-files","-s","-z","--",p).split(b"\0")
    return len(rows)==2 and bool(re.fullmatch(rb"100644 [0-9a-f]{40} 0\t"+re.escape(p.encode()),rows[0]))

def project(public,private,release):
    req(type(public)is dict and type(private)is dict and set(public)==set(private)
        and set(public)=={"schema","scope","timeField","timezone","legacyBefore","unknownBlockTime","core","catalog"},
        "config-category")
    other=set(public)-{"core","catalog"}
    req(all(type(public[k]) is type(private[k]) and public[k]==private[k] for k in other),"private-policy-drift")
    req(private["catalog"]==public["catalog"],"local-catalog-values-not-proven")
    core=private["core"]
    req(isinstance(core,dict) and set(core).issubset({"repository","ref","version","mode"})
        and core.get("repository")==TARGET["repository"],"local-core-config")
    if core.get("mode")=="vendored":
        req(isinstance(release,dict) and release.get("schema")=="chisel-reader-snapshot-v1"
            and bool(re.fullmatch(r"[0-9a-f]{40}",core.get("ref","")))
            and bool(re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+",core.get("version","")))
            and all(core.get(k)==release.get(k) for k in ("ref","version")),"old-vendor-manifest-drift")
        branch="vendored-manifest-agreement"
    else:
        req(core==public["core"],"unreviewed-local-core-values")
        branch="unchanged-public-core"
    ret=copy.deepcopy(public)
    ret["core"]=dict(TARGET)
    ret["catalog"]["transactions"]="./"
    return ret,branch

def main(a):
    paths=[a.repo,a.sealed,a.out]
    req(all(p==p.resolve(strict=True) and p.is_dir() for p in paths),"noncanonical-root")
    req(all(not x.is_relative_to(y) for x in paths for y in paths if x!=y)
        and len(set(paths))==3,"overlapping-roots")
    for p in (a.sealed,a.out):
        st=p.lstat()
        req(stat.S_ISDIR(st.st_mode) and st.st_uid==os.getuid() and not st.st_mode&0o077,
            "private-root")
    sealed=carry.read_pinned(a.sealed/"manifest.json",carry.SEALED,1<<20)
    req(sealed["archive"]=="chisel_2022" and sealed["base"]==carry.PUBLIC and
        sealed["localRevision"]==carry.LOCAL and sealed["fileCount"]==265 and
        set(sealed["artifactDigests"])==set(carry.ARTIFACTS),"seal-identity")
    checks=lambda:all(carry.hash_input(a.sealed/n)==d for n,d in sealed["artifactDigests"].items())
    req(checks(),"seal-artifact-drift")
    pub=read_git(a.repo,carry.PUBLIC+":archive.json")
    req(hashlib.sha1(f"blob {len(pub)}\0".encode()+pub).hexdigest()==PUBLIC_MANIFEST,"public-manifest-drift")
    orig=Path(git(a.repo,"rev-parse","--path-format=absolute","--git-path","objects").decode().strip())
    req(orig.is_dir() and orig.resolve()==orig and "\n" not in str(orig),"object-store")
    with tempfile.TemporaryDirectory(prefix="sealed-manifest-review-",dir=a.out) as d:
        p=Path(d)
        git(p,"init","-q","--template=")
        (p/".git/objects/info/alternates").write_text(str(orig)+"\n")
        bundle=a.sealed/"local-only.bundle"
        req(git(p,"bundle","list-heads",str(bundle)).decode().splitlines()==[carry.LOCAL+" HEAD"],"bundle-head")
        git(p,"bundle","verify",str(bundle));git(p,"bundle","unbundle",str(bundle))
        req(int(git(p,"rev-list","--count",carry.PUBLIC+".."+carry.LOCAL))==2,"private-commit-count")
        git(p,"read-tree",carry.LOCAL)
        for layer in ("staged","unstaged"):
            patch=a.sealed/(layer+".patch")
            if patch.stat().st_size:
                git(p,"apply","--cached","--binary","--whitespace=nowarn",*[f"--include={n}" for n in NAMES],str(patch))
            if layer=="staged":
                with carry.fdopen(a.sealed/"index-entries.z") as f:
                    rows=[r for r in f.read().split(b"\0") if r.endswith(tuple(b"\t"+n.encode() for n in NAMES))]
                current=git(p,"ls-files","-s","-z","--",*NAMES)
                req(current==b"".join(row+b"\0" for row in rows),"sealed-index-mismatch")
        req(mode(p,"archive.json"),"local-config-mode")
        release=carry.jsonread(read_git(p,":core/RELEASE.json")) if mode(p,"core/RELEASE.json") else None
        result,branch=project(carry.jsonread(pub),carry.jsonread(read_git(p,":archive.json")),release)
    req(checks() and carry.hash_input(a.sealed/"manifest.json")==carry.SEALED,"seal-changed")
    with (a.out/"archive-json-v2-private-review.json").open("x") as f:
        json.dump({"preview":result,"unresolvedFieldPaths":[]},f,sort_keys=True)
    return {"status":"private-manifest-projected","source":"sealed-2022","coreCategory":branch,
            "exactApprovedValues":True,"oldCoreTreeValidated":False,"published":False}

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for name in ("repo","sealed","out"):p.add_argument("--"+name,type=Path,required=True)
    a=p.parse_args();os.umask(0o077)
    try:print(json.dumps(main(a),sort_keys=True))
    except (OSError,ValueError,TypeError,KeyError,subprocess.SubprocessError) as e:
        allow={"private-policy-drift","local-catalog-values-not-proven","local-core-config",
               "old-vendor-manifest-drift","unreviewed-local-core-values","sealed-index-mismatch","local-config-mode","noncanonical-root"}
        print(json.dumps({"status":"private-manifest-blocked","category":str(e) if type(e)is ValueError and str(e) in allow else type(e).__name__,"published":False}))
        raise SystemExit(2)
