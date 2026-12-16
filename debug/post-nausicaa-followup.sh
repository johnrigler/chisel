#!/usr/bin/env bash
# Fixed operator-approved comment on issue 2; body is pinned in private Daisy_2026.
set -euo pipefail
umask 077
export GH_HOST=github.com GH_PROMPT_DISABLED=1 GIT_TERMINAL_PROMPT=0
command -v gh >/dev/null || { echo 'status=gh-unavailable'; exit 1; }
account=$(timeout 15s gh api --hostname github.com user --jq .login 2>/dev/null) || { echo 'status=gh-auth-unavailable'; exit 1; }
[[ "$account" == johnrigler ]] || { echo 'status=wrong-account'; exit 1; }
repo=jackispm/nausicaa-harness
payload_repo=johnrigler/daisy_2026
payload_path=dispatch/chisel/outbox/nausicaa-issue-2-followup-001.md
payload_commit=ae9ef9c82ac0c155d0e7479d19109bb70f6f7dd9
payload_hash=9c6d6f10e0a56be830e8878bc32dd77503dcba33e30b868477364e20264140cd
scratch=$(mktemp -d)
trap 'rm -rf -- "$scratch"' EXIT
cd -- "$scratch"
private=$(timeout 15s gh api --hostname github.com "repos/$payload_repo" --jq .private 2>/dev/null) || { echo 'status=private-relay-unavailable'; exit 1; }
[[ "$private" == true ]] || { echo 'status=relay-not-private'; exit 1; }
# A pinned commit and byte hash ensure that only the approved comment can be posted.
if ! timeout 20s gh api --hostname github.com "repos/$payload_repo/contents/$payload_path?ref=$payload_commit" --jq .content 2>/dev/null | base64 -d > "$scratch/body.md" 2>/dev/null; then
    echo 'status=payload-fetch-failed'; exit 1
fi
size=$(wc -c < "$scratch/body.md")
[[ "$size" -gt 0 && "$size" -le 4096 ]] || { echo 'status=payload-size-invalid'; exit 1; }
actual=$(sha256sum "$scratch/body.md"); actual=${actual%% *}
[[ "$actual" == "$payload_hash" ]] || { echo 'status=payload-hash-mismatch'; exit 1; }
# Verify issue identity before posting. No issue content is logged.
issue=$(timeout 15s gh api --hostname github.com "repos/$repo/issues/2" --jq '[.title,.user.login] | @tsv' 2>/dev/null) || { echo 'status=issue-check-failed'; exit 1; }
[[ "$issue" == $'Discovered Nausicaa through an eCash transaction\tjohnrigler' ]] || { echo 'status=unexpected-issue'; exit 1; }
# Fetch comments in a bounded query; compare the exact normalized approved body
# and authenticated author rather than using a public deduplication marker.
if ! timeout 20s gh api --hostname github.com --paginate "repos/$repo/issues/2/comments?per_page=100" --jq '.[] | select(.user.login == "johnrigler") | [.html_url, (.body | @base64)] | @tsv' > "$scratch/own-comments.tsv" 2>/dev/null; then
    echo 'status=duplicate-check-failed'; exit 1
fi
existing=$(python3 -E -s - "$scratch/body.md" "$scratch/own-comments.tsv" <<'PY'
from pathlib import Path
import base64,sys
body=Path(sys.argv[1]).read_bytes().rstrip(b"\n")
for line in Path(sys.argv[2]).read_text().splitlines():
    url, encoded=line.split("\t",1)
    if base64.b64decode(encoded,validate=True).rstrip(b"\n")==body:
        print(url)
PY
) || { echo 'status=duplicate-check-invalid'; exit 1; }
check_url() { [[ "$1" =~ ^https://github\.com/jackispm/nausicaa-harness/issues/2#issuecomment-[0-9]+$ ]]; }
if [[ -n "$existing" ]]; then
    check_url "$existing" || { echo 'status=multiple-or-invalid-existing-comments'; exit 1; }
    printf 'status=already-posted\ncomment=%s\n' "$existing"
    exit 0
fi
url=$(timeout 45s gh issue comment 2 --repo "$repo" --body-file "$scratch/body.md" </dev/null 2>/dev/null) || { echo 'status=comment-failed-or-unconfirmed'; exit 1; }
check_url "$url" || { echo 'status=unexpected-comment-url'; exit 1; }
printf 'status=posted\ncomment=%s\n' "$url"
