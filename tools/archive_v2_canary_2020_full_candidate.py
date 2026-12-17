"""Construct and exercise the exact private 2020 candidate; no remote or live writes."""
import argparse, io, json, os, re, shutil, subprocess, sys
from contextlib import redirect_stdout
from html.parser import HTMLParser
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
import yaml

import archive_v2_empty_cohort_vendor_graft as gf
import archive_v2_pages_manifest_candidates as sealed
from archive_v2_pages_vendored_contract import classify,bounded,git_blob

YEAR=2020
BASE=gf.YEAR_HEADS[YEAR]
PIN25="1ba16e99828dde0b4fd3e92c7a04d15693888948"
TEMPLATES={".github/workflows/pages.yml":("archive_v2_2020_pages.yml","e8ba0fd7e5f179f326cbf2c16ef95f355b7c2685","c8bebe0b1db32990aaaa52604338f5fc68fd2861"),
           ".github/workflows/archive-indexes.yml":("archive_v2_2020_writer.yml","ee30da08d62318d9f3218535cbe21e9527680b8d","7e8fac027a393cc18690d202ef8571fdada7b3d2")}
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
    return git(root,"status","--porcelain=v1","-z","--untracked-files=all")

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
    require(git(a.base,"rev-parse","HEAD").decode()==BASE,"frozen-base-drift")
    initial=(git(a.live,"rev-parse","HEAD"),status(a.live),bounded(a.live,"archive.json"))
    sealed.recognize_added_shell=lambda text: classify(text,a.live)
    profile=sealed.shape(a.preservation/"chisel_2020",yaml)
    require(all(profile.get(x) for x in ("exactKnownVendoredVerifier","localHelperMatchesReviewedBlob",
                "manifestRequestsVendored","manifestAndReleaseAgree")),"preserved-vendor-lease-failed")
    scratch=state/"chisel_2020"
    require(not scratch.exists(),"scratch-already-used")
    out=state/"vendor-graft"
    print(json.dumps({"phase":"verify-vendor"}),flush=True)
    control=gf.graft(a.chisel,a.base,YEAR,BASE,
        {"legacyCore":gf.jload(initial[2])["core"],"privateCore":str(a.live/"core")},out)
    git(state,"clone","--no-local","--no-hardlinks","--no-checkout",a.base.resolve().as_uri(),str(scratch))
    git(scratch,"checkout","--detach",BASE)
    git(scratch,"remote","remove","origin")
    require(not status(scratch) and not (scratch/"core").exists(),"private-base-not-clean")
    shutil.copytree(out/"core",scratch/"core")
    for p in ("archive.json","archive-layout.json"):write(scratch,p,(out/p).read_bytes())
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
    prev=checked_source(a.base,BASE,landing,"e171b3b569dfbcb82078b20f903d6b32b60206eb")
    link=b'<a href="transactions/index.html">Transactions</a>'
    require(prev.count(link)==1,"legacy-nav-drift")
    write(scratch,landing,prev.replace(link,b'<a href="../index.html">Transaction directory</a>',1))
    legacy="build_archive.py"
    prev=checked_source(a.base,BASE,legacy,"11ff94ef552a9b67ef4591e181174365f0db54d2")
    anchor=b'ROOT = Path(__file__).resolve().parent\n'
    require(prev.count(anchor)==1,"legacy-builder-drift")
    write(scratch,legacy,prev.replace(anchor,anchor+b'if (ROOT / "archive-layout.json").exists() or (ROOT / "archive-layout.json").is_symlink():\n    raise SystemExit("Use the vendored V2 renderer for a root-layout archive.")\n',1))

    overlays=set(TEMPLATES)|set(HELPERS)|{"archive.json","archive-layout.json","archive_core.py",landing,legacy,obsolete}
    git(scratch,"add","--all")
    prepared=gitcommit(scratch,"Private 2020 dormant candidate")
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
        prepared=gitcommit(scratch,"Private verified 2020 derived indexes")
    refresh()
    require(not status(scratch),"writer-not-idempotent")
    changed=git(scratch,"diff","--name-only","--no-renames","-z",BASE,prepared).decode().split("\0")
    require(all(not p or p in overlays or p.startswith("core/") or DERIVED.fullmatch(p.encode()) for p in changed),"candidate-overlay-drift")
    require(git(scratch,"ls-tree",prepared,"--","data/transactions")==b"","legacy-custody-remains")
    print(json.dumps({"phase":"pages-renderers"}),flush=True)
    for kind in ("site","portable"):
        cmd=("import sys; from pathlib import Path; sys.path.insert(0,str(Path('core/tools').resolve())); "
            "from archive_v2_pages import build; build(Path('.'),Path(sys.argv[1]),'johnrigler/chisel_2020',sys.argv[2],portable=sys.argv[3]=='portable')")
        run(scratch,sys.executable,"-B","-I","-c",cmd,str(state/kind),prepared,kind)
        root=state/kind
        expect="./" if kind=="portable" else f"https://raw.githubusercontent.com/johnrigler/chisel_2020/{prepared}/"
        doc=(root/"index.html").read_text()
        source=re.search(r'<script type="application/json" id="archive-source">(.*?)</script>',doc)
        require(source and json.loads(source[1])=={"revision":prepared,"rawBase":expect},"render-source-drift")
        require(gf.jload((root/"data/index/archive-v2/networks.json").read_bytes())=={} and
                gf.jload((root/"archive-layout.json").read_bytes())==gf.LAYOUT and
                not any((root/x).exists() for x in ("data/transactions","wire.html","json.html")),"not-an-empty-v2-render")
    print(json.dumps({"phase":"prove-live-unchanged"}),flush=True)
    require(initial==(git(a.live,"rev-parse","HEAD"),status(a.live),bounded(a.live,"archive.json")) and
        git(a.base,"rev-parse","HEAD").decode()==BASE,"live-or-frozen-base-drift")
    proof={"status":"private-candidate-verified","base":BASE,"tree":git(scratch,"rev-parse","HEAD^{tree}").decode(),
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
        print(json.dumps({"status":"private-candidate-blocked","reason":type(e).__name__,"published":False}))
        raise SystemExit(2)
