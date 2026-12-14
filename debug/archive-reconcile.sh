#!/usr/bin/env bash
# Audit, publish or synchronize recovered annual captures through the shared debug lifecycle.
set -euo pipefail
source "$(dirname "$(realpath -- "$0")")/job-common.sh"
debug_job_init "${XDG_STATE_HOME:-$HOME/.local/state}/chisel/archive-reconcile"

debug_job_after_record() {
    debug_job_publish_transcript "$1" "$2" "Capture annual archive recovery transcript"
}

debug_job_control "$@"
if [[ ${1:-} == _run ]]; then
    shift
    if [[ ${1:-} == --push ]]; then
        shift
        exec python3 -u "$core/tools/archive_reconcile_publish.py" "$@"
    fi
    if [[ ${1:-} == --sync ]]; then
        shift
        exec python3 -u "$core/tools/archive_reconcile_sync.py" "$@"
    fi
    exec python3 -u "$core/tools/archive_reconcile_audit.py" "$@"
fi
if [[ ${1:-} == start ]]; then shift; fi
mode=()
if [[ ${1:-} == --push || ${1:-} == --sync ]]; then mode=("$1"); shift; fi
if (( $# == 0 )); then set -- 2023 2024 2025; fi
for year in "$@"; do
    [[ "$year" =~ ^20[0-9]{2}$ || "$year" == legacy ]] || { echo "Invalid archive year." >&2; exit 2; }
    if (( ${#mode[@]} )) && [[ ! "$year" =~ ^202[345]$ ]]; then
        echo "Recovery publication and synchronization currently support 2023–2025 only." >&2
        exit 2
    fi
done
debug_job_start archive-reconcile "${mode[@]}" "$@"
