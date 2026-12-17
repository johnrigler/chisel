#!/usr/bin/env python3
"""Rehearse current 2026 public custody privately and take a fresh preservation seal."""
import argparse
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import ROOT, commands, gh, inherited_worker, parse, private_state, public_tip, require
from archive_v2_guard_2019 import PRIOR, locks, offline
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_observe_queue_2019 import snapshot as queue_snapshot
from archive_v2_publish_owner_ssh_2019 import queue_guard
from archive_v2_prepare import catalog, build_plan, ensure_commit, metadata_reader, tree_entries, write_plan
from archive_v2_stage import edit_tree, staged_tree, load_plan, decode_bsv_anchor
from archive_v2_preserve import capture, snapshot, digest

PUBLIC="ea6da46ae3a8a4a3d70eae99c3f8fb635d749520"
PROOF="4c2e527de5732200d6f751b85721587e9d1ca948"
YEAR=2026
CURRENT={**PRIOR,2019:"fcdf1a229bb19e0b6a606aad0335eca4c9f04dd4",2022:"3cb2fde72887810ff55ad7334c4de3a4ef5a88eb"}
REPO="johnrigler/chisel_2026"
ALLOWED_URL=f"https://github.com/{REPO}.git"

def overlay_inventory(repos):
    found=set()
    for repo in repos:
        try:
            value=commands(repo)("rev-parse","--verify","4829f441^{commit}").decode().strip()
        except subprocess.CalledProcessError:
            continue
        require(re.fullmatch("4829f441[0-9a-f]{32}",value),"overlay-object-identity")
        found.add(value)
    require(len(found)<2,"ambiguous-reviewed-overlay")
    return next(iter(found),None)

def sqlite_inventory(root):
    # Inspection only. Do not follow, read, copy, or change an alias. FileProxy
    # consumes the canonical sibling catalog; activation remains blocked until
    # ownership, canonical database and consistent snapshot are verified.
    sibling=root.parent/"chisel_2026_transactions.sqlite3"
    scan={"archive-root":root/"transactions.sqlite3",
          "archive-data":root/"data/transactions.sqlite3","mount-sibling":sibling}
    inventory={}
    for role,base in scan.items():
        if not base.parent.is_dir():
            continue
        if base.parent.resolve(strict=True)!=base.parent:
            inventory[role]={"parent":"alias-not-followed"}
            continue
        for suffix in ("","-wal","-shm"):
            p=base.with_name(base.name+suffix)
            if not os.path.lexists(p):
                continue
            meta=p.lstat()
            kind="regular" if stat.S_ISREG(meta.st_mode) else "unsupported"
            if stat.S_ISLNK(meta.st_mode):
                target=os.readlink(p)
                lexical=Path(os.path.abspath(p.parent/target))
                expected=sibling.with_name(sibling.name+suffix)
                kind="known-sibling-alias" if lexical==expected and p!=expected else "unverified-alias"
            row={"kind":kind}
            if kind=="regular":row["bytes"]=meta.st_size
            inventory.setdefault(role,{})[(suffix or "-db")[1:]]=row
    rows=inventory.get("mount-sibling",{})
    sibling_db=rows.get("db",{}).get("kind")=="regular" and all(
        isinstance(row,dict) and row.get("kind")=="regular" for row in rows.values())
    return {"sqliteInventory":inventory,"sqliteSnapshotIncluded":False,
            "canonicalSiblingRegular":sibling_db,"databaseActivationBlocked":True}

