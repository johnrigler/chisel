# McDougall meta-encoding v1

Status: browser-compatible reference codec and Node test fixtures implemented; interoperability and production adoption remain pending.
Coordinate with the active M64 v3 artifact format in `docs/NEXT_DEVELOPMENT.md`. McDougall is a carrier/framing codec, not a replacement for M64 canonicalization, dictionary identity, artifact integrity or execution policy.

## Frame

Binary frame, all multi-byte integers unsigned big-endian:

| Field | Bytes | Meaning |
|---|---:|---|
| Magic | 2 | ASCII `MD` (0x4d 0x44) |
| Version | 1 | 0x01 |
| Alphabet | 1 | 0=Base57, 1=Base58 |
| Mode | 1 | 0=literal UTF-8, 1=ASCII, 2=UTF-8, 3=hex, 4=binary, 5=dictionary ref, 6=picture |
| Length | 4 | Decoded payload byte length |
| Payload | N | Exact bytes; no implicit terminator |

Transport prefixes are `57:` and `58:`. Base58 uses the Bitcoin alphabet `123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz`. Base57 v1 uses that alphabet with `1` removed (57 symbols); `~` is an out-of-alphabet leading-zero marker. The explicit prefix selects the alphabet and avoids ambiguous auto-detection. This corrects the earlier proposal's incomplete leading-zero rule. A future incompatible alphabet must receive a new ID, not silently redefine v1.

Length is measured after mode decoding, in bytes, not Unicode code points or glyph count. Reject unknown version/alphabet/mode, noncanonical transport, truncated input, extra bytes, length mismatch, invalid UTF-8, oversized payloads and malformed mode-specific data. Preserve leading zero bytes exactly. The reference implementation caps payloads at 16 MiB.

## Mode contracts

- 0 literal UTF-8: display text; never executable.
- 1 ASCII: reject bytes above 0x7f.
- 2 UTF-8: strict decoder; byte count is authoritative.
- 3 hex: caller supplies canonical/even hex text; frame stores represented bytes and decoder returns lowercase hex.
- 4 binary: caller supplies octet-aligned bit text or raw bytes; decoder returns a bit view and the exact raw payload is also exposed.
- 5 dictionary: canonical JSON reference tuple `ledger, txid, vout, dictionaryVersion, termId`. Resolve locally/read-only; mutable labels are not identity.
- 6 picture: MIME code + uint16 width + uint16 height + 32-byte SHA-256 digest + opaque image bytes. Dimensions are capped at 8192; rendering and digest verification are separate from decoding. External fetch is opt-in and content-guarded.

Base57/Base58 are transport choices only. Mode, dictionary provenance and payload meaning are independent of the alphabet.

## Reference implementation

- `js/chisel.mcdougall.js`: vanilla browser script; exports `McDougall` on the global object and a conditional CommonJS export for tests. Uses TextEncoder/TextDecoder, Uint8Array, BigInt and Web Crypto only; no package/runtime dependency.
- `tests/mcdougall.test.mjs`: Node built-in test runner; `node --test tests/mcdougall.test.mjs`.

Tests cover both alphabets, ASCII, Chinese UTF-8, hex, binary, leading zeros, canonical dictionary identity, picture metadata/SHA-256 verification, malformed transport and invalid mode inputs. Passing these tests is not yet cross-implementation interoperability.

## Trust and presentation

Proof of Me / 自我证明 / 证 are three labels for a user-facing concept, not unique identifiers. Exact identity is ledger + network + txid + output index (or immutable content digest for non-transaction objects). Semantic collisions remain distinct records.

Trust is local, permission-scoped and attributable to a verified signer/key with provenance. A trust entry cannot grant code execution, signing, spending, broadcast, filesystem, network-fetch or payment permission. Ledger-defined actions are declarative allowlisted operations, shown to the user with source and target before confirmation.

Global language preference is local. Simultaneous glyph/English presentation is a display option; never rewrite signed bytes to normalize language.

## OP_RETURN descriptor sketch (unsigned example only)

A compact descriptor may reference a separate reviewed payload by digest and identify:
- protocol/version and category (`Web 2.8`);
- concept labels: `Proof of Me`, `自我证明`, `证`;
- author public-key identity and signature scheme;
- payload digest/byte length;
- explicit filter semantics (include/exclude, visual depth);
- permission scope and provenance;
- allowed operation IDs, confirmation requirement and target binding.

A descriptor's signature authenticates its author, not the truth of claims or safety of referenced content. Verify signer key provenance separately. This codec does not build, sign, spend or broadcast transactions.

## Shared interaction descriptor

Versioned JSON reference shape:

```json
{
  "kind": "chisel-interaction",
  "version": 1,
  "label": {"en": "Send to Chisel", "zh": "发送到 Chisel"},
  "target": "chisel",
  "operation": "share-text",
  "input": {"binding": "user-reviewed-text"},
  "promptTemplate": null,
  "confirmation": "required",
  "provenance": {"ledger": "bitcoin", "txid": "<exact txid>", "vout": 0},
  "permissions": ["read-input", "open-target"]
}
```

Allowed targets: chisel, mogwai, chatgpt, funding. Allowed operations are fixed by local interpreter; descriptors cannot introduce code or arbitrary URLs/commands. Funding requires a separately reviewed recipient, amount, fee, network and wallet confirmation. No auto-sign or auto-broadcast.

Byte budgets must be reported for raw JSON, UTF-8, framed binary and each Base57/Base58 transport; never assume a universal OP_RETURN relay limit.

## ProofOfWork.Me reference adapter

