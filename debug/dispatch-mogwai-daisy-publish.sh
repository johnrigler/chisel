#!/usr/bin/env bash
# Only existing idle dispatcher may drain explicit authenticated receipts.
set -euo pipefail
umask 077
[[ $# == 3 ]] || exit 2
core=$1 state=$2 revision=$3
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
[[ -d "$HOME/.config/fileproxy/mogwai-share-inbox" ]] || exit 0
# Status is private, overwritten atomically. Receipt-specific success is stored
# under the owner-only FileProxy results directory, not in a public transcript.
tmp=$(mktemp -- "$state/mogwai-daisy-share-status.XXXXXXXX")
trap 'rm -f -- "$tmp"' EXIT
result=0
timeout 110s python3 -B "$core/tools/mogwai_daisy_share_publish.py" >"$tmp" 2>/dev/null || result=$?
[[ -s "$tmp" ]] || exit 1
mv -- "$tmp" "$state/mogwai-daisy-share-status.json"
exit "$result"
