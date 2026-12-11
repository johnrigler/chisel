# MetaID reference reader

Chisel's portable `js/chisel.metaid.js` renders recognized public SimpleBuzz payloads as literal text and navigable PINs, attachments and quotes. It does not modify ledger bytes or require MAN to render local text. Image previews use an explicit user action and the MAN stream endpoint; links also lead to the related Chisel transaction where supported. Generic JSON and raw transaction views remain available. Unknown content types and protocol paths retain the existing generic renderer.

The next upstream contribution should be a focused presentation-only change to `metaid-developers/man-indexer` after testing real archived records and checking their contribution terms. No Go backend change, wallet dependency, or new ledger format is required. The renderer separates funded open-source work from the ledger itself; payment and delivery attestations are separate future work.
