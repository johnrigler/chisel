"""Construct and exercise the exact private 2027 candidate; no remote or live writes."""
import argparse, io, json, os, re, shutil, subprocess, sys
from contextlib import redirect_stdout
from html.parser import HTMLParser
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
import yaml

import archive_v2_empty_cohort_vendor_graft as gf
import archive_v2_pages_manifest_candidates as sealed
from archive_v2_pages_vendored_contract import classify,bounded,git_blob

YEAR=2027
BASE=gf.YEAR_HEADS[YEAR]
PIN25="1ba16e99828dde0b4fd3e92c7a04d15693888948"
TEMPLATES={".github/workflows/pages.yml":("archive_v2_2027_pages.yml","a559ba66bfcb132b4b240c83942c1497474cb864","40d4c4b9f68bd03c075fcf4eab4500314d4ca237"),
           ".github/workflows/archive-indexes.yml":("archive_v2_2027_writer.yml","f9ea9b89be62a549b521c9215b764ab64e1f3535","cbf21d19c9c36e4122c1f70ad8f8f4aef1fb2d75")}
HELPERS={"archive_layout.py":"9d82d71a44558938ef5104ac2e6d85736a053d52",
         "refresh_v2_custody.py":"74460c843068545c2fabd711f61e68478c552f25"}
DERIVED=re.compile(rb"data/(?:index/portal\.index\.json|weekly\.manifest\.json|index/custody/(?:manifest|[0-9a-f]{2})\.json|index/weekly/[0-9]{4}-W[0-9]{2}/[a-z0-9_-]+-[0-9]{4}-[a-f0-9]{16}\.json)")

def require(ok,label):
    if not ok: raise ValueError(label)

def run(root,*args):
    return subprocess.check_output(args,cwd=root,stderr=subprocess.DEVNULL,timeout=240)

def git(root,*args):
    return run(root,"git","-c","core.hooksPath=/dev/null",*args).strip()

def status(root):
    return run(root,"git","-c","core.hooksPath=/dev/null","status","--porcelain=v1","--no-renames","-z","--untracked-files=all")

def checked_source(root,ref,path,oid):
    content=gf.blob(root,ref,path)
    require(git_blob(content)==oid,"pinned-source-blob-mismatch")
    return content

def write(root,name,data):
    p=root/name
    require(not any(a.is_symlink() for a in (p,*p.parents)),"candidate-symlink")
    p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(data)

def gitcommit(root,message):
    git(root,"-c","user.name=Archive rehearsal","-c","user.email=archive-rehearsal@example.invalid","commit","-qm",message)
    return git(root,"rev-parse","HEAD").decode()

