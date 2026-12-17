#!/usr/bin/env bash
# Approved fixed workload; no inbox or ledger content is executable.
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
entry=debug/xec-public-announcements-001-v2.ts
if git -C "$core" cat-file -e "$revision:$entry" 2>/dev/null; then exit 0; fi
source "$core/debug/dispatch-worktree.sh"
dispatch_worktree_safe || exit 1
job="$state/xec-public-announcements-001"
mkdir -m 700 -p -- "$job"
chmod 700 -- "$job"
log="$job/terminal-v2.ts"
tmp=""
idx=""
deps=""
trap '[[ -z "$tmp" ]] || rm -f -- "$tmp"; [[ -z "$idx" ]] || rm -f -- "$idx" "$idx.lock"; [[ -z "$deps" ]] || rm -rf -- "$deps"' EXIT
export GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never
export GIT_SSH_COMMAND="${GIT_SSH_COMMAND:-ssh} -o BatchMode=yes"

extract() {
    local name=$1 repo=$2 sha=$3 src=$4 dest=$5 pin=$6 app_repo
    [[ "$sha" =~ ^[0-9a-f]{40}$ && "$pin" =~ ^[0-9a-f]{40}$ ]] || return 1
    if canonical "$repo" "$name" 2>/dev/null &&
       git -C "$repo" show "$sha:$src" > "$dest" 2>/dev/null &&
       [[ $(git -C "$core" hash-object -- "$dest") == "$pin" ]]; then
        return 0
    fi
    # The active production FileProxy checkout need not fetch an undeployed
    # library revision. Use the current owner GH login for this exact object;
    # verify both the commit's path and accepted Git blob bytes before import.
    case "$name" in
        fileProxy) app_repo=johnrigler/fileProxy ;;
        mogwai) app_repo=johnrigler/mogwai ;;
        *) return 1 ;;
    esac
    timeout 30s gh api --hostname github.com -H 'Accept: application/vnd.github.raw+json' \
        "repos/$app_repo/contents/$src?ref=$sha" > "$dest" 2>/dev/null || return 1
    [[ $(git -C "$core" hash-object -- "$dest") == "$pin" ]]
}
if [[ ! -f "$log" ]]; then
    fp="${HOME}/mnt/fileProxy"
    mog="${HOME}/mogwai"
    if [[ ! -e "$mog/.git" ]]; then mog="${HOME}/mnt/mogwai"; fi
    fp_pin=e00f0d2c1dbf65997e52289605835620df0d5463
    mog_pin=3ec66d26cd6da62a405fea73ca3dd78bb3875fde
    deps=$(mktemp -d -- "$job/deps.XXXXXXXX")
    mkdir -- "$deps/fileproxy"
    : > "$deps/fileproxy/__init__.py"
    tmp=$(mktemp -- "$job/receipt.XXXXXXXX")
    result=0
    failed_dependency=""
    extract fileProxy "$fp" "$fp_pin" fileproxy/xec_chronik.py "$deps/fileproxy/xec_chronik.py" 4fc1a5ad5d5b308ed52a376de617c93ce15740f0 || failed_dependency=fileproxy
    if [[ -z "$failed_dependency" ]]; then
        extract mogwai "$mog" "$mog_pin" tools/investigation.py "$deps/investigation.py" 6a4693ee5784c846398324d638d9dddc1f9d05e3 || failed_dependency=mogwai
    fi
    if [[ -z "$failed_dependency" ]]; then
        # Only the program's sanitized structured stdout is retained.
        (cd -- "$core" && env -i PATH=/usr/bin:/bin PYTHONPATH="$deps" PYTHONNOUSERSITE=1             timeout 245s python3 -s tools/xec_public_announcement_benchmark.py --state "$job"             --provider-state "${XDG_STATE_HOME:-$HOME/.local/state}/fileproxy/xec-chronik")             > "$tmp" 2>/dev/null || result=$?
    else
        printf '{"schema":"chisel-xec-block-announcement-benchmark-v1","workload":"xec-public-announcements-001","status":"blocked","stopReason":"pinned-dependency-unavailable","dependency":"%s"}\n' "$failed_dependency" > "$tmp"
        result=78
    fi
    if [[ $result == 124 ]]; then
        n=0
        if [[ -f "$job/slice-timeouts" ]]; then read -r n < "$job/slice-timeouts" || true; fi
        [[ "$n" =~ ^[0-2]$ ]] || n=0
        printf '%s\n' "$((n + 1))" > "$job/slice-timeouts"
        if (( n < 2 )); then exit 0; fi
        printf '{"schema":"chisel-xec-block-announcement-benchmark-v1","workload":"xec-public-announcements-001","status":"blocked","stopReason":"three-slice-timeouts"}\n' > "$tmp"
    else
        rm -f -- "$job/slice-timeouts"
    fi
    if [[ $result == 75 ]]; then
        mv -f -- "$tmp" "$job/progress.json"
        tmp=""
        exit 0
    fi
    {
        printf 'observedAt=%s\nsourceRevision=%s\nfileProxyRevision=%s\nmogwaiRevision=%s\n' \
            "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$revision" "$fp_pin" "$mog_pin"
        cat -- "$tmp"
        printf '\nCHISEL XEC BLOCK ANNOUNCEMENT BENCHMARK EXIT CODE=%s\n' "$result"
    } > "$tmp.sealed"
    mv -f -- "$tmp.sealed" "$log"
fi
grep -q '^CHISEL XEC BLOCK ANNOUNCEMENT BENCHMARK EXIT CODE=' "$log" || exit 1
[[ -f "$state/sync.enabled" && ! -e "$state/pause" ]] || exit 0
dispatch_worktree_safe || exit 1
[[ $(git -C "$core" rev-parse HEAD) == "$revision" ]] || exit 1
idx=$(mktemp -- "$job/index.XXXXXXXX")
rm -f -- "$idx"
export GIT_INDEX_FILE="$idx"
git -C "$core" read-tree "$revision"
blob=$(git -C "$core" hash-object -w -- "$log")
git -C "$core" update-index --add --cacheinfo "100644,$blob,$entry"
tree=$(git -C "$core" write-tree)
commit=$(git -C "$core" commit-tree "$tree" -p "$revision" -m 'Record eCash block benchmark with verified dependency transport')
timeout 35s git -C "$core" push --quiet origin "$commit:refs/heads/main"
