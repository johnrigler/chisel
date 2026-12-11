# Annual archive refresh

The same generator builds a static annual archive from a full local checkout or a blobless
 GitHub Actions clone. It does not commit, push, or mutate archive custody.

From a directory containing the Chisel and annual checkouts:

    python3 chisel/tools/archive_browse.py chisel_2026 chisel_2026-site johnrigler/chisel_2026
    python3 -m http.server 8000 --directory chisel_2026-site

For a standalone local/IPFS distribution including committed raw files:

    python3 chisel/tools/archive_browse.py \
    chisel_2026 chisel_2026-portable johnrigler/chisel_2026 --portable

Use a fresh output directory each time. Local mode reads exact sizes from local Git objects. GitHub Actions explicitly uses --remote-metadata, which reads sizes via GitHub without downloading raw blobs. No GitHub API is required for local generation. Portable mode copies clean committed data files; remote mode links to immutable GitHub revisions.

The generator writes summary.json beside every directory index. Counts cascade from children, exclude block.json and summary.json from payload totals, and count transaction files rather than asserting full ledger coverage. Existing block.json remains original evidence. JSON viewing and sorting are optional lightweight browser interactions. No application copy is required.

Future work: incremental regeneration, committed metadata as appropriate, block coverage receipts, queue-based reconstruction, and migration of other annual Pages workflows.
