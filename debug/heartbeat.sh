#!/usr/bin/env bash
# Compatibility entry point; the single heartbeat implementation is dispatch.sh.
set -euo pipefail
exec /bin/bash "$(dirname -- "$(realpath -- "$0")")/dispatch.sh" "$@"
