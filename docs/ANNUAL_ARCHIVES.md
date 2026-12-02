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
