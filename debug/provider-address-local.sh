#!/usr/bin/env bash
# Run on rigler.org; never export provider keys into the transcript.
set -euo pipefail
core=$(cd "$(dirname "$0")/.." && pwd -P)
log=$(mktemp "$core/debug/provider-address-$(date -u +%Y%m%dT%H%M%SZ)-XXXXXX.ts")
args=(python3 -u "$core/tools/provider_address_scan.py" "$@")
printf -v command '%q ' "${args[@]}"
echo "Transcript: $log"
script -q -e -f -c "$command" "$log"
