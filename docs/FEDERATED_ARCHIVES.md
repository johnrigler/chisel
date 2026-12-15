# Federated annual archives and ledger recovery

Decision record: 2026-12-02. Archive and protocol direction agreed;
implementation status and experiments are distinguished below.

## Governing architecture

The ledger is the original source of transaction evidence. The annual
repository is a preserved collection of source records. The filesystem
keeps the data; SQLite organizes it and accelerates discovery. FileProxy
maintains and expands collections but is not the authority or a mandatory
first hop. Chisel is a browser-first federated explorer and publisher.

Sources are peers, not a fixed waterfall: public node/explorer APIs,
annual Git repositories and manifests, local or remote filesystem
mirrors, read-only SQLite snapshots, IPFS, and optional FileProxy
instances. Choose the cheapest appropriate source for each operation.
A known raw path can be fetched directly without SQLite or FileProxy.
A failed search is not proof of ledger absence. Keep source provenance,
network, transaction identity and verification status explicit.

Skulkers cast a wide net by scanning ledger blocks. Browser users
follow rabbit trails through transactions, addresses, inputs/outputs,
embedded references and applications. FileProxy may preserve discoveries
on rigler.org, classify their UTC year, and update derived indexes
through authorized writes. Public reads must not silently trigger
unbounded or unauthenticated server writes. A user reviews and manually
pushes annual repository changes to GitHub. Older years tend toward
relative stability, not an irrevocable seal.

Any participant may run FileProxy locally, maintain their own annual
repositories and SQLite catalogs, fork shared repositories and submit
pull requests, or publish independent collections. Chisel can register
alternative providers without a central account or central authority.
Review contributions for network, TXID, UTC year, path, payload
completeness and conflicting representations. Verify serialized bytes
against the TXID when possible; do not treat provider JSON as proof.

## Custody, curation and coverage

Keep discovery, custody and interpretation distinct. A small ordinary
transaction may be worth indexing even if it is not worth displaying
or preserving as a raw JSON file. Do not delete anything as part of the
next implementation. Future pruning must be explicit, preserve known
identities and provenance where feasible, and distinguish missing raw
data from unknown transactions. Do not confuse selected or preserved
counts with complete block enumeration.

A future block inventory can record network, height, optional block
hash, reported transaction count, observed count, preserved count,
coverage and the origin of those observations. Multiple block times
or missing heights in provider metadata must not be silently collapsed.
An ordinal selection requires actual consensus transaction ordering,
not the order of filenames, row IDs, or an explorer's search results.

## Shared transaction-first Skulker contract (2026-12-09)

All supported ledgers use the same selective archival lifecycle. A block
is a discovery window and a coordinate for retrieving transactions, not
a required stored object or an atomic archival unit. A block with only
coinbase or no selected transactions is a valid result. Blocks can be
examined in either direction, out of order, repeatedly, or in disjoint
ranges. Gaps in coverage are expected and never imply absence on-ledger.

Separate chain adapters (enumeration, native serialization, TXID and
inclusion verification, UTC block time) from shared selection, custody,
provenance, deduplication, budgets, retries and index generation. Keep
network identity explicit, including EVM chain ID. Start selection with
native transaction byte length, not provider JSON size; allow explicit
per-network thresholds and smaller data-bearing or protocol-bearing
exceptions. Unknown size or unavailable data is not a negative match.
Use size hints to avoid expensive raw retrieval where trustworthy,
but verify the actual bytes of retained transactions when possible.

Preserve independently useful selected transactions as soon as verified.
A block-level failure or expired budget must not discard unrelated
verified records. Keep separate observations for enumeration completeness,
selected identities, verified/custodied records, unavailable records,
and deferred work. Checkpoints are scheduling hints, not claims of
continuous coverage. Advance to other blocks when a block is deferred;
keep retry coordinates and reasons. Never relabel a partial block scan
as complete. Preserve consensus ordinals when known; never synthesize
them from archive ordering. Selection policy changes are additive and
do not delete prior selections.

Use the existing annual network/block/TXID-prefix layout, with
chain-specific paths where already defined. Introduce native binary
transaction files alongside legacy JSON, retaining provenance and
explicit verification status. Binary readers and writers must agree
on chain-specific serialization and identity; do not assume an EVM
provider JSON object or an MVC transaction has Bitcoin's TXID algorithm.
Do not remove existing JSON during the compatibility phase. Large
individual transactions may need independently verifiable segments;
a block-wide byte cap is a scheduling limit, not a storage format.

