#!/usr/bin/env python3
"""2026 public-only publication package and read-only local writer inventory."""
import argparse
from collections import Counter
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT,STATUSES,commands,gh,inherited_worker,parse,private_state,public_tip,require
from archive_v2_guard_2019 import locks,offline
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard
from archive_v2_preserve import digest
from archive_v2_private_assembly_2026 import PUBLIC,CURRENT,STAGE,PLAN,DB,SEAL,VENDOR,SCOPE,DERIVED,byte_map

FINAL="bc80e9b34a32947628aca08acec7079a8ae45327"
TREE="1da333dd88493ba764e3149ffb3415c705fd9920"
RECEIPT="e93f04e0e764330d2b5a62a31ddc2d03c4cc7a98"
REPO="johnrigler/chisel_2026"
WRITERS={449390941:".github/workflows/archive-indexes.yml",451865713:".github/workflows/bsv-ingest.yml",
         447892137:".github/workflows/mvc-ingest.yml",451777032:".github/workflows/thunderword-ingest.yml"}
HEX=re.compile(r"[0-9a-f]{40}")
LABELS={b"dispatch.sh":"chisel-dispatcher",b"fp.py":"fileproxy-cli",b"mvc_skulker.py":"mvc-skulker",
        b"bsv_skulker.py":"bsv-skulker",b"run_mvc_local.py":"mvc-annual",b"run_bsv_local.py":"bsv-annual",
        b"bsv_forward.py":"bsv-annual",b"run_utxo_local.py":"utxo-annual",b"utxo_ingest.py":"utxo-annual",
        b"run_thunderword_local.py":"bitcoin-thunderword",b"thunderword_scan.py":"bitcoin-thunderword",
        b"archive-build-job.py":"archive-build",b"polygon-maintenance.sh":"polygon-maintenance",
        b"address-scan.sh":"mogwai-address-scan",b"publish-files.sh":"mogwai-publisher",
        b"archive_browse.py":"archive-render",b"publish_archive.py":"archive-publisher",
        b"archive_weekly.py":"archive-catalog",b"refresh_archive_indexes.py":"archive-catalog",
        b"xec_communication_probe.py":"xec-probe"}

def classify(raw):
    # Inspect only known patterns, never return command lines or paths.
    out={label for token,label in LABELS.items() if re.search(
        br"(?:^|[ /\t\"'\0])"+re.escape(token)+br"(?:$|[ \t\"';\0])",raw)}
    if re.search(br"c\.(?:bsv|mvc|xec|utxo|thunderword|archive)\b",raw):
        out.add("chisel-shell-writer")
    if b"chisel_2026" in raw and not out:
        out.add("unclassified-2026")
    return out

def local_inventory(exact_service_pid=None):
    if exact_service_pid is not None and (type(exact_service_pid) is not int or exact_service_pid<=1):
        raise ValueError("invalid-exact-service-pid")
    cron=subprocess.run(["crontab","-l"],capture_output=True,timeout=7,check=False)
    known=cron.returncode==0 or (cron.returncode==1 and b"no crontab" in cron.stderr.lower())
    jobs=Counter()
    for raw in cron.stdout.splitlines():
        if raw.strip() and not raw.lstrip().startswith(b"#"):
            jobs.update(classify(raw))
    procs=Counter()
    for proc in Path("/proc").iterdir():
        if not proc.name.isdecimal() or int(proc.name) in (os.getpid(),exact_service_pid):continue
        try:
            if proc.stat().st_uid!=os.getuid():continue
            args=(proc/"cmdline").read_bytes()[:32768]
        except (FileNotFoundError,ProcessLookupError,PermissionError):continue
        procs.update(classify(args))
    timers={}
    for scope,flags in (("system",[]),("user",["--user"])):
        t=subprocess.run(["systemctl",*flags,"list-timers","--all","--no-pager","--no-legend","--plain"],
                         capture_output=True,timeout=8,check=False)
        matches=0;unknown=0
        if t.returncode==0:
            for line in t.stdout.splitlines():
                q=line.lower()
                if any(x in q for x in (b"fileproxy",b"chisel",b"mogwai",b"skulker")):
                    matches+=1
                    if not classify(q):unknown+=1
        timers[scope]={"available":t.returncode==0,"ecosystemTimerCount":matches,"unclassifiedTimerCount":unknown}
    return {"operatorCronReadable":known,"scheduledClasses":dict(jobs),"runningClasses":dict(procs),"timers":timers}

