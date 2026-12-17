bash
#!/usr/bin/env bash
# Fixed fixture-only proof. Never invokes FileProxy on its production HOME.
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
source "$core/debug/dispatch-worktree.sh"
dispatch_worktree_safe || exit 1

fp_pin=606e5f900207d32f45f85652bbcaa9b6701550d9
fp_repo="$HOME/mnt/fileProxy"
[[ ! -L "$state" && -d "$state" ]] || exit 1
work=$(mktemp -d -- "$state/fileproxy-fixture.XXXXXXXX")
trap 'rm -rf -- "$work"' EXIT
mkdir -m 700 -- "$work/home" "$work/source"
cd -- "$work"
# Exact source acquisition is separate from the clean fixture process.
# Use the established GitHub CLI credential helper only with the fixed owner/repo.
# Do not modify the deployed FileProxy repository, config, service or Git refs.
export GIT_NO_LAZY_FETCH=1 GIT_TERMINAL_PROMPT=0 GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1
object_repo="$fp_repo"
if ! canonical "$object_repo" fileProxy ||
   ! git -C "$object_repo" cat-file -e "$fp_pin^{commit}" 2>/dev/null; then
    object_repo="$work/objects.git"
    if ! git init --bare --quiet "$object_repo" >/dev/null 2>&1 ||
       ! timeout 45s git -C "$object_repo" -c credential.helper= \
            -c 'credential.helper=!gh auth git-credential' \
            fetch --quiet --depth=1 --no-tags --no-write-fetch-head --no-recurse-submodules \
            --no-auto-maintenance --no-prune https://github.com/johnrigler/fileProxy.git "$fp_pin" >/dev/null 2>&1; then
        printf 'observedAt=%s\nsourceRevision=%s\nfileProxyRevision=%s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$revision" "$fp_pin"
        printf '{"status":"blocked","reason":"isolated-pinned-FileProxy-fetch-unavailable"}\n'
        exit 78
    fi
fi
if ! git -C "$object_repo" cat-file -e "$fp_pin^{commit}" 2>/dev/null ||
   ! git -C "$object_repo" archive "$fp_pin" -- fp.py fileproxy tools/fileProxy |
     tar -x --no-same-owner --no-same-permissions -C "$work/source" >/dev/null 2>&1; then
    printf 'observedAt=%s\nsourceRevision=%s\nfileProxyRevision=%s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$revision" "$fp_pin"
    printf '{"status":"blocked","reason":"reviewed-pinned-FileProxy-source-unavailable"}\n'
    exit 78
fi
printf 'observedAt=%s\nsourceRevision=%s\nfileProxyRevision=%s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$revision" "$fp_pin"
set +e
timeout 40s env -i PATH=/usr/bin:/bin LC_ALL=C.UTF-8 HOME="$work/home" \
    TMPDIR="$work" python3 -I -B "$core/debug/fileproxy-fixture-maintenance-proof-v2.py" "$work/source" "$work" 2>"$work/fixture-error"
rc=$?
set -e
if [[ "$rc" != 0 ]]; then
    majorminor=$(python3 -I -c 'import sys; print(f"{sys.version_info.major}.{sys.version_info.minor}")' 2>/dev/null || true)
    [[ "$majorminor" =~ ^[0-9]+\.[0-9]+$ ]] || majorminor=unknown
    kind=unclassified
    for k in ModuleNotFoundError ImportError SyntaxError NameError AttributeError ValueError TypeError PermissionError FileNotFoundError AssertionError TimeoutError; do
        if grep -q "^$k:" "$work/fixture-error"; then kind=$k; break; fi
    done
    printf '{"stage":"fixture-invocation","python":"%s","stderrClass":"%s"}\n' "$majorminor" "$kind"
fi
printf 'CHISEL FILEPROXY FIXTURE MAINTENANCE EXIT CODE=%s\n' "$rc"
exit "$rc"