# Chisel 2.10 stabilization

2.9 was the feature-expansion series. 2.10 is the stabilization series. No new ledger formats, network integrations or wallet dependencies are planned as part of this release.

## 2.10.0

- Respect explicit warning severity and distinguish share cancellation from failure; preserve latched signing errors.
- Add sanitized endpoint, method and caller metadata to unsuccessful request metrics, without response bodies or query values.
- Remember static catalog/transaction HTTP 404s for 60 seconds or until explicit refresh. Do not hide authorization, validation or server failures.
- Reuse recently successful EVM catalogs for 15 seconds, scoped to FileProxy and profile. Explicit load and post-write refresh bypass reuse.
- Keep optional background POL catalog failures separate from core Portal failure.

## Remaining work

- Identify recurring HTTP 400 routes from fresh traces and reproduce before changing request semantics.
- Reduce remaining annotation probes, fix MVC image paths and fallbacks.
- Evaluate incremental catalog refresh and avoid downloading unchanged catalogs.
- Improve independent subsystem status presentation.
- Compare equivalent cold and warm sessions against the 2.9.118 trace: actual HTTP requests, misses, bytes, time to first usable rows and refresh behavior.
- Run regression and version-release gates before distributing approved core to annual archives.

No protocol or wallet changes in this phase.
