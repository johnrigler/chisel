#!/usr/bin/env python3
"""Measure the exact retained 2019 pack, without any GitHub write."""
import argparse
import json
import os
from pathlib import Path
import re
import stat
import struct
import subprocess
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import OLD,FINAL,SHA,commands,inherited_worker,parse,private_state,require
from archive_v2_reconcile_attempt_2019 import checked
from archive_v2_retry_transport_2019 import EXACT

def header(path):
    fd=os.open(path,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
    with os.fdopen(fd,"rb") as f:
        s=os.fstat(f.fileno())
        require(stat.S_ISREG(s.st_mode) and s.st_uid==os.getuid() and s.st_nlink==1 and not s.st_mode&0o077
            and s.st_size>32,"invalid-retained-pack")
        magic,version,count=struct.unpack(">4sII",f.read(12))
        require(magic==b"PACK" and version in {2,3} and 0<count<1000000,"invalid-pack-header")
        return s.st_size,count

def object_sizes(g,count):
    ids=g("rev-list","--objects","--no-object-names",EXACT,"^"+OLD,timeout=100).decode().splitlines()
    require(len(ids)==count and len(set(ids))==count and all(SHA.fullmatch(x) for x in ids),"pack-closure-count-mismatch")
    rows=g("cat-file","--batch-check=%(objectname) %(objecttype) %(objectsize)",
        data=("".join(x+"\n" for x in ids)).encode(),timeout=160).decode().splitlines()
    require(len(rows)==len(ids),"object-metadata-count-mismatch")
    sizes={"blob":[],"tree":[],"commit":[],"tag":[]}
    for oid,row in zip(ids,rows):
        k,t,n=row.split()
        require(k==oid and t in sizes and n.isdecimal(),"invalid-object-metadata")
        sizes[t].append(int(n))
    require(len(sizes["commit"])==1 and not sizes["tag"],"unexpected-candidate-object-classes")
    return {"newBlobCount":len(sizes["blob"]),"newTreeCount":len(sizes["tree"]),
            "largestNewBlobBytes":max(sizes["blob"],default=0),"newBlobBytes":sum(sizes["blob"]),
            "newBlobsOver100MiB":sum(s>100*1024*1024 for s in sizes["blob"])}

def run(dispatch):
    state=private_state(dispatch)
    inherited_worker(state)
    require(checked(state/"archive-v2-2019-exact-transport-retry-v1.started",80).decode().strip()
        =="e836477318f8e01e5f9c17a1460f396468f9ab46","retry-request-mismatch")
    first=private_state(state/"archive-v2-2019-operator-publish-v1")
    retry=private_state(state/"archive-v2-2019-exact-transport-retry-v1")
    trace=[parse(x) for x in checked(retry/"retry-status.jsonl",5000).splitlines()]
    require(trace==[{"event":"private-pack-validation","candidate":EXACT}],"unexpected-retry-last-phase")
    op=private_state(first/"activation")
    scratch=private_state(op/"public-push-scratch")
    g=commands(scratch)
    require(g("show","-s","--format=%P %T",EXACT).decode().strip()==f"{OLD} {FINAL}","retained-candidate-drift")
    size,count=header(retry/"tested-candidate.pack")
    out={"status":"2019-exact-pack-measured","annualCandidate":EXACT,"packBytes":size,
         "packObjects":count,"overPriorLocalGuard":size>=64*1024*1024,
         "belowGitHubPushLimit":size<2*1024*1024*1024,"annualMutation":False}
    try:out.update(object_sizes(g,count))
    except (subprocess.SubprocessError,OSError,ValueError) as e:
        out["objectInventoryError"]=str(e) if type(e) is ValueError and re.fullmatch("[a-z-]{2,60}",str(e)) else type(e).__name__
    return out

if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("--dispatch-state",type=Path,required=True)
    try:print(json.dumps(run(p.parse_args().dispatch_state),sort_keys=True),flush=True)
    except (subprocess.SubprocessError,OSError,ValueError,KeyError,TypeError,struct.error) as e:
        print(json.dumps({"status":"2019-pack-measurement-unverified","reason":type(e).__name__,
            "annualMutation":False},sort_keys=True),flush=True)
        raise SystemExit(2)
