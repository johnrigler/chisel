# Main Thunderword address scanner

The Bitcoin Main Thunderword is `1111111111111111111114oLvT2` (P2PKH, zero HASH160). Address discovery is complementary to block Skulkers. BTC uses mempool.space confirmed address history and last-seen-TXID pagination. No private keys, node or FileProxy.

    python3 tools/thunderword_skulker.py --archive ~/mnt/chisel_2026 --limit 5
    bash debug/thunderword-local.sh ~/mnt/chisel_2026 backfill
    bash debug/thunderword-local.sh ~/mnt/chisel_2026 latest

The first command is read-only discovery. The recorded local commands write canonical raw JSON, catalog and checkpoint but do not commit or push. Use a clean, synchronized archive and coordinate with Actions. Run `python3 tools/archive_weekly.py ~/mnt/chisel_2026 --apply` before staging the changed data. Transcripts are under chisel/debug.

Confirmed transaction bytes are decoded locally, including witness; the stripped Bitcoin TXID and the zero-HASH160 output are verified. Provider block metadata is not independent proof of inclusion. Retains payments as well as OP_RETURN records. The cursor stops at a UTC year boundary; initialize the prior year with `--start-after <boundaryAfter>`. Do not confuse selected address history with full block coverage. No cursor advances beyond a failed record.

BSV and MVC use the same address but independent histories and wire rules. Their address-query adapters remain to be implemented and tested. MVC's documented recent-history endpoint is not sufficient to claim complete historical coverage.
