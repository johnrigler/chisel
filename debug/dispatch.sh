#!/usr/bin/env bash
# Idle GitHub heartbeat. No checkout changes or remote command execution.
set -euo pipefail
umask 077
core=$(cd -- "$(dirname -- "$(realpath -- "$0")")/.." && pwd -P)
jobs="${XDG_STATE_HOME:-$HOME/.local/state}/chisel"
state="$jobs/dispatch"
mkdir -p -- "$state"
chmod 700 -- "$state"
case "${1:-tick}" in
    status)
        if [[ -f "$state/heartbeat.json" ]]; then cat -- "$state/heartbeat.json"
        else echo "No completed heartbeat yet."; fi
        if [[ -e "$state/pause" ]]; then echo "Dispatcher paused."; fi
        exit 0 ;;
    tick) ;;
    *) echo "Usage: $0 [tick|status]" >&2; exit 2 ;;
esac
exec 8>"$state/worker.lock"
flock -n 8 || exit 0
[[ ! -e "$state/pause" ]] || exit 0
# Respect existing debug workers (including pre-bootstrap launches).
shopt -s nullglob
locks=("$jobs"/*/worker.lock)
if [[ -n "${CHISEL_MVC_STATE:-}" ]]; then locks+=("$CHISEL_MVC_STATE/worker.lock"); fi
for lock in "${locks[@]}"; do
    [[ "$lock" != "$state/worker.lock" && -f "$lock" ]] || continue
    if ! flock -n "$lock" true; then exit 0; fi
done
# A heartbeat is read-only: no fetch/merge, no worktree modification, no eval.
export GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never
unset GIT_TRACE GIT_TRACE_PACKET GIT_TRACE_CURL GIT_CURL_VERBOSE GIT_TRACE2 GIT_TRACE2_EVENT GIT_TRACE2_PERF
local_rev=$(git -C "$core" rev-parse HEAD 2>/dev/null) || exit 1
[[ "$local_rev" =~ ^[0-9a-f]{40}$ ]] || exit 1
remote_rev=
status=unreachable
if reply=$(timeout 20s git -C "$core" ls-remote --exit-code https://github.com/johnrigler/chisel.git refs/heads/main 2>/dev/null); then
    read -r remote_rev ref <<< "$reply"
    if [[ "$remote_rev" =~ ^[0-9a-f]{40}$ && "$ref" == refs/heads/main ]]; then
        if [[ "$local_rev" == "$remote_rev" ]]; then status=current
        else status=revision-differs; fi
    else remote_rev=; status=invalid-response; fi
fi
tmp=$(mktemp -- "$state/heartbeat.XXXXXXXX")
trap 'rm -f -- "$tmp"' EXIT
printf '{"schema":"chisel-dispatch-heartbeat-v1","observedAt":"%s","status":"%s","localRevision":"%s","remoteRevision":"%s"}\n' \
    "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$status" "$local_rev" "$remote_rev" > "$tmp"
mv -f -- "$tmp" "$state/heartbeat.json"
