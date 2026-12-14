#!/usr/bin/env bash
# Read-only recovery inventory for annual checkouts; no provider calls or Git writes.
set -euo pipefail
source "$(dirname "$(realpath -- "$0")")/job-common.sh"
debug_job_init "${XDG_STATE_HOME:-$HOME/.local/state}/chisel/archive-reconcile"
debug_job_control "$@"
if [[ ${1:-} == _run ]]; then
    shift
    python3 -u "$core/tools/archive_reconcile_audit.py" "$@"
    exit $?
fi
if [[ ${1:-} == start ]]; then shift; fi
if (( $# == 0 )); then set -- 2023 2024 2025; fi
for year in "$@"; do
    [[ "$year" =~ ^20[0-9]{2}$ || "$year" == legacy ]] || { echo "Invalid archive year." >&2; exit 2; }
done
debug_job_start archive-reconcile "$@"
