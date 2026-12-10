#!/usr/bin/env bash
# Build the deployable Chisel contract with standalone Solidity, without Hardhat.
set -euo pipefail
cd "$(dirname "$0")"

verify_artifact() {
  python3 - <<'PY'
import hashlib, json
from pathlib import Path
source = Path("contracts/Chisel.sol").read_bytes()
artifact = json.loads(Path("contracts/compiled/Chisel.json").read_text())
assert artifact["sourceSha256"] == hashlib.sha256(source).hexdigest()
assert artifact["bytecodeSha256"] == hashlib.sha256(bytes.fromhex(artifact["bytecode"][2:])).hexdigest()
assert artifact["contractName"] == "Chisel"
assert isinstance(artifact["abi"], list) and artifact["abi"]
print("Verified compiled Chisel artifact matches source and creation hash")
PY
}

case "${1:-build}" in
  verify)
    verify_artifact
    ;;
  build|--check)
    compiler="${SOLC:-solc}"
    version="$("$compiler" --version)"
    if ! grep -Eq '0\.8\.30\+commit\.73712a01([.]|$)' <<< "$version"; then
      echo "Chisel requires Solidity 0.8.30+commit.73712a01; set SOLC to the standalone compiler." >&2
      exit 1
    fi
    if [[ "${1:-build}" == --check ]]; then
      SOLC="$compiler" python3 contracts/build-solidity.py --check
    else
      SOLC="$compiler" python3 contracts/build-solidity.py
    fi
    verify_artifact
    ;;
  *)
    echo "Usage: $0 [build|--check|verify]" >&2
    exit 2
    ;;
esac
