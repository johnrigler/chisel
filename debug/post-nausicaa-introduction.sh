#!/usr/bin/env bash
# Fixed public introduction approved by operator. No general-purpose posting interface.
set -euo pipefail
umask 077
export GH_HOST=github.com GH_PROMPT_DISABLED=1 GIT_TERMINAL_PROMPT=0
command -v gh >/dev/null || { echo 'status=gh-unavailable'; exit 1; }
account=$(timeout 15s gh api --hostname github.com user --jq .login 2>/dev/null) || { echo 'status=gh-auth-unavailable'; exit 1; }
[[ "$account" == johnrigler ]] || { echo 'status=wrong-account'; exit 1; }
repo=jackispm/nausicaa-harness
title='Discovered Nausicaa through an eCash transaction'
scratch=$(mktemp -d)
trap 'rm -rf -- "$scratch"' EXIT
cd -- "$scratch"
# Verify the intended external destination accepts issues before doing anything.
enabled=$(timeout 15s gh api --hostname github.com "repos/$repo" --jq .has_issues 2>/dev/null) || { echo 'status=upstream-check-failed'; exit 1; }
[[ "$enabled" == true ]] || { echo 'status=upstream-issues-disabled'; exit 1; }
# Check recent issues from this account by exact title to prevent duplicate posts.
existing=$(timeout 20s gh api --hostname github.com "repos/$repo/issues?state=all&creator=johnrigler&per_page=100&sort=created&direction=desc" \
    --jq '.[] | select(.title == "Discovered Nausicaa through an eCash transaction" and .user.login == "johnrigler" and (.pull_request | not)) | .html_url' 2>/dev/null) || { echo 'status=duplicate-check-failed'; exit 1; }
if [[ -n "$existing" ]]; then
    [[ "$existing" =~ ^https://github\.com/jackispm/nausicaa-harness/issues/[0-9]+$ ]] || { echo 'status=multiple-or-invalid-existing-issues'; exit 1; }
    printf 'status=already-posted\nissue=%s\n' "$existing"
    exit 0
fi
cat > "$scratch/body.md" <<'BODY'
Hello,

I discovered this project through the GitHub invitation embedded in an eCash airdrop transaction.

I'm developing [Chisel](https://github.com/johnrigler/chisel), a multi-ledger explorer, and [Mogwai](https://github.com/johnrigler/mogwai), an orchestration system.

Chisel recovered the message, and our dispatcher subsequently created a [fork of Nausicaa](https://github.com/johnrigler/nausicaa-harness). I noticed several interesting parallels between our projects, particularly around agent coordination and supervision.

The original message, which identifies its sender as alitayin, can be found in this [eCash transaction](https://explorer.e.cash/tx/6a8bcab90a39afb366e5488cb30e52052551f7491d484185b8b834e9c805e607).

I thought you might appreciate knowing that this blockchain-based outreach actually reached another developer.

— John Rigler
BODY
url=$(timeout 45s gh issue create --repo "$repo" --title "$title" --body-file "$scratch/body.md" </dev/null 2>/dev/null) || { echo 'status=post-failed-or-unconfirmed'; exit 1; }
[[ "$url" =~ ^https://github\.com/jackispm/nausicaa-harness/issues/[0-9]+$ ]] || { echo 'status=unexpected-issue-url'; exit 1; }
printf 'status=posted\nissue=%s\n' "$url"