Directory trees, per-block pages, portal catalogs and SQLite are
derived access paths, not prerequisites for accessing preserved bytes.
Missing or malformed records and stale indexes should be reported and
isolated; healthy records and physical directory browsing must remain
available. Strict integrity checks still apply to claims of verification
and new writes. The shared archive audit is diagnostic rather than
a condition for accessing unrelated transactions. Rebuildable working
SQLite databases remain outside Git under the existing policy.

Implementation sequence: extract a small shared worker from the existing
Skulker code; validate with both MVC and a sparse Bitcoin-family adapter
(e.g. DigiByte), including no-selection blocks, gaps, large transactions,
interrupted scans, duplicate discovery and missing indexes. Then add
backward-compatible binary custody and retrieval. Do not implement or
publish the deferred on-chain BSI format as part of this change.

## Measured SQLite baseline

FileProxy's annual transaction database is external to Git:

    chisel_2022/
    chisel_2022_transactions.sqlite3

An optional in-checkout compatibility symlink is local-only. Never
commit annual transaction databases or their symlinks to GitHub.
This does not prohibit intentional publication of a reviewed immutable
snapshot through HTTPS, IPFS or a ledger. Other generic FileProxy
catalogs have their own publication rules.

The user measured the 2022 BSV catalog on 2026-12-02:

- 243,775 transactions and exactly 243,775 logical copies in v1.
- v1: 147,267,584 bytes; v2: 39,817,216 bytes.
- Saved 107,450,368 bytes (72.96%).
- v2 uses 32-byte BLOB TXIDs, integer network/directory references,
  reconstructed standard filenames, actual alternate copies only,
  rowid-based indexes, and compatible transactions/copies SQL views.
- Ten distinct non-NULL block heights; unknown-height count and
  per-height timestamp distribution not yet measured. This concentrated
  scan is not representative coverage of 2022.

Commands: fp archive-stats, fp archive-compact, fp archive-build.
Keep v2 usable. Do not block browser work on a v3 block schema.
Before further normalization measure timestamp consistency, query
plans, page reads and representative multi-network years. Preserve
exact logical rows and unknown values in any migration.

## Next tangible experiment: independent browser read

1. Expose one reviewed, immutable v2 snapshot outside the Git checkout
   under a narrowly scoped read-only Apache HTTPS path. Use a versioned
   or content-addressed URL, not the mutable working database. Publish
   a digest, byte length, schema and corresponding archive reference.
2. Verify HTTP Range returns 206 and correct Content-Range, CORS permits
   the Chisel origin and headers, response bytes are not transparently
   compressed, and no write methods or private files are exposed.
   Do not enable generic WebDAV or broad directory exposure.
3. Try a pinned browser SQLite/WASM HTTP-range reader (candidate:
   sql.js-httpvfs). Keep the application vanilla JS, no mandatory build,
   no Node runtime, no application ES-module imports. A vendored worker
   and WASM dependency may be justified by this exact capability.
   Check worker, CSP, CORS and IPFS hosting compatibility; measure
   actual bytes transferred and latency. Fall back to a full immutable
   snapshot download only when reasonable and explicit.
4. Start with a small read-only standalone experiment against 2022:
   exact TXID lookup, latest rows, largest records, a block-height
   filter, and resolution of raw_path against the matching archive.
   Preserve network distinction (Polygon is chain 137, displayed POL).
5. Verify reads with FileProxy stopped. GitHub-only browsing and direct
   ledger lookup must remain usable even if Apache is also unavailable.
   Integrate the proven adapter into the portal afterwards.

No SQLite HTTP reader or Apache publication is claimed implemented.
A remote reader may modify its own copy but cannot modify a properly
configured static server by issuing local SQL. All snapshot contents
become public if the URL is public. Keep credentials, private paths,
personal records, and operational metadata out of published snapshots.

## Later: ledger-native publication and archive rehydration

