# Annual Chisel archives

The main Chisel portal discovers annual archives through the
`archiveManifests` mapping in `chisel.portal.config.json`. Each key is a
UTC block year, and each value points to a static data manifest. The
registered 2019–2027 repositories are fetched directly from GitHub by
default; an IPFS gateway or another HTTP mirror can replace any URL.

Selecting a year imports that archive on demand and filters records by
UTC block timestamp. The same archive is not fetched again in the same
portal generation unless REFRESH is pressed. All loaded years does not
automatically download every annual catalog. Legacy remains a local
filter unless explicitly registered. A failed archive load is retryable.

The existing static transport resolves relative raw paths against the
manifest URL and merges the resulting rows into the normal portal store.
Archive access does not require FileProxy. This change does not build
missing or stale annual indexes, migrate raw files, or implement a
cross-year FileProxy query. Those are separate follow-up tasks.

## December 2026 direction

See [federated archives and ledger recovery](FEDERATED_ARCHIVES.md).
The repository is independently readable. Annual SQLite catalogs remain
outside Git; optional immutable HTTPS snapshots may be queried in the
browser. FileProxy is not required for static reads. The planned
[block-selection format](BLOCK_SELECTION.md) can later reconstruct
selected ledger records without the original repository.

## Shared BSV image gallery

The portal checks the browser cache, published thumbnail inventories
and optional FileProxy previews before decoding a full transaction.
The image gallery is a presentation of the Portal's existing filtered
transaction rows (`index.html?mode=portal&view=gallery`). Switching views
keeps the same currency, year, live updates and preview hydration. The gallery
shows only image evidence from the matching rows, with independent page
positions. The original responsive density and four-direction controls
size and paginate the gallery independently of the stream's page size.
Full images fill their selected tile without cropping; otherwise thumbnails are
shown. Records without decoded image pixels remain invisible.
There is no standalone gallery index or second catalog loader. The
published BSV PNG inventory remains a shared derived preview cache, not a
transaction catalog. Static reads do not require SQLite or FileProxy.

An authorized contributor can enable uploads for the current page
using the thumbnail-only token. Browser-generated previews are
derived caches, not independently verified ledger evidence.
The first version preserves one representative PNG per BSV TXID.
See FileProxy docs/BSV-THUMBNAILS.md for server configuration.

See [shared JavaScript interpretation](SHARED_TRANSFORM.md) for local
Node execution and the browser-first thumbnail policy.
