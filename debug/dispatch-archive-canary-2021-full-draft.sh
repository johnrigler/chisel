#!/usr/bin/env bash
# One approved, isolated archive relocation staging; called under the dispatcher lock.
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
entry=debug/archive-v2-canary-2021-full-draft-v1.ts
# The published result is the durable completion token.
if git -C "$core" cat-file -e "$revision:$entry" 2>/dev/null; then exit 0; fi
source "$core/debug/dispatch-worktree.sh"
dispatch_worktree_safe || exit 1
log="$state/archive-v2-canary-2021-full-draft-v1.ts"
tmp=""
idx=""
trap '[[ -z "$tmp" ]] || rm -f -- "$tmp"; [[ -z "$idx" ]] || rm -f -- "$idx" "$idx.lock"' EXIT
if [[ ! -f "$log" ]]; then
    tmp=$(mktemp -- "$state/archive-stage.XXXXXXXX")
    plan_dir=$(mktemp -d -- "$state/archive-v2-empty-rehearsal.XXXXXXXX")
    # No local working tree or ref changes. Staged tree object IDs
    # stay in the private state directory; only this transcript is published.
    result=0
    (cd -- "$core" && env -i PATH=/usr/bin:/bin SHELL=/bin/bash TERM=xterm GIT_NO_LAZY_FETCH=1 GIT_TERMINAL_PROMPT=0 GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1 SOURCE_REVISION="$revision" PRESERVED_DIR="$state/archive-v2-config-preview-v1" ARCHIVE_ROOT="$HOME/mnt/chisel_2021" CORE_REPO="$core" EXEMPLAR="$state/archive-v2-canary-2025-operator-publish-v1/push-scratch" TEMPLATES="$core/tools" REHEARSAL_DIR="$plan_dir" \
        timeout 1800s script -q -e -f -c 'python3 -B -I tools/archive_v2_canary_2021_full_candidate.py --chisel "$CORE_REPO" --base "$ARCHIVE_ROOT" --live "$ARCHIVE_ROOT" --exemplar "$EXEMPLAR" --templates "$TEMPLATES" --preservation "$PRESERVED_DIR" --state "$REHEARSAL_DIR"' "$tmp" </dev/null >/dev/null) || result=$?
    # Publish failure as a terminal result, not an automatic execution retry.
    # Keep the complete or partial plan in its private directory.
    printf '\nCHISEL ARCHIVE STAGE EXIT CODE=%s\n' "$result" >> "$tmp"
    if [[ ! -e "$state/archive-v2-canary-2021-full-draft-v1" ]]; then
        mv -T -- "$plan_dir" "$state/archive-v2-canary-2021-full-draft-v1"
    fi
    mv -f -- "$tmp" "$log"
    tmp=""
fi
grep -q 'CHISEL ARCHIVE STAGE EXIT CODE=' "$log" || exit 1
[[ -f "$state/sync.enabled" && ! -e "$state/pause" ]] || exit 0
# Publish only the fixed transcript, without changing the checkout or staging
# unrelated files. Ordinary fast-forward push; retry a rejected push next tick.
idx=$(mktemp -- "$state/archive-stage-index.XXXXXXXX")
rm -f -- "$idx"
export GIT_INDEX_FILE="$idx" GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never
export GIT_SSH_COMMAND="${GIT_SSH_COMMAND:-ssh} -o BatchMode=yes"
git -C "$core" read-tree "$revision"
blob=$(git -C "$core" hash-object -w -- "$log")
git -C "$core" update-index --add --cacheinfo "100644,$blob,$entry"
tree=$(git -C "$core" write-tree)
commit=$(git -C "$core" commit-tree "$tree" -p "$revision" -m 'Record 2021 full private archive candidate')
timeout 35s git -C "$core" push --quiet origin "$commit:refs/heads/main"