def ci_state():
    result=[]
    for n,p in WRITERS.items():
        ep=f"repos/{REPO}/actions/workflows/{n}"
        row=parse(gh(ep))
        require(row.get("id")==n and row.get("path")==p and row.get("state")=="active","writer-identity-or-state-drift")
        count=sum(parse(gh(ep+"/runs?per_page=1&status="+s))["total_count"] for s in STATUSES)
        result.append(dict(id=n,state=row["state"],nonterminal=count))
    return result

def package(a):
    state=private_state(a.state);root=private_state(a.dispatch_state);core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"nonempty-public-closure-state")
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-2026-private-standalone-assembly-v1.ts").strip().decode()==RECEIPT,
        "assembly-terminal-not-pinned")
    assembly=private_state(root/"archive-v2-2026-private-standalone-assembly-v1")
    custody=private_state(root/"archive-v2-2026-current-private-preflight-v2")
    g=commands(assembly/"chisel_2026")
    proof=parse((assembly/"candidate-identity.json").read_bytes())
    require(proof.get("candidate")==FINAL and proof.get("tree")==TREE and proof.get("publicBase")==PUBLIC
        and proof.get("custodyStage")==STAGE and proof.get("vendorTree")==VENDOR and proof.get("published") is False,
        "candidate-receipt-drift")
    require(digest(custody/"plans/2026.json")==PLAN and digest(custody/"chisel_2026/manifest.json")==SEAL
        and digest(private_state(root/"archive-v2-2026-private-sqlite-backup-v1")/"annual-2026.sqlite3")==DB,
        "private-input-identity-drift")
    plan=parse((custody/"plans/2026.json").read_bytes())
    require(not plan.get("issues") and len(plan["groups"])==87068,"custody-plan-drift")
    worker=inherited_worker(root);control=private_state(Path.home().resolve()/".config/fileproxy")
    source=(ROOT/"chisel_2026").resolve(strict=True)
    live=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    with locks(control):
        baseline,_,bad=queue_snapshot(control)
        require(len(baseline)==3 and not bad,"unstable-fileproxy-queue")
        def guard():
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(live,0).values()),"runtime-fence-lost")
            queue_guard(control,baseline)
            require(public_tip(source,2026)==PUBLIC and all(public_tip((ROOT/f"chisel_{y}").resolve(strict=True),y)==ref
                for y,ref in CURRENT.items()),"public-annual-ref-drift")
        guard()
        workflow=ci_state()
        local=local_inventory()
        print(json.dumps(dict(status="2026-writer-inventory-read-only",productionMutation=False,workflow=workflow,local=local),
                         sort_keys=True),flush=True)
        out=state/"public-only"
        env={**os.environ,"GIT_CONFIG_GLOBAL":"/dev/null","GIT_CONFIG_NOSYSTEM":"1","GIT_TERMINAL_PROMPT":"0",
             "GIT_NO_LAZY_FETCH":"1","GIT_ALLOW_PROTOCOL":"https","GIT_OPTIONAL_LOCKS":"0"}
        p=subprocess.run(["git","-c","credential.helper=","clone","--quiet","--depth=1","--filter=blob:none",
            "--no-checkout","--single-branch","--branch","main",f"https://github.com/{REPO}.git",str(out)],
            capture_output=True,env=env,timeout=210,check=False)
        require(p.returncode==0 and out.resolve(strict=True)==out,"public-parent-filtered-fetch-failed")
        pub=commands(out)
        require(pub("rev-parse","HEAD","refs/remotes/origin/main").decode().split()==[PUBLIC,PUBLIC]
                and pub("remote","get-url","origin").decode().strip()==f"https://github.com/{REPO}.git"
                and not os.path.lexists(out/".git/objects/info/alternates"),"public-parent-not-isolated")
        require(g("show","-s","--format=%P %T",FINAL).decode().strip()==f"{PUBLIC} {TREE}","final-identity")
        before=byte_map(pub,PUBLIC)
        after=byte_map(g,FINAL)
        staged=byte_map(g,STAGE)
        require(g("rev-parse",FINAL+":core").strip().decode()==VENDOR,"candidate-vendor-drift")
        for dest,sources in plan["groups"].items():
            require(after.get(dest)==staged.get(dest) and after[dest][1]=="blob" and
                all(before.get(src)==(mode,"blob",oid) and after[dest]==(mode,"blob",oid)
                    for src,mode,oid in sources),"custody-not-derived-from-public-parent")
        require(not any(x.startswith(("data/transactions/","ecash/")) for x in after),"parallel-legacy-custody")
        allowed=set(SCOPE)|{"archive-layout.json"}
        scope=lambda name:name in allowed or DERIVED.fullmatch(name) or name.startswith("core/")
        diff={name for name in after.keys()|staged.keys() if after.get(name)!=staged.get(name)}
        require(all(scope(n) for n in diff) and diff,"post-custody-delta-scope")
        public_blobs={v[2] for v in before.values() if v[1]=="blob"}
        allow_new_blobs={v[2] for n,v in after.items() if v[1]=="blob" and scope(n)}
        ids=g("rev-list","--objects","--no-object-names",FINAL,"^"+PUBLIC,timeout=150).decode().splitlines()
        require(0<len(ids)<45000 and len(set(ids))==len(ids) and all(HEX.fullmatch(i) for i in ids),"closure-object-list")
        inp=("\n".join(ids)+"\n").encode()
        rows=g("cat-file","--batch-check=%(objectname) %(objecttype) %(objectsize)",data=inp,timeout=100).decode().splitlines()
        require(len(rows)==len(ids),"closure-object-inventory")
        largest=0; commits=[]
        for oid,row in zip(ids,rows):
            m=re.fullmatch(r"([a-f0-9]{40}) (blob|tree|commit) ([0-9]+)",row)
            require(m and m[1]==oid,"closure-object-record")
            if m[2]=="blob":
                require(oid in public_blobs or oid in allow_new_blobs,"unreviewed-new-blob")
                largest=max(largest,int(m[3]))
            if m[2]=="commit":commits.append(oid)
        require(commits==[FINAL] and largest<100*1024**2,"new-object-bound")
        pack=state/"exact-public-delta.pack"
        packed=g("pack-objects","--stdout","--no-reuse-object","--no-reuse-delta",data=inp,timeout=180)
        require(0<len(packed)<128*1024**2 and packed[:4]==b"PACK","new-pack-bound")
        pack.write_bytes(packed)
        require(pack.stat().st_mode&0o077==0,"private-pack-mode")
        packid=g("index-pack","--strict",str(pack),timeout=160).strip().decode()
        require(HEX.fullmatch(packid),"pack-index-hash")
        contents=g("verify-pack","-v",str(pack.with_suffix(".idx")),timeout=130).decode().splitlines()
        packed_ids=[r.split()[0] for r in contents if re.match("[0-9a-f]{40} (commit|tree|blob) ",r)]
        require(len(packed_ids)==len(ids) and set(packed_ids)==set(ids),"explicit-pack-closure-drift")
        pub("index-pack","--stdin",data=packed,timeout=160)
        require(pub("show","-s","--format=%P %T",FINAL).decode().strip()==f"{PUBLIC} {TREE}"
                and byte_map(pub,FINAL)==after and not os.path.lexists(out/".git/objects/info/alternates"),"independent-public-tree-proof")
        scratch_ids=pub("rev-list","--objects","--no-object-names","--missing=print",FINAL,"^"+PUBLIC,timeout=100).decode().splitlines()
        require(len(scratch_ids)==len(ids) and set(scratch_ids)==set(ids),"independent-public-object-closure-proof")
        guard()
        result=dict(status="2026-isolated-public-closure-ready-no-mutation",candidate=FINAL,tree=TREE,publicBase=PUBLIC,
                    packSha256=digest(pack),packBytes=len(packed),newObjects=len(ids),largestNewBlob=largest,
                    productionMutation=False,privateAlternateCount=0,organizationalFenceVerified=False,sourceDataPublished=False)
        (state/"publication-identity.json").write_text(json.dumps(result,sort_keys=True)+"\n")
        return result

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for a in ("state","dispatch-state","core"):p.add_argument("--"+a,type=Path,required=True)
    try:print(json.dumps(package(p.parse_args()),sort_keys=True),flush=True)
    except (ValueError,OSError,TypeError,KeyError,AttributeError,subprocess.SubprocessError) as e:
        reason=str(e) if type(e) is ValueError and re.fullmatch(r"[a-z0-9-]{2,75}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="2026-public-closure-held",reason=reason,productionMutation=False),sort_keys=True),flush=True)
        raise SystemExit(2)
