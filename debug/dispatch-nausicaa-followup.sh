#!/usr/bin/env bash
# One fixed approved follow-up using private pinned payload; called under the dispatcher lock.
set -euo pipefail
umask 077
[[ $# == 3 ]] || exit 2
core=$1 state=$2 revision=$3
[[ "$revision" =~ ^[0-9a-f]{40}$ ]] || exit 2
[[ -f "$state/sync.enabled" && ! -e "$state/pause" ]] || exit 0
[[ $(git -C "$core" branch --show-current) == main ]] || exit 1
[[ $(git -C "$core" rev-parse HEAD) == "$revision" ]] || exit 1
# Refuse manual invocation without the inherited dispatcher lock.
[[ -e "/proc/$$/fd/8" && "$state/worker.lock" -ef "/proc/$$/fd/8" ]] || exit 1
flock -n 8 || exit 1
for url in "$(git -C "$core" remote get-url origin)" "$(git -C "$core" remote get-url --push origin)"; do
    case "$url" in
        https://github.com/johnrigler/chisel|https://github.com/johnrigler/chisel.git|git@github.com:johnrigler/chisel|git@github.com:johnrigler/chisel.git|ssh://git@github.com/johnrigler/chisel|ssh://git@github.com/johnrigler/chisel.git) ;;
        *) exit 1 ;;
    esac
done
entry=debug/nausicaa-followup-v1.ts
# The published result is the durable completion token.
if git -C "$core" cat-file -e "$revision:$entry" 2>/dev/null; then exit 0; fi
source "$core/debug/dispatch-worktree.sh"
dispatch_worktree_safe || exit 1
log="$state/nausicaa-followup-v1.ts"
tmp=""
idx=""
trap '[[ -z "$tmp" ]] || rm -f -- "$tmp"; [[ -z "$idx" ]] || rm -f -- "$idx" "$idx.lock"' EXIT
if [[ ! -f "$log" ]]; then
    tmp=$(mktemp -- "$state/nausicaa-followup.XXXXXXXX")
    # Only the explicit issue comment; no body, address or credentials in public transcript.
    result=0
    (cd -- "$core" && env -i PATH=/usr/local/bin:/usr/bin:/bin HOME="$HOME" SHELL=/bin/bash TERM=xterm SOURCE_REVISION="$revision" \
        timeout 180s script -q -e -f -c 'printf "sourceRevision=%s\n" "$SOURCE_REVISION"; bash debug/post-nausicaa-followup.sh' "$tmp" </dev/null >/dev/null) || result=$?
    printf '\nCHISEL NAUSICAA FOLLOWUP EXIT CODE=%s\n' "$result" >> "$tmp"
    mv -f -- "$tmp" "$log"
    tmp=""
fi
grep -q 'CHISEL NAUSICAA FOLLOWUP EXIT CODE=' "$log" || exit 1
[[ -f "$state/sync.enabled" && ! -e "$state/pause" ]] || exit 0
# Publish only the fixed transcript, without changing the checkout or staging
# unrelated files. Ordinary fast-forward push; retry a rejected push next tick.
idx=$(mktemp -- "$state/nausicaa-followup-index.XXXXXXXX")
rm -f -- "$idx"
export GIT_INDEX_FILE="$idx" GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never
export GIT_SSH_COMMAND="${GIT_SSH_COMMAND:-ssh} -o BatchMode=yes"
git -C "$core" read-tree "$revision"
blob=$(git -C "$core" hash-object -w -- "$log")
git -C "$core" update-index --add --cacheinfo "100644,$blob,$entry"
tree=$(git -C "$core" write-tree)
commit=$(git -C "$core" commit-tree "$tree" -p "$revision" -m 'Record Nausicaa follow-up operation')
timeout 35s git -C "$core" push --quiet origin "$commit:refs/heads/main"
