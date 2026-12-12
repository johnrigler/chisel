# MetaID reference reader

Chisel's portable `js/chisel.metaid.js` renders recognized public SimpleBuzz payloads as literal text and navigable PINs, attachments and quotes. It does not modify ledger bytes or require MAN to render local text. Image previews use an explicit user action and the MAN stream endpoint; links also lead to the related Chisel transaction where supported. Generic JSON and raw transaction views remain available. Unknown content types and protocol paths retain the existing generic renderer.

The next upstream contribution should be a focused presentation-only change to `metaid-developers/man-indexer` after testing real archived records and checking their contribution terms. No Go backend change, wallet dependency, or new ledger format is required. The renderer separates funded open-source work from the ledger itself; payment and delivery attestations are separate future work.

## MVC discovery (2.9.104)

The SPACE filter area exposes a direct link to the four-subject agent observatory, plus a discovery drawer with original, MAN, transaction-level Chisel, MVCScan and Commons links. The featured PIN is `45f3e855b9684649eaf11069833492fa0fa152c27fcc8a1cb8a03131c0cafe6ei0` (screenshot-derived, not independently verified). The local resolver accepts a complete PIN, native pin/metafile/metaapp reference, or supported HTTPS MAN / Agent Browser route; it retains the full PIN and extracts the transaction ID separately. MVC is an explicit UI assumption. The generic transaction route may be unavailable until the record is indexed. No lookup triggers external app execution, FileProxy access or a ledger write. MetaApp references in SimpleBuzz text open the Agent Browser only on explicit click.
