#!/usr/bin/env bash
# Local source of truth for the Chisel test suites. No GitHub or Hardhat required.
set -euo pipefail
cd "$(dirname "$0")"

case "${1:-all}" in
  core)
    files=()
    for file in tests/*.test.mjs; do
      case "${file##*/}" in
        evm-m64-integration.test.mjs|m64-ledger.test.mjs|m64-native6-polygon.test.mjs|m64-native6.test.mjs|m64.evm.test.mjs|m64.test.mjs)
          # Dormant compression research; retain historical tests, do not gate Chisel.
          ;;
        *) files+=("$file") ;;
      esac
    done
    node --test "${files[@]}"
    ;;
  syntax)
    node tests/check-vendor.mjs
    node tools/build-driver.mjs --check
    node --check js/chisel.sign.js
    node --check js/chisel.identity.js
    node --check js/chisel.identity-session.js
    node --check js/chisel.content-guard.js
    node --check js/chisel.wallet.js
    node --check js/chisel.identity.accounts.js
    node --check js/chisel.derivation.ui.js
    node --check js/chisel.sign.backend.js
    node --check js/chisel.safety.js
    node --check js/chisel.ravencoin.js
    node --check js/chisel.digibyte.js
    node --check js/chisel.js
    node --check js/chisel.litecoin.js
    node --check js/chisel.networks.js
    node --check js/chisel.bitcoin.js
    node --check js/chisel.bitcoin-view.js
    node --check js/chisel.bitcoin-pow.js
    node --check js/chisel.bitcoin-visibility.js
    node --check js/chisel.polygon-history.js
    node --check js/chisel.vocaroo.js
    node --check js/chisel.thunderwords.ui.js
    node --check js/chisel.networks.ui.js
    node --check js/chisel.secp256k1.js
    node --check js/chisel.secp256k1.noble.js
    node --check js/chisel.portal.cache.js
    node --check js/chisel.portal.static-data.js
    node --check js/chisel.portal.discovery.js
    node --check js/chisel.portal.coverage.js
    node --check js/chisel.portal.payload.js
    node --check js/chisel.portal.notes.js
    node --check js/chisel.portal.note-function.js
    node --check tools/noteRunner/runner.js
    node --check js/chisel.portal.record.js
    node --check js/chisel.activity-monitor.js
    node --check js/chisel.portal.store.js
    node --check js/chisel.portal.view.js
    node --check js/chisel.portal.gallery.js
    node --check js/chisel.quick-notes.js
    node --check js/chisel.interactions.js
    node --check js/chisel.interactions.ui.js
    node --check js/chisel.portal.queue.js
    node --check js/chisel.thunderwords.js
    node --check js/chisel.marketplace.js
    node --check js/chisel.ecosystem.js
    node --check js/chisel.portal.js
    node --check js/chisel.evm.contracts.js
    node --check js/chisel.evm.write.js
    node --check js/chisel.evm.write.ui.js
    node --check js/chisel.browser-wallets.js
    node --check js/chisel.browser-wallets.ui.js
    node --check js/chisel.polygon.send.js
    node --check tools/evmFactory/factory.js
    node --check tools/evmFactory/app.js
    node --check js/chisel.evm.chisel.js
    node --check js/chisel.record-preview.js
    node --check js/chisel.portal.publication.js
    node --check tools/recast/core.js
    node --check tools/recast/transcript.js
    node --check tools/recast/timing.js
    node --check tools/recast/storage.js
    node --check tools/recast/recast.js
    node --check tools/recast/render-source.js
    node --check js/app.js
    node --check js/chisel.stickers.js
    node --input-type=module --check < js/ctp500.js
    node --input-type=module --check < js/ctp500-ble.js
    node --input-type=module --check < js/ctp500-print.js
    node --input-type=module --check < tools/keyPrint/key-print.js
    node tests/check-inline-scripts.mjs tools/recorder/index.html tools/qrField/index.html records.html
    node tests/check-inline-scripts.mjs index.html evm.html qrScan.html identity.html
    ;;
  python)
    python3 -m py_compile tools/fileProxy/proxy.py tools/fileProxy/proxys.py tools/recast/render.py
    python3 -m unittest discover -s tests -p 'test_recast_audio.py' -v
    python3 -m unittest discover -s tests -p 'test_provider_address_scan.py' -v
    bash tests/test_debug_jobs.sh
    python3 -m unittest discover -s tools -p 'test_xec*.py' -v
    python3 -m unittest discover -s tests -p 'test_fileproxy_latency_probe.py' -v
    python3 -m unittest discover -s tests -p 'test_archive_v2_*.py' -v
    python3 -m unittest discover -s tests -p 'test_archive_reconcile_audit.py' -v
    python3 -m unittest discover -s tests -p 'test_archive_reconcile_publish.py' -v
    python3 -m unittest discover -s tests -p 'test_archive_reconcile_sync.py' -v
    ;;
  recast)
    node --test tests/recast-*.test.mjs
    node --check tools/recast/transcript.js
    node --check tools/recast/core.js
    node --check tools/recast/recast.js
    node --check tools/recast/render-source.js
    python3 -m py_compile tools/recast/render.py
    python3 -m unittest discover -s tests -p 'test_recast_audio.py' -v
    ;;
  parity)
    cd tools/secp256k1Migration
    npm test
    ;;
  all)
    status=0
    for group in core syntax python parity; do
      printf '\n=== %s ===\n' "$group"
      bash ./test.sh "$group" || status=1
    done
    exit "$status"
    ;;
  *)
    echo "Usage: $0 [all|core|syntax|python|recast|parity]" >&2
    exit 2
    ;;
esac
