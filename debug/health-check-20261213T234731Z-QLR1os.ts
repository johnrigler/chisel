Script started on 2026-12-13 23:47:31+00:00 [COMMAND="bash /mnt/volume_sfo3_03/chisel/debug/health-check.sh --record" TERM="xterm-256color" TTY="/dev/pts/7" COLUMNS="100" LINES="50"]
Chisel health check: 2026-12-13T23:47:31+00:00
Core revision: 55c72b2689c1eaba4a156db15ad05e44cb1e6fb0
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
{
  "ok": true,
  "service": "chisel-fileproxy",
  "version": "1.0.0",
  "fileProxyVersion": "1.0.0",
  "root": "/mnt/volume_sfo3_03/fileProxy",
  "data_root": "/mnt/volume_sfo3_03/fileProxy/data",
  "capabilities": {
    "canonicalTransactionCache": true,
    "batchReindex": true,
    "unifiedSqliteIndex": false,
    "mainThunderwordCatalog": true,
    "tiktokThumbnails": true,
    "youtubeMetadata": true,
    "facebookMetadata": true,
    "chiselSharePages": true,
    "appendOnlyInteractions": true
  }
}
https://rigler.org/fileproxy/v1/health
{
  "ok": true,
  "service": "fileproxy",
  "version": 1,
  "fileProxyVersion": "1.0.0",
  "writeMode": "token",
  "writeTokenRequired": true
}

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
[32m✔ Portal status travels through the existing observer to the top panel as actual text [90m(45.260263ms)[39m[39m
[32m✔ idle changes the activity badge while keeping the last meaningful Portal message [90m(3.897324ms)[39m[39m
[32m✔ Portal errors display their actual reason and background status respects a latched error [90m(2.99427ms)[39m[39m
[32m✔ weekly catalog orders all-currency pages newest first, then optional coin pages [90m(19.845738ms)[39m[39m
[32m✔ weekly catalog rejects malformed paths, counts and out-of-year manifests [90m(1.28273ms)[39m[39m
[32m✔ weekly catalog accepts an empty snapshot but never a false total [90m(0.562328ms)[39m[39m
[31m✖ Bitcoin readable marker preserves one leading 1 and exact P2PKH payload [90m(50.235353ms)[39m[39m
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

[32m✔ locked public identity cannot silently use another address [90m(12.075656ms)[39m[39m
[32m✔ BTC marker decodes to version zero and zero HASH160, with chain-isolated indexes [90m(57.973648ms)[39m[39m
[32m✔ Bitcoin uses verified legacy outputs and preserves audited fee [90m(142.984457ms)[39m[39m
[32m✔ only confirmed UTXOs enter the writer; it never contacts another chain [90m(89.785776ms)[39m[39m
[32m✔ address evidence combines roles without asserting ownership [90m(3.710445ms)[39m[39m
[32m✔ address facet is case-sensitive and limited to the current ledger [90m(5.13777ms)[39m[39m
[32m✔ ZERO is exact native output evidence, independent of text and ledger [90m(2.395041ms)[39m[39m
[32m✔ application, collection and parent facets isolate same-chain records [90m(17.206319ms)[39m[39m
[32m✔ Bitcom B label preserves original protocol key and address [90m(7.123891ms)[39m[39m
[32m✔ the square covers every height once, from oldest at the top left to newest at the bottom right [90m(5.850059ms)[39m[39m
[32m✔ a visited subset is shaded separately from a fully complete square, partial work and errors [90m(29.415379ms)[39m[39m
[32m✔ reader travel never paints unreported blocks green [90m(1.363237ms)[39m[39m
[32m✔ early and recent readers stay distinct while the historical cursor remains available as saved detail [90m(3.370541ms)[39m[39m
[32m✔ stopped or stale reports cannot make readers appear to be running [90m(1.990198ms)[39m[39m
[32m✔ a live tip extends the whole-ledger denominator without inventing new scanned sections [90m(18.135236ms)[39m[39m
[32m✔ missing or invalid reader positions are not converted to block zero [90m(1.412755ms)[39m[39m
[32m✔ large exports are binned without exceeding JavaScript argument limits [90m(427.288238ms)[39m[39m
[32m✔ Apollo cursors have distinct markers and split when sharing a map cell [90m(2.085193ms)[39m[39m
[32m✔ recent discoveries use unique valid BSV IDs and preserve scanner discovery order [90m(1.840475ms)[39m[39m
[32m✔ the live historical sample preserves coverage, candidate ordering and original data scripts [90m(133.178238ms)[39m[39m
[32m✔ BSV identity stays separate from Bitcoin while duplicate BSV feed rows merge [90m(10.821637ms)[39m[39m
[32m✔ discovery feeds load even when the general mirror succeeds and use their own raw paths [90m(34.621785ms)[39m[39m
[32m✔ preview labels preserve incomplete payloads and partial block coverage [90m(21.062278ms)[39m[39m
[32m✔ BSV records have navigable URLs, note paths and activity identities [90m(10.731612ms)[39m[39m
[32m✔ coverage notes render as text, including provider errors and partial rows [90m(7.108682ms)[39m[39m
[32m✔ the Alice anchor preserves a hash-checked native transaction without adding block coverage [90m(61.853657ms)[39m[39m
[32m✔ coverage describes both cursor directions and saved daemon heartbeat as text [90m(6.610765ms)[39m[39m
[32m✔ external destinations use inscription output and recognized mint application [90m(3.173415ms)[39m[39m
[32m✔ inline image error is copyable and survives rebuilding the expanded record [90m(40.571416ms)[39m[39m
[32m✔ encrypted wrapper preserves exact envelope and summarizes only metadata [90m(157.296471ms)[39m[39m
[32m✔ portal does not insert encrypted raw transaction JSON into the document [90m(12.551459ms)[39m[39m
[32m✔ B files preserve push boundaries, declared metadata and truncated image signatures [90m(20.01466ms)[39m[39m
[32m✔ full output fetch uses the exact network/output and rejects mismatched cached bytes [90m(7.390581ms)[39m[39m
[32m✔ bundled image search finds seven actual B files and keeps chain and block scope [90m(2072.832201ms)[39m[39m
[32m✔ record controls, search results and file buttons retain node identity during refresh [90m(33.743191ms)[39m[39m
[32m✔ loading an image retains its button and image node across record refreshes [90m(12.60994ms)[39m[39m
[32m✔ Zoide transaction exact script prefix and MAP output [90m(9.714182ms)[39m[39m
[32m✔ complete GLB metadata and closing envelope [90m(5.77091ms)[39m[39m
[32m✔ archived parent has correct hash and MAP application [90m(18.141635ms)[39m[39m
[32m✔ BSV thumbnails resize decoded images, retrieve incomplete bytes and revoke source URLs [90m(20.579908ms)[39m[39m
[32m✔ BSV thumbnails participate in collapsed feed rendering and display invalidation [90m(1.440985ms)[39m[39m
[32m✔ persistent thumbnail keys separate BSV networks and cache only small PNG previews [90m(3.073716ms)[39m[39m
[32m✔ the visible thumbnail scheduler reads the persistent cache before hydrating transaction data [90m(0.646876ms)[39m[39m
[32m✔ shared thumbnail inventory is checked before raw recovery and contribution is opt-in [90m(0.461043ms)[39m[39m
[32m✔ Twetch compound post and truncated PNG prefix [90m(14.190477ms)[39m[39m
BSV output roundtrip and Send registry checks passed
[32m✔ /mnt/volume_sfo3_03/chisel/tests/bsv-write.test.mjs [90m(1112.604795ms)[39m[39m
[32m✔ CertLedger handoff reconstructs the fixed tags and 71-byte ASCII without trusting imported outputs [90m(6.266658ms)[39m[39m
[32m✔ the existing Send artifact loader accepts the CertLedger plan, replaces recipients and leaves signing to review [90m(13.617919ms)[39m[39m
[32m✔ CertLedger review refreshes a changed URL fragment instead of retaining an earlier digest [90m(10.330913ms)[39m[39m
[32m✔ the contract factory can load the canonical Chisel artifact from the repository [90m(3.621689ms)[39m[39m
[32m✔ native solc build writes a deterministic, checked, cross-chain artifact [90m(1101.315492ms)[39m[39m
[32m✔ the existing deployment engine accepts that manifest and preserves chain selection [90m(18.479662ms)[39m[39m
[32m✔ Thunderword formatting stays entirely in JavaScript and is round-trip safe [90m(5.998557ms)[39m[39m
[32m✔ composite call supports all sections or any omitted section [90m(1.92594ms)[39m[39m
[32m✔ best-effort allows zero addresses, zero amounts, and deliberate underfunding [90m(2.958362ms)[39m[39m
[32m✔ checked transfers validate recipients and exactly funded native value [90m(0.966566ms)[39m[39m
[32m✔ JavaScript rejects malformed calldata and money fields before wallet interaction [90m(1.059485ms)[39m[39m
[32m✔ adapter emits a reviewed-call payload, never sends or hardcodes a deployment [90m(0.9945ms)[39m[39m
[32m✔ Solidity exposes the optional operations and limits spending to msg.value [90m(16.018988ms)[39m[39m
[32m✔ shared parser uses real OP_RETURN bytes; Node and browser agree [90m(193.467504ms)[39m[39m
[32m✔ thumbnail candidate comes from the BSV media parser [90m(1.845694ms)[39m[39m
[32m✔ Bitcom text uses actual payload rather than protocol fields [90m(2.749007ms)[39m[39m
[32m✔ partial UTF-8 text keeps its valid prefix and does not affect the next file [90m(0.953731ms)[39m[39m
[32m✔ MVC MetaID public payload uses shared decoder and Node parity [90m(176.626869ms)[39m[39m
[32m✔ MVC MetaID 1.0.0 recognizes JSON and JPEG without accepting unknown or encrypted versions [90m(13.222441ms)[39m[39m
[32m✔ observed MVC SimpleNote 1.0.1 envelope preserves native JSON and version [90m(3.759918ms)[39m[39m
[32m✔ Bitcom B and MetaID recognition is independent of ledger [90m(12.071477ms)[39m[39m
[32m✔ Commons SHA-256 handoff preserves complete hash and correct transport [90m(3.217978ms)[39m[39m
[32m✔ input normalization and invalid data rejection [90m(1.093429ms)[39m[39m
[32m✔ closed previews bound prose but retain complete multiline source [90m(6.368579ms)[39m[39m
[32m✔ bare and JSON-carried base64 raster images are recognized without a protocol marker [90m(3.380633ms)[39m[39m
[32m✔ headings collapse whitespace and never exceed 120 characters [90m(1.608832ms)[39m[39m
[32m✔ BLE connection is reused for successive jobs with the verified packet pacing [90m(10.472556ms)[39m[39m
[32m✔ Serial chooser is reused and each job releases its writer and port [90m(3.412509ms)[39m[39m
[32m✔ Serial failure reports accepted bytes, closes cleanly, and never retries [90m(1.98259ms)[39m[39m
[32m✔ overlapping Serial jobs are rejected without opening another writer [90m(1.789941ms)[39m[39m
[32m✔ a print session keeps the visible screen awake and removes its leave guard when finished [90m(2.579743ms)[39m[39m
[32m✔ a wake lock arriving after a print finishes is released instead of leaking [90m(1.721145ms)[39m[39m
[32m✔ wake-lock denial does not reject the print session [90m(3.930539ms)[39m[39m
[32m✔ published Bitcoin derivation vectors and alternate encodings [90m(324.983149ms)[39m[39m
[32m✔ finds hardened account and change branch, including nonstandard purpose [90m(161.156129ms)[39m[39m
[32m✔ rejects checksum errors and oversized ranges; supports cancellation [90m(24.613192ms)[39m[39m
[32m✔ failed pictures retain their actual resource URL without reporting a JavaScript failure [90m(44.947271ms)[39m[39m
[32m✔ a script resource failure names the asset and remains an error [90m(7.581825ms)[39m[39m
[32m✔ stylesheets remain errors while optional icons and media remain resource warnings [90m(24.163493ms)[39m[39m
[32m✔ real runtime errors retain their source, location and stack [90m(9.588774ms)[39m[39m
[32m✔ opaque runtime errors do not invent a failed script resource [90m(11.770861ms)[39m[39m
[32m✔ failed inline image payloads are not copied into activity or debug output [90m(8.156931ms)[39m[39m
[32m✔ actual messages and stack traces survive export while credentials, query values and key material do not [90m(8.336984ms)[39m[39m
[32m✔ promise rejections retain the reason and stack instead of only the Error type [90m(7.464192ms)[39m[39m
[32m✔ snapshot distinguishes entered and configured ports and Send currency from the Portal account [90m(7.315156ms)[39m[39m
[32m✔ requests to explicit 7799 and 47799 endpoints are preserved and failures record the exact port and status [90m(68.091573ms)[39m[39m
[32m✔ network failures and malformed JSON preserve their actual causes [90m(31.948976ms)[39m[39m
[32m✔ POST failures log request metadata without persisting the posted transaction [90m(7.91254ms)[39m[39m
[32m✔ diagnostics exceptions cannot change successful requests or hide the original failure [90m(15.431052ms)[39m[39m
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
[31m✖ /mnt/volume_sfo3_03/chisel/tests/ecash-etch.test.mjs [90m(262.733162ms)[39m[39m
  [32m'test failed'[39m

[32m✔ deployer-supplied Chisel address is registered separately from Gomez and Jethro [90m(2.412707ms)[39m[39m
[32m✔ Chisel allowlist encodes every supported method with exact native value [90m(3.859135ms)[39m[39m
[32m✔ Chisel rejects invalid payment, log and artifact input before wallet interaction [90m(1.273087ms)[39m[39m
[32m✔ Chisel wallet simulation keeps payment value and sends only after explicit submit [90m(5.035482ms)[39m[39m
[32m✔ Chisel review blocks missing code, wrong chain, and reverted simulation [90m(2.112584ms)[39m[39m
[32m✔ original Gomez transaction inputs recover ASCII and HTML despite generic saved metadata [90m(11.968754ms)[39m[39m
[32m✔ legacy Gomez UTF-8 image repairs to the original 300 by 164 PNG bytes [90m(65.547216ms)[39m[39m
[32m✔ receiver word padding, Unicode and uint256 amounts are preserved without numeric rounding [90m(11.785775ms)[39m[39m
[32m✔ known selectors validate dynamic offsets, lengths and address padding; unknown inputs stay unknown [90m(4.271278ms)[39m[39m
[32m✔ the existing Jethro two-string ABI also decodes without a wallet library in the reader [90m(2.153666ms)[39m[39m
[32m✔ SVG icon seed and plan match exactly [90m(32.650065ms)[39m[39m
[32m✔ EVM factory exposes the SVG preset and after-deployment warning [90m(1.179284ms)[39m[39m
[32m✔ accepts minimal artifact and solc Standard JSON, rejects unlinked bytecode [90m(3.345036ms)[39m[39m
[32m✔ rejects an artifact with a mismatched declared creation hash [90m(14.608149ms)[39m[39m
[32m✔ enforces chain selection, no implicit connect and rejects missing constructor args [90m(3.968495ms)[39m[39m
[32m✔ review does not send; sender and network are revalidated before sending [90m(3.066641ms)[39m[39m
[32m✔ receipt distinguishes pending, failed and mined with exact runtime match [90m(2.55622ms)[39m[39m
[32m✔ switches injected provider with hex chain ID and skips request when already selected [90m(2.484707ms)[39m[39m
[32m✔ handles rejected, unknown, and ineffective chain-switch requests [90m(1.454634ms)[39m[39m
[32m✔ ABI encodes dynamic strings with correct head-relative offsets [90m(1.865472ms)[39m[39m
[32m✔ M64 constructor encodes all eight values and primary/secondary byte arrays [90m(17.980664ms)[39m[39m
[32m✔ constructor validation rejects bad hex, unsigned range and wrong counts before gas estimation [90m(3.296309ms)[39m[39m
[32m✔ supports fixed arrays, nested dynamic tuples, bool, address, signed ints, fixed bytes [90m(1.061896ms)[39m[39m
[32m✔ rejects ABI-encoded initcode beyond EIP-3860 bound [90m(0.968462ms)[39m[39m
[32m✔ runtime comparison honors only Solidity compiler-declared immutable locations [90m(0.85452ms)[39m[39m
[32m✔ Solidity Standard JSON immutableReferences propagate to reviewed artifacts and receipts [90m(2.665134ms)[39m[39m
[32m✔ read-only M64 inspector validates language, counts and snapshot digests without signing [90m(2.834488ms)[39m[39m
[32m✔ WIF network prefix and compression do not change Polygon identity [90m(91.560217ms)[39m[39m
[32m✔ local signer uses only raw signed Polygon bytes and locks on demand [90m(27.067463ms)[39m[39m
[32m✔ broadcast displays upstream RPC error and code without exposing signed bytes [90m(10.215096ms)[39m[39m
[32m✔ Polygon fee floor, manual fee caps, gas limit and reviewed signed values [90m(7.807452ms)[39m[39m
[32m✔ explicit Polygon gas tip rejection is retryable only after negative hash lookup [90m(7.728634ms)[39m[39m
[32m✔ shared key boundary accepts raw and WIF forms with identical EVM identity [90m(5.038164ms)[39m[39m
[32m✔ EVM workbench registers the all-ones recipient on Polygon 137, not Ethereum 1 [90m(3.22808ms)[39m[39m
[32m✔ Portal makes the saved Polygon stream selectable and preserves record identity [90m(1.171197ms)[39m[39m
[32m✔ This change leaves Bitcoin support optional and untouched [90m(0.583198ms)[39m[39m
[32m✔ Polygon workbench uses a bundled ethers UMD script [90m(11.006467ms)[39m[39m
[32m✔ main Send navigation retains the Polygon workbench [90m(5.384172ms)[39m[39m
[32m✔ an explicit Gomez Portal record opens Portal while a bare EVM link opens the workbench [90m(14.667457ms)[39m[39m
[32m✔ both EVM write panels mount using one wallet discovery and separate reviewed calls [90m(17.133326ms)[39m[39m
[32m✔ Gomez owner-only revert displays the error and does not permit a send [90m(5.491959ms)[39m[39m
[32m✔ editing Gomez fields invalidates approved calldata [90m(3.66081ms)[39m[39m
[32m✔ Chisel wallet writer renders, reviews and changes methods without sending [90m(6.666485ms)[39m[39m
[32m✔ Chisel invalid amounts fail before simulation and sending [90m(2.7102ms)[39m[39m
[32m✔ Polygon short-text handoff preloads only public bytes; wallet review remains explicit [90m(4.954476ms)[39m[39m
[32m✔ contract registry separates shared ABI, implementation and deployed Polygon address [90m(2.980789ms)[39m[39m
[32m✔ Jethro calldata retains exact Unicode and never signs or sends in the build stage [90m(2.042901ms)[39m[39m
[32m✔ Gomez registry encodes four address/uint256 pairs with exact, decimal-string amounts [90m(3.736925ms)[39m[39m
[32m✔ Gomez rejects malformed input before wallet interaction [90m(1.713676ms)[39m[39m
[32m✔ wallet connect, simulation and gas review never send a transaction [90m(3.523037ms)[39m[39m
[32m✔ Gomez wallet review simulates tell, checks code, and sends only approved calldata [90m(3.887406ms)[39m[39m
[32m✔ Gomez owner-only revert, wrong chain, missing code and stale review prevent sends [90m(5.53129ms)[39m[39m
[32m✔ wrong chain, no bytecode, and simulation failure all stop before send [90m(1.708934ms)[39m[39m
[32m✔ only exact previously reviewed calldata can be sent; a send cannot be replayed [90m(1.872784ms)[39m[39m
[32m✔ account changes, chain changes, code changes, and invalidation block stale submission [90m(2.791162ms)[39m[39m
[32m✔ an input or wallet change during asynchronous review cannot reactivate a stale send [90m(28.297835ms)[39m[39m
[32m✔ transaction receipt distinguishes pending, confirmed, and reverted execution [90m(3.157223ms)[39m[39m
[32m✔ EVM workbench includes the writer scripts and explicit review and send controls [90m(10.682887ms)[39m[39m
[32m✔ identical Polygon intent cannot be resent through a fresh writer and review [90m(2.329367ms)[39m[39m
[32m✔ ambiguous wallet outcome stays blocked on new review [90m(1.635043ms)[39m[39m
[32m✔ unloaded identity leaves the Send currency unchanged [90m(20.172364ms)[39m[39m
[32m✔ loaded Litecoin identity shows LTC instead of unrelated RVN [90m(4.660769ms)[39m[39m
[32m✔ loaded identity network is displayed in every Chisel mode [90m(7.913815ms)[39m[39m
[32m✔ account-only network choice labels the header without changing its selected chain [90m(3.868672ms)[39m[39m
[32m✔ Polygon Send displays POL even when Portal has a loaded LTC account [90m(3.77258ms)[39m[39m
[32m✔ same Chisel key produces known Bitcoin address and legacy Litecoin address [90m(256.348559ms)[39m[39m
[32m✔ format change updates the public output with the same key [90m(104.15898ms)[39m[39m
[32m✔ standard 24-word phrase recovers; invalid phrase rejects [90m(34.020187ms)[39m[39m
[32m✔ production Noble transaction and identity signing preserve known-good bytes without legacy signing [90m(119.373356ms)[39m[39m
[32m✔ high-S signature twins, invalid keys, altered payloads and malformed signatures are rejected [90m(5.253924ms)[39m[39m
[32m✔ canonical signing rejects exotic objects, getters, cycles, sparse arrays, hidden and unsupported values [90m(1.112325ms)[39m[39m
[32m✔ artifact signing snapshots JSON before awaiting cryptography [90m(12.678274ms)[39m[39m
[32m✔ Noble signs all 253 inputs with canonical CompactSize and locally verifiable signatures [90m(2802.546844ms)[39m[39m
[32m✔ a missing Noble vendor cannot silently fall back to legacy signing [90m(9.655287ms)[39m[39m
[32m✔ arrival, selection, engagement and comment are separate dated documents in reverse server order [90m(39.925327ms)[39m[39m
[32m✔ an unavailable API retains an exportable outbox across reload and never fabricates server confirmation [90m(2.126097ms)[39m[39m
[32m✔ retry after a lost write response reuses the same ID and creates no duplicate comment [90m(1.413166ms)[39m[39m
[32m✔ a busy shared history pages backward while preserving older entries when newer activity arrives [90m(66.231076ms)[39m[39m
[32m✔ catching up more than one page of new visitors does not skip the gap between the old and new heads [90m(73.285284ms)[39m[39m
[32m✔ comments are scoped by currency, transaction, EVM source and chain [90m(5.9466ms)[39m[39m
[32m✔ an authenticated comment signs its exact text, date and record, and binds the signature to a Litecoin identity [90m(131.11163ms)[39m[39m
[32m✔ an available identity cannot silently fall back to an unsigned comment if signing fails [90m(2.478378ms)[39m[39m
[32m✔ the scoped signer refuses non-comment payloads and a changed identity during signing [90m(8.886498ms)[39m[39m
[32m✔ pausing activity still allows explicit comments and clearing local data erases unsent entries [90m(1.54498ms)[39m[39m
[32m✔ changing API endpoints never sends a previous endpoint's pending history to the new server [90m(0.982373ms)[39m[39m
[32m✔ history schema excludes arbitrary fields and private or credential-bearing record sources [90m(2.42411ms)[39m[39m
[32m✔ Viewing now starts collapsed and the one-line summary follows the latest activity [90m(27.976584ms)[39m[39m
[32m✔ Viewing now links its dated synopsis back to the selected record and polls the shared API [90m(5.760016ms)[39m[39m
[32m✔ background interaction updates preserve a comment draft, focus and caret [90m(5.277479ms)[39m[39m
[32m✔ posting two comments appends both texts and dates instead of replacing the first comment or record note [90m(6.364099ms)[39m[39m
[32m✔ unsigned comments render literal text and a failed signer leaves the comment draft intact [90m(6.032792ms)[39m[39m
[32m✔ a verified signed comment shows its Litecoin author and exports the exact signature footer [90m(126.887598ms)[39m[39m
[32m✔ an unavailable API keeps a posted comment locally, marks it pending, and reports the missing shared service [90m(5.282981ms)[39m[39m
[32m✔ an unavailable comment API is not presented as an empty confirmed comment history [90m(4.318784ms)[39m[39m
[32m✔ the published synthetic signed-comment vector verifies with the production Noble backend [90m(18.749885ms)[39m[39m
[32m✔ the actual Portal history descriptor uses lossless binary text and includes only demonstrably shared notes [90m(11.251542ms)[39m[39m
[32m✔ Polygon Chisel and Thunderword records have valid distinct comment identities [90m(1.229337ms)[39m[39m
[32m✔ root JavaScript modules stay under js; service worker retains root scope [90m(13.337371ms)[39m[39m
[31m✖ Litecoin receipt loader resolves its sibling exactly once under arbitrary site prefixes [90m(5.117855ms)[39m[39m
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
[31m✖ /mnt/volume_sfo3_03/chisel/tests/keeper-signing.test.mjs [90m(231.076534ms)[39m[39m
  [32m'test failed'[39m

[32m✔ portal rejects executable links at rendering time and removes stale hrefs [90m(22.577753ms)[39m[39m
[32m✔ portal anchor writes use checked links or a locally generated download Blob [90m(9.081189ms)[39m[39m
[31m✖ CSP authorizes the exact inline scripts and limits script and object execution [90m(30.373967ms)[39m[39m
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

[32m✔ main page script assets exist and load Noble before identity and Send [90m(84.821683ms)[39m[39m
[32m✔ vendored QR libraries initialize with dynamic string compilation disabled [90m(44.005704ms)[39m[39m
[32m✔ SimpleBuzz retains original content and resolves native references [90m(4.097612ms)[39m[39m
[32m✔ ledger text stays text; native references become anchors without fetching [90m(1.959288ms)[39m[39m
[32m✔ qualified MVC Buzz and files retain short protocol headings and decoded text [90m(1.011037ms)[39m[39m
[32m✔ Buzz image references are derived from the public envelope without a fetch [90m(0.541669ms)[39m[39m
[32m✔ MVC discovery keeps the complete PIN and selects the explicit explorer route [90m(1.715193ms)[39m[39m
[32m✔ protocol inventory counts unique MVC transactions, not file or duplicate row counts [90m(14.862621ms)[39m[39m
[32m✔ SimpleNote presents the exact Markdown body and distinct source PINs safely [90m(2.430168ms)[39m[39m
[32m✔ MVC is first-class in main portal and discovery [90m(16.789274ms)[39m[39m
[32m✔ the bare Chisel URL boots straight into Portal without adding a mode query [90m(3.110708ms)[39m[39m
[32m✔ About is a first-class tab with its own panel [90m(0.622022ms)[39m[39m
[32m✔ old Start links now lead to About while Examples and Tools remain accessible [90m(0.718425ms)[39m[39m
[32m✔ About explains current work, the author, and a public contact route [90m(0.435266ms)[39m[39m
[32m✔ one private key gives known P2PKH addresses on four explicit networks [90m(62.691954ms)[39m[39m
[32m✔ WIF conversion preserves the scalar and uncompressed public-key choice across networks [90m(24.855983ms)[39m[39m
[32m✔ invalid scalar, checksum errors and wrong-network addresses fail before requests [90m(17.560512ms)[39m[39m
[32m✔ same testnet address queries separate BTC and BSV providers and includes pending spending [90m(75.011854ms)[39m[39m
[32m✔ provider failure or malformed balance is never reported as a zero balance [90m(97.505677ms)[39m[39m
[32m✔ raw transaction lookup checks the requested TXID against independently hashed bytes [90m(9.382303ms)[39m[39m
[32m✔ a late balance response from a previous network cannot replace the active view [90m(3.979849ms)[39m[39m
[32m✔ public identity events preserve compression without exposing WIF or private key [90m(53.245133ms)[39m[39m
[32m✔ testnet funding and network choice are available in the static app and external driver [90m(30.038381ms)[39m[39m
[32m✔ Polygon hex, foreign WIF and native WIF converge on one Bitcoin identity locally [90m(31.314505ms)[39m[39m
[32m✔ real trapezoid bytes reconstruct the documented function from binary and ASCII-hex roots [90m(11.042444ms)[39m[39m
[32m✔ function descriptors and display formatting preserve executable source and strings [90m(6.871547ms)[39m[39m
[32m✔ note UI reconstructs without running, draws only after Run and restores completed output [90m(19.952831ms)[39m[39m
[32m✔ runner starts only for parent requests, bounds work and ignores late results from replaced jobs [90m(4.929744ms)[39m[39m
[32m✔ actual worker executes the reconstructed trapezoid and returns canvas pixels or a function error [90m(6.63876ms)[39m[39m
[32m✔ short Polygon share contains exact UTF-8 bytes and only public text [90m(18.313861ms)[39m[39m
[32m✔ decode Chisel logRecord calldata and reject truncation [90m(6.610825ms)[39m[39m
[32m✔ decode execute with one payment plus log [90m(8.772508ms)[39m[39m
[32m✔ MetaMask route retains only public draft and wallet preference [90m(6.385741ms)[39m[39m
[32m✔ annual archive registry is explicit and complete [90m(7.384634ms)[39m[39m
[32m✔ selected archives load on demand, share pending requests and refresh explicitly [90m(2.719452ms)[39m[39m
[32m✔ a failed archive load can be retried [90m(3.229652ms)[39m[39m
[32m✔ weekly archive loads one bounded catalog and falls back when invalid [90m(4.552322ms)[39m[39m
[32m✔ a repeated multi-currency catalog reuses its index and all inventories without fetching transaction bodies [90m(32.08045ms)[39m[39m
[32m✔ simultaneous manifest/index reads and repeated transaction reads share their pending fetches [90m(11.15452ms)[39m[39m
[32m✔ catalogs revalidate after five minutes and explicit refresh bypasses fresh cached content [90m(7.409661ms)[39m[39m
[32m✔ transaction files survive transient failures with bounded stale reuse and a retry pause [90m(8.829808ms)[39m[39m
[32m✔ fresh cached files stay readable offline without claiming a new live ledger observation [90m(5.003267ms)[39m[39m
[32m✔ invalid JSON, mismatched identities and hard HTTP failures cannot hide behind stale cache entries [90m(23.485769ms)[39m[39m
[32m✔ chain identities stay distinct and credential-bearing URLs are never persisted [90m(6.131446ms)[39m[39m
[32m✔ storage limits evict least recently used files, account for UTF-8 bytes and skip oversized payloads [90m(3.966617ms)[39m[39m
[32m✔ clearing catalogs preserves transaction files and fences late downloads from an older generation [90m(3.392451ms)[39m[39m
[32m✔ thumbnail entries share bounded storage and are removed by the cache clear control [90m(3.486246ms)[39m[39m
[32m✔ full hex and actual Twetch URL only [90m(7.756663ms)[39m[39m
[32m✔ static first, then BSV provider only on miss [90m(5.780904ms)[39m[39m
[32m✔ explicit recovery follows a known annual archive and validates exact catalog identity [90m(4.203728ms)[39m[39m
[32m✔ unknown archive year falls back to exact BSV provider without scanning all archives [90m(3.201056ms)[39m[39m
[32m✔ ordinary expansion enables explicit lookup without enabling it for background hydration [90m(1.498417ms)[39m[39m
[32m✔ FileProxy controls require confirmed current connection and redraw on transition [90m(11.22114ms)[39m[39m
[32m✔ expanded and collapsed records gate server controls, not JSON exports [90m(4.974291ms)[39m[39m
[32m✔ a date lookup completing after reset cannot clear the new load pending flag [90m(4.824131ms)[39m[39m
[32m✔ visible ledger data returns before a slow FileProxy save completes [90m(2.243713ms)[39m[39m
[32m✔ Esplora incoming and outgoing amounts are per-address net, not all outputs [90m(1.787353ms)[39m[39m
[32m✔ Bitcoin Core decimal LTC amounts convert to integer satoshis [90m(0.583552ms)[39m[39m
[32m✔ unknown addresses, missing values and unsafe numbers do not invent a net [90m(1.191047ms)[39m[39m
[32m✔ fees are derived only when all input and output values are present [90m(0.789096ms)[39m[39m
[32m✔ non-Litecoin transactions do not get LTC satoshi interpretations [90m(0.44285ms)[39m[39m
[32m✔ silent background hydration does not trigger the blocking transaction spinner [90m(1.046121ms)[39m[39m
[32m✔ BlockCypher outputs and previous output_value supply a visible amount [90m(0.836743ms)[39m[39m
[32m✔ Insight normalization aliases do not turn decimal LTC into satoshi integers [90m(0.621983ms)[39m[39m
[32m✔ BlockCypher transactions are treated as full UTXO rows [90m(1.514749ms)[39m[39m
[32m✔ expanded Litecoin view renders two transaction-flow tables while retaining raw JSON [90m(1.053355ms)[39m[39m
[32m✔ transaction-flow output targets label zero-value scripts [90m(2.285119ms)[39m[39m
[32m✔ base58 LTC addresses use exact case for per-address net calculations [90m(0.564702ms)[39m[39m
[32m✔ coinbase and OP_RETURN rows remain visible with sensible labels [90m(1.034811ms)[39m[39m
[32m✔ expanded Litecoin view keeps ledger flow ahead of supporting artifacts after the leading media preview [90m(1.100886ms)[39m[39m
[32m✔ Blockchair is a mainnet verification option without becoming a JSON API [90m(40.611441ms)[39m[39m
[32m✔ BlockCypher history follows every before cursor and reads confirmation timestamps [90m(55.273818ms)[39m[39m
[32m✔ Esplora failover pages all confirmed history after the first 25 while retaining mempool rows [90m(13.101372ms)[39m[39m
[32m✔ an unavailable older page preserves new rows and is retried instead of claiming complete history [90m(55.642062ms)[39m[39m
[32m✔ repeated pages terminate with a partial-history warning instead of an infinite loop [90m(7.155597ms)[39m[39m
[32m✔ new transactions stream into Portal before older pages finish, with pending first and no duplicate rows [90m(27.392072ms)[39m[39m
[32m✔ a FileProxy record is navy until ledger history confirms the same transaction [90m(29.767242ms)[39m[39m
[32m✔ only a complete history permits refresh to stop at a previously known confirmed transaction [90m(21.901429ms)[39m[39m
[32m✔ retrying an older page first catches up with new pages before resuming the previously covered history [90m(18.446101ms)[39m[39m
[31m✖ the configured two-minute timer runs the live refresh and can be disabled [90m(8.453052ms)[39m[39m
  ReferenceError [Error]: startLiveBlockPolling is not defined
      at startLiveLedgerPolling (eval at <anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-history.test.mjs:190:19), <anonymous>:4:5[90m)[39m
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-history.test.mjs:194:3[90m)[39m
  [90m    at Test.runInAsyncScope (node:async_hooks:206:9)[39m
  [90m    at Test.run (node:internal/test_runner/test:789:25)[39m
  [90m    at Test.processPendingSubtests (node:internal/test_runner/test:517:18)[39m
  [90m    at Test.postRun (node:internal/test_runner/test:885:19)[39m
  [90m    at Test.run (node:internal/test_runner/test:831:12)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m

[32m✔ saved account history restores immediately offline with its own address and cannot overwrite fresher live rows [90m(27.796293ms)[39m[39m
[32m✔ recent decoded text and media survive a reset, a sparse index refresh and a new page load [90m(24.309486ms)[39m[39m
[32m✔ FileProxy background reads hydrate the visible recent page before older records in index order [90m(21.914802ms)[39m[39m
[32m✔ a hung Python API times out once, then catalog and transaction reads use static HTTP [90m(78.549698ms)[39m[39m
[32m✔ the pasted HTTP directory remains unchanged and works without any Python or ledger request [90m(14.108909ms)[39m[39m
[32m✔ static HTTP hydration fills the visible recent records before older history [90m(25.650682ms)[39m[39m
[32m✔ recent presentation cache stays bounded and excludes unrelated summary fields [90m(23.518945ms)[39m[39m
[32m✔ a slow transaction read finishing after reset cannot repopulate the cleared stream [90m(11.602978ms)[39m[39m
[32m✔ refresh is throttled on return, skips hidden/other-mode pages, and suppresses overlapping requests [90m(19.712199ms)[39m[39m
[32m✔ a new confirmed ledger read retains reviewed media and supplies the sent row's final timestamp [90m(12.397553ms)[39m[39m
[32m✔ clearing the Portal word search preserves identity and source selection [90m(7.886783ms)[39m[39m
[32m✔ direct Polygon calldata supplies the title without FileProxy [90m(14.342712ms)[39m[39m
[32m✔ evm multiline bytes use a literal pre and are not classified as YAML [90m(5.834199ms)[39m[39m
[32m✔ litecoin multiline bytes use a literal pre and are not classified as YAML [90m(0.93219ms)[39m[39m
[32m✔ digibyte multiline bytes use a literal pre and are not classified as YAML [90m(0.468117ms)[39m[39m
[32m✔ bsv multiline bytes use a literal pre and are not classified as YAML [90m(0.483439ms)[39m[39m
[32m✔ ravencoin multiline bytes use a literal pre and are not classified as YAML [90m(0.667416ms)[39m[39m
[32m✔ multiline disclosure does not replace or truncate the stored pre [90m(1.106259ms)[39m[39m
[32m✔ MVC and SPACE rows link to their native transaction explorer [90m(5.475638ms)[39m[39m
[32m✔ MAN links use the owner output rather than the data output [90m(3.549965ms)[39m[39m
[32m✔ Agent Browser opens Buzz using the protocol route and preserves the MAN PIN [90m(4.650509ms)[39m[39m
[32m✔ legacy category, note and fix migrate into one blob without losing text or duplicating it [90m(4.649587ms)[39m[39m
[32m✔ metadata is an optional bounded JSON object and supports notes without text [90m(2.091446ms)[39m[39m
[32m✔ note files use chain/TXID identity and separate EVM source views and networks [90m(2.217733ms)[39m[39m
[32m✔ a note from another transaction or format cannot attach to this record [90m(1.127581ms)[39m[39m
[32m✔ the published trapezoid note identifies the real first chunk and both continuation records [90m(22.463719ms)[39m[39m
[32m✔ an extra upward swipe at the list bottom advances exactly once and reveals the first new record [90m(10.51957ms)[39m[39m
[32m✔ ordinary scrolling to the bottom needs a separate swipe before changing page [90m(2.329945ms)[39m[39m
[32m✔ short, downward and horizontal gestures do not change pages [90m(7.529218ms)[39m[39m
[32m✔ nested readers, editable fields, multitouch and cancelled touches retain native behavior [90m(9.589803ms)[39m[39m
[32m✔ the last or only page, other modes and open records never paginate by swiping [90m(8.925183ms)[39m[39m
[32m✔ a view change during a touch cancels the pending page turn [90m(7.22829ms)[39m[39m
[32m✔ mobile results can turn once the pager is visible without scrolling through settings [90m(4.482918ms)[39m[39m
[32m✔ the document bottom also works below the results, but not inside an unfinished desktop list [90m(17.283248ms)[39m[39m
[32m✔ fractional scroll positions are accepted at the boundary and downward top swipes return one page [90m(3.730449ms)[39m[39m
[32m✔ the screenshot transaction is 80 binary bytes, preserved exactly as HEX and Base64 [90m(4.567017ms)[39m[39m
[32m✔ ASCII, Unicode and Base64 text retain their literal bytes and text [90m(2.738988ms)[39m[39m
[32m✔ control bytes and invalid UTF-8 never become replacement-character text [90m(1.50633ms)[39m[39m
[32m✔ push lengths, multiple pushes and truncated scripts preserve boundaries without inventing data [90m(1.301061ms)[39m[39m
[32m✔ Base64 conversion round-trips every byte value without browser or Node-specific encoders [90m(52.016309ms)[39m[39m
[32m✔ BSV OP_FALSE OP_RETURN keeps the original script and recognizes provider truncation [90m(1.171889ms)[39m[39m
[32m✔ public receipt is reconstructed from the sent bytes and keeps only matching reviewed metadata [90m(28.313012ms)[39m[39m
[32m✔ broadcast immediately emits a pending record before any ledger read and duplicate acceptance reuses its TXID [90m(14.434444ms)[39m[39m
[32m✔ not-found, mismatched bytes and a TXID-only response stay pending and schedule another live read [90m(11.49901ms)[39m[39m
[32m✔ an independent exact byte read changes the existing record to seen, without claiming a block confirmation [90m(6.400499ms)[39m[39m
[32m✔ overlapping retries never launch a second read for the same transaction [90m(7.727347ms)[39m[39m
[32m✔ a timeout retains the in-flight reader so a retry cannot multiply hanging network requests [90m(5.313455ms)[39m[39m
[32m✔ reload restores the public receipt as pending and ignores a persisted seen claim [90m(21.428578ms)[39m[39m
[32m✔ mainnet and testnet receipts never share the same chain key or output address prefix [90m(8.913622ms)[39m[39m
[32m✔ one read budget bounds transactions and notes while reserving a slot for an opened record [90m(15.792035ms)[39m[39m
[32m✔ a second consumer promotes and shares the queued transaction instead of starting another read [90m(5.174879ms)[39m[39m
[32m✔ visible work precedes history and newer history precedes older records [90m(2.658804ms)[39m[39m
[32m✔ changing pages reprioritizes pending owners without recreating their requests [90m(2.194236ms)[39m[39m
[32m✔ reset cancels obsolete callers and their queued work without freeing active network slots early [90m(2.134319ms)[39m[39m
[32m✔ replaced row owners cannot inherit or complete one another's request [90m(2.093968ms)[39m[39m
[32m✔ a failed read releases its slot and permits an explicit retry of the same key [90m(1.543374ms)[39m[39m
[32m✔ record URLs preserve the app/IPFS path, identify currency and source, and exclude unrelated state [90m(69.102294ms)[39m[39m
[32m✔ compact Base58 links round-trip full hashes and fit an 80-byte Pages payload [90m(15.356293ms)[39m[39m
[32m✔ unqualified fragment displays every matching record rather than selecting one currency [90m(12.261083ms)[39m[39m
[32m✔ shared links exclude API credentials, private hosts and token-bearing source URLs [90m(8.232522ms)[39m[39m
[32m✔ open and Back preserve the existing list nodes, page, filter, expansion and scroll with no network reads [90m(110.448226ms)[39m[39m
[32m✔ a fresh record URL reads its direct JSON source without an index, Python or ledger request [90m(46.677714ms)[39m[39m
[32m✔ returning while a record is loading prevents a late completion from reopening the page [90m(16.148438ms)[39m[39m
[32m✔ opening a record already loading in the background shares its pending read [90m(33.365429ms)[39m[39m
[31m✖ a visible date lookup and record expansion share one transaction request [90m(20.540719ms)[39m[39m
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

[32m✔ opening a queued record uses reserved capacity and shares the background transaction read [90m(58.074469ms)[39m[39m
[32m✔ reset drops queued reads and old completions cannot detach the new read for the same transaction [90m(45.072831ms)[39m[39m
[32m✔ JSON download contains the public transaction and lossless payloads without identity or receipt state [90m(43.443369ms)[39m[39m
[32m✔ FileProxy notes round-trip across browsers and export without rewriting transaction data [90m(41.527109ms)[39m[39m
[32m✔ note controls require confirmed FileProxy connectivity [90m(34.369685ms)[39m[39m
[32m✔ ordinary HTTP notes load when Python is unavailable and newer browser notes survive older mirrors [90m(12.93149ms)[39m[39m
[32m✔ a concurrently edited shared note is detected before writing and the draft remains intact [90m(10.656382ms)[39m[39m
[32m✔ a failed FileProxy save preserves both the previous note and the unsent draft [90m(11.251308ms)[39m[39m
[32m✔ the two-field editor retains an active draft during background rendering and rejects invalid metadata [90m(27.812328ms)[39m[39m
[32m✔ media JSON has a compact feed entry and a sourced format card instead of dumping presentation fields [90m(39.786579ms)[39m[39m
[32m✔ HTML presentation gets an inert source entry and does not become record-page prose or executable markup [90m(50.239516ms)[39m[39m
[32m✔ cached structured summaries are compact before hydration and plain UTF-8 prose remains unchanged [90m(12.208362ms)[39m[39m
[32m✔ BSV_SECTION_1 is named from its observed shape and its format tag filters the loaded catalog [90m(22.894026ms)[39m[39m
[32m✔ an unrelated history update preserves mounted rows, an open editor, caret, payload control and disclosure [90m(32.68931ms)[39m[39m
[32m✔ unverified saved rows are navy; ledger-observed rows become black without replacing the row [90m(18.728964ms)[39m[39m
[32m✔ direct record pages use the same navy-to-black ledger display rule [90m(28.685295ms)[39m[39m
[32m✔ a changed transaction updates its own date, ledger state and amounts without replacing its editor [90m(53.948678ms)[39m[39m
[32m✔ shared note updates retain the dirty editor and its live save handler while refreshing displayed text [90m(35.010894ms)[39m[39m
[32m✔ a running note function keeps its iframe, canvas and pending execution across its own record updates [90m(31.006218ms)[39m[39m
[32m✔ a changed function disposes its old runtime but keeps the open editor and row [90m(23.574618ms)[39m[39m
[32m✔ record-page background changes retain the running function and its existing note controls [90m(23.429129ms)[39m[39m
[32m✔ keyed ordering preserves a focused row while inserting, sorting and removing its siblings [90m(6.640733ms)[39m[39m
[32m✔ keyed rendering keeps the visible scroll anchor after a new transaction is inserted above it [90m(8.148566ms)[39m[39m
[32m✔ same-source thumbnails and the expanded media image remain mounted when the record text changes [90m(40.886761ms)[39m[39m
[32m✔ pagination reuses focused page controls and disposes only the rows leaving the visible page [90m(31.221371ms)[39m[39m
[32m✔ resetting a stream with the same transaction ID creates a fresh view and disposes the old function [90m(23.57384ms)[39m[39m
[32m✔ a static image that reached its fallback source is retained when its logical source list is unchanged [90m(5.466238ms)[39m[39m
[31m✖ twelve BSV transactions are labelled as one page with disabled navigation [90m(16.324301ms)[39m[39m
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

[31m✖ filtered BSV navigation advances and returns across refreshed page buttons [90m(10.022914ms)[39m[39m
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

[31m✖ an unrelated EVM catalog refresh preserves the current BSV page [90m(30.630687ms)[39m[39m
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

[32m✔ Chisel and Thunderword qualified URLs and Facebook shares retain their source and chain [90m(8.390736ms)[39m[39m
[32m✔ raw BSV JSON downloads locally without FileProxy or any network request [90m(6.145244ms)[39m[39m
[32m✔ shared media renderer omits empty thumbnails and removes failed images without losing URLs [90m(8.929233ms)[39m[39m
[32m✔ MVC records support qualified links with exact public raw archive paths [90m(6.865346ms)[39m[39m
[32m✔ record header opens except nested controls, modified clicks and text selection [90m(4.631735ms)[39m[39m
[32m✔ Gomez decoded titles, text and receiver words survive generic catalog refreshes [90m(8.616857ms)[39m[39m
[32m✔ 2.8.18 parity: receipt, sparse cache, live ledger and later observation update merge into one row [90m(6.242573ms)[39m[39m
[32m✔ 2.8.18 parity: chain and EVM source identities remain distinct [90m(3.323511ms)[39m[39m
[32m✔ 2.8.18 parity: index times and rich media survive sparse refreshes without a publication [90m(4.603236ms)[39m[39m
[32m✔ 2.8.18 parity: invalid transaction identity is ignored [90m(1.110294ms)[39m[39m
[32m✔ FileProxy records remain navy until an actual ledger read confirms them [90m(1.716655ms)[39m[39m
[32m✔ an ordinary cached row without publication has no ledger-authoritative color [90m(0.90308ms)[39m[39m
[32m✔ the public state object remains writable and the store resets only its record fields [90m(1.780678ms)[39m[39m
[32m✔ recent display snapshots preserve the existing cache schema without storing receipt authority [90m(3.905421ms)[39m[39m
[32m✔ the caller controls snapshot priority and reset retains an in-memory snapshot without a write [90m(8.512127ms)[39m[39m
[32m✔ unavailable or malformed storage does not prevent reading records and failed saves keep the prior snapshot [90m(2.560225ms)[39m[39m
[32m✔ the browser entry loads the store before Portal with relative script paths [90m(34.925033ms)[39m[39m
[32m✔ generic Mogwai and Chisel titles cannot replace ledger text [90m(1.068295ms)[39m[39m
[32m✔ MVC hydration cannot discard indexed MetaID protocol metadata [90m(4.060645ms)[39m[39m
[32m✔ existing November 15 NCS record decodes name from output address and digest from OP_RETURN [90m(8.067837ms)[39m[39m
[32m✔ sha256-prefixed ASCII OP_RETURN is still accepted without changing the original bytes [90m(1.521402ms)[39m[39m
[32m✔ another transaction to same named address can carry an ordinary URL [90m(0.969112ms)[39m[39m
[32m✔ ignore unrelated outputs, malformed text and binary that is not 64 ASCII hex [90m(1.357199ms)[39m[39m
[32m✔ Viewing now ignores Arrived and opens the selected Portal record [90m(44.155911ms)[39m[39m
[32m✔ Duplicate events collapse by ledger record and show a popularity count [90m(4.450652ms)[39m[39m
[32m✔ Latest selected record survives reload with its ledger identity [90m(3.759271ms)[39m[39m
[32m✔ Legacy title-only cache can resolve a matching selection before opening [90m(1.853539ms)[39m[39m
[32m✔ No selected record displays a neutral non-clickable state [90m(2.130287ms)[39m[39m
[32m✔ Compact Portal links and release cache keys are current [90m(4.830644ms)[39m[39m
[32m✔ preserve YAML source: "--- register hashtag x.com\n- aaa\n- afdfsdfsd\n" [90m(2.947826ms)[39m[39m
[32m✔ preserve YAML source: " \r\n--- register # x.com\r\n  - aaa  \r\n\r\n    - b\r\n" [90m(0.562876ms)[39m[39m
[32m✔ preserve YAML source: "Intro\n---\nkey: value\nnested:\n  child: a\n...\nOutro" [90m(0.256086ms)[39m[39m
[32m✔ preserve YAML source: "key: value\nother: value\n" [90m(0.684686ms)[39m[39m
[32m✔ preserve YAML source: "normal prose\nanother sentence" [90m(0.277069ms)[39m[39m
[32m✔ preserve YAML source: "---" [90m(0.244787ms)[39m[39m
[32m✔ preserve YAML source: "--- register # x.com\n  - <script>alert(1)</script>" [90m(0.216902ms)[39m[39m
[32m✔ YAML renderer uses original text, not markup or normalization [90m(0.79253ms)[39m[39m
[32m✔ only URL substrings become anchors; YAML text stays identical [90m(7.385443ms)[39m[39m
[32m✔ record titles, media cards and thumbnails are not external anchors [90m(1.727701ms)[39m[39m
[32m✔ stream and expanded records share the same real pre enclosure [90m(2.997578ms)[39m[39m
[32m✔ YAML source selection prefers original text and rejects flattened summaries [90m(4.42984ms)[39m[39m
[32m✔ YAML stream bypasses the clamped title class [90m(0.908929ms)[39m[39m
[32m✔ record search results use the shared renderer and a separate navigation anchor [90m(35.889481ms)[39m[39m
[32m✔ shared renderer keeps the complete original text mounted during disclosure [90m(5.545383ms)[39m[39m
[32m✔ YAML uses one CSS presentation and leads the expanded record page [90m(6.663416ms)[39m[39m
[32m✔ UTXO reads advance in configured order after HTTP/JSON failures and stop at success [90m(152.230509ms)[39m[39m
[32m✔ a stalled first provider is aborted and the coin GUI bridge automatically uses the next [90m(27.451066ms)[39m[39m
[32m✔ unknown providers, wrong networks, missing methods, and invalid UTXO payloads fall through [90m(9.466005ms)[39m[39m
[32m✔ an empty but valid UTXO list is a successful result, and explicit cross-checks still query every provider [90m(8.060259ms)[39m[39m
[32m✔ transaction lookups skip failed/stalled providers and return immediately on success [90m(13.159146ms)[39m[39m
[32m✔ broadcast failures try the next provider with exactly the same signed bytes [90m(16.078191ms)[39m[39m
[32m✔ a broadcast timeout advances to the next provider and passes cancellation to native fetch [90m(22.584284ms)[39m[39m
[32m✔ broadcast stops at first acceptance; total failure retains each attempt and uncertain outcome [90m(9.845818ms)[39m[39m
[32m✔ explicit caller cancellation stops the list instead of starting another provider [90m(7.875842ms)[39m[39m
[32m✔ Blockchair can supply normalized UTXOs and accept the same raw transaction as a final fallback [90m(14.150387ms)[39m[39m
[32m✔ Blockchair truncation and malformed acceptance responses are failures, not successful fallbacks [90m(8.079204ms)[39m[39m
[32m✔ raw previous-transaction lookups reject wrong hashes and fall through to verified bytes [90m(23.440049ms)[39m[39m
[32m✔ BlockCypher and Blockchair raw adapters preserve the configured provider order [90m(17.368716ms)[39m[39m
[32m✔ normal scanner start requests the rear camera instead of camera zero [90m(2.939142ms)[39m[39m
[32m✔ scanner handoff carries the public address and returns to Etch [90m(1.008132ms)[39m[39m
[32m✔ Etch exposes the derived address and an explicit thunderword search [90m(1.048045ms)[39m[39m
[32m✔ Etch loads its local QR library before the app, regardless of cache revision [90m(15.561648ms)[39m[39m
[32m✔ scanner handoff refreshes an already-current personal stream [90m(11.74795ms)[39m[39m
[32m✔ manual search refreshes an already-current personal stream [90m(4.384322ms)[39m[39m
[32m✔ restoring the same personal stream can skip a redundant network load [90m(4.238156ms)[39m[39m
[32m✔ empty handoffs do nothing and explorer failures reach the status message [90m(8.03146ms)[39m[39m
[32m✔ public QR renders only the receiving address, with phone-sized dimensions and medium correction [90m(3.984053ms)[39m[39m
[32m✔ an empty address or QR rendering failure reports an error without leaving a blank dialog open [90m(4.169578ms)[39m[39m
[32m✔ hosted Recast files match the recorded Mogwai distribution [90m(28.397556ms)[39m[39m
[32m✔ Recast runtime assets are self-contained and the tool is linked from Chisel [90m(9.712614ms)[39m[39m
[32m✔ SRT imports as independent phrase-level transcript with exact timestamps [90m(6.188232ms)[39m[39m
[32m✔ WebVTT settings and markup are stripped, no markup execution [90m(0.666755ms)[39m[39m
[32m✔ word timestamp JSON retains word-by-word timing and offset [90m(1.010945ms)[39m[39m
[32m✔ projects preserve transcripts, separate from 100 layout cue limit [90m(1.187554ms)[39m[39m
[32m✔ malformed and untimed captions are rejected [90m(1.18255ms)[39m[39m
[32m✔ Gomez ascii recovers meaningful presentation in closed and expanded records [90m(36.399174ms)[39m[39m
[32m✔ Gomez html recovers meaningful presentation in closed and expanded records [90m(21.656386ms)[39m[39m
[32m✔ Gomez legacy-image recovers meaningful presentation in closed and expanded records [90m(117.771417ms)[39m[39m
[32m✔ decoded image tags produce actual thumbnails without executing HTML handlers [90m(7.680033ms)[39m[39m
[32m✔ BlockCypher OP_RETURN script text appears in closed records even with a generic saved title [90m(45.347196ms)[39m[39m
[32m✔ all decoded OP_RETURN outputs remain visible as literal text beside media metadata [90m(9.43106ms)[39m[39m
[32m✔ cached OP_RETURN notes display in full before raw data loads without repeating the title [90m(3.696749ms)[39m[39m
[32m✔ BSV payload URLs are clickable while Markdown punctuation and HTML remain literal text [90m(5.36408ms)[39m[39m
[32m✔ binary OP_RETURN has a lossless encoding selector and no corrupted text in either view [90m(44.428715ms)[39m[39m
[32m✔ saved asset pictures use ordinary HTTP paths in closed and expanded records [90m(6.125702ms)[39m[39m
[32m✔ transaction-note metadata supplies the same media description and picture to both views [90m(5.622744ms)[39m[39m
[32m✔ rich record parsing binds metadata to the exact shared text and rejects malformed or oversized records [90m(2.079468ms)[39m[39m
[32m✔ ledger preview uses form values and exact outgoing bytes, while imported metadata supplies display fields only [90m(1.480739ms)[39m[39m
[32m✔ editing text or switching to HEX removes the previous record's title, picture and metadata [90m(1.231698ms)[39m[39m
[32m✔ preview matches Send normalization and rejects conflicting or invalid payload fields [90m(1.148434ms)[39m[39m
[32m✔ unsafe media links are inert and invalid metadata cannot break the working text draft [90m(0.93543ms)[39m[39m
[32m✔ the actual Portal renderer shows one image and full metadata, expands independently, and never inserts the draft into its live stream [90m(6.542322ms)[39m[39m
[32m✔ a sent record changes ledger color without changing visible content or layout, and survives refresh [90m(29.367364ms)[39m[39m
[32m✔ a fetched ledger result replaces the submitted data in the same row and later receipt updates retain it [90m(9.193432ms)[39m[39m
[32m✔ cached and submitted UTXO copies share chain/TXID identity while mainnet and testnet stay distinct [90m(2.659028ms)[39m[39m
[32m✔ closed Netflix rows show saved title, description and a small picture; expanded records put that picture first [90m(7.651061ms)[39m[39m
[32m✔ legacy Netflix preview metadata supplies the same picture to the closed and expanded views [90m(7.069369ms)[39m[39m
[32m✔ captured media titles remain visible without a local annotation and unsafe picture sources stay inert [90m(4.122596ms)[39m[39m
[32m✔ IPFS payload links retain original text and support configurable or native destinations [90m(1.69451ms)[39m[39m
[32m✔ record mode accepts one whole ID and hands it to catalog lookup without key derivation [90m(11.92177ms)[39m[39m
[32m✔ record mode rejects a full key; key4 still needs four distinct stickers [90m(4.036495ms)[39m[39m
[32m✔ artifact mode retains its chain address derivation path [90m(2.372358ms)[39m[39m
[32m✔ all scanner modes extract the same ID from a sticker URL without navigating to its host [90m(4.601507ms)[39m[39m
[32m✔ the same sticker remains usable in public lookup and key scans [90m(2.667513ms)[39m[39m
[32m✔ a scanned ID only navigates automatically to a previously selected private service [90m(5.455147ms)[39m[39m
[32m✔ launcher validates the endpoint and preserves a reverse proxy prefix [90m(1.895481ms)[39m[39m
[32m✔ DER round-trip preserves a compact 64-byte signature [90m(5.751201ms)[39m[39m
[32m✔ DER encoder adds a positive sign byte when scalar high bit is set [90m(0.732007ms)[39m[39m
[32m✔ DER encoder removes redundant scalar leading zeros [90m(0.571772ms)[39m[39m
[32m✔ DER decoder rejects non-minimal integers and trailing bytes [90m(1.335305ms)[39m[39m
[32m✔ backend boundary enforces 32-byte private keys and digests [90m(1.023785ms)[39m[39m
[32m✔ declining the actual send review prevents signing and broadcast [90m(11.203803ms)[39m[39m
[32m✔ an accepted transaction is signed and broadcast only after its review [90m(2.520242ms)[39m[39m
[32m✔ an indexed YouTube video exits before build, approval, signing or broadcast [90m(1.813657ms)[39m[39m
[32m✔ ordinary text bypasses YouTube lookup and uses the same reviewed signing path [90m(1.805549ms)[39m[39m
[32m✔ malicious minimum-fee response cannot change the fee or trigger a second signing flow [90m(2.34376ms)[39m[39m
[32m✔ manual signing also requires the audited review before invoking the signer [90m(2.331872ms)[39m[39m
[32m✔ accepted broadcasts insert their public Portal receipt and navigate to Portal [90m(3.337407ms)[39m[39m
[32m✔ rejected broadcasts create no optimistic Portal record and do not redirect [90m(2.093854ms)[39m[39m
[32m✔ YouTube subclass recognizes videos without matching hostile hostnames [90m(3.232083ms)[39m[39m
[32m✔ Share driver hands off a draft, not signing authority [90m(2.332759ms)[39m[39m
[32m✔ a shared video fills ASCII, clears conflicting hex, and opens Send without accessing keys or recipients [90m(9.862545ms)[39m[39m
[32m✔ query-based URL openers preserve complete URL text including ampersands and fragments [90m(2.532382ms)[39m[39m
[32m✔ missing, empty, and oversized handoffs leave the previous draft untouched [90m(6.854085ms)[39m[39m
[32m✔ a rich handoff goes to the preview only, preserves the text-only draft boundary, and is consumed once [90m(3.009069ms)[39m[39m
[32m✔ invalid rich metadata leaves the shared text usable and reports the preview error [90m(2.615976ms)[39m[39m
[32m✔ an indexed YouTube URL is routed by Portal before opening the Send workbench [90m(4.678466ms)[39m[39m
[32m✔ bundled static home icon exactly matches the canonical Chisel SVG fixture [90m(18.771222ms)[39m[39m
[32m✔ a static Apache mirror is enough; no FileProxy or Polygon request [90m(14.545561ms)[39m[39m
[32m✔ tampering with bytes, size or a pinned digest fails closed [90m(3.82831ms)[39m[39m
[32m✔ relative traversal, wrong media type and unsafe manifest URLs are rejected [90m(1.167686ms)[39m[39m
[32m✔ missing static material can be handled by caller without claiming Polygon provenance [90m(0.43302ms)[39m[39m
[32m✔ the exact currency directory is an HTTP source with FileProxy paths mapped to ordinary URLs [90m(12.084563ms)[39m[39m
[32m✔ directory listings add files omitted by an older portable index [90m(3.906991ms)[39m[39m
[32m✔ a directory alone is sufficient, including Chisel Base58 transaction filenames [90m(6.33075ms)[39m[39m
[32m✔ relative manifest bases stay under their HTTP/IPFS origin, with a fallback for legacy manifests [90m(2.362303ms)[39m[39m
[32m✔ hash validation uses the same manifest-relative paths [90m(17.544818ms)[39m[39m
[32m✔ wrong transaction data is rejected while another static source can supply the correct JSON [90m(2.251517ms)[39m[39m
[32m✔ a hung reader cannot hold fallback open even if fetch ignores abort [90m(1.454415ms)[39m[39m
[32m✔ a data root merges unindexed BSV files independently of FileProxy and scan manifests [90m(11.6015ms)[39m[39m
[32m✔ root directory discovery survives missing indexes and a forbidden Litecoin listing [90m(5.570081ms)[39m[39m
[32m✔ root discovery enumerates every published chain directory and skips external or nested links [90m(4.26615ms)[39m[39m
[32m✔ plain text inventories work without directory listings, indexes, or live services [90m(2.773261ms)[39m[39m
[32m✔ sticker URLs contain only the homepage and a bare hex fragment [90m(7.544803ms)[39m[39m
[32m✔ raw hex and previously printed sticker URLs remain readable [90m(2.504033ms)[39m[39m
[32m✔ invalid or ambiguous sticker values are rejected [90m(3.335067ms)[39m[39m
[32m✔ loading or reading a sticker URL never redirects or records a usage choice [90m(4.60852ms)[39m[39m
[32m✔ known transaction signatures remain byte-for-byte compatible [90m(510.593053ms)[39m[39m
[32m✔ CompactSize input/output/script lengths handle the 252/253 boundary [90m(54.317849ms)[39m[39m
[32m✔ malformed, duplicate, unsafe, and nonminimal transaction encodings fail closed [90m(2.469257ms)[39m[39m
[32m✔ previous witness transaction IDs exclude witness data; legacy signing rejects witness [90m(5.86787ms)[39m[39m
[32m✔ decimal amounts are exact and reject hex, exponent, rounding, and unsafe values [90m(1.967207ms)[39m[39m
[32m✔ input selection uses verified values, leaves unused coins alone, and rejects duplicates or large batches [90m(28.91134ms)[39m[39m
[32m✔ previous transaction hash, ownership, outpoint and local fee bounds are enforced [90m(8.102466ms)[39m[39m
[32m✔ raw audit catches explorer under-reporting, RPC output replacement and wrong fees before signing [90m(12.992939ms)[39m[39m
[32m✔ web URL allowlist rejects executable schemes, credentials and control-character evasions [90m(1.072975ms)[39m[39m
[32m✔ one canonical release value is shared by Chisel pages [90m(19.361476ms)[39m[39m
[32m✔ Ian Coleman m/44'/0'/0'/0/0 [90m(183.948101ms)[39m[39m
[32m✔ Ian Coleman m/44'/2'/0'/0/0 [90m(75.641588ms)[39m[39m
[32m✔ Ian Coleman m/44'/2'/0'/0/1 [90m(30.073239ms)[39m[39m
[32m✔ Ian Coleman m/44'/20'/0'/0/0 [90m(27.387653ms)[39m[39m
[32m✔ Ian Coleman m/44'/20'/0'/0/1 [90m(27.466055ms)[39m[39m
[32m✔ WIF conversion preserves scalar and compression across networks [90m(153.9848ms)[39m[39m
[32m✔ fixed path compatibility, uncompressed keys and bad checksum [90m(76.141144ms)[39m[39m
[32m✔ YouTube link renders thumbnail and only public identity information [90m(6.709257ms)[39m[39m
[32m✔ Go with no identity only reveals settings, without entering the send path [90m(3.011989ms)[39m[39m
[32m✔ Go with public address delegates to the existing audited Send button [90m(1.65149ms)[39m[39m
[32m✔ Cancel drops the unsent text and hex, returns to Portal, and never sends [90m(2.118938ms)[39m[39m
[32m✔ shared metadata title is shown only for the exact linked draft [90m(1.776149ms)[39m[39m
[32m✔ a saved UTXO choice restores the audited Send route [90m(4.113906ms)[39m[39m
[32m✔ saved local choice routes public text only, not UTXO Send [90m(2.19578ms)[39m[39m
[32m✔ saved metamask choice routes public text only, not UTXO Send [90m(1.696644ms)[39m[39m
[32m✔ saved polygon choice routes public text only, not UTXO Send [90m(2.761678ms)[39m[39m
[32m✔ an invalid saved publishing choice does not select an external wallet [90m(1.97811ms)[39m[39m
[34mℹ tests 555[39m
[34mℹ suites 0[39m
[34mℹ pass 545[39m
[34mℹ fail 10[39m
[34mℹ cancelled 0[39m
[34mℹ skipped 0[39m
[34mℹ todo 0[39m
[34mℹ duration_ms 44744.266165[39m

[31m✖ failing tests:[39m

test at tests/bitcoin-chain-context.test.mjs:7:1
[31m✖ Bitcoin readable marker preserves one leading 1 and exact P2PKH payload [90m(50.235353ms)[39m[39m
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
[31m✖ /mnt/volume_sfo3_03/chisel/tests/ecash-etch.test.mjs [90m(262.733162ms)[39m[39m
  [32m'test failed'[39m

test at tests/js-layout.test.mjs:19:1
[31m✖ Litecoin receipt loader resolves its sibling exactly once under arbitrary site prefixes [90m(5.117855ms)[39m[39m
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
[31m✖ /mnt/volume_sfo3_03/chisel/tests/keeper-signing.test.mjs [90m(231.076534ms)[39m[39m
  [32m'test failed'[39m

test at tests/link-policy.test.mjs:53:1
[31m✖ CSP authorizes the exact inline scripts and limits script and object execution [90m(30.373967ms)[39m[39m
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
[31m✖ the configured two-minute timer runs the live refresh and can be disabled [90m(8.453052ms)[39m[39m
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
[31m✖ a visible date lookup and record expansion share one transaction request [90m(20.540719ms)[39m[39m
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
[31m✖ twelve BSV transactions are labelled as one page with disabled navigation [90m(16.324301ms)[39m[39m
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
[31m✖ filtered BSV navigation advances and returns across refreshed page buttons [90m(10.022914ms)[39m[39m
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
[31m✖ an unrelated EVM catalog refresh preserves the current BSV page [90m(30.630687ms)[39m[39m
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
Ran 19 tests in 0.037s

FAILED (errors=1)

Core tests exit: 1; Archive tests exit: 1 (125 = skipped)
CHISEL DEBUG COMPLETE 2026-12-13T23:48:18+00:00

Script done on 2026-12-13 23:48:18+00:00 [COMMAND_EXIT_CODE="0"]
