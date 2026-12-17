"""Offline empty-cohort rehearsal. Run only in a verified private host workspace."""
import argparse,hashlib,json,os,re,subprocess,sys,tempfile
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))

import yaml
import archive_core as ac
import archive_v2_empty_cohort_vendor_graft as graft
import archive_v2_pages_manifest_candidates as sealed
from archive_v2_pages_vendored_contract import classify,bounded,git_blob,ALLOWED_BLOBS

# No HTTP transports or lazy Git object fetch. The renderer is pinned reviewed code.
os.environ.update(GIT_ALLOW_PROTOCOL="file",GIT_NO_LAZY_FETCH="1",
    GIT_OPTIONAL_LOCKS="0",GIT_TERMINAL_PROMPT="0",GIT_CONFIG_GLOBAL="/dev/null",GIT_CONFIG_NOSYSTEM="1",
    PYTHONDONTWRITEBYTECODE="1")

def git(p,*a):
    return subprocess.check_output(["git","-C",str(p),"-c","core.hooksPath=/dev/null",*a],
                                 stderr=subprocess.DEVNULL,timeout=120).decode().strip()

def proof(src,target,live,preservation,state,year):
    print(json.dumps({"phase":'bind-preserved-checkouts'}),flush=True)
    sealed.checked_dir(preservation);sealed.checked_dir(state)
    for p in (src,target,live):
        if p.is_symlink() or not p.is_dir(): raise ValueError("expected real checkout")
    head=graft.YEAR_HEADS[year]
    status=lambda:git(live,"status","--porcelain=v1","--untracked-files=all","--ignore-submodules=none")
    before=(git(live,"rev-parse","HEAD"),status())
    print(json.dumps({"phase":'verify-old-vendor-contract'}),flush=True)
    old_bytes=bounded(live,"archive.json")
    old_cfg=graft.jload(old_bytes)["core"]
    private_core=live/"core"
    # Recognition uses sealed ancestor/local pair; shell is never executed.
    sealed.recognize_added_shell=lambda text: classify(text,live)
    report=sealed.shape(preservation/f"chisel_{year}",yaml)
    if not all(report.get(k) for k in ("exactKnownVendoredVerifier","localHelperMatchesReviewedBlob",
                                       "manifestRequestsVendored","manifestAndReleaseAgree")):
        raise ValueError("known vendored workflow lease not proven")
    approved_helper=bounded(live,"archive_core.py")
    if git_blob(approved_helper) not in ALLOWED_BLOBS: raise ValueError("unreviewed legacy helper")
    # Independently compare complete old core against its upstream commit via graft.
    with tempfile.TemporaryDirectory(prefix=f"review-{year}-",dir=state) as d:
        work=Path(d); out=work/"graft"
        print(json.dumps({"phase":'graft-exact-vendored-release'}),flush=True)
        result=graft.graft(src,target,year,head,{"legacyCore":old_cfg,"privateCore":str(private_core)},out)
        # Prove the candidate render can use solely committed inputs from an independent repo.
        candidate=work/"annual"; candidate.mkdir()
        git(candidate,"init","-q")
        import shutil
        shutil.copytree(out/"core",candidate/"core")
        for n in ("archive-layout.json","archive.json"): shutil.copyfile(out/n,candidate/n)
        # Use a pinned reviewed verifier, not the sealed shell, in the candidate.
        helper=graft.blob(src,graft.PIN,"tools/archive_core.py")
        (candidate/"archive_core.py").write_bytes(helper)
        git(candidate,"add","--","core","archive.json","archive-layout.json","archive_core.py")
        git(candidate,"-c","user.name=Archive rehearsal","-c","user.email=archive-rehearsal@example.invalid",
            "commit","-qm","Isolated committed offline fixture")
        revision=git(candidate,"rev-parse","HEAD")
        names=git(candidate,"ls-tree","-r","--name-only",revision).splitlines()
        if any(p.startswith("data/transactions/") for p in names):
            raise ValueError("legacy custody in candidate")
        run=lambda args:subprocess.run(args,cwd=candidate,env=os.environ,
            check=True,stdout=subprocess.PIPE,stderr=subprocess.PIPE,timeout=240)
        print(json.dumps({"phase":'verify-committed-candidate'}),flush=True)
        run([sys.executable,"-B","archive_core.py","verify","core","archive.json"])
        run([sys.executable,"-B","core/tools/test_archive_v2_pages.py","-v"])
        # Execute solely candidate-local committed assets and tools. No upstream
        # checkout path is available to import or pass to the builder.
        local_code=("import sys; from pathlib import Path; "
            "sys.path.insert(0,str(Path('core/tools').resolve())); from archive_v2_pages import build; "
            "build(Path('.'),Path('site'),sys.argv[1],sys.argv[2],portable=True)")
        print(json.dumps({"phase":'verify-offline-renderer'}),flush=True)
        run([sys.executable,"-B","-I","-c",local_code,f"johnrigler/chisel_{year}",revision])
        if (graft.jload((candidate/"site/archive-layout.json").read_bytes()) != graft.LAYOUT
                or graft.jload((candidate/"site/data/index/archive-v2/networks.json").read_bytes()) != {}
                or not (candidate/"site/index.html").is_file()
                or (candidate/"site/data/transactions").exists()):
            raise ValueError("unexpected empty-site build")
        print(json.dumps({"phase":'verify-live-unchanged'}),flush=True)
        if before!=(git(live,"rev-parse","HEAD"),status()) or bounded(live,"archive.json")!=old_bytes:
            raise ValueError("live checkout changed during rehearsal")
        # Detached source SHA and evidence only; no sealed paths, raw digests, or shell.
        return {"year":year,"source":result["base"],"core":graft.PIN,"reviewedVendorVerifier":True,
                "oldCoreMatchesPinnedSnapshot":True,"committedFixture":True,"emptyNetworks":True,
                "offlineRendererTests":True,"liveCheckoutUnchanged":True,"sealedShellExecuted":False,
                "fullWorkflowParityProven":False,"published":False}

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for n in ("source","target","live","preservation","state"): p.add_argument("--"+n,type=Path,required=True)
    p.add_argument("--year",type=int,choices=sorted(graft.YEAR_HEADS),required=True)
    a=p.parse_args()
    try:
        result=proof(a.source,a.target,a.live,a.preservation,a.state,a.year)
    except (OSError,ValueError,KeyError,TypeError,AttributeError,subprocess.SubprocessError,yaml.YAMLError) as exc:
        print(json.dumps({"year":a.year,"verified":False,"published":False,"status":"private-rehearsal-blocked","failureClass":type(exc).__name__}))
        raise SystemExit(2)
    print(json.dumps(result,sort_keys=True))
