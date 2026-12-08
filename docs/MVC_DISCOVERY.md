# MVC / SPACE discovery

User-confirmed API tests on 2026-12-08 established mainnet status, historical metadata, ordered block TXIDs and raw transaction hex. Block 100000 is in 2024; do not import its fixture into 2026.

    python3 tests/test_mvc_skulker.py -v
    python3 tools/mvc_skulker.py --blocks 100
    python3 tools/mvc_skulker.py --blocks 100 --archives ~/mnt

First command runs offline tests; second is dry-run; third writes selected transactions to existing annual checkouts. Start with --blocks 1 if measuring throughput. Use --start 1 --direction forward for earliest history or explicit heights to resume. No spending, background service, Git push or index rebuild is performed.

Canonical path: data/transactions/mvc/<height>/<first-byte>/<txid>.json, UTC block year. Preserve exact raw hex and normalized vin/vout in BSV-compatible shape. Selection heuristics: >=1000 bytes by default, null-data outputs, possible protocol marker pushes in either script. --all preserves all verified transactions. Not a complete MetaID parser. Count, Merkle and TXID checks fail closed; a final block hash check reduces reorg risk, not full chain consensus validation. No overwrites.

MVC version >=10 uses hierarchical MetaTXID: https://github.com/mvc-labs/microvisionchain/blob/master/src/hash.h (TxSerializeHash). Legacy versions use SHA256d. The v10 test is synthetic; live v10 and large-block enumeration remain to be verified.

The BSV scanner lives in Mogwai (tools/bsv_indexer.py); this initial adapter is standalone, with compatible archival shape, not a shared daemon. MVC portal registry and manifest/catalog generation still require integration. Keep annual SQLite databases out of Git.

Block 202173 reported 36 transactions but default enumeration returned 10. The scanner now probes page/pageIndex/pageNo/offset query conventions, rejects duplicate/overlapping pages, and accepts only the reported full count in Merkle-verified order. Live pagination parameter remains to be confirmed.

Pagination correction: upstream [controller](https://github.com/mvc-labs/mvc-assets-indexer/blob/main/src/routes/default/default.controller.ts) and [service](https://github.com/mvc-labs/mvc-assets-indexer/blob/main/src/routes/default/default.service.ts) specify `cursor` (zero-based offset) and `size` (limit). The scanner uses explicit bounded pages and verifies the entire Merkle root. The prior speculative parameter probes have been removed. Live deployment behavior still needs confirmation.
