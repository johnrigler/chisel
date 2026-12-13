# Main Thunderword address scanner

BTC Main Thunderword: `1111111111111111111114oLvT2` (P2PKH, zero HASH160). Address discovery complements the block Skulkers. It uses mempool.space confirmed address history and last-seen-TXID pagination. No private keys, node or FileProxy.

    python3 tools/thunderword_skulker.py ~/mnt/chisel_2026 --mode backfill --pages 1 --dry-run
    bash debug/thunderword-local.sh ~/mnt/chisel_2026 backfill
    bash debug/thunderword-local.sh ~/mnt/chisel_2026 head
    bash debug/thunderword-local.sh ~/mnt/chisel_2026 backfill --push

The first command is read-only discovery. The local runner writes canonical raw JSON, catalog, weekly shards and checkpoint. Push is opt-in; requires a clean synchronized checkout. Transcripts are under chisel/debug. The annual Actions workflow runs the same scanner.

The stripped Bitcoin TXID and exact zero-HASH160 output are checked from wire bytes, including witness transactions. Provider block metadata is not independent proof of inclusion. Retains payments as well as OP_RETURN records. The backfill cursor stops at a UTC year boundary; use the checkpoint's olderYearCursor with --start-after for the older archive. No full block coverage is claimed.

BSV and MVC have the same marker address but independent histories and wire rules. Their address-history adapters remain to be implemented and tested. MVC's documented recent-history endpoint is not sufficient for full historical coverage.
