#!/usr/bin/env bash
# One bounded Bitcoin Thunderword scan through the shared detached launcher.
set -euo pipefail
source "$(dirname "$(realpath -- "$0")")/job-common.sh"
debug_job_init "${XDG_STATE_HOME:-$HOME/.local/state}/chisel/thunderword"
debug_job_control "$@"
if [[ ${1:-} == _run ]]; then
    shift
    archive=$1; mode=$2; shift 2
    args=(python3 -u "$archive/run_thunderword_local.py" --scanner "$core" --mode "$mode" --pages 1)
    if [[ ${1:-} == --push ]]; then args+=(--push); fi
    rc=0
    "${args[@]}" || rc=$?
    printf 'CHISEL DEBUG COMPLETE %s exit=%s\n' "$(date -u -Is)" "$rc"
    exit "$rc"
fi
if [[ ${1:-} == start ]]; then shift; fi
archive=$(realpath "${1:-$core/../chisel_2026}")
mode="${2:-backfill}"
[[ "$mode" == backfill || "$mode" == head ]] || exit 2
[[ -f "$archive/run_thunderword_local.py" ]] || { echo "Missing annual scanner." >&2; exit 1; }
if [[ ${3:-} == --push ]]; then
    debug_job_start thunderword "$archive" "$mode" --push
else
    debug_job_start thunderword "$archive" "$mode"
fi
