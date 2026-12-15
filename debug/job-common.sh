#!/usr/bin/env bash
# Common local debug-job lifecycle. Reuses the MVC nohup/setsid/flock/script
# convention. Source from a job launcher; no HTTP or remote command service.
# Job arguments must be public/non-secret (script records the command).
debug_job_init() {
    self=$(realpath -- "$0")
    core=$(cd -- "$(dirname -- "$self")/.." && pwd -P)
    state=$1
    umask 077
    mkdir -p -- "$state" || return 1
    chmod 700 -- "$state" || return 1
    state=$(cd -- "$state" && pwd -P) || return 1
    lock="$state/worker.lock"
    latest="$state/latest"
    result="$state/result"
    export GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never
    export GIT_SSH_COMMAND="${GIT_SSH_COMMAND:-ssh} -o BatchMode=yes"
    export PYTHONDONTWRITEBYTECODE=1
    unset GIT_TRACE GIT_TRACE_PACKET GIT_TRACE_CURL GIT_CURL_VERBOSE GIT_TRACE2 GIT_TRACE2_EVENT GIT_TRACE2_PERF
}

debug_job_running() { ! flock -n "$lock" true; }
debug_job_log() {
    [[ -s "$latest" ]] || { echo "No transcript yet." >&2; return 1; }
    cat -- "$latest"
}

# Returns via exit for control commands, or falls through to the caller for start.
debug_job_control() {
    case "${1:-}" in
        status)
            if debug_job_running; then echo "Worker running."
            else
                echo "Worker stopped."
                if [[ -s "$result" ]]; then cat -- "$result"; fi
            fi
            if [[ -s "$latest" ]]; then printf 'Transcript: %s\n' "$(debug_job_log)"; fi
            exit 0
            ;;
        tail)
            local log
            log=$(debug_job_log)
            echo "Following $log (Ctrl+C exits tail only)."
            exec tail -n 40 -F -- "$log"
            ;;
        log) debug_job_log; exit 0 ;;
        _record)
            shift
            debug_job_record "$@"
            exit "$?"
            ;;
    esac
}

debug_job_start() {
    local prefix=$1
    shift
    local tool log
    for tool in script flock setsid nohup realpath mktemp; do
        command -v "$tool" >/dev/null || { echo "Missing command: $tool" >&2; return 1; }
    done
    # Shared gate survives the detached worker; dispatcher updates need exclusive access.
    local dispatch_dir="${XDG_STATE_HOME:-$HOME/.local/state}/chisel/dispatch"
    mkdir -p -- "$dispatch_dir" || return 1
    exec 7>>"$dispatch_dir/worker.lock" || return 1
    if ! flock -sn 7; then
        echo "Dispatcher busy; retry worker launch after current tick." >&2
        return 1
    fi
    # Keep this FD open in the detached supervisor, not just the SSH shell.
    exec 9>"$lock"
    if ! flock -n 9; then
        echo "Worker already running."
        debug_job_log
        return 0
    fi
    # Optional task-specific checks run under the common lock.
    if declare -F debug_job_preflight >/dev/null; then debug_job_preflight || return 1; fi
    log=$(mktemp "$core/debug/$prefix-$(date -u +%Y%m%dT%H%M%SZ)-XXXXXX.ts")
    printf '%s\n' "$log" > "$latest"
    rm -f -- "$result"
    nohup setsid bash "$self" _record "$log" "$@" </dev/null >"$state/launcher.log" 2>&1 &
    printf 'Worker launched.\nTranscript: %s\nStatus: bash %q status\nFollow: bash %q tail\n' "$log" "$self" "$self"
}

debug_job_record() {
    local log=$1 command quoted rc=0
    shift
    printf -v command 'bash %q _run ' "$self"
    if (( $# )); then
        printf -v quoted '%q ' "$@"
        command+="$quoted"
    fi
    SHELL=/bin/bash script -q -e -f -c "$command" "$log" </dev/null >/dev/null || rc=$?
    # Publication hooks run only after the recording is closed. A failed scan
    # still retains its transcript and exit status for review.
    if declare -F debug_job_after_record >/dev/null; then
        if ! debug_job_after_record "$log" "$rc"; then
            echo "Transcript publication failed; retained locally." >&2
            if ((rc == 0)); then rc=1; fi
        fi
    fi
    printf 'Exit: %s at %s\n' "$rc" "$(date -u -Is)" > "$result"
    return "$rc"
}

# Opt-in publication of a successful, non-secret debug transcript.
debug_job_publish_transcript() {
    local log=$1 rc=$2 message=$3 relative url
    ((rc == 0)) || return "$rc"
    grep -q '^CHISEL DEBUG COMPLETE' "$log" || return 0
    [[ $(git -C "$core" branch --show-current) == main ]] || return 1
    for url in "$(git -C "$core" remote get-url origin)" "$(git -C "$core" remote get-url --push origin)"; do
        case "$url" in
            https://github.com/johnrigler/chisel|https://github.com/johnrigler/chisel.git|git@github.com:johnrigler/chisel|git@github.com:johnrigler/chisel.git|ssh://git@github.com/johnrigler/chisel|ssh://git@github.com/johnrigler/chisel.git) ;;
            *) return 1 ;;
        esac
    done
    git -C "$core" diff --quiet && git -C "$core" diff --cached --quiet || return 1
    git -C "$core" fetch origin main && git -C "$core" merge --ff-only origin/main || return 1
    [[ $(git -C "$core" rev-parse HEAD) == $(git -C "$core" rev-parse origin/main) ]] || return 1
    relative="debug/${log##*/}"
    git -C "$core" add -- "$relative" &&
        git -C "$core" commit --only -m "$message" -- "$relative" &&
        git -C "$core" push origin HEAD:main || return 1
    printf 'Published: https://github.com/johnrigler/chisel/blob/main/%s\n' "$relative"
}

