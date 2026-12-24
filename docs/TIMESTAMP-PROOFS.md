# Timestamp proofs and TuneStamp (protocol investigation)

Timestamping is a content/interpretation category, not a moderation category.
A record may commit to a file or message without storing that file itself. A
matching digest and a confirmed commitment indicate that those bytes existed
by the observed chain inclusion, subject to the hash and chain assumptions.
This alone does not establish authorship, exclusive ownership, copyright, the
exact moment of creation, or subsequent license terms.

## TuneStamp on Bitcoin Cash

[Jamie Gilchrist is identified as CTO of TuneStamp](https://lineage.foundation/about).
[TuneStamp](https://www.tunestamp.com/) describes a creator-focused service for
stamping and verifying files. In [his public discussion with Keir Finlow-Bates](https://www.linkedin.com/posts/keirf_storing-hash-of-document-on-blockchain-activity-7322728645892956160-tj_A),
Gilchrist described deriving an address from a file hash and using the first
transaction associated with that address as the record. He identified Bitcoin
Cash as their current chain choice because of low transaction cost. This is
closely related to Chisel's Thunderword concept: the file itself can lead a
reader to an on-chain lookup key without a third-party title index.

The exact hash algorithm, canonical bytes, address/script derivation,
transaction format, ordering and validity rules have **not yet been verified**.
Do not infer them from the similarly named Ethereum project or from Gilchrist's
related AIDIOS work. The public description indicates address history, not by
itself ordinal/satoshi ownership or mandatory ancestry. If a normative
protocol specifies an output-spend chain, follow the exact UTXO trail instead
of accepting any transfer as a valid timestamp proof.

## Read and write integration contract

1. Obtain an authoritative byte-level specification and one independently
   reproducible BCH example using a benign public test file or synthetic data.
2. Hash locally, derive the exact BCH address and display the lookup key,
   preserving the chain and script type; use FileProxy for paginated history.
3. Verify the earliest valid confirmed commitment against the specified rules;
   distinguish a pending transaction, missing history, a mismatch, and a
   confirmed match. Retain origin, block and confirmation metadata.
4. If the format permits independent authorship, reuse Chisel Send to build an
   unsigned, inspectable transaction, including any required output ordering,
   data fields, and spending rules. Never assume that spending to the derived
   address is enough or that the named service has validated it. Review and
   sign explicitly; no automatic broadcasts.
5. Publish a deterministic synthetic fixture and read/write round-trip test.
   Put the timestamp renderer with content types; keep private file bytes
   local. No need to archive the file merely to verify its proof.

Other established timestamp protocols can be supported separately (e.g.
[Proof of Existence](https://github.com/proofofexistence/docs), which documents its
DOCPROOF marker followed by a file SHA-256 digest). Do not label generic
DOCPROOF records as TuneStamp.

## Independent discovery test (2026-12-24 UTC)

A bounded read-only test against [Chaingraph's BCH index](https://chaingraph.cash/)
searched eight OP_RETURN locking-bytecode prefixes: four casing variants of the
ASCII word `tunestamp`, each as a nine-byte first push or the beginning of a
41-byte push (marker plus 32-byte digest). All returned zero matches. The same
endpoint and indexed prefix search returned a result for each positive control:
Memo's `6a026d01` and DOCPROOF's `6a28444f4350524f4f46`. Results were
limited to output indices/transaction hashes; no transaction payloads retrieved.

This is a limited negative result, not evidence that TuneStamp has no BCH
records. It may have a different marker, output format, or no marker at all.
The important durability test is whether a user with only the original file,
public protocol specification, and BCH ledger can derive the lookup key and
independently reconstruct/verify the first qualifying confirmed commitment
without a company API, account, or proprietary index. An authoritative example
file/hash/address/transaction tuple remains necessary to demonstrate that.
