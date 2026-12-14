#!/usr/bin/env bash
# Isolated smoke test: no network, real jobs, repositories, or credentials.
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd -P)
for file in "$root"/debug/*.sh; do bash -n "$file"; done
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$tmp/debug"
cp "$root/debug/job-common.sh" "$tmp/debug/"
cat >"$tmp/debug/dummy.sh" <<'EOF'
#!/usr/bin/env bash
set -euo pipefail
source "$(dirname "$0")/job-common.sh"
debug_job_init "${XDG_STATE_HOME:?}/dummy"
debug_job_control "$@"
if [[ ${1:-} == _run ]]; then
    sleep 2
    echo "Finished: $2"
    exit 7
fi
debug_job_start dummy "${1:-test}"
EOF
export XDG_STATE_HOME="$tmp/state"
output=$(bash "$tmp/debug/dummy.sh" 'test argument')
grep -q 'Worker launched' <<< "$output"
output=$(bash "$tmp/debug/dummy.sh" status)
grep -q 'Worker running' <<< "$output"
output=$(bash "$tmp/debug/dummy.sh" duplicate)
grep -q 'Worker already running' <<< "$output"
for ((i=0;i<100;i++)); do
    if [[ -s "$XDG_STATE_HOME/dummy/result" ]] && flock -n "$XDG_STATE_HOME/dummy/worker.lock" true; then break; fi
    sleep 0.1
done
output=$(bash "$tmp/debug/dummy.sh" status)
grep -q 'Exit: 7' <<< "$output"
log=$(bash "$tmp/debug/dummy.sh" log)
grep -q 'Finished: test argument' "$log"
! grep -q 'Finished: duplicate' "$log"
echo 'Shared detached debug job smoke test passed.'
