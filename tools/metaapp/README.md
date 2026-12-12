# MetaApp / Open Agent Internet interoperability

**Status: read-only Chisel discovery resumed 2026-12-12.** Native app inspection and upstream pull requests remain gated on verified source records and tests. No app execution or upstream contribution is authorized by the first inventory step.

## Goal

Offer Chisel as a portable, independently hosted reader that existing ecosystems can integrate through small upstream pull requests. Their portal remains the primary application and points Chisel at the same native public data. Chisel links back to their portal and ledger. Avoid a required rigler.org service, wallet integration, package dependency, or new ledger format.

First candidate: [Open Agent Internet / Agent Browser Core](https://github.com/openagentinternet/agent-browser-core). Later candidates include MAN and other protocol ecosystems.

## Concrete example

Sunny shared [this MetaApp on TikTok](https://openagentinternet.org/browser/metaapp/cff7c549f7d10e937cc6853cad3144733c7ed94ddf1651a16fd252d88887aba1i0).

Native reference:
```text
metaapp://cff7c549f7d10e937cc6853cad3144733c7ed94ddf1651a16fd252d88887aba1i0
```

The upstream resolver `packages/core/src/browser/metaAppPinResolver.ts` checks the `/protocols/metaapp` path and queries MAN's `/pin/<PIN>` API. The upstream UI function `pinInspectorMetaAppActionsHtml` in `packages/ui/src/browser/app.ts` is a candidate for an optional **Inspect in Chisel** link. Actual example metadata, chain and browser CORS have not been verified.

## When resumed

- Verify the example PIN against actual public data and the relevant native ledger.
- Build an optional read-only static inspector, ideally independently deployable through IPFS or a project's own hosting. Do not execute arbitrary app code.
- Test native reference parsing, reported chain selection, cross-links and source display. MVC transaction routing was found to be missing from the supported list in the existing Portal record router; treat that as a separate issue.
- Only after live verification, fork the upstream project and propose a minimal, tested contribution. Do not require adoption of Chisel's backend or architecture. No upstream PR has been submitted.

## Preserved prototype

The experimental implementation is preserved in Git history, not enabled in the current application: [prototype commit f14d758](https://github.com/johnrigler/chisel/commit/f14d75856028ac314cdcc4b68fc84b3f53eb6e82) and [follow-up fab3587](https://github.com/johnrigler/chisel/commit/fab35871a77e580b848063111baee40cb639b8b8). They include the draft inspector, helper, tests and tentative upstream patch. They have been superseded by the deferral; do not treat their URL as a currently supported entry point.

## Draft upstream patch (reference only)

In `packages/ui/src/browser/app.ts`, function `pinInspectorMetaAppActionsHtml(current, path)`, add a read-only external link beside Run and Download. Use the existing normalized `pinId` and `escapeHtml` helper:

```js
var chiselHtml = /^[0-9a-f]{64}i0$/i.test(pinId || '')
  ? '<a class="browser-metaapp-run" href="' +
    escapeHtml('https://johnrigler.github.io/chisel/metaapp.html?ref=' +
      encodeURIComponent('metaapp://' + pinId)) +
    '" target="_blank" rel="noopener noreferrer"><span>Inspect in Chisel</span></a>'
  : '';
return runHtml + downloadHtml + chiselHtml;
```

This is an unsubmitted, deferred proposal. The inspector URL above is hypothetical until the feature is resumed and deployed. Verify the live Chisel deployment and run the upstream package verification before submitting. No wallet, host adapter, backend, package dependency or on-chain write is required. A self-hosted copy can use its own Chisel base URL.

