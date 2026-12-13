Script started on 2026-12-13 23:53:27+00:00 [COMMAND="bash /mnt/volume_sfo3_03/chisel/debug/health-check.sh --record" TERM="xterm-256color" TTY="/dev/pts/7" COLUMNS="100" LINES="50"]
Chisel health check: 2026-12-13T23:53:27+00:00
Core revision: 7ae0b83c97d3d70474f8cbfe9b843d0ecaabb3b6
Node: v20.16.0
Python: Python 3.12.7

=== FileProxy checkout and running endpoints ===
FileProxy revision: 043bf35e05f740c97340bf240887a335f57fc420
FileProxy checkout version: 1.0.0
http://127.0.0.1:47799/ping
Unavailable: URLError 
http://127.0.0.1:47799/v1/health
Unavailable: URLError 
https://rigler.org/fileproxy/ping
Unavailable: HTTPError 503
https://rigler.org/fileproxy/v1/health
Unavailable: HTTPError 503

Data root comparison:
{"path": "/mnt/volume_sfo3_03/fileProxy/data", "resolved": "/mnt/volume_sfo3_03/fileProxy/data", "device": 2048, "inode": 1638650, "transactions": false, "index": true}
{"path": "/mnt/volume_sfo3_03/chisel_data", "resolved": "/mnt/volume_sfo3_03/chisel_data", "device": 2048, "inode": 3801089, "transactions": true, "index": true}

=== FileProxy listener ===
State     Recv-Q     Send-Q          Local Address:Port           Peer Address:Port     Process     

=== Worker process counts ===
mvc_skulker: 0
bsv_skulker: 0
mvc_ingest: 0
bsv_forward: 0
run_mvc_local: 0
run_bsv_local: 0
thunderword_scan: 0
run_thunderword_local: 0

