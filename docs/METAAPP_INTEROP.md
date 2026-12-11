# MetaApp interoperability

First contribution target: [Agent Browser Core](https://github.com/openagentinternet/agent-browser-core). Its `packages/core/src/browser/metaAppPinResolver.ts` resolves `/protocols/metaapp` through MAN. The read-only Chisel entry point is:

`https://johnrigler.github.io/chisel/metaapp.html?ref=metaapp%3A%2F%2F<PIN>`

Use the complete 64-hex PIN ending in i0. This page also accepts the Agent Browser public URL or the bare PIN. It preserves the original identifier and provides links to Agent Browser and MAN. The optional MAN metadata request never executes downloaded code; an explicitly reported supported chain enables the transaction route. A missing chain is not inferred. Indexer metadata is not proof of a ledger transaction. Live CORS and availability must be checked in the browser.

## Proposed upstream change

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

This is a proposed contribution, not an upstream commit. Verify the live Chisel deployment and run the upstream package verification before submitting. No wallet, host adapter, backend, package dependency or on-chain write is required. A self-hosted copy can use its own Chisel base URL.
