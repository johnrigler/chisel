# McDougall meta-encoding v1 (proposal)

Status: protocol proposal and hand-test vectors; not yet implemented or interoperably tested.
Coordinate with the active M64 v3 artifact format in `docs/NEXT_DEVELOPMENT.md`. McDougall is a carrier/framing codec, not a replacement for M64 canonicalization, dictionary identity, artifact integrity or execution policy.

## Frame

Binary frame, all multi-byte integers unsigned big-endian:

| Field | Bytes | Meaning |
|---|---:|---|
| Magic | 2 | ASCII `MD` (0x4d 0x44) |
| Version | 1 | 0x01 |
| Alphabet | 1 | 0=Base57, 1=Base58 |
| Mode | 1 | 0=literal UTF-8, 1=ASCII, 2=UTF-8, 3=hex text, 4=binary, 5=dictionary ref, 6=picture |
| Length | 4 | Decoded payload byte length |
| Payload | N | Exact bytes; no implicit terminator |

The transport spelling is a separate ASCII encoding of the entire frame. Base58 uses the Bitcoin alphabet `123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz`. Base57 v1 uses that alphabet with the character `1` removed; this deliberately avoids the zero-symbol ambiguity in Base58 leading-zero preservation. A future incompatible alphabet must receive a new ID, not silently redefine v1.

Length is measured after mode decoding, in bytes, not Unicode code points or glyph count. Reject unknown version/alphabet/mode, noncanonical transport, truncated input, extra bytes, length mismatch, invalid UTF-8, oversized payloads and malformed mode-specific data. Preserve leading zero bytes exactly.

## Mode contracts

- 0 literal UTF-8: display text; never executable.
- 1 ASCII: reject bytes above 0x7f.
- 2 UTF-8: strict decoder; byte count is authoritative.
- 3 hex text: ASCII hex, even digit count; decoded bytes are the represented data. Frame length counts those decoded bytes. Canonical lowercase hex.
- 4 binary: raw bytes; UI may display hex/bit view but must not reinterpret.
- 5 dictionary: opaque, versioned reference tuple (ledger/network, txid, output/index or content digest, dictionary version, term ID). Resolve locally/read-only; do not trust mutable labels as identity.
- 6 picture: MIME/type code + width + height + byte length + content digest + opaque bytes or external content reference. Validate dimensions and decoded resource limits before rendering. External fetch is opt-in and content-guarded.

Base57/Base58 are transport choices only. Mode, dictionary provenance and payload meaning are independent of the alphabet.

## Round-trip fixtures

| Mode | Input | Expected decoded bytes |
|---|---|---|
| ASCII | `Proof of Me` | `Proof of Me` UTF-8 bytes, length 11 |
| UTF-8 | `自我证明` | UTF-8 bytes, length 12 |
| UTF-8 | `证` | UTF-8 bytes, length 3 |
| Hex text | `00ff10` | bytes 00 ff 10, length 3 |
| Binary | `00 01 7f 80 ff` | exact five bytes |
| Dictionary | fixture ref + term 7 | canonical tuple bytes; resolution is separate |
| Picture | PNG fixture | exact bytes and digest; decode/render is separate |

For each fixture, test both alphabets, empty payload, leading zero, boundary lengths, invalid symbols, malformed UTF-8, overflow, truncation, trailing data and byte-for-byte encode/decode equality. No runtime code execution is part of this codec.

## Trust and presentation

Proof of Me / 自我证明 / 证 are three labels for a user-facing concept, not unique identifiers. Exact identity is ledger + network + txid + output index (or immutable content digest for non-transaction objects). Semantic collisions must remain distinct records.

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

A descriptor's own signature authenticates its author, not the truth of claims or the safety of referenced content. Verify signer key provenance separately. Do not create a spendable transaction or broadcast as part of this prototype.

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
