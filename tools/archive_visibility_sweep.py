#!/usr/bin/env python3
"""Resume one small existing-record batch per idle dispatcher invocation.

At most once per 30 minutes, publish grouped derived records and refresh the
same local archive. Persist private checkpoint/status; never run chain scans.
"""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import time

INTERVAL=1800
BACKOFF=300


def write(path, value):
    with tempfile.NamedTemporaryFile(mode="w",dir=path.parent,prefix=".visibility-",delete=False) as out:
        json.dump(value,out,sort_keys=True);out.write("\n");out.flush();os.fsync(out.fileno());tmp=out.name
    os.replace(tmp,path)


def call(core,name,args,timeout):
    try:
        p=subprocess.run(["python3","-B",str(core/"tools"/name),*map(str,args)],capture_output=True,check=False,timeout=timeout)
        lines=p.stdout.decode("utf-8","replace").splitlines()
        if not lines:return 1,{"stage":"worker-no-result","reason":"no-result"}
        value=json.loads(lines[-1])
        return p.returncode,value if isinstance(value,dict) else {"stage":"worker-invalid-result","reason":"invalid-result"}
    except subprocess.TimeoutExpired:return 1,{"stage":"worker-timeout","reason":"timeout"}
    except (ValueError,OSError):return 1,{"stage":"worker-invalid-result","reason":"invalid-result"}


def run(core,state):
    meta=state/"archive-visibility-sweep-state.json";pending=state/"archive-visibility-sweep-pending.json"
    now=int(time.time())
    if meta.is_symlink() or pending.is_symlink():raise ValueError("unsafe-sweep-state")
    if pending.exists():return
    saved=json.loads(meta.read_text()) if meta.is_file() else {"lastGroup":now,"lastRefresh":0}
    rc=0
    grouped=now-int(saved.get("lastGroup",now))>=INTERVAL
    results={}
    # Refresh local derived state once initially and after each grouped publish.
    # Back off on an existing transient failure; continue safe classification if
    # the local snapshot is already validated and intact.
    if now-int(saved.get("lastRefresh",0))>=INTERVAL:
        r,s=call(core,"archive_visibility_fastforward.py",[],1000)
        saved["lastRefresh"]=now if r==0 else now-INTERVAL+BACKOFF
        results["refresh"]=s
        if r!=0:
            rc=1
            if json.dumps(s,sort_keys=True)!=saved.get("lastRefreshError"):
                saved["lastRefreshError"]=json.dumps(s,sort_keys=True)
            else:results.pop("refresh",None)
        else:saved.pop("lastRefreshError",None)
    if now>=int(saved.get("nextClassify",0)):
        r,s=call(core,"archive_visibility_classify.py",[core,state],90)
        saved["lastClassify"]=s
        if r:
            if s.get("reason")!=saved.get("lastClassifyError"):results["classification"]=s
            saved["lastClassifyError"]=s.get("reason")
            saved["nextClassify"]=now+BACKOFF;rc=1
        else:
            saved.pop("lastClassifyError",None)
            saved["nextClassify"]=now+(BACKOFF if s.get("examinedThisBatch")==0 else 0)
    if grouped:
        r,s=call(core,"archive_visibility_publish_classified.py",[core,state],300)
        results["publication"]=s;results["classification"]=saved.get("lastClassify")
        if r:
            saved["lastGroup"]=now-INTERVAL+BACKOFF;rc=1
            if s.get("reason")==saved.get("lastPublicationError"):
                results.pop("publication",None);results.pop("classification",None)
            else:saved["lastPublicationError"]=s.get("reason")
        else:
            saved.pop("lastPublicationError",None)
            saved["lastGroup"]=now
            if s.get("stage")=="classified-portal-rows-published":saved["lastRefresh"]=0
            elif s.get("stage")=="no-new-eligible-existing-records" and not (saved.get("lastClassify") or {}).get("examinedThisBatch"):
                results.pop("publication",None);results.pop("classification",None)
    write(meta,saved)
    if results:
        # Only meaningful progress or a changed blocker becomes a committed
        # rolling result; routine classification stays durable in private state.
        if results.keys()=={"refresh"} and results["refresh"].get("stage")=="local-archive-current":return
        write(pending,{"stage":"archive-visibility-sweep","observedAt":now,"exit":rc,**results})


if __name__=="__main__":
    try:run(Path(sys.argv[1]).resolve(strict=True),Path(sys.argv[2]).resolve(strict=True))
    except (OSError,ValueError,subprocess.SubprocessError,KeyError,TypeError):
        sys.exit(1)
