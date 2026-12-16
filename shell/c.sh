# Source from Bash: source ~/mnt/chisel/shell/c.sh
: "${CHISEL_HOME:=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)}"

# Core

c.cd() {
    cd "$CHISEL_HOME"
}

c.pull() {
    git -C "$CHISEL_HOME" pull --ff-only
}

c.git() {
    git -C "$CHISEL_HOME" "$@"
}

c.version() {
    sed -n "s/.*const version = '\\([^']*\\)'.*/\\1/p" "$CHISEL_HOME/js/chisel.version.js"
}

c.info() {
    c.version
    c.git log -1 --oneline
    c.git status --short
}

c.ps() {
    pgrep -af 'mvc_skulker[.]py|bsv_skulker[.]py|run_mvc_local[.]py|run_bsv_local[.]py|run_utxo_local[.]py|run_thunderword_local[.]py|fp[.]py address-scan'
}

c.serve() {
    python3 -m http.server "${1:-8000}" --bind 127.0.0.1 --directory "$CHISEL_HOME"
}

# Tests and builds

c.test() {
    bash "$CHISEL_HOME/test.sh" "$@"
}

c.core() {
    c.test core
}

c.syntax() {
    c.test syntax
}

c.python() {
    c.test python
}

c.build() {
    bash "$CHISEL_HOME/build.sh" "$@"
}

c.verify() {
    c.build verify
}

# Existing detached debug jobs

c.debug() {
    local job=$1
    shift
    bash "$CHISEL_HOME/debug/$job.sh" "$@"
}

# Cron dispatcher controls

c.dispatch() {
    c.debug dispatch "$@"
}

c.dispatch.status() {
    c.dispatch status
}

c.dispatch.sync.on() {
    c.dispatch sync-on
}

c.dispatch.sync.off() {
    c.dispatch sync-off
}

c.health() {
    c.debug health-check "$@"
}

c.health.stat() {
    c.health status
}

c.health.tail() {
    c.health tail
}

c.health.log() {
    c.health log
}

c.backfill() {
    c.debug health-backfill "$@"
}

c.backfill.stat() {
    c.backfill status
}

c.backfill.tail() {
    c.backfill tail
}

c.backfill.log() {
    c.backfill log
}

# Ledger workers
# Expose supported worker controls as dotted functions for Bash tab completion.

c.l() {
    local ledger=$1
    shift
    c.debug "$ledger-local" "$@"
}

c.l.mvc() {
    c.l mvc "$@"
}

c.l.mvc.stat() {
    c.l.mvc status
}

c.l.mvc.tail() {
    c.l.mvc tail
}

c.l.mvc.log() {
    c.l.mvc log
}

c.l.mvc.stop() {
    c.l.mvc stop
}

c.l.bsv() {
    c.l bsv "$@"
}

c.l.bsv.stat() {
    c.l.bsv status
}

c.l.bsv.tail() {
    c.l.bsv tail
}

c.l.bsv.log() {
    c.l.bsv log
}

c.l.bsv.stop() {
    c.l.bsv stop
}

c.l.btc() {
    c.l thunderword "$@"
}

c.l.btc.stat() {
    c.l.btc status
}

c.l.btc.tail() {
    c.l.btc tail
}

c.l.btc.log() {
    c.l.btc log
}

c.l.pol() {
    c.address --target polygon-main-thunderword "$@"
}

c.l.pol.stat() {
    c.address status
}

c.l.pol.tail() {
    c.address tail
}

c.l.pol.log() {
    c.address log
}

c.l.index() {
    curl -s "https://rigler.org/fileproxy/tx-index?source=annual&coin=$1&limit=${2:-100}" | jq
}

c.l.tx() {
    curl -s "https://rigler.org/fileproxy/tx?coin=$1&txid=$2" | jq
}

c.l.btc.index() {
    c.l.index bitcoin "$@"
}

c.l.bsv.index() {
    c.l.index bsv "$@"
}

c.l.mvc.index() {
    c.l.index mvc "$@"
}

c.l.dgb.index() {
    c.l.index digibyte "$@"
}

c.l.ltc.index() {
    c.l.index litecoin "$@"
}

c.l.doge.index() {
    c.l.index dogecoin "$@"
}

c.l.rvn.index() {
    c.l.index ravencoin "$@"
}

c.l.xec.index() {
    c.l.index ecash "$@"
}

c.l.pol.index() {
    curl -s "https://rigler.org/fileproxy/tx-index?source=annual&coin=evm&chainId=137&limit=${1:-100}" | jq
}

c.l.commands() {
    compgen -A function | grep -E '^c[.]l([.]|$)' | sort
}

c.address() {
    c.debug address-scan "$@"
}

c.address.stat() {
    c.address status
}

c.address.tail() {
    c.address tail
}

c.address.log() {
    c.address log
}

c.reconcile() {
    c.debug archive-reconcile "$@"
}

c.reconcile.stat() {
    c.reconcile status
}

c.reconcile.tail() {
    c.reconcile tail
}

c.reconcile.log() {
    c.reconcile log
}

c.fileproxy() {
    c.debug fileproxy-start "$@"
}

c.fileproxy.stat() {
    c.fileproxy status
}

c.fileproxy.tail() {
    c.fileproxy tail
}

c.fileproxy.log() {
    c.fileproxy log
}

# Annual archives

c.archive() {
    cd "$CHISEL_HOME/../chisel_$1"
}

c.archive.pull() {
    git -C "$CHISEL_HOME/../chisel_$1" pull --ff-only
}

c.archive.status() {
    git -C "$CHISEL_HOME/../chisel_$1" status --short
}

c.archive.audit() {
    local year=$1
    shift
    python3 "$CHISEL_HOME/tools/archive_audit.py" "$CHISEL_HOME/../chisel_$year" "$@"
}

c.archive.publish() {
    local year=$1
    shift
    python3 "$CHISEL_HOME/tools/publish_archive.py" "$CHISEL_HOME/../chisel_$year" "$@"
}

c.archive.weekly() {
    local year=$1
    shift
    python3 "$CHISEL_HOME/tools/archive_weekly.py" "$CHISEL_HOME/../chisel_$year" "$@"
}

c.transform() {
    node "$CHISEL_HOME/tools/chisel-transform-runner.cjs" "$@"
}

# Discover the shell namespace

c.commands() {
    compgen -A function | grep '^c[.]' | sort
}

# Mogwai owns these read-only investigation commands. Do not source state data.
if [[ -r "$HOME/mogwai/tools/investigation-commands.sh" ]]; then
    source "$HOME/mogwai/tools/investigation-commands.sh"
    m.investigation.register c.L.XEC "${XDG_STATE_HOME:-$HOME/.local/state}/chisel/dispatch/xec-communication-001/graph.json"
elif [[ -r "$HOME/mnt/mogwai/tools/investigation-commands.sh" ]]; then
    source "$HOME/mnt/mogwai/tools/investigation-commands.sh"
    m.investigation.register c.L.XEC "${XDG_STATE_HOME:-$HOME/.local/state}/chisel/dispatch/xec-communication-001/graph.json"
fi
