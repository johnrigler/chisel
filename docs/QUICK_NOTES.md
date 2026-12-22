# Quick notes / weekly Bitcoin inscription (R1)

## Current capture and ownership

The two one-tap record controls are:

- **?** (code `1`): interested, not yet understood.
- **!** (code `2`): interested, understood.

A tap appends an interaction, including when passive interaction tracking is
disabled. If Chisel has a loaded signing identity it signs the existing
`chisel-comment-v1` envelope. Otherwise the event is anonymous. The two
controls show the latest loaded note per verified identity (or anonymous tab)
and its acknowledged/pending status; older pages remain available. Tapping the
already-selected mark is a no-op; changing marks appends a new event.

The existing FileProxy `POST /interactions` accepts this compatible subtype:
`payload.kind = "comment"`, `payload.action = "quick-note-v1"`,
`payload.comment = "1" | "2"`. The subject contains the stable currency,
transaction ID, and, for EVM, chain/source. No transaction prose, media URL or
private note is copied. The signed journal envelope is JSON for FileProxy
transport and audit; the semantic annotation is one symbol. No FileProxy
restart/schema migration is required for this capture path. The existing
outbox queues an event on the browser if FileProxy is unreachable; a receipt
with a persisted sequence is required before claiming FileProxy saved it.

The configured FileProxy journal is shared, not private, and signed notes are
attributable to the public Chisel identity immediately. Bitcoin publication
later makes the batch public and permanent independently of FileProxy. Do not
put private observations into a quick note.

## Weekly work for Dot / operator

Use GET /interactions?kind=comment&limit=100 and paginate with before=SEQ.
Select the quick-note action and reactions belonging to the intended verified
signing identity. Verify each signature with the existing Chisel verifier,
not the presence of an author field. An anonymous or unsynced reaction does
not enter the identity's weekly record. For a weekly review use explicit UTC
start (inclusive) and end (exclusive), e.g. the prior Monday through the
following Monday. Within that interval, the latest acknowledged mark on
each ledger transaction wins, including duplicate EVM source views.

For every subject, resolve its actual confirmed ledger block and zero-based
transaction position from the full native block transaction inventory;
verify its TXID at that position and record the block hash. An archive
selection index or output index is not a transaction position. Don't infer a
position from the order of files on GitHub. Require chain-appropriate
confirmation depth and recheck before a Bitcoin write. Keep the full hashes,
event IDs and source proof in a review manifest, outside the compact
inscription. A reorganization can invalidate a height/position reference;
the reviewed manifest preserves the intended TXID. Defer an incomplete
batch rather than encode a guessed position or silently leave notes out.

The client-side `CHISEL_QUICK_NOTES.prepare(entries, {identity, from, to,
resolve})` helper does identity/proof/acknowledgment checks, deduplicates by
ledger transaction, resolves and packs a candidate. Its caller must supply a
trusted chain-native resolver returning {verified:true,txid,blockHash,block,
position} only after actual inventory and finality checks. The result includes
located, unresolved and invalid notes. Bytes remain null if the batch is
incomplete. The helper does not fetch or publish automatically. The review
must cover the whole selected interval, not just cached history. Existing
`EXPORT LOADED HISTORY` is useful for local inspection but is not a complete
weekly crawl.

Proposed next operator step: implement the FileProxy per-chain positional
resolver and weekly draft/report, then integrate the review with the Bitcoin
send form. Confirm the recipient/return output, available UTXO and actual
transaction fees and publication policy in the normal send flow. Neither Dot
nor a page refresh automatically spends funds; require explicit signing and
broadcast approval. Do not reserve UTXOs or mark reactions published before
the Bitcoin transaction is actually confirmed. The batch resolver, recurring
job and Bitcoin send integration are not implemented by this initial release.

## Versioned native R1 format

This is a small standalone McDougall-language format, not an alteration of
historical M64 program streams or unspendable addresses. Example:
`R1xMVCw3154Ev25v1y1v2` = MVC block 202062, positions 37 and 38, with
question and exclamation marks respectively.

- R1x: format/version marker
- w: currency colon; v: coordinate period; y: subsequent transaction separator
- x: subsequent block separator; /: subsequent currency separator
- c: zero; 1-9 and A-F: other hexadecimal digits
- z: final padding to a multiple of four symbols (0-3 symbols)
- standard six-bit alphabet: ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/
- code 1 or 2: reaction dictionary (more codes require a compatible extension)

Each currency begins with an absolute block height and position. Subsequent
blocks use a positive height delta and a new absolute position; subsequent
positions within the same block use positive position deltas. Entries are
sorted by currency tag, block, then transaction position and do not duplicate
positions. For EVM, the tag includes the hex-encoded numeric chain ID.
The packet's owning identity is derived from the eventual Bitcoin publication
and its provenance; no repeated author addresses, dates or TXIDs are stored in
the compact body. A review manifest records the week and full provenance
outside the OP_RETURN.

`CHISEL_QUICK_NOTES.pack(items)` maps these symbols to six-bit values
and returns actual Uint8Array bytes, not UTF-8 text of a Base64 string.
`unpack(bytes)` reverses this and validates canonical structure.
For the example above: 21 source symbols, padded to 24 symbols, gives 18
native bytes including all marker, separators, and padding. The full Bitcoin
transaction and OP_RETURN script overhead are additional; no transaction has
been prepared or broadcast by this release. The standard Base64 alphabet
here deliberately preserves slash; it is not the Base64url transport used by
some existing M64 artifact formats.
