#!/usr/bin/env bash
# Continue a persistent visibility sweep under the same idle dispatcher lock.
set -euo pipefail
umask 077
[[ $# == 3 ]] || exit 2
core=$1 state=$2 revision=$3
entry=debug/archive-visibility-progress-v1.ts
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

pending="$state/archive-visibility-sweep-pending.json"
[[ ! -L "$pending" ]] || exit 1
# If the previous push finished but the worker was interrupted before cleanup,
# reconcile by exact blob identity instead of repeating the publication.
if [[ -f "$pending" ]]; then
    blob=$(git -C "$core" hash-object -- "$pending")
    current=$(git -C "$core" rev-parse "$revision:$entry" 2>/dev/null || true)
    if [[ "$blob" == "$current" ]]; then rm -- "$pending"; fi
fi
if [[ ! -f "$pending" ]]; then
    timeout 1500s python3 -B "$core/tools/archive_visibility_sweep.py" "$core" "$state" >/dev/null 2>&1 || exit 1
fi
[[ -f "$pending" && ! -L "$pending" ]] || exit 0
[[ -f "$state/sync.enabled" && ! -e "$state/pause" ]] || exit 0
idx=$(mktemp -- "$state/archive-visibility-sweep-index.XXXXXXXX")
rm -f -- "$idx"
trap 'rm -f -- "$idx" "$idx.lock"' EXIT
export GIT_INDEX_FILE="$idx" GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never
git -C "$core" read-tree "$revision"
blob=$(git -C "$core" hash-object -w -- "$pending")
git -C "$core" update-index --add --cacheinfo "100644,$blob,$entry"
tree=$(git -C "$core" write-tree)
commit=$(git -C "$core" commit-tree "$tree" -p "$revision" -m 'Record grouped archive visibility sweep progress')
timeout 25s git -C "$core" push --quiet origin "$commit:refs/heads/main"
rm -- "$pending"
