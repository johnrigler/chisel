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
    node --check chisel.sign.js
    node --check chisel.identity.js
    node --check chisel.sign.backend.js
    node --check chisel.safety.js
    node --check chisel.ravencoin.js
    node --check chisel.digibyte.js
    node --check chisel.js
    node --check chisel.litecoin.js
    node --check chisel.networks.js
    node --check chisel.networks.ui.js
    node --check chisel.secp256k1.js
    node --check chisel.secp256k1.noble.js
    node --check chisel.portal.cache.js
    node --check chisel.portal.static-data.js
    node --check chisel.portal.discovery.js
    node --check chisel.portal.coverage.js
    node --check chisel.portal.payload.js
    node --check chisel.portal.notes.js
    node --check chisel.portal.note-function.js
    node --check tools/noteRunner/runner.js
    node --check chisel.portal.record.js
    node --check chisel.activity-monitor.js
    node --check chisel.portal.store.js
    node --check chisel.portal.view.js
    node --check chisel.interactions.js
    node --check chisel.interactions.ui.js
    node --check chisel.portal.queue.js
    node --check chisel.thunderwords.js
    node --check chisel.portal.js
    node --check chisel.evm.contracts.js
    node --check chisel.evm.write.js
    node --check chisel.evm.write.ui.js
    node --check tools/evmFactory/factory.js
    node --check tools/evmFactory/app.js
    node --check chisel.evm.chisel.js
    node --check chisel.record-preview.js
    node --check chisel.portal.publication.js
    node --check tools/recast/core.js
    node --check tools/recast/transcript.js
    node --check tools/recast/timing.js
    node --check tools/recast/storage.js
    node --check tools/recast/recast.js
    node --check tools/recast/render-source.js
    node --check app.js
    node --check chisel.stickers.js
    node --input-type=module --check < ctp500.js
    node --input-type=module --check < ctp500-ble.js
    node --input-type=module --check < ctp500-print.js
    node --input-type=module --check < tools/keyPrint/key-print.js
    node tests/check-inline-scripts.mjs tools/recorder/index.html tools/qrField/index.html records.html
    node tests/check-inline-scripts.mjs index.html evm.html qrScan.html
    ;;
  python)
    python3 -m py_compile tools/fileProxy/proxy.py tools/fileProxy/proxys.py tools/recast/render.py
    python3 -m unittest discover -s tests -p 'test_recast_audio.py' -v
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
