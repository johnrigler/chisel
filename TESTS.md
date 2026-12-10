# Local development and tests

GitHub Actions is a runner and distribution adapter, not a prerequisite for
Chisel. Browser runtime remains static HTML/JavaScript and vendored libraries.
No Hardhat installation is needed for the required local tests or Chisel
contract build. Node is a development tool, not a browser runtime dependency.

## Requirements and commands

- Bash, Node.js 24, and Python 3 for the main tests.
- npm for the existing Noble/elliptic parity harness only. From the repository
  root, install its locked development dependency:
  `(cd tools/secp256k1Migration && npm ci --ignore-scripts --no-audit --no-fund)`.
- Standalone Solidity 0.8.30 (commit 73712a01) to compile Chisel. Install native
  solc for your platform, or install just solc-js (without Hardhat):
  `npm install --prefix "$HOME/.local/chisel-solc" --ignore-scripts --no-audit --no-fund solc@0.8.30`.
  Set SOLC to the absolute path of that installation's node_modules/.bin/solcjs
  if using solc-js. npm downloads require connectivity; cached dependencies
  and installed tools can be used locally thereafter.

```bash
./test.sh             # core, syntax, Python and parity; reports all groups
./test.sh core        # active Node regression tests (excluding dormant M64)
./test.sh syntax      # vendor, generated driver, JS and inline script checks
./test.sh python      # FileProxy/Recast Python compilation and audio tests
./test.sh recast      # focused transcript/provenance/renderer checks
./test.sh parity      # Noble vs vendored elliptic signing parity
./build.sh            # compile contracts/Chisel.sol to contracts/compiled/Chisel.json
./build.sh --check    # compare exact artifact with the same compiler build
./build.sh verify     # verify recorded source and creation-bytecode hashes
```

Native solc and solc-js have different compiler provenance strings; use the
same compiler distribution for an exact JSON --check. The Solidity settings
are defined in contracts/build-solidity.py. Other Solidity sources can be
compiled directly with that Python script and the same standalone compiler.
No command deploys a contract or sends a transaction.

## Required automated gates

| Group | Purpose | Blocks automatic Chisel contract artifact publication |
| --- | --- | --- |
| core | Protocol, crypto, safety, and browser behavior regression suite | Yes |
| syntax | Vendor integrity, generated assets, browser script syntax | Yes |
| python | FileProxy/Recast Python validation | Yes |
| parity | Cryptographic migration comparison | Yes |
| standalone-solc | Compile with pinned Solidity and verify hashes | Yes |
| recast | Focused local transcript and rendering checks (covered by core/syntax/Python in CI) | No separate job |
| M64 compression / Hardhat | Dormant research, historical fixtures | Not run |

The active core suite remains required, including existing failing tests.
Do not silence a failed assertion or reclassify security-sensitive tests just
to make CI green. A fixture error is not proof of a production bug, but must
be investigated. Standalone compilation is not equivalent to contract
execution testing. Changes to active contract semantics need appropriate
execution verification independent of dormant M64 tooling.

## Dormant M64 compression research

The general-purpose M64 compression work is frozen. Its source, contracts,
test files and old Hardhat workspace remain intact for historical recovery.
No routine testing, compilation, dependency upgrades or automated Hardhat
workflow is required. The excluded files are explicitly listed in test.sh:

- `tests/evm-m64-integration.test.mjs`
- `tests/m64-ledger.test.mjs`
- `tests/m64-native6-polygon.test.mjs`
- `tests/m64-native6.test.mjs`
- `tests/m64.evm.test.mjs`
- `tests/m64.test.mjs`

The archived assertions may refer to old CI layouts and are not guaranteed to
pass. Revisit them only when M64 research is explicitly resumed.

The deployed SVG icon dictionary, static artifact integrity, generic EVM
factory and ABI handling, and shared transaction/signing checks remain
supported. Do not infer dormancy merely from a directory name or an M64
fixture used to exercise generic functionality.

## Distribution

Run the tests and build locally, review the changes and commit the generated
artifact with its source when appropriate. Serve the static project using
any HTTP server, or distribute it through IPFS or GitHub Pages. GitHub's
automated artifact publisher runs after the same local test/build commands
pass on main; it is optional and is not needed to create the artifact.
A green test run alone does not prove a hosted deployment or live ledger state.
