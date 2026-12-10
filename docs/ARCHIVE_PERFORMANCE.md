# Archive performance pilot

Main Chisel 2.9.89 adds numeric, local-only JSON read/parse/decoded-byte metrics to the existing Portal Diagnostic Trace and debug JSON export. Open the trace and clear it before timing a fresh reload. Existing request, render, thumbnail and cache metrics remain available. Decoded bytes are not compressed wire bytes; cache hits are not counted as new downloads.

The standalone [archive performance probe](../archive-performance.html) compares the full annual catalog and a selected weekly shard directly from GitHub, independently of FileProxy. It does not require any archive Pages rebuild.

Generate the optional indexes after pulling the annual repository:

    python3 tools/archive_weekly.py ~/mnt/chisel_2026
    python3 tests/test_archive_weekly.py
    python3 tools/archive_weekly.py ~/mnt/chisel_2026 --apply

Review and commit only derived files:

    git -C ~/mnt/chisel_2026 add data/weekly.manifest.json data/index/weekly/
    git -C ~/mnt/chisel_2026 diff --cached --stat
    git -C ~/mnt/chisel_2026 commit -m 'Publish weekly catalog snapshot'
    git -C ~/mnt/chisel_2026 push origin main

The catalog uses UTC calendar-year custody with ISO week-year labels, then currency (or all), then pages of at most 250 rows and a target of 256 KiB decoded JSON. An individually oversized row is preserved on its own page. Full annual index and ordinary manifest are unchanged. Immutable content-derived page names support readers of older manifests; obsolete shards are not automatically removed. The separate weekly manifest records the source SHA-256, size, coverage and page hashes. A new Skulker push can make this optional snapshot stale; rerun the generator after pulling and check the snapshot against the current source. No scheduled ingestion change or automatic weekly refresh is part of the pilot.

Chisel 2.9.90 selects the first weekly all-currency page when an enabled annual archive is selected. The picker imports a selected week/currency/page or the next all-currency page. Imported rows remain in the normal Portal and use its existing display pagination, filters and record renderer. The picker reports snapshot coverage and compares the ordinary manifest's current record count without fetching the full index. Equal counts do not prove equal content. Load full current index to retrieve the ordinary archive catalog, including additions since the weekly snapshot. Direct record links and searches already present at archive selection use the ordinary full catalog. Searches entered after loading a partial snapshot cover loaded rows only. Missing or invalid weekly snapshots fall back to the ordinary manifest. Only 2026 is enabled initially. An annual reader must be locally republished with the new approved core and weeklyArchiveYear/weeklyArchiveYears config before it uses this feature. The Skulker and ordinary manifest remain unchanged.

