#!/usr/bin/env bash
# Common continuous UTXO worker; the small ledger entry point sets coin.
set -euo pipefail
source "$(dirname "$(realpath -- "$0")")/job-common.sh"
state_dir="${XDG_STATE_HOME:-$HOME/.local/state}/chisel/$coin"
if [[ "$coin" == mvc ]]; then state_dir="${CHISEL_MVC_STATE:-$state_dir}"; fi
debug_job_init "$state_dir"
archive=$(realpath -m -- "$core/../chisel_2026")
stop="$state/stop"
debug_job_preflight() {
    [[ -f "$archive/run_utxo_local.py" ]] || { echo "Missing archive runner; update archive first." >&2; return 1; }
    rm -f -- "$stop"
}
debug_job_control "$@"
case "${1:-start}" in
    start)
        debug_job_start "$coin"
        ;;
    _run)
        trap 'echo "Worker exit: $(date -Is)"' EXIT
        echo "${coin^^} worker started: $(date -Is)"
        echo "Archive: $archive"
        delay=15
        while [[ ! -e "$stop" ]]; do
            echo "${coin^^} scan slice: $(date -Is)"
            if python3 -u "$archive/run_utxo_local.py" --coin "$coin" --scanner "$core" --blocks 1 --seconds 60; then
                delay=15
            else
                rc=$?
                if [[ "$rc" != 75 ]]; then exit "$rc"; fi
                delay=$((delay * 2))
                if ((delay > 900)); then delay=900; fi
                echo "${coin^^} checkpoint stalled; retrying in ${delay}s."
            fi
            for ((i=0;i<delay;i++)); do
                [[ ! -e "$stop" ]] || break
                sleep 1
            done
        done
        echo "Graceful stop requested; last slice finished."
        ;;
    # Preserve the previous entry point for already launched supervisors.
    _loop)
        exec bash "$self" _run
        ;;
    stop)
        if debug_job_running; then
            touch -- "$stop"
            echo "Stop requested; current scan/push will finish before the worker exits."
        else
            echo "Worker is not running."
        fi
        ;;
    *)
        echo "Usage: $0 [start|status|tail|log|stop]" >&2
        exit 2
        ;;
esac
