#!/usr/bin/env bash
# Read-only cron heartbeat; never pull, execute remote content, or push.
set -euo pipefail
umask 077
state="${XDG_STATE_HOME:-$HOME/.local/state}/chisel"
mkdir -p -- "$state/dispatch"
status="$state/dispatch/heartbeat.json"
if [[ ${1:-} == status ]]; then
    [[ $# == 1 ]] || exit 2
    cat -- "$status"
    exit
fi
[[ $# == 0 ]] || exit 2
exec 9>"$state/dispatch/worker.lock"
flock -n 9 || exit 0
# Existing launchers have independent locks; skip while any is held.
# Future dispatcher jobs must hold the shared dispatch lock throughout.
shopt -s nullglob
for lock in "$state"/*/worker.lock; do
    [[ "$lock" == "$state/dispatch/worker.lock" ]] && continue
    flock -n "$lock" true || exit 0
done
core=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd -P)
local_sha=$(git -C "$core" rev-parse HEAD)
[[ "$local_sha" =~ ^[0-9a-f]{40}$ ]] || exit 1
export GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never
unset GIT_TRACE GIT_TRACE_PACKET GIT_TRACE_CURL GIT_CURL_VERBOSE GIT_TRACE2 GIT_TRACE2_EVENT GIT_TRACE2_PERF
remote_sha=""
result=unreachable
if response=$(timeout 20s git ls-remote --exit-code https://github.com/johnrigler/chisel.git refs/heads/main 2>/dev/null); then
    remote_sha=${response%%$'\t'*}
    if [[ "$remote_sha" =~ ^[0-9a-f]{40}$ && "$response" == "$remote_sha"$'\t'refs/heads/main ]]; then
        if [[ "$remote_sha" == "$local_sha" ]]; then result=current; else result=different_revision; fi
    else
        remote_sha=""
        result=invalid_response
    fi
fi
tmp=$(mktemp -- "$state/dispatch/heartbeat.XXXXXXXX")
trap 'rm -f -- "$tmp"' EXIT
printf '{"schema":"chisel-heartbeat-v1","checkedAt":"%s","localRevision":"%s","remoteRevision":"%s","status":"%s"}\n' \
    "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$local_sha" "$remote_sha" "$result" > "$tmp"
mv -fT -- "$tmp" "$status"
