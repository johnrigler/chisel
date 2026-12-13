# Main Thunderword address scanner

BTC Main Thunderword: `1111111111111111111114oLvT2` (P2PKH, zero HASH160). Address discovery complements the block Skulkers. It uses mempool.space confirmed address history and last-seen-TXID pagination. No private keys, node or FileProxy.

    python3 tools/thunderword_skulker.py ~/mnt/chisel_2026 --mode backfill --pages 1 --dry-run
    bash debug/thunderword-local.sh ~/mnt/chisel_2026 backfill
    bash debug/thunderword-local.sh ~/mnt/chisel_2026 head
    bash debug/thunderword-local.sh ~/mnt/chisel_2026 backfill --push

The first command is read-only discovery. The local runner writes canonical raw JSON, catalog, weekly shards and checkpoint. Push is opt-in; requires a clean synchronized checkout. Transcripts are under chisel/debug. The annual Actions workflow runs the same scanner.

The stripped Bitcoin TXID and exact zero-HASH160 output are checked from wire bytes, including witness transactions. Provider block metadata is not independent proof of inclusion. Retains payments as well as OP_RETURN records. The backfill cursor stops at a UTC year boundary; use the checkpoint's olderYearCursor with --start-after for the older archive. No full block coverage is claimed.

BSV and MVC have the same marker address but independent histories and wire rules. Their address-history adapters remain to be implemented and tested. MVC's documented recent-history endpoint is not sufficient for full historical coverage.

## ZERO portal facet and participant trails

`thunderword:zero` (also the ZERO button) searches loaded BTC, BSV and MVC
catalogs for the exact native P2PKH zero-HASH160 output or a scanner catalog
summary when raw outputs are not loaded. The content-only filter does not hide
these matches. Existing source and year filters still apply. Record exploration
offers a same-ledger ZERO facet and a cross-ledger portal link. A mention in text,
an arbitrary token script, or an EVM transfer is not a native ZERO match.

ZERO is the subject marker; reported input addresses, other output addresses
and unverified signing metadata are distinct possible participant trails.
No automatic recursive participant harvesting is introduced. MVC raw records
may contain scripts without decoded addresses or previous outputs; do not
invent sender identities from missing data.

Next: extend the existing address Skulker with verified independent BSV and
MVC history adapters and a bounded checkpoint per chain/year. Then add
protocol-specific token owner / burn events, distinguishing observed marker
transfers from verified supply effects. Keep both in the annual archives,
deduplicated by chain and transaction ID. Report native history coverage and
token-index coverage separately. XEC CashAddr, other UTXO encodings and
Polygon token zero-address events require their own explicit adapters.
