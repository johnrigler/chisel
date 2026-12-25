#!/usr/bin/env bash
set -euo pipefail
umask 077
[[ $# == 2 ]] || exit 2
state=$1 target=$2
[[ "$target" == ba64045218eb494925368e23481918d7274b6d03 ]] || exit 2
blocked(){ printf 'blocked: %s\n' "$1"; exit 1; }
say(){ printf '%s\n' "$*"; }
version(){
    local url=$1
    curl -fsS --connect-timeout 2 --max-time 4 "$url" 2>/dev/null | python3 -c '
import json,re,sys
try:
 d=json.load(sys.stdin); v=d.get("fileProxyVersion",d.get("version"))
 if d.get("ok") is True and isinstance(v,str) and re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+",v):
  print(v)
except (ValueError, TypeError): pass'
}
share_health(){
    local base=$1
    curl -fsS --connect-timeout 2 --max-time 8 "$base/v1/health" 2>/dev/null | python3 -c '
import json,sys
d=json.load(sys.stdin)
if d.get("ok") is not True or d.get("fileProxyVersion")!="1.0.38" or d.get("capabilities",{}).get("mogwaiShareInbox") is not True or d.get("capabilities",{}).get("mediaVault") is not True or d.get("capabilities",{}).get("mogwaiShareStatus") is not True or d.get("capabilities",{}).get("mogwaiMailHeaders") is not True:sys.exit(1)
print(json.dumps({"stage":"authenticated-share-and-media-routes-advertised","version":d["fileProxyVersion"]}))'
}
remote_probe(){
    (cd "$fp" && python3 -B - <<'PYREMOTE'
import json
import socket
import urllib.request
from urllib.error import HTTPError
from fileproxy.core import load_config
from fileproxy.mogwai_share_inbox import dedicated_token
from fileproxy.server import chisel
token=dedicated_token(load_config(), chisel.ALLOWED_SOURCE_ROOTS)
if not token: raise SystemExit(1)
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs): return None
opener=urllib.request.build_opener(NoRedirect)
def request(base,path,body,auth=True):
    req=urllib.request.Request(base+path,data=body,headers={"Content-Type":"application/json",**({"Authorization":"Bearer "+token} if auth else {})},method="POST")
    with opener.open(req,timeout=8) as response:
        return response.status,json.load(response)
# Reuse the already committed synthetic test only. No new share is submitted.
import hashlib
payload={"schema":"mogwai-share-v1","id":"e8d61187-dffe-4cc9-83be-d139d8c884fa","receivedAt":"2026-12-24T22:51:52.000Z","fields":{"source":"remote-services-self-test","synthetic":True,"share_url":"https://github.com/johnrigler/mogwai","text":"Synthetic bridge validation; not a genuine Bada or user share."}}
proof=hashlib.sha256((json.dumps(payload,ensure_ascii=False,sort_keys=True,indent=2,allow_nan=False)+"\n").encode()).hexdigest()
body=json.dumps({"id":payload["id"],"receiptProof":proof}).encode()
expected="52/mogwai/inbox/share-20261224T225152000Z-"+payload["id"]+".json"
for base in ("http://127.0.0.1:47799","https://rigler.org/fileproxy"):
    route="/v1/mogwai-share/status"
    try: request(base,route,body,False)
    except HTTPError as exc:
        if exc.code!=403: raise SystemExit(1)
    else: raise SystemExit(1)
    try: request(base,route,json.dumps({"id":payload["id"],"receiptProof":"0"*64}).encode())
    except HTTPError as exc:
        if exc.code!=404: raise SystemExit(1)
    else: raise SystemExit(1)
    status,result=request(base,route,body)
    if status!=200 or result.get("ok") is not True or result.get("status")!="published" or result.get("archivePath")!=expected or result.get("commit")!="6bb3a654893363444b2d3fb9da08e035b8e7fe8f" or result.get("url")!="https://github.com/johnrigler/daisy_2026/blob/6bb3a654893363444b2d3fb9da08e035b8e7fe8f/"+expected:
        raise SystemExit(1)
    print(json.dumps({"stage":"synthetic-published-receipt-readback-verified","endpoint":"public" if base.startswith("https:") else "local","unauthenticatedRejected":True,"wrongProofRejected":True,"published":True,"newSubmission":False}))
# Mail scope is deliberately separate. Only one actual read through the public
# endpoint; validate schema and discard every header, never print a subject,
# sender, UID, count, mail body, token, or private response.
import os,stat,re
from pathlib import Path
mail_path=Path.home()/".config/fileproxy/mogwai-mail-token"
fd=os.open(mail_path,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
with os.fdopen(fd,"rb") as f:
    st=os.fstat(f.fileno());raw=f.read(130)
    if not stat.S_ISREG(st.st_mode) or st.st_uid!=os.getuid() or stat.S_IMODE(st.st_mode)!=0o600 or st.st_nlink!=1 or not re.fullmatch(rb"[A-Za-z0-9_-]{32,128}\n?",raw): raise SystemExit(1)
    mail_token=raw.rstrip(b"\n").decode("ascii")
def email(base,credential,data=b"{}"):
    req=urllib.request.Request(base+"/v1/mogwai-remote/mail/headers",data=data,headers={"Content-Type":"application/json",**({"X-FileProxy-Token":credential} if credential else {})},method="POST")
    with opener.open(req,timeout=32) as response:
        body=response.read(600000)
        return response.status,response.headers.get("Cache-Control", ""),json.loads(body)
for base in ("http://127.0.0.1:47799","https://rigler.org/fileproxy"):
    for invalid in (None,token):
        try: email(base,invalid)
        except HTTPError as exc:
            if exc.code!=403:raise SystemExit(1)
        else:raise SystemExit(1)
    try: email(base,mail_token,b'{"user":"carolyn"}')
    except HTTPError as exc:
        if exc.code not in (400,413):raise SystemExit(1)
    else:raise SystemExit(1)
    print(json.dumps({"stage":"mail-scope-verified","endpoint":"public" if base.startswith("https:") else "local","unauthenticatedRejected":True,"shareTokenRejected":True,"arbitraryPrincipalRejected":True}))
status,cache,result=email("https://rigler.org/fileproxy",mail_token)
if status!=200 or "no-store" not in cache.lower() or result.get("ok") is not True or result.get("schema")!="mogwai-inbox-v1" or result.get("account")!="john@rigler.org" or not isinstance(result.get("messages"),list) or len(result["messages"])>40 or not all(isinstance(row,dict) and set(row)=={"uid","seen","from","subject","date"} for row in result["messages"]): raise SystemExit(1)
print(json.dumps({"stage":"read-only-mail-headers-verified","endpoint":"public","schemaMatches":True,"ownerMatches":True,"boundedHeaders":True,"cacheDisabled":True,"mailContentLogged":False,"noSendOrMailboxWrite":True}))
PYREMOTE
    ) 2>/dev/null
}
[[ -f "$state/sync.enabled" && ! -e "$state/pause" ]] || blocked 'dispatcher is not enabled or is paused'
fp=$(cd -- "$HOME/mnt/fileProxy" 2>/dev/null && pwd -P) || blocked 'normal FileProxy checkout not found'
[[ -f "$fp/fp.py" && -f "$fp/shell/fp.sh" ]] || blocked 'normal FileProxy launcher not found'
[[ "$(git -C "$fp" branch --show-current 2>/dev/null)" == main ]] || blocked 'FileProxy checkout is not on main'
for u in "$(git -C "$fp" remote get-url origin 2>/dev/null)"; do
    case "${u,,}" in
      https://github.com/johnrigler/fileproxy|https://github.com/johnrigler/fileproxy.git|git@github.com:johnrigler/fileproxy|git@github.com:johnrigler/fileproxy.git|ssh://git@github.com/johnrigler/fileproxy|ssh://git@github.com/johnrigler/fileproxy.git) ;;
      *) blocked 'FileProxy remote does not match the authorized repository' ;;
    esac
done
localver=$(version http://127.0.0.1:47799/ping || true)
publicver=$(version https://rigler.org/fileproxy/ping || true)
old=$(git -C "$fp" rev-parse HEAD 2>/dev/null)
say "preflight local=${localver:-unavailable} public=${publicver:-unavailable} source=$old"
if [[ "$old" == "$target" && "$localver" == 1.0.38 && "$publicver" == 1.0.38 ]]; then
    say 'already verified 1.0.38; no restart required'
    share_health http://127.0.0.1:47799 || blocked 'local share capability not advertised'
    share_health https://rigler.org/fileproxy || blocked 'public share capability not advertised'
    remote_probe || blocked 'authenticated private receipt or mailbox header check failed'
    exit 0
fi
[[ "$localver" =~ ^1\.0\.36$ && "$publicver" == "$localver" ]] || blocked 'local and public health do not agree on verified predecessor 1.0.36'
# Identify exactly one same-user standard launcher; never kill a foreign or custom service.
data=$(curl -fsS --connect-timeout 2 --max-time 4 http://127.0.0.1:47799/ping 2>/dev/null | python3 -c 'import json, pathlib,sys
d=json.load(sys.stdin)
if d.get("service") != "chisel-fileproxy" or pathlib.Path(d.get("root","")).resolve()!=pathlib.Path(sys.argv[1]): sys.exit(1)
print(pathlib.Path(d["data_root"]).resolve(strict=True))' "$fp" || true)
[[ -n "$data" && -d "$data" ]] || blocked 'local listener did not identify expected code and data roots' 
pid=$(python3 - "$fp" <<'PY'
import os, pathlib, sys
project = pathlib.Path(sys.argv[1])
found = []
for p in pathlib.Path("/proc").iterdir():
    if not p.name.isdecimal():
        continue
    try:
        if p.stat().st_uid != os.getuid():
            continue
        args = (p/"cmdline").read_bytes().split(b"\0")[:-1]
        i = 2 if len(args) > 1 and args[1] == b"-u" else 1
        if len(args) <= i+1 or args[i+1] != b"serve" or not pathlib.Path(os.fsdecode(args[0])).name.startswith("python3"):
            continue
        script = pathlib.Path(os.fsdecode(args[i]))
        if not script.is_absolute():
            script = (p/"cwd").resolve()/script
        if script.resolve() == project/"fp.py":
            found.append(p.name)
    except (OSError, RuntimeError):
        continue
if len(found) == 1:
    print(found[0])
PY
)
[[ "$pid" =~ ^[0-9]+$ ]] || blocked 'expected a single same-user standard FileProxy process; no process was stopped'
# Reconstruct only path roots from the actual same-user listener environment.
# The token's presence is checked as a boolean, never printed or copied. Reject
# overlap with either advertised roots or the legacy source/import boundary.
python3 - "$pid" "$fp" "$data" <<'PYSAFE' || blocked 'private spool or dedicated share-token preflight failed; no process was stopped'
import os,sys,stat,secrets,re
from pathlib import Path
pid,fp,data=sys.argv[1:]
p=Path("/proc")/pid
if p.stat().st_uid!=os.getuid():sys.exit(1)
keys={b"CHISEL_FILE_ROOT",b"CHISEL_DATA_ROOT",b"CHISEL_LEGACY_ROOTS"}
env={}
for field in (p/"environ").read_bytes().split(b"\0"):
 k,sep,v=field.partition(b"=")
 if sep and k in keys:env[k]=os.fsdecode(v)
token=Path.home()/".config/fileproxy/mogwai-share-token"
fd=os.open(token,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
try:
 st=os.fstat(fd)
 if not stat.S_ISREG(st.st_mode) or st.st_uid!=os.getuid() or stat.S_IMODE(st.st_mode)!=0o600 or not 32<=st.st_size<=129:sys.exit(1)
finally:os.close(fd)
cwd=(p/"cwd").resolve()
def resolve(value):return (cwd/Path(value).expanduser()).resolve()
root=resolve(env.get(b"CHISEL_FILE_ROOT",fp))
roots={root,root.parent,resolve(data)}
for k in (b"CHISEL_DATA_ROOT",b"CHISEL_LEGACY_ROOTS"):
 roots.update(resolve(x) for x in env.get(k,"").split(os.pathsep) if x.strip())
sys.path.insert(0,fp)
from fileproxy.core import load_config,roots_from
roots.update(roots_from(load_config()).values())
private=(Path.home()/".config/fileproxy").resolve()
if any(r==private or r in private.parents or private in r.parents for r in roots):sys.exit(1)
# Verify existing media-scoped token; do not provision or change credentials.
media_token=private/"media-vault-token"
fd=os.open(media_token,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
with os.fdopen(fd,"rb") as stream:
 st=os.fstat(stream.fileno())
 if not stat.S_ISREG(st.st_mode) or st.st_uid!=os.getuid() or stat.S_IMODE(st.st_mode)!=0o600 or st.st_nlink!=1 or not 32<=st.st_size<=129:sys.exit(1)
 if not re.fullmatch(rb"[A-Za-z0-9_-]{32,128}\n?",stream.read(130)):sys.exit(1)
print("private storage disjoint from configured and legacy roots; dedicated media token available")
PYSAFE
dirty=$(git -C "$fp" status --porcelain --untracked-files=normal -- . ':(exclude)fp.log' 2>/dev/null) || blocked 'could not verify clean checkout'
[[ -z "$dirty" ]] || blocked 'checkout has local changes; no process was stopped'
export GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never
timeout 25s git -C "$fp" fetch --quiet --no-tags origin refs/heads/main:refs/remotes/origin/main >/dev/null 2>&1 || blocked 'could not fetch authorized FileProxy main'
[[ $(git -C "$fp" rev-parse refs/remotes/origin/main) == "$target" ]] || blocked 'remote main no longer matches the reviewed release'
[[ "$old" == 8e67e35ef7f4d350712ea6c406ff0173120870c5 ]] || blocked 'unexpected predecessor source; no process was stopped'
git -C "$fp" merge-base --is-ancestor "$old" "$target" || blocked 'local FileProxy main is not a fast-forward'
git -C "$fp" diff --quiet "$old" "$target" -- fp.log || blocked 'release unexpectedly changes the active runtime log'
[[ $(git -C "$fp" rev-parse HEAD) == "$old" && -z $(git -C "$fp" status --porcelain --untracked-files=normal -- . ':(exclude)fp.log') ]] || blocked 'checkout changed during preflight'
[[ -f "$state/sync.enabled" && ! -e "$state/pause" ]] || blocked 'dispatcher disabled during preflight'
# Same-user mail helper installation, reviewed public Mogwai pin, no privilege elevation.
helper_dir=$(dirname -- "$(realpath -- "$0")")
python3 -B "$helper_dir/prepare-mogwai-private-mail-headers.py" "$fp" || blocked 'mail helper or scoped credential preflight failed; no service stopped'
git -C "$fp" -c core.hooksPath=/dev/null merge --ff-only --no-overwrite-ignore "$target" >/dev/null 2>&1 || blocked 'fast-forward unsuccessful; no restart attempted'
[[ $(python3 -B "$fp/fp.py" --version 2>/dev/null) == 1.0.38 ]] || blocked 'updated source did not report the expected version; old process left running'
(cd "$fp" && python3 -B -m unittest discover -s tests -p test_media_vault.py >/dev/null 2>&1) || blocked 'private media offline regression failed; old process left running'
(cd "$fp" && python3 -B -m unittest discover -s tests -p test_content_guard_v2.py >/dev/null 2>&1) || blocked 'Content Guard offline regression failed; old process left running'
# Exact, bounded auth tests run before restarting the existing listener.
(cd "$fp" && python3 -B -m unittest discover -s tests -p test_mogwai_remote.py >/dev/null 2>&1) || blocked 'remote hostname offline regression failed; old process left running'
(cd "$fp" && python3 -B -m unittest discover -s tests -p test_mogwai_share_inbox.py >/dev/null 2>&1) || blocked 'private share offline regression failed; old process left running'
(cd "$fp" && python3 -B -m unittest discover -s tests -p "test_mogwai_mail*.py" >/dev/null 2>&1) || blocked 'scoped mail headers offline regression failed; old process left running'
helper=$(dirname -- "$(realpath -- "$0")")/replace-fileproxy-release-process.py
python3 -B "$helper" "$pid" "$fp" "$data" "$state/fileproxy-1-0-38.runtime.log" || blocked 'exact service restart did not complete; inspect the host before retry'
for _ in {1..10}; do
    localver=$(version http://127.0.0.1:47799/ping || true)
    if [[ "$localver" == 1.0.38 ]]; then break; fi
    sleep 1
done
[[ "$localver" == 1.0.38 ]] || blocked 'new process did not pass local health; operator recovery required'
for _ in {1..5}; do
    publicver=$(version https://rigler.org/fileproxy/ping || true)
    if [[ "$publicver" == 1.0.38 ]]; then break; fi
    sleep 1
done
say "result local=${localver:-unavailable} public=${publicver:-unavailable} source=$target"
[[ "$publicver" == 1.0.38 ]] || blocked 'local service running; public version check not verified'

share_health http://127.0.0.1:47799 || blocked 'local share capability not advertised'
share_health https://rigler.org/fileproxy || blocked 'public share capability not advertised'
# No authenticated production payload is sent; admission must reject this
# empty unauthenticated request before any spool write.
code=$(curl -sS -o /dev/null -w '%{http_code}' --max-time 8 -X POST -H 'Content-Type: application/json' --data '' http://127.0.0.1:47799/v1/mogwai-share || true)
[[ "$code" == 403 ]] || blocked 'unauthenticated write-only route did not fail closed'
say 'unauthenticated share admission rejected (403)'
for endpoint in media-vault media-vault/lookup media-vault/read; do
    code=$(curl -sS -o /dev/null -w '%{http_code}' --max-time 8 -X POST -H 'Content-Type: application/json' --data '' "https://rigler.org/fileproxy/v1/$endpoint" || true)
    [[ "$code" == 403 ]] || blocked 'unauthenticated media route did not fail closed'
done
say 'unauthenticated media routes rejected (403); no audio uploaded' 

remote_probe || blocked 'authenticated private receipt or mailbox header check failed'
