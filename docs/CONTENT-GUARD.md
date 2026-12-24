# Chisel Content Guard

Content Guard is the shared safety boundary for Chisel's ledger reader, archive
builders, ingestion tools, and FileProxy. Mogwai is a client of Chisel for ledger
content, not a separate authority over the blockchain.

## What it does

A restricted locator is checked before a transaction payload, cached copy or
native file is acquired or displayed. The public policy uses opaque fingerprints
rather than listing transaction IDs, block heights, currencies, URLs or examples.
For a matching record the application gives a generic "Content unavailable"
response without publishing a locator or thumbnail. Archive builders and ingestion
must exclude matching paths rather than restore them from another source.

The authoritative policy is `content-guard-policy.json` in Chisel. The Python and
browser implementations carry a generated snapshot of that policy; independent
archive builds may use a reviewed, pinned snapshot so offline operation cannot
bypass the guard. Changes belong in Chisel, not individual annual data directories.
Run the metadata-only `tools/content_guard_audit.py` against existing checkouts to
check active path inventories. It reads Git path metadata only and emits aggregate
counts, never record paths, media, or transaction lookups.

## Privacy boundaries

The current v2 fingerprint is SHA-256 twice over a domain-separated normalized
locator (second pass receives the first digest bytes). It removes direct
transaction pointers from the policy, not the ability of someone who already
has candidate locators to test membership. An unkeyed public hash set is not a
formal zero-knowledge proof or a private membership service. Do not publish raw
identifier prefixes: those can help locate records. The lookup follows the [Google Safe Browsing local list pattern](https://developers.google.com/safe-browsing/reference/Local.List.Mode): four-byte hash-prefix buckets, followed by exact full-hash confirmation. Chisel confirms locally with its own SHA-256d policy, not Google's URL threat service. No locator or prefix is sent to Google; prefix collisions do not block unrelated records. Public policy size is visible; fixed-size padding or a private membership service could improve concealment later.

The current implementation matches normalized 64-hex identifiers and common
encoded URL forms without querying the ledger. Future support for other locator
families, including IPFS CIDs, should use explicit canonicalization with the same
opaque representation concept; it must not download content merely to identify
it. A fixed-size padded or keyed membership structure is a future design option,
not a property of this version.

## Responsible operation

Do not share restricted links, screenshots or copies in public issue threads.
Report harmful content through appropriate platform/safety reporting channels
and provide only the minimum information to an authorized recipient. Content
Guard can reduce redistribution through these tools; it cannot erase immutable
ledgers, Git history, third-party archives, forks, or previously cached copies.
Those require separate platform handling where appropriate.

This is a narrowly scoped content-safety mechanism, not a general censorship
or identity-based filter. Ordinary ledger reading and user-controlled filtering
remain distinct. Synthetic fixtures are used for tests, never the restricted media.


## Discussion and security literature

Early reports of unlawful visual material on public ledgers made an important
distinction visible: a consensus system can validate a transaction without
judging the meaning or legality of its payload. The consequences of retaining
and redistributing that payload are borne by participants and downstream
applications. One interpretation is that deliberately objectionable material
could be used as a governance stress test, forcing an ostensibly neutral
network to face an externality. This is a threat-model hypothesis, not a verified
claim about any particular author's intentions, nor a claim that such material
is prevalent.

Relevant research and historical context (bibliographic/abstract pages):

- [Matzutt et al., *Thwarting Unwanted Blockchain Content Insertion* (2018)](https://www.comsys.rwth-aachen.de/publication/2018/2018_matzutt_thwarting-unwanted-blockchain-content/):
  treats unwanted data insertion as a security problem for permissionless
  networks and node operators.
- [Matzutt et al., *Illicit Blockchain Content: Its Different Shapes, Consequences, and Remedies* (2024)](https://roman-matzutt.de/publication/2024-blockchains-matzutt-contents-survey.html):
  surveys Bitcoin, Bitcoin Cash and Bitcoin SV, including the different
  technical and legal consequences of unwanted data and possible remedies.
- [RWTH Aachen, *A Moderation Framework for the Swift and Transparent Removal of Illicit Blockchain Content* (2022)](https://www.comsys.rwth-aachen.de/publication/2022/2022_matzutt_a-moderation-framework-for/):
  explores consensus-level moderation and accountable decisions. Chisel takes
  a narrower application-level approach: it excludes known restricted
  content from retrieval, storage, indexing and display without purporting
  to rewrite consensus or police lawful commentary.
- [Google Safe Browsing local list model](https://developers.google.com/safe-browsing/reference/Local.List.Mode):
  a useful precedent for hash-prefix lookup followed by exact confirmation.

Discuss policy, prevention, responsible reporting, and architectural tradeoffs
here, without publishing restricted identifiers, links, payloads, or
instructions for finding them. A hash match is a known-item safety control,
not a judgment about everything else on the ledger. No claim of universal
detection or erasure follows from a successful local exclusion.

## Encrypted and unknown content

Record-level metadata may distinguish declared or recognized encrypted payloads,
unknown/opaque binary payloads, and known restricted records. Treat encryption
as a format/status classification rather than a finding of abuse. Unknown data
is not proof of encryption. The reader can show a safe metadata label without
automatically decrypting or rendering opaque bytes; any optional decoding is
an explicit choice. Content Guard's known-item exclusion takes precedence over
these labels and must not be bypassed. A future encryption indicator should be
based on recognizable protocol envelopes or explicit declarations rather than
entropy alone. Chisel cannot establish the contents of ciphertext it cannot
decrypt and makes no claim to prevent encrypted data from entering a ledger.