=== Core regression tests ===
[32m✔ Portal status travels through the existing observer to the top panel as actual text [90m(33.057264ms)[39m[39m
[32m✔ idle changes the activity badge while keeping the last meaningful Portal message [90m(4.130991ms)[39m[39m
[32m✔ Portal errors display their actual reason and background status respects a latched error [90m(3.356385ms)[39m[39m
[32m✔ weekly catalog orders all-currency pages newest first, then optional coin pages [90m(17.781432ms)[39m[39m
[32m✔ weekly catalog rejects malformed paths, counts and out-of-year manifests [90m(1.16997ms)[39m[39m
[32m✔ weekly catalog accepts an empty snapshot but never a false total [90m(0.621333ms)[39m[39m
[31m✖ Bitcoin readable marker preserves one leading 1 and exact P2PKH payload [90m(41.865105ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  + actual - expected
  
  + 'DDDDDDDDDDDDDDDDDDDDDDDDDDDDXqLcYY'
  - 'DDDDDDDDDDDDDDDDDDDDDDDDDDDD5SVJPi'
                                 ^
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/bitcoin-chain-context.test.mjs:16:10[90m)[39m
  [90m    at async Test.run (node:internal/test_runner/test:790:9)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m {
    generatedMessage: [33mtrue[39m,
    code: [32m'ERR_ASSERTION'[39m,
    actual: [32m'DDDDDDDDDDDDDDDDDDDDDDDDDDDDXqLcYY'[39m,
    expected: [32m'DDDDDDDDDDDDDDDDDDDDDDDDDDDD5SVJPi'[39m,
    operator: [32m'strictEqual'[39m
  }

[32m✔ locked public identity cannot silently use another address [90m(11.005982ms)[39m[39m
[32m✔ BTC marker decodes to version zero and zero HASH160, with chain-isolated indexes [90m(65.756265ms)[39m[39m
[32m✔ Bitcoin uses verified legacy outputs and preserves audited fee [90m(117.015205ms)[39m[39m
[32m✔ only confirmed UTXOs enter the writer; it never contacts another chain [90m(82.303208ms)[39m[39m
[32m✔ address evidence combines roles without asserting ownership [90m(5.606061ms)[39m[39m
[32m✔ address facet is case-sensitive and limited to the current ledger [90m(7.495148ms)[39m[39m
[32m✔ ZERO is exact native output evidence, independent of text and ledger [90m(2.802671ms)[39m[39m
[32m✔ application, collection and parent facets isolate same-chain records [90m(20.262425ms)[39m[39m
[32m✔ Bitcom B label preserves original protocol key and address [90m(8.188697ms)[39m[39m
[32m✔ the square covers every height once, from oldest at the top left to newest at the bottom right [90m(6.06415ms)[39m[39m
[32m✔ a visited subset is shaded separately from a fully complete square, partial work and errors [90m(27.806339ms)[39m[39m
[32m✔ reader travel never paints unreported blocks green [90m(1.388574ms)[39m[39m
[32m✔ early and recent readers stay distinct while the historical cursor remains available as saved detail [90m(3.082299ms)[39m[39m
[32m✔ stopped or stale reports cannot make readers appear to be running [90m(2.090987ms)[39m[39m
[32m✔ a live tip extends the whole-ledger denominator without inventing new scanned sections [90m(22.430968ms)[39m[39m
[32m✔ missing or invalid reader positions are not converted to block zero [90m(1.599931ms)[39m[39m
[32m✔ large exports are binned without exceeding JavaScript argument limits [90m(420.388175ms)[39m[39m
[32m✔ Apollo cursors have distinct markers and split when sharing a map cell [90m(1.72394ms)[39m[39m
[32m✔ recent discoveries use unique valid BSV IDs and preserve scanner discovery order [90m(1.873673ms)[39m[39m
[32m✔ the live historical sample preserves coverage, candidate ordering and original data scripts [90m(140.221503ms)[39m[39m
[32m✔ BSV identity stays separate from Bitcoin while duplicate BSV feed rows merge [90m(12.409824ms)[39m[39m
[32m✔ discovery feeds load even when the general mirror succeeds and use their own raw paths [90m(41.234752ms)[39m[39m
[32m✔ preview labels preserve incomplete payloads and partial block coverage [90m(17.667641ms)[39m[39m
[32m✔ BSV records have navigable URLs, note paths and activity identities [90m(7.273957ms)[39m[39m
[32m✔ coverage notes render as text, including provider errors and partial rows [90m(5.272044ms)[39m[39m
[32m✔ the Alice anchor preserves a hash-checked native transaction without adding block coverage [90m(80.387017ms)[39m[39m
[32m✔ coverage describes both cursor directions and saved daemon heartbeat as text [90m(9.283731ms)[39m[39m
[32m✔ external destinations use inscription output and recognized mint application [90m(4.110977ms)[39m[39m
[32m✔ inline image error is copyable and survives rebuilding the expanded record [90m(45.559268ms)[39m[39m
[32m✔ encrypted wrapper preserves exact envelope and summarizes only metadata [90m(184.569218ms)[39m[39m
[32m✔ portal does not insert encrypted raw transaction JSON into the document [90m(12.799345ms)[39m[39m
[32m✔ B files preserve push boundaries, declared metadata and truncated image signatures [90m(15.865679ms)[39m[39m
[32m✔ full output fetch uses the exact network/output and rejects mismatched cached bytes [90m(6.070209ms)[39m[39m
[32m✔ bundled image search finds seven actual B files and keeps chain and block scope [90m(1968.957729ms)[39m[39m
[32m✔ record controls, search results and file buttons retain node identity during refresh [90m(39.034766ms)[39m[39m
[32m✔ loading an image retains its button and image node across record refreshes [90m(15.189773ms)[39m[39m
[32m✔ Zoide transaction exact script prefix and MAP output [90m(12.110092ms)[39m[39m
[32m✔ complete GLB metadata and closing envelope [90m(4.527604ms)[39m[39m
[32m✔ archived parent has correct hash and MAP application [90m(30.795773ms)[39m[39m
[32m✔ BSV thumbnails resize decoded images, retrieve incomplete bytes and revoke source URLs [90m(17.839778ms)[39m[39m
[32m✔ BSV thumbnails participate in collapsed feed rendering and display invalidation [90m(1.54933ms)[39m[39m
[32m✔ persistent thumbnail keys separate BSV networks and cache only small PNG previews [90m(2.938898ms)[39m[39m
[32m✔ the visible thumbnail scheduler reads the persistent cache before hydrating transaction data [90m(0.751742ms)[39m[39m
[32m✔ shared thumbnail inventory is checked before raw recovery and contribution is opt-in [90m(0.648826ms)[39m[39m
[32m✔ Twetch compound post and truncated PNG prefix [90m(20.746447ms)[39m[39m
BSV output roundtrip and Send registry checks passed
[32m✔ /mnt/volume_sfo3_03/chisel/tests/bsv-write.test.mjs [90m(1309.95376ms)[39m[39m
[32m✔ CertLedger handoff reconstructs the fixed tags and 71-byte ASCII without trusting imported outputs [90m(7.613313ms)[39m[39m
[32m✔ the existing Send artifact loader accepts the CertLedger plan, replaces recipients and leaves signing to review [90m(14.821829ms)[39m[39m
[32m✔ CertLedger review refreshes a changed URL fragment instead of retaining an earlier digest [90m(10.014001ms)[39m[39m
[32m✔ the contract factory can load the canonical Chisel artifact from the repository [90m(3.074195ms)[39m[39m
[32m✔ native solc build writes a deterministic, checked, cross-chain artifact [90m(1175.340726ms)[39m[39m
[32m✔ the existing deployment engine accepts that manifest and preserves chain selection [90m(23.138673ms)[39m[39m
[32m✔ Thunderword formatting stays entirely in JavaScript and is round-trip safe [90m(4.593369ms)[39m[39m
[32m✔ composite call supports all sections or any omitted section [90m(1.718714ms)[39m[39m
[32m✔ best-effort allows zero addresses, zero amounts, and deliberate underfunding [90m(2.428538ms)[39m[39m
[32m✔ checked transfers validate recipients and exactly funded native value [90m(0.923234ms)[39m[39m
[32m✔ JavaScript rejects malformed calldata and money fields before wallet interaction [90m(0.926712ms)[39m[39m
[32m✔ adapter emits a reviewed-call payload, never sends or hardcodes a deployment [90m(0.990802ms)[39m[39m
[32m✔ Solidity exposes the optional operations and limits spending to msg.value [90m(17.573739ms)[39m[39m
[32m✔ shared parser uses real OP_RETURN bytes; Node and browser agree [90m(269.657625ms)[39m[39m
[32m✔ thumbnail candidate comes from the BSV media parser [90m(2.813748ms)[39m[39m
[32m✔ Bitcom text uses actual payload rather than protocol fields [90m(4.603824ms)[39m[39m
[32m✔ partial UTF-8 text keeps its valid prefix and does not affect the next file [90m(1.283216ms)[39m[39m
[32m✔ MVC MetaID public payload uses shared decoder and Node parity [90m(244.733846ms)[39m[39m
[32m✔ MVC MetaID 1.0.0 recognizes JSON and JPEG without accepting unknown or encrypted versions [90m(9.983456ms)[39m[39m
[32m✔ observed MVC SimpleNote 1.0.1 envelope preserves native JSON and version [90m(2.88742ms)[39m[39m
[32m✔ Bitcom B and MetaID recognition is independent of ledger [90m(9.637198ms)[39m[39m
[32m✔ Commons SHA-256 handoff preserves complete hash and correct transport [90m(4.097689ms)[39m[39m
[32m✔ input normalization and invalid data rejection [90m(1.085638ms)[39m[39m
[32m✔ closed previews bound prose but retain complete multiline source [90m(7.231773ms)[39m[39m
[32m✔ bare and JSON-carried base64 raster images are recognized without a protocol marker [90m(4.51109ms)[39m[39m
[32m✔ headings collapse whitespace and never exceed 120 characters [90m(2.542478ms)[39m[39m
[32m✔ BLE connection is reused for successive jobs with the verified packet pacing [90m(17.346925ms)[39m[39m
[32m✔ Serial chooser is reused and each job releases its writer and port [90m(6.243286ms)[39m[39m
[32m✔ Serial failure reports accepted bytes, closes cleanly, and never retries [90m(3.348832ms)[39m[39m
[32m✔ overlapping Serial jobs are rejected without opening another writer [90m(3.053205ms)[39m[39m
[32m✔ a print session keeps the visible screen awake and removes its leave guard when finished [90m(3.936566ms)[39m[39m
[32m✔ a wake lock arriving after a print finishes is released instead of leaking [90m(2.700093ms)[39m[39m
[32m✔ wake-lock denial does not reject the print session [90m(6.323576ms)[39m[39m
[32m✔ published Bitcoin derivation vectors and alternate encodings [90m(388.163159ms)[39m[39m
[32m✔ finds hardened account and change branch, including nonstandard purpose [90m(213.003079ms)[39m[39m
[32m✔ rejects checksum errors and oversized ranges; supports cancellation [90m(37.589843ms)[39m[39m
[32m✔ failed pictures retain their actual resource URL without reporting a JavaScript failure [90m(62.332251ms)[39m[39m
[32m✔ a script resource failure names the asset and remains an error [90m(10.829491ms)[39m[39m
[32m✔ stylesheets remain errors while optional icons and media remain resource warnings [90m(29.374925ms)[39m[39m
[32m✔ real runtime errors retain their source, location and stack [90m(14.445492ms)[39m[39m
[32m✔ opaque runtime errors do not invent a failed script resource [90m(12.559734ms)[39m[39m
[32m✔ failed inline image payloads are not copied into activity or debug output [90m(7.11ms)[39m[39m
[32m✔ actual messages and stack traces survive export while credentials, query values and key material do not [90m(7.684682ms)[39m[39m
[32m✔ promise rejections retain the reason and stack instead of only the Error type [90m(7.197951ms)[39m[39m
[32m✔ snapshot distinguishes entered and configured ports and Send currency from the Portal account [90m(6.508518ms)[39m[39m
[32m✔ requests to explicit 7799 and 47799 endpoints are preserved and failures record the exact port and status [90m(90.815381ms)[39m[39m
[32m✔ network failures and malformed JSON preserve their actual causes [90m(43.134084ms)[39m[39m
[32m✔ POST failures log request metadata without persisting the posted transaction [90m(9.04118ms)[39m[39m
[32m✔ diagnostics exceptions cannot change successful requests or hide the original failure [90m(20.249996ms)[39m[39m
file:///mnt/volume_sfo3_03/chisel/tests/ecash-etch.test.mjs:4
import { Ecc, Script, Tx, UnsignedTx, ALL_BIP143, sha256d, toHex } from '../vendor/ecash-sdk-4.14.4.js';
                                      ^^^^^^^^^^
SyntaxError: Named export 'ALL_BIP143' not found. The requested module '../vendor/ecash-sdk-4.14.4.js' is a CommonJS module, which may not support all module.exports as named exports.
CommonJS modules can always be imported via the default export, for example using:

import pkg from '../vendor/ecash-sdk-4.14.4.js';
const { Ecc, Script, Tx, UnsignedTx, ALL_BIP143, sha256d, toHex } = pkg;

[90m    at ModuleJob._instantiate (node:internal/modules/esm/module_job:134:21)[39m
[90m    at async ModuleJob.run (node:internal/modules/esm/module_job:217:5)[39m
[90m    at async ModuleLoader.import (node:internal/modules/esm/loader:316:24)[39m
[90m    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:123:5)[39m

Node.js v20.16.0
[31m✖ /mnt/volume_sfo3_03/chisel/tests/ecash-etch.test.mjs [90m(312.211162ms)[39m[39m
  [32m'test failed'[39m

[32m✔ deployer-supplied Chisel address is registered separately from Gomez and Jethro [90m(4.315783ms)[39m[39m
[32m✔ Chisel allowlist encodes every supported method with exact native value [90m(6.727651ms)[39m[39m
[32m✔ Chisel rejects invalid payment, log and artifact input before wallet interaction [90m(2.434749ms)[39m[39m
[32m✔ Chisel wallet simulation keeps payment value and sends only after explicit submit [90m(8.703747ms)[39m[39m
[32m✔ Chisel review blocks missing code, wrong chain, and reverted simulation [90m(3.345774ms)[39m[39m
[32m✔ original Gomez transaction inputs recover ASCII and HTML despite generic saved metadata [90m(18.224883ms)[39m[39m
[32m✔ legacy Gomez UTF-8 image repairs to the original 300 by 164 PNG bytes [90m(99.546912ms)[39m[39m
[32m✔ receiver word padding, Unicode and uint256 amounts are preserved without numeric rounding [90m(20.06338ms)[39m[39m
[32m✔ known selectors validate dynamic offsets, lengths and address padding; unknown inputs stay unknown [90m(8.75128ms)[39m[39m
[32m✔ the existing Jethro two-string ABI also decodes without a wallet library in the reader [90m(3.111683ms)[39m[39m
[32m✔ SVG icon seed and plan match exactly [90m(48.832993ms)[39m[39m
[32m✔ EVM factory exposes the SVG preset and after-deployment warning [90m(1.444745ms)[39m[39m
[32m✔ accepts minimal artifact and solc Standard JSON, rejects unlinked bytecode [90m(4.772978ms)[39m[39m
[32m✔ rejects an artifact with a mismatched declared creation hash [90m(19.956621ms)[39m[39m
[32m✔ enforces chain selection, no implicit connect and rejects missing constructor args [90m(4.584714ms)[39m[39m
[32m✔ review does not send; sender and network are revalidated before sending [90m(4.207311ms)[39m[39m
[32m✔ receipt distinguishes pending, failed and mined with exact runtime match [90m(4.009993ms)[39m[39m
[32m✔ switches injected provider with hex chain ID and skips request when already selected [90m(3.793578ms)[39m[39m
[32m✔ handles rejected, unknown, and ineffective chain-switch requests [90m(2.14536ms)[39m[39m
[32m✔ ABI encodes dynamic strings with correct head-relative offsets [90m(2.601995ms)[39m[39m
[32m✔ M64 constructor encodes all eight values and primary/secondary byte arrays [90m(25.456461ms)[39m[39m
[32m✔ constructor validation rejects bad hex, unsigned range and wrong counts before gas estimation [90m(5.113109ms)[39m[39m
[32m✔ supports fixed arrays, nested dynamic tuples, bool, address, signed ints, fixed bytes [90m(1.586755ms)[39m[39m
[32m✔ rejects ABI-encoded initcode beyond EIP-3860 bound [90m(1.12581ms)[39m[39m
[32m✔ runtime comparison honors only Solidity compiler-declared immutable locations [90m(0.809769ms)[39m[39m
[32m✔ Solidity Standard JSON immutableReferences propagate to reviewed artifacts and receipts [90m(8.645654ms)[39m[39m
[32m✔ read-only M64 inspector validates language, counts and snapshot digests without signing [90m(6.258138ms)[39m[39m
[32m✔ WIF network prefix and compression do not change Polygon identity [90m(83.749257ms)[39m[39m
[32m✔ local signer uses only raw signed Polygon bytes and locks on demand [90m(24.025533ms)[39m[39m
[32m✔ broadcast displays upstream RPC error and code without exposing signed bytes [90m(10.514253ms)[39m[39m
[32m✔ Polygon fee floor, manual fee caps, gas limit and reviewed signed values [90m(13.862899ms)[39m[39m
[32m✔ explicit Polygon gas tip rejection is retryable only after negative hash lookup [90m(9.28246ms)[39m[39m
[32m✔ shared key boundary accepts raw and WIF forms with identical EVM identity [90m(5.145825ms)[39m[39m
[32m✔ EVM workbench registers the all-ones recipient on Polygon 137, not Ethereum 1 [90m(4.631844ms)[39m[39m
[32m✔ Portal makes the saved Polygon stream selectable and preserves record identity [90m(1.850626ms)[39m[39m
[32m✔ This change leaves Bitcoin support optional and untouched [90m(0.834845ms)[39m[39m
[32m✔ Polygon workbench uses a bundled ethers UMD script [90m(14.93889ms)[39m[39m
[32m✔ main Send navigation retains the Polygon workbench [90m(5.89613ms)[39m[39m
[32m✔ an explicit Gomez Portal record opens Portal while a bare EVM link opens the workbench [90m(13.788103ms)[39m[39m
[32m✔ both EVM write panels mount using one wallet discovery and separate reviewed calls [90m(17.092269ms)[39m[39m
[32m✔ Gomez owner-only revert displays the error and does not permit a send [90m(5.689224ms)[39m[39m
[32m✔ editing Gomez fields invalidates approved calldata [90m(3.362627ms)[39m[39m
[32m✔ Chisel wallet writer renders, reviews and changes methods without sending [90m(6.146617ms)[39m[39m
[32m✔ Chisel invalid amounts fail before simulation and sending [90m(3.645277ms)[39m[39m
[32m✔ Polygon short-text handoff preloads only public bytes; wallet review remains explicit [90m(7.935961ms)[39m[39m
[32m✔ contract registry separates shared ABI, implementation and deployed Polygon address [90m(3.344784ms)[39m[39m
[32m✔ Jethro calldata retains exact Unicode and never signs or sends in the build stage [90m(1.844242ms)[39m[39m
[32m✔ Gomez registry encodes four address/uint256 pairs with exact, decimal-string amounts [90m(3.701415ms)[39m[39m
[32m✔ Gomez rejects malformed input before wallet interaction [90m(1.487179ms)[39m[39m
[32m✔ wallet connect, simulation and gas review never send a transaction [90m(3.048495ms)[39m[39m
[32m✔ Gomez wallet review simulates tell, checks code, and sends only approved calldata [90m(5.802622ms)[39m[39m
[32m✔ Gomez owner-only revert, wrong chain, missing code and stale review prevent sends [90m(2.468428ms)[39m[39m
[32m✔ wrong chain, no bytecode, and simulation failure all stop before send [90m(1.983965ms)[39m[39m
[32m✔ only exact previously reviewed calldata can be sent; a send cannot be replayed [90m(1.780962ms)[39m[39m
[32m✔ account changes, chain changes, code changes, and invalidation block stale submission [90m(2.915708ms)[39m[39m
[32m✔ an input or wallet change during asynchronous review cannot reactivate a stale send [90m(19.764888ms)[39m[39m
[32m✔ transaction receipt distinguishes pending, confirmed, and reverted execution [90m(4.810787ms)[39m[39m
[32m✔ EVM workbench includes the writer scripts and explicit review and send controls [90m(12.108844ms)[39m[39m
[32m✔ identical Polygon intent cannot be resent through a fresh writer and review [90m(8.173377ms)[39m[39m
[32m✔ ambiguous wallet outcome stays blocked on new review [90m(3.088595ms)[39m[39m
[32m✔ unloaded identity leaves the Send currency unchanged [90m(16.017681ms)[39m[39m
[32m✔ loaded Litecoin identity shows LTC instead of unrelated RVN [90m(4.28034ms)[39m[39m
[32m✔ loaded identity network is displayed in every Chisel mode [90m(14.344538ms)[39m[39m
[32m✔ account-only network choice labels the header without changing its selected chain [90m(6.640199ms)[39m[39m
[32m✔ Polygon Send displays POL even when Portal has a loaded LTC account [90m(9.151141ms)[39m[39m
[32m✔ same Chisel key produces known Bitcoin address and legacy Litecoin address [90m(236.735984ms)[39m[39m
[32m✔ format change updates the public output with the same key [90m(102.640881ms)[39m[39m
[32m✔ standard 24-word phrase recovers; invalid phrase rejects [90m(40.940457ms)[39m[39m
[32m✔ production Noble transaction and identity signing preserve known-good bytes without legacy signing [90m(149.104225ms)[39m[39m
[32m✔ high-S signature twins, invalid keys, altered payloads and malformed signatures are rejected [90m(10.235038ms)[39m[39m
[32m✔ canonical signing rejects exotic objects, getters, cycles, sparse arrays, hidden and unsupported values [90m(1.566478ms)[39m[39m
[32m✔ artifact signing snapshots JSON before awaiting cryptography [90m(10.832144ms)[39m[39m
[32m✔ Noble signs all 253 inputs with canonical CompactSize and locally verifiable signatures [90m(3385.327763ms)[39m[39m
[32m✔ a missing Noble vendor cannot silently fall back to legacy signing [90m(17.603427ms)[39m[39m
[32m✔ arrival, selection, engagement and comment are separate dated documents in reverse server order [90m(55.350596ms)[39m[39m
[32m✔ an unavailable API retains an exportable outbox across reload and never fabricates server confirmation [90m(2.930396ms)[39m[39m
[32m✔ retry after a lost write response reuses the same ID and creates no duplicate comment [90m(1.963299ms)[39m[39m
[32m✔ a busy shared history pages backward while preserving older entries when newer activity arrives [90m(79.406426ms)[39m[39m
[32m✔ catching up more than one page of new visitors does not skip the gap between the old and new heads [90m(74.431954ms)[39m[39m
[32m✔ comments are scoped by currency, transaction, EVM source and chain [90m(8.16171ms)[39m[39m
[32m✔ an authenticated comment signs its exact text, date and record, and binds the signature to a Litecoin identity [90m(165.491783ms)[39m[39m
[32m✔ an available identity cannot silently fall back to an unsigned comment if signing fails [90m(3.254941ms)[39m[39m
[32m✔ the scoped signer refuses non-comment payloads and a changed identity during signing [90m(11.835144ms)[39m[39m
[32m✔ pausing activity still allows explicit comments and clearing local data erases unsent entries [90m(2.689764ms)[39m[39m
[32m✔ changing API endpoints never sends a previous endpoint's pending history to the new server [90m(1.673873ms)[39m[39m
[32m✔ history schema excludes arbitrary fields and private or credential-bearing record sources [90m(4.150173ms)[39m[39m
[32m✔ Viewing now starts collapsed and the one-line summary follows the latest activity [90m(38.061071ms)[39m[39m
[32m✔ Viewing now links its dated synopsis back to the selected record and polls the shared API [90m(9.021051ms)[39m[39m
[32m✔ background interaction updates preserve a comment draft, focus and caret [90m(11.494315ms)[39m[39m
[32m✔ posting two comments appends both texts and dates instead of replacing the first comment or record note [90m(26.90507ms)[39m[39m
[32m✔ unsigned comments render literal text and a failed signer leaves the comment draft intact [90m(8.410605ms)[39m[39m
[32m✔ a verified signed comment shows its Litecoin author and exports the exact signature footer [90m(170.995953ms)[39m[39m
[32m✔ an unavailable API keeps a posted comment locally, marks it pending, and reports the missing shared service [90m(18.753154ms)[39m[39m
[32m✔ an unavailable comment API is not presented as an empty confirmed comment history [90m(5.996824ms)[39m[39m
[32m✔ the published synthetic signed-comment vector verifies with the production Noble backend [90m(12.622326ms)[39m[39m
[32m✔ the actual Portal history descriptor uses lossless binary text and includes only demonstrably shared notes [90m(8.213825ms)[39m[39m
[32m✔ Polygon Chisel and Thunderword records have valid distinct comment identities [90m(1.262849ms)[39m[39m
[32m✔ root JavaScript modules stay under js; service worker retains root scope [90m(21.752032ms)[39m[39m
[31m✖ Litecoin receipt loader resolves its sibling exactly once under arbitrary site prefixes [90m(20.34982ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  + actual - expected
  
  + 'https://rigler.org/chisel/js/chisel.litecoin.receipt.js?rev=20261212-chain-context-v29111'
  - 'https://rigler.org/chisel/js/chisel.litecoin.receipt.js?2.7.16'
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/js-layout.test.mjs:35:12[90m)[39m
  [90m    at Test.runInAsyncScope (node:async_hooks:206:9)[39m
  [90m    at Test.run (node:internal/test_runner/test:789:25)[39m
  [90m    at Test.processPendingSubtests (node:internal/test_runner/test:517:18)[39m
  [90m    at Test.postRun (node:internal/test_runner/test:885:19)[39m
  [90m    at Test.run (node:internal/test_runner/test:831:12)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m {
    generatedMessage: [33mtrue[39m,
    code: [32m'ERR_ASSERTION'[39m,
    actual: [32m'https://rigler.org/chisel/js/chisel.litecoin.receipt.js?rev=20261212-chain-context-v29111'[39m,
    expected: [32m'https://rigler.org/chisel/js/chisel.litecoin.receipt.js?2.7.16'[39m,
    operator: [32m'strictEqual'[39m
  }

file:///mnt/volume_sfo3_03/chisel/tests/keeper-signing.test.mjs:6
import { publicKeyHexFromPrivateKeyHex, signTextWithPrivateKeyHex, verifyTextSignature } from '../tools/keeperBun/keeper-crypto.js';
         ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
SyntaxError: Named export 'publicKeyHexFromPrivateKeyHex' not found. The requested module '../tools/keeperBun/keeper-crypto.js' is a CommonJS module, which may not support all module.exports as named exports.
CommonJS modules can always be imported via the default export, for example using:

import pkg from '../tools/keeperBun/keeper-crypto.js';
const { publicKeyHexFromPrivateKeyHex, signTextWithPrivateKeyHex, verifyTextSignature } = pkg;

[90m    at ModuleJob._instantiate (node:internal/modules/esm/module_job:134:21)[39m
[90m    at async ModuleJob.run (node:internal/modules/esm/module_job:217:5)[39m
[90m    at async ModuleLoader.import (node:internal/modules/esm/loader:316:24)[39m
[90m    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:123:5)[39m

Node.js v20.16.0
[31m✖ /mnt/volume_sfo3_03/chisel/tests/keeper-signing.test.mjs [90m(319.229045ms)[39m[39m
  [32m'test failed'[39m

[32m✔ portal rejects executable links at rendering time and removes stale hrefs [90m(32.13056ms)[39m[39m
[32m✔ portal anchor writes use checked links or a locally generated download Blob [90m(11.608099ms)[39m[39m
[31m✖ CSP authorizes the exact inline scripts and limits script and object execution [90m(43.085651ms)[39m[39m
  AssertionError [ERR_ASSERTION]: The expression evaluated to a falsy value:
  
    assert(scriptPolicy.includes("'sha256-" + createHash('sha256').update(match[1]).digest('base64') + "'"))
  
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/link-policy.test.mjs:58:75[90m)[39m
  [90m    at Test.runInAsyncScope (node:async_hooks:206:9)[39m
  [90m    at Test.run (node:internal/test_runner/test:789:25)[39m
  [90m    at Test.processPendingSubtests (node:internal/test_runner/test:517:18)[39m
  [90m    at Test.postRun (node:internal/test_runner/test:885:19)[39m
  [90m    at Test.run (node:internal/test_runner/test:831:12)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m {
    generatedMessage: [33mtrue[39m,
    code: [32m'ERR_ASSERTION'[39m,
    actual: [33mfalse[39m,
    expected: [33mtrue[39m,
    operator: [32m'=='[39m
  }

[32m✔ main page script assets exist and load Noble before identity and Send [90m(106.156297ms)[39m[39m
[32m✔ vendored QR libraries initialize with dynamic string compilation disabled [90m(65.000584ms)[39m[39m
[32m✔ SimpleBuzz retains original content and resolves native references [90m(5.423131ms)[39m[39m
[32m✔ ledger text stays text; native references become anchors without fetching [90m(2.588009ms)[39m[39m
[32m✔ qualified MVC Buzz and files retain short protocol headings and decoded text [90m(1.763559ms)[39m[39m
[32m✔ Buzz image references are derived from the public envelope without a fetch [90m(0.737547ms)[39m[39m
[32m✔ MVC discovery keeps the complete PIN and selects the explicit explorer route [90m(3.074812ms)[39m[39m
[32m✔ protocol inventory counts unique MVC transactions, not file or duplicate row counts [90m(22.557661ms)[39m[39m
[32m✔ SimpleNote presents the exact Markdown body and distinct source PINs safely [90m(3.888737ms)[39m[39m
[32m✔ MVC is first-class in main portal and discovery [90m(25.784195ms)[39m[39m
[32m✔ the bare Chisel URL boots straight into Portal without adding a mode query [90m(3.821207ms)[39m[39m
[32m✔ About is a first-class tab with its own panel [90m(0.749746ms)[39m[39m
[32m✔ old Start links now lead to About while Examples and Tools remain accessible [90m(0.859262ms)[39m[39m
[32m✔ About explains current work, the author, and a public contact route [90m(0.804109ms)[39m[39m
[32m✔ one private key gives known P2PKH addresses on four explicit networks [90m(138.819708ms)[39m[39m
[32m✔ WIF conversion preserves the scalar and uncompressed public-key choice across networks [90m(47.097662ms)[39m[39m
[32m✔ invalid scalar, checksum errors and wrong-network addresses fail before requests [90m(41.937594ms)[39m[39m
[32m✔ same testnet address queries separate BTC and BSV providers and includes pending spending [90m(116.309277ms)[39m[39m
[32m✔ provider failure or malformed balance is never reported as a zero balance [90m(119.581029ms)[39m[39m
[32m✔ raw transaction lookup checks the requested TXID against independently hashed bytes [90m(13.840135ms)[39m[39m
[32m✔ a late balance response from a previous network cannot replace the active view [90m(7.758385ms)[39m[39m
[32m✔ public identity events preserve compression without exposing WIF or private key [90m(58.534745ms)[39m[39m
[32m✔ testnet funding and network choice are available in the static app and external driver [90m(34.442561ms)[39m[39m
[32m✔ Polygon hex, foreign WIF and native WIF converge on one Bitcoin identity locally [90m(34.788492ms)[39m[39m
[32m✔ real trapezoid bytes reconstruct the documented function from binary and ASCII-hex roots [90m(16.491324ms)[39m[39m
[32m✔ function descriptors and display formatting preserve executable source and strings [90m(9.040582ms)[39m[39m
[32m✔ note UI reconstructs without running, draws only after Run and restores completed output [90m(24.737324ms)[39m[39m
[32m✔ runner starts only for parent requests, bounds work and ignores late results from replaced jobs [90m(4.558416ms)[39m[39m
[32m✔ actual worker executes the reconstructed trapezoid and returns canvas pixels or a function error [90m(6.605783ms)[39m[39m
[32m✔ short Polygon share contains exact UTF-8 bytes and only public text [90m(17.85603ms)[39m[39m
[32m✔ decode Chisel logRecord calldata and reject truncation [90m(8.491269ms)[39m[39m
[32m✔ decode execute with one payment plus log [90m(12.110625ms)[39m[39m
[32m✔ MetaMask route retains only public draft and wallet preference [90m(14.959262ms)[39m[39m
[32m✔ annual archive registry is explicit and complete [90m(12.011535ms)[39m[39m
[32m✔ selected archives load on demand, share pending requests and refresh explicitly [90m(10.250324ms)[39m[39m
[32m✔ a failed archive load can be retried [90m(6.672546ms)[39m[39m
[32m✔ weekly archive loads one bounded catalog and falls back when invalid [90m(22.943368ms)[39m[39m
[32m✔ a repeated multi-currency catalog reuses its index and all inventories without fetching transaction bodies [90m(42.086319ms)[39m[39m
[32m✔ simultaneous manifest/index reads and repeated transaction reads share their pending fetches [90m(12.530707ms)[39m[39m
[32m✔ catalogs revalidate after five minutes and explicit refresh bypasses fresh cached content [90m(7.38867ms)[39m[39m
[32m✔ transaction files survive transient failures with bounded stale reuse and a retry pause [90m(9.587957ms)[39m[39m
[32m✔ fresh cached files stay readable offline without claiming a new live ledger observation [90m(6.185867ms)[39m[39m
[32m✔ invalid JSON, mismatched identities and hard HTTP failures cannot hide behind stale cache entries [90m(26.486023ms)[39m[39m
[32m✔ chain identities stay distinct and credential-bearing URLs are never persisted [90m(7.078691ms)[39m[39m
[32m✔ storage limits evict least recently used files, account for UTF-8 bytes and skip oversized payloads [90m(4.198983ms)[39m[39m
[32m✔ clearing catalogs preserves transaction files and fences late downloads from an older generation [90m(3.336392ms)[39m[39m
[32m✔ thumbnail entries share bounded storage and are removed by the cache clear control [90m(3.478419ms)[39m[39m
[32m✔ full hex and actual Twetch URL only [90m(7.301784ms)[39m[39m
[32m✔ static first, then BSV provider only on miss [90m(6.984255ms)[39m[39m
[32m✔ explicit recovery follows a known annual archive and validates exact catalog identity [90m(5.24615ms)[39m[39m
[32m✔ unknown archive year falls back to exact BSV provider without scanning all archives [90m(2.737513ms)[39m[39m
[32m✔ ordinary expansion enables explicit lookup without enabling it for background hydration [90m(1.220373ms)[39m[39m
[32m✔ FileProxy controls require confirmed current connection and redraw on transition [90m(12.471711ms)[39m[39m
[32m✔ expanded and collapsed records gate server controls, not JSON exports [90m(3.667682ms)[39m[39m
[32m✔ a date lookup completing after reset cannot clear the new load pending flag [90m(5.069956ms)[39m[39m
[32m✔ visible ledger data returns before a slow FileProxy save completes [90m(2.720394ms)[39m[39m
[32m✔ Esplora incoming and outgoing amounts are per-address net, not all outputs [90m(1.707674ms)[39m[39m
[32m✔ Bitcoin Core decimal LTC amounts convert to integer satoshis [90m(0.816537ms)[39m[39m
[32m✔ unknown addresses, missing values and unsafe numbers do not invent a net [90m(0.76437ms)[39m[39m
[32m✔ fees are derived only when all input and output values are present [90m(0.626858ms)[39m[39m
[32m✔ non-Litecoin transactions do not get LTC satoshi interpretations [90m(0.415984ms)[39m[39m
[32m✔ silent background hydration does not trigger the blocking transaction spinner [90m(1.784744ms)[39m[39m
[32m✔ BlockCypher outputs and previous output_value supply a visible amount [90m(1.120464ms)[39m[39m
[32m✔ Insight normalization aliases do not turn decimal LTC into satoshi integers [90m(0.874327ms)[39m[39m
[32m✔ BlockCypher transactions are treated as full UTXO rows [90m(1.807462ms)[39m[39m
[32m✔ expanded Litecoin view renders two transaction-flow tables while retaining raw JSON [90m(1.515089ms)[39m[39m
[32m✔ transaction-flow output targets label zero-value scripts [90m(2.905005ms)[39m[39m
[32m✔ base58 LTC addresses use exact case for per-address net calculations [90m(0.589329ms)[39m[39m
[32m✔ coinbase and OP_RETURN rows remain visible with sensible labels [90m(1.377647ms)[39m[39m
[32m✔ expanded Litecoin view keeps ledger flow ahead of supporting artifacts after the leading media preview [90m(1.295426ms)[39m[39m
[32m✔ Blockchair is a mainnet verification option without becoming a JSON API [90m(39.946291ms)[39m[39m
[32m✔ BlockCypher history follows every before cursor and reads confirmation timestamps [90m(82.359269ms)[39m[39m
[32m✔ Esplora failover pages all confirmed history after the first 25 while retaining mempool rows [90m(21.061684ms)[39m[39m
[32m✔ an unavailable older page preserves new rows and is retried instead of claiming complete history [90m(79.432434ms)[39m[39m
[32m✔ repeated pages terminate with a partial-history warning instead of an infinite loop [90m(11.206333ms)[39m[39m
[32m✔ new transactions stream into Portal before older pages finish, with pending first and no duplicate rows [90m(79.691404ms)[39m[39m
[32m✔ a FileProxy record is navy until ledger history confirms the same transaction [90m(38.533551ms)[39m[39m
[32m✔ only a complete history permits refresh to stop at a previously known confirmed transaction [90m(36.336189ms)[39m[39m
[32m✔ retrying an older page first catches up with new pages before resuming the previously covered history [90m(20.009796ms)[39m[39m
[31m✖ the configured two-minute timer runs the live refresh and can be disabled [90m(7.198917ms)[39m[39m
  ReferenceError [Error]: startLiveBlockPolling is not defined
      at startLiveLedgerPolling (eval at <anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-history.test.mjs:190:19), <anonymous>:4:5[90m)[39m
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-history.test.mjs:194:3[90m)[39m
  [90m    at Test.runInAsyncScope (node:async_hooks:206:9)[39m
  [90m    at Test.run (node:internal/test_runner/test:789:25)[39m
  [90m    at Test.processPendingSubtests (node:internal/test_runner/test:517:18)[39m
  [90m    at Test.postRun (node:internal/test_runner/test:885:19)[39m
  [90m    at Test.run (node:internal/test_runner/test:831:12)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m

[32m✔ saved account history restores immediately offline with its own address and cannot overwrite fresher live rows [90m(33.343684ms)[39m[39m
[32m✔ recent decoded text and media survive a reset, a sparse index refresh and a new page load [90m(29.362838ms)[39m[39m
[32m✔ FileProxy background reads hydrate the visible recent page before older records in index order [90m(23.492701ms)[39m[39m
[32m✔ a hung Python API times out once, then catalog and transaction reads use static HTTP [90m(41.643429ms)[39m[39m
[32m✔ the pasted HTTP directory remains unchanged and works without any Python or ledger request [90m(20.673492ms)[39m[39m
[32m✔ static HTTP hydration fills the visible recent records before older history [90m(37.960848ms)[39m[39m
[32m✔ recent presentation cache stays bounded and excludes unrelated summary fields [90m(75.524758ms)[39m[39m
[32m✔ a slow transaction read finishing after reset cannot repopulate the cleared stream [90m(16.021875ms)[39m[39m
[32m✔ refresh is throttled on return, skips hidden/other-mode pages, and suppresses overlapping requests [90m(21.926756ms)[39m[39m
[32m✔ a new confirmed ledger read retains reviewed media and supplies the sent row's final timestamp [90m(15.329489ms)[39m[39m
[32m✔ clearing the Portal word search preserves identity and source selection [90m(7.623695ms)[39m[39m
[32m✔ direct Polygon calldata supplies the title without FileProxy [90m(15.934191ms)[39m[39m
[32m✔ evm multiline bytes use a literal pre and are not classified as YAML [90m(8.370452ms)[39m[39m
[32m✔ litecoin multiline bytes use a literal pre and are not classified as YAML [90m(0.983415ms)[39m[39m
[32m✔ digibyte multiline bytes use a literal pre and are not classified as YAML [90m(0.487812ms)[39m[39m
[32m✔ bsv multiline bytes use a literal pre and are not classified as YAML [90m(0.417046ms)[39m[39m
[32m✔ ravencoin multiline bytes use a literal pre and are not classified as YAML [90m(0.951919ms)[39m[39m
[32m✔ multiline disclosure does not replace or truncate the stored pre [90m(1.36513ms)[39m[39m
[32m✔ MVC and SPACE rows link to their native transaction explorer [90m(6.23339ms)[39m[39m
[32m✔ MAN links use the owner output rather than the data output [90m(4.408205ms)[39m[39m
[32m✔ Agent Browser opens Buzz using the protocol route and preserves the MAN PIN [90m(6.897452ms)[39m[39m
[32m✔ legacy category, note and fix migrate into one blob without losing text or duplicating it [90m(5.014332ms)[39m[39m
[32m✔ metadata is an optional bounded JSON object and supports notes without text [90m(2.230355ms)[39m[39m
[32m✔ note files use chain/TXID identity and separate EVM source views and networks [90m(2.644627ms)[39m[39m
[32m✔ a note from another transaction or format cannot attach to this record [90m(1.506342ms)[39m[39m
[32m✔ the published trapezoid note identifies the real first chunk and both continuation records [90m(27.33327ms)[39m[39m
[32m✔ an extra upward swipe at the list bottom advances exactly once and reveals the first new record [90m(9.692427ms)[39m[39m
[32m✔ ordinary scrolling to the bottom needs a separate swipe before changing page [90m(2.369378ms)[39m[39m
[32m✔ short, downward and horizontal gestures do not change pages [90m(6.766389ms)[39m[39m
[32m✔ nested readers, editable fields, multitouch and cancelled touches retain native behavior [90m(8.936123ms)[39m[39m
[32m✔ the last or only page, other modes and open records never paginate by swiping [90m(7.785952ms)[39m[39m
[32m✔ a view change during a touch cancels the pending page turn [90m(7.870281ms)[39m[39m
[32m✔ mobile results can turn once the pager is visible without scrolling through settings [90m(5.687571ms)[39m[39m
[32m✔ the document bottom also works below the results, but not inside an unfinished desktop list [90m(10.185261ms)[39m[39m
[32m✔ fractional scroll positions are accepted at the boundary and downward top swipes return one page [90m(5.238575ms)[39m[39m
[32m✔ the screenshot transaction is 80 binary bytes, preserved exactly as HEX and Base64 [90m(6.324383ms)[39m[39m
[32m✔ ASCII, Unicode and Base64 text retain their literal bytes and text [90m(3.504402ms)[39m[39m
[32m✔ control bytes and invalid UTF-8 never become replacement-character text [90m(1.409996ms)[39m[39m
[32m✔ push lengths, multiple pushes and truncated scripts preserve boundaries without inventing data [90m(1.393636ms)[39m[39m
[32m✔ Base64 conversion round-trips every byte value without browser or Node-specific encoders [90m(60.067278ms)[39m[39m
[32m✔ BSV OP_FALSE OP_RETURN keeps the original script and recognizes provider truncation [90m(1.28403ms)[39m[39m
[32m✔ public receipt is reconstructed from the sent bytes and keeps only matching reviewed metadata [90m(38.985758ms)[39m[39m
[32m✔ broadcast immediately emits a pending record before any ledger read and duplicate acceptance reuses its TXID [90m(12.433827ms)[39m[39m
[32m✔ not-found, mismatched bytes and a TXID-only response stay pending and schedule another live read [90m(11.366182ms)[39m[39m
[32m✔ an independent exact byte read changes the existing record to seen, without claiming a block confirmation [90m(7.107504ms)[39m[39m
[32m✔ overlapping retries never launch a second read for the same transaction [90m(6.711259ms)[39m[39m
[32m✔ a timeout retains the in-flight reader so a retry cannot multiply hanging network requests [90m(6.540688ms)[39m[39m
[32m✔ reload restores the public receipt as pending and ignores a persisted seen claim [90m(23.742122ms)[39m[39m
[32m✔ mainnet and testnet receipts never share the same chain key or output address prefix [90m(12.104583ms)[39m[39m
[32m✔ one read budget bounds transactions and notes while reserving a slot for an opened record [90m(39.477693ms)[39m[39m
[32m✔ a second consumer promotes and shares the queued transaction instead of starting another read [90m(8.374795ms)[39m[39m
[32m✔ visible work precedes history and newer history precedes older records [90m(3.934502ms)[39m[39m
[32m✔ changing pages reprioritizes pending owners without recreating their requests [90m(3.492939ms)[39m[39m
[32m✔ reset cancels obsolete callers and their queued work without freeing active network slots early [90m(3.240692ms)[39m[39m
[32m✔ replaced row owners cannot inherit or complete one another's request [90m(1.670211ms)[39m[39m
[32m✔ a failed read releases its slot and permits an explicit retry of the same key [90m(3.198541ms)[39m[39m
[32m✔ record URLs preserve the app/IPFS path, identify currency and source, and exclude unrelated state [90m(54.192493ms)[39m[39m
[32m✔ compact Base58 links round-trip full hashes and fit an 80-byte Pages payload [90m(20.601391ms)[39m[39m
[32m✔ unqualified fragment displays every matching record rather than selecting one currency [90m(15.431982ms)[39m[39m
[32m✔ shared links exclude API credentials, private hosts and token-bearing source URLs [90m(10.004494ms)[39m[39m
[32m✔ open and Back preserve the existing list nodes, page, filter, expansion and scroll with no network reads [90m(116.486852ms)[39m[39m
[32m✔ a fresh record URL reads its direct JSON source without an index, Python or ledger request [90m(46.738117ms)[39m[39m
[32m✔ returning while a record is loading prevents a late completion from reopening the page [90m(15.698189ms)[39m[39m
[32m✔ opening a record already loading in the background shares its pending read [90m(27.232377ms)[39m[39m
[31m✖ a visible date lookup and record expansion share one transaction request [90m(20.931292ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  + actual - expected
  
  + undefined
  - true
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-record.test.mjs:234:25[90m)[39m
  [90m    at async Test.run (node:internal/test_runner/test:790:9)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m {
    generatedMessage: [33mtrue[39m,
    code: [32m'ERR_ASSERTION'[39m,
    actual: [90mundefined[39m,
    expected: [33mtrue[39m,
    operator: [32m'strictEqual'[39m
  }

[32m✔ opening a queued record uses reserved capacity and shares the background transaction read [90m(54.643649ms)[39m[39m
[32m✔ reset drops queued reads and old completions cannot detach the new read for the same transaction [90m(38.131618ms)[39m[39m
[32m✔ JSON download contains the public transaction and lossless payloads without identity or receipt state [90m(35.974496ms)[39m[39m
[32m✔ FileProxy notes round-trip across browsers and export without rewriting transaction data [90m(33.526968ms)[39m[39m
[32m✔ note controls require confirmed FileProxy connectivity [90m(32.703708ms)[39m[39m
[32m✔ ordinary HTTP notes load when Python is unavailable and newer browser notes survive older mirrors [90m(15.582279ms)[39m[39m
[32m✔ a concurrently edited shared note is detected before writing and the draft remains intact [90m(10.364883ms)[39m[39m
[32m✔ a failed FileProxy save preserves both the previous note and the unsent draft [90m(9.01834ms)[39m[39m
[32m✔ the two-field editor retains an active draft during background rendering and rejects invalid metadata [90m(24.07931ms)[39m[39m
[32m✔ media JSON has a compact feed entry and a sourced format card instead of dumping presentation fields [90m(31.871867ms)[39m[39m
[32m✔ HTML presentation gets an inert source entry and does not become record-page prose or executable markup [90m(40.614868ms)[39m[39m
[32m✔ cached structured summaries are compact before hydration and plain UTF-8 prose remains unchanged [90m(11.216488ms)[39m[39m
[32m✔ BSV_SECTION_1 is named from its observed shape and its format tag filters the loaded catalog [90m(21.321881ms)[39m[39m
[32m✔ an unrelated history update preserves mounted rows, an open editor, caret, payload control and disclosure [90m(26.987292ms)[39m[39m
[32m✔ unverified saved rows are navy; ledger-observed rows become black without replacing the row [90m(17.856876ms)[39m[39m
[32m✔ direct record pages use the same navy-to-black ledger display rule [90m(30.491495ms)[39m[39m
[32m✔ a changed transaction updates its own date, ledger state and amounts without replacing its editor [90m(39.550724ms)[39m[39m
[32m✔ shared note updates retain the dirty editor and its live save handler while refreshing displayed text [90m(47.705536ms)[39m[39m
[32m✔ a running note function keeps its iframe, canvas and pending execution across its own record updates [90m(53.735627ms)[39m[39m
[32m✔ a changed function disposes its old runtime but keeps the open editor and row [90m(30.399206ms)[39m[39m
[32m✔ record-page background changes retain the running function and its existing note controls [90m(27.479818ms)[39m[39m
[32m✔ keyed ordering preserves a focused row while inserting, sorting and removing its siblings [90m(6.711216ms)[39m[39m
[32m✔ keyed rendering keeps the visible scroll anchor after a new transaction is inserted above it [90m(6.086214ms)[39m[39m
[32m✔ same-source thumbnails and the expanded media image remain mounted when the record text changes [90m(38.771695ms)[39m[39m
[32m✔ pagination reuses focused page controls and disposes only the rows leaving the visible page [90m(37.179478ms)[39m[39m
[32m✔ resetting a stream with the same transaction ID creates a fresh view and disposes the old function [90m(25.189285ms)[39m[39m
[32m✔ a static image that reached its fallback source is retained when its logical source list is unchanged [90m(5.673074ms)[39m[39m
[31m✖ twelve BSV transactions are labelled as one page with disabled navigation [90m(11.067417ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  + actual - expected
  
  + '◷ 0 shown · 13 loaded'
  - '12 BSV transactions · Page 1 of 1'
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-record.test.mjs:704:10[90m)[39m
  [90m    at Test.runInAsyncScope (node:async_hooks:206:9)[39m
  [90m    at Test.run (node:internal/test_runner/test:789:25)[39m
  [90m    at Test.processPendingSubtests (node:internal/test_runner/test:517:18)[39m
  [90m    at Test.postRun (node:internal/test_runner/test:885:19)[39m
  [90m    at Test.run (node:internal/test_runner/test:831:12)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m {
    generatedMessage: [33mtrue[39m,
    code: [32m'ERR_ASSERTION'[39m,
    actual: [32m'◷ 0 shown · 13 loaded'[39m,
    expected: [32m'12 BSV transactions · Page 1 of 1'[39m,
    operator: [32m'strictEqual'[39m
  }

[31m✖ filtered BSV navigation advances and returns across refreshed page buttons [90m(13.305651ms)[39m[39m
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /Page 1 of 3/. Input:
  
  ''
  
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-record.test.mjs:714:10[90m)[39m
  [90m    at Test.runInAsyncScope (node:async_hooks:206:9)[39m
  [90m    at Test.run (node:internal/test_runner/test:789:25)[39m
  [90m    at Test.processPendingSubtests (node:internal/test_runner/test:517:18)[39m
  [90m    at Test.postRun (node:internal/test_runner/test:885:19)[39m
  [90m    at Test.run (node:internal/test_runner/test:831:12)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m {
    generatedMessage: [33mtrue[39m,
    code: [32m'ERR_ASSERTION'[39m,
    actual: [32m''[39m,
    expected: [31m/Page 1 of 3/[39m,
    operator: [32m'match'[39m
  }

[31m✖ an unrelated EVM catalog refresh preserves the current BSV page [90m(38.940053ms)[39m[39m
  AssertionError [ERR_ASSERTION]: The expression evaluated to a falsy value:
  
    assert.ok(button)
  
      at Object.navigate [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-record.test.mjs:696:12[90m)[39m
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-record.test.mjs:735:5[90m)[39m
  [90m    at Test.runInAsyncScope (node:async_hooks:206:9)[39m
  [90m    at Test.run (node:internal/test_runner/test:789:25)[39m
  [90m    at Test.processPendingSubtests (node:internal/test_runner/test:517:18)[39m
  [90m    at Test.postRun (node:internal/test_runner/test:885:19)[39m
  [90m    at Test.run (node:internal/test_runner/test:831:12)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m {
    generatedMessage: [33mtrue[39m,
    code: [32m'ERR_ASSERTION'[39m,
    actual: [90mundefined[39m,
    expected: [33mtrue[39m,
    operator: [32m'=='[39m
  }

[32m✔ Chisel and Thunderword qualified URLs and Facebook shares retain their source and chain [90m(9.39035ms)[39m[39m
[32m✔ raw BSV JSON downloads locally without FileProxy or any network request [90m(6.543813ms)[39m[39m
[32m✔ shared media renderer omits empty thumbnails and removes failed images without losing URLs [90m(20.369467ms)[39m[39m
[32m✔ MVC records support qualified links with exact public raw archive paths [90m(6.373636ms)[39m[39m
[32m✔ record header opens except nested controls, modified clicks and text selection [90m(5.259127ms)[39m[39m
[32m✔ Gomez decoded titles, text and receiver words survive generic catalog refreshes [90m(7.584588ms)[39m[39m
[32m✔ 2.8.18 parity: receipt, sparse cache, live ledger and later observation update merge into one row [90m(5.938689ms)[39m[39m
[32m✔ 2.8.18 parity: chain and EVM source identities remain distinct [90m(3.240305ms)[39m[39m
[32m✔ 2.8.18 parity: index times and rich media survive sparse refreshes without a publication [90m(4.329205ms)[39m[39m
[32m✔ 2.8.18 parity: invalid transaction identity is ignored [90m(1.199061ms)[39m[39m
[32m✔ FileProxy records remain navy until an actual ledger read confirms them [90m(1.68284ms)[39m[39m
[32m✔ an ordinary cached row without publication has no ledger-authoritative color [90m(0.650035ms)[39m[39m
[32m✔ the public state object remains writable and the store resets only its record fields [90m(1.236019ms)[39m[39m
[32m✔ recent display snapshots preserve the existing cache schema without storing receipt authority [90m(3.197015ms)[39m[39m
[32m✔ the caller controls snapshot priority and reset retains an in-memory snapshot without a write [90m(7.317047ms)[39m[39m
[32m✔ unavailable or malformed storage does not prevent reading records and failed saves keep the prior snapshot [90m(2.291368ms)[39m[39m
[32m✔ the browser entry loads the store before Portal with relative script paths [90m(30.335593ms)[39m[39m
[32m✔ generic Mogwai and Chisel titles cannot replace ledger text [90m(0.96205ms)[39m[39m
[32m✔ MVC hydration cannot discard indexed MetaID protocol metadata [90m(4.045031ms)[39m[39m
[32m✔ existing November 15 NCS record decodes name from output address and digest from OP_RETURN [90m(9.265068ms)[39m[39m
[32m✔ sha256-prefixed ASCII OP_RETURN is still accepted without changing the original bytes [90m(1.544753ms)[39m[39m
[32m✔ another transaction to same named address can carry an ordinary URL [90m(1.452757ms)[39m[39m
[32m✔ ignore unrelated outputs, malformed text and binary that is not 64 ASCII hex [90m(1.566583ms)[39m[39m
[32m✔ Viewing now ignores Arrived and opens the selected Portal record [90m(41.330388ms)[39m[39m
[32m✔ Duplicate events collapse by ledger record and show a popularity count [90m(4.318694ms)[39m[39m
[32m✔ Latest selected record survives reload with its ledger identity [90m(4.347208ms)[39m[39m
[32m✔ Legacy title-only cache can resolve a matching selection before opening [90m(2.972736ms)[39m[39m
[32m✔ No selected record displays a neutral non-clickable state [90m(2.587209ms)[39m[39m
[32m✔ Compact Portal links and release cache keys are current [90m(3.401831ms)[39m[39m
[32m✔ preserve YAML source: "--- register hashtag x.com\n- aaa\n- afdfsdfsd\n" [90m(3.614684ms)[39m[39m
[32m✔ preserve YAML source: " \r\n--- register # x.com\r\n  - aaa  \r\n\r\n    - b\r\n" [90m(0.613004ms)[39m[39m
[32m✔ preserve YAML source: "Intro\n---\nkey: value\nnested:\n  child: a\n...\nOutro" [90m(0.280108ms)[39m[39m
[32m✔ preserve YAML source: "key: value\nother: value\n" [90m(0.671992ms)[39m[39m
[32m✔ preserve YAML source: "normal prose\nanother sentence" [90m(0.22896ms)[39m[39m
[32m✔ preserve YAML source: "---" [90m(0.228735ms)[39m[39m
[32m✔ preserve YAML source: "--- register # x.com\n  - <script>alert(1)</script>" [90m(0.21027ms)[39m[39m
[32m✔ YAML renderer uses original text, not markup or normalization [90m(0.926515ms)[39m[39m
[32m✔ only URL substrings become anchors; YAML text stays identical [90m(8.01913ms)[39m[39m
[32m✔ record titles, media cards and thumbnails are not external anchors [90m(2.208008ms)[39m[39m
[32m✔ stream and expanded records share the same real pre enclosure [90m(2.865401ms)[39m[39m
[32m✔ YAML source selection prefers original text and rejects flattened summaries [90m(4.971683ms)[39m[39m
[32m✔ YAML stream bypasses the clamped title class [90m(0.859895ms)[39m[39m
[32m✔ record search results use the shared renderer and a separate navigation anchor [90m(37.480305ms)[39m[39m
[32m✔ shared renderer keeps the complete original text mounted during disclosure [90m(4.780458ms)[39m[39m
[32m✔ YAML uses one CSS presentation and leads the expanded record page [90m(5.098869ms)[39m[39m
[32m✔ UTXO reads advance in configured order after HTTP/JSON failures and stop at success [90m(161.765201ms)[39m[39m
[32m✔ a stalled first provider is aborted and the coin GUI bridge automatically uses the next [90m(33.035891ms)[39m[39m
[32m✔ unknown providers, wrong networks, missing methods, and invalid UTXO payloads fall through [90m(8.021339ms)[39m[39m
[32m✔ an empty but valid UTXO list is a successful result, and explicit cross-checks still query every provider [90m(9.697835ms)[39m[39m
[32m✔ transaction lookups skip failed/stalled providers and return immediately on success [90m(11.215591ms)[39m[39m
[32m✔ broadcast failures try the next provider with exactly the same signed bytes [90m(17.925788ms)[39m[39m
[32m✔ a broadcast timeout advances to the next provider and passes cancellation to native fetch [90m(25.549881ms)[39m[39m
[32m✔ broadcast stops at first acceptance; total failure retains each attempt and uncertain outcome [90m(12.570412ms)[39m[39m
[32m✔ explicit caller cancellation stops the list instead of starting another provider [90m(8.943819ms)[39m[39m
[32m✔ Blockchair can supply normalized UTXOs and accept the same raw transaction as a final fallback [90m(19.577254ms)[39m[39m
[32m✔ Blockchair truncation and malformed acceptance responses are failures, not successful fallbacks [90m(8.89779ms)[39m[39m
[32m✔ raw previous-transaction lookups reject wrong hashes and fall through to verified bytes [90m(29.699644ms)[39m[39m
[32m✔ BlockCypher and Blockchair raw adapters preserve the configured provider order [90m(20.460109ms)[39m[39m
[32m✔ normal scanner start requests the rear camera instead of camera zero [90m(4.034753ms)[39m[39m
[32m✔ scanner handoff carries the public address and returns to Etch [90m(1.34998ms)[39m[39m
[32m✔ Etch exposes the derived address and an explicit thunderword search [90m(1.238144ms)[39m[39m
[32m✔ Etch loads its local QR library before the app, regardless of cache revision [90m(22.460649ms)[39m[39m
[32m✔ scanner handoff refreshes an already-current personal stream [90m(19.260396ms)[39m[39m
[32m✔ manual search refreshes an already-current personal stream [90m(6.468633ms)[39m[39m
[32m✔ restoring the same personal stream can skip a redundant network load [90m(5.156347ms)[39m[39m
[32m✔ empty handoffs do nothing and explorer failures reach the status message [90m(8.45499ms)[39m[39m
[32m✔ public QR renders only the receiving address, with phone-sized dimensions and medium correction [90m(4.25577ms)[39m[39m
[32m✔ an empty address or QR rendering failure reports an error without leaving a blank dialog open [90m(5.635366ms)[39m[39m
[32m✔ hosted Recast files match the recorded Mogwai distribution [90m(26.015768ms)[39m[39m
[32m✔ Recast runtime assets are self-contained and the tool is linked from Chisel [90m(9.456637ms)[39m[39m
[32m✔ SRT imports as independent phrase-level transcript with exact timestamps [90m(5.557721ms)[39m[39m
[32m✔ WebVTT settings and markup are stripped, no markup execution [90m(0.787532ms)[39m[39m
[32m✔ word timestamp JSON retains word-by-word timing and offset [90m(1.123468ms)[39m[39m
[32m✔ projects preserve transcripts, separate from 100 layout cue limit [90m(1.211302ms)[39m[39m
[32m✔ malformed and untimed captions are rejected [90m(1.259775ms)[39m[39m
[32m✔ Gomez ascii recovers meaningful presentation in closed and expanded records [90m(37.729941ms)[39m[39m
[32m✔ Gomez html recovers meaningful presentation in closed and expanded records [90m(18.018566ms)[39m[39m
[32m✔ Gomez legacy-image recovers meaningful presentation in closed and expanded records [90m(121.771659ms)[39m[39m
[32m✔ decoded image tags produce actual thumbnails without executing HTML handlers [90m(8.01863ms)[39m[39m
[32m✔ BlockCypher OP_RETURN script text appears in closed records even with a generic saved title [90m(49.240796ms)[39m[39m
[32m✔ all decoded OP_RETURN outputs remain visible as literal text beside media metadata [90m(12.23239ms)[39m[39m
[32m✔ cached OP_RETURN notes display in full before raw data loads without repeating the title [90m(5.270768ms)[39m[39m
[32m✔ BSV payload URLs are clickable while Markdown punctuation and HTML remain literal text [90m(6.935572ms)[39m[39m
[32m✔ binary OP_RETURN has a lossless encoding selector and no corrupted text in either view [90m(57.409743ms)[39m[39m
[32m✔ saved asset pictures use ordinary HTTP paths in closed and expanded records [90m(7.937689ms)[39m[39m
[32m✔ transaction-note metadata supplies the same media description and picture to both views [90m(6.628272ms)[39m[39m
[32m✔ rich record parsing binds metadata to the exact shared text and rejects malformed or oversized records [90m(2.231731ms)[39m[39m
[32m✔ ledger preview uses form values and exact outgoing bytes, while imported metadata supplies display fields only [90m(2.166494ms)[39m[39m
[32m✔ editing text or switching to HEX removes the previous record's title, picture and metadata [90m(1.237762ms)[39m[39m
[32m✔ preview matches Send normalization and rejects conflicting or invalid payload fields [90m(1.649287ms)[39m[39m
[32m✔ unsafe media links are inert and invalid metadata cannot break the working text draft [90m(1.388871ms)[39m[39m
[32m✔ the actual Portal renderer shows one image and full metadata, expands independently, and never inserts the draft into its live stream [90m(8.031263ms)[39m[39m
[32m✔ a sent record changes ledger color without changing visible content or layout, and survives refresh [90m(29.114749ms)[39m[39m
[32m✔ a fetched ledger result replaces the submitted data in the same row and later receipt updates retain it [90m(12.651981ms)[39m[39m
[32m✔ cached and submitted UTXO copies share chain/TXID identity while mainnet and testnet stay distinct [90m(3.15403ms)[39m[39m
[32m✔ closed Netflix rows show saved title, description and a small picture; expanded records put that picture first [90m(10.058798ms)[39m[39m
[32m✔ legacy Netflix preview metadata supplies the same picture to the closed and expanded views [90m(5.301759ms)[39m[39m
[32m✔ captured media titles remain visible without a local annotation and unsafe picture sources stay inert [90m(4.316993ms)[39m[39m
[32m✔ IPFS payload links retain original text and support configurable or native destinations [90m(2.054749ms)[39m[39m
[32m✔ record mode accepts one whole ID and hands it to catalog lookup without key derivation [90m(9.738427ms)[39m[39m
[32m✔ record mode rejects a full key; key4 still needs four distinct stickers [90m(4.00332ms)[39m[39m
[32m✔ artifact mode retains its chain address derivation path [90m(2.618002ms)[39m[39m
[32m✔ all scanner modes extract the same ID from a sticker URL without navigating to its host [90m(5.738674ms)[39m[39m
[32m✔ the same sticker remains usable in public lookup and key scans [90m(2.489284ms)[39m[39m
[32m✔ a scanned ID only navigates automatically to a previously selected private service [90m(5.35368ms)[39m[39m
[32m✔ launcher validates the endpoint and preserves a reverse proxy prefix [90m(4.481232ms)[39m[39m
[32m✔ DER round-trip preserves a compact 64-byte signature [90m(7.121823ms)[39m[39m
[32m✔ DER encoder adds a positive sign byte when scalar high bit is set [90m(0.862904ms)[39m[39m
[32m✔ DER encoder removes redundant scalar leading zeros [90m(0.69146ms)[39m[39m
[32m✔ DER decoder rejects non-minimal integers and trailing bytes [90m(1.51026ms)[39m[39m
[32m✔ backend boundary enforces 32-byte private keys and digests [90m(1.03847ms)[39m[39m
[32m✔ declining the actual send review prevents signing and broadcast [90m(9.736535ms)[39m[39m
[32m✔ an accepted transaction is signed and broadcast only after its review [90m(2.64978ms)[39m[39m
[32m✔ an indexed YouTube video exits before build, approval, signing or broadcast [90m(2.296207ms)[39m[39m
[32m✔ ordinary text bypasses YouTube lookup and uses the same reviewed signing path [90m(2.763262ms)[39m[39m
[32m✔ malicious minimum-fee response cannot change the fee or trigger a second signing flow [90m(3.115665ms)[39m[39m
[32m✔ manual signing also requires the audited review before invoking the signer [90m(3.430327ms)[39m[39m
[32m✔ accepted broadcasts insert their public Portal receipt and navigate to Portal [90m(3.605906ms)[39m[39m
[32m✔ rejected broadcasts create no optimistic Portal record and do not redirect [90m(2.082581ms)[39m[39m
[32m✔ YouTube subclass recognizes videos without matching hostile hostnames [90m(5.006343ms)[39m[39m
[32m✔ Share driver hands off a draft, not signing authority [90m(3.900532ms)[39m[39m
[32m✔ a shared video fills ASCII, clears conflicting hex, and opens Send without accessing keys or recipients [90m(13.778955ms)[39m[39m
[32m✔ query-based URL openers preserve complete URL text including ampersands and fragments [90m(3.321962ms)[39m[39m
[32m✔ missing, empty, and oversized handoffs leave the previous draft untouched [90m(7.954173ms)[39m[39m
[32m✔ a rich handoff goes to the preview only, preserves the text-only draft boundary, and is consumed once [90m(4.124845ms)[39m[39m
[32m✔ invalid rich metadata leaves the shared text usable and reports the preview error [90m(7.867546ms)[39m[39m
[32m✔ an indexed YouTube URL is routed by Portal before opening the Send workbench [90m(9.560578ms)[39m[39m
[32m✔ bundled static home icon exactly matches the canonical Chisel SVG fixture [90m(31.881874ms)[39m[39m
[32m✔ a static Apache mirror is enough; no FileProxy or Polygon request [90m(20.02149ms)[39m[39m
[32m✔ tampering with bytes, size or a pinned digest fails closed [90m(4.207025ms)[39m[39m
[32m✔ relative traversal, wrong media type and unsafe manifest URLs are rejected [90m(1.474223ms)[39m[39m
[32m✔ missing static material can be handled by caller without claiming Polygon provenance [90m(0.470181ms)[39m[39m
[32m✔ the exact currency directory is an HTTP source with FileProxy paths mapped to ordinary URLs [90m(16.530933ms)[39m[39m
[32m✔ directory listings add files omitted by an older portable index [90m(6.080682ms)[39m[39m
[32m✔ a directory alone is sufficient, including Chisel Base58 transaction filenames [90m(8.953483ms)[39m[39m
[32m✔ relative manifest bases stay under their HTTP/IPFS origin, with a fallback for legacy manifests [90m(3.454139ms)[39m[39m
[32m✔ hash validation uses the same manifest-relative paths [90m(22.488082ms)[39m[39m
[32m✔ wrong transaction data is rejected while another static source can supply the correct JSON [90m(2.907932ms)[39m[39m
[32m✔ a hung reader cannot hold fallback open even if fetch ignores abort [90m(1.97112ms)[39m[39m
[32m✔ a data root merges unindexed BSV files independently of FileProxy and scan manifests [90m(18.236099ms)[39m[39m
[32m✔ root directory discovery survives missing indexes and a forbidden Litecoin listing [90m(8.563995ms)[39m[39m
[32m✔ root discovery enumerates every published chain directory and skips external or nested links [90m(6.394676ms)[39m[39m
[32m✔ plain text inventories work without directory listings, indexes, or live services [90m(3.884616ms)[39m[39m
[32m✔ sticker URLs contain only the homepage and a bare hex fragment [90m(9.857645ms)[39m[39m
[32m✔ raw hex and previously printed sticker URLs remain readable [90m(2.333564ms)[39m[39m
[32m✔ invalid or ambiguous sticker values are rejected [90m(3.78446ms)[39m[39m
[32m✔ loading or reading a sticker URL never redirects or records a usage choice [90m(6.173292ms)[39m[39m
[32m✔ known transaction signatures remain byte-for-byte compatible [90m(810.093458ms)[39m[39m
[32m✔ CompactSize input/output/script lengths handle the 252/253 boundary [90m(64.478233ms)[39m[39m
[32m✔ malformed, duplicate, unsafe, and nonminimal transaction encodings fail closed [90m(2.886665ms)[39m[39m
[32m✔ previous witness transaction IDs exclude witness data; legacy signing rejects witness [90m(7.907329ms)[39m[39m
[32m✔ decimal amounts are exact and reject hex, exponent, rounding, and unsafe values [90m(1.843112ms)[39m[39m
[32m✔ input selection uses verified values, leaves unused coins alone, and rejects duplicates or large batches [90m(30.487617ms)[39m[39m
[32m✔ previous transaction hash, ownership, outpoint and local fee bounds are enforced [90m(8.356997ms)[39m[39m
[32m✔ raw audit catches explorer under-reporting, RPC output replacement and wrong fees before signing [90m(13.183221ms)[39m[39m
[32m✔ web URL allowlist rejects executable schemes, credentials and control-character evasions [90m(1.770388ms)[39m[39m
[32m✔ one canonical release value is shared by Chisel pages [90m(17.665212ms)[39m[39m
[32m✔ Ian Coleman m/44'/0'/0'/0/0 [90m(192.235616ms)[39m[39m
[32m✔ Ian Coleman m/44'/2'/0'/0/0 [90m(66.995098ms)[39m[39m
[32m✔ Ian Coleman m/44'/2'/0'/0/1 [90m(31.596872ms)[39m[39m
[32m✔ Ian Coleman m/44'/20'/0'/0/0 [90m(35.926443ms)[39m[39m
[32m✔ Ian Coleman m/44'/20'/0'/0/1 [90m(32.58197ms)[39m[39m
[32m✔ WIF conversion preserves scalar and compression across networks [90m(182.994603ms)[39m[39m
[32m✔ fixed path compatibility, uncompressed keys and bad checksum [90m(93.352718ms)[39m[39m
[32m✔ YouTube link renders thumbnail and only public identity information [90m(7.699438ms)[39m[39m
[32m✔ Go with no identity only reveals settings, without entering the send path [90m(3.727873ms)[39m[39m
[32m✔ Go with public address delegates to the existing audited Send button [90m(2.086858ms)[39m[39m
[32m✔ Cancel drops the unsent text and hex, returns to Portal, and never sends [90m(2.401319ms)[39m[39m
[32m✔ shared metadata title is shown only for the exact linked draft [90m(2.234792ms)[39m[39m
[32m✔ a saved UTXO choice restores the audited Send route [90m(5.03241ms)[39m[39m
[32m✔ saved local choice routes public text only, not UTXO Send [90m(2.938848ms)[39m[39m
[32m✔ saved metamask choice routes public text only, not UTXO Send [90m(2.271063ms)[39m[39m
[32m✔ saved polygon choice routes public text only, not UTXO Send [90m(4.373835ms)[39m[39m
[32m✔ an invalid saved publishing choice does not select an external wallet [90m(2.231576ms)[39m[39m
[34mℹ tests 555[39m
[34mℹ suites 0[39m
[34mℹ pass 545[39m
[34mℹ fail 10[39m
[34mℹ cancelled 0[39m
[34mℹ skipped 0[39m
[34mℹ todo 0[39m
[34mℹ duration_ms 52387.812651[39m

[31m✖ failing tests:[39m

test at tests/bitcoin-chain-context.test.mjs:7:1
[31m✖ Bitcoin readable marker preserves one leading 1 and exact P2PKH payload [90m(41.865105ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  + actual - expected
  
  + 'DDDDDDDDDDDDDDDDDDDDDDDDDDDDXqLcYY'
  - 'DDDDDDDDDDDDDDDDDDDDDDDDDDDD5SVJPi'
                                 ^
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/bitcoin-chain-context.test.mjs:16:10[90m)[39m
  [90m    at async Test.run (node:internal/test_runner/test:790:9)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m {
    generatedMessage: [33mtrue[39m,
    code: [32m'ERR_ASSERTION'[39m,
    actual: [32m'DDDDDDDDDDDDDDDDDDDDDDDDDDDDXqLcYY'[39m,
    expected: [32m'DDDDDDDDDDDDDDDDDDDDDDDDDDDD5SVJPi'[39m,
    operator: [32m'strictEqual'[39m
  }

test at tests/ecash-etch.test.mjs:1:1
[31m✖ /mnt/volume_sfo3_03/chisel/tests/ecash-etch.test.mjs [90m(312.211162ms)[39m[39m
  [32m'test failed'[39m

test at tests/js-layout.test.mjs:19:1
[31m✖ Litecoin receipt loader resolves its sibling exactly once under arbitrary site prefixes [90m(20.34982ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  + actual - expected
  
  + 'https://rigler.org/chisel/js/chisel.litecoin.receipt.js?rev=20261212-chain-context-v29111'
  - 'https://rigler.org/chisel/js/chisel.litecoin.receipt.js?2.7.16'
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/js-layout.test.mjs:35:12[90m)[39m
  [90m    at Test.runInAsyncScope (node:async_hooks:206:9)[39m
  [90m    at Test.run (node:internal/test_runner/test:789:25)[39m
  [90m    at Test.processPendingSubtests (node:internal/test_runner/test:517:18)[39m
  [90m    at Test.postRun (node:internal/test_runner/test:885:19)[39m
  [90m    at Test.run (node:internal/test_runner/test:831:12)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m {
    generatedMessage: [33mtrue[39m,
    code: [32m'ERR_ASSERTION'[39m,
    actual: [32m'https://rigler.org/chisel/js/chisel.litecoin.receipt.js?rev=20261212-chain-context-v29111'[39m,
    expected: [32m'https://rigler.org/chisel/js/chisel.litecoin.receipt.js?2.7.16'[39m,
    operator: [32m'strictEqual'[39m
  }

test at tests/keeper-signing.test.mjs:1:1
[31m✖ /mnt/volume_sfo3_03/chisel/tests/keeper-signing.test.mjs [90m(319.229045ms)[39m[39m
  [32m'test failed'[39m

test at tests/link-policy.test.mjs:53:1
[31m✖ CSP authorizes the exact inline scripts and limits script and object execution [90m(43.085651ms)[39m[39m
  AssertionError [ERR_ASSERTION]: The expression evaluated to a falsy value:
  
    assert(scriptPolicy.includes("'sha256-" + createHash('sha256').update(match[1]).digest('base64') + "'"))
  
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/link-policy.test.mjs:58:75[90m)[39m
  [90m    at Test.runInAsyncScope (node:async_hooks:206:9)[39m
  [90m    at Test.run (node:internal/test_runner/test:789:25)[39m
  [90m    at Test.processPendingSubtests (node:internal/test_runner/test:517:18)[39m
  [90m    at Test.postRun (node:internal/test_runner/test:885:19)[39m
  [90m    at Test.run (node:internal/test_runner/test:831:12)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m {
    generatedMessage: [33mtrue[39m,
    code: [32m'ERR_ASSERTION'[39m,
    actual: [33mfalse[39m,
    expected: [33mtrue[39m,
    operator: [32m'=='[39m
  }

test at tests/portal-history.test.mjs:185:1
[31m✖ the configured two-minute timer runs the live refresh and can be disabled [90m(7.198917ms)[39m[39m
  ReferenceError [Error]: startLiveBlockPolling is not defined
      at startLiveLedgerPolling (eval at <anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-history.test.mjs:190:19), <anonymous>:4:5[90m)[39m
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-history.test.mjs:194:3[90m)[39m
  [90m    at Test.runInAsyncScope (node:async_hooks:206:9)[39m
  [90m    at Test.run (node:internal/test_runner/test:789:25)[39m
  [90m    at Test.processPendingSubtests (node:internal/test_runner/test:517:18)[39m
  [90m    at Test.postRun (node:internal/test_runner/test:885:19)[39m
  [90m    at Test.run (node:internal/test_runner/test:831:12)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m

test at tests/portal-record.test.mjs:225:1
[31m✖ a visible date lookup and record expansion share one transaction request [90m(20.931292ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  + actual - expected
  
  + undefined
  - true
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-record.test.mjs:234:25[90m)[39m
  [90m    at async Test.run (node:internal/test_runner/test:790:9)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m {
    generatedMessage: [33mtrue[39m,
    code: [32m'ERR_ASSERTION'[39m,
    actual: [90mundefined[39m,
    expected: [33mtrue[39m,
    operator: [32m'strictEqual'[39m
  }

test at tests/portal-record.test.mjs:702:1
[31m✖ twelve BSV transactions are labelled as one page with disabled navigation [90m(11.067417ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  + actual - expected
  
  + '◷ 0 shown · 13 loaded'
  - '12 BSV transactions · Page 1 of 1'
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-record.test.mjs:704:10[90m)[39m
  [90m    at Test.runInAsyncScope (node:async_hooks:206:9)[39m
  [90m    at Test.run (node:internal/test_runner/test:789:25)[39m
  [90m    at Test.processPendingSubtests (node:internal/test_runner/test:517:18)[39m
  [90m    at Test.postRun (node:internal/test_runner/test:885:19)[39m
  [90m    at Test.run (node:internal/test_runner/test:831:12)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m {
    generatedMessage: [33mtrue[39m,
    code: [32m'ERR_ASSERTION'[39m,
    actual: [32m'◷ 0 shown · 13 loaded'[39m,
    expected: [32m'12 BSV transactions · Page 1 of 1'[39m,
    operator: [32m'strictEqual'[39m
  }

test at tests/portal-record.test.mjs:712:1
[31m✖ filtered BSV navigation advances and returns across refreshed page buttons [90m(13.305651ms)[39m[39m
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /Page 1 of 3/. Input:
  
  ''
  
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-record.test.mjs:714:10[90m)[39m
  [90m    at Test.runInAsyncScope (node:async_hooks:206:9)[39m
  [90m    at Test.run (node:internal/test_runner/test:789:25)[39m
  [90m    at Test.processPendingSubtests (node:internal/test_runner/test:517:18)[39m
  [90m    at Test.postRun (node:internal/test_runner/test:885:19)[39m
  [90m    at Test.run (node:internal/test_runner/test:831:12)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m {
    generatedMessage: [33mtrue[39m,
    code: [32m'ERR_ASSERTION'[39m,
    actual: [32m''[39m,
    expected: [31m/Page 1 of 3/[39m,
    operator: [32m'match'[39m
  }

test at tests/portal-record.test.mjs:732:1
[31m✖ an unrelated EVM catalog refresh preserves the current BSV page [90m(38.940053ms)[39m[39m
  AssertionError [ERR_ASSERTION]: The expression evaluated to a falsy value:
  
    assert.ok(button)
  
      at Object.navigate [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-record.test.mjs:696:12[90m)[39m
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-record.test.mjs:735:5[90m)[39m
  [90m    at Test.runInAsyncScope (node:async_hooks:206:9)[39m
  [90m    at Test.run (node:internal/test_runner/test:789:25)[39m
  [90m    at Test.processPendingSubtests (node:internal/test_runner/test:517:18)[39m
  [90m    at Test.postRun (node:internal/test_runner/test:885:19)[39m
  [90m    at Test.run (node:internal/test_runner/test:831:12)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m {
    generatedMessage: [33mtrue[39m,
    code: [32m'ERR_ASSERTION'[39m,
    actual: [90mundefined[39m,
    expected: [33mtrue[39m,
    operator: [32m'=='[39m
  }
Core tests exit: 1

=== Archive diagnostics (no ingestion) ===
Archive revision: fe3d387f7b3d0879cbed095f727b550a55350a6f
Archive changed paths: 0
data/manifest.json
{"records": 21226}
data/coverage/bitcoin/thunderword-scan.json
{"nextBefore": "9e5b9641139fa4ee5ecdf38112e29b1346b9e577b4c2410becc2ad966a240e14", "complete": false}
data/coverage/bitcoin/thunderword.json
Not present
data/coverage/mvc/pilot.json
{"nextHeight": 201201, "nextOrdinal": 0, "lastCompleteHeight": 201202}
data/coverage/mvc/forward.json
{"nextHeight": 202174, "nextOrdinal": 162}
data/coverage/bsv/forward.json
Not present
Tracked Bitcoin JSON records: 500
test_bsv_catalog_and_cursor (test_bsv_ingest.BSVTests.test_bsv_catalog_and_cursor) ... ok
test_inventory_pages (test_bsv_ingest.BSVTests.test_inventory_pages) ... ok
test_wire_version_ten_is_not_mvc (test_bsv_ingest.BSVTests.test_wire_version_ten_is_not_mvc) ... ERROR
test_changed_block_rejected (test_mvc_ingest.CheckpointTests.test_changed_block_rejected) ... ok
test_enumeration_and_final_check_do_not_advance (test_mvc_ingest.CheckpointTests.test_enumeration_and_final_check_do_not_advance) ... ok
test_forward_checkpoint (test_mvc_ingest.CheckpointTests.test_forward_checkpoint) ... ok
test_resume_and_complete_across_batches (test_mvc_ingest.CheckpointTests.test_resume_and_complete_across_batches) ... ok
test_unavailable_transaction_prevents_complete_receipt (test_mvc_ingest.CheckpointTests.test_unavailable_transaction_prevents_complete_receipt) ... ok
test_inventory_is_independent_of_custody (test_mvc_ingest.LayoutTests.test_inventory_is_independent_of_custody) ... ok
test_iso_week_boundary (test_mvc_ingest.LayoutTests.test_iso_week_boundary) ... ok
test_mvc_partition_boundaries (test_mvc_ingest.LayoutTests.test_mvc_partition_boundaries) ... ok
test_preserve_native_and_metadata (test_mvc_ingest.NativeCustodyTests.test_preserve_native_and_metadata) ... ok
test_two_blocks_and_conflict (test_mvc_ingest.PreserveTests.test_two_blocks_and_conflict) ... MVC archive audit: 1 receipts, 1 selected records
MVC archive audit: 2 receipts, 2 selected records
ok
test_budget_and_independent_revisit (test_mvc_ingest.SelectionTests.test_budget_and_independent_revisit) ... ok
test_failed_transaction_does_not_block_next (test_mvc_ingest.SelectionTests.test_failed_transaction_does_not_block_next) ... ok
test_sparse_block_no_selection (test_mvc_ingest.SelectionTests.test_sparse_block_no_selection) ... ok
test_cursor_and_idempotence (test_thunderword_ingest.Tests.test_cursor_and_idempotence) ... ok
test_witness_and_legacy (test_thunderword_ingest.Tests.test_witness_and_legacy) ... ok
test_wrong_txid (test_thunderword_ingest.Tests.test_wrong_txid) ... ok

======================================================================
ERROR: test_wire_version_ten_is_not_mvc (test_bsv_ingest.BSVTests.test_wire_version_ten_is_not_mvc)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/mnt/volume_sfo3_03/chisel_2026/test_bsv_ingest.py", line 16, in test_wire_version_ten_is_not_mvc
    tx = decode(raw)
         ^^^^^^^^^^^
  File "/mnt/volume_sfo3_03/chisel/tools/bsv_skulker.py", line 54, in decode
    return decode_wire(raw, "bsv")
           ^^^^^^^^^^^^^^^^^^^^^^^
TypeError: decode() takes 1 positional argument but 2 were given

----------------------------------------------------------------------
Ran 19 tests in 0.041s

FAILED (errors=1)

Core tests exit: 1; Archive tests exit: 1 (125 = skipped)
CHISEL DEBUG COMPLETE 2026-12-13T23:54:22+00:00

Script done on 2026-12-13 23:54:22+00:00 [COMMAND_EXIT_CODE="0"]
