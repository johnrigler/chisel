#!/usr/bin/env bash
# Both address launchers share the common debug job lock and transcript.
set -euo pipefail
source "$(dirname "$(realpath -- "$0")")/job-common.sh"
debug_job_init "${XDG_STATE_HOME:-$HOME/.local/state}/chisel/address-scan"
debug_job_preflight() {
    if pgrep -f '[p]ython3? .*provider_address_scan[.]py|[p]ython3? .*fp[.]py address-scan' >/dev/null; then
        echo "An existing address scanner is running outside this launcher." >&2
        return 1
    fi
}
debug_job_after_record() {
    # Only the explicit resumable publish command opts into log upload.
    grep -q '^ADDRESS CHECKPOINT RUN COMPLETE' "$1" || return 0
    debug_job_publish_transcript "$1" "$2" "Capture resumable address scan transcript"
}
debug_job_control "$@"
if [[ ${1:-} == _run ]]; then
    engine=$2; shift 2
    rc=0
    echo "Address scan started: $(date -u -Is)"
    case "$engine" in
        fileproxy) python3 -u "${FILEPROXY_HOME:-$core/../fileProxy}/fp.py" address-scan "$@" || rc=$? ;;
        chisel) python3 -u "$core/tools/provider_address_scan.py" "$@" || rc=$? ;;
        *) exit 2 ;;
    esac
    printf 'CHISEL DEBUG COMPLETE %s exit=%s\n' "$(date -u -Is)" "$rc"
    if [[ "$engine" == fileproxy && "$rc" == 0 ]]; then
        for arg in "$@"; do
            if [[ "$arg" == --resume ]]; then echo "ADDRESS CHECKPOINT RUN COMPLETE"; break; fi
        done
    fi
    exit "$rc"
fi
if [[ ${1:-} == start ]]; then shift; fi
engine=chisel
if [[ ${1:-} == --fileproxy-engine ]]; then engine=fileproxy; shift; fi
if [[ "$engine" == chisel && $# == 0 ]]; then set -- --probe; fi
debug_job_start provider-address "$engine" "$@"
