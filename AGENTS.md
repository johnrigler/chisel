# Chisel engineering instructions for contributors and AI maintainers

## Dispatch ownership boundary (2026-12-15)

Chisel is the first solution profile for [Mogwai Dispatch](https://github.com/johnrigler/mogwai/blob/main/docs/DISPATCH.md). Mogwai owns the future reusable engine, job protocol, scheduling, synchronization, locks, configuration schema and result transport. Chisel owns ledger/archive-specific handlers and its multi-repository solution profile. Keep the existing working Chisel cron and dispatcher until a tested, explicitly approved cutover; do not migrate runtime or introduce competing schedulers now. Generalized design belongs in Mogwai. Existing c.dispatch.* entry points can remain as compatibility wrappers.

## Operator shell convention

Expose recurring Chisel operator commands as dotted Bash functions in `shell/c.sh` (the Chisel function library sourced by the operator's `.bashrc`). Prefer `c.dispatch.status`, `c.pull`, etc. over long script paths or space-separated commands in operator instructions. Typing the short prefix, dot and Tab is an accessibility/workflow preference; preserve existing names and avoid redundant aliases. Update this library whenever adding a recurring debug command. After a fast-forward pull, a new Bash login sources the updated library; source `~/mnt/chisel/shell/c.sh` to refresh an existing shell. The heartbeat defaults to read-only; c.dispatch.sync.on explicitly opts into idle-only fast-forward main updates, and c.dispatch.sync.off disables them.


## Operational continuity: read first

Before investigating server processes, archive scanners, FileProxy,
cron, deployment or diagnostics, read [docs/OPERATIONS.md](docs/OPERATIONS.md).
It records the established deployment topology, operator commands, known
regressions, monitoring responsibilities and unresolved checks. Do not
ask the operator to reconstruct prior decisions or reimplement existing
infrastructure. Verify current state and update that handoff when facts
change. A dated observation is not proof of current health.

## Main-only development

- Use `main` as the single ongoing development and integration branch.
  Apply requested fixes and features directly to current `main` in
  small, reviewable commits. Do not create alternate feature, fix,
  experimental, release, or assistant work branches unless the user
  explicitly requests one.
- Before editing locally, check the branch and working tree and update
  from `origin/main` with a fast-forward-only pull. Never silently
  switch a dirty checkout, discard local work, or force-push.
- Run the relevant tests, report failures, and use reviewed commit
  hashes for releases and archive distribution. Use ordinary Git
  history and revert commits for recovery rather than parallel
  development branches.
- Preserve old branches with unique commits until their contents have
  been reviewed. Do not automatically merge or delete historical
  branches. Apply this same policy to related repositories, including
  the annual Chisel archives.

Current archive work: read `docs/FEDERATED_ARCHIVES.md` and the canonical [2026 archive path contract](https://github.com/johnrigler/chisel_2026/blob/main/AGENTS.md). All new 2026 UTXO custody and browser path recovery use the thousand-block partition; do not invent competing path layouts. Read the annual AGENTS.md before inferring a path from a file listing. Old files, backups, and prior commits are not a layout specification. Reuse `archiveCandidates` in `js/chisel.portal.record.js` for browser recovery and `tools/archive_paths.py` in standalone Python scanners. Do not keep legacy-path backup copies in the active transaction tree. Rebuild derived catalogs after physical relocation. The binary
`docs/BLOCK_SELECTION.md` is a design draft, not an instruction to
implement or publish it. The explicit TODO in `docs/NEXT_DEVELOPMENT.md`
is titled "Binary block selection index (BSI / hex block record)".
Keep annual transaction SQLite databases and
symlinks out of Git. Support direct public reads without FileProxy.


Read `ARCHITECTURE.md`, `docs/NEXT_DEVELOPMENT.md`, and the relevant wire-format specification before altering a carrier, wallet path, or codec. These are project-specific constraints, **not conventional application defaults**.

## 2.10 stabilization policy

- Prefer reproducible bug fixes, regression tests, simplification, network efficiency and compatibility over expanding feature scope.
- Treat optional provider/media failures and expected misses separately from core failures. Preserve real signing/broadcast errors.
- Keep diagnostic URLs sanitized; never export query values, credentials, private data or response bodies.
- Measure cold and warm Portal behavior against the 2.9.118 baseline. Preserve static/IPFS operation and existing native ledger formats.

## Ledger-native first: no automatic JSON wrapping

- A Chisel record is fundamentally a **ledger transaction and its native fields**. Treat transaction inputs, UTXO outputs, address encoding, OP_RETURN, EVM calldata, contract events, and transaction histories as potential carriers. The destination need not store contract state for transaction data to be durable.
- **Never silently wrap ledger-bound data in JSON. Do not serialize an object to JSON, convert that JSON to UTF-8/binary, then publish it unless the user explicitly asks for this representation.** This is a policy decision, not a harmless implementation detail.
- Preserve the smallest *specified* byte encoding appropriate to each field: 20-byte EVM addresses as 20 bytes, 32-byte digests/hashes as 32 bytes, numeric values as compact integers, dictionary references as compact indexes, and program streams as binary bytes. Avoid spelling these out as JSON keys, hex text, or Base64 text in a binary-capable carrier.
- Text, ASCII, Base64url, and JSON may be useful **intentional** representations for human-readable messages, portable interchange, export/import, debugging, or legacy decoding. They are not implicit ledger storage formats. The choice and its byte cost must be visible. Ask before introducing a new on-chain JSON envelope.
- The M64 transport alphabet has 64 characters; its existing abstract program stream is **binary already**. Base64url is a text transport over that stream, not the compression itself. On EVM, consider storing the decoded binary stream directly. Do not confuse hex RPC display with stored hexadecimal ASCII.
- Format revisions require a version marker and independent reader compatibility. Never reinterpret earlier published records under new rules. Recoverability and deterministic verification matter more than using a familiar serializer.

## Measure actual costs before making a new write

- Report original source bytes, canonical source bytes, abstract M64 binary bytes, Base64url bytes if shown, complete record bytes including every header, final EVM calldata bytes, ABI overhead, and transaction gas.
- Account for data duplicated between calldata and events. An EVM `logRecord` event is not a second transaction, but may carry another charged copy of the same data. Compare direct calldata-only, log/event, and delegated paths, using real receipts when available.
- Account for *amortized* shared dictionary and renderer setup separately from each marginal program record. Show negative compression if full-record bytes exceed the original. Do not optimize a character count while increasing total paid bytes.
- Treat chain-specific alternatives (UTXO address-based encoding, OP_RETURN, EVM transaction data, contract logs, etc.) as first-class options, not deviations to normalize away.

## Wallets, signing, trust, and publication

- Chisel builds transactions; wallets, when used, are replaceable signing and transport adapters. Bitcoin/Litecoin local signing is the reference architecture.
- A wallet's smart-account, EIP-7702, or delegation route is **not** an implicit Chisel requirement. Make the requested destination, actual top-level destination, receipt logs, and any intermediary transparent. Preflight checks alone cannot guarantee the routing outcome.
- Do not broadcast, deploy, append dictionary entries, grant delegations, or spend gas without a specific user-initiated approval in the actual wallet/action flow. Never mistake unsigned calldata for a mined transaction.
- Protocol readers should reconstruct ledger artifacts from ordinary public node/RPC data, independent of a particular wallet, browser extension, or proprietary index.

## Discoverability of user-facing tools

- Every new standalone reader, utility, one-off feature that becomes reusable, or currency portal must be reachable from the main Tools menu. Add a clear card for a standalone tool or use the shared ecosystem currency dropdown; do not require a remembered deep link. A linked landing page must work without prefilled query parameters and should accept the relevant identifier or input itself. Verify navigation from the live Tools page after deployment.

## Release version and static-cache policy

- The **only canonical application release number** is `js/chisel.version.js`. For every completed logical update published to `main`, increment its patch number before declaring the change done. Do not keep separate numeric application versions in `js/app.js`, page titles, or tool pages. This is an application release marker, not a ledger protocol/version marker.
- `index.html` loads the release file before `js/app.js`, which reads `window.CHISEL_RELEASE.version`. Standalone HTML tools with a displayed release must load the same file and opt in via `data-chisel-release-title`.
- When editing any browser runtime JS/CSS, update that file's `?rev=` cache key in its HTML entry point. When bumping the release, also update `js/chisel.version.js`'s own `?rev=` reference in every entry point, so refresh does not silently reuse an old cached copy. Cache-key strings are deployment identifiers, **not independent version numbers**.
- The user validates each change by refreshing **GitHub Pages from `main`** and looking at the displayed release. Verify that `main` contains the changed files and updated release; never equate a GitHub commit alone with confirmed CDN/browser deployment. Run `node --test tests/version-release.test.mjs` with the usual regression suite before merging/publishing.

## Review checklist

Before committing a codec, publishing path, or UI change, answer:

1. Which **exact native ledger bytes** are being published, and in which transaction field(s)?
2. Is any JSON, Base64, hex-as-ASCII, ABI, or copied event payload introduced? Why and at what byte/gas cost?
3. Can an independent decoder recover the original canonical source and verify hashes without the publisher or wallet?
4. Are all earlier transaction versions still readable?
5. Does the implementation preserve direct signing/broadcast options and make routing visible?

The central failure to avoid: **reverting to standard JSON/application abstractions that erase the intended ledger-level compression or self-sovereignty.**

## Record presentation and publication invariants

- Every literal CR or LF in ledger text requires the shared preformatted
  renderer, not only YAML. Preserve indentation, blank lines and trailing
  whitespace. Do not classify Bash or other code as YAML just to display it.
  Keep the same payload on collapsed, expanded and standalone record views.
- No automatic repeat of identical EVM publication intent. Compare chain,
  sender, destination, native calldata and value, ignoring nonce and fees.
  Consume review once and persist the intent before calling the wallet.
  A lost response is not permission to send again. Never store private keys.
- Annual Pages builds must use the approved current core release and retain
  annual data isolation. Do not introduce independent presentation forks.

## Separate preservation from recognition

- Skulkers are discovery and preservation tools, not editorial authors. Across all ledgers, independently preserve readable native transaction text (including unrecognized protocols) and raw bytes, with explicit coverage and deterministic protocol/format detection. Never invent message headlines, speaker identities, project names, or intent; display the original decoded body and keep human interpretation, translations, link-resolution observations and identity claims in separately attributed transaction notes. A known protocol marker is an efficient discovery accelerator, not a prerequisite for preserving readable text. Distinguish readable candidates from verified messages and ordinary binary token protocol fields. Do not select routine value-only payments merely to fill the common feed.

- A literal LF (0x0A) or CR (0x0D) in readable ledger text is sufficient
  to require preformatted display. This is not a YAML-specific rule.
  Preserve the decoded text, indentation, blank lines and trailing
  whitespace. Do not interpret the two literal characters backslash-n
  as a line break unless the source protocol actually decodes them.
- Format recognition is optional and independent: a leading `--- `
  identifies the Chisel/YAML form, while `fiona () {` is a possible shell
  function signature. A recognized language may supply a search facet
  or syntax highlighting; unknown multiline text must still render
  correctly. Never execute recognized source code merely to display it.
- Use the same payload renderer for the live stream, expanded record,
  standalone record and static archive. Preserve raw bytes separately;
  classification is derived metadata, not a ledger rewrite.
- Annual archives must eventually carry a committed, verified local
  copy of their approved Chisel reader release. The central repository
  is an optional update source, never a required build or read service.
  See docs/ARCHIVE_RELEASES.md for distribution and recovery.

## Shared GitHub Actions maintenance

- Resolve a repeated runner or action deprecation across the entire
  affected repository family, including the annual archive template,
  not only the workflow that reported it.
- Prefer verified immutable action commit pins with release comments.
  Inspect action.yml at the selected revision, including composite
  actions' transitive steps. Use node24-compatible JavaScript actions.
- Action runtime and setup-node's selected application test runtime
  are separate. Use supported Node LTS versions; retain an explicit
  project-required test version where necessary. Do not conceal
  deprecations with runner override environment variables.
- Preserve permissions, secret boundaries, test gates, and deployment
  behavior. Do not rewrite transaction data for CI maintenance.
- Use tools/workflow_actions.py to audit or update local related
  checkouts. Review differences before committing. No live upstream
  dependency is required to run a previously distributed policy.

## Local-first testing and builds

- Keep required tests and contract builds runnable through root-level
  `test.sh` and `build.sh`. GitHub Actions invokes those scripts, rather
  than defining an independent required build process.
- Standalone Solidity compilation is the required path. Do not make Hardhat
  a required runtime, development, or release dependency. The old M64
  Hardhat workspace is dormant; do not run it in automated workflows.
- Do not weaken or skip existing security and regression gates to obtain a
  green check. Distinguish test infrastructure failures from product bugs.

## Dormant M64 compression research

- Freeze general-purpose M64 compression experiments. Preserve the source,
  historical artifacts and test files, but do not spend routine development
  effort on testing, refactoring, dependency upgrades, or CI for them unless
  the user explicitly resumes the research.
- Preserve the already deployed SVG icon dictionary and static image/artifact
  recovery, even where implemented inside tools/m64Artifact. Keep tests for
  active shared EVM, ABI, signing, transaction safety, and artifact integrity.
- Use the explicit dormant test exclusions in test.sh; do not broadly exclude
  all EVM or image tests merely because they reference M64 fixtures.


## Explorer API credentials (Blockchair and Etherscan)

The operator's machine-local credential file is
`~/.config/fileproxy/provider-keys.env` (mode 600, private directory).
Use the existing configuration automatically whenever a trusted local or
server-side program queries Blockchair or Etherscan. Environment variables
`BLOCKCHAIR_API_KEY` and `ETHERSCAN_API_KEY` override the file. Never make
an anonymous provider request just because a key was not exported; fail
closed and report configuration status, not credential values. Do not ask
the operator to paste keys into a chat, repository, browser, archive, IPFS,
or debug record. Never put keys in diagnostics or provider error messages.

On rigler.org, from the FileProxy checkout, use:
```bash
python3 fp.py provider-status
python3 fp.py provider-test btc TXID
python3 fp.py provider-test polygon TXID
python3 fp.py provider-query doge TXID
python3 fp.py provider-history 0xADDRESS --limit 100
```
The status command costs no quota. The other commands use configured
credentials and a persistent request budget. Check the local archives first.
These are local operator commands; a public /tx miss must never consume
private provider quota. Public Chisel readers continue to use static archives
and independent public providers. Direct browser Blockchair/Etherscan use,
if needed, requires the visitor's explicitly supplied personal key, not the
server key. Do not enable the optional dedicated provider HTTP token unless
remote operator access is actually needed. No general upstream proxy.

When changing query or scanner code, audit direct calls with
`git grep -n -i -E 'api[.]blockchair[.]com|api[.]etherscan[.]io|BLOCKCHAIR_API_KEY|ETHERSCAN_API_KEY'`.
Distinguish explorer hyperlinks from API requests. Keep mocked tests for
credential loading, missing-key rejection, redaction and the quota boundary.

For ongoing contract and Thunderword discovery, prefer the local keyed address
scanner over isolated TXID tests: `bash debug/address-scan.sh` previews all
configured addresses; `bash debug/address-scan.sh --push` captures confirmed
records and publishes to their UTC annual archive. FileProxy owns provider
credentials, immutable capture, SQLite and scoped Git publication. No remote
token or public paid route is necessary. See FileProxy's README for pagination
and publication recovery. Keep the address registry aligned with Chisel.


## rigler.org operator jobs: detached by default

The operator's SSH sessions routinely disconnect. Never require the operator
to babysit a long-running command or sit at a prompt. All scans, catalog
rebuilds, archive publication, diagnostics, and other lengthy noninteractive
jobs launched through Chisel's debug directory must reuse
`debug/job-common.sh` (the existing nohup + setsid + flock + script pattern).
A launcher returns immediately; `status`, `tail`, and `log` work after
reconnecting. Preserve the exit result and a transcript in debug/ and do not
record credentials. A continuous worker may additionally support a graceful
`stop` flag. Prevent duplicate runs and retain existing publication safeguards.
Do not introduce one-off backgrounding systems or require manual nohup for
each task. Use noninteractive Git and explicit arguments for authorized
changes, not prompts inside detached jobs. Commands that genuinely require
interaction (e.g. editing credentials) remain interactive. Do not start
unrequested persistent workers or automatically publish secret-bearing logs.

## Approved archive layout v2 (cutover pending)

Read the [root-custody and positional-route migration contract](https://github.com/johnrigler/chisel/blob/main/docs/ARCHIVE_LAYOUT_V2.md) before changing archive paths. The approved next layout removes `data/transactions/` from physical custody and exposes `chisel_YYYY/#coin/height/txid` through the root index. This is not yet the deployed layout. Do not switch individual writers or readers independently, infer the new layout from duplicate root files, or claim migration is complete until the shared renderer, all callers, Actions, local indexes and deployments are verified. Existing external record links may break at cutover; no legacy active copies or redirects are required.
