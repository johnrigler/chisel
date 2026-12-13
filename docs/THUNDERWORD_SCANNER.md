# Address-driven Skulker
The Main Thunderword scanner complements block Skulkers. The first adapter is BTC
mainnet, querying confirmed history of `1111111111111111111114oLvT2` through
mempool.space, 25 transactions per page. It retains exact marker outputs,
including records without text, independently verifies the stripped transaction
ID, and preserves witness bytes. The provider supplies confirmed block metadata;
this is not independent proof of inclusion or complete block coverage.

Run from the core checkout:
```bash
python3 tests/test_thunderword_skulker.py -v
python3 tools/thunderword_skulker.py ~/mnt/chisel_2026 --dry-run
python3 tools/thunderword_skulker.py ~/mnt/chisel_2026 --mode backfill
python3 tools/thunderword_skulker.py ~/mnt/chisel_2026 --mode head
python3 tools/archive_weekly.py ~/mnt/chisel_2026 --apply
```
Review and commit only archive changes. Do not run two writers in one checkout.
Backfill proceeds newest to oldest, stopping at a calendar-year boundary;
the checkpoint records the last cursor before the next year. Initialize a new
older-year archive with `--start-after TXID` from that boundary. Head mode
resumes a bounded catch-up pass independently. Each page is replayable; the
checkpoint is written after custody and catalog. No full block inventories are
created by this address source. No mempool transactions are archived.

BSV and MVC use the same canonical marker but need separately verified history
pagination and raw transaction adapters. MVC's existing block Skulker remains
independent. Do not substitute BTC history for either chain.