Chisel can publish signed announcements, archive references, curated
collections, database snapshots and compact block selection records.
A SQLite file or logical SQL export can itself be an immutable artifact
on IPFS or BSV, subject to size, fees, available retrieval and review.
The binary [block selection draft](BLOCK_SELECTION.md) is a much smaller
way to publish the selection of transactions, without copying TXIDs.

This is analogous to M64 recovery: use a durable external dictionary.
Here the original ordered ledger block is the dictionary. Rehydrate
selected raw records from a block, place them in a fresh annual tree,
and regenerate manifests and local SQLite. Publish explicit locators
and hashes for off-chain metadata or exact source bytes when needed.
A selection alone cannot recover arbitrary Git history, source code,
unpublished notes, or byte-identical provider JSON. A deterministic
export recipe plus a recorded tree digest is needed for exact rebuilds.

Later acceptance test: from a clean checkout with no rigler.org or
FileProxy access, retrieve a known selection publication, decode it,
resolve its original block, verify selected TXIDs, reconstruct the
annual archive subset, rebuild SQLite, and compare expected logical
records. Prove one small block first, then expand. No protocol
publication, database migration, or new background scanner is requested
by this decision record.

## Autonomous archive software releases (2026-12-04)

A pinned upstream Git commit is reproducible only while someone still
hosts that commit. Each annual archive should preserve its own browser
reader source and release manifest, alongside its own catalog and raw
records. See [archive release distribution](ARCHIVE_RELEASES.md).
The common core remains the normal source of improvements, not a
runtime or rebuild dependency. Updating software must not rewrite
historical transactions or regenerate unrelated archive data.

## Portable archive record references (2026-12-14)

The full link carries chain, hex TXID, block, archive year and the known public JSON URL. The compact qualified link carries chain, Base58 TXID and Base58 block/year, plus an optional repository-relative directory (the filename is reconstructed). Old bare Base58 links remain valid. Both feed the same record reader. Archive actions open the annual archive reader or exact physical directory in a new tab. The initial `archiveBlockRanges` registry is observed public-catalog coverage, not verified January boundary heights; overlaps are inclusive, and misses are not proof of absence. Do not use fabricated calendar boundaries. Extend the registry from independently verified boundary blocks or published catalogs, and preserve older path layouts. FileProxy is not needed for a known static path.

The annual record action uses the archive generator's `json.html?path=data/transactions/...` exact-file viewer rather than the annual root redirect to the main application. The directory action opens the exact physical directory. Refresh observed ranges across local annual catalogs with `python3 tools/archive_block_ranges.py --root .. --apply`; the default is a read-only preview. This does not invent missing calendar boundary heights or claim complete coverage. The interaction-v1 signed identity remains unchanged.

## Shared archive reader build principle

The annual archive is its own application, not a copied Chisel portal. Its
standalone directory generator, archive CSS, directory browser and record
viewer own the archive presentation. Native transaction decoding, payload
parsing and protocol/media classification reuse Chisel's canonical vanilla
JavaScript unchanged. The archive build vendors these scripts from the same
core revision; it does not maintain separate implementations or load mutable
remote JavaScript at runtime. The native viewer links back to the exact
transaction in main Chisel. Annual custody pushes trigger publication, and
scheduled archive builds refresh the shared reader from a successfully tested
core revision. A record link is only exposed after the deployed archive
viewer and its pinned custody files are reachable. Git push is not deployment.

## Canonical 2026 physical paths (2026-12-15)

The [2026 archive path contract](https://github.com/johnrigler/chisel_2026/blob/main/AGENTS.md)
supersedes the earlier chain-specific new-write path convention. Use
`data/transactions/<coin>/<floor(height/1000)>/<height>/<txid>.<format>`
for new custody. EVM includes chain ID after evm. ISO weeks may still
index catalogs but are not new transaction custody directories. Readers
prefer canonical candidates and honor exact historical catalog paths.
The browser uses `archiveCandidates` in `js/chisel.portal.record.js`;
the annual Python resolver is `archive_layout.py`; standalone Chisel
scanners use `tools/archive_paths.py`. The operator now explicitly wants
the 2026 physical tree normalized, not legacy-path preservation. Old
public links may break. Do not treat backup copies or historical Git
trees as active custody. Preserve conflicting source bytes in history
or an explicitly isolated review area outside normal discovery. The
annual AGENTS.md is the authority, not this dated summary.
