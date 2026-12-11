# Shared Chisel transaction interpretation

The browser is the primary execution environment. The canonical
JavaScript parser is also callable by Node.js without npm packages,
a build step, imports in browser scripts or a backend dependency.

    js/chisel.bsv.media.js
    js/chisel.portal.payload.js
    js/chisel.transform.js
    tools/chisel-transform-runner.cjs

The transform reuses the existing BSV protocol and OP_RETURN decoders.
It exposes classification, bounded text previews (including YAML and
JSON), file descriptors, and the representative thumbnail candidate.
It does not reinterpret encrypted payloads as ordinary messages.
Protocol-specific Portal title and display policies remain in place.

The browser uses the same thumbnail eligibility and sizing functions.
Actual pixel decoding and Canvas rendering remain browser-side.
The Node runner reads one raw JSON record from stdin and emits JSON:

    node tools/chisel-transform-runner.cjs bsv < transaction.json

This is local derived metadata, not a new ledger wire format. The
input record is not altered; no network requests or writes occur.
The shared implementation supports BSV, BSV testnet and public MetaID v1 MVC envelopes. The MVC decoder checks the declared image MIME against the payload signature and never treats encrypted envelopes as text. Other MetaID formats remain unsupported. Additional ledgers should migrate incrementally.
FileProxy can invoke this runner from a locally checked out Chisel.
Do not download or execute remote scripts at runtime. Git publication
of annual thumbnails remains a separate, explicit operator action.
