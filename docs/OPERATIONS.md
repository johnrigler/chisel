# Operational continuity / maintainer handoff

## Chisel idle heartbeat (2026-12-15)

`debug/dispatch.sh` is the initial read-only dispatcher. Schedule it once per minute using the existing rigler.org Chisel checkout: `* * * * * /bin/bash /mnt/volume_sfo3_03/chisel/debug/dispatch.sh`. Install only after the operator has fast-forwarded the reviewed revision. Existing Mogwai cron is retained until its consumers are audited. No live crontab installation has been confirmed.

The dispatcher serializes its ticks with its own worker.lock and skips when paused or when an existing debug worker.lock is held under the Chisel state directory (including the configured MVC state override when inherited). It uses a bounded git ls-remote query of Chisel main; it never pulls, modifies executable code, pushes a minute-by-minute commit, or interprets remote commands. A difference in commit hashes is a signal, not permission to execute anything. Status is atomically written locally to ${XDG_STATE_HOME:-$HOME/.local/state}/chisel/dispatch/heartbeat.json; `bash debug/dispatch.sh status` displays the last completed observation. The optional local pause file is in the same state directory. Existing running workers are not interrupted. A worker may start after the idle check, which is harmless for the read-only poll; future job dispatch must share an atomic execution gate rather than relying on this check alone. A continuously running scanner may suppress polling while held. No remote job execution or heartbeat publication is implemented yet; use the existing script/TypeScript publication convention for approved jobs.


## Chisel one-minute heartbeat (2026-12-15)

`debug/heartbeat.sh` is a read-only GitHub probe, not an automatic updater. Install explicitly on rigler.org after a reviewed fast-forward pull:

```cron
* * * * * /bin/bash "$HOME/mnt/chisel/debug/heartbeat.sh"
```

It obtains the shared local dispatch lock, skips if an existing debug worker lock is held, and queries only the public Chisel main ref using bounded `git ls-remote`. Status is atomically replaced in `${XDG_STATE_HOME:-$HOME/.local/state}/chisel/dispatch/heartbeat.json`; display it with `bash debug/heartbeat.sh status`. Different revisions are only reported, not merged or executed. Existing independent worker locks are sampled, not a universal writer barrier; future dispatcher work must retain the shared dispatch lock until completion. No cron-generated Git commits every minute. Keep the verified Mogwai acknowledgement and existing inventory cron in place pending an explicit handoff. Remote execution and live installation of this heartbeat have not yet been verified. Archive v2 remains pending.


## Mogwai cron bootstrap (2026-12-15)

