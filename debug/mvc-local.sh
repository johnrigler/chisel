#!/usr/bin/env bash
# Debug-menu launcher for the shared local MVC archive worker (Linux/util-linux).
set -euo pipefail
self=$(realpath -- "$0")
core=$(cd -- "$(dirname -- "$self")/.." && pwd -P)
archive=$(realpath -m -- "$core/../chisel_2026")
state="${CHISEL_MVC_STATE:-${XDG_STATE_HOME:-$HOME/.local/state}/chisel/mvc}"
mkdir -p -- "$state"
state=$(cd -- "$state" && pwd -P)
logdir="$core/debug"
umask 077
lock="$state/worker.lock"
stop="$state/stop"
latest="$state/latest"
running() { ! flock -n "$lock" true; }
log_path() {
    [[ -s "$latest" ]] || { echo "No MVC transcript yet." >&2; return 1; }
    cat -- "$latest"
}
case "${1:-start}" in
    start)
        for tool in script flock setsid nohup python3 git; do
            command -v "$tool" >/dev/null || { echo "Missing command: $tool" >&2; exit 1; }
        done
        [[ -f "$archive/run_mvc_local.py" ]] || { echo "Missing $archive/run_mvc_local.py; update archive first." >&2; exit 1; }
        exec 9>"$lock"
        if ! flock -n 9; then
            echo "MVC worker already running."
            log_path
            exit 0
        fi
        rm -f -- "$stop"
        log=$(mktemp "$logdir/mvc-$(date -u +%Y%m%dT%H%M%SZ)-XXXXXX.ts")
        printf '%s\n' "$log" > "$latest"
        # The detached supervisor inherits fd 9, keeping the lock for
        # the full lifetime of the terminal recording.
        nohup setsid bash "$self" _record "$log" </dev/null >"$state/launcher.log" 2>&1 &
        printf 'MVC worker launched.\nTranscript: %s\nFollow: bash %q tail\nStop: bash %q stop\n' "$log" "$self" "$self"
        ;;
    _record)
        log=$2
        # Hold fd 9 in this shell while script owns the PTY.
        printf -v command 'bash %q _loop' "$self"
        script -q -e -f -c "$command" "$log" </dev/null >/dev/null
        ;;
    _loop)
        trap 'echo "Worker exit: $(date -Is)"' EXIT
        echo "MVC worker started: $(date -Is)"
        echo "Archive: $archive"
        delay=15
        while [[ ! -e "$stop" ]]; do
            echo "MVC scan slice: $(date -Is)"
            if python3 -u "$archive/run_mvc_local.py" --scanner "$core" --blocks 1 --seconds 60; then
                delay=15
            else
                rc=$?
                if [[ "$rc" != 75 ]]; then exit "$rc"; fi
                delay=$((delay * 2))
                if ((delay > 900)); then delay=900; fi
                echo "MVC checkpoint stalled; retrying in ${delay}s."
            fi
            for ((i=0;i<delay;i++)); do
                [[ ! -e "$stop" ]] || break
                sleep 1
            done
        done
        echo "Graceful stop requested; last slice finished."
        ;;
    status)
        if running; then echo "MVC worker running."
        else echo "MVC worker stopped."; fi
        if [[ -s "$latest" ]]; then printf 'Transcript: %s\n' "$(log_path)"; fi
        if [[ -e "$stop" ]] && running; then echo "Stop requested; finishing current slice."; fi
        ;;
    tail)
        log=$(log_path)
        echo "Following $log (Ctrl+C exits tail only)."
        exec tail -n 40 -F -- "$log"
        ;;
    log)
        log_path
        ;;
    stop)
        if running; then
            touch -- "$stop"
            echo "Stop requested; current scan/push will finish before the worker exits."
        else
            echo "MVC worker is not running."
        fi
        ;;
    *)
        echo "Usage: $0 [start|status|tail|log|stop]" >&2
        exit 2
        ;;
esac
