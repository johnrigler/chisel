# Archive layout v2: root custody and positional navigation

Status: approved design, **migration pending**. Do not treat this file as evidence that a repository or Pages deployment has already migrated. Until a coordinated cutover, the existing annual AGENTS.md physical layout remains active. This document supersedes that layout at cutover, not before.

## Canonical coordinates

- UTC calendar year of confirmed block timestamp selects chisel_YYYY (2019–2027); maintain observed per-ledger block ranges to locate the year. A shared boundary may yield more than one candidate year.
- UTXO: `<coin>/<floor(height/1000)>/<height>/<txid>.<format>` from annual repository root.
- EVM: `evm/<chainId>/<floor(height/1000)>/<height>/<txid>.<format>`. Explicit chain ID is required; preserve existing canonical coin names and transaction formats.
- Preserve .tx native bytes, .meta.json sidecars, .json captures, block.json consensus inventories and archive.json partial inventories. No weekly or first-byte directories, no extra data/transactions prefix.
- Public entry point: `https://johnrigler.github.io/chisel_YYYY/#<coin>/<height>/<txid>`; EVM adds chain ID after evm. Root, coin and block fragments are valid navigation states. No wire.html, json.html, named query keys, partition or extension in logical routes. Use decimal heights and full lowercase hexadecimal transaction IDs. Browser navigation is static/IPFS-compatible; use relative asset URLs. Do not rely on FileProxy for public record reads.
- Physical path references (including rawPath, archivePath and catalog rows) become repository-root-relative, not data-relative. Derived indexes can remain under data/index and coverage under data/coverage until a separately coordinated metadata migration; do not confuse those with transaction custody. No duplicate live trees, redirects or legacy fallback searches following cutover.

## Required coordinated changes

1. Audit all annual repos, including existing root coin folders, before moving anything. Identify collisions, unknown paths, dangling references and generated HTML separately. Stop on differing native bytes; preserve divergent JSON outside active custody, with explicit operator review. Never overwrite unknown root data. Preserve native bytes and compare counts and SHA-256; commit moves with normal Git history, no force push.
2. Chisel: tools/archive_paths.py, all skulkers and archive tools (archive_browse, archive_core, archive_weekly, publish_archive, archive reconciliation and tests), js/chisel.portal.record.js, store and all rawPath/staticRawUrl consumers, Pages verification and link copy. Remove legacy-path candidates after migration. Root archive index.html handles logical route, resolves partition and native-vs-JSON using catalog; shared native renderer must remain available. Use compact directory catalogs rather than individual HTML pages. Update cache keys and release when runtime changes.
3. FileProxy: fileproxy/archive_paths.py, callers that currently pass data roots, writer/lookup/catalog/SQLite/HTTP paths, EVM and UTXO scans, compatibility service, publication and scripts. Preserve non-Chisel data layout; rebuild SQLite after physical move. On rigler.org fast-forward clean checkouts, stop archive writers during cutover, rebuild indexes, restart service if loaded code requires it, test actual service and resume writers. Never discard unpublished data.
4. Annual Actions: normalize_archive_paths.py, archive_layout.py, refresh_archive_indexes.py, native_custody.py, ingestion/scanner scripts and tests, pages.yml path triggers and generator revision, archive-indexes.yml staging and pinned catalog tool, local prebuilt publishing workflow. Coordinate workflow concurrency and disable old writers during cutover. Use main and no duplicate backup trees.
5. Update AGENTS.md and relevant architecture/operations notes across Chisel, FileProxy, Mogwai (if callers exist) and all annual repos. Do not claim completion until exact raw paths, root/block/tx fragment views, Pages and FileProxy are verified against the new tree. Verify both cold public reads and local ingestion across boundaries 999/1000, year boundaries and EVM chain IDs. Old public URLs need not survive.

Example: MVC block 202179, tx 23496b224e32f9200ad00bdf94c9b0dae7a405d767d1a94f90ab7d4cf8e529b8. Root path mvc/202/202179/<txid>.tx; public route chisel_2026/#mvc/202179/<txid>. No archive move is complete merely because GitHub accepted a commit.

## Staged renderer and activation contract

An annual revision activates the root renderer only with a regular
`archive-layout.json` containing exactly
`{"schema":"chisel-archive-layout-v2","pathBase":"root"}`. No marker means
the existing v1 renderer. The v2 renderer rejects legacy custody entries and
an `ecash/` root. XEC custody and positional routes use `xec`, while Chisel's
internal decoder name remains `ecash`. Do not create both trees.

The v2 candidate Pages builder renders one positional viewer and generates
block catalogs under `data/index/archive-v2/`. It reads native or JSON data
from the exact input Git revision, or committed local bytes in portable
mode. This is not by itself proof of any annual workflow or FileProxy
cutover. Before activation, pin the tested generator revision from each
annual Pages workflow, regenerate all dependent catalogs, verify that the
renderer can open real records offline and on Pages, and confirm all active
writers use the same layout.