Mogwai `tools/publish-files.sh` now includes a one-shot GitHub acknowledgment, installed when the operator explicitly fast-forward pulls Mogwai on rigler.org. Check [the acknowledgment](https://github.com/johnrigler/mogwai/blob/main/tools/cron-bootstrap-status.json) for execution time and source revision; absent means not confirmed. The existing inventory cron remains unchanged. The hook publishes only its fixed status file via a temporary Git index and does not auto-pull executable changes or accept shell commands. This is separate from archive v2 migration. Next stage: reviewed Chisel dispatcher with fixed allowlisted jobs, local one-shot request/lock state, existing debug launcher and scoped result publication. Verify server execution before adding a dedicated crontab entry or retiring the Mogwai job. See `docs/ARCHIVE_LAYOUT_V2.md` for migration contract.


Last reviewed: December 14, 2026 (Mountain time; December 15 UTC).
This is the living operations reference for human and AI maintainers.
Read it before proposing infrastructure changes or asking John to explain
an existing workflow. Update the affected section when operational facts
change. This is not a live health dashboard: verify current state before
claiming a service or workflow is healthy.

## Established topology

| Component | Actual responsibility |
| --- | --- |
| Chisel (johnrigler/chisel) | Vanilla JS static/IPFS-compatible explorer, native decoding, direct record retrieval, signing and publication UI |
| FileProxy (johnrigler/fileProxy) | Optional local/server API, archive lookup, private provider credentials, derived SQLite indexes, keyed address ingestion, diagnostic aggregation |
| Annual repositories (chisel_2019 through chisel_2027) | Durable public transaction collections and static distribution; UTC transaction year determines destination |
| GitHub Actions in annual repositories | BSV and MVC selective block ingestion (skulkers), enrichment, indexing and Pages publication |
| rigler.org | FileProxy daemon, local archive checkouts and SQLite, scheduled keyed address discovery and diagnostic publication |
| Mogwai | Operator environment and supporting shell tools |
| Dot | Separate operational monitoring agent; alert John about material changes; no autonomous repo modifications or restarts |

The ledger is the original evidence. Git repositories, static/IPFS reads,
SQLite and FileProxy are complementary sources. FileProxy is optional for
reading Chisel records. Do not move skulkers to rigler.org merely because
they do not appear in its process list. Do not rebuild the architecture
from scratch. See [federated archives](FEDERATED_ARCHIVES.md),
[architecture](../ARCHITECTURE.md) and [AGENTS.md](../AGENTS.md).

## rigler.org: confirmed operator environment

John uses the existing Bash functions `fp.pull`, `fp.version` and
`fp.restart` for FileProxy maintenance. Prefer these over repeatedly
asking him to type the underlying Git/Python/service commands. Dot
separators are intentional. Inspect existing definitions before proposing
additional fp.* functions; do not invent commands as though installed.

Checkout: `~/mnt/fileProxy`. Chisel checkout observed at
`/mnt/volume_sfo3_03/chisel`. Annual roots are registered with FileProxy.
The canonical FileProxy source is the independent fileProxy repo, not
Mogwai's older compatibility copy. Preserve private configuration and
credentials outside Git.

Operator confirmed FileProxy 1.0.17 and executed fp.restart.
Process snapshot after that restart showed `python3 /home/john/mnt/fileProxy/fp.py serve`.
The unrelated long-running `lantern.py` is part of the Zork package;
exclude it from Chisel investigations. No persistent local BSV/MVC
skulker appeared in this snapshot, as expected for GitHub Actions ingestion.

Confirmed user crontab:
```cron
* * * * * /bin/bash "$HOME/mogwai/tools/publish-files.sh"
17 */4 * * * /bin/bash /mnt/volume_sfo3_03/chisel/debug/address-scan.sh --resume --push --limit 25 --drain
23 * * * * cd "$HOME/mnt/fileProxy" && flock -n "$HOME/.fp-diagnostics.lock" python3 -m fileproxy.diagnostics --publish
```
These are the user's cron entries, not a complete inventory of system
timers. The address scanner uses the FileProxy engine and existing private
provider keys, not anonymous Blockchair/Etherscan calls. Its launch/status/
tail/log lifecycle uses existing debug helpers. See
[debug/address-scan.sh](../debug/address-scan.sh) and AGENTS.md.

The first cron job refreshes .files inventories, not Git publication.
[Mogwai publish-files.sh](https://github.com/johnrigler/mogwai/blob/main/tools/publish-files.sh)
defaults to CHISEL_DATA_ROOT or ~/chisel_data. Whether this legacy job
still serves an active consumer is unresolved. Audit effective environment,
paths and readers before removing it.

## Annual skulkers: inspect Actions, not server ps

Verified definitions in chisel_2026:
- [BSV archive ingestion](https://github.com/johnrigler/chisel_2026/blob/main/.github/workflows/bsv-ingest.yml):
  scheduled at UTC minutes 4,19,34,49; default forward; manual backward;
  currently one block and 60-second scan budget per invocation.
- [MVC archive ingestion pilot](https://github.com/johnrigler/chisel_2026/blob/main/.github/workflows/mvc-ingest.yml):
  scheduled at UTC minutes 11,26,41,56; default forward; manual backward;
  supports specific height and ordinal; separate forward.json and pilot.json
  cursor names. Scheduled execution is bounded.
- Both use the concurrency group mvc-archive-ingestion with
  cancel-in-progress false, to serialize shared archive writers. Pending
  runs can still be replaced/cancelled. Do not change locking casually.
- They use the common UTXO ingestion modules but currently pin different
  Chisel revisions. Check compatibility before updating pins.
- [Static Pages workflow](https://github.com/johnrigler/chisel_2026/blob/main/.github/workflows/pages.yml)
  handles publication after ingestion/index refresh.

Snapshot evidence: archive workflow refactor commit
[fc26af5](https://github.com/johnrigler/chisel_2026/commit/fc26af57ac6f850e105a28241b2c5f23bfc980f5);
MVC [run 49442241391](https://github.com/johnrigler/chisel_2026/actions/runs/49442241391)
succeeded and BSV [run 49442241354](https://github.com/johnrigler/chisel_2026/actions/runs/49442241354)
was cancelled. This is not proof of current or later run health. MVC
catalog synchronization commit
[dc0f7a9](https://github.com/johnrigler/chisel_2026/commit/dc0f7a91a957a923bd13208c9316b96d667831b5)
followed preservation at height 202175.

Next audit: read actual chain-specific checkpoints, selected counts,
oldest/newest covered heights, last progress and incomplete payloads;
compare with current chain tips. Distinguish forward freshness from
backward coverage, and a green CI run from useful progress. Do not infer
that all historical years have identical workflows. Inspect each year
before assuming it. Annual mutable SQLite databases stay outside Git
(e.g. sibling chisel_2026_transactions.sqlite3); don't publish them.

## Record retrieval and current stabilization

Known regression: MVC transaction
`d5441f89e3dda5bb1b3518b0af01f578ad490a9b892d169d7c560b707a9a39a7`.
FileProxy /tx returned 404 while the public MVC native raw endpoint
returned 200. The absence of an archived copy did not mean absence
on-ledger. The user subsequently confirmed rendered image in Chisel 2.10.28.
[Regression record](https://johnrigler.github.io/chisel/index.html?mode=portal&coin=mvc&txid=d5441f89e3dda5bb1b3518b0af01f578ad490a9b892d169d7c560b707a9a39a7).

- 2.10.28: native MVC fallback on explicit record retrieval; verify decoded
  TXID; reuse existing native reader. No new competing archive write path.
- 2.10.29: record content first, lazy collapsed Explore panel, independent
  BSV media inventory, qualified link retrieval before initial catalog
  workload. Keep expand-in-list separate from standalone record view.
  Related catalog search currently runs in the browser when requested;
  indexed paginated FileProxy search remains a proposed improvement.
- Do not conflate a record display failure with an unrelated background
  BTC balance/address refresh failure. Preserve local-first and direct
  public fallback, including when FileProxy is disconnected.

Release commit [8407697](https://github.com/johnrigler/chisel/commit/840769782951fb7e47993c2fbddf47cd782dc5f9).
Chisel regression run [49463319131](https://github.com/johnrigler/chisel/actions/runs/49463319131)
was in progress when last checked; verify deployment and browser behavior.

## Diagnostics and Dot

FileProxy 1.0.17 adds `POST /v1/chisel-diagnostics`. Chisel 2.10.29
has an explicit menu opt-in ("Share anonymous error counts with FileProxy").
It batches counts at 30-second intervals while the tab is open and
FileProxy is connected. Full debug exports remain manual. Only fixed
categories, release, provider labels, HTTP status and bounded counts
are accepted; no transaction payloads, arbitrary text, wallet identities,
keys, session identifiers or stack traces. Counts are untrusted estimates,
not verified incident totals. Unsent batches are tab-local.

Private SQLite: `~/.config/fileproxy/chisel-diagnostics.sqlite3` under
the account running FileProxy. Cron and service must use the same account
or explicitly coordinate their private data directory. The module exports
the recent aggregate report and publishes only the designated file:
```bash
cd ~/mnt/fileProxy
python3 -m fileproxy.diagnostics
python3 -m fileproxy.diagnostics --publish
```
The FileProxy shell wrapper (`shell/fp.sh`, commit [f01789f](https://github.com/johnrigler/fileProxy/commit/f01789f30390617edfee79f9ff3bead70e7dcc32)) exposes only `fp.diag` (display) and `fp.diag.publish` (publish with the same lock as cron). Use dot-separated function names, not space-separated subcommands or redundant long aliases. After `fp.pull`, source `~/mnt/fileProxy/shell/fp.sh` to refresh functions in an already running shell; the superseded `fp.diagnostics` function is removed on reload. No daemon restart is required for shell-only changes.

The publisher requires clean main and no unpushed local commits. It uses
fast-forward-only updates and scoped Git publication. No automatic force
push or reset. Confirm a successful cron/manual publication rather than
assume it from the installed crontab.

Expected report:
[diagnostics/chisel-error-counts.json](https://github.com/johnrigler/fileProxy/blob/main/diagnostics/chisel-error-counts.json).
FileProxy [1.0.17 commit](https://github.com/johnrigler/fileProxy/commit/c7515ee019f02fc5a52617b9961a9818bc2cd2ff);
[Python CI run](https://github.com/johnrigler/fileProxy/actions/runs/49463280679)
passed 211 tests, including five diagnostic tests.
Actual browser opt-in, successful receipt and first published report
have not yet been verified in this handoff.

John gave Dot a standing monitoring assignment: Chisel, FileProxy, Mogwai,
annual repos 2019–2027; roughly hourly if supported; monitor reports, Actions,
deployments, stalled archives, recurring errors and regressions. Alert only
on material changes with links, commit hashes, evidence and recommended
next steps. Read-only unless John authorizes changes. Dot's actual cadence
and permissions still need confirmation. Do not duplicate that assignment
or assume a separate chat has real-time server access.

## Maintenance discipline

Before a new investigation:
1. Read this file and the relevant existing design documents.
2. Inspect the current repo/workflow/diagnostic evidence; do not ask John
   to repeat known facts. A missing observation is not proof of absence.
3. Verify actual deployed version and checkpoints where relevant.
4. Prefer the existing operator commands, shared modules and test gates.
5. Update this handoff with new decisions and dated verified findings.
   Mark unresolved questions explicitly. Do not put credentials or
   sensitive diagnostics in the public repo.

Documentation-only updates do not alter the browser runtime or require
a daemon restart. The record of architecture must outlive individual
chat sessions.

## 2026 physical archive normalization (December 15, 2026)

Read the [single authoritative archive path note](https://github.com/johnrigler/chisel_2026/blob/main/AGENTS.md) before changing any archive writer, reader, scanner or Action. The active physical path is partition/block/transaction; one partition covers 1,000 heights. Old links may break. Do not infer a layout from backup copies. The annual `Refresh annual archive indexes` workflow serializes relocation and rebuild with ingestion. After its relocation commit is present, fast-forward local clean archive checkouts and rebuild their FileProxy SQLite catalog before using them. Do not run the older block-prefix migration against 2026.