This adapter is a read-only Chisel projection. It does not rename or reinterpret
ProofOfWork.Me's existing wire protocols.

The current public ProofOfWork.Me source uses distinct carriers including
`pwm1:` (Mail and related envelopes), `pwb1:` (Boost/social records),
`pwid1:` (IDs), `pwt1:` (credits/AMO), `pwa1:` (applications), and
`pwc1:` (Code). There is no `Proof of Me` or `Web 2.8` carrier in that
source. **Web 2.8 is a local Chisel category**, and Proof of Me / 自我证明 / 证
are presentation labels, not protocol identifiers.

Reference sources:
- [ProofOfWork.Me OP_RETURN infrastructure](https://github.com/proofofworkme/ProofOfWork.Me/blob/main/OP_RETURN_INFRASTRUCTURE.md)
- [Boost record model](https://github.com/proofofworkme/ProofOfWork.Me/blob/main/src/features/boost/boostProtocol.ts)
- [Permission v1](https://github.com/proofofworkme/ProofOfWork.Me/blob/main/PERMISSION.md)
- [Canonical OP_RETURN decoder](https://github.com/proofofworkme/ProofOfWork.Me/blob/main/server/canonical-op-return.mjs)

The Boost API exposes confirmed state, network, author address, record kind and
exact transaction ID. Its reader rejects incomplete snapshots and repeated
record identities. Chisel should preserve that exact transaction identity and
add output index/part identity where a transaction contains multiple carrier
outputs. A display label, decoded text, current owner or semantic similarity
must never merge two records.

The adapter's include/exclude sets are exact identity sets, not text searches.
Visual depth is presentation-only (summary, metadata, body, attachment
references); it cannot grant trust, change inclusion authority or trigger
external fetches. Untrusted body text and media remain inert until the reader
explicitly requests a content-guarded preview.

ProofOfWork.Me documents a 100,000-byte aggregate OP_RETURN-script budget for
its own current protocol, including opcode and push overhead. That is an
application policy, not a universal Bitcoin consensus or relay limit. Chisel
must calculate the actual chain/wallet policy for each target. The existing
`CT1|+|H|<digest>` locator remains a 72-byte ASCII positive attestation;
`CT1|-|H|<digest>` is a warning. Neither form identifies the human signer.
The thunder locator therefore anchors a canonical descriptor digest, while a
separate signed envelope and independently verified key provenance establish
authorship. Do not infer one unique author from a UTXO transaction's input
addresses.

ProofOfWork.Me Permission v1 is a useful reference for scoped authority:
confirmed wallet-bound grants, verified previous outputs, signatures that
commit to every output, explicit allowed actions, replacement/revocation
history and fail-closed parsing. It is not automatically a Chisel grant.
Chisel trust remains local and must name the exact signer, target and operation.
A descriptor cannot add a permission by declaring it.

The first Proof of Me payload remains unsigned. Its next validation gate is:
canonical UTF-8 descriptor bytes and byte length; exact include/exclude
identities; a bounded visual-depth enum; descriptor digest; separate signer
envelope; key provenance; exact permission scope; and an allowlisted operation
with mandatory user confirmation. No arbitrary code, URL, command, wallet
method, filesystem operation, signing or broadcast may be supplied by ledger
content. Funding descriptors may only prepare a review object until a separate
wallet confirmation authorizes a spend.

### Unsigned Proof of Me reference payload

The current review draft is `examples/proof-of-me-v1.unsigned.json`. It is
read-only: the allowlist contains only `read-record` and `render-preview`,
with mandatory confirmation. Include/exclude entries use exact
`bitcoin:livenet:txid:vout` identities. The glyph/English default is
simultaneous; the reader's language preference remains local.

Current draft byte budget (before signer key, signature and provenance are
filled):

- Canonical descriptor JSON: 749 UTF-8 bytes.
- McDougall v1 UTF-8 frame: 758 bytes (9-byte header plus payload).
- Base57 transport: 1043 characters including `57:`.
- Base58 transport: 1038 characters including `58:`.
- CT1 OP_RETURN locator: 72 ASCII bytes.

The current exact-output fixture references the confirmed Bitcoin transaction
`0e2f7c5103fb641e68a2d6f25782aa88fad04eeec5df6a3ce4f1389ff6f115aa`
at block 980071 (2026-12-14 UTC). Its OP_RETURN outputs are distinct:
vout 1 begins `pwb1:tip:`; vout 2 begins `pwm1:m:`. The fixture includes
`bitcoin:livenet:<txid>:2` and excludes `bitcoin:livenet:<txid>:1`.
This tests output-level identity rather than matching the shared transaction
text or protocol label. The archived provider JSON reports `txidVerified:
false`; the record is therefore a candidate, not trusted evidence. The
transaction input key proves transaction authorization only, not authorship
of the referenced ProofOfWork content. The signer key, signed attestation
and independent key provenance remain absent.

The CT1 digest in this fixture is a **draft digest only**. Adding the signer
key and exact provenance changes the signed projection and requires a new
digest/locator before signing. The null signature and provenance fields mean
this fixture is not trusted and must not be broadcast. No Bitcoin transaction
has been constructed.

`tests/proof-of-me-fixture.test.mjs` verifies the fixture's canonical SHA-256,
UTF-8 byte length, 72-byte CT1 locator, exact identity format, bilingual
presentation defaults, read-only action allowlist and absence of executable
fields. The exact include/exclude filtering and verifier-callback behavior
have also passed a six-case local Node prototype, but that interpreter is not
yet committed or wired into the browser UI. Cryptographic signature
verification remains an external verifier boundary, not a completed Chisel
implementation.