def run(a):
    root=private_state(a.dispatch_state);state=private_state(a.state);core=a.core.resolve(strict=True)
    require(not any(state.iterdir()),"nonempty-stage")
    worker=inherited_worker(root)
    src=(ROOT/"chisel_2026").resolve(strict=True)
    require(commands(core)("rev-parse","HEAD:debug/archive-v2-2022-bsv-only-production-publish-v1.ts").strip().decode()==PROOF,
        "missing-exact-previous-annual-terminal")
    control=private_state(Path.home().resolve()/".config/fileproxy")
    live=(ROOT/"fileProxy/fp.py").resolve(strict=True)
    repo=parse(gh("repos/"+REPO))
    require(repo.get("full_name")==REPO and repo.get("private") is False and repo.get("default_branch")=="main","annual-identity")
    prev=parse(gh("repos/johnrigler/chisel_2022/actions/runs/50037532793"))
    require(prev.get("head_sha")==CURRENT[2022] and prev.get("conclusion")=="success","previous-deployment-drift")
    # The alternate is used only for this disposable staging inspection. Its
    # private object store is forbidden as an alternate of a publish candidate.
    objects=Path(commands(src)("rev-parse","--path-format=absolute","--git-path","objects").decode().strip())
    require(objects.is_dir() and objects.resolve(strict=True)==objects and objects==src/".git/objects"
        and "\n" not in str(objects),"unexpected-source-object-store")
    cl=state/"private-git-stage";cl.mkdir(mode=0o700)
    g=commands(cl)
    g("init","--quiet","--template=")
    (cl/".git/objects/info/alternates").write_text(str(objects)+"\n")
    g("remote","add","origin",ALLOWED_URL)
    with locks(control):
        base,_,bad=queue_snapshot(control)
        require(len(base)==3 and not bad,"queue-start-not-stable")
        def runtime():
            require(inherited_worker(root)==worker and offline() and not any(writer_inventory(live,0).values()),
                "archive-runtime-fence-lost")
            queue_guard(control,base)
            require(all(public_tip((ROOT/f"chisel_{y}").resolve(strict=True),y)==head for y,head in CURRENT.items()),
                "prior-live-ref-drift")
            require(public_tip(src,YEAR)==PUBLIC,"2026-public-main-advanced")
        runtime()
        before=snapshot(src)
        ensure_commit(cl,YEAR,PUBLIC)
        local=before[0]
        ahead,behind=map(int,g("rev-list","--left-right","--count",local+"..."+PUBLIC,timeout=100).decode().split())
        common=g("merge-base",local,PUBLIC).decode().strip()
        require(re.fullmatch("[0-9a-f]{40}",common),"no-reviewed-common-base")
        seal=capture(src,state,local,common if ahead else None)
        require(snapshot(src)==before and seal["savedFiles"]==len(before[4]),"local-source-changed")
        path=state/"chisel_2026/manifest.json"
        manifest=parse(path.read_bytes())
        require(digest(path)==seal["manifestSha256"] and all(digest(path.parent/name)==h for
            name,h in manifest["artifactDigests"].items()),"preservation-found-drift")
        inventory=sqlite_inventory(src)
        report=dict(status="2026-preliminary-preservation-verified",year=YEAR,publicRevision=PUBLIC,
                    localRevision=local,localOnlyCommits=ahead,publicOnlyCommits=behind,
                    savedFiles=seal["savedFiles"],manifestSha256=seal["manifestSha256"],published=False,**inventory)
        print(json.dumps(report,sort_keys=True),flush=True)
        # Use only public Git-tree paths, with the existing read-only catalog
        # lookup as a height fallback. No private path or record data is logged.
        first_catalog,lookup=catalog(src) if inventory["canonicalSiblingRegular"] else ({"present":False},{})
        require("error" not in first_catalog,"catalog-read-failed")
        entries=tree_entries(cl,PUBLIC)
        plan=build_plan(entries,lookup,metadata_reader(cl))
        plan.update(schema="chisel-archive-v2-relocation-plan-v1",year=YEAR,publicRevision=PUBLIC,
                    localRevision=local,stable=True,checkoutReady=False)
        plans=state/"plans";plans.mkdir(mode=0o700)
        plan_hash=write_plan(plans,YEAR,plan)
        # Reload the exact saved planner output through the established verifier.
        plan=load_plan(plans,YEAR,dict(planSha256=plan_hash,publicRevision=PUBLIC))
        if plan["issues"]:
            print(json.dumps({"status":"2026-public-custody-has-blockers","counts":{k:len(v) for k,v in plan["issues"].items()},
                 "planSha256":plan_hash,"published":False},sort_keys=True),flush=True)
            return 2
        expected,removed,added,converted=edit_tree(YEAR,entries,plan,lambda row:decode_bsv_anchor(cl,row))
        tree,tree_hash=staged_tree(cl,PUBLIC,entries,expected,removed,added,state)
        second_catalog,lookup2=catalog(src) if inventory["canonicalSiblingRegular"] else ({"present":False},{})
        require(sqlite_inventory(src)==inventory and second_catalog==first_catalog and lookup==lookup2,"catalog-changed-during-stage")
        runtime()
        require(snapshot(src)==before and digest(path)==seal["manifestSha256"],"local-source-changed-after-stage")
        info=dict(status="2026-current-public-custody-staged-private",year=YEAR,publicRevision=PUBLIC,tree=tree,
            treeManifestSha256=tree_hash,planSha256=plan_hash,canonicalDestinations=len(added),retiredPaths=len(removed),
            publicTreeEntries=len(entries),localPreservationSha256=seal["manifestSha256"],published=False,
            activationReady=False,sharedOverlayObjectInCurrentStores=overlay_inventory((src,core)),
            readersWritersVerified=False,workflowMutation=False)
        (state/"stage-identity.json").write_text(json.dumps(info,sort_keys=True)+"\n")
        print(json.dumps(info,sort_keys=True),flush=True)
        return 0

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for arg in ("state","dispatch-state","core"):p.add_argument("--"+arg,type=Path,required=True)
    try:raise SystemExit(run(p.parse_args()))
    except (ValueError,OSError,TypeError,KeyError,AttributeError,subprocess.SubprocessError) as e:
        reason=str(e) if type(e) is ValueError and re.fullmatch("[a-z0-9-]{2,75}",str(e)) else type(e).__name__
        print(json.dumps(dict(status="2026-preflight-held",reason=reason,published=False),sort_keys=True),flush=True)
        raise SystemExit(2)
