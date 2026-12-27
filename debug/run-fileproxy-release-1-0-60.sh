#!/usr/bin/env bash
set -euo pipefail
umask 077
[[ $# == 2 ]] || exit 2
state=$1 target=$2
[[ "$target" == 77b4290251f27b05270ab12431e83a8baf780bb0 ]] || exit 2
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
if d.get("ok") is not True or d.get("fileProxyVersion")!="1.0.60" or d.get("capabilities",{}).get("mogwaiShareInbox") is not True or d.get("capabilities",{}).get("mediaVault") is not True or d.get("capabilities",{}).get("mogwaiShareStatus") is not True or d.get("capabilities",{}).get("mogwaiMailHeaders") is not True or d.get("capabilities",{}).get("mogwaiWebRTCSignaling") is not True or d.get("capabilities",{}).get("mogwaiSignedShare") is not True or d.get("capabilities",{}).get("mogwaiCueProbe") is not True or d.get("capabilities",{}).get("mogwaiWebRTCHeartbeat") is not True or d.get("capabilities",{}).get("mogwaiWebRTCContinuous") is not True or d.get("capabilities",{}).get("mogwaiWebRTCParallel") is not True or d.get("capabilities",{}).get("mogwaiWebRTCSleepGrace") is not True or d.get("capabilities",{}).get("mogwaiWebRTCRendezvous") is not True or d.get("capabilities",{}).get("mogwaiWebRTCDiagnostics") is not True or d.get("capabilities",{}).get("mogwaiWebRTCJoinNotices") is not True or d.get("capabilities",{}).get("mogwaiWebRTCCueBridge") is not True or d.get("capabilities",{}).get("mogwaiWebRTCCueLayout") is not True or d.get("capabilities",{}).get("mogwaiWebRTCPlayback") is not True or d.get("capabilities",{}).get("mogwaiWebRTCVideoLoad") is not True or d.get("capabilities",{}).get("mogwaiWebRTCVideoOpen") is not True:sys.exit(1)
print(json.dumps({"stage":"authenticated-share-and-media-routes-advertised","version":d["fileProxyVersion"]}))'
}
signaling_probe(){
    python3 -B - <<'PYPROBE'
import hashlib,json,re,urllib.request
from urllib.error import HTTPError
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):return None
opener=urllib.request.build_opener(NoRedirect)
expected="msie:v0:c4cf26a72309ea4f732336111415522ea79eaf072990722f1a3afb3d677980a2"
for base in ("http://127.0.0.1:47799","https://rigler.org/fileproxy"):
    route=base+"/v1/mogwai-remote/webrtc/"
    with opener.open(route+"identity",timeout=8) as response:
        state=json.loads(response.read(1024));cache=response.headers.get("Cache-Control","")
        if response.status!=200 or set(state)!={"schema","publicKey"} or state["schema"]!="mogwai-webrtc-signaling-v1" or not re.fullmatch(r"[a-f0-9]{64}",state["publicKey"]) or "msie:v0:"+hashlib.sha256(bytes.fromhex(state["publicKey"])).hexdigest()!=expected or "no-store" not in cache:raise SystemExit(1)
    for share_path in ("/v1/mogwai-share","/v1/mogwai-share/status"):
        for bad in ({}, {"Authorization":"MSIE {}"}):
            req=urllib.request.Request(base+share_path,data=b"{}",headers={"Content-Type":"application/json",**bad},method="POST")
            try:opener.open(req,timeout=8)
            except HTTPError as exc:
                if exc.code!=403:raise SystemExit(1)
            else:raise SystemExit(1)
    for auth in ({}, {"Authorization":"Bearer not-an-enrolled-device"}):
        req=urllib.request.Request(route+"offer",data=b"{}",headers={"Content-Type":"application/json",**auth},method="POST")
        try:opener.open(req,timeout=8)
        except HTTPError as exc:
            if exc.code!=403:raise SystemExit(1)
        else:raise SystemExit(1)
    for auth in ({}, {"Authorization":"Bearer not-an-enrolled-device"}):
        req=urllib.request.Request(route+"rendezvous",data=b"{}",headers={"Content-Type":"application/json",**auth},method="POST")
        try:opener.open(req,timeout=8)
        except HTTPError as exc:
            if exc.code!=403 or "no-store" not in exc.headers.get("Cache-Control",""):raise SystemExit(1)
        else:raise SystemExit(1)
    try:opener.open(route+"rendezvous",timeout=8)
    except HTTPError as exc:
        if exc.code!=405:raise SystemExit(1)
    else:raise SystemExit(1)
    for auth in ({}, {"Authorization":"Bearer not-an-enrolled-device"}):
        req=urllib.request.Request(base+"/v1/mogwai-remote/cue/probe",data=b"{}",headers={"Content-Type":"application/json",**auth},method="POST")
        try:opener.open(req,timeout=8)
        except HTTPError as exc:
            if exc.code!=403 or "no-store" not in exc.headers.get("Cache-Control",""):raise SystemExit(1)
        else:raise SystemExit(1)
    print(json.dumps({"stage":"cue-signed-ssh-gateway-denies-unsigned","endpoint":"public" if base.startswith("https:") else "local"}))
    print(json.dumps({"stage":"signed-signaling-gateway-verified","endpoint":"public" if base.startswith("https:") else "local","hostPinMatches":True,"unsignedRejected":True,"genericBearerRejected":True,"noStore":True,"browserConnected":False}))
PYPROBE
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
if [[ "$old" == "$target" && "$localver" == 1.0.60 && "$publicver" == 1.0.60 ]]; then
    say 'already verified 1.0.60; no restart required'
    share_health http://127.0.0.1:47799 || blocked 'local share capability not advertised'
    share_health https://rigler.org/fileproxy || blocked 'public share capability not advertised'
    signaling_probe || blocked 'signed signaling identity or authentication guard failed'
    exit 0
fi
[[ "$localver" =~ ^1\.0\.59$ && "$publicver" == "$localver" ]] || blocked 'local and public health do not agree on verified predecessor 1.0.59'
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
[[ "$old" == 6f2a8bd4cec37e695d51d95da0acf0c620352962 ]] || blocked 'unexpected predecessor source; no process was stopped'
git -C "$fp" merge-base --is-ancestor "$old" "$target" || blocked 'local FileProxy main is not a fast-forward'
git -C "$fp" diff --quiet "$old" "$target" -- fp.log || blocked 'release unexpectedly changes the active runtime log'
[[ $(git -C "$fp" rev-parse HEAD) == "$old" && -z $(git -C "$fp" status --porcelain --untracked-files=normal -- . ':(exclude)fp.log') ]] || blocked 'checkout changed during preflight'
[[ -f "$state/sync.enabled" && ! -e "$state/pause" ]] || blocked 'dispatcher disabled during preflight'
git -C "$fp" -c core.hooksPath=/dev/null merge --ff-only --no-overwrite-ignore "$target" >/dev/null 2>&1 || blocked 'fast-forward unsuccessful; no restart attempted'
[[ $(python3 -B "$fp/fp.py" --version 2>/dev/null) == 1.0.60 ]] || blocked 'updated source did not report the expected version; old process left running'
(cd "$fp" && python3 -B -m unittest discover -s tests -p test_media_vault.py >/dev/null 2>&1) || blocked 'private media offline regression failed; old process left running'
(cd "$fp" && python3 -B -m unittest discover -s tests -p test_content_guard_v2.py >/dev/null 2>&1) || blocked 'Content Guard offline regression failed; old process left running'
# Exact, bounded auth tests run before restarting the existing listener.
(cd "$fp" && python3 -B -m unittest discover -s tests -p test_mogwai_remote.py >/dev/null 2>&1) || blocked 'remote hostname offline regression failed; old process left running'
(cd "$fp" && python3 -B -m unittest discover -s tests -p test_mogwai_share_inbox.py >/dev/null 2>&1) || blocked 'private share offline regression failed; old process left running'
(cd "$fp" && python3 -B -m unittest discover -s tests -p "test_mogwai_mail*.py" >/dev/null 2>&1) || blocked 'scoped mail headers offline regression failed; old process left running'
# Check the existing trusted public identity without accessing or changing credentials.
(cd "$fp" && python3 -B - <<'PYSTAGE'
import hashlib
from fileproxy.core import load_config
from fileproxy.server import chisel
from fileproxy import mogwai_webrtc, mogwai_share_identity
config=load_config()
roots=chisel.ALLOWED_SOURCE_ROOTS
assert mogwai_webrtc.available(config,roots)
assert mogwai_share_identity.available(config,roots)
key=mogwai_webrtc.identity(config,roots)["publicKey"]
assert "msie:v0:"+hashlib.sha256(bytes.fromhex(key)).hexdigest()=="msie:v0:c4cf26a72309ea4f732336111415522ea79eaf072990722f1a3afb3d677980a2"
PYSTAGE
) || blocked 'signed signaling private stage unavailable; old process left running'
(cd "$fp" && python3 -B -m unittest discover -s tests -p test_mogwai_webrtc.py >/dev/null 2>&1) || blocked 'signed signaling HTTP regression failed; old process left running'
(cd "$fp" && python3 -B -m unittest discover -s tests -p test_mogwai_share_identity.py >/dev/null 2>&1) || blocked 'signed Daisy HTTP regression failed; old process left running'
share_helper=$(dirname -- "$(realpath -- "$0")")/test-mogwai-signed-share.py
python3 -B "$share_helper" "$fp" || blocked 'disposable signed private inbox integration failed; old process left running'
gateway_helper=$(dirname -- "$(realpath -- "$0")")/test-mogwai-webrtc-crypto-gateway.py
"$HOME/.config/mogwai-webrtc-peer/runtime-1.18.0-msie-v0/venv/bin/python" -B "$gateway_helper" "$fp" || blocked 'disposable signed Litecoin gateway integration failed; old process left running'
# Preserve and verify the previously enrolled fixed Cue operation; no keys altered.
(cd "$fp" && python3 -B -m unittest discover -s tests -p test_mogwai_cue_probe.py >/dev/null 2>&1) || blocked 'Cue probe offline regression failed; old process left running'
cue_helper=$(dirname -- "$(realpath -- "$0")")/test-mogwai-cue-ssh-gateway.py
"$HOME/.config/mogwai-webrtc-peer/runtime-1.18.0-msie-v0/venv/bin/python" -B "$cue_helper" "$fp" || blocked 'signed Cue over actual SSH and PeerJS test failed; old process left running'
# Verify the independently pinned heartbeat stage and real signed data-channel frames before service restart.
(cd "$fp" && python3 -B - <<'PYHEARTBEAT'
from fileproxy.core import load_config
from fileproxy.server import chisel
from fileproxy import mogwai_webrtc
assert mogwai_webrtc.heartbeat_available(load_config(),chisel.ALLOWED_SOURCE_ROOTS)
PYHEARTBEAT
) || blocked 'reviewed heartbeat stage unavailable; old process left running'
heartbeat_helper=$(dirname -- "$(realpath -- "$0")")/test-mogwai-heartbeat-gateway.py
"$HOME/.config/mogwai-webrtc-peer/runtime-1.18.0-msie-v0/venv/bin/python" -B "$heartbeat_helper" "$fp" || blocked 'signed heartbeat integration failed; old process left running'
(cd "$fp" && python3 -B - <<'PYLIVE'
from fileproxy.core import load_config
from fileproxy.server import chisel
from fileproxy import mogwai_webrtc
assert mogwai_webrtc.continuous_available(load_config(),chisel.ALLOWED_SOURCE_ROOTS)
PYLIVE
) || blocked 'reviewed continuous heartbeat stage unavailable; old process left running'
# Verify both live sessions on the new private stage; old stages remain compatible.
(cd "$fp" && python3 -B - <<'PYPARALLEL'
from fileproxy.core import load_config
from fileproxy.server import chisel
from fileproxy import mogwai_webrtc
assert mogwai_webrtc.parallel_available(load_config(),chisel.ALLOWED_SOURCE_ROOTS)
PYPARALLEL
) || blocked 'reviewed parallel heartbeat stage unavailable; old process left running'
# Verify the new helper preserves two peers during a simulated frozen ACK.
(cd "$fp" && python3 -B - <<'PYSLEEP'
from fileproxy.core import load_config
from fileproxy.server import chisel
from fileproxy import mogwai_webrtc
assert mogwai_webrtc.sleep_available(load_config(),chisel.ALLOWED_SOURCE_ROOTS)
PYSLEEP
) || blocked 'reviewed sleep-grace heartbeat stage unavailable; old process left running'
# Verify separate direct peer traffic after authenticated rendezvous broker shuts down.
(cd "$fp" && python3 -B - <<'PYRENDEZVOUS'
from fileproxy.core import load_config
from fileproxy.server import chisel
from fileproxy import mogwai_rendezvous
assert mogwai_rendezvous.available(load_config(),chisel.ALLOWED_SOURCE_ROOTS)
PYRENDEZVOUS
) || blocked 'reviewed rendezvous unavailable; old process left running'
(cd "$fp" && python3 -B -m unittest discover -s tests -p test_mogwai_rendezvous.py >/dev/null 2>&1) || blocked 'rendezvous offline regression failed; old process left running'
rendezvous_helper=$(dirname -- "$(realpath -- "$0")")/test-mogwai-cloud-id-rendezvous-gateway.py
"$HOME/.config/mogwai-webrtc-peer/runtime-1.18.0-msie-v0/venv/bin/python" -B "$rendezvous_helper" "$fp" || blocked 'authenticated Join replacement and direct peer rendezvous integration failed; old process left running'
# Verify the latest authenticated diagnostics extension and its private storage.
(cd "$fp" && python3 -B - <<'PYDIAG'
from fileproxy.core import load_config
from fileproxy.server import chisel
from fileproxy import mogwai_webrtc
assert mogwai_webrtc.diagnostics_available(load_config(),chisel.ALLOWED_SOURCE_ROOTS)
PYDIAG
) || blocked 'reviewed authenticated diagnostics stage unavailable; old process left running'
diag_helper=$(dirname -- "$(realpath -- "$0")")/test-mogwai-diagnostic-heartbeat-gateway.py
"$HOME/.config/mogwai-webrtc-peer/runtime-1.18.0-msie-v0/venv/bin/python" -B "$diag_helper" "$fp" || blocked 'authenticated heartbeat diagnostics integration failed; old process left running'
# Verify the v6 private helper and actual two independent live notice heartbeats.
(cd "$fp" && python3 -B - <<'PYNOTICE'
from fileproxy.core import load_config
from fileproxy.server import chisel
from fileproxy import mogwai_webrtc
assert mogwai_webrtc.notice_available(load_config(),chisel.ALLOWED_SOURCE_ROOTS)
PYNOTICE
) || blocked 'reviewed authenticated peer-request notice stage unavailable; old process left running'
notice_helper=$(dirname -- "$(realpath -- "$0")")/test-mogwai-join-notice-gateway.py
"$HOME/.config/mogwai-webrtc-peer/runtime-1.18.0-msie-v0/venv/bin/python" -B "$notice_helper" "$fp" || blocked 'two-peer live Join notice integration failed; old process left running'
# Verify the independently pinned v7 helper and actual two-process relay.
(cd "$fp" && python3 -B - <<'PYCUE'
from fileproxy.core import load_config
from fileproxy.server import chisel
from fileproxy import mogwai_webrtc
assert mogwai_webrtc.cue_bridge_available(load_config(),chisel.ALLOWED_SOURCE_ROOTS)
PYCUE
) || blocked 'reviewed shared cue bridge stage unavailable; old process left running'
cue_bridge_helper=$(dirname -- "$(realpath -- "$0")")/test-mogwai-cue-bridge-gateway.py
"$HOME/.config/mogwai-webrtc-peer/runtime-1.18.0-msie-v0/venv/bin/python" -B "$cue_bridge_helper" "$fp" || blocked 'two-peer shared cue bridge integration failed; old process left running'
# Verify the pinned layout-capable stage with an isolated two-peer HTTP/DTLS test.
(cd "$fp" && python3 -B - <<'PYLAYOUT'
from fileproxy.core import load_config
from fileproxy.server import chisel
from fileproxy import mogwai_webrtc
assert mogwai_webrtc.cue_layout_available(load_config(),chisel.ALLOWED_SOURCE_ROOTS)
PYLAYOUT
) || blocked 'reviewed layout stage unavailable; old process left running'
layout_helper=$(dirname -- "$(realpath -- "$0")")/test-mogwai-layout-gateway.py
"$HOME/.config/mogwai-webrtc-peer/runtime-1.18.0-msie-v0/venv/bin/python" -B "$layout_helper" "$fp" || blocked 'two-peer layout integration failed; old process left running'
# Verify exact staged media relay, actual player reports and distinct commands.
(cd "$fp" && python3 -B - <<'PYPLAYBACK'
from fileproxy.core import load_config
from fileproxy.server import chisel
from fileproxy import mogwai_webrtc
assert mogwai_webrtc.cue_playback_available(load_config(),chisel.ALLOWED_SOURCE_ROOTS)
assert mogwai_webrtc.cue_video_available(load_config(),chisel.ALLOWED_SOURCE_ROOTS)
assert mogwai_webrtc.cue_open_video_available(load_config(),chisel.ALLOWED_SOURCE_ROOTS)
root,_=mogwai_webrtc.stage(load_config(),chisel.ALLOWED_SOURCE_ROOTS)
assert mogwai_webrtc.preferred_launcher(root)==(mogwai_webrtc.controls_launcher(root),None)
PYPLAYBACK
) || blocked 'reviewed playback stage unavailable; old process left running'
playback_helper=$(dirname -- "$(realpath -- "$0")")/test-mogwai-controls-gateway.py
"$HOME/.config/mogwai-webrtc-peer/runtime-1.18.0-msie-v0/venv/bin/python" -B "$playback_helper" "$fp" || blocked 'two-peer game and video controls integration failed; old process left running'
helper=$(dirname -- "$(realpath -- "$0")")/replace-fileproxy-release-process.py
python3 -B "$helper" "$pid" "$fp" "$data" "$state/fileproxy-1-0-60.runtime.log" || blocked 'exact service restart did not complete; inspect the host before retry'
for _ in {1..10}; do
    localver=$(version http://127.0.0.1:47799/ping || true)
    if [[ "$localver" == 1.0.60 ]]; then break; fi
    sleep 1
done
[[ "$localver" == 1.0.60 ]] || blocked 'new process did not pass local health; operator recovery required'
for _ in {1..5}; do
    publicver=$(version https://rigler.org/fileproxy/ping || true)
    if [[ "$publicver" == 1.0.60 ]]; then break; fi
    sleep 1
done
say "result local=${localver:-unavailable} public=${publicver:-unavailable} source=$target"
[[ "$publicver" == 1.0.60 ]] || blocked 'local service running; public version check not verified'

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

signaling_probe || blocked 'signed signaling identity or authentication guard failed'
