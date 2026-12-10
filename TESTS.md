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
./test.sh core        # all Node regression tests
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
| recast | Focused transcript and rendering checks (also covered by core/Python) | No separate gate |
| Hardhat | Contract execution, M64 demo, compiler comparison | No; manual only |

The full core suite is still required, including existing failing tests.
Do not silence a failed assertion or reclassify security-sensitive tests just
to make CI green. A fixture error is not proof of a production bug, but must
be investigated. Standalone compilation is not equivalent to contract
execution testing; run the optional Hardhat checks before changes to contract
semantics until a standalone execution-test harness exists.

## Optional Hardhat comparison

The old M64 workspace is retained for historical comparison and execution
tests. It is not installed by the default CI pipeline. To run it deliberately:

```bash
cd tools/m64Artifact
npm install --no-audit --no-fund
npm run compile
npm run compile:standalone
npm test
npm run demo
node scripts/verify-bytecode.mjs
```

The GitHub workflow "Optional Hardhat contract comparison" can also be run
manually. It cannot write to main or gate the standard publication job.

## Distribution

Run the tests and build locally, review the changes and commit the generated
artifact with its source when appropriate. Serve the static project using
any HTTP server, or distribute it through IPFS or GitHub Pages. GitHub's
automated artifact publisher runs after the same local test/build commands
pass on main; it is optional and is not needed to create the artifact.
A green test run alone does not prove a hosted deployment or live ledger state.
