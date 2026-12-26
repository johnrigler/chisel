#!/usr/bin/env bash
# One explicit owner-authorized private diagnostic export using existing idle dispatcher.
set -euo pipefail
umask 077
[[ $# == 3 ]] || exit 2
core=$1 state=$2 revision=$3
entry=debug/mogwai-direct-diagnostic-export-v3.ts
[[ "$revision" =~ ^[0-9a-f]{40}$ && -f "$state/sync.enabled" && ! -e "$state/pause" ]] || exit 0
[[ -e "/proc/$$/fd/8" && "$state/worker.lock" -ef "/proc/$$/fd/8" ]] || exit 1
flock -n 8 || exit 1
[[ $(git -C "$core" branch --show-current) == main && $(git -C "$core" rev-parse HEAD) == "$revision" ]] || exit 1
source "$core/debug/dispatch-worktree.sh"
dispatch_worktree_safe || exit 1
for u in "$(git -C "$core" remote get-url origin)" "$(git -C "$core" remote get-url --push origin)"; do
    case "$u" in
      https://github.com/johnrigler/chisel|https://github.com/johnrigler/chisel.git|git@github.com:johnrigler/chisel|git@github.com:johnrigler/chisel.git|ssh://git@github.com/johnrigler/chisel|ssh://git@github.com/johnrigler/chisel.git) ;;
      *) exit 1 ;;
    esac
done
if git -C "$core" cat-file -e "$revision:$entry" 2>/dev/null; then exit 0; fi
log="$state/mogwai-direct-diagnostic-export-v3.ts"
tmp="" idx=""
trap '[[ -z "$tmp" ]] || rm -f -- "$tmp"; [[ -z "$idx" ]] || rm -f -- "$idx" "$idx.lock"' EXIT
if [[ ! -f "$log" ]]; then
    tmp=$(mktemp -- "$state/direct-diagnostic.XXXXXXXX")
    result=0
    timeout 150s python3 -B "$core/debug/export-mogwai-direct-v3.py" "$core" >"$tmp" 2>/dev/null || result=$?
    # No result yet is ordinary; don't emit a public transcript or consume another
    # scheduler. Any access error remains private and can retry next idle tick.
    if [[ "$result" == 3 ]]; then exit 0; fi
    if [[ "$result" != 0 ]]; then exit 1; fi
    printf '\nCHISEL PRIVATE DIRECT DIAGNOSTICS V3 EXPORT EXIT CODE=0\n' >>"$tmp"
    mv -- "$tmp" "$log"
    tmp=""
fi
[[ -f "$state/sync.enabled" && ! -e "$state/pause" ]] || exit 0
idx=$(mktemp -- "$state/direct-diagnostic-index.XXXXXXXX")
rm -f -- "$idx"
export GIT_INDEX_FILE="$idx" GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never
git -C "$core" read-tree "$revision"
blob=$(git -C "$core" hash-object -w -- "$log")
git -C "$core" update-index --add --cacheinfo "100644,$blob,$entry"
tree=$(git -C "$core" write-tree)
commit=$(git -C "$core" commit-tree "$tree" -p "$revision" -m 'Record private diagnostic snapshot export status')
timeout 25s git -C "$core" push --quiet origin "$commit:refs/heads/main"
exit 10
