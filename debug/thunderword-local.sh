#!/usr/bin/env bash
# Public address scan; script records a git-shareable transcript, no implicit commit.
set -euo pipefail
core=$(cd "$(dirname "$0")/.." && pwd -P)
archive=$(realpath "${1:-$core/../chisel_2026}")
direction="${2:-backfill}"
[[ "$direction" == backfill || "$direction" == latest ]] || exit 2
log=$(mktemp "$core/debug/thunderword-$(date -u +%Y%m%dT%H%M%SZ)-XXXXXX.ts")
printf -v command 'python3 -u %q --archive %q --direction %q --limit 25 --seconds 90 --apply' "$core/tools/thunderword_skulker.py" "$archive" "$direction"
echo "Transcript: $log"
script -q -e -f -c "$command" "$log"
