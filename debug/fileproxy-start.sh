#!/usr/bin/env bash
# Start independent FileProxy on the configured server port and record diagnostics.
set -uo pipefail
umask 077
self=$(realpath -- "$0") || exit 1
core=$(cd -- "$(dirname -- "$self")/.." && pwd -P) || exit 1
export GIT_TERMINAL_PROMPT=0
export GCM_INTERACTIVE=never
export GIT_SSH_COMMAND="${GIT_SSH_COMMAND:-ssh} -o BatchMode=yes"

expected_remote() {
    local dir=$1 repo=$2 url
    for url in "$(git -C "$dir" remote get-url origin 2>/dev/null)" "$(git -C "$dir" remote get-url --push origin 2>/dev/null)"; do
        case "$url" in
            "https://github.com/johnrigler/$repo"|"https://github.com/johnrigler/$repo.git"|"git@github.com:johnrigler/$repo"|"git@github.com:johnrigler/$repo.git"|"ssh://git@github.com/johnrigler/$repo.git") ;;
            *) return 1 ;;
        esac
    done
}

if [[ ${1:-} == --record ]]; then
    fp="$core/../fileProxy"
    data="$core/../chisel_data"
    port=47799
    private="${XDG_STATE_HOME:-$HOME/.local/state}/chisel/fileproxy"
    mkdir -p -- "$private" || exit 1
    chmod 700 "$private" || exit 1
    result=1

    probe() {
        python3 - "$1" "$data" "$fp" "$version" <<'PY'
import json, sys
from pathlib import Path
from urllib.request import Request, urlopen, ProxyHandler, build_opener
url, data, code, version = sys.argv[1:]
try:
    opener = build_opener(ProxyHandler({})) if url.startswith("http://127.") else build_opener()
    with opener.open(Request(url, headers={"Cache-Control": "no-cache"}), timeout=5) as r:
        obj = json.loads(r.read(65537))
    fields = ("ok", "service", "version", "fileProxyVersion", "root", "data_root")
    print(url, json.dumps({k: obj[k] for k in fields if k in obj}))
    actual = obj.get("fileProxyVersion") or obj.get("version")
    correct = (obj.get("ok") is True and obj.get("service") == "chisel-fileproxy"
               and actual == version and Path(obj.get("root", "")).resolve() == Path(code).resolve()
               and Path(obj.get("data_root", "")).resolve() == Path(data).resolve())
    sys.exit(0 if correct else 2)
except Exception as exc:
    print(url, "unavailable:", type(exc).__name__, getattr(exc, "code", ""))
    sys.exit(1)
PY
    }

    start_and_check() {
        printf 'FileProxy startup diagnostics: %s\n' "$(date -u -Is)"
        if [[ ! -f "$fp/fp.py" || ! -d "$data/transactions" ]]; then
            echo 'Missing FileProxy checkout or existing Chisel transaction directory; not starting.'
            return 1
        fi
        if ! expected_remote "$fp" fileProxy; then
            echo 'Unexpected FileProxy origin; not starting.'
            return 1
        fi
        printf 'FileProxy revision: '; git -C "$fp" rev-parse HEAD
        version=$(python3 "$fp/fp.py" --version) || return 1
        [[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo 'Invalid release output.'; return 1; }
        printf 'Installed FileProxy: %s\nData root: %s\n' "$version" "$(realpath "$data")"
        echo '=== Apache enabled-site route check ==='
        if ! python3 - <<'PY'
import re, sys
from pathlib import Path
root = Path("/etc/apache2/sites-enabled")
expected = "http://127.0.0.1:47799/"
matches = []
for path in sorted(root.glob("*")):
    if not path.is_file():
        continue
    try:
        for line in path.read_text().splitlines():
            m = re.match(r'^\s*(ProxyPass(?:Reverse)?)\s+["\']?/fileproxy/["\']?\s+["\']?([^\s"\']+)', line, re.I)
            if m:
                matches.append((m.group(1).lower(), m.group(2) == expected))
                print(path.name, m.group(1), "/fileproxy/", "127.0.0.1:47799" if m.group(2) == expected else "DIFFERENT TARGET (omitted)")
    except OSError:
        print("Cannot read enabled site:", path.name)
        sys.exit(1)
sys.exit(0 if matches and all(ok for _, ok in matches)
         and {kind for kind, _ in matches} == {"proxypass", "proxypassreverse"} else 1)
PY
        then
            echo 'Expected Apache route not confirmed; no configuration changes or startup performed.'
            return 1
        fi
        printf '\n=== Existing listeners ===\n'
        ss -H -ltnp 'sport = :47799 or sport = :7799'
        probe "http://127.0.0.1:$port/ping"
        local_status=$?
        if [[ "$local_status" == 0 ]]; then
            echo 'Correct FileProxy already running; reusing it.'
        elif [[ "$local_status" == 2 || -n $(ss -H -ltn 'sport = :47799') ]]; then
            echo 'Port 47799 occupied by an unmatched service; refusing to kill or replace it.'
            return 1
        else
            # Apache currently proxies the full legacy API. Starting with the
            # existing transaction store may expose legacy mutation routes.
            echo 'WARNING: public Apache access to legacy FileProxy routes may allow unauthenticated reads/writes/deletes.'
            echo 'Start with the existing Chisel data directory only if Apache access is appropriately restricted.'
            printf 'Type START to authorize this startup (anything else skips): '
            IFS= read -r answer
            [[ "$answer" == START ]] || { echo 'Startup skipped.'; return 1; }
            console=$(mktemp "$private/console-XXXXXXXX.log") || return 1
            printf 'Private server console: %s (not uploaded)\n' "$console"
            (
                cd "$fp" || exit 1
                export CHISEL_FILE_TLS=0
                nohup setsid python3 -u fp.py serve --host 127.0.0.1 --port "$port" \
                    --data-root "$(realpath "$data")" --activity-log "$private/activity.jsonl" \
                    </dev/null >"$console" 2>&1 9>&- &
            )
            for ((i=0; i<12; i++)); do
                if probe "http://127.0.0.1:$port/ping"; then break; fi
                sleep 1
            done
        fi
        printf '\n=== Final endpoint verification ===\n'
        probe "http://127.0.0.1:$port/ping" || return 1
        probe "https://rigler.org/fileproxy/ping" || return 1
        echo 'Both endpoints report the expected release, code root and data root.'
        ss -H -ltnp 'sport = :47799'
        return 0
    }
    start_and_check
    result=$?
    printf '\nFileProxy startup/verification exit: %s\n' "$result"
    printf 'CHISEL DEBUG COMPLETE %s\n' "$(date -u -Is)"
    exit 0
fi

if [[ $# != 0 ]]; then echo "Usage: bash $0" >&2; exit 2; fi
for tool in script git python3 ss setsid nohup flock realpath mktemp; do
    command -v "$tool" >/dev/null || { echo "Missing command: $tool" >&2; exit 1; }
done
[[ $(git -C "$core" branch --show-current) == main ]] || { echo 'Use main.' >&2; exit 1; }
expected_remote "$core" chisel || { echo 'Unexpected Chisel origin; refusing publication.' >&2; exit 1; }
state="${XDG_STATE_HOME:-$HOME/.local/state}/chisel"
mkdir -p -- "$state" || exit 1
exec 9>"$state/fileproxy-start.lock"
flock -n 9 || { echo 'Diagnostic session already running.' >&2; exit 1; }
log=$(mktemp "$core/debug/fileproxy-start-$(date -u +%Y%m%dT%H%M%SZ)-XXXXXX.ts") || exit 1
printf 'Public transcript: %s\nDo not enter secrets into this session. Ctrl+C can interrupt it.\n' "$log"
printf -v command 'bash %q --record' "$self"
SHELL=/bin/bash script -q -e -f -c "$command" "$log"
rc=$?
if ((rc != 0)) || ! grep -q '^CHISEL DEBUG COMPLETE ' "$log"; then
    echo "Incomplete session: transcript retained locally at $log; not published."
    exit 1
fi
# The PTY is closed. Only this transcript is eligible for publication.
if ! git -C "$core" diff --quiet || ! git -C "$core" diff --cached --quiet; then
    echo "Tracked local changes: transcript retained at $log; not published."
    exit 1
fi
if ! git -C "$core" fetch origin main || ! git -C "$core" merge --ff-only origin/main || [[ $(git -C "$core" rev-parse HEAD) != $(git -C "$core" rev-parse origin/main) ]]; then
    echo "Unable to synchronize safely: transcript retained at $log; not published."
    exit 1
fi
relative="debug/${log##*/}"
if ! git -C "$core" add -- "$relative" || ! git -C "$core" commit --only -m "Capture FileProxy startup transcript" -- "$relative"; then
    echo "Commit failed; transcript retained at $log."
    exit 1
fi
if ! git -C "$core" push origin HEAD:main; then
    echo 'Push failed; local transcript commit retained. Do not force push.'
    exit 1
fi
printf 'Published: https://github.com/johnrigler/chisel/blob/main/%s\n' "$relative"
