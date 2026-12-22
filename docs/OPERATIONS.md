# Operational continuity / maintainer handoff

## Dispatch ownership boundary (2026-12-15)

Chisel is the first solution profile for [Mogwai Dispatch](https://github.com/johnrigler/mogwai/blob/main/docs/DISPATCH.md). Mogwai owns the future reusable engine, job protocol, scheduling, synchronization, locks, configuration schema and result transport. Chisel owns ledger/archive-specific handlers and its multi-repository solution profile. Keep the existing working Chisel cron and dispatcher until a tested, explicitly approved cutover; do not migrate runtime or introduce competing schedulers now. Generalized design belongs in Mogwai. Existing c.dispatch.* entry points can remain as compatibility wrappers.

## Operator shell shortcuts

The rigler.org operator sources `~/mnt/chisel/shell/c.sh` from `.bashrc`. Use dotted function names for recurring operations, including `c.dispatch.status` for the local heartbeat and `c.dispatch` for a manual tick. Add new operator entry points to this library, rather than requiring long script paths. The operator uses dot and Tab for discovery. Pull via `c.pull`; the updated library is loaded at next login, or source it explicitly in an existing shell. The dispatcher defaults to read-only; idle fast-forward updates require local opt-in.


## Chisel idle heartbeat and optional synchronization (2026-12-15)

Operator confirmed the one-minute Chisel cron and a current heartbeat at 19:09:01Z. Operator confirmed local sync opt-in on December 15, 2026; this documentation-only commit is the first automatic download test. Verify its revision in c.dispatch.status without a manual pull. Mogwai inventory cron is commented out; Chisel is independent.

Use one cron entry: `* * * * * /bin/bash "$HOME/mnt/chisel/debug/dispatch.sh"`.

After installing the reviewed revision with c.pull while workers are idle, c.dispatch.sync.on explicitly enables automatic fast-forward updates of canonical Chisel origin/main; c.dispatch.sync.off disables updates without stopping the heartbeat. The default is read-only. Enabling sync trusts future code committed to main, including the scheduled script itself. Wrong branch/origin, tracked modifications, unexpected untracked files, non-fast-forward history or fetch mismatch block updates. The shared dispatch-worktree.sh guard permits only untracked timestamped debug TypeScripts matching the existing mktemp naming convention. They remain visible in Git status and are not deleted, stashed or automatically published. Git fast-forward retains its normal collision checks and refuses overwriting ignored files too. The smoke test uses the same guard. No reset, stash or force. No arbitrary remote job instructions or periodic pushes.

New debug workers hold a shared dispatcher lock throughout the detached lifecycle; the dispatcher takes it exclusively and also checks existing per-worker locks. FileProxy daemon closes inherited locks. Previously running workers and manual processes outside the shared gate are not fully covered; install while idle. This does not synchronize other repositories or restart services. c.dispatch.status reports syncEnabled and syncStatus. Use heartbeat.sh only as a compatibility wrapper, not a second cron entry. On 2026-12-15 the live heartbeat reported dirty-worktree because six untracked provider-address/thunderword transcripts were present. Install the corrected guard once with c.pull while idle; no cleanup of those transcripts is needed. Live synchronization and return publication still need verification.

## Chisel one-shot dispatcher smoke test (2026-12-15)

The operator authorized a fixed-output execution and transcript publication test after enabling idle synchronization. On a current, idle, sync-enabled tick (not the tick that downloaded the code), dispatch.sh invokes debug/dispatch-smoke.sh while retaining the exclusive dispatcher lock. It records only a source SHA, UTC timestamp and ANSI-colored completion marker with util-linux script. The local transcript is retained under the dispatcher state directory. It publishes only debug/dispatch-smoke-v1.ts via a temporary Git index and non-forced push, without changing the checkout. The committed transcript is the completion token: subsequent ticks do not execute or publish again. No archive operations, daemon changes or arbitrary command queue are enabled. c.dispatch.sync.off prevents further automatic test execution and synchronization; existing in-flight actions may finish. Actual remote execution and publication are not yet confirmed.

## Local archive v2 audit (2026-12-15)

The dispatcher smoke transcript returned in commit 07b2a4c with exit 0. The next authorized fixed job is a read-only inventory of sibling annual checkouts 2019–2027 and their existing FileProxy transaction SQLite catalogs. It counts Git-index custody paths, exact catalog height recovery, bounded JSON fallback (1,000 reads per year), possible destination conflicts, and untracked/modified paths. It does not relocate, reconcile, rebuild, modify archives, call providers or publish transaction contents. Reports contain counts and revisions only. A complete transcript is published at debug/archive-v2-audit-v1.ts via the same isolated-index mechanism; this is the one-shot completion token. The exclusive dispatcher lock remains held, with a 900-second audit timeout. An absent result is not completion. A completed inventory may still contain blockers; no automatic apply stage is authorized by this result. Verified on 2026-12-15: cron automatically retrieved the audit revision, executed the Python audit from 21:26:02Z to 21:27:17Z (exit 0), and published debug/archive-v2-audit-v1.ts in commit 1c68903aa49d3b8b26bc52e20a520a243bb28735. No physical migration was performed.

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

## Image gallery presentation (2026-12-19)

The image gallery is a layout of the same Portal stream at
`index.html?mode=portal&view=gallery`. It uses the same filtered transaction source,
source selections, year, record links, refresh and FileProxy/cache hydration.
The gallery shows only actual images: available full images take precedence
over thumbnails; records without loaded pixels are hidden. Gallery and stream
remember their own page positions within the same filter context. Release
2.10.75 restores viewport-based image pagination, four-direction sizing and
page gestures, and matching navigation above and below the grid. Original
images use the chosen tile dimensions rather than spanning every column.
The old standalone gallery reader and
page are removed. No archive transaction data needed to be moved; both
readers used the annual archive manifests. BSV PNG inventories are shared
derived preview caches and remain in use by the Portal. No raw custody
change, new index format, provider request or daemon restart is needed.

Observed before this reader change: 2026 portal manifest listed 22,119
records; the published assets directory contained MVC only and the BSV
thumbnail inventory was absent. BSV ingestion run 49469774740 failed at
preservation and skipped enrichment. Many archived BSV rows lack media
classification. The shared stream can recover previews as records hydrate; catalog-wide
image classification still requires enrichment of unclassified raw
transactions. Coordinate that derived-data
backfill with the pending archive v2 migration; do not resume paused
writers or create an alternative active transaction tree for the gallery.

## Dispatcher archive v2 relocation preparation (2026-12-15)

The operator requested the rigler.org dispatcher be used for archive
reorganization. The next fixed job prepares a revision-pinned relocation
plan from the current public `main` Git tree for each annual repository
(2019–2027), using the local FileProxy SQLite copy catalog and bounded
metadata fallback for height recovery. It checks local branch, revision,
tracked/untracked changes, and remote-head stability. If a public commit
is absent locally it fetches only objects from the canonical public URL
without writing branch or tracking refs, FETCH_HEAD, or checkout files.
It does not move, stage, delete, publish annual records, rebuild SQLite,
start scanners, or restart services.

Plans contain the exact destination, every source path, file mode, and
Git object ID, with conflicts, unknown paths, and generated HTML separate.
Identical duplicate groups are reported rather than removed; differing
objects always block the corresponding destination. Complete or partial
plans are retained privately under dispatcher state
`archive-v2-plan-v1/`; SHA-256 plan digests and bounded examples from
public Git trees appear in
[debug/archive-v2-plan-v1.ts](../debug/archive-v2-plan-v1.ts).
The transcript is a one-shot completion token, including a terminal
execution exit code even on timeout/failure. A zero exit means the
preparation completed, not that all years are ready or that apply is
authorized. Review per-year blockers and local/remote differences before
any write stage; refresh plans against new heads. Do not infer approval
to resume old writers from a plan. Actual relocation and coordinated
reader/writer changes remain pending. After cutover, rebuild the
derived catalogs and media classification so the gallery follows the
same archive source rather than an independent image tree.

### Preparation result and isolated staging

Verified rigler.org transcript for the plan: 2026-12-15 23:58:02Z–
23:58:50Z, exit 0, execution revision 38c8b0b. All nine public revisions
were stable. The private plans contain 352,908 canonical destination
files, including inventories and sidecars. The public 2026 plan has
86,467 destinations and no reported path blockers. All nine local
checkouts differ from their public revisions; several have tracked or
untracked changes. Do not fast-forward or reset them without reviewing
that state. Local unpublished data is not covered by the public plan.

The five historical blockers were specifically inspected at the
planned public revisions: the four 2022 `data/transactions/bsv.old/`
captures have identical Git blob IDs to the corresponding active
`data/transactions/bsv/00/` captures. Retire them only after that
identity is rechecked against the pinned tree. The 2019
`b742886801560f57b4dc824ce3a1719613d8b2d38530909fe988c1ca04cc82af.hex`
is 17,360 native bytes after hexadecimal decoding. Its double-SHA-256
TXID agrees with the name; native SHA-256 is
`d41b4dbdfe15ad4bd00aa81eacb6e8691851356e626c2fd360efe401aef31751`.
The companion JSON identifies block 566492. Preserve both the JSON
and a verified native `.tx` file at the canonical coordinate; the
old text encoding is preserved in Git history, not in active custody.

The next one-shot dispatcher job consumes the exact private plans
and verifies each SHA-256 against the published plan transcript.
It stages candidate root-custody data trees in temporary isolated Git
indexes on rigler.org, checks the whole staged tree's path/mode/blob
mapping against the planned mapping, and reports tree object IDs and
manifest digests in [debug/archive-v2-stage-v1.ts](../debug/archive-v2-stage-v1.ts).
It removes only reviewed duplicate paths and generated HTML candidates
in the candidate tree, and converts only the verified 2019 BSV anchor.
It creates no annual commits, branch or tracking refs, pushes, checkout
changes or live index changes. Tree objects are unreferenced and can
eventually be garbage-collected; private reports are not backups.
This is not a publishable migration: derived catalogs, shared reader,
writer and Actions updates, local unpublished data and full validation
still have to be coordinated before cutover. If a public revision has
changed or an unreviewed blocker exists, the corresponding year is
skipped/blocked rather than silently rebased.

Verified staging result: rigler.org ran the fixed job from
2026-12-16 00:03:02Z to 00:03:56Z, exit 0, execution revision
be353c0. All nine reports show `status: staged`, unchanged checkout
state, stable public revision, and `published: false`. The isolated
tree mapping includes 352,909 canonical destination files (one
additional native conversion), retires 27,799 generated custody HTML
files and the four verified redundant captures in the candidate trees,
and preserves ordinary transaction blob IDs and modes. The 2026
candidate tree is `e5c29b22028817f33430c55ff4ab64ac17f736e9` at
public base `454eaa75dccaa0a3784c09c947d0e6fefa511d3a`, with
86,467 canonical destination files. This verifies an isolated staged
path/mode/blob comparison and the one native SHA-256 conversion,
not full archive byte/chain validation or live cutover. No annual
repository HEAD or working checkout was changed. Reconcile local
unpublished data and coordinate shared reader/writer/Actions changes,
catalog regeneration and gallery classification before publishing.

### Portal stabilization (2.10.41, 2026-12-16)

Reproduced the 2.10.40 core baseline (603 passing, 18 failing).
All 18 failures were in test fixtures or stale assertions: the
preview DOM lacked insertBefore; Explore now renders on opening;
the link-policy inventory had omitted two local Blob downloads;
the explicit expansion guard includes MVC as well as BSV;
the finance harness lacked normalizeCoinName; the archive viewer
fixture mistook the viewer's path query for a native-file HEAD.
Preserve the existing safety and presentation assertions.

A successful full manifest import now retains its small report
per Portal load generation and canonical manifest URL. Concurrent
callers join pending imports; sequential non-refresh callers reuse
the report without downloading, parsing or merging the catalog.
A failed import can be retried; explicit refresh and reset still
allow new data. Discovery refresh does not also force a second full
import through the selected annual archive. No changes to custody
paths, weekly coverage, cache limits, ledger providers or signing.
The 19 MB annual index exceeds the existing 16 MiB entry limit;
this change removes repeat import work within the active generation
rather than increasing persistent storage on mobile devices.

### Portal rendering (2.10.42, 2026-12-16)

The progressive importer still processes 500 records per batch,
yields between batches and reports every batch's progress. It now
requests stream rendering after the first batch, each four-batch
group and the final batch rather than every batch. A deterministic
22,000-row test requests 12 renders rather than 44, with all rows
imported, 43 yields and 44 progress updates. Reset cancellation
remains unchanged. Each synchronous filter pass reads the search
field and enabled currencies once, with no cache across user
actions or hydration. Tests cover exact TXID, address-history,
ZERO, search, content-only, year and byte-size filters. This
measures requests and control reads, not browser frame timing.
Recheck cold/warm diagnostics on the Chromebook before claiming
a live wall-clock improvement. No change to index coverage,
custody, provider calls or signing.

### One-shot FileProxy latency diagnostic (2026-12-16)

The operator approved a bounded dispatcher diagnostic after external
samples returned HTTP 200 with 5.9 s ping and 4.1 s for an annual page.
The existing idle, sync-enabled dispatcher runs the fixed job once,
with a 180-second outer timeout. It measures two samples each of ping
and the 100-record initial annual UTXO page over daemon loopback
(127.0.0.1:47799), Apache loopback TLS (normal certificate verification
and explicit loopback DNS resolution), and the public rigler.org
hostname. Each GET is bounded to eight seconds, with no redirects,
credentials or provider calls. Curl reports cumulative DNS, connect,
TLS, first-byte and total timings. Only scalar timings, status,
response sizes, counts and coverage counts leave the host.

The SQLite phase reads the default FileProxy root registry privately,
deduplicates annual catalogs and executes the existing listing SQL
(first page, 101 candidates) read-only for up to 12 catalogs, with a
two-second budget each and temporary sort detection. It does not
enumerate transaction trees, rebuild catalogs, change config or
restart services. A daemon started with a non-default config may
use different roots; compare its coverage count to the SQL results.
The fixed result path is debug/fileproxy-latency-v1.ts. Absence of
the transcript means remote execution is not yet confirmed; a result
with HTTP or SQL errors still provides bounded diagnostic evidence.

Verified return: rigler.org executed source revision 3c47595 from
2026-12-16 16:38:02Z to 16:38:03Z, exit 0, and published the
[transcript](../debug/fileproxy-latency-v1.ts) in commit c373c3f.
All 12 HTTP samples returned 200. Two-sample mean total times:
daemon ping 1.72 ms / annual index 34.69 ms; Apache loopback TLS
25.75 ms / 68.54 ms; public hostname from rigler.org 27.26 ms /
60.62 ms. Eight catalogs were searched with no errors and 100
records returned; 2027 was unavailable. The direct SQL phase took
44.30 ms in total, including 14.75 ms executing the eight queries.
Catalogs 2019, 2022 and 2026 each returned 101 candidates; the
other five available catalog queries returned zero. Zero candidates
do not establish absence of archived data. All plans used
temporary sorting, but none reproduced the earlier seconds-long delay.

These are idle samples from the server, including its own public
hostname, not a measurement of the Chromebook's WAN or browser.
Do not infer that intermittent service latency is impossible.
Next compare browser request timing under actual startup load
with an external ping and initial annual page. Keep provider
failures and catalog coverage separate; no SQLite optimization
or daemon restart is justified by this sample.

## XEC communication investigation (#97)

The fixed `xec-communication-001` workload extends the prior voice probe
rather than replacing its parsers. Chisel classifies scripts, OP_RETURN
formats and graph evidence; FileProxy owns Chronik GET transport, shared
request quota/cache/backoff; Mogwai owns the persistent frontier and read-only
operator commands. Existing one-shot probes and legacy keyed provider jobs
are not live consumers of the new Chronik quota. No network signing, wallet
use or transaction broadcast is involved.

The existing locally enabled, idle Chisel dispatcher runs bounded slices,
not GitHub Actions or a second cron. It imports just the pinned module files
from canonical origins using the established local checkouts, does not update
their branches, and retains private progress under the Chisel state directory.
The fixed request starts from the known public Nausicaa message, samples up to
15 sender pages and two pages each for the first three distinct non-token
recipient scripts, and follows up to two parents and two spender links per
node to depth two. It does not infer ownership or confirm replies. The
maximum is 441 returned transaction rows (21 history pages at 20 each plus
at most 21 graph nodes); cache hits and requests are reported separately.
A 429 pauses slices using persisted Retry-After; each workload is capped at
100 requests including failed calls, with a shared daily cap of 100 and
a minimum spacing of two seconds between requests. No full-history claim is
made for capped or changing pages.

Only the sanitized terminal result `debug/xec-communication-001-v1.ts` is
returned to main by ordinary fast-forward publication. The receipt reports
measured counts, source/dependency revisions and exit status. Recipient
scripts, direct messages, and host configuration are not logged in the
receipt. After the reviewed Mogwai revision is installed, a new Bash login
can use `c.L.XEC.stat`, `c.L.XEC.tail`, `c.L.XEC.coverage` and
`c.L.XEC.search` for private, local investigation state.

Selected confirmed public-drop raw bytes are double-SHA256 checked against
their txid and staged with native metadata sidecars at the v2 coordinates under private
state. The annual root-custody cutover is still pending, so the job does not
add root-layout files to live annual archives ahead of their readers and
indexers. It reports this distinction explicitly.


## XECX message-bearing airdrop cohort study (2026-12-17 MT)

Operator requested a read-only dispatcher investigation of why his address first appears in the August 19 XECX-targeted message-bearing airdrop. The archived August 18 and 19 transactions have 1,670 and 1,708 distinct payment scripts; 39 joined and one left. The fixed `xec-airdrop-cohort-001` diagnostic revalidates the two anchors and reads ascending confirmed address histories for the operator-approved focus script and up to three other new, three retained, and three departed scripts. It computes XECX token-atom balances before each anchor block, records same-block ambiguity and incomplete coverage, and deliberately does not infer wallet-level identity, Agora custody, unconfirmed eligibility or the sender's minimum/exclusion settings. It uses the pinned FileProxy Chronik GET transport (45 requests total, two-second spacing, shared daily budget and backoff); cached pages resume on waiting slices. Only a sanitized aggregate receipt at `debug/xec-airdrop-cohort-001-v1.ts` is returned; no recipient addresses, private keys, transactions or archive changes. Seven mocked tests and shell syntax checks pass. Remote execution remains unverified until the receipt arrives. Cashtab's independent reference implementation is at https://github.com/Bitcoin-ABC/bitcoin-abc/blob/master/cashtab/src/airdrop/index.ts .


The XECX cohort job returned successfully (2026-12-18 04:42 UTC), 11 provider requests. The focus had no XECX before the Aug 18 broadcast block, acquired XECX Aug 18, and held XECX before Aug 19. All three sampled other entrants transitioned zero to positive, the sampled departed script positive to zero, and three sampled continuing scripts positive to positive. Same-block changes were absent for the focal script. See `debug/xec-airdrop-cohort-001-v1.ts`. This is an address-local bounded sample, not proof of global eligibility settings.

## XEC marker index discovery

Operator approved building marker-based discovery into the eCash solution. Fixed `xec-marker-index-001` queries Chronik's confirmed LOKAD index for `drop` (64726f70), Cashtab direct messages (00746162), eCashChat (63686174), and token trollbox (54424f58). It distinguishes ordinary airdrops from readable UTF-8 message-bearing airdrops, reports provider index totals separately from a capped recent sample, and emits a maximum of 30 public-airdrop native references without direct-message contents or recipient scripts. Same FileProxy GET transport, 24-request cap, two-second spacing and shared budget; no archive/wallet writes. Five mocked tests and shell syntax checks pass. Completion receipt `debug/xec-marker-index-001-v1.ts`; absent means execution unverified. The marker index is an efficient discovery accelerator, not independent consensus validation or global authorship proof. Canonical evidence remains native transactions.

The marker survey returned at 04:49:35 UTC 2026-12-18, exit 0, 14 provider requests. Index totals: 1,915 drop; 9,758 Cashtab message; 13,836 eCashChat; zero token trollbox reported (not proof of no historic activity). 140 sampled drop transactions contained 91 readable message-bearing payloads targeting ten token IDs and 49 ordinary or unreadable drops. eCashChat sample had 36 unrecognized shapes: do not describe them as decoded messages. Thirty public airdrop references are preserved in `chisel_2026/ledger-registry/ecash-message-index.json`; the annual profile refers to the new Messages view. The browser consumes the already-selected annual index and survey; it does not flood the general Portal, fetch a wallet, or make live Chronik requests. The actual ten selected messages and 30 unarchived references were checked against the current files. Targeted marketplace/version tests pass; Pages deployment still needs verification.


## eCash ecosystem / direct message draft

The annual profile (chisel_2026 ledger-registry/ecash-mainnet.json) now registers independent ecosystem services and documentation. Core release 2.10.52 changes the app launcher to eCash, defaults to Ecosystem and provides direct-message composition using the Cashtab 00746162 native tag and BIP21 wallet review. This is not an internal signing or broadcast engine. Existing marketplace and messages routes remain. Fourteen targeted tests pass, including checksummed addresses, exact UTF-8 push sizes and no broadcast API in the app. Local browser smoke could not run because the Chromium executable was unavailable. Live wallet acceptance, actual transaction submission and index receipt are untested; do not send test funds automatically. Full CI and Pages deployment still require readback.


## eCashChat native records in the common feed

Operator clarified that readable public eCashChat transactions belong in the ordinary year/coin Chisel Portal, not only its eCash application. The first fixed dispatcher workload xec-chat-capture-001 captures up to 12 newest confirmed marker hits using the pinned FileProxy Chronik transport (32-request cap, shared rate limit). It checks the native double-SHA256 TXID and exact output scripts, retains original bytes and metadata privately by UTC archive year and V2 coordinate, and strips message text from the sanitized receipt. Cashtab's reference parseTx consumes the second push even with additional fields; opaque or eMPP marker forms remain unclassified. Actual feed publication requires the captured native files and year-specific selected catalog to be validated and published through the annual archive writer. This first job does not publish archive files or sign/broadcast. The latest preceding survey's eCashChat sample spans 2025-10-14 to 2026-07-24, not December. Four unit tests and launcher syntax pass. No live retrieval is claimed until the dispatcher receipt arrives.

Capture receipt debug/xec-chat-capture-001-v1.ts returned 2026-12-18 05:45:37 UTC, 12 native TXIDs verified, no failures, 15 provider GETs. Six records each belong in 2025 and 2026; all have push lengths [4,4,variable] rather than the registry's two-push example. The fixed receipt-pinned publication job uses separate isolated annual clones, validates exact immutable native bytes a second time, projects readable third pushes as candidate content (preserving the second field as subtype rather than asserting its semantics), and inserts the records into the normal data/index/portal.index.json. It regenerates V2 custody and weekly manifests with pinned existing tools and pushes only the reviewed delta with a nonforced fast-forward. It never touches live annual worktrees or sends funds. Seven unit tests and shell syntax pass; annual publication has not been confirmed until debug/xec-chat-publication-001-v1.ts is returned. This is a 12-record initial slice, not a completed 13,836-record import.


## eCashChat public post decoding and signing evidence (2.10.55)

The publication transcript debug/xec-chat-publication-001-v1.ts confirms six native records each in 2026 (c67639528ea0f8b42b16ace862dc2ec1eb9b999c) and 2025 (3bd303233130b257b9f3d87e40638d03ed558cbc). Operator confirmed they appear in the common Portal. Hydration previously concatenated all three pushes, replacing the selected-index body with protocol-prefixed text on expansion/collapse. Shared payload decoder now matches exact pushes 63686174 (chat), 706f7374 (post), UTF-8 body, including multiline content, while preserving the full concatenated payload, script, byte count and Base64. Unknown actions, extra pushes, BSV OP_FALSE and ordinary literal prose are not stripped. Nine payload tests and independent comparisons to all 12 archived native scripts passed.

Native sample inspection independently checked all 12 double-SHA256 TXIDs. All 12 have one input with a 65-byte signature including SIGHASH_ALL|FORKID (0x41), a public-key push, and a 550-satoshi (5.50 XEC) output to the same P2PKH address ecash:qpc20prr862zklsun9rj2kgseqfjvgezts4ah8wh7h. Six distinct input public-key hashes, one accounts for seven of the 12 posts. Eleven also return an output to their input key hash (consistent with change). This supports wallet authorization of the specific output bytes, not real-world authorship or website login provenance. The common payment script is an observed discovery anchor, not proven operator ownership. No separate prevout signature revalidation or website posting was performed. The 2026 hello-friends transaction is cdaacabb1bee24e53c704dae2429088826d6a583f60dce97f441c34d05c14d31. This sample is not a network-wide census.


## Bounded historical eCashChat scan (2.10.56)

Operator requested more messages after the initial 12 published and rendered. xec-chat-backfill-001 uses 100-row confirmed LOKAD pages, reads the latest ten pages and page zero for an index count (maximum 1,000 rows, 20 GET cap), reuses FileProxy's private cache/UTC quota/retry policy. Chronik's proto Tx/TxInput/TxOutput fields are serialized in native XEC order with canonical CompactSize; verify reported serialized size, double-SHA256 TXID, parsed output scripts and all 12 previously independently captured native SHA256 hashes before accepting a batch. Only exact chat/post or classic two-push chat with valid readable UTF-8 enters private annual staging. Report other marker shapes and failures separately; no text/address lists or per-TX manifest in the public receipt. Manifest sealed with SHA256, coverage and next older page; blocked if page counts/order or anchors disagree. No broadcast or annual writes. Four new mocked tests plus four capture tests pass. Remote result debug/xec-chat-backfill-001-v1.ts; publication is a subsequent receipt-pinned step. This is a bounded historical slice, not a complete census or persistent worker.

Backfill 001 completed at 2026-12-18 11:44:28 UTC, 11 provider GETs, no reconstruction failures. 936 confirmed hits across pages 129–138 (April 2025–July 2026); all 12 original anchors match independently captured bytes. 348 new readable records (346 exact chat/post and two classic chat/message) in 2025, 576 unclassified hits (496 four-push hash, 73 three-push tips, five four-push nfts, two three-push pass). Do not interpret these other forms as conversational body or publish them as such. Next older page 128. Receipt debug/xec-chat-backfill-001-v1.ts; the private manifest is SHA256-sealed. 2.10.57 authorizes only this receipt-pinned manifest to the same isolated annual publisher, now accepting a specific projection callback so these verified formats get plain message bodies; unknown forms stay out of the common feed. Browser decoder now recognizes the documented two-push message too. 13 Python tests, 10 payload tests and release test pass. Publication needs receipt debug/xec-chat-backfill-publication-001-v1.ts. Full historical coverage and UI deployment remain unverified.

## Browse-to-cache stabilization (2.10.69, 2026-12-19)

The live FileProxy ping observed 1.0.24 while canonical FileProxy main
advertised 1.0.25; this is an observed deployment gap, not a restart
request. A read-only native XEC lookup returned source=annual-sqlite and
empty path. Consequently a localPath or an enabled autosave setting is
not proof of server persistence. Expanded and standalone Portal records
now label the observed read source, FileProxy hits, pending saves,
acknowledgements (readback not checked), failures and unchecked state.
Archive publication/verification remains a separate indication.

Exact BSV lookup retains the existing static/browser fast path and on
a miss attempts a bounded, coin-qualified FileProxy exact lookup before
WhatsOnChain; conflicts in reported TXID/network are rejected. The
explicit archive-recovery fallback does not duplicate its existing
local-first lookup. Offline/FileProxy misses leave public reads usable.
No new cache-write or publication route is enabled. Previously failed
identity-only hydration hints may be retried on a later browse after
60 seconds, at most three attempts per identity and 200 identities per
session; an accepted hint is not a persistence acknowledgement.

MVC inline previews now queue up to 32 attempts per record with at most
two concurrent PIN reads, deduplicate pending work, release settled
slots, retry a failed publication lookup and cancel remaining work on
navigation. Verified preview results retain the revision-qualified
memory cache; durable PIN association storage and other formats are
still separate work. Preserve the verified annual-revision and native
decode checks.

56 related test files (395 tests) passed locally using the exact source
and required test fixtures from base 5b257a8 with the reviewed edits.
Full CI/Pages and live browser readback need verification after commit.
The existing 30-minute operational cycle tracks the remaining server
cache/capture, deployed version, cold/warm readback, and durable PIN
association work. No service restart or archive rewrite was performed.

## Automatic browse-to-cache interest (2.10.71)

Every rendered Portal page submits network-qualified public ledger identities through the existing `/v1/hydration-candidate` queue, with two background workers and a replaced waiting page on navigation. Opening/expanding a record submits a separate priority interest, even if the record is already loaded or its page hint was accepted. Drafts, client notes, credentials, arbitrary URLs and raw bytes are not included in interest requests. Existing automatic live UTXO caching and explicit MVC capture retain their prior writer boundaries. A record open also checks the exact configured FileProxy transaction lookup with the appropriate coin and EVM chain ID, independently of UI hydration. A returned identified transaction confirms availability on FileProxy; a queue acknowledgement or failed readback does not. Static/IPFS reading does not depend on either operation.

FileProxy 1.0.26 upgrades the existing hydration SQLite queue in place: explicit opens outrank page hints, identities remain deduplicated, and the trusted Chisel JS transform's bounded derived summary is retained independently of annual index publication. Old daemons accept the previous identity-only request as a compatibility fallback; open priority and derived SQLite cache require the new daemon and existing bounded hydration drain worker. Missing originals are not silently fetched with private provider quotas or claimed stored. The browser does not automatically publish transactions or run ledger writes.

Verification: 288 Portal/history/version/interaction tests passed; 6 FileProxy hydration and 11 compatibility server tests passed against the exact fetched source. Dot: on the next existing 30-minute operational cycle verify live FileProxy version, update/restart the existing canonical daemon only under the established operator/dispatcher maintenance procedure, check `python3 fp.py address-scan --hydration-status` and the existing bounded `debug/address-scan.sh --resume --push --hydration-drain --limit 40` worker. Confirm the actual PayLike record and an unseen visible-page identity enter the queue, validate an exact readback, and report pending/missing/processed separately. Do not launch a second scheduler, weaken archive writer safeguards or claim GitHub publication/deployed state from a queue receipt.


## Explicit FileProxy cache readback (2.10.84, 2026-12-20)

Both deliberate transaction JSON save controls now verify the exact path
returned by /save-tx through the existing /load API, compare the full
round-tripped transaction JSON and reported TXID (including the legacy
writer's top-level TXID insertion), and reject incomplete readbacks.
A matching /tx lookup may be served by an existing annual archive and is
labeled availability, not proof that the new cache copy was saved.
Readback failure or an endpoint switch does not repeat the write.
The result distinguishes an acknowledgement, an unconfirmed readback,
and a verified cache copy. Incomplete records retain the existing
inspection/repair flow. Background browsing does not add a readback for each
visible record; no new endpoint, provider request, annual archive write,
scheduler or ledger publication is introduced.

Local scoped regression: 100 unique passing tests covering synthetic cache
receipt/readback cases, FileProxy controls, hydration hints, cache, exact
lookup, selection, publication, release and the record view. Two record tests
could not run to completion because their existing fixtures were not present
in the selective checkout; repository CI must check the full suite.
Live daemon and actual browser readback after deployment remain to be verified.

## Bitcoin Send read failover (2026-12-21)

A mobile Debug JSON confirmed that a public address history request ran into
an origin-wide Mempool cooldown and Blockstream HTTP 429. Subsequent Send
attempts failed during UTXO retrieval, before signing or broadcast.
Release 2.11.4 adds a bounded, mainnet-only read fallback from Mempool to
Blockstream for Bitcoin UTXOs and previous transaction bytes; TXID, input
script, amount, fee and local review verification stay in place. An unreadable
response is not an empty UTXO list. Both providers respect shared GET backoff;
errors identify each provider and remaining cooldown in seconds. The
sanitized cooldown cause is recorded in the existing Debug event log so a
reload does not discard it. Broadcast remains one reviewed POST to Mempool;
no automatic retry or broadcast provider switching. Native OP_RETURN and
signing format unchanged. Mocked regressions and the release/cache checks
pass; live provider availability and browser deployment require readback.

## Live transaction confirmation monitoring (2026-12-21)

Release 2.11.5 separates broadcast acceptance, byte readback, mempool reports,
block inclusion and confirmation count. Portal reads public metadata only for
pending or shallow recent records, at most three per foreground poll, with
provider-aware bounded retries and a shared one-minute tip cache. It stops
automatic checks at the display-policy depth (6 UTXO confirmations or 64
Polygon confirmations); these are not finality guarantees. A missing or failed
provider result does not imply that a transaction was dropped or reverted.
An explicit live mempool report after inclusion removes the stale block link.
Saved or historical records retain their native custody and cached metadata;
a confirmation transition updates the recent display summary and sends a
fresh public-interest hydration hint for independently verified FileProxy
capture. No per-tip rewrite of immutable native transaction JSON or automatic
broadcast occurs. Bitcoin/Litecoin/Digibyte use Esplora-style status reads,
Polygon uses validated chain/receipt RPC, eCash uses the bundled Chronik
client, BSV uses WhatsOnChain and Ravencoin uses the configured read-only
transaction proxy. MVC and DOGE display available source metadata but need
dedicated live-status adapters. Tests mock all external reads; live provider
behavior, server capture and Pages deployment remain to be checked.
