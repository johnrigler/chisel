#!/usr/bin/env bash
# Local rigler.org operator command. No browser credentials or public API.
set -euo pipefail
core=$(cd "$(dirname "$0")/.." && pwd -P)
proxy=${FILEPROXY_HOME:-"$core/../fileProxy"}
if [[ ! -f "$proxy/fp.py" ]]; then
    echo "FileProxy checkout not found; set FILEPROXY_HOME" >&2
    exit 1
fi
exec python3 "$proxy/fp.py" address-scan "$@"
