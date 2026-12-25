/* Chisel offline shell. No transaction, RPC, key or API responses are cached. */
'use strict';
importScripts('./js/chisel.content-guard.js?rev=20261224-content-guard-v21127');
const CACHE = 'chisel-shell-v191-mogwai-dialogue-link';
const SHELL = ['./identity.html','./js/chisel.mogwai-link.js?rev=20261225-dialogue-link-v2','./js/chisel.browser-wallets.js?rev=20261224-browser-wallet-v21129','./js/chisel.browser-wallets.ui.js?rev=20261224-mogwai-return-v21132','./security.html','./content-guard.html','./js/chisel.identity-session.js?rev=20261224-resume-v21131','./swap.html','./chisel.swap.css?rev=20261224-swap-v21122','./js/chisel.swap.js?rev=20261224-swap-v21122','./js/chisel.identity.accounts.js?rev=20261224-bch-cashaddr-v21122','./vendor/ethers-6.6.0.umd.min.js','./token.html','./js/chisel.evm.activity.js?rev=20261222-token-metadata-v21114','./chisel.evm-activity.css?rev=20261222-active-holders-v21112','./js/chisel.evm.holdings.js?rev=20261222-token-metadata-v21114','./chisel.evm-holdings.css?rev=20261222-token-metadata-v21114','./js/chisel.youtube-player.js?rev=20261222-youtube-playback-v21110','./chisel.youtube-player.css?rev=20261222-youtube-playback-v21110','./vocaroo.html','./js/chisel.vocaroo.js?rev=20261224-tools-directory-v21124','./chisel.vocaroo.css?rev=20261224-tools-directory-v21124','./polygon.html','./js/chisel.polygon-history.js?rev=20261222-evm-holdings-v21111','./js/chisel.bitcoin-visibility.js?rev=20261221-bitcoin-hide-v21102','./chisel.bitcoin-visibility.css?rev=20261221-bitcoin-hide-v21102','./js/chisel.bitcoin-pow.js?rev=20261221-bitcoin-pow-tip-v21101','./chisel.bitcoin-pow.css?rev=20261221-bitcoin-pow-v21100','./chisel.touch.css?rev=20261221-touch-v21099','./bitcoin.html','./chisel.bitcoin-view.css?rev=20261221-bitcoin-pow-v21100','./js/chisel.bitcoin-view.js?rev=20261222-youtube-playback-v21110','./js/chisel.content-guard.js?rev=20261224-content-guard-v21127', './js/chisel.share-diagnostics.js?rev=20261213-stabilization-v2100', './js/chisel.activity-monitor.js?rev=20261218-loading-v21063', './js/chisel.metaid.js?rev=20261218-pin-label-v21067', './js/chisel.sign.js?rev=20261209-shared-keys-v2982', './js/chisel.identity.js?rev=20261209-shared-keys-v2982', './js/chisel.transform.js?rev=20261219-base64-inspection-v21080', './js/chisel.utxo.wire.js?rev=shared-wire-v1', './js/chisel.portal.gallery.js?rev=20261219-gallery-scroll-v21076', './chisel.portal.gallery.css?rev=20261219-gallery-grid-v21077', './bundled.yaml?rev=20261129-v2959', './js/chisel.bundle.js?rev=20261220-ecosystem-v21085', './js/chisel.debug.js?rev=20261214-record-first-v21029', './js/chisel.debug-share.js?rev=20261221-debug-share-v21094', './js/chisel.network-diagnostics.js?rev=20261221-bitcoin-send-read-failover-v21104', './js/chisel.ai-context.js?rev=20261214-network-diagnostics-v2106', './js/chisel.portal.json.js?rev=20261127-json-formats-v2930', './chisel.portal.json.css?rev=20261127-json-formats-v2930', './js/chisel.portal.coverage.js?rev=20261127-ledger-map-v2929', './chisel.portal.coverage.css?rev=20261127-ledger-map-v2929', './js/chisel.portal.cache.js?rev=20261219-image-only-gallery-v21074', './js/chisel.twetch.identity.js?rev=20261126-twetch-proof-v2919', './js/chisel.bitcoin-family.js?rev=20261126-family-balance-v2918', './js/chisel.send.registry.js?rev=20261126-send-registry-v295', './js/chisel.bsv.write.js?rev=20261126-send-registry-v295', './js/chisel.send.workspace.js?rev=20261126-send-registry-v295', './js/chisel.portal.view.js?rev=20261126-row-navigation-v28102', './data-bundled/portal-first-page.js?rev=20261125-fast-feed-v2894', './js/chisel.polygon.send.js?rev=20261224-browser-wallet-v21129', './js/chisel.evm.local.js?rev=20261209-shared-keys-v2982', './js/chisel.evm.share.js?rev=20261125-local-polygon-v2884', './js/chisel.youtube.ui.js?rev=20261221-send-diagnostic-v21094', './js/chisel.evm.decode.js?rev=20261125-polygon-share-v2881', './js/chisel.bsv.media.js?rev=20261219-base64-inspection-v21080', './js/chisel.portal.explore.js?rev=20261219-inspection-compat-v21081', './chisel.portal.record.css?rev=20261214-record-first-v21029', './', './index.html', './chisel.portal.mobile.css?rev=20261218-bbcode-v21060', './tools/qrField/index.html?rev=20261119-simple-labels-v2865', './manifest.webmanifest', './chisel-icon.svg', './js/chisel.version.js?rev=20261225-dialogue-link-v21134', './js/app.js?rev=20261221-send-diagnostic-v21094', './js/chisel.send-diagnostic.js?rev=20261221-send-diagnostic-v21094', './js/chisel.js', './js/chisel.portal.discovery.js?rev=20261127-ledger-map-v2929', './js/chisel.portal.store.js?rev=20261221-confirmation-monitor-v21105', './js/chisel.portal.confirmations.js?rev=20261221-confirmation-monitor-v21105', './js/chisel.portal.payload.js?rev=20261218-xec-chat-backfill-publish-v21057', './js/chisel.portal.record.js?rev=20261221-confirmation-monitor-v21105', './js/chisel.interactions.js?rev=20261221-quick-notes-v21106', './js/chisel.quick-notes.js?rev=20261221-quick-notes-v21106', './js/chisel.interactions.ui.js?rev=20261221-quick-notes-v21106', './js/chisel.thunderwords.js?rev=20261214-bitcoin-history-v2107', './js/chisel.portal.static-data.js?rev=20261220-withdrawn-v21083', './js/chisel.portal.html.js?rev=20261219-ledger-html-v21079', './js/chisel.ecosystem.js?rev=20261224-resume-v21131', './js/chisel.marketplace.js?rev=20261222-portal-account-v21109', './js/chisel.portal.js?rev=20261222-youtube-playback-v21110', './js/chisel.header-identity.js?rev=20261125-polygon-fees-v2890', './js/chisel.networks.js?rev=20261209-shared-keys-v2982', './js/chisel.bitcoin.js?rev=20261221-bitcoin-send-read-failover-v21104', './js/chisel.networks.ui.js?rev=20261120-network-accounts-v2866'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.allSettled(SHELL.map(path => cache.add(new Request(path, {cache: 'reload'}))));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('chisel-shell-') && name !== CACHE).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(new URL('./', self.registration.scope).pathname)) return;
  const isNav = req.mode === 'navigate';
  const staticAsset = /\.(?:html?|js|css|svg|png|webmanifest|woff2?)$/i.test(url.pathname) || url.pathname === new URL('./bundled.yaml', self.registration.scope).pathname;
  if (!isNav && !staticAsset) return;
  // Shared URLs and stateful deep links must never be stored in Cache Storage.
  const navigationWithState = isNav && Boolean(url.search || url.hash);
  // Never persist transaction-specific or user-dependent responses.
  if (/\/(?:api|rpc|fileproxy|chisel[-_]data)\//i.test(url.pathname)) return;
  event.respondWith((async () => {
    if (!await self.CHISEL_CONTENT_GUARD.available(req.url))
      return new Response("Content unavailable.", {status: 404, headers: {"Cache-Control": "no-store"}});
    const cache = await caches.open(CACHE);
    const versionedShell = !isNav && url.pathname !== new URL("./bundled.yaml", self.registration.scope).pathname && url.searchParams.has("rev") && SHELL.some(path => new URL(path,self.registration.scope).href === req.url);
    if (versionedShell) {
      const saved = await cache.match(req);
      if (saved) return saved;
    }
    try {
      // Revalidate online navigations and versioned shell assets so a fresh
      // release label cannot be paired with an HTTP-cached older index page.
      const response = await fetch(req, (isNav || url.searchParams.has('rev')) ? {cache: 'no-cache'} : {});
      if (!navigationWithState && response.ok && response.type === 'basic') {
        // Only static same-origin resources. Navigation cached for offline launch.
        await cache.put(req, response.clone());
      }
      return response;
    } catch (error) {
      const cached = await cache.match(req) || await cache.match(req, {ignoreSearch: true});
      if (cached) return cached;
      if (isNav) {
        const shell = await cache.match('./index.html');
        if (shell) return shell;
      }
      throw error;
    }
  })());
});
