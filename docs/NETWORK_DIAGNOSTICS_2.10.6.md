# Chisel 2.10.6 network diagnostics

- Page fetch failures are retained independently from successful polling. HTTP errors and network/CORS failures are distinct; browser-blocked responses do not expose the HTTP status.
- The Work Mode handoff contains failure metadata and a separate recent warning/error window. No request or response bodies or URL query parameters are collected by the new network observer.
- Console controls export an in-memory buffer of 500 page console calls. Object arguments are omitted; text is redacted on a best-effort basis. Review before sharing. Browser-generated console messages, other extension execution worlds and XHR are not captured by the console hook.
- Mempool.space and Litecoinspace GET requests cool down after 429, 5xx or network errors, with exponential delay and shared expiry across tabs. POST requests are not suppressed or retried.
- Periodic Portal jobs use nonblocking Web Locks where supported and skip hidden tabs. Explicit reads and broadcasts are not coordinated by these locks.
- The EVM catalog's non-forced cache is extended to 45 seconds. Distinct contract queries remain distinct.
- This release does not delete testnet support or rewrite arbitrary endpoints. Identify the caller of any recurring direct-port or testnet request before changing its configuration.
