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
entry=debug/archive-v2-2022-public-bsv-only-private-draft-v2.ts
# The published result is the durable completion token.
if git -C "$core" cat-file -e "$revision:$entry" 2>/dev/null; then exit 0; fi
source "$core/debug/dispatch-worktree.sh"
dispatch_worktree_safe || exit 1
log="$state/archive-v2-2022-public-bsv-only-private-draft-v2.ts"
tmp=""
idx=""
trap '[[ -z "$tmp" ]] || rm -f -- "$tmp"; [[ -z "$idx" ]] || rm -f -- "$idx" "$idx.lock"' EXIT
if [[ ! -f "$log" ]]; then
    tmp=$(mktemp -- "$state/archive-stage.XXXXXXXX")
    plan_dir=$(mktemp -d -- "$state/archive-v2-reconcile-rehearsal.XXXXXXXX")
    # No local working tree or ref changes. Staged tree object IDs
    # stay in the private state directory; only this transcript is published.
    result=0
    (cd -- "$core" && env -i PATH=/usr/bin:/bin SHELL=/bin/bash TERM=xterm GIT_NO_LAZY_FETCH=1 GIT_TERMINAL_PROMPT=0 GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1 SOURCE_REVISION="$revision" ARCHIVE_ROOT="$HOME/mnt/chisel_2022" PRESERVED_DIR="$state/archive-v2-preservation-v1/chisel_2022" CLASSIFIED="$state/archive-v2-2022-custody-classify-v1/2022-classification.json" REHEARSAL_DIR="$plan_dir" CORE_PATH="$core" VERIFIED_CARRY="$state/archive-v2-2022-polygon-private-carry-v2/polygon-carry" GIT_ALLOW_PROTOCOL="" VERIFIED_MANIFEST="$state/archive-v2-2022-private-union-v2/manifest/archive-json-v2-private-review.json" PREVIOUS_SCRATCH="$state/archive-v2-2022-public-bsv-only-private-draft-v1/draft" EXEMPLAR="$HOME/mnt/chisel_2025" \
        timeout 4200s script -q -e -f -c 'bash tools/archive-v2-2022-bsv-only-run-v2.sh "$CORE_PATH" "$ARCHIVE_ROOT" "$EXEMPLAR" "$VERIFIED_MANIFEST" "$VERIFIED_CARRY" "$CLASSIFIED" "$REHEARSAL_DIR" "$PREVIOUS_SCRATCH"' "$tmp" </dev/null >/dev/null) || result=$?
    # Publish failure as a terminal result, not an automatic execution retry.
    # Keep the complete or partial plan in its private directory.
    printf '\nCHISEL ARCHIVE STAGE EXIT CODE=%s\n' "$result" >> "$tmp"
    if [[ ! -e "$state/archive-v2-2022-public-bsv-only-private-draft-v2" ]]; then
        mv -T -- "$plan_dir" "$state/archive-v2-2022-public-bsv-only-private-draft-v2"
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
commit=$(git -C "$core" commit-tree "$tree" -p "$revision" -m 'Record staged 2022 BSV-only retry with bounded diagnostics')
timeout 35s git -C "$core" push --quiet origin "$commit:refs/heads/main"
