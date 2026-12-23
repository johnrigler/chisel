#!/usr/bin/env python3
"""Publish explicitly queued Mogwai shares into verified private Daisy.

Run only from the existing idle dispatcher. No public FileProxy root, no
arbitrary destinations, and no contents/receipt identifiers in public logs.
Existing private GitHub authentication is used via gh; no token is read.
"""
import argparse
import base64
from datetime import datetime,timezone,timedelta
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import tempfile
import sys
from urllib.parse import quote

ROOT="johnrigler/daisy_2026"
REPO_ID=1416448192
LIMIT=256*1024
BATCH=4
ID=re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}")
SHA=re.compile(r"[a-f0-9]{40}")
STAMP=re.compile(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z")

class ShareError(ValueError):pass
class TransientShareError(ShareError):pass
class BlockedShareError(ShareError):pass


def private_dir(p,create=False):
    if create:p.mkdir(mode=0o700,parents=False,exist_ok=True)
    st=p.lstat()
    if not stat.S_ISDIR(st.st_mode) or st.st_uid!=os.getuid() or st.st_mode&0o077:raise BlockedShareError("unsafe-private-directory")
    return p


def read_private(p,max_size=LIMIT):
    fd=os.open(p,os.O_RDONLY|os.O_NOFOLLOW)
    with os.fdopen(fd,"rb") as f:
        st=os.fstat(f.fileno())
        if not stat.S_ISREG(st.st_mode) or st.st_uid!=os.getuid() or st.st_mode&0o077 or st.st_size>max_size:raise BlockedShareError("unsafe-private-file")
        data=f.read(max_size+1)
        check=os.fstat(f.fileno())
        if len(data)>max_size or len(data)!=st.st_size or check.st_mtime_ns!=st.st_mtime_ns:raise BlockedShareError("private-file-changed")
    return data


def strict_json(data):
    def pairs(items):
        out=dict(items)
        if len(out)!=len(items):raise BlockedShareError("duplicate-json-key")
        return out
    return json.loads(data,object_pairs_hook=pairs,parse_constant=lambda _: (_ for _ in ()).throw(BlockedShareError("invalid-json-number")))


def receive(data,id_):
    if len(data)>LIMIT:raise BlockedShareError("receipt-too-large")
    try:value=strict_json(data)
    except (ValueError,UnicodeError):raise BlockedShareError("invalid-share-json")
    if not isinstance(value,dict) or set(value)!={"schema","id","receivedAt","fields"} or value["schema"]!="mogwai-share-v1" or value["id"]!=id_ or not ID.fullmatch(id_) or not isinstance(value["receivedAt"],str) or not STAMP.fullmatch(value["receivedAt"]):
        raise BlockedShareError("invalid-share-receipt")
    try:timestamp=datetime.fromisoformat(value["receivedAt"].replace("Z","+00:00"))
    except ValueError:raise BlockedShareError("invalid-share-time")
    # The current authorized private repository is explicitly pinned. Never
    # infer that another year's similarly named repository is private.
    if timestamp.isocalendar().year!=2026:raise BlockedShareError("unsupported-private-daisy-year")
    stamp=re.sub(r"[-:.]","",value["receivedAt"])
    path=f"{timestamp.isocalendar().week:02d}/mogwai/inbox/share-{stamp}-{id_}.json"
    canonical=(json.dumps(value,ensure_ascii=False,sort_keys=True,indent=2,allow_nan=False)+"\n").encode("utf-8")
    if data!=canonical:raise BlockedShareError("noncanonical-spool-receipt")
    return path,hashlib.sha256(data).hexdigest()


def gh_api(endpoint,method="GET",payload=None):
    result=subprocess.run(["gh","api","--hostname","github.com","--method",method,endpoint]+(["--input","-"] if payload is not None else []),
        input=json.dumps(payload,separators=(",",":")).encode() if payload is not None else None,capture_output=True,timeout=35,check=False)
    if result.returncode:
        # stderr may contain private paths/token diagnostics; do not print it.
        if method=="GET" and b"HTTP 404" in result.stderr:return None
        raise TransientShareError("github-request-failed")
    return json.loads(result.stdout)


def verify_private(api=gh_api):
    user=api("user")
    repo=api("repos/"+ROOT)
    if not isinstance(user,dict) or user.get("login")!="johnrigler" or not isinstance(repo,dict) or repo.get("id")!=REPO_ID or repo.get("full_name")!=ROOT or repo.get("private") is not True or repo.get("visibility")!="private" or repo.get("default_branch")!="main" or repo.get("permissions",{}).get("push") is not True:
        raise BlockedShareError("private-daisy-access-not-verified")
    return True


def entry_bytes(entry):
    if not isinstance(entry,dict) or entry.get("type")!="file" or entry.get("encoding")!="base64" or not isinstance(entry.get("content"),str):raise BlockedShareError("daisy-existing-invalid")
    try:return base64.b64decode("".join(entry["content"].split()),validate=True)
    except ValueError:raise BlockedShareError("daisy-existing-invalid")


def publish(path,data,api=gh_api):
    verify_private(api)
    endpoint="repos/"+ROOT+"/contents/"+quote(path,safe="/")
    existing=api(endpoint+"?ref=main")
    if existing is not None:
        if entry_bytes(existing)!=data:raise BlockedShareError("daisy-path-conflict")
        history=api("repos/"+ROOT+"/commits?sha=main&per_page=1&path="+quote(path,safe=""))
        commit=history[0].get("sha") if isinstance(history,list) and history and isinstance(history[0],dict) else None
        if not isinstance(commit,str) or not SHA.fullmatch(commit):raise TransientShareError("daisy-existing-commit-unverified")
        return commit,True
    payload={"message":"Save explicitly shared Mogwai item","branch":"main","content":base64.b64encode(data).decode("ascii")}
    result=api(endpoint,method="PUT",payload=payload)
    commit=result.get("commit",{}).get("sha") if isinstance(result,dict) else None
    oid=hashlib.sha1(f"blob {len(data)}\0".encode()+data).hexdigest()
    if not isinstance(commit,str) or not SHA.fullmatch(commit) or result.get("content",{}).get("sha")!=oid:
        raise TransientShareError("daisy-created-commit-unverified")
    check=api(endpoint+"?ref=main")
    if check is None or entry_bytes(check)!=data:raise TransientShareError("daisy-created-readback-unverified")
    return commit,False


def status_write(directory,id_,value):
    with tempfile.NamedTemporaryFile(mode="w",dir=directory,prefix=".status-",delete=False) as f:
        os.fchmod(f.fileno(),0o600);json.dump(value,f,ensure_ascii=False,sort_keys=True,indent=2);f.write("\n");f.flush();os.fsync(f.fileno());temp=Path(f.name)
    os.replace(temp,directory/(id_+".json"))


def run(private,api=gh_api,now=None):
    now=now or datetime.now(timezone.utc)
    queue=private/"mogwai-share-inbox"
    if not queue.exists():return {"stage":"mogwai-daisy-idle","processed":0}
    private_dir(private);private_dir(queue)
    results=private_dir(private/"mogwai-share-results",create=True)
    counts={"processed":0,"published":0,"alreadyPublished":0,"retrying":0,"blocked":0}
    # A verified explicit receipt is the sole write authorization. Never parse
    # its fields as requests, and don't execute text, URLs or embedded code.
    for source in sorted(queue.iterdir(),key=lambda p:p.name):
        id_=source.stem
        if source.suffix!=".json" or not ID.fullmatch(id_):continue
        status=results/source.name
        saved={}
        if status.exists() or status.is_symlink():
            try:saved=strict_json(read_private(status,8192))
            except (OSError,ValueError):continue
            if not isinstance(saved,dict):continue
            if saved.get("status") in ("published","blocked"):continue
            if saved.get("retryAfter") and datetime.fromisoformat(saved["retryAfter"])>now:continue
        counts["processed"]+=1
        info={"schema":"mogwai-share-status-v1","receiptId":id_,"updatedAt":now.isoformat()}
        try:
            data=read_private(source);path,digest=receive(data,id_)
            info.update(archiveYear=2026,archivePath=path,sha256=digest)
            commit,duplicate=publish(path,data,api)
            info.update(status="published",commit=commit)
            counts["alreadyPublished" if duplicate else "published"]+=1
        except BlockedShareError as e:
            info.update(status="blocked",reason=str(e));counts["blocked"]+=1
        except (TransientShareError,subprocess.SubprocessError,OSError,KeyError,TypeError,ValueError) as e:
            attempts=min(8,int(saved.get("attempts",0))+1)
            reason=str(e) if isinstance(e,TransientShareError) else "publication-unavailable"
            info.update(status="retrying",reason=reason,attempts=attempts,retryAfter=(now+timedelta(seconds=min(3600,300*2**(attempts-1)))).isoformat())
            counts["retrying"]+=1
        status_write(results,id_,info)
        if counts["processed"]>=BATCH:break
    return {"stage":"mogwai-daisy-share-publish",**counts}


def verify_runtime_storage():
    private=Path.home()/".config/fileproxy"
    private_dir(private)
    fp=(Path.home()/"mnt/fileProxy").resolve(strict=True)
    sys.path.insert(0,str(fp))
    from fileproxy.core import load_config,roots_from
    roots=roots_from(load_config())
    for root in roots.values():
        root=root.resolve()
        if root==private or root in private.parents or private in root.parents:
            raise BlockedShareError("share-storage-overlaps-advertised-root")
    return private


if __name__=="__main__":
    parser=argparse.ArgumentParser();parser.add_argument("--preflight",action="store_true");args=parser.parse_args()
    try:
        if args.preflight:
            verify_private();verify_runtime_storage();print(json.dumps({"stage":"private-daisy-share-target-verified","privateRepoVerified":True,"pushPermission":True,"privateStorageDisjoint":True,"archiveYear":2026}))
        else:
            private=Path.home()/".config/fileproxy"
            if not (private/"mogwai-share-inbox").exists():print(json.dumps({"stage":"mogwai-daisy-idle","processed":0}))
            else:print(json.dumps(run(verify_runtime_storage()),sort_keys=True))
    except (ShareError,ValueError,OSError,subprocess.SubprocessError,KeyError,TypeError):
        print(json.dumps({"stage":"mogwai-daisy-share-blocked","reason":"private-daisy-access-or-storage-unavailable"}))
        raise SystemExit(1)
