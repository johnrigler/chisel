# First-class assets and eCash discovery

Status: design plus successful bounded public provider and distributor probes, 2026-12-15 Mountain time (2026-12-16 UTC). No browser feature or wallet import yet.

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

The public probe uses Agora-enabled https://chronik-native2.fabien.cash with bounded fallback to https://chronik-native3.fabien.cash; these are listed in upstream Cashtab configuration. It uses fixed bounded GET requests:
- /blockchain-info
- /plugin/agora/groups?prefix=46&page_size=10 (fungible groups)
- /plugin/agora/groups?prefix=47&page_size=10 (NFT collections)
- /token/{tokenId} for at most three results per group.

The authoritative schema is Bitcoin ABC chronik/chronik-proto/proto/chronik.proto; upstream ecash-agora Agora uses groups F/G/T/P. Offer outputs are retrieved separately by token/group, with validation of covenant and spent status before interpreting terms. Genesis metadata is on-chain; icon services are optional off-chain metadata and must not be treated as authoritative. The probe samples only, not a full inventory or trade history. No token balances or private wallet addresses are queried. No API keys, paid provider quota, archive writes or signing/broadcasting.

Future FileProxy ingestion should use existing local credentials for any Blockchair queries (ordinary XEC transaction fallback); Etherscan is EVM only and cannot index XEC SLP/ALP/Agora. Keep configuration and account-specific snapshots private. Chronik source is replaceable; durable public transaction custody follows the approved common annual path contract, not a parallel token archive. Derived asset indexes reference those exact native records. Chisel browser remains vanilla JS and static/IPFS compatible with an optional FileProxy accelerator. Mogwai owns reusable dispatch, Chisel the domain probe. Do not add a second cron or restart FileProxy.

## One-shot execution

The existing opt-in idle Chisel dispatcher runs the public probe on a synchronized tick, publishes only debug/xec-asset-probe-v2.ts through its isolated index, and treats that transcript as a terminal completion token. The initial debug/xec-asset-probe-v1.ts remains historical. The probe may fail; inspect the explicit exit and reported status. It never publishes account data, credentials or raw local environment. Offline tests: `cd tools && python3 -m unittest -v test_xec_asset_probe`. An absent transcript means execution has not been verified.


## Verified rigler.org results (December 15, 2026 Mountain time)

- First probe (04:02 UTC, source revision f11768d): general Chronik instance reported tip 980123 but Agora endpoint returned HTTP 404. See debug/xec-asset-probe-v1.ts. It did not establish marketplace access.
- Second probe (04:05 UTC, source revision 2e0c5f6): exit 0, Agora-enabled native2 server reported tip 980124. Samples returned 10 fungible active-offer token IDs and 10 NFT group IDs; both lists indicated more pages. Genesis metadata was resolved for three of each. Fhenix (FHE, ALP) and SHIBA COIN (SHIBC, SLP) IDs match the first two entries in the user's Cashtab screenshot. See debug/xec-asset-probe-v2.ts. These are provider-reported token groups, not independently validated offers or full catalogs.
- Public reward distributor probe (04:07 UTC, source revision da8ebae): exit 0, 600 latest history transactions across 12 pages; 15 confirmed wholly distributor-funded batch transactions, 13,627 non-change non-token outputs totaling 183,129,936 XEC over the observed UTC dates November 30–December 16. The 585 excluded transactions were inbound or other/mixed funding. The sample does not prove all payments are rewards, complete day coverage, unique recipients or zero activity on absent days. See debug/xec-payout-probe-v1.ts. The public distributor was expressly identified by the operator; recipient addresses were not exported. A wallet-specific receive address is an additional local watch filter and must not be committed to public source.
- Eight focused offline unit tests passed (four asset and four payout); shell syntax checks passed. Whole application regression suite not run; no browser runtime or release change. No archive migration or service restart. All results returned using existing Chisel dispatcher and isolated Git publication.
- FileProxy's current provider allowlist does not yet contain XEC even though Blockchair's documented API has an eCash endpoint. Add keyed fallback separately if needed. No private key/config read or provider quota consumed by probes.

Next: implement the read-only shared asset directory and independent Marketplace presentation with native token ID and offer/transaction links, plus a distributor chart (full paginated history with deduplication and explicit coverage, distinguish ordinary/token dust). User wallet view should accept a local public receive address, never hard-code it in public Git, and compute confirmed address-specific flows as a separate filter. Keep the current dispatcher unchanged in ownership and don't start a recurring market scan until the scope and cadence are approved.
