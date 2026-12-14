#!/usr/bin/env bash
# Audit, publish or synchronize recovered annual captures through the shared debug lifecycle.
set -euo pipefail
source "$(dirname "$(realpath -- "$0")")/job-common.sh"
debug_job_init "${XDG_STATE_HOME:-$HOME/.local/state}/chisel/archive-reconcile"

debug_job_after_record() {
    local log=$1 rc=$2 relative url
    ((rc == 0)) || return "$rc"
    # Successful publication and synchronization runs opt in to transcript upload.
    grep -q '^CHISEL DEBUG COMPLETE' "$log" || return 0
    [[ $(git -C "$core" branch --show-current) == main ]] || return 1
    for url in "$(git -C "$core" remote get-url origin)" "$(git -C "$core" remote get-url --push origin)"; do
        case "$url" in
            https://github.com/johnrigler/chisel|https://github.com/johnrigler/chisel.git|git@github.com:johnrigler/chisel|git@github.com:johnrigler/chisel.git|ssh://git@github.com/johnrigler/chisel|ssh://git@github.com/johnrigler/chisel.git) ;;
            *) return 1 ;;
        esac
    done
    git -C "$core" diff --quiet && git -C "$core" diff --cached --quiet || return 1
    git -C "$core" fetch origin main && git -C "$core" merge --ff-only origin/main || return 1
    [[ $(git -C "$core" rev-parse HEAD) == $(git -C "$core" rev-parse origin/main) ]] || return 1
    relative="debug/${log##*/}"
    git -C "$core" add -- "$relative" &&
        git -C "$core" commit --only -m "Capture annual archive recovery transcript" -- "$relative" &&
        git -C "$core" push origin HEAD:main || return 1
    printf 'Published: https://github.com/johnrigler/chisel/blob/main/%s\n' "$relative"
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
