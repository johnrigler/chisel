# Restore independent discovery

The initial annual SQLite UTXO page is limited to 100 records, across currencies. Searching an annual database does not establish that all its curated discovery records were loaded. Restore the configured 2026 static discovery manifest alongside bounded SQLite pages, retaining the existing deduplication and rich metadata merge. This can increase startup metadata downloads and rendering relative to 2.10.8; the next performance work must preserve discovery coverage. No archive contents, FileProxy code, authentication or transaction signing changes.
