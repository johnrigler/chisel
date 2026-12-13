#!/usr/bin/env bash
# Foreground health diagnostics; no ingestion, restart or ledger writes.
set -uo pipefail
umask 077
self=$(realpath -- "$0") || exit 1
core=$(cd -- "$(dirname -- "$self")/.." && pwd -P) || exit 1
archive="$core/../chisel_2026"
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
    printf 'Chisel health check: %s\n' "$(date -u -Is)"
    printf 'Core revision: '; git -C "$core" rev-parse HEAD
    printf 'Node: '; node --version
    printf 'Python: '; python3 --version
    printf '\n=== FileProxy checkout and running endpoints ===\n'
    fp="$core/../fileProxy"
    if [[ -f "$fp/fp.py" ]]; then
        printf 'FileProxy revision: '; git -C "$fp" rev-parse HEAD
        printf 'FileProxy checkout version: '; python3 "$fp/fp.py" --version
    else
        echo 'Independent FileProxy checkout not found beside Chisel.'
    fi
    python3 - "$core" <<'PY'
import json
import sys
from pathlib import Path
from urllib.request import urlopen, Request

core = Path(sys.argv[1])
roots = [core.parent / "fileProxy" / "data", core.parent / "chisel_data"]
fields = ("ok", "service", "version", "fileProxyVersion", "root",
          "data_root", "writeMode", "writeTokenRequired")
for base in ("http://127.0.0.1:47799", "https://rigler.org/fileproxy"):
    for route in ("/ping", "/v1/health"):
        print(base + route, flush=True)
        try:
            req = Request(base + route, headers={"Cache-Control": "no-cache"})
            with urlopen(req, timeout=8) as response:
                obj = json.loads(response.read(65537))
            result = {key: obj[key] for key in fields if key in obj}
            if isinstance(obj.get("capabilities"), dict):
                result["capabilities"] = {k: v for k, v in obj["capabilities"].items()
                                          if isinstance(v, bool)}
            print(json.dumps(result, indent=2))
            if base.startswith("http://127.") and route == "/ping":
                root = obj.get("data_root")
                if isinstance(root, str) and Path(root).is_absolute():
                    roots.append(Path(root))
        except Exception as exc:
            print("Unavailable:", type(exc).__name__, getattr(exc, "code", ""))
print("\nData root comparison:")
for p in dict.fromkeys(roots):
    try:
        resolved = p.resolve(strict=True)
        stat = resolved.stat()
        print(json.dumps({"path": str(p), "resolved": str(resolved),
                          "device": stat.st_dev, "inode": stat.st_ino,
                          "transactions": (resolved / "transactions").is_dir(),
                          "index": (resolved / "index").is_dir()}))
    except OSError as exc:
        print(str(p), type(exc).__name__)
PY
    if command -v ss >/dev/null; then
        printf '\n=== FileProxy listener ===\n'
        ss -ltnp 'sport = :47799'
    fi
    printf '\n=== Worker process counts ===\n'
    for worker in mvc_skulker bsv_skulker mvc_ingest bsv_forward run_mvc_local run_bsv_local thunderword_scan run_thunderword_local; do
        printf '%s: ' "$worker"
        pgrep -fc "[$(printf '%s' "$worker" | cut -c1)]${worker:1}" || true
    done
    printf '\n=== Core regression tests ===\n'
    (cd "$core" && bash test.sh core)
    tests=$?
    printf 'Core tests exit: %s\n' "$tests"
    printf '\n=== Archive diagnostics (no ingestion) ===\n'
    archive_tests=125
    if [[ -f "$archive/test_thunderword_ingest.py" ]]; then
        printf 'Archive revision: '; git -C "$archive" rev-parse HEAD
        printf 'Archive changed paths: '; git -C "$archive" status --porcelain | wc -l
        python3 - "$archive" <<'PY'
import json
from pathlib import Path
import subprocess
import sys
root = Path(sys.argv[1])
for name in ("data/manifest.json", "data/coverage/bitcoin/thunderword-scan.json",
             "data/coverage/bitcoin/thunderword.json", "data/coverage/mvc/pilot.json",
             "data/coverage/mvc/forward.json", "data/coverage/bsv/forward.json"):
    path = root / name
    print(name)
    try:
        obj = json.loads(path.read_text())
        keys = ("records", "nextBefore", "complete", "headAnchor", "backfillComplete",
                "nextHeight", "nextOrdinal", "lastCompleteHeight")
        print(json.dumps({k: obj[k] for k in keys if k in obj}))
    except FileNotFoundError:
        print("Not present")
    except (OSError, ValueError) as exc:
        print(type(exc).__name__)
paths = subprocess.check_output(["git", "-C", str(root), "ls-files", "-z",
                                 "--", "data/transactions/bitcoin"]).decode().split("\0")
print("Tracked Bitcoin JSON records:", sum(p.endswith(".json") for p in paths))
PY
        (cd "$archive" && PYTHONDONTWRITEBYTECODE=1 PYTHONPATH="$core/tools" python3 -m unittest -v test_bsv_ingest test_mvc_ingest test_thunderword_ingest)
        archive_tests=$?
    else
        echo 'Skipped: annual archive tests not found.'
    fi
    printf '\nCore tests exit: %s; Archive tests exit: %s (125 = skipped)\n' "$tests" "$archive_tests"
    printf 'CHISEL DEBUG COMPLETE %s\n' "$(date -u -Is)"
    exit 0
fi

if [[ $# != 0 ]]; then echo "Usage: bash $0" >&2; exit 2; fi
for tool in script git python3 pgrep flock realpath mktemp; do
    command -v "$tool" >/dev/null || { echo "Missing command: $tool" >&2; exit 1; }
done
[[ $(git -C "$core" branch --show-current) == main ]] || { echo 'Use main.' >&2; exit 1; }
expected_remote "$core" chisel || { echo 'Unexpected Chisel origin; refusing publication.' >&2; exit 1; }
state="${XDG_STATE_HOME:-$HOME/.local/state}/chisel"
mkdir -p -- "$state" || exit 1
exec 9>"$state/health-check.lock"
flock -n 9 || { echo 'Diagnostic session already running.' >&2; exit 1; }
log=$(mktemp "$core/debug/health-check-$(date -u +%Y%m%dT%H%M%SZ)-XXXXXX.ts") || exit 1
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
if ! git -C "$core" add -- "$relative" || ! git -C "$core" commit --only -m "Capture Chisel and FileProxy health transcript" -- "$relative"; then
    echo "Commit failed; transcript retained at $log."
    exit 1
fi
if ! git -C "$core" push origin HEAD:main; then
    echo 'Push failed; local transcript commit retained. Do not force push.'
    exit 1
fi
printf 'Published: https://github.com/johnrigler/chisel/blob/main/%s\n' "$relative"
