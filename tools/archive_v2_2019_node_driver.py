"""Drive one 2019 Node-parity rehearsal in fresh private state."""
import argparse,json,os,re,subprocess,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_classify_2022 import git,private,require,tree
from archive_v2_2019_node_proof import pin_runtime

OLD="157aa8a77dd4e170f4960529e01a71589c4d027c"
PAGES=".github/workflows/pages.yml"
PAGES_BLOB="61902cee3e7a3ecc3e75f8ce4bd987b154cdd1c7"
ENV={"PATH":"/usr/bin:/bin","LANG":"C.UTF-8","GIT_ALLOW_PROTOCOL":"","GIT_NO_LAZY_FETCH":"1",
     "GIT_OPTIONAL_LOCKS":"0","GIT_TERMINAL_PROMPT":"0","GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_NOSYSTEM":"1"}

def execute(a):
    private(a.state);private(a.old)
    out=a.state.resolve(strict=True)
    old=a.old.resolve(strict=True)
    require(out!=old and not out.is_relative_to(old) and not old.is_relative_to(out),"private-overlap")
    fresh=out/"draft"; fresh.mkdir(mode=0o700)
    proof=out/"proof"; proof.mkdir(mode=0o700)
    code=Path(__file__).resolve().parent
    cli=[sys.executable,"-B","-I"]
    args=[*cli,str(code/"archive_v2_2019_draft.py"),"--archive",str(a.archive),"--core",str(a.core),
          "--state",str(fresh),"--sealed",str(a.sealed)]
    run=subprocess.run(args,env=ENV,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,timeout=1000)
    if run.returncode:
        detail=json.loads(run.stdout)
        label=detail.get("reason","")
        print(json.dumps({"status":"private-node-draft-blocked","reason":label
                          if re.fullmatch("[a-z-]{2,50}",label) else "rehearsal-blocked","published":False}))
        return 2
    j=json.loads((fresh/"draft-identity.json").read_bytes())
    rev=j["tree"]
    require(re.fullmatch("[a-f0-9]{40}",rev) and j["activationReady"] is False,"wrong-draft")
    before=tree(old/"objects",OLD);after=tree(fresh/"objects",rev)
    require(after.get(PAGES)==("100644","blob",PAGES_BLOB) and
            {k for k in before.keys()|after.keys() if before.get(k)!=after.get(k)}=={PAGES},"unexpected-tree-diff")
    print(json.dumps({"status":"private-node-parity-draft","tree":rev,"onlyPagesChanged":True,
                      "previousWriterProofRetained":True,"published":False,"activationReady":False}),flush=True)
    for node in [Path("/usr/bin/node"),Path("/usr/local/bin/node")]:
        try:pin_runtime(node,None);break
        except Exception:continue
    else:
        print('{"status":"trusted-host-node-24-unavailable","published":false,"activationReady":false}')
        return 2
    result=subprocess.run([*cli,str(code/"archive_v2_2019_node_proof.py"),"--draft",str(fresh),"--state",str(proof),
                           "--chisel",str(a.core),"--tree",rev,"--node",str(node)],
                          env=ENV,stderr=subprocess.DEVNULL,timeout=360)
    return 0 if result.returncode==0 else 2

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for k in ("archive","core","state","sealed","old"):p.add_argument("--"+k,type=Path,required=True)
    try:sys.exit(execute(p.parse_args()))
    except Exception as e:
        r={"status":"private-node-parity-blocked","reasonClass":type(e).__name__,"published":False}
        if type(e) is ValueError and re.fullmatch("[a-z-]{2,50}",str(e)):r["reason"]=str(e)
        print(json.dumps(r))
        sys.exit(2)
