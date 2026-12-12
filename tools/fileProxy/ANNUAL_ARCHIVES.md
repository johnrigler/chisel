# Annual archive FileProxy migration (phase 1)

Chisel owns the archive backend. Mogwai's existing general-purpose FileProxy
and its private workspace roots remain unchanged until their consumers have
been audited. Do not copy the old Chisel proxy over the evolved Mogwai service.

## Local setup

This first stage is a standard-library Python read-only service in Chisel.
It does not replace the existing port 7799 service. It defaults to loopback
port 7800. The archive parent is configurable; the directory names match the
actual GitHub repository names (lowercase chisel_2019 through chisel_2027).

    python3 tools/fileProxy/annual_archives.py --self-test
    python3 tools/fileProxy/annual_archives.py --root "$HOME" --port 7800

Only the years present locally need to be cloned; missing years are reported.
For example, clone a single archive if it is not already present:

    git clone https://github.com/johnrigler/chisel_2019.git "$HOME/chisel_2019"

Each archive can publish its own catalog.sqlite3. The first adapter uses the
existing Mogwai filesystem catalog convention: files(path, bytes, mime).
Only paths under transactions/ are exposed by the search. This adapter searches
paths and file sizes, not decoded OP_RETURN text. No database is written or
merged. Existing catalogs must be checked for schema and public-data suitability
before publication. The actual annual DB files and their schema have not yet
been verified. Missing or incompatible catalogs are explicitly reported.

    curl 'http://127.0.0.1:7800/archives'
    curl 'http://127.0.0.1:7800/archives/search?year=2019&coin=bsv&min_size=100000'
    curl 'http://127.0.0.1:7800/archives/search?q=abcd&limit=20'

GET /archives/tx requires year, coin and a 64-hex txid. It looks in the
two-character prefix directory, the flat currency directory, and matching
catalog paths. Slug-only files and binary extraction are not implemented yet.

## Production cutover

After testing with real databases, place only this service's read-only routes
behind Apache, preserving the existing /fileproxy routes. If the existing
catch-all ProxyPass is used, the more specific mapping must precede it:

    ProxyPass        /fileproxy/archives http://127.0.0.1:7800/archives
    ProxyPassReverse /fileproxy/archives http://127.0.0.1:7800/archives

Review route limits, connection limits, and public data boundaries before
enabling the mapping. Do not expose the development Python HTTP server
directly to the network. Do not point it at private Mogwai roots.

The next stages are:

1. Inspect real annual catalogs and standardize a portable schema or adapters.
2. Add catalog creation/refresh to the Custodian/Curator workflow, and publish
   verified standalone SQLite snapshots per year. Checkpoint WAL and use
   SQLite backup for consistent snapshots; avoid committing live sidecars.
3. Make Chisel's existing frontend query these endpoints optionally, retaining
   its direct GitHub/IPFS and browser-side decoding paths.
4. Consolidate Chisel-specific legacy routes into the Chisel backend; audit
   Mogwai consumers before retiring the old runtime.
5. Add an archive lifecycle manifest (active, maturing, archived), checksum
   and immutable publication references. Use UTC ledger calendar years, not
   Daisy's ISO-week years. Frozen years can be corrected in subsequent snapshots.

This is a staged migration, not a production cutover. No existing frontend,
Mogwai service, database, or Apache configuration is altered by phase 1.
