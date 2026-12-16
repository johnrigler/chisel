#!/usr/bin/env bash
# Fixed, operator-requested public GitHub fork. Do not clone or modify a workspace.
set -euo pipefail
umask 077
export GH_HOST=github.com GH_PROMPT_DISABLED=1 GIT_TERMINAL_PROMPT=0
# Do not log arbitrary gh output, authentication metadata or credentials.
command -v gh >/dev/null || { echo 'status=gh-unavailable'; exit 1; }
account=$(timeout 15s gh api --hostname github.com user --jq .login 2>/dev/null) || { echo 'status=gh-auth-unavailable'; exit 1; }
[[ "$account" == johnrigler ]] || { echo 'status=wrong-account'; exit 1; }
expected=$'johnrigler/nausicaa-harness\ttrue\tjackispm/nausicaa-harness'
scratch=$(mktemp -d)
trap 'rm -rf -- "$scratch"' EXIT
cd -- "$scratch"
check_fork() {
    timeout 15s gh api --hostname github.com repos/johnrigler/nausicaa-harness \
        --jq '[.full_name, .fork, .parent.full_name] | @tsv' 2>"$scratch/api-error"
}
if current=$(check_fork); then
    [[ "$current" == "$expected" ]] || { echo 'status=existing-repository-not-expected-fork'; exit 1; }
    echo 'status=already-forked'
else
    # Do not attempt creation for an authentication, rate-limit or transport error.
    grep -q 'HTTP 404' "$scratch/api-error" || { echo 'status=destination-check-failed'; exit 1; }
    if ! timeout 45s gh repo fork jackispm/nausicaa-harness --clone=false --remote=false </dev/null >/dev/null 2>&1; then
        echo 'status=fork-command-failed-or-incomplete'
        exit 1
    fi
    # Fork creation may be asynchronous; require the correct parent as evidence.
    verified=false
    for _ in 1 2 3 4; do
        if current=$(check_fork) && [[ "$current" == "$expected" ]]; then
            verified=true
            break
        fi
        sleep 2
    done
    [[ "$verified" == true ]] || { echo 'status=fork-not-yet-verified'; exit 1; }
    echo 'status=created-and-verified'
fi
printf 'repository=https://github.com/johnrigler/nausicaa-harness\nparent=https://github.com/jackispm/nausicaa-harness\nclone=false\nremoteChanged=false\n'
