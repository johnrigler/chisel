Script started on 2026-12-17 07:27:35+00:00 [COMMAND="a=0; b=0; python3 -B -I tools/archive_v2_2019_residual_three.py --old-draft "$DRAFT_DIR" --sealed "$PRESERVED_DIR" --chisel "$CORE_REPO" || a=$?; python3 -B -I tools/archive_v2_2019_host_byte_parity.py --old-draft "$DRAFT_DIR" --draft "$NEW_DRAFT" --chisel "$CORE_REPO" || b=$?; test "$a" = 0 && test "$b" = 0" <not executed on terminal>]
{"activationReady": false, "categoryCounts": {"archive-custody-or-index": 1, "archive-package": 1, "unresolved-symlink": 1}, "classified": 3, "published": false, "status": "three-residuals-classified", "stillRequiresDisposition": 3}
{"activationReady": false, "nodeCohortFiles": 10, "nodeCohortSha256": "85547923bf84ec7f7873b4bb45be453988ceae23416ada690a49549ae8210bd4", "nodeRunOnHost": false, "pagesOnlyDelta": true, "productionPagesNode24Retained": true, "productionPagesRunObserved": false, "published": false, "status": "private-host-vendor-byte-proof", "tree": "7f74671575e716e965827b03428278f2c29b31e7", "verifiedVendorFiles": 132, "wholeVendorExact": true}

Script done on 2026-12-17 07:28:29+00:00 [COMMAND_EXIT_CODE="0"]

CHISEL ARCHIVE STAGE EXIT CODE=0
