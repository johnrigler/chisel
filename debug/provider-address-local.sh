#!/usr/bin/env bash
# Detached one-shot address capture, following debug/mvc-local.sh.
# Both address launchers share one lock and one transcript/status directory.
set -euo pipefail
umask 077
self=$(realpath -- "$0")
core=$(cd -- "$(dirname -- "$self")/.." && pwd -P)
state="${XDG_STATE_HOME:-$HOME/.local/state}/chisel/address-scan"
mkdir -p -- "$state"
chmod 700 "$state"
state=$(cd -- "$state" && pwd -P)
lock="$state/worker.lock"
latest="$state/latest"
result="$state/result"
export GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never
export GIT_SSH_COMMAND="${GIT_SSH_COMMAND:-ssh} -o BatchMode=yes"
export PYTHONDONTWRITEBYTECODE=1
# Avoid credential-bearing trace output in recordings.
unset GIT_TRACE GIT_TRACE_PACKET GIT_TRACE_CURL GIT_CURL_VERBOSE GIT_TRACE2 GIT_TRACE2_EVENT GIT_TRACE2_PERF
running() { ! flock -n "$lock" true; }
log_path() {
    [[ -s "$latest" ]] || { echo "No address scan transcript yet." >&2; return 1; }
    cat -- "$latest"
}

case "${1:-start}" in
    status)
        if running; then echo "Address scan running."
        else
            echo "Address scan stopped."
            if [[ -s "$result" ]]; then cat -- "$result"; fi
        fi
        if [[ -s "$latest" ]]; then printf 'Transcript: %s\n' "$(log_path)"; fi
        exit 0
        ;;
    tail)
        log=$(log_path)
        echo "Following $log (Ctrl+C exits tail only)."
        exec tail -n 40 -F -- "$log"
        ;;
    log)
        log_path
        exit 0
        ;;
    _record)
        log=$2; engine=$3; shift 3
        printf -v command 'bash %q _run %q ' "$self" "$engine"
        printf -v quoted '%q ' "$@"
        if (( $# )); then command+="$quoted"; fi
        rc=0
        script -q -e -f -c "$command" "$log" </dev/null >/dev/null || rc=$?
        printf 'Exit: %s at %s\n' "$rc" "$(date -u -Is)" > "$result"
        exit "$rc"
        ;;
    _run)
        engine=$2; shift 2
        rc=0
        echo "Address scan started: $(date -u -Is)"
        if [[ "$engine" == fileproxy ]]; then
            proxy=${FILEPROXY_HOME:-"$core/../fileProxy"}
            python3 -u "$proxy/fp.py" address-scan "$@" || rc=$?
        elif [[ "$engine" == chisel ]]; then
            python3 -u "$core/tools/provider_address_scan.py" "$@" || rc=$?
        else
            exit 2
        fi
        printf 'CHISEL DEBUG COMPLETE %s exit=%s\n' "$(date -u -Is)" "$rc"
        exit "$rc"
        ;;
    start)
        if (( $# )); then shift; fi
        ;;
esac

engine=chisel
if [[ ${1:-} == --fileproxy-engine ]]; then
    engine=fileproxy
    shift
fi
if [[ "$engine" == chisel && $# == 0 ]]; then set -- --probe; fi
for tool in script flock setsid nohup python3 git realpath mktemp pgrep; do
    command -v "$tool" >/dev/null || { echo "Missing command: $tool" >&2; exit 1; }
done
if [[ "$engine" == fileproxy && ! -f "${FILEPROXY_HOME:-$core/../fileProxy}/fp.py" ]]; then
    echo "Missing FileProxy checkout." >&2; exit 1
fi
exec 9>"$lock"
if ! flock -n 9; then
    echo "Address scan already running."
    log_path
    exit 0
fi
# Also detect a pre-upgrade foreground scanner or direct CLI invocation.
if pgrep -f '[p]ython3? .*provider_address_scan[.]py|[p]ython3? .*fp[.]py address-scan' >/dev/null; then
    echo "An existing address scanner is running outside this launcher; not starting another."
    exit 1
fi
log=$(mktemp "$core/debug/provider-address-$(date -u +%Y%m%dT%H%M%SZ)-XXXXXX.ts")
printf '%s\n' "$log" > "$latest"
rm -f -- "$result"
# The supervisor inherits fd 9 and holds the lock through the recording.
nohup setsid bash "$self" _record "$log" "$engine" "$@" </dev/null >"$state/launcher.log" 2>&1 &
printf 'Address scan launched.\nTranscript: %s\nStatus: bash %q status\nFollow: bash %q tail\n' "$log" "$self" "$self"