def full(a):
    for p in (a.chisel,a.base,a.live,a.exemplar,a.templates):
        require(p.is_dir() and not p.is_symlink(),"expected-input-directory")
    sealed.checked_dir(a.preservation);sealed.checked_dir(a.state)
    state=a.state.resolve()
    require(all(state not in (p.resolve(), *p.resolve().parents) and p.resolve() not in state.parents
                for p in (a.chisel,a.base,a.live,a.exemplar,a.templates)),"scratch-overlaps-input")
    env=dict(GIT_ALLOW_PROTOCOL="file",GIT_NO_LAZY_FETCH="1",GIT_TERMINAL_PROMPT="0",
        GIT_OPTIONAL_LOCKS="0",GIT_CONFIG_GLOBAL="/dev/null",GIT_CONFIG_NOSYSTEM="1",PYTHONDONTWRITEBYTECODE="1")
    for k in ("GIT_DIR","GIT_WORK_TREE","GIT_INDEX_FILE","GIT_OBJECT_DIRECTORY","GIT_ALTERNATE_OBJECT_DIRECTORIES"):
        os.environ.pop(k,None)
    os.environ.update(env)
    print(json.dumps({"phase":"pinned-inputs"}),flush=True)
    require(git(a.base,"rev-parse","--verify",BASE+"^{commit}").decode()==BASE,"frozen-base-object-missing")
    initial=(git(a.live,"rev-parse","HEAD"),status(a.live),bounded(a.live,"archive.json"))
    sealed.recognize_added_shell=lambda text: classify(text,a.live)
    profile=sealed.shape(a.preservation/"chisel_2027",yaml)
    require(all(profile.get(x) for x in ("exactKnownVendoredVerifier","localHelperMatchesReviewedBlob",
                "manifestRequestsVendored","manifestAndReleaseAgree")),"preserved-vendor-lease-failed")
    scratch=state/"chisel_2027"
    require(not scratch.exists(),"scratch-already-used")
    out=state/"vendor-graft"
    print(json.dumps({"phase":"verify-vendor"}),flush=True)
    control=gf.graft(a.chisel,a.base,YEAR,BASE,
        {"legacyCore":gf.jload(initial[2])["core"],"privateCore":str(a.live/"core")},out)
    scratch.mkdir(mode=0o700)
    git(scratch,"init","--quiet")
    object_dir=Path(git(a.base,"rev-parse","--path-format=absolute","--git-path","objects").decode()).resolve(strict=True)
    require(object_dir.is_dir() and "\n" not in str(object_dir) and ":" not in str(object_dir),"unsafe-base-object-directory")
    write(scratch,".git/objects/info/alternates",(str(object_dir)+"\n").encode())
    git(scratch,"checkout","--detach",BASE)
    require(not git(scratch,"remote"),"scratch-has-remote")
    require(not status(scratch) and not (scratch/"core").exists(),"private-base-not-clean")
    shutil.copytree(out/"core",scratch/"core")
    # Preserve the previously reconciled local manifest rather than using the public defaults.
    manifest=gf.jload(bounded(a.preservation/"chisel_2027","archive-json-v2-private-review.json"))
    require(isinstance(manifest,dict) and manifest.get("unresolvedFieldPaths")==[]
            and isinstance(manifest.get("preview"),dict),"sealed-manifest-has-unresolved-fields")
    local=manifest["preview"]
    generated=gf.jload((out/"archive.json").read_bytes())
    require(local.get("schema")==generated.get("schema")
            and isinstance(local.get("core"),dict) and isinstance(local.get("catalog"),dict)
            and local["core"].get("ref")==gf.PIN and local["core"].get("version")==gf.VERSION,
            "sealed-manifest-identity-drift")
    local["core"].update(generated["core"])
    local["catalog"]["transactions"]=generated["catalog"]["transactions"]
    gf.ac.verify(scratch/"core",local["core"])
    write(scratch,"archive.json",gf.ac.dump(local).encode())
    write(scratch,"archive-layout.json",(out/"archive-layout.json").read_bytes())
    write(scratch,"archive_core.py",checked_source(a.chisel,gf.PIN,"tools/archive_core.py","ee263f0f135433f4771a25ec5cb4bc581e99b6ab"))
    for p,oid in HELPERS.items():write(scratch,p,checked_source(a.exemplar,PIN25,p,oid))
    print(json.dumps({"phase":"candidate-overlays"}),flush=True)
    for p,(filename,oid,candidate_oid) in TEMPLATES.items():
        old=checked_source(a.base,BASE,p,oid)
        data=bounded(a.templates,filename)
        require(git_blob(data)==candidate_oid,"reviewed-overlay-drift")
        baseline=yaml.load(old,Loader=yaml.BaseLoader); change=yaml.load(data,Loader=yaml.BaseLoader)
        require(all(change["on"].get(k)==baseline["on"].get(k) for k in ("schedule","workflow_dispatch","workflow_run")),"workflow-schedule-or-dispatch-drift")
        require(all(change[k]==baseline[k] for k in ("name","permissions","concurrency")),"workflow-settings-drift")
        for job in change["jobs"].values():
            for step in job["steps"]:
                if "run" in step:
                    subprocess.run(["bash","-n"],input=step["run"],text=True,check=True,stderr=subprocess.DEVNULL)
        write(scratch,p,data)
    obsolete=control["deleteOnly"]
    require(obsolete=="data/transactions/index.html","unexpected-retirement")
    (scratch/obsolete).unlink()
    landing="data/index.html"
    prev=checked_source(a.base,BASE,landing,"68a9ce84b29ae7440049d1e3a3756a028033a8d1")
    link=b'<a href="transactions/index.html">transactions/</a>'
    require(prev.count(link)==1,"legacy-nav-drift")
    write(scratch,landing,prev.replace(link,b'<a href="../index.html">Transaction directory</a>',1))
    legacy="build_archive.py"
    prev=checked_source(a.base,BASE,legacy,"44d455acaed65eff8af09a44abfd8cb840c9c5bb")
    anchor=b'ROOT = Path(__file__).resolve().parent\n'
    require(prev.count(anchor)==1,"legacy-builder-drift")
    write(scratch,legacy,prev.replace(anchor,anchor+b'if (ROOT / "archive-layout.json").exists() or (ROOT / "archive-layout.json").is_symlink():\n    raise SystemExit("Use the vendored V2 renderer for a root-layout archive.")\n',1))

    overlays=set(TEMPLATES)|set(HELPERS)|{"archive.json","archive-layout.json","archive_core.py",landing,legacy,obsolete}
    git(scratch,"add","--all")
    prepared=gitcommit(scratch,"Private 2027 dormant candidate")
    run(scratch,sys.executable,"-B","archive_core.py","verify","core","archive.json")
    run(scratch,sys.executable,"-B","core/tools/test_archive_v2_pages.py","-v")
    def refresh():
        run(scratch,sys.executable,"-B","-c","from pathlib import Path; from refresh_v2_custody import refresh_v2; refresh_v2(Path.cwd())")
        run(scratch,sys.executable,"-B","core/tools/archive_weekly.py",".","--apply")
    print(json.dumps({"phase":"writer-replay"}),flush=True)
    refresh()
    rows=[row for row in status(scratch).split(b"\0") if row]
    require(all(row[:3] in (b" M ",b"?? ") and DERIVED.fullmatch(row[3:]) for row in rows),"writer-touched-unexpected-path")
    if rows:
        git(scratch,"add","--","data/index/portal.index.json","data/index/custody","data/index/weekly","data/weekly.manifest.json")
        prepared=gitcommit(scratch,"Private verified 2027 derived indexes")
    refresh()
    require(not status(scratch),"writer-not-idempotent")
    changed=git(scratch,"diff","--name-only","--no-renames","-z",BASE,prepared).decode().split("\0")
    require(all(not p or p in overlays or p.startswith("core/") or DERIVED.fullmatch(p.encode()) for p in changed),"candidate-overlay-drift")
    require(git(scratch,"ls-tree",prepared,"--","data/transactions")==b"","legacy-custody-remains")
    print(json.dumps({"phase":"pages-renderers"}),flush=True)
    for kind in ("site","portable"):
        cmd=("import sys; from pathlib import Path; sys.path.insert(0,str(Path('core/tools').resolve())); "
            "from archive_v2_pages import build; build(Path('.'),Path(sys.argv[1]),'johnrigler/chisel_2027',sys.argv[2],portable=sys.argv[3]=='portable')")
        run(scratch,sys.executable,"-B","-I","-c",cmd,str(state/kind),prepared,kind)
        root=state/kind
        expect="./" if kind=="portable" else f"https://raw.githubusercontent.com/johnrigler/chisel_2027/{prepared}/"
        doc=(root/"index.html").read_text()
        source=re.search(r'<script type="application/json" id="archive-source">(.*?)</script>',doc)
        require(source and json.loads(source[1])=={"revision":prepared,"rawBase":expect},"render-source-drift")
        require(gf.jload((root/"data/index/archive-v2/networks.json").read_bytes())=={} and
                gf.jload((root/"archive-layout.json").read_bytes())==gf.LAYOUT and
                not any((root/x).exists() for x in ("data/transactions","wire.html","json.html")),"not-an-empty-v2-render")
    print(json.dumps({"phase":"prove-live-unchanged"}),flush=True)
    require(initial==(git(a.live,"rev-parse","HEAD"),status(a.live),bounded(a.live,"archive.json")) and
        git(a.base,"rev-parse","--verify",BASE+"^{commit}").decode()==BASE,"live-or-frozen-base-drift")
    safe_prefix=(".github/workflows/pages.yml","archive.json","archive_core.py","build_archive.py","core/")
    path_rows=[row for row in initial[1].split(b"\0") if row]
    other=sum(not any(row[3:]==prefix.encode() or (prefix.endswith("/") and row[3:].startswith(prefix.encode()))
                      for prefix in safe_prefix) for row in path_rows)
    ancestor=subprocess.run(["git","-C",str(a.live),"merge-base","--is-ancestor",initial[0].decode(),BASE],
                            stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=20).returncode
    require(ancestor in (0,1),"local-lineage-unverified")
    proof={"status":"private-candidate-verified","localHeadAncestorOfFrozenBase":ancestor==0,
           "localChangedPaths":len(path_rows),"localChangedPathsOutsideReviewedConfig":other,
           "sealedManifestMerged":True,"base":BASE,"tree":git(scratch,"rev-parse","HEAD^{tree}").decode(),
          "privateCommit":prepared,"vendoredCore":gf.PIN,"workflowActionsVerified":False,
          "sealedWorkflowExecuted":False,"writerWhitelisted":True,"writerIdempotent":True,"published":False}
    write(state,"draft-identity.json",(json.dumps(proof,sort_keys=True)+"\n").encode())
    return proof

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for n in ("chisel","base","live","exemplar","templates","preservation","state"):
        p.add_argument("--"+n,type=Path,required=True)
    try: print(json.dumps(full(p.parse_args()),sort_keys=True))
    except (OSError,ValueError,KeyError,TypeError,subprocess.SubprocessError,yaml.YAMLError) as e:
        safe={"frozen-base-object-missing","scratch-overlaps-input","expected-input-directory","preserved-vendor-lease-failed",
              "scratch-already-used","unsafe-base-object-directory","scratch-has-remote","private-base-not-clean",
              "sealed-manifest-has-unresolved-fields","sealed-manifest-identity-drift","pinned-source-blob-mismatch",
              "reviewed-overlay-drift","workflow-schedule-or-dispatch-drift","workflow-settings-drift",
              "legacy-nav-drift","legacy-builder-drift","writer-touched-unexpected-path","writer-not-idempotent",
              "candidate-overlay-drift","legacy-custody-remains","render-source-drift","not-an-empty-v2-render",
              "live-or-frozen-base-drift","local-lineage-unverified"}
        label=str(e) if type(e) is ValueError and str(e) in safe else type(e).__name__
        print(json.dumps({"status":"private-candidate-blocked","reason":label,"published":False}))
        raise SystemExit(2)
