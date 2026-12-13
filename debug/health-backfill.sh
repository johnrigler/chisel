#!/usr/bin/env bash
# Foreground, read-only ledger diagnostics; publishes only the finished transcript.
set -uo pipefail
umask 077
self=$(realpath -- "$0") || exit 1
core=$(cd -- "$(dirname -- "$self")/.." && pwd -P) || exit 1
archive="$core/../chisel_2026"
export GIT_TERMINAL_PROMPT=0
export GCM_INTERACTIVE=never
export GIT_SSH_COMMAND="${GIT_SSH_COMMAND:-ssh} -o BatchMode=yes"

expected_remote() {
    local dir=$1 repo=$2 url
    for url in "$(git -C "$dir" remote get-url origin 2>/dev/null)" "$(git -C "$dir" remote get-url --push origin 2>/dev/null)"; do
        case "$url" in
            "https://github.com/johnrigler/$repo"|"https://github.com/johnrigler/$repo.git"|"git@github.com:johnrigler/$repo"|"git@github.com:johnrigler/$repo.git"|"ssh://git@github.com/johnrigler/$repo.git") ;;
            *) return 1 ;;
        esac
    done
}

if [[ ${1:-} == --record ]]; then
    printf 'Chisel diagnostics started: %s\n' "$(date -u -Is)"
    printf 'Core revision: '; git -C "$core" rev-parse HEAD
    printf '\n=== Worker process counts ===\n'
    for worker in mvc_skulker bsv_skulker mvc_ingest bsv_forward run_mvc_local run_bsv_local thunderword_scan run_thunderword_local fileProxy; do
        printf '%s: ' "$worker"
        pgrep -fc "[$(printf '%s' "$worker" | cut -c1)]${worker:1}" || true
    done
    printf '\n=== Core regression tests ===\n'
    (cd "$core" && bash test.sh core)
    tests=$?
    printf 'Core tests exit: %s\n' "$tests"
    printf '\n=== Bitcoin zero-address backfill ===\n'
    scan=125
    if [[ ! -f "$archive/run_thunderword_local.py" ]]; then
        echo 'Skipped: annual archive runner missing.'
    elif ! expected_remote "$archive" chisel_2026; then
        echo 'Skipped: unexpected archive origin.'
    elif pgrep -f '[t]hunderword_scan\.py|[r]un_thunderword_local\.py' >/dev/null; then
        echo 'Skipped: an existing Bitcoin address scan is running.'
    elif [[ -n $(git -C "$archive" status --porcelain) ]]; then
        echo 'Skipped: archive working tree is not clean; no changes discarded.'
    else
        (cd "$archive" && python3 -u run_thunderword_local.py --mode backfill --pages 10 --push)
        scan=$?
    fi
    printf '\nCore tests exit: %s; Bitcoin scan exit: %s (125 = skipped)\n' "$tests" "$scan"
    printf 'CHISEL DEBUG COMPLETE %s\n' "$(date -u -Is)"
    exit 0
fi

if [[ $# != 0 ]]; then echo "Usage: bash $0" >&2; exit 2; fi
for tool in script git python3 pgrep flock realpath mktemp; do
    command -v "$tool" >/dev/null || { echo "Missing command: $tool" >&2; exit 1; }
done
[[ $(git -C "$core" branch --show-current) == main ]] || { echo 'Use main.' >&2; exit 1; }
expected_remote "$core" chisel || { echo 'Unexpected Chisel origin; refusing publication.' >&2; exit 1; }
state="${XDG_STATE_HOME:-$HOME/.local/state}/chisel"
mkdir -p -- "$state" || exit 1
exec 9>"$state/health-backfill.lock"
flock -n 9 || { echo 'Diagnostic session already running.' >&2; exit 1; }
log=$(mktemp "$core/debug/health-$(date -u +%Y%m%dT%H%M%SZ)-XXXXXX.ts") || exit 1
printf 'Public transcript: %s\nDo not enter secrets into this session. Ctrl+C can interrupt it.\n' "$log"
printf -v command 'bash %q --record' "$self"
SHELL=/bin/bash script -q -e -f -c "$command" "$log"
rc=$?
if ((rc != 0)) || ! grep -q '^CHISEL DEBUG COMPLETE ' "$log"; then
    echo "Incomplete session: transcript retained locally at $log; not published."
    exit 1
fi
# The PTY is closed. Only this transcript is eligible for publication.
if ! git -C "$core" diff --quiet || ! git -C "$core" diff --cached --quiet; then
    echo "Tracked local changes: transcript retained at $log; not published."
    exit 1
fi
if ! git -C "$core" fetch origin main || ! git -C "$core" merge --ff-only origin/main || [[ $(git -C "$core" rev-parse HEAD) != $(git -C "$core" rev-parse origin/main) ]]; then
    echo "Unable to synchronize safely: transcript retained at $log; not published."
    exit 1
fi
relative="debug/${log##*/}"
if ! git -C "$core" add -- "$relative" || ! git -C "$core" commit --only -m "Capture Chisel health and Bitcoin backfill transcript" -- "$relative"; then
    echo "Commit failed; transcript retained at $log."
    exit 1
fi
if ! git -C "$core" push origin HEAD:main; then
    echo 'Push failed; local transcript commit retained. Do not force push.'
    exit 1
fi
printf 'Published: https://github.com/johnrigler/chisel/blob/main/%s\n' "$relative"
