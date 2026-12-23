#!/usr/bin/env bash
# Publish verified classified metadata only, under existing dispatcher lock.
set -euo pipefail
umask 077
[[ $# == 3 ]] || exit 2
core=$1 state=$2 revision=$3
entry=debug/archive-visibility-classified-publication-v1.ts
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
log="$state/archive-visibility-classified-publication-v1.ts"
tmp="" idx=""
trap '[[ -z "$tmp" ]] || rm -f -- "$tmp"; [[ -z "$idx" ]] || rm -f -- "$idx" "$idx.lock"' EXIT
if [[ ! -f "$log" ]]; then
    tmp=$(mktemp -- "$state/archive-visibility-classified-publication.XXXXXXXX")
    result=0
    timeout 240s python3 -B "$core/tools/archive_visibility_publish_classified.py" "$core" "$state" >"$tmp" 2>/dev/null || result=$?
    printf '\nCHISEL ARCHIVE CLASSIFIED PUBLICATION EXIT CODE=%s\n' "$result" >>"$tmp"
    mv -- "$tmp" "$log"
    tmp=""
fi
[[ -f "$state/sync.enabled" && ! -e "$state/pause" ]] || exit 0
idx=$(mktemp -- "$state/archive-visibility-classified-publication-index.XXXXXXXX")
rm -f -- "$idx"
export GIT_INDEX_FILE="$idx" GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never
git -C "$core" read-tree "$revision"
blob=$(git -C "$core" hash-object -w -- "$log")
git -C "$core" update-index --add --cacheinfo "100644,$blob,$entry"
tree=$(git -C "$core" write-tree)
commit=$(git -C "$core" commit-tree "$tree" -p "$revision" -m 'Record existing BSV classified Portal publication')
timeout 25s git -C "$core" push --quiet origin "$commit:refs/heads/main"
