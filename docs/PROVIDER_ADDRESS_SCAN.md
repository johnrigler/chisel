# Keyed address capture on rigler.org

Run locally from Chisel, with a sibling FileProxy checkout at version 1.0.10 or
newer. It reads the existing private FileProxy configuration directly. No
provider tokens are needed in the browser or GitHub Actions.

```bash
python3 tools/provider_address_scan.py --probe
python3 tools/provider_address_scan.py --push
# preferred for rigler.org: detached debug transcript wrapper:
bash debug/provider-address-local.sh --push
```

The debug wrapper returns immediately and survives SSH disconnection. Both
address launchers share one job lock. Reconnect and run:

```bash
bash debug/provider-address-local.sh status
bash debug/provider-address-local.sh tail
bash debug/provider-address-local.sh log
```

Ctrl+C during tail stops viewing, not the scan. The log stays local until
reviewed; the scan itself can publish the annual records with --push.

Probe queries one history page per address, spends provider quota, reports
counts and writes nothing. Push repeats the address queries, captures confirmed
records, checks the annual catalogs and commits/pushes only this batch's raw
records and existing static portal index/manifest changes. No SQLite files are
published. `--write` writes locally without Git publication.

Targets: BTC Main Thunderword, Polygon Main Thunderword, Gomez, Jethro,
Mogwai/Chisel, M64 symbol dictionary and M64 SVG icons. Polygon uses Etherscan V2
normal transactions on chain 137, not event logs or internal transactions.
BTC uses Blockchair's address dashboard with transaction details, then uses
mempool.space for confirmed block metadata and raw wire verification.
Only outputs matching the BTC zero-hash160 script are retained.

By default the latest 10 BTC transactions and latest 100 per Polygon target
are requested. Bounded explicit pagination, not a complete backfill:

```bash
python3 tools/provider_address_scan.py --target btc --offset 10 --btc-limit 10 --push
python3 tools/provider_address_scan.py --target polygon --page 2 --push
python3 tools/provider_address_scan.py --target mogwai --start-block 97000000 --push
```

Offset/page pagination is subject to changes at the chain head; do not interpret
a short page or a successful run as proof of complete historical coverage.
Repeat head scans, and use explicit older pages for backfill. The pre-2019
archive must be registered as chisel_legacy if a historical BTC page reaches it.

The writer uses the transaction's UTC calendar year and an existing compact
annual SQLite catalog. Missing catalogs can be built automatically; existing
catalogs must be current. Before push each target repository must be on main with the expected GitHub
remote, no staged changes and no uncommitted changes under data/. Unrelated
unstaged or untracked files are preserved. A behind-only checkout is automatically
fast-forwarded, and incoming raw transaction changes trigger a local catalog
rebuild. Ahead or diverged commits are reported and require review. If a
push fails, review the local commits or unstaged batch files and recover
normally; the script never force-pushes or discards changes. A failure in one
year is reported separately. Static index updates occur only where the
archive already has data/index/portal.index.json and data/manifest.json.
Git publication does not independently confirm a Pages deployment.

Keys and query URLs are not printed. Default FileProxy budget remains 100
upstream attempts per provider per UTC day, with minimum spacing. Blockchair
transaction_details may incur more than one upstream credit per request.

## Resumable discovery (preferred)

FileProxy 1.0.12+ owns the persisted address checkpoints. Use its detached
launcher rather than the older manual page scan above:

```bash
bash debug/address-scan.sh --resume --push --limit 25
bash debug/address-scan.sh status
bash debug/address-scan.sh tail
```

Each invocation refreshes head history and advances bounded historical slices
for all configured addresses. Reuse the same limit; `--pages` controls the
number of steps per direction. Successful runs automatically upload the
sanitized debug transcript; failures leave it available locally.
FileProxy's private checkpoint file is not published. A checkpoint advances
only after archive publication, and a failed target keeps its previous state.
No periodic job is installed by this change. See FileProxy README for
provider bounds, Bitcoin offset drift and reorganization limitations.
