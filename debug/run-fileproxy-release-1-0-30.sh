#!/usr/bin/env bash
set -euo pipefail
umask 077
[[ $# == 2 ]] || exit 2
state=$1 target=$2
[[ "$target" == d3cee8c03f4b6ea4bc9365935e1d4911f16cec18 ]] || exit 2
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
thumbnail_inventory(){
    curl -fsS --connect-timeout 2 --max-time 8 'http://127.0.0.1:47799/v1/bsv-thumbnails?year=2026' 2>/dev/null | python3 -c '
import json,sys
d=json.load(sys.stdin)
if d.get("schema")!="chisel-bsv-thumbnails-v1" or str(d.get("year"))!="2026" or d.get("pathBase")!="root":sys.exit(1)
print(json.dumps({"stage":"v2-thumbnail-inventory-verified","year":2026,"thumbnailCount":len(d.get("txids",[])),"canonicalRawPaths":len(d.get("rawPaths",{})),"pathBase":d["pathBase"]}))'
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
if [[ "$old" == "$target" && "$localver" == 1.0.30 && "$publicver" == 1.0.30 ]]; then
    say 'already verified 1.0.30; no restart required'
    thumbnail_inventory || blocked 'thumbnail inventory proof failed'
    exit 0
fi
[[ "$localver" =~ ^1\.0\.29$ && "$publicver" == "$localver" ]] || blocked 'local and public health do not agree on a known running release'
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
dirty=$(git -C "$fp" status --porcelain --untracked-files=normal -- . ':(exclude)fp.log' 2>/dev/null) || blocked 'could not verify clean checkout'
[[ -z "$dirty" ]] || blocked 'checkout has local changes; no process was stopped'
export GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never
timeout 25s git -C "$fp" fetch --quiet --no-tags origin refs/heads/main:refs/remotes/origin/main >/dev/null 2>&1 || blocked 'could not fetch authorized FileProxy main'
[[ $(git -C "$fp" rev-parse refs/remotes/origin/main) == "$target" ]] || blocked 'remote main no longer matches the reviewed release'
git -C "$fp" merge-base --is-ancestor "$old" "$target" || blocked 'local FileProxy main is not a fast-forward'
git -C "$fp" diff --quiet "$old" "$target" -- fp.log || blocked 'release unexpectedly changes the active runtime log'
[[ $(git -C "$fp" rev-parse HEAD) == "$old" && -z $(git -C "$fp" status --porcelain --untracked-files=normal -- . ':(exclude)fp.log') ]] || blocked 'checkout changed during preflight'
[[ -f "$state/sync.enabled" && ! -e "$state/pause" ]] || blocked 'dispatcher disabled during preflight'
git -C "$fp" -c core.hooksPath=/dev/null merge --ff-only --no-overwrite-ignore "$target" >/dev/null 2>&1 || blocked 'fast-forward unsuccessful; no restart attempted'
[[ $(python3 -B "$fp/fp.py" --version 2>/dev/null) == 1.0.30 ]] || blocked 'updated source did not report the expected version; old process left running'
helper=$(dirname -- "$(realpath -- "$0")")/replace-fileproxy-release-process.py
python3 -B "$helper" "$pid" "$fp" "$data" "$state/fileproxy-1-0-30.runtime.log" || blocked 'exact service restart did not complete; inspect the host before retry'
for _ in {1..10}; do
    localver=$(version http://127.0.0.1:47799/ping || true)
    if [[ "$localver" == 1.0.30 ]]; then break; fi
    sleep 1
done
[[ "$localver" == 1.0.30 ]] || blocked 'new process did not pass local health; operator recovery required'
for _ in {1..5}; do
    publicver=$(version https://rigler.org/fileproxy/ping || true)
    if [[ "$publicver" == 1.0.30 ]]; then break; fi
    sleep 1
done
say "result local=${localver:-unavailable} public=${publicver:-unavailable} source=$target"
[[ "$publicver" == 1.0.30 ]] || blocked 'local service running; public version check not verified'

thumbnail_inventory || blocked "thumbnail inventory proof failed"
