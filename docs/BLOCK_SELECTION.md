# BSI: binary block selection index (design draft)

2026-12-02. BSI is a provisional name, not an assigned wire namespace.
This document captures the idea; do not implement or broadcast it yet.
M64 remains deferred. This is not an M64 extension.

## Purpose

Publish a compact selection of transaction positions within a specified
ledger block. The original ledger stores the transaction identities and
ordering, so we need not publish a copy of each 32-byte TXID. This is a
reconstruction recipe for a curated collection, not a proof that the
selected transactions are interesting or a complete scan of the block.

## Native binary, not a text container

Every field is binary. Hex is a diagnostic display of those bytes, not
ASCII-hex on the ledger. Do not wrap in YAML, JSON, Base64, M64, or SQL.
A database can consume or generate BSI records but is not the format.
Use a native byte carrier such as BSV OP_RETURN or suitable EVM calldata
on an approved network. Carrier network and target network may differ.
Any publication requires separate explicit authorization.

Provisional header for a small first experiment:

| Offset | Bytes | Meaning |
| --- | --- | --- |
| 0 | 1 | Record type / namespace identifier (unassigned) |
| 1 | 1 | Format version (provisional 1) |
| 2 | 1 | Target ledger/network code (unassigned) |
| 3 | 4 | Target block height, unsigned big-endian |
| 7 | 4 | Starting transaction ordinal, unsigned big-endian |
| 11 | remaining | One-byte skip instructions |

The header is fixed at 11 bytes in this candidate, each instruction is
one byte, and the enclosing record determines overall length. For a
stream carrying multiple records, explicit framing or a fixed segment
length is necessary; do not concatenate ambiguous records. A final
protocol needs a collision-safe namespace and stable chain/network
mapping, including distinct EVM chain IDs where supported. No numeric
code assignments have been approved.

Height is the normal compact lookup key for deeply confirmed historical
blocks. A block hash is optional additional verification, in a separately
specified version/extension or companion record. Do not silently append
a hash to this candidate's instruction stream. Height alone cannot
uniquely resolve an orphaned block after a reorganization. Capture the
resolved hash in local metadata; flag inconsistencies rather than
guessing. Define an overflow/version path before exceeding uint32.

## skip8 instruction set

Use zero-based positions in the block's consensus order, including the
coinbase where applicable. Cursor starts at the header's starting
ordinal (zero for a whole-block record).

- 00..FE: skip unsigned byte value, select the transaction at cursor,
  then advance cursor by one.
- FF: skip exactly 255 transactions, select none, continue.

For each ascending unique target position, compute gap = target - cursor.
Emit FF while gap >= 255, subtracting 255 each time; emit the remaining
gap (00..FE) and advance cursor to target + 1. No artificial selected
transactions, no variable-width integer parser, no bit packing needed.
The entire stream is a sequence of fixed-width instructions.

Candidate canonical encoding ends at the last selection; a trailing
FF has no selection effect and should not be emitted. Empty selection
can be represented by an empty stream; its revision semantics must be
defined before publication. Decoding must check block transaction count,
bounds, integer overflow, malformed framing and unknown type/version.
Chunks start from explicit offsets and can be decoded independently.
Do not accept trailing padding as instructions (00 selects a transaction).

Worked fixtures (hex display only):

    start = 0
    select [0, 1, 2]      -> 00 00 00
    select [254]          -> FE
    select [255]          -> FF 00
    select [7, 700]       -> 07 FF FF B6
    select [510]          -> FF FF 00
    start = 1000
    select [1000, 1002]   -> 00 01

For illustrative unassigned type 01 and network 03, height 724881
(000B0F91), start zero and positions [7, 700]:

    01 01 03 00 0B 0F 91 00 00 00 00 07 FF FF B6

15 bytes total, including the candidate header. Four instruction bytes
instead of 64 bytes of TXIDs, assuming the block is available. A gap of
one million costs about 3,922 instruction bytes including the terminal
selection, so this is not always optimal. Benchmark real distributions
before considering bitmaps, run lengths or other encoding versions.
Do not implement those alternatives prematurely.

## Identity and revisions

Append-only ledger publications cannot be overwritten physically.
A later record can supersede an earlier one by the same authenticated
publisher, within an explicitly identified selection/stream. Readers
can choose original, latest, union, intersection, difference, or ignore
new selections. Anyone can publish an alternative for the same block.

Record publisher identity, publication ledger/TXID and output or event
reference, target network/height and resolved hash. Transaction input
addresses alone are not necessarily a unique author. Define how a
signing identity and stream/category/revision are bound to the record.
The minimal header above does not itself carry revision, category,
signature or supersession metadata. Decide native carrier-level
association or a separately versioned binary envelope before publishing.
Never imply that a later unauthenticated record replaces another
publisher's record. Preserve all original observations.

## Discovery through obviously unspendable addresses

Index selection publications using Chisel's existing deterministic
obviously unspendable word-address convention. The address history
acts as an append-only secondary index. A carrier transaction can
contain one binary selection payload and reference multiple subject
addresses where supported. A reader can enumerate the index address,
recover matching records and apply its own publisher/revision policy.

Candidate index scopes are protocol, target network, UTC year and
specific block. Exact address words and network-specific construction
remain unassigned; use the existing unspendable generator and validate
its alphabet and checksum, not invented address strings. A separate
carrier ledger can index a historical target ledger. Consider fees,
dust and persistent UTXO-set costs before choosing index granularity.
An address registration is a discovery hint, not authenticated curation
or proof of completeness; validate records and publisher provenance.

Reference by default, replicate selectively. An inactive ledger can
still be historically verifiable if its blocks and an independently
trusted chain reference survive. If the original ordered transactions
are unavailable, the selection cannot recover them. Preserve important
payloads, transaction bytes and verification material independently
when warranted; do not require wholesale replication of every ledger.

## Recovery and acceptance criteria (future)

1. Obtain the exact ordered inventory of the target block, preferably
   using an independent node or a provider with verified ordering.
   Handle pagination, missing or duplicate results and unavailable
   historical data; a partial inventory must not shift ordinals.
2. Validate height/network, hash if supplied, ordering and counts.
   When sufficient data is available verify the block Merkle root
   against its header using that chain's consensus rules.
3. Decode positions and retrieve corresponding serialized transactions.
   Verify TXIDs and inclusion where possible. Preserve provenance.
4. Reconstruct the predictable UTC-year archive paths using the
   actual verified block timestamp, not the publication date.
   Build local SQLite and static manifests; Git is optional.
5. Compare a known selection fixture and deterministic raw export.
   Record explicitly unavailable or incomplete data. A block index
   is not a substitute for the original ledger or an off-chain payload.

A BSI record can be found through Chisel's ordinary ledger discovery
or a known publication locator. To recover a whole collection, readers
also need a durable way to discover its complete selection stream and
identify its revision policy. The eventual bootstrap/manifest may itself
be published through Chisel. This is a separate design question, not a
reason to require rigler.org, GitHub or a central registry.
