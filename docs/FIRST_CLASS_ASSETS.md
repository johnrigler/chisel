# First-class assets and eCash discovery

Status: design and bounded provider probe, 2026-12-15. No browser feature or wallet import yet.

## Asset identity and views

- A native asset, fungible token, NFT collection and NFT instance are first-class navigable assets. Use a canonical identity of network + token namespace/protocol + token ID (native XEC has no token ID); names and tickers are untrusted presentation metadata, never identifiers. Preserve token quantities in integer atoms and XEC in satoshis (100 satoshis per XEC).
- Polymorphic asset detail: native currency, SLP/ALP token, NFT group/item, Polygon ERC-20/721/1155 and future supported assets can expose the capabilities their protocol actually supports: genesis, metadata, supply/mint/burn evidence, holders, transfers, offers, sales and media. Unavailable is not zero. An active ask is not a realized sale or a market price.
- The Chisel Portal interleaves normalized asset interactions by confirmed chain time with stable chain/txid/output identity. One transaction can carry multiple assets; retain one native transaction and link each interaction rather than duplicate custody. Distinguish unconfirmed records, transfers, mint, burn, offer creation, offer cancellation and fills; do not infer rewards without evidence. Use public ledger data and independently verifiable raw transactions; account-specific balance/history and labels are local unless explicitly published.
- Account view plots net XEC received/spent/fees and running balances, then token inflows and outflows by asset (units are not additive across assets). Identify change and wallet-owned scripts; single-address net flows are not a whole HD wallet. Daily reward classification needs observed funding provenance; the faucet's eligibility/prompt is an external service, not consensus.
- Chisel owns the shared data/runtime and native transaction reader. Marketplace is the first distinct last-mile application surface: a touch-first, independently styled asset discovery and offer interface, not a Cashtab clone or a reskinned Portal table. Enter from Chisel, retain the same in-memory asset/provider/account/selection context inside the running document, then return to the exact Portal context without reloading or reindexing. A direct static/IPFS deep link can reconstruct state from the same public sources when no session exists. A separate window/origin cannot share JS memory directly; transfer only nonsecret identifiers or a deliberately scoped read interface, never wallet secrets. No wallet secret necessary for read-only queries.

## Marketplace as a reusable last-mile application

- Browse all supported marketplaces and filter by ledger, protocol, token, category and interaction type. eCash Agora is the initial implementation; additional markets such as EVM DEXes and NFT venues are adapter candidates, not implemented or implicitly equivalent. Native trade events and active offers remain distinguishable, with explicit units and source provenance.
- Marketplace consumes the same normalized assets and exact native ledger references as Chisel. Its own UI can emphasize art, token descriptions (mark issuer-supplied claims), market activity, offer details and history; mobile/tablet layout is independent of Portal. No second ledger custody, wallet, index or signing engine. Keep marketplace interaction-specific fields and chain-specific semantics, rather than pretending every token or venue is economically interchangeable.
- Marketplace can eventually be launched by Mogwai as an independent tool using the same read capability. Keep service boundaries portable; only an explicit later purchase flow may invoke Chisel signing with review. Read-only first. App-level market data may be cached, but it is derived, not the source of truth.

## eCash native source

Chronik is a Bitcoin ABC node indexer, not a Cashtab proprietary API. It serves protobuf rather than JSON. Use an independently operated Chronik node or a local node with the token index and Agora plugin enabled. The public node is a replaceable initial source; all provider responses are reported data, not independent proof.

The public probe uses https://chronik.e.cash with fixed bounded GET requests:
- /blockchain-info
- /plugin/agora/groups?prefix=46&page_size=10 (fungible groups)
- /plugin/agora/groups?prefix=47&page_size=10 (NFT collections)
- /token/{tokenId} for at most three results per group.

The authoritative schema is Bitcoin ABC chronik/chronik-proto/proto/chronik.proto; upstream ecash-agora Agora uses groups F/G/T/P. Offer outputs are retrieved separately by token/group, with validation of covenant and spent status before interpreting terms. Genesis metadata is on-chain; icon services are optional off-chain metadata and must not be treated as authoritative. The probe samples only, not a full inventory or trade history. No token balances or private wallet addresses are queried. No API keys, paid provider quota, archive writes or signing/broadcasting.

Future FileProxy ingestion should use existing local credentials for any Blockchair queries (ordinary XEC transaction fallback); Etherscan is EVM only and cannot index XEC SLP/ALP/Agora. Keep configuration and account-specific snapshots private. Chronik source is replaceable; durable public transaction custody follows the approved common annual path contract, not a parallel token archive. Derived asset indexes reference those exact native records. Chisel browser remains vanilla JS and static/IPFS compatible with an optional FileProxy accelerator. Mogwai owns reusable dispatch, Chisel the domain probe. Do not add a second cron or restart FileProxy.

## One-shot execution

The existing opt-in idle Chisel dispatcher runs the public probe on a synchronized tick, publishes only debug/xec-asset-probe-v1.ts through its isolated index, and treats that transcript as a terminal completion token. The probe may fail; inspect the explicit exit and reported status. It never publishes account data, credentials or raw local environment. Offline tests: `cd tools && python3 -m unittest -v test_xec_asset_probe`. An absent transcript means execution has not been verified.
