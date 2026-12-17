Script started on 2026-12-17 07:07:04+00:00 [COMMAND="verdict=0; writer=0; python3 -B -I tools/archive_v2_2019_sealed_verdict.py --archive "$ARCHIVE_ROOT" --chisel "$CORE_REPO" --draft "$DRAFT_DIR" --sealed "$PRESERVED_DIR" || verdict=$?; python3 -B -I tools/archive_v2_2019_writer_proof.py --chisel "$CORE_REPO" --draft "$DRAFT_DIR" --state "$REHEARSAL_DIR" || writer=$?; test "$verdict" = 0 && test "$writer" = 0" <not executed on terminal>]
{"activationReady": false, "classified": 121, "counts": {"exact-reviewed-vendor-helper": 1, "identical-retained": 29, "known-vendored-builder": 1, "known-vendored-pages-and-release-tests": 1, "unknown-or-unique-untracked": 88, "unresolved-config": 1}, "draftCapabilities": {"nodeReleasePairTextPresent": false, "vendoredVerifier": true}, "knownSealedPagesCapabilities": {"nodeReleasePair": true, "vendoredVerifier": true}, "published": false, "recognized": 32, "status": "private-classification-complete", "unresolved": 89}
{"activationReady": false, "archiveIndexExactV2Steps": true, "derivedIndexIdempotent": true, "privatelyMaterializedFiles": 22737, "published": false, "sourceOrRemoteChanged": false, "status": "private-writer-proof", "weeklyMarkerNoop": true, "writerAllowlistRan": true}

Script done on 2026-12-17 07:07:39+00:00 [COMMAND_EXIT_CODE="0"]

CHISEL ARCHIVE STAGE EXIT CODE=0
