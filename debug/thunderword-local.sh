#!/usr/bin/env bash
# Shared local runner, with a public transcript in Chisel's debug directory.
set -euo pipefail
core=$(cd "$(dirname "$0")/.." && pwd -P)
archive=$(realpath "${1:-$core/../chisel_2026}")
mode="${2:-backfill}"
[[ "$mode" == backfill || "$mode" == head ]] || exit 2
log=$(mktemp "$core/debug/thunderword-$(date -u +%Y%m%dT%H%M%SZ)-XXXXXX.ts")
args=(python3 -u "$archive/run_thunderword_local.py" --scanner "$core" --mode "$mode" --pages 1)
if [[ "${3:-}" == --push ]]; then args+=(--push); fi
printf -v command '%q ' "${args[@]}"
echo "Transcript: $log"
script -q -e -f -c "$command" "$log"
