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
entry=debug/xec-communication-001-v1.ts
resume=()
if git -C "$core" cat-file -e "$revision:$entry" 2>/dev/null; then
    [[ $(git -C "$core" rev-parse "$revision:$entry") == 77a71f62b0c29631f636135adc7b78ce8b7dddc6 ]] || exit 0
    entry=debug/xec-communication-001-staging-v2.ts
    resume=(--resume-staging)
    if git -C "$core" cat-file -e "$revision:$entry" 2>/dev/null; then
        # Only expand the successfully staged, reviewed checkpoint.
        [[ $(git -C "$core" rev-parse "$revision:$entry") == 06ba2e297e2e9221c8ddec4a70247af87b94bb1e ]] || exit 0
        entry=debug/xec-communication-001-staging-v3.ts
        if git -C "$core" cat-file -e "$revision:$entry" 2>/dev/null; then exit 0; fi
        resume=(--resume-staging --archive-limit 10)
    fi
fi
source "$core/debug/dispatch-worktree.sh"
dispatch_worktree_safe || exit 1
job="$state/xec-communication-001"
mkdir -m 700 -p -- "$job"
chmod 700 -- "$job"
log="$job/terminal.ts"
if (( ${#resume[@]} )); then log="$job/staging-v2.ts"; fi
if (( ${#resume[@]} > 1 )); then log="$job/staging-v3.ts"; fi
tmp=""
idx=""
deps=""
trap '[[ -z "$tmp" ]] || rm -f -- "$tmp"; [[ -z "$idx" ]] || rm -f -- "$idx" "$idx.lock"; [[ -z "$deps" ]] || rm -rf -- "$deps"' EXIT
export GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never
export GIT_SSH_COMMAND="${GIT_SSH_COMMAND:-ssh} -o BatchMode=yes"

extract() {
    local name=$1 repo=$2 sha=$3 src=$4 dest=$5
    canonical "$repo" "$name" || return 1
    if ! git -C "$repo" cat-file -e "$sha^{commit}" 2>/dev/null; then
        # Fetch only the reviewed immutable object, not a branch. Never touch
        # the working files, current branch, or remote-tracking branch.
        timeout 35s git -C "$repo" fetch --quiet --no-tags --no-write-fetch-head origin "$sha" >/dev/null 2>&1 || return 1
    fi
    git -C "$repo" show "$sha:$src" > "$dest"
}
if [[ ! -f "$log" ]]; then
    fp="${HOME}/mnt/fileProxy"
    mog="${HOME}/mogwai"
    if [[ ! -e "$mog/.git" ]]; then mog="${HOME}/mnt/mogwai"; fi
    fp_pin=1b8d5eb742577b8397e63edc12e975abd4ab8089
    mog_pin=3ec66d26cd6da62a405fea73ca3dd78bb3875fde
    deps=$(mktemp -d -- "$job/deps.XXXXXXXX")
    mkdir -- "$deps/fileproxy"
    : > "$deps/fileproxy/__init__.py"
    tmp=$(mktemp -- "$job/receipt.XXXXXXXX")
    result=0
    if extract fileProxy "$fp" "$fp_pin" fileproxy/xec_chronik.py "$deps/fileproxy/xec_chronik.py" 2>/dev/null &&
       extract mogwai "$mog" "$mog_pin" tools/investigation.py "$deps/investigation.py" 2>/dev/null; then
        # Only the program's sanitized structured stdout is retained.
        (cd -- "$core" && env -i PATH=/usr/bin:/bin PYTHONPATH="$deps" PYTHONNOUSERSITE=1             timeout 130s python3 -s tools/xec_investigation.py --state "$job"             --provider-state "${XDG_STATE_HOME:-$HOME/.local/state}/fileproxy/xec-chronik" "${resume[@]}")             > "$tmp" 2>/dev/null || result=$?
    else
        printf '{"schema":"chisel-xec-investigation-v1","workload":"xec-communication-001","status":"blocked","stopReason":"pinned-dependency-unavailable"}\n' > "$tmp"
        result=78
    fi
    if [[ $result == 124 ]]; then
        n=0
        if [[ -f "$job/slice-timeouts" ]]; then read -r n < "$job/slice-timeouts" || true; fi
        [[ "$n" =~ ^[0-2]$ ]] || n=0
        printf '%s\n' "$((n + 1))" > "$job/slice-timeouts"
        if (( n < 2 )); then exit 0; fi
        printf '{"schema":"chisel-xec-investigation-v1","workload":"xec-communication-001","status":"blocked","stopReason":"three-slice-timeouts"}\n' > "$tmp"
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
        printf '\nCHISEL XEC INVESTIGATION EXIT CODE=%s\n' "$result"
    } > "$tmp.sealed"
    mv -f -- "$tmp.sealed" "$log"
fi
grep -q '^CHISEL XEC INVESTIGATION EXIT CODE=' "$log" || exit 1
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
commit=$(git -C "$core" commit-tree "$tree" -p "$revision" -m 'Record xec-communication-001 dispatcher result')
timeout 35s git -C "$core" push --quiet origin "$commit:refs/heads/main"
