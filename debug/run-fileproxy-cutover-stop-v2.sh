#!/usr/bin/env bash
# Explicitly authorized cohort-long downtime. No startup or annual mutation.
set -euo pipefail
umask 077
[[ $# == 3 ]] || exit 2
core=$1 state=$2 revision=$3
[[ "$revision" =~ ^[0-9a-f]{40}$ ]] || exit 2
[[ -f "$state/sync.enabled" && ! -e "$state/pause" ]] || exit 0
[[ $(git -C "$core" branch --show-current) == main ]] || exit 1
[[ $(git -C "$core" rev-parse HEAD) == "$revision" ]] || exit 1
[[ -e "/proc/$$/fd/8" && "$state/worker.lock" -ef "/proc/$$/fd/8" ]] || exit 1
flock -n 8 || exit 1

canonical() {
    local repo=$1 name=${2,,} url
    for url in "$(git -C "$repo" remote get-url origin)" "$(git -C "$repo" remote get-url --push origin)"; do
        case "${url,,}" in
            "https://github.com/johnrigler/$name"|"https://github.com/johnrigler/$name.git"|"git@github.com:johnrigler/$name"|"git@github.com:johnrigler/$name.git"|"ssh://git@github.com/johnrigler/$name"|"ssh://git@github.com/johnrigler/$name.git") ;;
            *) return 1 ;;
        esac
    done
}
canonical "$core" chisel || exit 1
source "$core/debug/dispatch-worktree.sh"
dispatch_worktree_safe || exit 1

old=f6003afa688bcf0d2a54c403edc560b532289fb4
fp_repo="$HOME/mnt/fileProxy"
[[ ! -L "$state" && -d "$state" ]] || exit 1
work=$(mktemp -d -- "$state/fileproxy-socket-fixture.XXXXXXXX")
trap 'rm -rf -- "$work"' EXIT
mkdir -m 700 -- "$work/old"
export GIT_NO_LAZY_FETCH=1 GIT_TERMINAL_PROMPT=0 GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1
unpack() {
    local pin=$1 dest=$2 obj=$fp_repo
    if ! canonical "$obj" fileProxy || ! git -C "$obj" cat-file -e "$pin^{commit}" 2>/dev/null; then
        obj="$work/objects.git"
        [[ -d "$obj" ]] || git init --bare --quiet "$obj" >/dev/null 2>&1 || return 1
        timeout 45s git -C "$obj" -c credential.helper= \
            -c 'credential.helper=!gh auth git-credential' \
            fetch --quiet --depth=1 --no-tags --no-write-fetch-head --no-recurse-submodules \
            --no-auto-maintenance --no-prune https://github.com/johnrigler/fileProxy.git "$pin" >/dev/null 2>&1 || return 1
    fi
    git -C "$obj" cat-file -e "$pin^{commit}" 2>/dev/null &&
        git -C "$obj" archive "$pin" -- fp.py fileproxy tools/fileProxy 2>/dev/null |
            tar -x --no-same-owner --no-same-permissions -C "$dest" >/dev/null 2>&1
}
printf 'observedAt=%s\nsourceRevision=%s\nreviewedOldFileProxyRevision=%s\n' \
    "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$revision" "$old"
if ! unpack "$old" "$work/old"; then
    printf '{"status":"blocked","reason":"reviewed-baseline-unavailable","productionChanges":false}\n'
    exit 78
fi
outage="$state/fileproxy-archive-v2-outage-v1"
if [[ -d "$outage" && ! -L "$outage" ]]; then
    shopt -s nullglob dotglob
    existing=("$outage"/*)
    [[ "${#existing[@]}" == 0 ]] || exit 78
else
    mkdir -m 700 -- "$outage"
fi
fixed_home=$HOME
timeout 25s env -i PATH=/usr/bin:/bin LC_ALL=C.UTF-8 HOME="$fixed_home" \
    PYTHONDONTWRITEBYTECODE=1 python3 -I -B "$core/tools/archive_v2_fileproxy_cutover_stop_v2.py" "$work/old" "$outage" 2>"$work/only-private-errors"
