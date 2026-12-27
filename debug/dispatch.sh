#!/usr/bin/env bash
# Idle heartbeat and locally enabled fast-forward synchronization.
set -euo pipefail
umask 077
core=$(cd -- "$(dirname -- "$(realpath -- "$0")")/.." && pwd -P)
source "$core/debug/dispatch-worktree.sh"
jobs="${XDG_STATE_HOME:-$HOME/.local/state}/chisel"
state="$jobs/dispatch"
mkdir -p -- "$state"
chmod 700 -- "$state"
case "${1:-tick}" in
    status)
        if [[ -f "$state/heartbeat.json" ]]; then cat -- "$state/heartbeat.json"
        else echo "No completed heartbeat yet."; fi
        if [[ -e "$state/pause" ]]; then echo "Dispatcher paused."; fi
        exit 0 ;;
    sync-on) : > "$state/sync.enabled"; echo "Idle synchronization enabled."; exit 0 ;;
    sync-off) rm -f -- "$state/sync.enabled"; echo "Idle synchronization disabled."; exit 0 ;;
    tick) ;;
    *) echo "Usage: $0 [tick|status|sync-on|sync-off]" >&2; exit 2 ;;
esac
exec 8>"$state/worker.lock"
flock -n 8 || exit 0
[[ ! -e "$state/pause" ]] || exit 0
# Respect existing debug workers (including pre-bootstrap launches).
shopt -s nullglob
locks=("$jobs"/*/worker.lock)
if [[ -n "${CHISEL_MVC_STATE:-}" ]]; then locks+=("$CHISEL_MVC_STATE/worker.lock"); fi
for lock in "${locks[@]}"; do
    [[ "$lock" != "$state/worker.lock" && -f "$lock" ]] || continue
    if ! flock -n "$lock" true; then exit 0; fi
done
# Default is read-only; updates require local opt-in.
export GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never
unset GIT_TRACE GIT_TRACE_PACKET GIT_TRACE_CURL GIT_CURL_VERBOSE GIT_TRACE2 GIT_TRACE2_EVENT GIT_TRACE2_PERF
local_rev=$(git -C "$core" rev-parse HEAD 2>/dev/null) || exit 1
[[ "$local_rev" =~ ^[0-9a-f]{40}$ ]] || exit 1
remote_rev=
status=unreachable
if reply=$(timeout 20s git -C "$core" ls-remote --exit-code https://github.com/johnrigler/chisel.git refs/heads/main 2>/dev/null); then
    read -r remote_rev ref <<< "$reply"
    if [[ "$remote_rev" =~ ^[0-9a-f]{40}$ && "$ref" == refs/heads/main ]]; then
        if [[ "$local_rev" == "$remote_rev" ]]; then status=current
        else status=revision-differs; fi
    else remote_rev=; status=invalid-response; fi
fi
sync_enabled=false
sync_status=disabled
if [[ -f "$state/sync.enabled" ]]; then
    sync_enabled=true
    sync_status=not-needed
    if [[ "$status" == revision-differs ]]; then
        origin=$(git -C "$core" remote get-url origin 2>/dev/null || true)
        case "$origin" in
            https://github.com/johnrigler/chisel|https://github.com/johnrigler/chisel.git|git@github.com:johnrigler/chisel|git@github.com:johnrigler/chisel.git|ssh://git@github.com/johnrigler/chisel|ssh://git@github.com/johnrigler/chisel.git)
                if [[ $(git -C "$core" branch --show-current) != main ]]; then
                    sync_status=wrong-branch
                elif ! dispatch_worktree_safe; then
                    sync_status=dirty-worktree
                elif ! timeout 40s git -C "$core" fetch --quiet --no-tags origin refs/heads/main:refs/remotes/origin/main; then
                    sync_status=fetch-failed
                elif [[ $(git -C "$core" rev-parse refs/remotes/origin/main) != "$remote_rev" ]]; then
                    sync_status=remote-changed
                elif ! git -C "$core" merge-base --is-ancestor "$local_rev" "$remote_rev"; then
                    sync_status=not-fast-forward
                elif ! dispatch_worktree_safe || [[ $(git -C "$core" rev-parse HEAD) != "$local_rev" ]]; then
                    sync_status=checkout-changed
                elif [[ ! -f "$state/sync.enabled" ]]; then
                    sync_status=disabled
                    sync_enabled=false
                elif git -C "$core" -c core.hooksPath=/dev/null merge --quiet --ff-only --no-overwrite-ignore "$remote_rev"; then
                    local_rev=$(git -C "$core" rev-parse HEAD)
                    sync_status=updated
                    status=current
                else
                    sync_status=merge-failed
                fi ;;
            *) sync_status=wrong-origin ;;
        esac
    fi
fi
tmp=$(mktemp -- "$state/heartbeat.XXXXXXXX")
trap 'rm -f -- "$tmp"' EXIT
printf '{"schema":"chisel-dispatch-heartbeat-v1","observedAt":"%s","status":"%s","localRevision":"%s","remoteRevision":"%s","syncEnabled":%s,"syncStatus":"%s"}\n' \
    "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$status" "$local_rev" "$remote_rev" "$sync_enabled" "$sync_status" > "$tmp"
mv -f -- "$tmp" "$state/heartbeat.json"

# Deploy the tested V2 thumbnail-path repair through the normal exact listener rollout.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-29-v1.ts" 2>/dev/null &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-30-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-30.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy 1.0.30 thumbnail rollout receipt needs verification.\n' >&2
    fi
    exit 0
fi

# Operator authorized Archive V2 visibility audit; roll out the tested FileProxy release first.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-29-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-29.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy 1.0.29 visibility audit receipt needs verification.\n' >&2
    fi
    exit 0
fi

# Align the single live checkout and rebuild FileProxy's existing catalog after promotion.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-visibility-promote-v1.ts" 2>/dev/null &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-visibility-sync-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-visibility-sync.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive visibility sync receipt needs verification.\n' >&2
    fi
    exit 0
fi

# Publish only the sealed, native and Merkle-verified archive pair plus one derived row.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-visibility-preserve-v1.ts" 2>/dev/null &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-visibility-promote-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-visibility-promote.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive visibility promotion receipt needs verification.\n' >&2
    fi
    exit 0
fi

# Preserve the local-only MVC native pair and stage a candidate, without public writes.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-visibility-reconcile-v1.ts" 2>/dev/null &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-visibility-preserve-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-visibility-preserve.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive visibility preservation receipt needs verification.\n' >&2
    fi
    exit 0
fi

# After the visibility sample, classify local/public Git history without mutating custody.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-29-v1.ts" 2>/dev/null &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-visibility-reconcile-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-visibility-reconcile.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive visibility reconciliation receipt needs verification.\n' >&2
    fi
    exit 0
fi

# Run the operator-authorized, receipt-gated FileProxy rollout as an idle job.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-28-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-28.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy 1.0.28 rollout receipt needs verification.\n' >&2
    fi
    exit 0
fi

# A locally enabled, synchronized tick may run the one approved smoke test.
# Never run newly downloaded code until the next invocation.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]]; then
    if ! bash "$core/debug/dispatch-smoke.sh" "$core" "$state" "$local_rev"; then
        printf 'Dispatcher smoke test or publication failed; local transcript retained.\n' >&2
    fi
fi

# One approved local archive audit after the smoke result is present.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] && git -C "$core" cat-file -e "$local_rev:debug/dispatch-smoke-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-audit.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive audit or publication failed; local transcript retained.\n' >&2
    fi
fi

# Produce a pinned plan from current public archive trees, with local checkout
# blockers and no custody changes. The audit has to have completed first.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] && git -C "$core" cat-file -e "$local_rev:debug/archive-v2-audit-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-plan.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive relocation preparation or publication failed; local transcript retained.\n' >&2
    fi
fi

# Stage exact public snapshots in isolated indexes only after the plan exists.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] && git -C "$core" cat-file -e "$local_rev:debug/archive-v2-plan-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-stage.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive isolated staging or publication failed; local transcript retained.\n' >&2
    fi
fi


# One-shot public asset-discovery probe; no wallet data or private API keys.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]]; then
    if ! bash "$core/debug/dispatch-xec-asset-probe.sh" "$core" "$state" "$local_rev"; then
        printf 'Public eCash asset probe or publication failed; local transcript retained.\n' >&2
    fi
fi


# Public distributor sample follows completed marketplace capability probe.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] && git -C "$core" cat-file -e "$local_rev:debug/xec-asset-probe-v2.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-payout-probe.sh" "$core" "$state" "$local_rev"; then
        printf 'Public eCash payout probe or publication failed; local transcript retained.\n' >&2
    fi
fi


# Sample public token-distribution protocol markers using the same dispatcher.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] && git -C "$core" cat-file -e "$local_rev:debug/xec-payout-probe-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-marker-probe.sh" "$core" "$state" "$local_rev"; then
        printf 'Public eCash marker probe or publication failed; local transcript retained.\n' >&2
    fi
fi


# One-shot read-only FileProxy latency comparison (operator approved).
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]]; then
    if ! bash "$core/debug/dispatch-fileproxy-latency.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy latency diagnostic or publication failed; local transcript retained.\n' >&2
    fi
fi

# Bounded read-only public conversation study, requested by operator.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]]; then
    if ! bash "$core/debug/dispatch-xec-voice-probe.sh" "$core" "$state" "$local_rev"; then
        printf 'Public eCash voice probe or publication failed; local transcript retained.\n' >&2
    fi
fi

# Fixed public GitHub fork explicitly requested by the operator.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]]; then
    if ! bash "$core/debug/dispatch-nausicaa-fork.sh" "$core" "$state" "$local_rev"; then
        printf 'Nausicaa fork or result publication failed; local transcript retained.\n' >&2
    fi
fi

# Fixed public upstream issue explicitly approved by the operator.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]]; then
    if ! bash "$core/debug/dispatch-nausicaa-introduction.sh" "$core" "$state" "$local_rev"; then
        printf 'Nausicaa introduction or result publication failed; local transcript retained.\n' >&2
    fi
fi
# Fixed approved follow-up to upstream Nausicaa issue 2, with private payload.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]]; then
    if ! bash "$core/debug/dispatch-nausicaa-followup.sh" "$core" "$state" "$local_rev"; then
        printf 'Nausicaa follow-up or result publication failed; local transcript retained.\n' >&2
    fi
fi

# Bounded eCash investigation uses the existing locally enabled dispatcher only.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]]; then
    if ! bash "$core/debug/dispatch-xec-investigation.sh" "$core" "$state" "$local_rev"; then
        printf 'eCash investigation or result publication failed; local state retained.\n' >&2
    fi
fi

# Fixed, non-publishing rehearsal from the current annual main revisions.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]]; then
    if ! bash "$core/debug/dispatch-archive-cutover-rehearsal.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive v2 cutover rehearsal or result publication failed; local state retained.\n' >&2
    fi
fi

# Preserve a preliminary private checkpoint only after the fresh rehearsal.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-v2-cutover-rehearsal-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-preserve.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive v2 preliminary preservation or result publication failed; local state retained.\n' >&2
    fi
fi

# Reconcile into a private index only; no working tree changes or annual pushes.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-v2-preservation-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-reconcile-rehearsal.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive V2 reconciliation rehearsal or receipt publication failed.\n' >&2
    fi
fi

# One isolated three-way attempt for the exact failed straight replay receipt.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-reconcile-rehearsal-v1.ts" 2>/dev/null || true) == 615cdc3a5c1bac30f6ec058c19066d8b6322ec91 ]]; then
    if ! bash "$core/debug/dispatch-archive-reconcile-threeway.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive V2 three-way rehearsal or receipt publication failed.\n' >&2
    fi
fi

# Classify the verified three-way conflict set without resolving or publishing private bytes.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-reconcile-rehearsal-v2.ts" 2>/dev/null || true) == 9a7a6adace365fc6a91aeb754e4daa1e8779fb32 ]]; then
    if ! bash "$core/debug/dispatch-archive-reconcile-classification.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive V2 conflict classification or receipt publication failed.\n' >&2
    fi
fi

# Inspect sanitized field/line categories for the exact diagnosed conflict set.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-reconcile-classification-v1.ts" 2>/dev/null || true) == 259d42a77d4603285c2e2860f9e6df667a94493c ]]; then
    if ! bash "$core/debug/dispatch-archive-reconcile-compare.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive V2 private conflict comparison or receipt publication failed.\n' >&2
    fi
fi

# Render agreed marker on the isolated staging trees, not on live Pages.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-cutover-rehearsal-v1.ts" 2>/dev/null || true) == 16d0d0347097baa865ec46b9542d2b73b68eb8d9 ]]; then
    if ! bash "$core/debug/dispatch-archive-pages-rehearsal.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive V2 renderer rehearsal or receipt publication failed.\n' >&2
    fi
fi

# Prepare non-publishing previews after the verified structural comparison.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-private-conflict-compare-v1.ts" 2>/dev/null || true) == 28390152aa29747d1815b3e4654a9430a3c216e7 ]]; then
    if ! bash "$core/debug/dispatch-archive-config-preview.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive V2 private config preview or receipt publication failed.\n' >&2
    fi
fi

# Check interactive credential availability using the dispatch user's real home,
# without dumping credentials and without changing any Actions workflow state.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-v2-config-preview-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-writer-control-probe.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive V2 writer control probe or receipt publication failed.\n' >&2
    fi
fi

# Preview structured workflow reconciliation against pinned private operands.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-config-preview-v1.ts" 2>/dev/null || true) == 4d36aa2f44aa4797ccfaaac692e52db4cadbb52b ]]; then
    if ! bash "$core/debug/dispatch-archive-pages-semantic-preview.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive V2 workflow semantic preview or receipt publication failed.\n' >&2
    fi
fi

# Qualify reviewed private Pages candidates only after exact prior preview.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-pages-semantic-preview-v1.ts" 2>/dev/null || true) == 5b5152a9ef0637b63c67260f054b352b9c27e307 ]]; then
    if ! bash "$core/debug/dispatch-archive-pages-qualify.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive V2 private workflow qualification or receipt publication failed.\n' >&2
    fi
fi

# Rehearse a disconnected FileProxy fixture after Pages qualification has
# produced a result, even if some Pages candidates remain blocked.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-v2-pages-qualify-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-fixture-maintenance-proof.sh" "$core" "$state" "$local_rev"; then
        printf 'Isolated FileProxy writer pause proof or receipt publication failed.\n' >&2
    fi
fi

# Bounded sanitized retry of the exact failed private fixture.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-fixture-v1.ts" 2>/dev/null || true) == 4746057449e115f3b4c158be0ceaa89e18f38c72 ]]; then
    if ! bash "$core/debug/dispatch-fileproxy-fixture-maintenance-proof-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Sanitized rigler FileProxy fixture compatibility retry or receipt publication failed.\n' >&2
    fi
fi

# Once-only corrected private fixture for the exact malformed-runner receipt.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-fixture-v2.ts" 2>/dev/null || true) == a6fe3cb30f6829120cbd747c3bad9faea73a549a ]]; then
    if ! bash "$core/debug/dispatch-fileproxy-fixture-maintenance-proof-v3.sh" "$core" "$state" "$local_rev"; then
        printf 'Corrected isolated FileProxy fixture or receipt publication failed.\n' >&2
    fi
fi

# Prepare private Pages templates carrying forward the exact known, vetted
# release checks when those account for the sealed local differences.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-fixture-v3.ts" 2>/dev/null &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-pages-qualify-v1.ts" 2>/dev/null || true) == 2e3dac3f93ea1b6623e2890f9ad7b692b851eeaa ]]; then
    if ! bash "$core/debug/dispatch-archive-pages-release-contract.sh" "$core" "$state" "$local_rev"; then
        printf 'Private release-check retention rehearsal or receipt publication failed.\n' >&2
    fi
fi

# Identify exact replacement step roles and check inert anchor metadata.
# This reads sealed operands, Pages configuration and hook event types only.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-pages-release-contract-v1.ts" 2>/dev/null || true) == 3c7c2188e926d538136a09bb663a54ae2e908172 ]]; then
    if ! bash "$core/debug/dispatch-archive-pages-step-replacement.sh" "$core" "$state" "$local_rev"; then
        printf 'Sealed Pages step replacement or read-only anchor settings receipt failed.\n' >&2
    fi
fi

# Read-only service identity check after the sealed Pages step receipt.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-pages-step-replacement-v1.ts" 2>/dev/null || true) == bbcd1d8b46f8a8129c83b360685a1747d9063bbf ]]; then
    if ! bash "$core/debug/dispatch-archive-fileproxy-runtime-preflight.sh" "$core" "$state" "$local_rev"; then
        printf 'Read-only FileProxy runtime preflight or receipt publication failed.\n' >&2
    fi
fi

# The live controller was not established; obtain allowlisted launch profile
# classes from the exact same service without pausing or restarting it.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-runtime-preflight-v1.ts" 2>/dev/null || true) == 38c7c808ac5126a456b03eceb2058ea1a9edda30 ]]; then
    if ! bash "$core/debug/dispatch-archive-fileproxy-launch-profile.sh" "$core" "$state" "$local_rev"; then
        printf 'Read-only FileProxy launch profile or receipt publication failed.\n' >&2
    fi
fi

# Preserve the active FileProxy checkout separately. Keep full Git history,
# patches and untracked entries in private dispatcher state only.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-launch-profile-v1.ts" 2>/dev/null || true) == 158fb094c31bbc444eee83ffbff7405aeb40e75c ]]; then
    if ! bash "$core/debug/dispatch-archive-fileproxy-preserve.sh" "$core" "$state" "$local_rev"; then
        printf 'Private FileProxy checkout preservation or receipt publication failed.\n' >&2
    fi
fi

# Verify the precise FileProxy service only after private checkout preservation.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-preservation-v1.ts" 2>/dev/null || true) == bcc0bf044598a413de93c04998f6d8c5f1942fdf ]]; then
    if ! bash "$core/debug/dispatch-archive-fileproxy-controller.sh" "$core" "$state" "$local_rev"; then
        printf 'Read-only FileProxy controller check or receipt publication failed.\n' >&2
    fi
fi

# Replay sealed local FileProxy work into an isolated Git index after receipt
# of the read-only controller lookup. Never extract or run unpublished code.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-controller-v1.ts" 2>/dev/null &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-preservation-v1.ts" 2>/dev/null || true) == bcc0bf044598a413de93c04998f6d8c5f1942fdf ]]; then
    if ! bash "$core/debug/dispatch-archive-fileproxy-reconcile-v1.sh" "$core" "$state" "$local_rev"; then
        printf 'Isolated FileProxy reconciliation or receipt publication failed.\n' >&2
    fi
fi

# Assemble stricter, private candidate workflows without running the sealed
# shell or changing an annual workflow. Only fixed lexical flags enter receipt.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-reconcile-v1.ts" 2>/dev/null &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-pages-step-replacement-v1.ts" 2>/dev/null || true) == bbcd1d8b46f8a8129c83b360685a1747d9063bbf ]]; then
    if ! bash "$core/debug/dispatch-archive-pages-manifest-candidates.sh" "$core" "$state" "$local_rev"; then
        printf 'Private manifest Pages candidates or receipt publication failed.\n' >&2
    fi
fi


# Rehearse only exact vetted FileProxy commits and localhost fixture sockets.
# Neither sealed local code nor the production listener is started or stopped.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-reconcile-v1.ts" 2>/dev/null || true) == 216356bb9664e0d28f7a85663a3258129415efd6 ]]; then
    if ! bash "$core/debug/dispatch-fileproxy-socket-fixture-v1.sh" "$core" "$state" "$local_rev"; then
        printf 'Isolated FileProxy socket fixture or receipt publication failed.\n' >&2
    fi
fi


# Static classes for existing sealed Pages inputs; no local shell execution.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-pages-manifest-candidates-v1.ts" 2>/dev/null || true) == ecc21ad9af11da64495bf956b037019c344b4f10 ]]; then
    if ! bash "$core/debug/dispatch-archive-pages-shell-classes.sh" "$core" "$state" "$local_rev"; then
        printf 'Private Pages step shape check or receipt publication failed.\n' >&2
    fi
fi


# Read-only inventories. Exact preceding proofs gate both bounded observations.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-socket-fixture-v1.ts" 2>/dev/null || true) == 1148c83d321feff9ccb001851ba788d76792b292 ]]; then
    if ! bash "$core/debug/dispatch-fileproxy-source-inventory-v1.sh" "$core" "$state" "$local_rev"; then
        printf 'Read-only FileProxy source inventory or receipt publication failed.\n' >&2
    fi
fi
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-pages-shell-classes-v1.ts" 2>/dev/null || true) == 6eff2f07f99c3f93bdb5a61b633f2ee6cea63642 ]]; then
    if ! bash "$core/debug/dispatch-archive-pages-shell-classes-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Read-only sealed Pages token class receipt failed.\n' >&2
    fi
fi


# Identify the known manifest verifier without executing any sealed shell.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-pages-shell-classes-v2.ts" 2>/dev/null || true) == 0e27bf41f4cc45a5b621da886c5358fdd5ed4b33 ]]; then
    if ! bash "$core/debug/dispatch-archive-pages-vendored-contract.sh" "$core" "$state" "$local_rev"; then
        printf 'Read-only vendored Pages contract inventory failed.\n' >&2
    fi
fi


# Read-only ingress and documented configtest policy listing; no elevation,
# configuration changes, listener commands, or injected requests.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-source-inventory-v1.ts" 2>/dev/null || true) == 31dc2b81f528e6507d7b55994b19c6c59ac0091b ]]; then
    if ! bash "$core/debug/dispatch-fileproxy-ingress-readiness.sh" "$core" "$state" "$local_rev"; then
        printf 'Read-only FileProxy ingress inventory or receipt publication failed.\n' >&2
    fi
fi


# One historical canary draft after exact staging and Pages proof.
# Write only private drafts and the existing dispatcher receipt.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-cutover-rehearsal-v1.ts" 2>/dev/null || true) == 16d0d0347097baa865ec46b9542d2b73b68eb8d9 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-pages-manifest-candidates-v1.ts" 2>/dev/null || true) == ecc21ad9af11da64495bf956b037019c344b4f10 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2025-draft.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2025 archive canary draft or receipt publication failed.\n' >&2
    fi
fi


# Classify the exact private canary blocker without logging private paths/content.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2025-draft-v1.ts" 2>/dev/null || true) == 42e31818cb15a1ea88278989ae0d03833fad1504 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2025-draft-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2025 canary classified retry receipt failed.\n' >&2
    fi
fi


# Use exact trusted scratch ancestry proof before calling the existing strict refresher.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2025-draft-v2.ts" 2>/dev/null || true) == 45df9b9f962ccaa7248369452b73351da06e7499 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2025-draft-v3.sh" "$core" "$state" "$local_rev"; then
        printf 'Canonical scratch 2025 draft or receipt publication failed.\n' >&2
    fi
fi


# Verify the reviewed 2025-only reference retirement and writer overlay in scratch.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2025-draft-v3.ts" 2>/dev/null || true) == 7f5e73a3ce057e733a180eb1c52e69d9cb1b2d25 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2025-draft-v4.sh" "$core" "$state" "$local_rev"; then
        printf 'Complete private 2025 canary overlay or receipt publication failed.\n' >&2
    fi
fi


# Run the vetted 2025 Steps only in an isolated local remote; no annual writes.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2025-draft-v4.ts" 2>/dev/null || true) == 4d2d9ea3ac1e0c3a7020946bc12ac4136d916e33 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2025-writer-proof.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2025 writer/rollback proof or receipt publication failed.\n' >&2
    fi
fi


# John explicitly authorized one downtime across this Archive V2 migration:
# Sentinel_d8f10d2f83748191ac34551e93d31471. Never auto-restart.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-source-inventory-v1.ts" 2>/dev/null || true) == 31dc2b81f528e6507d7b55994b19c6c59ac0091b ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2025-draft-v4.ts" 2>/dev/null || true) == 4d2d9ea3ac1e0c3a7020946bc12ac4136d916e33 ]]; then
    if ! bash "$core/debug/dispatch-fileproxy-cutover-stop.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy stop or receipt publication held; inspect exact receipt and service state.\n' >&2
    fi
fi


# Only 2025, after the exact private writer/rollback proof and a confirmed
# shutdown receipt created by John's explicitly authorized one-time stop.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2025-writer-proof-v1.ts" 2>/dev/null || true) == dca661db79a19cc1f5fba546f4c9b38bfc578e16 ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-cutover-stop-v1.ts" 2>/dev/null; then
    outage_receipt=$(git -C "$core" show "$local_rev:debug/archive-v2-fileproxy-cutover-stop-v1.ts")
    if grep -qx 'sourceRevision=6b1de86b7f1dca9f8e85a886309450d94f280641' <<< "$outage_receipt" &&
       grep -qx 'CHISEL ARCHIVE STAGE EXIT CODE=0' <<< "$outage_receipt" &&
       grep -q '"status": "legacy-fileproxy-confirmed-down"' <<< "$outage_receipt" &&
       grep -q '"postStopPrivateQueueFilesSealed":' <<< "$outage_receipt"; then
        if ! bash "$core/debug/dispatch-archive-canary-2025-publish.sh" "$core" "$state" "$local_rev"; then
            printf 'The 2025 publication or its receipt requires verification.\n' >&2
        fi
    fi
fi


# No second stop attempt: classify the exact failed age guard without signals.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-cutover-stop-v1.ts" 2>/dev/null || true) == 7320482bf2d0dbc79d73a23b09cfde276b58f509 ]]; then
    if ! bash "$core/debug/dispatch-fileproxy-runtime-age.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy read-only runtime age receipt failed.\n' >&2
    fi
fi


# Retry only after both audited HTTP serving modules are proven older than
# the exact 1.0.22 listener and on-disk bytes match. Preserve all other guards.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-runtime-age-v1.ts" 2>/dev/null || true) == 277b187af6c36dedd68361c6a74abd159e94b159 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-cutover-stop-v1.ts" 2>/dev/null || true) == 7320482bf2d0dbc79d73a23b09cfde276b58f509 ]]; then
    if ! bash "$core/debug/dispatch-fileproxy-cutover-stop-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Guarded FileProxy outage retry or its receipt requires review.\n' >&2
    fi
fi


# Same authorized 2025-only activation, but also accept the precisely
# audited second shutdown if it confirms shutdown AND preservation.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2025-writer-proof-v1.ts" 2>/dev/null || true) == dca661db79a19cc1f5fba546f4c9b38bfc578e16 ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-cutover-stop-v2.ts" 2>/dev/null; then
    scoped_outage_receipt=$(git -C "$core" show "$local_rev:debug/archive-v2-fileproxy-cutover-stop-v2.ts")
    stop_source=$(sed -n -E 's/^sourceRevision=([0-9a-f]{40})$/\1/p' <<< "$scoped_outage_receipt")
    if [[ "$stop_source" =~ ^[0-9a-f]{40}$ ]] &&
       git -C "$core" merge-base --is-ancestor 9759c008b9bc0e3753128d0f019babc6108834d8 "$stop_source" &&
       [[ $(git -C "$core" rev-parse "$stop_source:tools/archive_v2_fileproxy_cutover_stop_v2.py") == $(git -C "$core" rev-parse "9759c008b9bc0e3753128d0f019babc6108834d8:tools/archive_v2_fileproxy_cutover_stop_v2.py") ]] &&
       grep -qx 'CHISEL ARCHIVE STAGE EXIT CODE=0' <<< "$scoped_outage_receipt" &&
       grep -q '"status": "legacy-fileproxy-confirmed-down"' <<< "$scoped_outage_receipt" &&
       grep -q '"shutdownContract": "stable-request-server-plus-locked-idle"' <<< "$scoped_outage_receipt" &&
       grep -q '"postStopPrivateQueueFilesSealed":' <<< "$scoped_outage_receipt"; then
        if ! bash "$core/debug/dispatch-archive-canary-2025-publish.sh" "$core" "$state" "$local_rev"; then
            printf '2025 activation or receipt needs verification after the scoped stop.\n' >&2
        fi
    fi
fi


# John directly confirmed he stopped FileProxy and asked to leave it down:
# Sentinel_13bab2daf34481919874228a2f0cbcd6. We issue no signal or start.
# Publish only the pretested 2025 candidate after independently witnessing
# the outage and holding the exact legacy writer locks with a fresh seal.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2025-writer-proof-v1.ts" 2>/dev/null || true) == dca661db79a19cc1f5fba546f4c9b38bfc578e16 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2025-draft-v4.ts" 2>/dev/null || true) == 4d2d9ea3ac1e0c3a7020946bc12ac4136d916e33 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2025-operator-publish.sh" "$core" "$state" "$local_rev"; then
        printf 'Operator-outage 2025 activation or receipt needs verification.\n' >&2
    fi
fi


# Resume only the persisted exact 2025 commit from the first operator-outage job;
# separately prove old ref, held writer, offline FileProxy, and canonical transport.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2025-operator-publish-v1.ts" 2>/dev/null || true) == aa0e7672238782491a5e45f38d5a41346e08b030 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2025-transport-retry.sh" "$core" "$state" "$local_rev"; then
        printf 'Exact 2025 transport retry or receipt requires verification.\n' >&2
    fi
fi


# After the verified first live year, rehearse only 2024.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2025-transport-retry-v1.ts" 2>/dev/null || true) == 9076e89ae651619ec8feda95d7775fa0d755bf77 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2024-draft.sh" "$core" "$state" "$local_rev"; then
        printf 'Exact private 2024 draft or receipt requires verification.\n' >&2
    fi
fi


# John approved one year at a time; 2025 is live and independently verified.
# Activate only the exact proved 2024 draft, while operator downtime holds.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2024-draft-v1.ts" 2>/dev/null || true) == 2ce11f9a21e915c010f7d7545efdd69237b5ccc3 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2025-transport-retry-v1.ts" 2>/dev/null || true) == 9076e89ae651619ec8feda95d7775fa0d755bf77 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2024-operator-publish.sh" "$core" "$state" "$local_rev"; then
        printf 'Scoped 2024 activation or receipt requires verification.\n' >&2
    fi
fi


# Previous 2024 attempt stopped during import; no production state changed.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2024-operator-publish-v1.ts" 2>/dev/null || true) == 7775378831fa9d4cdfeeb9724b426a82e00bedcb ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2024-draft-v1.ts" 2>/dev/null || true) == 2ce11f9a21e915c010f7d7545efdd69237b5ccc3 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2024-operator-publish-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'The corrected 2024 activation or its receipt requires verification.\n' >&2
    fi
fi

# Prepare the 2023 draft privately after 2024 publication. This stage never activates an archive.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2024-operator-publish-v2.ts" 2>/dev/null || true) == d9c22ea252fea9032fdd485c48378e246fed32e4 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2023-draft.sh" "$core" "$state" "$local_rev"; then
        printf 'Exact private 2023 draft or receipt requires verification.\n' >&2
    fi
fi

# Publish only the proven 2023 candidate, with FileProxy still down.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2024-operator-publish-v2.ts" 2>/dev/null || true) == d9c22ea252fea9032fdd485c48378e246fed32e4 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2023-draft-v1.ts" 2>/dev/null || true) == 77f37b34c8759c1e4b97daf233c32044498ab396 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2023-operator-publish.sh" "$core" "$state" "$local_rev"; then
        printf 'Scoped 2023 activation or receipt needs verification.\n' >&2
    fi
fi

# Read-only 2020 private vendored rehearsal, after verified 2023 production.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2023-operator-publish-v1.ts" 2>/dev/null || true) == 73922d5418384bb90d6cf962e817dabe41598fff ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-pages-vendored-contract-v1.ts" 2>/dev/null || true) == 72321870b86f7adee1f8e2bee6fa3f215886f3fa ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2020-vendored-rehearsal.sh" "$core" "$state" "$local_rev"; then
        printf 'Exact private 2020 vendored rehearsal or receipt needs verification.\n' >&2
    fi
fi

# Rehearse the exact private 2020 deployment and writer together, never publish.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2023-operator-publish-v1.ts" 2>/dev/null || true) == 73922d5418384bb90d6cf962e817dabe41598fff ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2020-vendored-rehearsal-v1.ts" 2>/dev/null || true) == 6e8c5f93061928cde1ee8a19d8151cdb4c15dab9 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2020-full-draft.sh" "$core" "$state" "$local_rev"; then
        printf 'Exact full private 2020 archive draft or receipt needs verification.\n' >&2
    fi
fi

# Retry the private candidate using the exact pinned Git object and sealed local manifest.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2020-vendored-rehearsal-v1.ts" 2>/dev/null || true) == 6e8c5f93061928cde1ee8a19d8151cdb4c15dab9 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2020-full-draft-v1.ts" 2>/dev/null || true) == c7963e3c45d711b8f136b46f662508e9dda8c07e ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2020-full-draft-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2020 rehearsal retry or receipt needs verification.\n' >&2
    fi
fi

# Publish only the exact fully rehearsed 2020 candidate while FileProxy remains down.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2023-operator-publish-v1.ts" 2>/dev/null || true) == 73922d5418384bb90d6cf962e817dabe41598fff ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2020-full-draft-v2.ts" 2>/dev/null || true) == 41fd5838457cbbeee141a6e59bad4595151577e7 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2020-operator-publish.sh" "$core" "$state" "$local_rev"; then
        printf 'Scoped 2020 activation or receipt needs verification.\n' >&2
    fi
fi

# Prepare 2021 in isolation after the verified 2020 publication.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2020-operator-publish-v1.ts" 2>/dev/null || true) == f1c8f7d522227f1d6c2076b0088808a220f89789 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-pages-vendored-contract-v1.ts" 2>/dev/null || true) == 72321870b86f7adee1f8e2bee6fa3f215886f3fa ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2021-vendored-rehearsal.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2021 vendor rehearsal or receipt needs verification.\n' >&2
    fi
fi

# Verify the complete private 2021 draft after its independent vendor fixture.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2020-operator-publish-v1.ts" 2>/dev/null || true) == f1c8f7d522227f1d6c2076b0088808a220f89789 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2021-vendored-rehearsal-v1.ts" 2>/dev/null || true) == 959aabfacaa2b27c5b97975ca327795bf96aa58e ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2021-full-draft.sh" "$core" "$state" "$local_rev"; then
        printf 'Full private 2021 candidate or receipt needs verification.\n' >&2
    fi
fi

# Publish only the verified 2021 candidate while FileProxy remains down.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2020-operator-publish-v1.ts" 2>/dev/null || true) == f1c8f7d522227f1d6c2076b0088808a220f89789 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2021-full-draft-v1.ts" 2>/dev/null || true) == e2cb3dd9301dd3ada99e49940e4ef44a769cedc1 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2021-operator-publish.sh" "$core" "$state" "$local_rev"; then
        printf 'Scoped 2021 activation or receipt needs verification.\n' >&2
    fi
fi

# After 2021 is live, only rehearse the standalone 2027 reader.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2021-operator-publish-v1.ts" 2>/dev/null || true) == 8efee32d570fd317de76fed3cd843f7f3cef55a2 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-pages-vendored-contract-v1.ts" 2>/dev/null || true) == 72321870b86f7adee1f8e2bee6fa3f215886f3fa ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2027-vendored-rehearsal.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2027 vendored rehearsal or receipt needs verification.\n' >&2
    fi
fi

# Correlate 2022 sealed custody read-only after the 2027 fixture receipt is visible.
# The production 2022 branch and FileProxy database are not changed.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-preservation-v1.ts" 2>/dev/null || true) == 1074e3766c0191b1c179a40bf26fe7dcb0f3f3c3 ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-v2-canary-2027-vendored-rehearsal-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-2022-custody-classify.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2022 classification or receipt needs verification.\n' >&2
    fi
fi

# Full private 2027 draft, proven fixture and live 2021 predecessor only.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2021-operator-publish-v1.ts" 2>/dev/null || true) == 8efee32d570fd317de76fed3cd843f7f3cef55a2 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2027-vendored-rehearsal-v1.ts" 2>/dev/null || true) == db13f12a90a5a0069f9a1f639dc3e9c6fb73be43 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2027-full-draft.sh" "$core" "$state" "$local_rev"; then
        printf 'Full private 2027 candidate or receipt needs verification.\n' >&2
    fi
fi

# Publish only the verified 2027 candidate while FileProxy remains down.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2021-operator-publish-v1.ts" 2>/dev/null || true) == 8efee32d570fd317de76fed3cd843f7f3cef55a2 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2027-full-draft-v1.ts" 2>/dev/null || true) == 8299c75ae57f5feb5a1357060490957406552c6f ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2027-operator-publish.sh" "$core" "$state" "$local_rev"; then
        printf 'Scoped 2027 activation or receipt needs verification.\n' >&2
    fi
fi

# Rehearse 2019 custody and metadata only in private scratch.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2027-operator-publish-v1.ts" 2>/dev/null || true) == 50acecf756bbf11cbf49637b60ccf35bb99e05f0 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-preservation-v1.ts" 2>/dev/null || true) == 1074e3766c0191b1c179a40bf26fe7dcb0f3f3c3 ]]; then
    if ! bash "$core/debug/dispatch-archive-canary-2019-private-draft.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2019 draft or receipt needs verification.\n' >&2
    fi
fi

# Then verify the exact 150 2022 Polygon bytes in private scratch only.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-custody-classify-v1.ts" 2>/dev/null || true) == efccbee02c8760476a4b8aa95e71561e70dd2921 ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-v2-canary-2019-private-draft-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-2022-polygon-private-carry.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2022 Polygon carry or receipt needs verification.\n' >&2
    fi
fi

# Retry private 2022 carry after the classified evidence and earlier bounded result.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-custody-classify-v1.ts" 2>/dev/null || true) == efccbee02c8760476a4b8aa95e71561e70dd2921 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-polygon-private-carry-v1.ts" 2>/dev/null || true) == 99d6534bef236e76f89f3991020c6a7b797da6b7 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2022-polygon-private-carry-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2022 Polygon carry retry or receipt needs verification.\n' >&2
    fi
fi

# Review the exact 2019 draft and replay both scheduled writer paths in isolation.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-canary-2019-private-draft-v1.ts" 2>/dev/null || true) == 034109ecdbe095a5dcf0b1120dad2d7b495203b7 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-private-verdict-writer.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2019 preservation or writer proof needs verification.\n' >&2
    fi
fi

# Rehearse the combined 2022 archive only after exact byte carry and the previous runner result.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-polygon-private-carry-v2.ts" 2>/dev/null || true) == 1da16d060c7d0206ecf48b39035b36cbe5bcc5a5 ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-v2-2019-private-verdict-writer-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-2022-private-union.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2022 combined rehearsal or receipt needs verification.\n' >&2
    fi
fi

# Review archival vendor provenance against the fixed public Chisel history.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-private-verdict-writer-v1.ts" 2>/dev/null || true) == 5d3224f2de3c2bf258736614c413e683bd69279e ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-public-vendor-proof.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2019 vendor provenance proof needs verification.\n' >&2
    fi
fi

# Rebuild the 2019 draft preserving the exact historical Node release tests.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-private-verdict-writer-v1.ts" 2>/dev/null || true) == 5d3224f2de3c2bf258736614c413e683bd69279e ]] &&
   git -C "$core" cat-file -e "$local_rev:debug/archive-v2-2019-public-vendor-proof-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-node-parity.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2019 Node parity draft or receipt needs verification.\n' >&2
    fi
fi

# Classify publication scope for byte-verified Polygon envelopes. Reports category counts only.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-polygon-private-carry-v2.ts" 2>/dev/null || true) == 1da16d060c7d0206ecf48b39035b36cbe5bcc5a5 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2022-polygon-scope-profile.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2022 Polygon publication-scope profile needs verification.\n' >&2
    fi
fi

# Retry the private 2022 union with exact sealed vendor reconstruction.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-private-union-v1.ts" 2>/dev/null || true) == e9be69518f31032da65bdd208de22f6c907ed17f ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-polygon-private-carry-v2.ts" 2>/dev/null || true) == 1da16d060c7d0206ecf48b39035b36cbe5bcc5a5 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2022-private-union-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2022 combined rehearsal retry or receipt needs verification.\n' >&2
    fi
fi

# Verify exact 2019 host vendor bytes and categorize only the three residual entries.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-public-vendor-proof-v1.ts" 2>/dev/null || true) == a506fa8cffb19af49982817230e844d395efb7c8 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-node-parity-v1.ts" 2>/dev/null || true) == dc3001793d8f879c93a22f21450bc45be66a6231 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-last-preflight-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2019 residual or byte-parity receipt needs verification.\n' >&2
    fi
fi

# Rehearse only already-public 2022 BSV data; sealed Polygon originals remain outside the tree.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-private-union-v2.ts" 2>/dev/null || true) == b7e6f70c03c8f4fc1ec14928a4c8c5bbf9c92dc9 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-polygon-scope-profile-v1.ts" 2>/dev/null || true) == 3a2be9de982d7771d07c30ebca0aca3c7ae5292b ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2022-public-bsv-only-private-draft.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2022 public-BSV rehearsal or receipt needs verification.\n' >&2
    fi
fi

# Review only the remaining three 2019 artifacts without unpacking packages or following links.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-last-preflight-v2.ts" 2>/dev/null || true) == 669aeea3342598d3b87eed5a44514834f9601398 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-residual-disposition.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2019 residual disposition needs verification.\n' >&2
    fi
fi

# Retry the 2022 public-only rehearsal with fixed phase and error categories.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-public-bsv-only-private-draft-v1.ts" 2>/dev/null || true) == 5bbab76d1a75c284387f887ef2d268ff0cafa40d ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-private-union-v2.ts" 2>/dev/null || true) == b7e6f70c03c8f4fc1ec14928a4c8c5bbf9c92dc9 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2022-public-bsv-only-private-draft-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2022 public-BSV retry or receipt needs verification.\n' >&2
    fi
fi

# Compare the exact 2019 manifest field privately against proven public inputs.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-residual-disposition-v1.ts" 2>/dev/null || true) == 27260259d4ab4611c1369edabaa170847d3e8625 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-active-field.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2019 field-coexistence proof needs verification.\n' >&2
    fi
fi

# Retry with the two released 2025 helper blobs packaged by their exact Git IDs, not host checkout state.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-public-bsv-only-private-draft-v2.ts" 2>/dev/null || true) == 0f9c10dcaff8f1eb019c6e6ff1cfcb5b2423ae15 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-private-union-v2.ts" 2>/dev/null || true) == b7e6f70c03c8f4fc1ec14928a4c8c5bbf9c92dc9 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2022-public-bsv-only-private-draft-v3.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2022 BSV exact-packaged-helper rehearsal needs verification.\n' >&2
    fi
fi


# Populate the previously index-only scratch before exercising the exact 2022 writer.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-public-bsv-only-private-draft-v3.ts" 2>/dev/null || true) == a45c7d34adf0eb41e6178e1d1337ce768c74b24f ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2022-public-bsv-only-private-draft-v4.sh" "$core" "$state" "$local_rev"; then
        printf 'Fully materialized private 2022 BSV rehearsal needs verification.\n' >&2
    fi
fi

# Rehearse the 2019 canonical promotion derived solely from verified public metadata.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-active-field-v1.ts" 2>/dev/null || true) == 2f5a9bf07a3a19292b749ea2a2296105892d2318 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-final-promotion.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2019 public canonical projection and parity need verification.\n' >&2
    fi
fi

# Read-only exact 2019 runtime and preservation readiness; no workflows changed.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-final-promotion-v1.ts" 2>/dev/null || true) == 6e127c660ed1e94e197a35696ea27ed73cd26006 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-runtime-guard.sh" "$core" "$state" "$local_rev"; then
        printf 'Read-only 2019 readiness receipt needs verification.\n' >&2
    fi
fi

# Promote only the nine decoded XEC messages already in verified V2 custody.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-communication-001-v2-publication-v1.ts" 2>/dev/null || true) == 88ce20b6ad7b5fc53b52298636a320b63f8a4732 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-portal-promotion-001-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-portal-promotion-001.sh" "$core" "$state" "$local_rev"; then
        printf 'eCash Portal promotion needs review.\n' >&2
    fi
fi

# Seven annual V2 sites are independently verified; inspect 2022 without publishing.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-verified-owner-ssh-publish-v1.ts" 2>/dev/null || true) == 0df655901c6a54e53855fc3ec257eda665e039ae ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-final-bsv-assembly-v1.ts" 2>/dev/null || true) == 8d0d7676b30d064bf6f3ccaac19accb029e02dcb ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-public-bsv-only-private-draft-v4.ts" 2>/dev/null || true) == c61520f970b4e7bb2ee1494062fe6af7f907671d ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2022-production-dry.sh" "$core" "$state" "$local_rev"; then
        printf '2022 exact BSV-only dry preflight needs verification.\n' >&2
    fi
fi

# Assemble 2022's exact generated public BSV metadata after actual writer parity.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-public-bsv-only-private-draft-v4.ts" 2>/dev/null || true) == c61520f970b4e7bb2ee1494062fe6af7f907671d ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2022-final-bsv-assembly.sh" "$core" "$state" "$local_rev"; then
        printf 'Private 2022 exact final BSV assembly needs verification.\n' >&2
    fi
fi


# Reconcile the one unsuccessful activation receipt without any annual mutation.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-operator-publish-v1.ts" 2>/dev/null || true) == 1c41e20e6dd9da666ef5ed0d0460ec32ce0f1158 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-reconcile-attempt.sh" "$core" "$state" "$local_rev"; then
        printf 'Read-only 2019 reconciliation needs verification.\n' >&2
    fi
fi

# Measure the retained pack from the guarded retry that stopped before transport.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-exact-transport-retry-v1.ts" 2>/dev/null || true) == 2f45bd7db54588b01f2dadc428b40e88e96225ee ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-measure-pack.sh" "$core" "$state" "$local_rev"; then
        printf '2019 read-only pack sizing needs verification.\n' >&2
    fi
fi

# Use the existing independently verified owner SSH permission, one exact normal fast-forward.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-publish-access-v1.ts" 2>/dev/null || true) == ab0b636b23c69d4d0bace567deeffe51a9702d02 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-fresh-private-index-publish-v1.ts" 2>/dev/null || true) == aae642328b79b55198a2ca2d918e13663ed10de6 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-owner-ssh-publish.sh" "$core" "$state" "$local_rev"; then
        printf '2019 exact publication through established owner SSH needs reconciliation.\n' >&2
    fi
fi

# Check GitHub permissions after the validated 2019 candidate reached transport but the ref did not move.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-fresh-private-index-publish-v1.ts" 2>/dev/null || true) == aae642328b79b55198a2ca2d918e13663ed10de6 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-publish-access.sh" "$core" "$state" "$local_rev"; then
        printf '2019 read-only publishing access needs verification.\n' >&2
    fi
fi

# Privately rebuild Git's process-created read-only pack index; retain all checks on the annual publish.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-guarded-quiescent-publish-v1.ts" 2>/dev/null || true) == 616935c3d109844ecd05a6fb5acb7caf5364d094 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-fileproxy-queue-observe-v1.ts" 2>/dev/null || true) == 75757e7e554deef9308ff1afd771783686ac40f8 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-exact-checked-publish-v1.ts" 2>/dev/null || true) == 05e73669f0b88f997b86335d7d0f289ddfaea8cb ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-private-index-publish.sh" "$core" "$state" "$local_rev"; then
        printf '2019 publication with freshly checked private index needs reconciliation.\n' >&2
    fi
fi

# Require the quiet-file diagnostic and independently repeat its queue guard before a single normal publication.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-fileproxy-queue-observe-v1.ts" 2>/dev/null || true) == 75757e7e554deef9308ff1afd771783686ac40f8 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-exact-checked-publish-v1.ts" 2>/dev/null || true) == 05e73669f0b88f997b86335d7d0f289ddfaea8cb ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-quiescent-publish.sh" "$core" "$state" "$local_rev"; then
        printf 'Guarded 2019 queue-quiescent publication needs reconciliation.\n' >&2
    fi
fi

# Observe the FileProxy queue guard that halted 2019, without another upload.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-exact-checked-publish-v1.ts" 2>/dev/null || true) == 05e73669f0b88f997b86335d7d0f289ddfaea8cb ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-fileproxy-queue-observe.sh" "$core" "$state" "$local_rev"; then
        printf 'Read-only FileProxy queue drift diagnosis needs verification.\n' >&2
    fi
fi

# The prior retry stopped before transport; publish only after checking every exact new object.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-exact-pack-metrics-v1.ts" 2>/dev/null || true) == c99772d28c9066d7cc848ba046fc08ff563ef3c0 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-exact-transport-retry-v1.ts" 2>/dev/null || true) == 2f45bd7db54588b01f2dadc428b40e88e96225ee ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-exact-checked-publish.sh" "$core" "$state" "$local_rev"; then
        printf '2019 verified-closure publication needs reconciliation.\n' >&2
    fi
fi

# One scoped retry after exact read-only reconciliation; never replay the original job.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-reconcile-attempt-v1.ts" 2>/dev/null || true) == e0df400b6e480ef776c6154e04fab94fe1c55225 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-operator-publish-v1.ts" 2>/dev/null || true) == 1c41e20e6dd9da666ef5ed0d0460ec32ce0f1158 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-exact-transport-retry.sh" "$core" "$state" "$local_rev"; then
        printf '2019 exact-candidate retry needs reconciliation before any further action.\n' >&2
    fi
fi

# Authorized 2019 publish, bound to the three successful exact receipts.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-activation-dry-v1.ts" 2>/dev/null || true) == aa601bbdc07f34d8e4e26fffa1649aad48ca8756 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-runtime-guard-v1.ts" 2>/dev/null || true) == c661e50172ce4b2a6fea4155e80eabde2ba9544b ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-final-promotion-v1.ts" 2>/dev/null || true) == 6e127c660ed1e94e197a35696ea27ed73cd26006 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-operator-publish.sh" "$core" "$state" "$local_rev"; then
        printf '2019 activation result needs verification; reconcile before repeating.\n' >&2
    fi
fi

# Dry only: recheck the exact 2019 activation and contain every write to private scratch.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-runtime-guard-v1.ts" 2>/dev/null || true) == c661e50172ce4b2a6fea4155e80eabde2ba9544b ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2019-final-promotion-v1.ts" 2>/dev/null || true) == 6e127c660ed1e94e197a35696ea27ed73cd26006 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2019-activation-dry.sh" "$core" "$state" "$local_rev"; then
        printf '2019 exact activation dry run needs verification.\n' >&2
    fi
fi

# Publish only the exact approved 2022 BSV candidate after successful host preflight.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-final-production-dry-v1.ts" 2>/dev/null || true) == a21daf09beefca1c2c935466b248a6f5ee71f2cf ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2022-production-publish.sh" "$core" "$state" "$local_rev"; then
        printf 'Guarded 2022 production publication needs reconciliation.\n' >&2
    fi
fi

# Preserve and stage the 2026 current source only after 2022's verified publish.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-bsv-only-production-publish-v1.ts" 2>/dev/null || true) == 4c2e527de5732200d6f751b85721587e9d1ca948 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2026-current-private-preflight.sh" "$core" "$state" "$local_rev"; then
        printf '2026 current-source private preflight needs verification.\n' >&2
    fi
fi

# The first dry 2026 job refused to follow an unclassified database entry.
# This dry successor only classifies it; it cannot authorize activation.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2022-bsv-only-production-publish-v1.ts" 2>/dev/null || true) == 4c2e527de5732200d6f751b85721587e9d1ca948 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2026-current-private-preflight-v1.ts" 2>/dev/null || true) == 4f4c0e4edb8b22f2317d14b059c9bad544b3a63f ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2026-current-private-preflight-v2.sh" "$core" "$state" "$local_rev"; then
        printf '2026 scoped private database classification needs verification.\n' >&2
    fi
fi

# Preserve the exact canonical SQLite source outside both custody trees.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2026-current-private-preflight-v2.ts" 2>/dev/null || true) == a2653ec6411faf899651fae4f6d9666986efc4ea ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2026-private-sqlite-backup.sh" "$core" "$state" "$local_rev"; then
        printf '2026 SQLite preservation needs verification.\n' >&2
    fi
fi

# Recheck the retained private copy with the stock catalog's table/view contract.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2026-private-sqlite-backup-v1.ts" 2>/dev/null || true) == cb4277d05ba5ac7d24c994c9f6e1a884384212bf ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2026-private-sqlite-backup-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Retained 2026 SQLite backup needs independent verification.\n' >&2
    fi
fi

# Assemble the 2026 private candidate only after its source and SQLite backups proved.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2026-private-sqlite-backup-v2.ts" 2>/dev/null || true) == ddbd6f987d69726de6c62199197582fa025311b2 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:tools/archive_v2_2026_rehearsal_overlay.json" 2>/dev/null || true) == 96f9c41a732bc54c376474f8107b859afcccab66 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2026-private-assembly.sh" "$core" "$state" "$local_rev"; then
        printf '2026 standalone private assembly needs verification.\n' >&2
    fi
fi

# Test the 2026 public publication package without editing any annual or writer.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2026-private-standalone-assembly-v1.ts" 2>/dev/null || true) == e93f04e0e764330d2b5a62a31ddc2d03c4cc7a98 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2026-isolated-public-closure.sh" "$core" "$state" "$local_rev"; then
        printf '2026 isolated public closure needs verification.\n' >&2
    fi
fi

# Authorized final annual fast-forward, bound to exact public-only closure.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2026-isolated-public-closure-v1.ts" 2>/dev/null || true) == 4a824cac92206b8c6e2dc0c73b2a038710420a19 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2026-production-publish.sh" "$core" "$state" "$local_rev"; then
        printf 'Final annual archive publication needs reconciliation.\n' >&2
    fi
fi

# Continue only the 2026 partial hold whose exact prior receipt was reconciled.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2026-guarded-production-publish-v1.ts" 2>/dev/null || true) == 5d5f98b8cb7a9fd24562a1604ec5dcb7533afef1 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2026-continue-production.sh" "$core" "$state" "$local_rev"; then
        printf 'Reconciled final annual archive publication needs verification.\n' >&2
    fi
fi

# Reconcile the held single attempt and check a non-shallow public pack; no push.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2026-reconciled-production-publish-v1.ts" 2>/dev/null || true) == 5962fdc8bfc1117e91e685e514dbbac8266aabd0 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2026-full-history-transport.sh" "$core" "$state" "$local_rev"; then
        printf '2026 separated public transport check needs verification.\n' >&2
    fi
fi

# Determine whether partial objects blocked the final Git transfer. No push.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2026-full-history-transport-v1.ts" 2>/dev/null || true) == 9ac5fb7ae58a2b0072799c7ba7299e2156891176 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2026-complete-history-transport.sh" "$core" "$state" "$local_rev"; then
        printf '2026 complete public transport check needs verification.\n' >&2
    fi
fi

# Measure known 2026 pack modes; do not touch the live ref.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2026-complete-history-transport-v1.ts" 2>/dev/null || true) == 9e7ca5b3b8d831225e1526fa494c8ecfe35c3908 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2026-exact-pack-mode.sh" "$core" "$state" "$local_rev"; then
        printf '2026 bounded normal pack mode needs verification.\n' >&2
    fi
fi

# A confirmed excessive sparse rename pack can be replaced only by an exact measured normal pack.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2026-exact-pack-mode-v1.ts" 2>/dev/null || true) == 278dc1e5fb9e811aa94fef6c5037ec0695b3c7f6 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-2026-non-sparse-production.sh" "$core" "$state" "$local_rev"; then
        printf 'Measured non-sparse final annual publication needs verification.\n' >&2
    fi
fi

# Independently check actual rigler.org FileProxy roots after the final V2 deploy.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-2026-non-sparse-production-publish-v1.ts" 2>/dev/null || true) == ee31d24d7072ef5ec9f8bbba0588e4d113fb26e9 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-local-cohort.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy local archive root inventory needs verification.\n' >&2
    fi
fi

# Retry the bounded benchmark after the one-attempt tip/checkpoint failure; same quota and workload.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-communication-001-fileproxy-catalog-v1.ts" 2>/dev/null || true) == c4673375211c8b1fb9cc148b5d8d635641955232 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-public-announcements-001-v2.ts" 2>/dev/null || true) == 0be2b4b2cd59bb20141bb50bfcd57621f6393c67 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-public-announcements-001-v3.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-public-announcement-benchmark-v3.sh" "$core" "$state" "$local_rev"; then
        printf 'eCash benchmark checkpoint recovery needs review.\n' >&2
    fi
fi

# Recover the benchmark after the prior attempt did not start and the local catalog job is terminal.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-public-announcements-001-v1.ts" 2>/dev/null || true) == 28531a1b9146ba4438424548875a86bd1236eec7 ]] &&
   git -C "$core" show "$local_rev:debug/xec-communication-001-fileproxy-catalog-v1.ts" 2>/dev/null |
       grep -E '^CHISEL ARCHIVE STAGE EXIT CODE=[0-9]+
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-communication-001-v2-publication-v1.ts" 2>/dev/null || true) == 88ce20b6ad7b5fc53b52298636a320b63f8a4732 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-public-announcements-001-v1.ts" 2>/dev/null || true) == 28531a1b9146ba4438424548875a86bd1236eec7 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-communication-001-fileproxy-catalog-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-communication-001-fileproxy-catalog.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy eCash catalog refresh needs review.\n' >&2
    fi
fi

# One bounded read-only XEC announcement benchmark after verified custody publication.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-communication-001-v2-publication-v1.ts" 2>/dev/null || true) == 88ce20b6ad7b5fc53b52298636a320b63f8a4732 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-restore-original-writers-v1.ts" 2>/dev/null || true) == 0d930f49df3e220a40be04308ee47c3d2b7f92ea ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-public-announcements-001-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-public-announcement-benchmark.sh" "$core" "$state" "$local_rev"; then
        printf 'eCash announcement benchmark needs review.\n' >&2
    fi
fi

# Publish the ten approved eCash captures after original archive writers are restored.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-restore-original-writers-v1.ts" 2>/dev/null || true) == 0d930f49df3e220a40be04308ee47c3d2b7f92ea ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-communication-001-staging-v3.ts" 2>/dev/null || true) == 8d983d84d63ae373667eabd144f384bf01568639 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-communication-001-v2-publication-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-communication-001-v2-publication.sh" "$core" "$state" "$local_rev"; then
        printf 'eCash archive publication needs review.\n' >&2
    fi
fi

# Restore exactly the original writer schedule after verified FileProxy readback.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-controlled-start-v2.ts" 2>/dev/null || true) == 60779f9ff12b8ee28c0d1a2619200ab63be7477d ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-restore-original-writers-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-restore-original-writers.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive writer restoration needs review.\n' >&2
    fi
fi

# Recheck the startup while excluding only the exact independently verified listener PID.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-controlled-start-v1.ts" 2>/dev/null || true) == 0e807bc1231a6103306cffa74055c44487020805 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-controlled-start-v2.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-controlled-start-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Exact listener verification needs review.\n' >&2
    fi
fi

# Start the proven local FileProxy version with the annual write gate held.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-local-production-switch-v1.ts" 2>/dev/null || true) == 3b58babb2c096ca55c0a72ab199a070ef44ca048 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-controlled-start-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-controlled-start.sh" "$core" "$state" "$local_rev"; then
        printf 'Controlled FileProxy startup needs review.\n' >&2
    fi
fi

# Correct preflight's receipt envelope, then switch only proven local roots with service kept off.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-switch-preflight-v1.ts" 2>/dev/null || true) == 724658473d14597dd75cf9c4be9a8c5cf4124a89 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-local-production-switch-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-local-production-switch.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy local production switch result needs verification.\n' >&2
    fi
fi

# Re-pin only the inactive cohorts and verify reversible cutover inputs.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-native-repair-v1.ts" 2>/dev/null || true) == 15cf9e3d805b0cf4668a4b687617366ca3c870e0 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-switch-preflight-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-switch-preflight.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy local switch preflight needs review.\n' >&2
    fi
fi

# Verify reconstructed metadata and rebuild the two failed catalogs in private.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-native-pair-proof-v1.ts" 2>/dev/null || true) == 70082e66c71b19d38237d1baaf52d8da107fd9fb ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-native-repair-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-native-repair.sh" "$core" "$state" "$local_rev"; then
        printf 'Offline native metadata reconstruction needs review.\n' >&2
    fi
fi

# Verify native file/sidecar custody from pinned public Git trees, without archive writes.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-index-diagnosis-v1.ts" 2>/dev/null || true) == b1429258db9d7ec70616dd06f52c70cecf333e74 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-native-pair-proof-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-native-pair-proof.sh" "$core" "$state" "$local_rev"; then
        printf 'Public native archive pair proof needs review.\n' >&2
    fi
fi

# Read the exact guarded failure evidence without rebuilding or switching any live paths.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-shadow-index-v1.ts" 2>/dev/null || true) == 599ee2138f99bd8636beff78d4f68cfc474d7167 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-index-diagnosis-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-index-diagnosis.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy index diagnosis needs review.\n' >&2
    fi
fi

# Preserve untracked FileProxy state and verify indexes only in the private prepared roots.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ -r "$core/debug/dispatch-archive-v2-fileproxy-shadow-index.sh" ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-shadow-index-v1.ts" 2>/dev/null &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-private-local-prep-v1.ts" 2>/dev/null || true) == f6f39741b2257a6000b8480434222dbde7e309c4 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-shadow-index.sh" "$core" "$state" "$local_rev"; then
        printf 'Offline FileProxy archive catalog verification needs review.\n' >&2
    fi
fi

# Prepare replacement roots and sealed originals privately after reported cohort inventory.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-local-v2-cohort-v1.ts" 2>/dev/null || true) == 7baeb5e590724c5e399ff4c09d24a5aba71e79a9 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-private-prepare.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy private annual cohort preparations need verification.\n' >&2
    fi
fi
 >/dev/null &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-public-announcements-001-v2.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-public-announcement-benchmark-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'eCash benchmark dependency recovery needs review.\n' >&2
    fi
fi

# Align the live FileProxy annual index after the separate benchmark attempt has finished.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-communication-001-v2-publication-v1.ts" 2>/dev/null || true) == 88ce20b6ad7b5fc53b52298636a320b63f8a4732 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-public-announcements-001-v1.ts" 2>/dev/null || true) == 28531a1b9146ba4438424548875a86bd1236eec7 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-communication-001-fileproxy-catalog-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-communication-001-fileproxy-catalog.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy eCash catalog refresh needs review.\n' >&2
    fi
fi

# One bounded read-only XEC announcement benchmark after verified custody publication.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-communication-001-v2-publication-v1.ts" 2>/dev/null || true) == 88ce20b6ad7b5fc53b52298636a320b63f8a4732 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-restore-original-writers-v1.ts" 2>/dev/null || true) == 0d930f49df3e220a40be04308ee47c3d2b7f92ea ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-public-announcements-001-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-public-announcement-benchmark.sh" "$core" "$state" "$local_rev"; then
        printf 'eCash announcement benchmark needs review.\n' >&2
    fi
fi

# Publish the ten approved eCash captures after original archive writers are restored.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-restore-original-writers-v1.ts" 2>/dev/null || true) == 0d930f49df3e220a40be04308ee47c3d2b7f92ea ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-communication-001-staging-v3.ts" 2>/dev/null || true) == 8d983d84d63ae373667eabd144f384bf01568639 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-communication-001-v2-publication-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-communication-001-v2-publication.sh" "$core" "$state" "$local_rev"; then
        printf 'eCash archive publication needs review.\n' >&2
    fi
fi

# Restore exactly the original writer schedule after verified FileProxy readback.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-controlled-start-v2.ts" 2>/dev/null || true) == 60779f9ff12b8ee28c0d1a2619200ab63be7477d ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-restore-original-writers-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-restore-original-writers.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive writer restoration needs review.\n' >&2
    fi
fi

# Recheck the startup while excluding only the exact independently verified listener PID.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-controlled-start-v1.ts" 2>/dev/null || true) == 0e807bc1231a6103306cffa74055c44487020805 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-controlled-start-v2.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-controlled-start-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Exact listener verification needs review.\n' >&2
    fi
fi

# Start the proven local FileProxy version with the annual write gate held.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-local-production-switch-v1.ts" 2>/dev/null || true) == 3b58babb2c096ca55c0a72ab199a070ef44ca048 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-controlled-start-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-controlled-start.sh" "$core" "$state" "$local_rev"; then
        printf 'Controlled FileProxy startup needs review.\n' >&2
    fi
fi

# Correct preflight's receipt envelope, then switch only proven local roots with service kept off.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-switch-preflight-v1.ts" 2>/dev/null || true) == 724658473d14597dd75cf9c4be9a8c5cf4124a89 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-local-production-switch-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-local-production-switch.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy local production switch result needs verification.\n' >&2
    fi
fi

# Re-pin only the inactive cohorts and verify reversible cutover inputs.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-native-repair-v1.ts" 2>/dev/null || true) == 15cf9e3d805b0cf4668a4b687617366ca3c870e0 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-switch-preflight-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-switch-preflight.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy local switch preflight needs review.\n' >&2
    fi
fi

# Verify reconstructed metadata and rebuild the two failed catalogs in private.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-native-pair-proof-v1.ts" 2>/dev/null || true) == 70082e66c71b19d38237d1baaf52d8da107fd9fb ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-native-repair-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-native-repair.sh" "$core" "$state" "$local_rev"; then
        printf 'Offline native metadata reconstruction needs review.\n' >&2
    fi
fi

# Verify native file/sidecar custody from pinned public Git trees, without archive writes.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-index-diagnosis-v1.ts" 2>/dev/null || true) == b1429258db9d7ec70616dd06f52c70cecf333e74 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-native-pair-proof-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-native-pair-proof.sh" "$core" "$state" "$local_rev"; then
        printf 'Public native archive pair proof needs review.\n' >&2
    fi
fi

# Read the exact guarded failure evidence without rebuilding or switching any live paths.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-shadow-index-v1.ts" 2>/dev/null || true) == 599ee2138f99bd8636beff78d4f68cfc474d7167 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-index-diagnosis-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-index-diagnosis.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy index diagnosis needs review.\n' >&2
    fi
fi

# Preserve untracked FileProxy state and verify indexes only in the private prepared roots.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ -r "$core/debug/dispatch-archive-v2-fileproxy-shadow-index.sh" ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-v2-fileproxy-shadow-index-v1.ts" 2>/dev/null &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-private-local-prep-v1.ts" 2>/dev/null || true) == f6f39741b2257a6000b8480434222dbde7e309c4 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-shadow-index.sh" "$core" "$state" "$local_rev"; then
        printf 'Offline FileProxy archive catalog verification needs review.\n' >&2
    fi
fi

# Prepare replacement roots and sealed originals privately after reported cohort inventory.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/archive-v2-fileproxy-local-v2-cohort-v1.ts" 2>/dev/null || true) == 7baeb5e590724c5e399ff4c09d24a5aba71e79a9 ]]; then
    if ! bash "$core/debug/dispatch-archive-v2-fileproxy-private-prepare.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy private annual cohort preparations need verification.\n' >&2
    fi
fi


# Fixed, operator-approved XECX airdrop audience study. Only public data reads;
# no signing, transfer, archive changes, or recipient list in the receipt.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-airdrop-cohort-001-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-airdrop-cohort.sh" "$core" "$state" "$local_rev"; then
        printf 'XEC airdrop cohort result needs verification.\n' >&2
    fi
fi

# Fixed network-wide eCash LOKAD discovery, not a wallet or block-history scan.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-marker-index-001-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-marker-index.sh" "$core" "$state" "$local_rev"; then
        printf 'XEC marker index survey needs verification.\n' >&2
    fi
fi

# Fixed eCashChat native capture; do not execute content or publish unverified text.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-chat-capture-001-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-chat-capture.sh" "$core" "$state" "$local_rev"; then
        printf 'XEC chat capture needs verification.\n' >&2
    fi
fi

# Publish only the exact capture receipt verified after the read-only job.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-chat-capture-001-v1.ts" 2>/dev/null || true) == 9c4c84d8d6492ff50e0a56ab30515406a27e4c53 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-chat-publication-001-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-chat-publication.sh" "$core" "$state" "$local_rev"; then
        printf 'XEC chat annual publication needs verification.\n' >&2
    fi
fi

# Operator-approved bounded historical eCashChat scan, using exact native TXIDs.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-chat-capture-001-v1.ts" 2>/dev/null || true) == 9c4c84d8d6492ff50e0a56ab30515406a27e4c53 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-chat-publication-001-v1.ts" 2>/dev/null || true) == 77e2436054540361211d968785ff91f0dbab6be9 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-chat-backfill-001-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-chat-backfill.sh" "$core" "$state" "$local_rev"; then
        printf 'XEC chat backfill needs verification.\n' >&2
    fi
fi

# Publish only the receipt-pinned historical manifest using existing annual custody tools.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-chat-backfill-001-v1.ts" 2>/dev/null || true) == b198b2ed68be246d2a5315c6ab6a1cb3ff53e39e ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-chat-backfill-publication-001-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-chat-backfill-publication.sh" "$core" "$state" "$local_rev"; then
        printf 'XEC chat historical publication needs verification.\n' >&2
    fi
fi

# Fixed first 2026 slice of operator-approved XEC incremental ingestion.
# The existing worker lock and main/sync/pause guards still apply.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-marker-index-001-v1.ts" 2>/dev/null || true) == 707a8b1ec0523d1eef446b6346b2ba189eab9b6c ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-incremental-ingestion-001-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-incremental-ingestion.sh" "$core" "$state" "$local_rev"; then
        printf 'XEC incremental capture result needs verification.\n' >&2
    fi
fi

# A successful committed receipt and its sealed manifest gate publication.
# Python rechecks the capture program's immutable Git blob, raw TXIDs and
# projection before using the guarded existing annual V2 writer.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" show "$local_rev:debug/xec-incremental-ingestion-001-v1.ts" 2>/dev/null |
      grep -Fxq 'CHISEL XEC INCREMENTAL INGESTION EXIT CODE=0' &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/xec-incremental-publication-001-v1.ts" 2>/dev/null || true) == ba5e3b9fd38bed8333fcd10b8237332c4e268488 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/xec-incremental-publication-001-v2.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-xec-incremental-publication.sh" "$core" "$state" "$local_rev"; then
        printf 'XEC incremental publication requires verification.\n' >&2
    fi
fi


# First persistent classification batch, only after the existing local archive and catalog are aligned.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" show "$local_rev:debug/archive-visibility-sync-v1.ts" 2>/dev/null |
        grep -Fxq 'CHISEL ARCHIVE VISIBILITY SYNC EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-visibility-classify-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-visibility-classify.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive classification pilot receipt needs verification.\n' >&2
    fi
fi

# Publish only the first successful persistent classification batch.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" show "$local_rev:debug/archive-visibility-classify-v1.ts" 2>/dev/null |
        grep -Fxq 'CHISEL ARCHIVE VISIBILITY CLASSIFY EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-visibility-classified-publication-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-visibility-classified-publication.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive classified publication receipt needs verification.\n' >&2
    fi
fi

# Repin the 2026 standalone archive to the approved shared Chisel 2.11.16 reader.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/archive-visibility-reader-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-archive-visibility-reader.sh" "$core" "$state" "$local_rev"; then
        printf 'Annual shared reader release needs verification.\n' >&2
    fi
    exit 0
fi

# Scoped private Mogwai share intake: read-only destination proof first.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-daisy-preflight-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-daisy-preflight.sh" "$core" "$state" "$local_rev"; then
        printf 'Private Daisy share destination needs review.\n' >&2
    fi
    exit 0
fi

# Deploy the tested write-only share endpoint after the verified private
# publisher destination and prior exact FileProxy rollout are confirmed.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-daisy-preflight-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI DAISY PREFLIGHT EXIT CODE=0' &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-30-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-31-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-31.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy write-only Mogwai share rollout needs review.\n' >&2
    fi
    exit 0
fi

# Read-only explanation of the stopped rollout guard; no process changes.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-31-v1.ts" 2>/dev/null || true) == 75be570c020f3475afe94e1a1dc1fc7240c2dc4c ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-daisy-runtime-preflight-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-daisy-runtime-preflight.sh" "$core" "$state" "$local_rev"; then
        printf 'Private Daisy runtime guard diagnosis needs review.\n' >&2
    fi
    exit 0
fi

# Provision a dedicated owner-only token only after the redacted runtime
# check proves all served roots disjoint and the general write token absent.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-daisy-preflight-v1.ts" 2>/dev/null || true) == 2c11a276b46fabaa9d5ffbf8659502d491de28fa ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-daisy-runtime-preflight-v1.ts" 2>/dev/null || true) == c6c2f20d4d14f6ab3f79a28d0874b49b5fffd7a0 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-daisy-token-provision-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-daisy-token-provision.sh" "$core" "$state" "$local_rev"; then
        printf 'Dedicated Mogwai share token provisioning needs review.\n' >&2
    fi
    exit 0
fi

# Resume with the tested dedicated share-only credential. The broad FileProxy
# token remains untouched. No restart if private storage or token safety fails.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-daisy-token-provision-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI DAISY TOKEN PROVISION EXIT CODE=0' &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-31-v1.ts" 2>/dev/null || true) == 75be570c020f3475afe94e1a1dc1fc7240c2dc4c ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-32-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-32.sh" "$core" "$state" "$local_rev"; then
        printf 'Dedicated Mogwai share rollout needs review.\n' >&2
    fi
    exit 0
fi

# Resume the separately authorized, pinned private media-vault release only
# after the deployed predecessor has a verified successful receipt.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-32-v1.ts" 2>/dev/null || true) == ce8abb17101ed68dfc320e4df46527f81ccfb00b ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-32-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-33-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-33.sh" "$core" "$state" "$local_rev"; then
        printf 'Private media vault rollout needs review.\n' >&2
    fi
    exit 0
fi

# Apply the reviewed Content Guard release after verified v1.0.33 receipt.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-33-v1.ts" 2>/dev/null || true) == 04d26fd8ce8ccdefa7940771e92f26b8e98476d8 ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-33-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-34-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-34.sh" "$core" "$state" "$local_rev"; then
        printf 'Content Guard rollout needs review.\n' >&2
    fi
    exit 0
fi

# Apply the reviewed browser Remote Services release after verified v1.0.34 receipt.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-34-v1.ts" 2>/dev/null || true) == 28af508657fd8366f4771b1df14385b3813e04bf ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-34-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-35-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-35.sh" "$core" "$state" "$local_rev"; then
        printf 'Remote Services rollout needs review.\n' >&2
    fi
    exit 0
fi

# Apply the reviewed share receipt status release after verified v1.0.35 receipt.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-35-v1.ts" 2>/dev/null || true) == 046781eaf04a698a26be5338ca02e845711d20ec ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-35-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-36-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-36.sh" "$core" "$state" "$local_rev"; then
        printf 'Share receipt status rollout needs review.\n' >&2
    fi
    exit 0
fi

# Browser-only mail uses a distinct dedicated header-read credential and the reviewed native helper.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-36-v1.ts" 2>/dev/null || true) == cab4de65cd8cdb888e60a2f13898179887ccd6d8 ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-36-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-37-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-37.sh" "$core" "$state" "$local_rev"; then
        printf 'Remote mail rollout needs review.\n' >&2
    fi
    exit 0
fi

# Diagnose the single blocked mail enrollment without modifying services, files or mailbox.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-37-v1.ts" 2>/dev/null || true) == e0c6f3753408795fd221632c9fffca5e3678e27a ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-mail-preflight-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-mail-preflight.sh" "$core" "$state" "$local_rev"; then
        printf 'Remote mail preflight evidence pending.\n' >&2
    fi
    exit 0
fi

# Repair the diagnosed unsafe native location using private service root only.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-mail-preflight-v1.ts" 2>/dev/null || true) == 24bf671394882c8deadb3b273efe4e4ce28cb0fb ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-mail-preflight-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI MAIL PREFLIGHT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-38-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-38.sh" "$core" "$state" "$local_rev"; then
        printf 'Private remote mail rollout needs review.\n' >&2
    fi
    exit 0
fi

# Owner-authorized Mogwai #13–15: read-only runtime readiness for the isolated
# authenticated WebRTC peer prototype. No credentials, peer keys or services changed.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-peer-preflight-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-peer-preflight.sh" "$core" "$state" "$local_rev"; then
        printf 'Mogwai WebRTC readiness evidence pending.\n' >&2
    fi
    exit 0
fi

# Owner-authorized #13: install only pinned wheels in an owner-private venv.
# Successful host preflight is required; no running service or credentials changed.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-peer-preflight-v1.ts" 2>/dev/null || true) == 29574033435df8ff221b55143e6d15abd564d15b ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-peer-preflight-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC PREFLIGHT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-runtime-stage-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-runtime-stage.sh" "$core" "$state" "$local_rev"; then
        printf 'Mogwai WebRTC runtime stage evidence pending.\n' >&2
    fi
    exit 0
fi

# Read-only investigation of the failed wrapper; no rerun of installation.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-runtime-stage-v1.ts" 2>/dev/null || true) == 269ff2017147e7eed20a19d068249765019ac608 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-runtime-inspection-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-runtime-inspection.sh" "$core" "$state" "$local_rev"; then
        printf 'Mogwai runtime inspection evidence pending.\n' >&2
    fi
    exit 0
fi

# Owner-approved isolated v2 after exact inspection verifies absent target and missing ensurepip.
# Bootstraps only an exact pip wheel inside the venv, no global package or service.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-runtime-inspection-v1.ts" 2>/dev/null || true) == ef65e18e409fde88200b8244f03420893767f56f ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-runtime-inspection-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC RUNTIME INSPECTION EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-runtime-stage-v2.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-runtime-stage-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Mogwai private runtime stage v2 evidence pending.\n' >&2
    fi
    exit 0
fi

# Two owner-supplied public device fingerprints are retrieved only from a
# verified pinned private Daisy journal. Fixed hostname only; no SSH credential
# changes, no public listener, no keys or client pin printed.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-runtime-stage-v2.ts" 2>/dev/null || true) == fc487356ef608bd8a4832cac2f8d2b3095b28da4 ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-runtime-stage-v2.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC RUNTIME STAGE EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-enrollment-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-enrollment.sh" "$core" "$state" "$local_rev"; then
        printf 'Mogwai WebRTC enrollment evidence pending.\n' >&2
    fi
    exit 0
fi

# Owner-authorized signed signaling helper; no gateway listener or credentials.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-enrollment-v1.ts" 2>/dev/null || true) == a191666ed398613b1112f51af1cbb73854e71af4 ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-enrollment-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC ENROLLMENT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-signaling-stage-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-signaling-stage.sh" "$core" "$state" "$local_rev"; then
        printf 'Mogwai signed signaling stage evidence pending.\n' >&2
    fi
    exit 0
fi

# One-button Mogwai signaling, reviewed FileProxy release and private stage.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-signaling-stage-v1.ts" 2>/dev/null || true) == 6f2bfda3eee85f07e7c38622e0c6e058ceea39ce ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-signaling-stage-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC SIGNALING STAGE EXIT CODE=0' &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-38-v1.ts" 2>/dev/null || true) == ae779a09a0c45b88900237dfc49c280c951931c0 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-39-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-39.sh" "$core" "$state" "$local_rev"; then
        printf 'Signed signaling gateway rollout needs review.\n' >&2
    fi
    exit 0
fi

# Owner explicitly requested crypto-address proof over the existing enrolled WebRTC peer.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-40-v1.ts" 2>/dev/null || true) == 47ea0f5ec9b6afc69178f1146f844e5af5df8d0d ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-40-v1.ts" 2>/dev/null |
       grep -Eq 'EXIT CODE=0$' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-crypto-link-stage-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-crypto-link.sh" "$core" "$state" "$local_rev"; then
        printf 'Mogwai crypto identity link receipt pending.\n' >&2
    fi
    exit 0
fi

# Restore the fixed reviewed gateway pin after successful owner-authorized Litecoin proof stage.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-crypto-link-stage-v1.ts" 2>/dev/null || true) == 3321babb4451cf3701da3d0b9850cdf4e55e414f ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-crypto-link-stage-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC CRYPTO LINK STAGE EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-41-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-41.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy pinned Litecoin gateway rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# Owner-authorized signed Daisy share admission; existing dispatcher only.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-39-v1.ts" 2>/dev/null || true) == f192178f4f65d15816a5014fe82f67573668d5df ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-39-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-40-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-40.sh" "$core" "$state" "$local_rev"; then
        printf 'Signed Daisy share gateway rollout needs review.\n' >&2
    fi
    exit 0
fi

# Run an aggregate local custody audit, without retrieving transaction blobs.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/content-guard-audit-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-content-guard-audit.sh" "$core" "$state" "$local_rev"; then
        printf 'Content Guard metadata audit needs review.\n' >&2
    fi
    exit 0
fi

# Reconcile the operator-requested pinned legacy LTC/RVN records using only
# existing Git custody, no ledger scanning or alternative archive trees.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/legacy-ltc-rvn-import-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-legacy-ltc-rvn-import.sh" "$core" "$state" "$local_rev"; then
        printf 'Legacy LTC/RVN import needs review.\n' >&2
    fi
    exit 0
fi

# Publish the exact 33-record historic DigiByte YouTube index.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/dgb-youtube-history-import-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-dgb-youtube-history-import.sh" "$core" "$state" "$local_rev"; then
        printf 'DigiByte YouTube history import needs review.\n' >&2
    fi
    exit 0
fi

# Owner-authorized one-time Cue terminal peer stage; no new service or public port.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-runtime-stage-v2.ts" 2>/dev/null || true) == fc487356ef608bd8a4832cac2f8d2b3095b28da4 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-cue-cli-stage-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-cue-cli.sh" "$core" "$state" "$local_rev"; then
        printf 'Mogwai Cue CLI stage evidence pending.\n' >&2
    fi
    exit 0
fi

# Owner-authorized fixed Cue sender over pinned loopback SSH; exact tested release.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-cue-cli-stage-v1.ts" 2>/dev/null || true) == cb689f0be0769ea75061484f62468f76c09d4050 ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-cue-cli-stage-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI CUE CLI STAGE EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-43-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-43.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy Cue SSH rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# Owner-authorized bounded remote heartbeat, parallel private stage preserves current gateway.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-43-v1.ts" 2>/dev/null || true) == e4b484372ab4266f5b71090b21d5907c40eaffe5 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-heartbeat.sh" "$core" "$state" "$local_rev"; then
        printf 'Mogwai heartbeat private stage evidence pending.\n' >&2
    fi
    exit 0
fi

# Activate only the verified parallel heartbeat stage; old signed peer preserved.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v1.ts" 2>/dev/null || true) == 2e7248baaf0715ff7c8757099f4746996d3776ec ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC HEARTBEAT STAGE EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-44-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-44.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy heartbeat rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# Owner-requested live heartbeat without fixed duration; acknowledged connection only.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-44-v1.ts" 2>/dev/null || true) == d30f83aa19aa0cd176ba979c95431d62dedb7eba ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v2.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-heartbeat-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Continuous heartbeat private stage evidence pending.\n' >&2
    fi
    exit 0
fi

# Verified continuous heartbeat stage; only acknowledged data channel stays alive.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v2.ts" 2>/dev/null || true) == 53fdd89e00da8faa239c015a1e22a7494d7a9981 ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v2.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC HEARTBEAT STAGE V2 EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-45-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-45.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy continuous heartbeat rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# Owner-requested two authenticated independent WebRTC sessions.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-45-v1.ts" 2>/dev/null || true) == 21efe1c9c7599d47918b41318c63ef06134d679a ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v3.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-heartbeat-v3.sh" "$core" "$state" "$local_rev"; then
        printf 'Parallel heartbeat private stage evidence pending.\n' >&2
    fi
    exit 0
fi

# Activate exact tested two-peer helper through existing fixed gateway.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v3.ts" 2>/dev/null || true) == 31d0b17efdba639d3d94445f674abb32c022ecd3 ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v3.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC HEARTBEAT STAGE V3 EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-46-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-46.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy parallel heartbeat rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# Owner-requested screen-lock continuity: stage a bounded resumable heartbeat helper.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-46-v1.ts" 2>/dev/null || true) == 3de52a00c47651795897deafe142ce27611638a1 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v4.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-heartbeat-v4.sh" "$core" "$state" "$local_rev"; then
        printf 'Screen-lock heartbeat private stage evidence pending.\n' >&2
    fi
    exit 0
fi

# Activate reviewed screen-lock-resilient helper using the existing fixed gateway.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v4.ts" 2>/dev/null || true) == 3b058061198255d23ba7614f44cf1e19afcf8832 ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v4.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC HEARTBEAT STAGE V4 EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-47-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-47.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy sleep-grace heartbeat rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# Owner-authorized authenticated two-device signaling introduction only.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-47-v1.ts" 2>/dev/null || true) == e4948be5b5a0e9a73e093685447c933061455d65 ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-47-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-48-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-48.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy direct peer rendezvous rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# Owner-requested private direct-connection diagnostics over existing heartbeat.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-48-v1.ts" 2>/dev/null || true) == 1e4e4081940f6dfecfa5bdf2c4002cf9a2393d9a ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v5.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-heartbeat-v5.sh" "$core" "$state" "$local_rev"; then
        printf 'Private authenticated diagnostic stage evidence pending.\n' >&2
    fi
    exit 0
fi

# Activate exact tested diagnostics helper; both prior heartbeat sessions remain independent.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v5.ts" 2>/dev/null || true) == ef63623973d3b6105f8b2fbc5dc58ac7a6dc582a ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v5.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC HEARTBEAT STAGE V5 EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-49-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-49.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy private heartbeat diagnostics rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# One private two-device snapshot once both reported an attempted direct connection.
# This is a fixed export, not a network command or general log drain.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-49-v1.ts" 2>/dev/null |
       grep -Fxq 'result local=1.0.49 public=1.0.49 source=2990a6de0d440fed19c385d7298eef72e3235856' &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-49-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-direct-diagnostic-export-v1.ts" 2>/dev/null; then
    diag_export_status=0
    bash "$core/debug/dispatch-mogwai-direct-diagnostic-export.sh" "$core" "$state" "$local_rev" || diag_export_status=$?
    if [[ "$diag_export_status" == 10 ]]; then exit 0; fi
    if [[ "$diag_export_status" != 0 ]]; then printf 'Private direct diagnostic snapshot pending verification.\n' >&2; fi
fi

# Owner explicitly requested identical PeerJS ICE servers as a comparison.
# Export the first newer correlated private attempt, leaving the original intact.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-direct-diagnostic-export-v1.ts" 2>/dev/null || true) == 199f2716e7141a55ee66a00ffeb0aa057c69ddcb ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-direct-diagnostic-export-v2.ts" 2>/dev/null; then
    diag_compare_status=0
    bash "$core/debug/dispatch-mogwai-direct-diagnostic-export-v2.sh" "$core" "$state" "$local_rev" || diag_compare_status=$?
    if [[ "$diag_compare_status" == 10 ]]; then exit 0; fi
    if [[ "$diag_compare_status" != 0 ]]; then printf 'Private PeerJS ICE comparison snapshot pending verification.\n' >&2; fi
fi

# Owner-requested same actual PeerJS example transport; rigler brokers signed IDs.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-direct-diagnostic-export-v2.ts" 2>/dev/null || true) == c4849ba2a2783b79116f75809515b7800a24c5f6 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-50-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-50.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy signed PeerJS ID rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# Capture only a new correlated physical attempt after actual PeerJS introduction.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-50-v1.ts" 2>/dev/null |
       grep -Fxq 'result local=1.0.50 public=1.0.50 source=3953e3061e79c73514ed87855ad284309d053d0e' &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-50-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-direct-diagnostic-export-v3.ts" 2>/dev/null; then
    diag_native_status=0
    bash "$core/debug/dispatch-mogwai-direct-diagnostic-export-v3.sh" "$core" "$state" "$local_rev" || diag_native_status=$?
    if [[ "$diag_native_status" == 10 ]]; then exit 0; fi
    if [[ "$diag_native_status" != 0 ]]; then printf 'Private native PeerJS diagnostic snapshot pending verification.\n' >&2; fi
fi

# Owner-requested fresh Join preempts stale per-device pending invitations.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-50-v1.ts" 2>/dev/null || true) == 6a275e726e71364c4f9dec91508af089ea7fcde6 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-51-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-51.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy fresh Join preemption rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# Owner-requested pending Join notice, opt-in on existing authenticated live heartbeat.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-51-v1.ts" 2>/dev/null || true) == 51927d87ed6caba6efa46350bd360048ee229404 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v6.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-heartbeat-v6.sh" "$core" "$state" "$local_rev"; then
        printf 'Private authenticated peer-request notice stage evidence pending.\n' >&2
    fi
    exit 0
fi

# One new private physical trace after fresh Join replacement is live.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-51-v1.ts" 2>/dev/null |
       grep -Fxq 'result local=1.0.51 public=1.0.51 source=2ecd35ab3456ff76032b9613a25056baa1715d07' &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-51-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-direct-diagnostic-export-v4.ts" 2>/dev/null; then
    diag_restart_status=0
    bash "$core/debug/dispatch-mogwai-direct-diagnostic-export-v4.sh" "$core" "$state" "$local_rev" || diag_restart_status=$?
    if [[ "$diag_restart_status" == 10 ]]; then exit 0; fi
    if [[ "$diag_restart_status" != 0 ]]; then printf 'Private fresh Join diagnostic snapshot pending verification.\n' >&2; fi
fi

# Activate the verified pending Join notice helper on enrolled live heartbeats.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v6.ts" 2>/dev/null || true) == 9acc64695b326cb1497c0fd4179db9d85b966d47 ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v6.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC HEARTBEAT STAGE V6 EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-52-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-52.sh" "$core" "$state" "$local_rev"; then
        printf 'FileProxy live peer-request notice rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# Retry only the verified preflight typo; first attempt stopped before changing service.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-52-v1.ts" 2>/dev/null || true) == 11afe98bac845849bf0322df08e0dd6981809866 ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v6.ts" 2>/dev/null || true) == 9acc64695b326cb1497c0fd4179db9d85b966d47 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-52-v2.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-52-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Peer-request notice rollout retry evidence pending.\n' >&2
    fi
    exit 0
fi

# Owner-requested exact original Cue PeerJS defaults, accept signed cloud IDs.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-52-v2.ts" 2>/dev/null || true) == 379b58db8f119b6aaee23193c715980f46057347 ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-52-v2.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-53-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-53.sh" "$core" "$state" "$local_rev"; then
        printf 'Original Cue cloud-ID parity rollout evidence pending.\n' >&2
    fi
    exit 0
fi


# Stage two authenticated WebRTC sessions sharing only harmless display cues.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-53-v1.ts" 2>/dev/null || true) == 759117a382adb04c697c8b5e7593f9444befbaec ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v7.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-heartbeat-v7.sh" "$core" "$state" "$local_rev"; then
        printf 'Private shared cue bridge stage evidence pending.\\n' >&2
    fi
    exit 0
fi


# Activate the reviewed shared cue bridge only after the exact host stage receipt.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v7.ts" 2>/dev/null || true) == 98adf87996b6aa934a89c24a5ce5dfdb096d826d ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v7.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC HEARTBEAT STAGE V7 EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-54-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-54.sh" "$core" "$state" "$local_rev"; then
        printf 'Shared cue bridge rollout evidence pending.\\n' >&2
    fi
    exit 0
fi

# Stage the separately reviewed layout-capable helper; preserve the live v7 bridge.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-54-v1.ts" 2>/dev/null || true) == a864dc4a7c06d2f04c4922aaf162afceed25bfcd ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-54-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v8.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-heartbeat-v8.sh" "$core" "$state" "$local_rev"; then
        printf 'Layout-capable Mogwai stage evidence pending.\n' >&2
    fi
    exit 0
fi

# Activate the separately pinned layout peer after its terminal stage passed.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v8.ts" 2>/dev/null || true) == 63a6b564af52981b346b46d90deb7f1b165bb789 ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v8.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC HEARTBEAT STAGE V8 EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-55-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-55.sh" "$core" "$state" "$local_rev"; then
        printf 'Layout capability rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# Recover the exact fail-closed 1.0.55 preflight without restarting first.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-55-v1.ts" 2>/dev/null || true) == 8aadf72a65792a9346119c7b7600e1250e26b068 ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-55-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=1' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-56-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-56.sh" "$core" "$state" "$local_rev"; then
        printf 'Layout admission recovery evidence pending.\n' >&2
    fi
    exit 0
fi

# Stage the pinned authoritative playback peer after verified layout rollout.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-56-v1.ts" 2>/dev/null || true) == 020af9007e7e2711a7fbcf942c3abef55efeee67 ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-56-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v9.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-heartbeat-v9.sh" "$core" "$state" "$local_rev"; then
        printf 'Authoritative playback peer stage evidence pending.\n' >&2
    fi
    exit 0
fi

# Stage the pinned remote video selection peer after verified playback rollout.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-57-v1.ts" 2>/dev/null || true) == b493972140889d0d2b84543011ee834c8b47108c ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-57-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v10.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-heartbeat-v10.sh" "$core" "$state" "$local_rev"; then
        printf 'Video selection peer stage evidence pending.\n' >&2
    fi
    exit 0
fi

# Stage the pinned first-video selection peer after verified video rollout.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-58-v1.ts" 2>/dev/null || true) == 58867f44ece896ada40d97f3e31e75d932a93aaa ]] &&
   git -C "$core" show "$local_rev:debug/fileproxy-release-1-0-58-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL FILEPROXY ROLLOUT EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v11.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-heartbeat-v11.sh" "$core" "$state" "$local_rev"; then
        printf 'First-video selection peer stage evidence pending.\n' >&2
    fi
    exit 0
fi

# Activate confirmed v10 video selection only after isolated host tests.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v10.ts" 2>/dev/null || true) == fafb5bd1a9db03ae06650ff0770dc4d1ee29c66c ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v10.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC HEARTBEAT STAGE V10 EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-58-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-58.sh" "$core" "$state" "$local_rev"; then
        printf 'Phone video selection rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# Activate confirmed v11 first-video selection only after isolated host tests.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v11.ts" 2>/dev/null || true) == 93ae78ca35e6bd86123c33fee5a4d686a17d72c6 ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v11.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC HEARTBEAT STAGE V11 EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-59-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-59.sh" "$core" "$state" "$local_rev"; then
        printf 'Phone video selection rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# Activate the pinned v9 actual-player-state relay after its host tests.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v9.ts" 2>/dev/null || true) == d1c08a9cb8a7ddc364c130d5ac4e9be4b6838fd6 ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v9.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC HEARTBEAT STAGE V9 EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-57-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-57.sh" "$core" "$state" "$local_rev"; then
        printf 'Authoritative playback rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# One bounded read-only connection snapshot following John's phone retry report.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-57-v1.ts" 2>/dev/null || true) == b493972140889d0d2b84543011ee834c8b47108c ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-playback-connection-inspection-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-playback-connection-inspection-v1.sh" "$core" "$state" "$local_rev"; then
        printf 'Connection inspection evidence pending.\n' >&2
    fi
    exit 0
fi

# Recheck only permitted aggregate metadata after the first inspection failed its guard.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-playback-connection-inspection-v1.ts" 2>/dev/null || true) == fa9e136a6571bc5bd80ef313f97d290b8c5a75bf ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-playback-connection-inspection-v2.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-playback-connection-inspection-v2.sh" "$core" "$state" "$local_rev"; then
        printf 'Connection inspection v2 evidence pending.\n' >&2
    fi
    exit 0
fi

# Capture one new private physical attempt on the original Cue PeerJS defaults.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-53-v1.ts" 2>/dev/null || true) == 759117a382adb04c697c8b5e7593f9444befbaec ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-direct-diagnostic-export-v5.ts" 2>/dev/null; then
    diag_upstream_status=0
    bash "$core/debug/dispatch-mogwai-direct-diagnostic-export-v5.sh" "$core" "$state" "$local_rev" || diag_upstream_status=$?
    if [[ "$diag_upstream_status" == 10 ]]; then exit 0; fi
    if [[ "$diag_upstream_status" != 0 ]]; then printf 'Private upstream PeerJS parity snapshot pending verification.\n' >&2; fi
fi

# Owner-requested automatic retry test: one fresh private diagnostic snapshot.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-direct-diagnostic-export-v5.ts" 2>/dev/null || true) == 816fd78145e7ba7dbe4ed40b335f5b4abe4c6a5b ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-direct-diagnostic-export-v6.ts" 2>/dev/null; then
    diag_auto_retry_status=0
    bash "$core/debug/dispatch-mogwai-direct-diagnostic-export-v6.sh" "$core" "$state" "$local_rev" || diag_auto_retry_status=$?
    if [[ "$diag_auto_retry_status" == 10 ]]; then exit 0; fi
    if [[ "$diag_auto_retry_status" != 0 ]]; then printf 'Private automatic retry snapshot pending verification.\n' >&2; fi
fi

# Owner's direct troubleshooting: bounded public default PeerJS ICE probe.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-direct-diagnostic-export-v6.ts" 2>/dev/null || true) == 5e9a23e90a8d0c9f4f399cd06e253f8695488b54 ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-peerjs-public-ice-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-peerjs-public-ice-v1.sh" "$core" "$state" "$local_rev"; then
        printf 'Bounded public ICE service probe evidence pending.\n' >&2
    fi
    exit 0
fi

# Read-only inspection of possible owner TURN relay infrastructure.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-peerjs-public-ice-v1.ts" 2>/dev/null || true) == 17430515252848866bcdf716fa3bde6f0af91e8a ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-turn-preflight-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-turn-preflight-v1.sh" "$core" "$state" "$local_rev"; then
        printf 'TURN readiness preflight evidence pending.\n' >&2
    fi
    exit 0
fi

# One bounded read-only snapshot after the owner reported both devices waking.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-58-v1.ts" 2>/dev/null || true) == 58867f44ece896ada40d97f3e31e75d932a93aaa ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-playback-connection-inspection-v3.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-playback-connection-inspection-v3.sh" "$core" "$state" "$local_rev"; then
        printf 'Connection inspection v3 evidence pending.\\n' >&2
    fi
    exit 0
fi

# One bounded read-only snapshot after the owner confirmed v270 still cannot see the other device.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-58-v1.ts" 2>/dev/null || true) == 58867f44ece896ada40d97f3e31e75d932a93aaa ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-playback-connection-inspection-v4.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-playback-connection-inspection-v4.sh" "$core" "$state" "$local_rev"; then
        printf 'Connection inspection v4 evidence pending.\\n' >&2
    fi
    exit 0
fi

# One private stage, with no listener restart or enrollment changes.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/fileproxy-release-1-0-59-v1.ts" 2>/dev/null || true) == 4a04ff4fa96e0fbb2b80a9d78f3ae0b07aef215d ]] &&
   ! git -C "$core" cat-file -e "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v12.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-mogwai-webrtc-heartbeat-v12.sh" "$core" "$state" "$local_rev"; then
        printf 'Mogwai controller staging evidence pending.\n' >&2
    fi
    exit 0
fi

# One exact FileProxy release, gated on the tested owner-private stage.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   [[ $(git -C "$core" rev-parse "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v12.ts" 2>/dev/null || true) == b5fa7886a5a6b7153cd9b61b523bac703d9674ef ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-webrtc-heartbeat-stage-v12.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI WEBRTC HEARTBEAT STAGE V12 EXIT CODE=0' &&
   ! git -C "$core" cat-file -e "$local_rev:debug/fileproxy-release-1-0-60-v1.ts" 2>/dev/null; then
    if ! bash "$core/debug/dispatch-fileproxy-release-1-0-60.sh" "$core" "$state" "$local_rev"; then
        printf 'Mogwai controller rollout evidence pending.\n' >&2
    fi
    exit 0
fi

# Drain only explicit authenticated Mogwai receipts into the verified private
# Daisy inbox. No public transcript per personal share; status stays private.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" show "$local_rev:debug/mogwai-daisy-preflight-v1.ts" 2>/dev/null |
       grep -Fxq 'CHISEL MOGWAI DAISY PREFLIGHT EXIT CODE=0'; then
    if ! bash "$core/debug/dispatch-mogwai-daisy-publish.sh" "$core" "$state" "$local_rev"; then
        printf 'Private Mogwai share publication needs review.\n' >&2
    fi
fi

# Keep interpreting saved records on existing idle ticks. Publish grouped
# derived changes at most every 30 minutes; no new scan or cron is installed.
if [[ "$status" == current && "$sync_enabled" == true && "$sync_status" == not-needed ]] &&
   git -C "$core" show "$local_rev:debug/archive-visibility-classified-publication-v1.ts" 2>/dev/null |
        grep -Fxq 'CHISEL ARCHIVE CLASSIFIED PUBLICATION EXIT CODE=0'; then
    if ! bash "$core/debug/dispatch-archive-visibility-sweep.sh" "$core" "$state" "$local_rev"; then
        printf 'Archive visibility sweep needs verification.\n' >&2
    fi
fi
