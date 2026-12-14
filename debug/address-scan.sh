#!/usr/bin/env bash
# FileProxy-backed address capture with the same detached debug lifecycle.
set -euo pipefail
core=$(cd "$(dirname "$0")/.." && pwd -P)
case "${1:-}" in
    status|tail|log) exec bash "$core/debug/provider-address-local.sh" "$@" ;;
    start) shift ;;
esac
exec bash "$core/debug/provider-address-local.sh" --fileproxy-engine "$@"
