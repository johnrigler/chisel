Script started on 2026-12-13 23:12:09+00:00 [COMMAND="bash /mnt/volume_sfo3_03/chisel/debug/health-backfill.sh --record" TERM="xterm-256color" TTY="/dev/pts/1" COLUMNS="85" LINES="41"]
Chisel diagnostics started: 2026-12-13T23:12:09+00:00
Core revision: 7c6b33ec5489333876fb9116462d0682cd580dab

=== Worker process counts ===
mvc_skulker: 0
bsv_skulker: 0
mvc_ingest: 0
bsv_forward: 0
run_mvc_local: 0
run_bsv_local: 0
thunderword_scan: 0
run_thunderword_local: 0
fileProxy: 0

=== Core regression tests ===
[32m✔ Portal status travels through the existing observer to the top panel as actual text [90m(55.515616ms)[39m[39m
[32m✔ idle changes the activity badge while keeping the last meaningful Portal message [90m(2.624901ms)[39m[39m
[32m✔ Portal errors display their actual reason and background status respects a latched error [90m(2.024196ms)[39m[39m
[32m✔ weekly catalog orders all-currency pages newest first, then optional coin pages [90m(25.204058ms)[39m[39m
[32m✔ weekly catalog rejects malformed paths, counts and out-of-year manifests [90m(0.969449ms)[39m[39m
[32m✔ weekly catalog accepts an empty snapshot but never a false total [90m(0.5619ms)[39m[39m
[31m✖ Bitcoin readable marker preserves one leading 1 and exact P2PKH payload [90m(58.727234ms)[39m[39m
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

[32m✔ locked public identity cannot silently use another address [90m(18.312646ms)[39m[39m
[32m✔ BTC marker decodes to version zero and zero HASH160, with chain-isolated indexes [90m(59.304097ms)[39m[39m
[32m✔ Bitcoin uses verified legacy outputs and preserves audited fee [90m(93.673256ms)[39m[39m
[32m✔ only confirmed UTXOs enter the writer; it never contacts another chain [90m(86.925117ms)[39m[39m
[32m✔ address evidence combines roles without asserting ownership [90m(3.917078ms)[39m[39m
[32m✔ address facet is case-sensitive and limited to the current ledger [90m(5.135595ms)[39m[39m
[32m✔ ZERO is exact native output evidence, independent of text and ledger [90m(2.3086ms)[39m[39m
[32m✔ application, collection and parent facets isolate same-chain records [90m(13.516145ms)[39m[39m
[32m✔ Bitcom B label preserves original protocol key and address [90m(6.530233ms)[39m[39m
[32m✔ the square covers every height once, from oldest at the top left to newest at the bottom right [90m(4.249695ms)[39m[39m
[32m✔ a visited subset is shaded separately from a fully complete square, partial work and errors [90m(23.093271ms)[39m[39m
[32m✔ reader travel never paints unreported blocks green [90m(1.048253ms)[39m[39m
[32m✔ early and recent readers stay distinct while the historical cursor remains available as saved detail [90m(1.999611ms)[39m[39m
[32m✔ stopped or stale reports cannot make readers appear to be running [90m(2.998029ms)[39m[39m
[32m✔ a live tip extends the whole-ledger denominator without inventing new scanned sections [90m(22.246261ms)[39m[39m
[32m✔ missing or invalid reader positions are not converted to block zero [90m(1.340319ms)[39m[39m
[32m✔ large exports are binned without exceeding JavaScript argument limits [90m(355.380429ms)[39m[39m
[32m✔ Apollo cursors have distinct markers and split when sharing a map cell [90m(3.272786ms)[39m[39m
[32m✔ recent discoveries use unique valid BSV IDs and preserve scanner discovery order [90m(0.992464ms)[39m[39m
[32m✔ the live historical sample preserves coverage, candidate ordering and original data scripts [90m(207.087725ms)[39m[39m
[32m✔ BSV identity stays separate from Bitcoin while duplicate BSV feed rows merge [90m(7.975687ms)[39m[39m
[32m✔ discovery feeds load even when the general mirror succeeds and use their own raw paths [90m(30.085806ms)[39m[39m
[32m✔ preview labels preserve incomplete payloads and partial block coverage [90m(17.455174ms)[39m[39m
[32m✔ BSV records have navigable URLs, note paths and activity identities [90m(8.660869ms)[39m[39m
[32m✔ coverage notes render as text, including provider errors and partial rows [90m(7.306083ms)[39m[39m
[32m✔ the Alice anchor preserves a hash-checked native transaction without adding block coverage [90m(67.946966ms)[39m[39m
[32m✔ coverage describes both cursor directions and saved daemon heartbeat as text [90m(5.885779ms)[39m[39m
[32m✔ external destinations use inscription output and recognized mint application [90m(3.061724ms)[39m[39m
[32m✔ inline image error is copyable and survives rebuilding the expanded record [90m(38.95349ms)[39m[39m
[32m✔ encrypted wrapper preserves exact envelope and summarizes only metadata [90m(186.293249ms)[39m[39m
[32m✔ portal does not insert encrypted raw transaction JSON into the document [90m(17.949189ms)[39m[39m
[32m✔ B files preserve push boundaries, declared metadata and truncated image signatures [90m(14.346426ms)[39m[39m
[32m✔ full output fetch uses the exact network/output and rejects mismatched cached bytes [90m(4.972094ms)[39m[39m
[32m✔ bundled image search finds seven actual B files and keeps chain and block scope [90m(1619.713046ms)[39m[39m
[32m✔ record controls, search results and file buttons retain node identity during refresh [90m(33.298127ms)[39m[39m
[32m✔ loading an image retains its button and image node across record refreshes [90m(10.090805ms)[39m[39m
[32m✔ Zoide transaction exact script prefix and MAP output [90m(10.83111ms)[39m[39m
[32m✔ complete GLB metadata and closing envelope [90m(3.303681ms)[39m[39m
[32m✔ archived parent has correct hash and MAP application [90m(17.094928ms)[39m[39m
[32m✔ BSV thumbnails resize decoded images, retrieve incomplete bytes and revoke source URLs [90m(13.309362ms)[39m[39m
[32m✔ BSV thumbnails participate in collapsed feed rendering and display invalidation [90m(1.188363ms)[39m[39m
[32m✔ persistent thumbnail keys separate BSV networks and cache only small PNG previews [90m(2.475166ms)[39m[39m
[32m✔ the visible thumbnail scheduler reads the persistent cache before hydrating transaction data [90m(0.476754ms)[39m[39m
[32m✔ shared thumbnail inventory is checked before raw recovery and contribution is opt-in [90m(0.409436ms)[39m[39m
[32m✔ Twetch compound post and truncated PNG prefix [90m(11.112239ms)[39m[39m
BSV output roundtrip and Send registry checks passed
[32m✔ /mnt/volume_sfo3_03/chisel/tests/bsv-write.test.mjs [90m(1192.081651ms)[39m[39m
[32m✔ CertLedger handoff reconstructs the fixed tags and 71-byte ASCII without trusting imported outputs [90m(6.738682ms)[39m[39m
[32m✔ the existing Send artifact loader accepts the CertLedger plan, replaces recipients and leaves signing to review [90m(12.919537ms)[39m[39m
[32m✔ CertLedger review refreshes a changed URL fragment instead of retaining an earlier digest [90m(11.830109ms)[39m[39m
[32m✔ the contract factory can load the canonical Chisel artifact from the repository [90m(2.830131ms)[39m[39m
[32m✔ native solc build writes a deterministic, checked, cross-chain artifact [90m(1151.264898ms)[39m[39m
[32m✔ the existing deployment engine accepts that manifest and preserves chain selection [90m(22.234087ms)[39m[39m
[32m✔ Thunderword formatting stays entirely in JavaScript and is round-trip safe [90m(5.331415ms)[39m[39m
[32m✔ composite call supports all sections or any omitted section [90m(1.865285ms)[39m[39m
[32m✔ best-effort allows zero addresses, zero amounts, and deliberate underfunding [90m(2.921811ms)[39m[39m
[32m✔ checked transfers validate recipients and exactly funded native value [90m(0.773892ms)[39m[39m
[32m✔ JavaScript rejects malformed calldata and money fields before wallet interaction [90m(1.109771ms)[39m[39m
[32m✔ adapter emits a reviewed-call payload, never sends or hardcodes a deployment [90m(0.83268ms)[39m[39m
[32m✔ Solidity exposes the optional operations and limits spending to msg.value [90m(29.28083ms)[39m[39m
[32m✔ shared parser uses real OP_RETURN bytes; Node and browser agree [90m(239.005344ms)[39m[39m
[32m✔ thumbnail candidate comes from the BSV media parser [90m(2.146939ms)[39m[39m
[32m✔ Bitcom text uses actual payload rather than protocol fields [90m(2.896486ms)[39m[39m
[32m✔ partial UTF-8 text keeps its valid prefix and does not affect the next file [90m(1.507704ms)[39m[39m
[32m✔ MVC MetaID public payload uses shared decoder and Node parity [90m(185.060528ms)[39m[39m
[32m✔ MVC MetaID 1.0.0 recognizes JSON and JPEG without accepting unknown or encrypted versions [90m(9.648401ms)[39m[39m
[32m✔ observed MVC SimpleNote 1.0.1 envelope preserves native JSON and version [90m(2.999721ms)[39m[39m
[32m✔ Bitcom B and MetaID recognition is independent of ledger [90m(7.9568ms)[39m[39m
[32m✔ Commons SHA-256 handoff preserves complete hash and correct transport [90m(3.41851ms)[39m[39m
[32m✔ input normalization and invalid data rejection [90m(1.208524ms)[39m[39m
[32m✔ closed previews bound prose but retain complete multiline source [90m(5.240473ms)[39m[39m
[32m✔ bare and JSON-carried base64 raster images are recognized without a protocol marker [90m(3.443068ms)[39m[39m
[32m✔ headings collapse whitespace and never exceed 120 characters [90m(2.101967ms)[39m[39m
[32m✔ BLE connection is reused for successive jobs with the verified packet pacing [90m(11.184848ms)[39m[39m
[32m✔ Serial chooser is reused and each job releases its writer and port [90m(3.279442ms)[39m[39m
[32m✔ Serial failure reports accepted bytes, closes cleanly, and never retries [90m(2.049244ms)[39m[39m
[32m✔ overlapping Serial jobs are rejected without opening another writer [90m(1.960204ms)[39m[39m
[32m✔ a print session keeps the visible screen awake and removes its leave guard when finished [90m(2.41953ms)[39m[39m
[32m✔ a wake lock arriving after a print finishes is released instead of leaking [90m(1.602239ms)[39m[39m
[32m✔ wake-lock denial does not reject the print session [90m(3.922262ms)[39m[39m
[32m✔ published Bitcoin derivation vectors and alternate encodings [90m(338.331107ms)[39m[39m
[32m✔ finds hardened account and change branch, including nonstandard purpose [90m(199.837695ms)[39m[39m
[32m✔ rejects checksum errors and oversized ranges; supports cancellation [90m(36.370697ms)[39m[39m
[32m✔ failed pictures retain their actual resource URL without reporting a JavaScript failure [90m(49.186178ms)[39m[39m
[32m✔ a script resource failure names the asset and remains an error [90m(8.116491ms)[39m[39m
[32m✔ stylesheets remain errors while optional icons and media remain resource warnings [90m(27.08786ms)[39m[39m
[32m✔ real runtime errors retain their source, location and stack [90m(10.168139ms)[39m[39m
[32m✔ opaque runtime errors do not invent a failed script resource [90m(8.309307ms)[39m[39m
[32m✔ failed inline image payloads are not copied into activity or debug output [90m(5.757221ms)[39m[39m
[32m✔ actual messages and stack traces survive export while credentials, query values and key material do not [90m(5.382151ms)[39m[39m
[32m✔ promise rejections retain the reason and stack instead of only the Error type [90m(5.850126ms)[39m[39m
[32m✔ snapshot distinguishes entered and configured ports and Send currency from the Portal account [90m(4.784208ms)[39m[39m
[32m✔ requests to explicit 7799 and 47799 endpoints are preserved and failures record the exact port and status [90m(60.458567ms)[39m[39m
[32m✔ network failures and malformed JSON preserve their actual causes [90m(34.85359ms)[39m[39m
[32m✔ POST failures log request metadata without persisting the posted transaction [90m(7.343472ms)[39m[39m
[32m✔ diagnostics exceptions cannot change successful requests or hide the original failure [90m(15.126478ms)[39m[39m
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
[31m✖ /mnt/volume_sfo3_03/chisel/tests/ecash-etch.test.mjs [90m(279.974857ms)[39m[39m
  [32m'test failed'[39m

[32m✔ deployer-supplied Chisel address is registered separately from Gomez and Jethro [90m(2.36172ms)[39m[39m
[32m✔ Chisel allowlist encodes every supported method with exact native value [90m(4.158957ms)[39m[39m
[32m✔ Chisel rejects invalid payment, log and artifact input before wallet interaction [90m(1.300445ms)[39m[39m
[32m✔ Chisel wallet simulation keeps payment value and sends only after explicit submit [90m(5.180704ms)[39m[39m
[32m✔ Chisel review blocks missing code, wrong chain, and reverted simulation [90m(2.00364ms)[39m[39m
[32m✔ original Gomez transaction inputs recover ASCII and HTML despite generic saved metadata [90m(14.118296ms)[39m[39m
[32m✔ legacy Gomez UTF-8 image repairs to the original 300 by 164 PNG bytes [90m(58.185697ms)[39m[39m
[32m✔ receiver word padding, Unicode and uint256 amounts are preserved without numeric rounding [90m(11.875115ms)[39m[39m
[32m✔ known selectors validate dynamic offsets, lengths and address padding; unknown inputs stay unknown [90m(5.13187ms)[39m[39m
[32m✔ the existing Jethro two-string ABI also decodes without a wallet library in the reader [90m(2.468912ms)[39m[39m
[32m✔ SVG icon seed and plan match exactly [90m(27.952742ms)[39m[39m
[32m✔ EVM factory exposes the SVG preset and after-deployment warning [90m(0.964148ms)[39m[39m
[32m✔ accepts minimal artifact and solc Standard JSON, rejects unlinked bytecode [90m(3.354582ms)[39m[39m
[32m✔ rejects an artifact with a mismatched declared creation hash [90m(18.524196ms)[39m[39m
[32m✔ enforces chain selection, no implicit connect and rejects missing constructor args [90m(4.530763ms)[39m[39m
[32m✔ review does not send; sender and network are revalidated before sending [90m(3.530188ms)[39m[39m
[32m✔ receipt distinguishes pending, failed and mined with exact runtime match [90m(2.683234ms)[39m[39m
[32m✔ switches injected provider with hex chain ID and skips request when already selected [90m(2.899974ms)[39m[39m
[32m✔ handles rejected, unknown, and ineffective chain-switch requests [90m(1.33411ms)[39m[39m
[32m✔ ABI encodes dynamic strings with correct head-relative offsets [90m(1.710455ms)[39m[39m
[32m✔ M64 constructor encodes all eight values and primary/secondary byte arrays [90m(16.727781ms)[39m[39m
[32m✔ constructor validation rejects bad hex, unsigned range and wrong counts before gas estimation [90m(3.443614ms)[39m[39m
[32m✔ supports fixed arrays, nested dynamic tuples, bool, address, signed ints, fixed bytes [90m(0.994398ms)[39m[39m
[32m✔ rejects ABI-encoded initcode beyond EIP-3860 bound [90m(0.905719ms)[39m[39m
[32m✔ runtime comparison honors only Solidity compiler-declared immutable locations [90m(0.585807ms)[39m[39m
[32m✔ Solidity Standard JSON immutableReferences propagate to reviewed artifacts and receipts [90m(2.852869ms)[39m[39m
[32m✔ read-only M64 inspector validates language, counts and snapshot digests without signing [90m(3.185001ms)[39m[39m
[32m✔ WIF network prefix and compression do not change Polygon identity [90m(98.584485ms)[39m[39m
[32m✔ local signer uses only raw signed Polygon bytes and locks on demand [90m(35.122938ms)[39m[39m
[32m✔ broadcast displays upstream RPC error and code without exposing signed bytes [90m(13.998442ms)[39m[39m
[32m✔ Polygon fee floor, manual fee caps, gas limit and reviewed signed values [90m(11.658264ms)[39m[39m
[32m✔ explicit Polygon gas tip rejection is retryable only after negative hash lookup [90m(16.382558ms)[39m[39m
[32m✔ shared key boundary accepts raw and WIF forms with identical EVM identity [90m(6.903453ms)[39m[39m
[32m✔ EVM workbench registers the all-ones recipient on Polygon 137, not Ethereum 1 [90m(3.251251ms)[39m[39m
[32m✔ Portal makes the saved Polygon stream selectable and preserves record identity [90m(1.212378ms)[39m[39m
[32m✔ This change leaves Bitcoin support optional and untouched [90m(0.642944ms)[39m[39m
[32m✔ Polygon workbench uses a bundled ethers UMD script [90m(13.128742ms)[39m[39m
[32m✔ main Send navigation retains the Polygon workbench [90m(7.607398ms)[39m[39m
[32m✔ an explicit Gomez Portal record opens Portal while a bare EVM link opens the workbench [90m(12.827056ms)[39m[39m
[32m✔ both EVM write panels mount using one wallet discovery and separate reviewed calls [90m(28.709692ms)[39m[39m
[32m✔ Gomez owner-only revert displays the error and does not permit a send [90m(8.799727ms)[39m[39m
[32m✔ editing Gomez fields invalidates approved calldata [90m(5.597346ms)[39m[39m
[32m✔ Chisel wallet writer renders, reviews and changes methods without sending [90m(10.947827ms)[39m[39m
[32m✔ Chisel invalid amounts fail before simulation and sending [90m(4.733627ms)[39m[39m
[32m✔ Polygon short-text handoff preloads only public bytes; wallet review remains explicit [90m(8.87396ms)[39m[39m
[32m✔ contract registry separates shared ABI, implementation and deployed Polygon address [90m(3.527738ms)[39m[39m
[32m✔ Jethro calldata retains exact Unicode and never signs or sends in the build stage [90m(2.462688ms)[39m[39m
[32m✔ Gomez registry encodes four address/uint256 pairs with exact, decimal-string amounts [90m(3.663648ms)[39m[39m
[32m✔ Gomez rejects malformed input before wallet interaction [90m(1.527746ms)[39m[39m
[32m✔ wallet connect, simulation and gas review never send a transaction [90m(3.504219ms)[39m[39m
[32m✔ Gomez wallet review simulates tell, checks code, and sends only approved calldata [90m(7.406195ms)[39m[39m
[32m✔ Gomez owner-only revert, wrong chain, missing code and stale review prevent sends [90m(2.699577ms)[39m[39m
[32m✔ wrong chain, no bytecode, and simulation failure all stop before send [90m(2.345612ms)[39m[39m
[32m✔ only exact previously reviewed calldata can be sent; a send cannot be replayed [90m(2.469888ms)[39m[39m
[32m✔ account changes, chain changes, code changes, and invalidation block stale submission [90m(3.349876ms)[39m[39m
[32m✔ an input or wallet change during asynchronous review cannot reactivate a stale send [90m(30.92569ms)[39m[39m
[32m✔ transaction receipt distinguishes pending, confirmed, and reverted execution [90m(1.437083ms)[39m[39m
[32m✔ EVM workbench includes the writer scripts and explicit review and send controls [90m(15.249655ms)[39m[39m
[32m✔ identical Polygon intent cannot be resent through a fresh writer and review [90m(7.954305ms)[39m[39m
[32m✔ ambiguous wallet outcome stays blocked on new review [90m(3.015245ms)[39m[39m
[32m✔ unloaded identity leaves the Send currency unchanged [90m(12.43283ms)[39m[39m
[32m✔ loaded Litecoin identity shows LTC instead of unrelated RVN [90m(5.844684ms)[39m[39m
[32m✔ loaded identity network is displayed in every Chisel mode [90m(8.425437ms)[39m[39m
[32m✔ account-only network choice labels the header without changing its selected chain [90m(4.357992ms)[39m[39m
[32m✔ Polygon Send displays POL even when Portal has a loaded LTC account [90m(3.291932ms)[39m[39m
[32m✔ same Chisel key produces known Bitcoin address and legacy Litecoin address [90m(180.35103ms)[39m[39m
[32m✔ format change updates the public output with the same key [90m(123.096715ms)[39m[39m
[32m✔ standard 24-word phrase recovers; invalid phrase rejects [90m(45.517132ms)[39m[39m
[32m✔ production Noble transaction and identity signing preserve known-good bytes without legacy signing [90m(114.708884ms)[39m[39m
[32m✔ high-S signature twins, invalid keys, altered payloads and malformed signatures are rejected [90m(8.690043ms)[39m[39m
[32m✔ canonical signing rejects exotic objects, getters, cycles, sparse arrays, hidden and unsupported values [90m(1.422169ms)[39m[39m
[32m✔ artifact signing snapshots JSON before awaiting cryptography [90m(12.69806ms)[39m[39m
[32m✔ Noble signs all 253 inputs with canonical CompactSize and locally verifiable signatures [90m(2935.052607ms)[39m[39m
[32m✔ a missing Noble vendor cannot silently fall back to legacy signing [90m(12.33612ms)[39m[39m
[32m✔ arrival, selection, engagement and comment are separate dated documents in reverse server order [90m(46.308999ms)[39m[39m
[32m✔ an unavailable API retains an exportable outbox across reload and never fabricates server confirmation [90m(2.544144ms)[39m[39m
[32m✔ retry after a lost write response reuses the same ID and creates no duplicate comment [90m(1.426843ms)[39m[39m
[32m✔ a busy shared history pages backward while preserving older entries when newer activity arrives [90m(74.133697ms)[39m[39m
[32m✔ catching up more than one page of new visitors does not skip the gap between the old and new heads [90m(67.463132ms)[39m[39m
[32m✔ comments are scoped by currency, transaction, EVM source and chain [90m(12.610715ms)[39m[39m
[32m✔ an authenticated comment signs its exact text, date and record, and binds the signature to a Litecoin identity [90m(144.925205ms)[39m[39m
[32m✔ an available identity cannot silently fall back to an unsigned comment if signing fails [90m(2.529832ms)[39m[39m
[32m✔ the scoped signer refuses non-comment payloads and a changed identity during signing [90m(13.023124ms)[39m[39m
[32m✔ pausing activity still allows explicit comments and clearing local data erases unsent entries [90m(2.413652ms)[39m[39m
[32m✔ changing API endpoints never sends a previous endpoint's pending history to the new server [90m(1.754831ms)[39m[39m
[32m✔ history schema excludes arbitrary fields and private or credential-bearing record sources [90m(2.727477ms)[39m[39m
[32m✔ Viewing now starts collapsed and the one-line summary follows the latest activity [90m(36.140447ms)[39m[39m
[32m✔ Viewing now links its dated synopsis back to the selected record and polls the shared API [90m(9.768379ms)[39m[39m
[32m✔ background interaction updates preserve a comment draft, focus and caret [90m(8.190101ms)[39m[39m
[32m✔ posting two comments appends both texts and dates instead of replacing the first comment or record note [90m(8.939945ms)[39m[39m
[32m✔ unsigned comments render literal text and a failed signer leaves the comment draft intact [90m(8.042953ms)[39m[39m
[32m✔ a verified signed comment shows its Litecoin author and exports the exact signature footer [90m(119.467907ms)[39m[39m
[32m✔ an unavailable API keeps a posted comment locally, marks it pending, and reports the missing shared service [90m(5.089558ms)[39m[39m
[32m✔ an unavailable comment API is not presented as an empty confirmed comment history [90m(3.746706ms)[39m[39m
[32m✔ the published synthetic signed-comment vector verifies with the production Noble backend [90m(18.195084ms)[39m[39m
[32m✔ the actual Portal history descriptor uses lossless binary text and includes only demonstrably shared notes [90m(6.152998ms)[39m[39m
[32m✔ Polygon Chisel and Thunderword records have valid distinct comment identities [90m(0.933881ms)[39m[39m
[32m✔ root JavaScript modules stay under js; service worker retains root scope [90m(15.640218ms)[39m[39m
[31m✖ Litecoin receipt loader resolves its sibling exactly once under arbitrary site prefixes [90m(6.14635ms)[39m[39m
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
[31m✖ /mnt/volume_sfo3_03/chisel/tests/keeper-signing.test.mjs [90m(282.575481ms)[39m[39m
  [32m'test failed'[39m

[32m✔ portal rejects executable links at rendering time and removes stale hrefs [90m(22.669293ms)[39m[39m
[32m✔ portal anchor writes use checked links or a locally generated download Blob [90m(7.670367ms)[39m[39m
[31m✖ CSP authorizes the exact inline scripts and limits script and object execution [90m(26.5235ms)[39m[39m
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

[32m✔ main page script assets exist and load Noble before identity and Send [90m(112.467852ms)[39m[39m
[32m✔ vendored QR libraries initialize with dynamic string compilation disabled [90m(64.049948ms)[39m[39m
[32m✔ SimpleBuzz retains original content and resolves native references [90m(6.305733ms)[39m[39m
[32m✔ ledger text stays text; native references become anchors without fetching [90m(2.505432ms)[39m[39m
[32m✔ qualified MVC Buzz and files retain short protocol headings and decoded text [90m(1.86241ms)[39m[39m
[32m✔ Buzz image references are derived from the public envelope without a fetch [90m(0.831317ms)[39m[39m
[32m✔ MVC discovery keeps the complete PIN and selects the explicit explorer route [90m(2.706024ms)[39m[39m
[32m✔ protocol inventory counts unique MVC transactions, not file or duplicate row counts [90m(20.750455ms)[39m[39m
[32m✔ SimpleNote presents the exact Markdown body and distinct source PINs safely [90m(3.14875ms)[39m[39m
[32m✔ MVC is first-class in main portal and discovery [90m(21.346086ms)[39m[39m
[32m✔ the bare Chisel URL boots straight into Portal without adding a mode query [90m(2.810685ms)[39m[39m
[32m✔ About is a first-class tab with its own panel [90m(0.56788ms)[39m[39m
[32m✔ old Start links now lead to About while Examples and Tools remain accessible [90m(0.730509ms)[39m[39m
[32m✔ About explains current work, the author, and a public contact route [90m(0.553611ms)[39m[39m
[32m✔ one private key gives known P2PKH addresses on four explicit networks [90m(71.230662ms)[39m[39m
[32m✔ WIF conversion preserves the scalar and uncompressed public-key choice across networks [90m(31.955687ms)[39m[39m
[32m✔ invalid scalar, checksum errors and wrong-network addresses fail before requests [90m(24.870727ms)[39m[39m
[32m✔ same testnet address queries separate BTC and BSV providers and includes pending spending [90m(111.276035ms)[39m[39m
[32m✔ provider failure or malformed balance is never reported as a zero balance [90m(126.029148ms)[39m[39m
[32m✔ raw transaction lookup checks the requested TXID against independently hashed bytes [90m(28.583793ms)[39m[39m
[32m✔ a late balance response from a previous network cannot replace the active view [90m(4.339781ms)[39m[39m
[32m✔ public identity events preserve compression without exposing WIF or private key [90m(35.253356ms)[39m[39m
[32m✔ testnet funding and network choice are available in the static app and external driver [90m(28.687071ms)[39m[39m
[32m✔ Polygon hex, foreign WIF and native WIF converge on one Bitcoin identity locally [90m(29.31541ms)[39m[39m
[32m✔ real trapezoid bytes reconstruct the documented function from binary and ASCII-hex roots [90m(12.537115ms)[39m[39m
[32m✔ function descriptors and display formatting preserve executable source and strings [90m(6.356972ms)[39m[39m
[32m✔ note UI reconstructs without running, draws only after Run and restores completed output [90m(18.688478ms)[39m[39m
[32m✔ runner starts only for parent requests, bounds work and ignores late results from replaced jobs [90m(2.727935ms)[39m[39m
[32m✔ actual worker executes the reconstructed trapezoid and returns canvas pixels or a function error [90m(3.929212ms)[39m[39m
[32m✔ short Polygon share contains exact UTF-8 bytes and only public text [90m(14.94263ms)[39m[39m
[32m✔ decode Chisel logRecord calldata and reject truncation [90m(5.502632ms)[39m[39m
[32m✔ decode execute with one payment plus log [90m(7.363281ms)[39m[39m
[32m✔ MetaMask route retains only public draft and wallet preference [90m(7.775043ms)[39m[39m
[32m✔ annual archive registry is explicit and complete [90m(5.806409ms)[39m[39m
[32m✔ selected archives load on demand, share pending requests and refresh explicitly [90m(2.981906ms)[39m[39m
[32m✔ a failed archive load can be retried [90m(3.457689ms)[39m[39m
[32m✔ weekly archive loads one bounded catalog and falls back when invalid [90m(3.41433ms)[39m[39m
[32m✔ a repeated multi-currency catalog reuses its index and all inventories without fetching transaction bodies [90m(18.014025ms)[39m[39m
[32m✔ simultaneous manifest/index reads and repeated transaction reads share their pending fetches [90m(8.355605ms)[39m[39m
[32m✔ catalogs revalidate after five minutes and explicit refresh bypasses fresh cached content [90m(5.185872ms)[39m[39m
[32m✔ transaction files survive transient failures with bounded stale reuse and a retry pause [90m(5.834759ms)[39m[39m
[32m✔ fresh cached files stay readable offline without claiming a new live ledger observation [90m(3.741842ms)[39m[39m
[32m✔ invalid JSON, mismatched identities and hard HTTP failures cannot hide behind stale cache entries [90m(15.930708ms)[39m[39m
[32m✔ chain identities stay distinct and credential-bearing URLs are never persisted [90m(3.901938ms)[39m[39m
[32m✔ storage limits evict least recently used files, account for UTF-8 bytes and skip oversized payloads [90m(2.747322ms)[39m[39m
[32m✔ clearing catalogs preserves transaction files and fences late downloads from an older generation [90m(2.395724ms)[39m[39m
[32m✔ thumbnail entries share bounded storage and are removed by the cache clear control [90m(1.847734ms)[39m[39m
[32m✔ full hex and actual Twetch URL only [90m(6.94841ms)[39m[39m
[32m✔ static first, then BSV provider only on miss [90m(5.9283ms)[39m[39m
[32m✔ explicit recovery follows a known annual archive and validates exact catalog identity [90m(3.534825ms)[39m[39m
[32m✔ unknown archive year falls back to exact BSV provider without scanning all archives [90m(2.709041ms)[39m[39m
[32m✔ ordinary expansion enables explicit lookup without enabling it for background hydration [90m(1.220121ms)[39m[39m
[32m✔ FileProxy controls require confirmed current connection and redraw on transition [90m(10.732313ms)[39m[39m
[32m✔ expanded and collapsed records gate server controls, not JSON exports [90m(3.059873ms)[39m[39m
[32m✔ a date lookup completing after reset cannot clear the new load pending flag [90m(3.061936ms)[39m[39m
[32m✔ visible ledger data returns before a slow FileProxy save completes [90m(2.140093ms)[39m[39m
[32m✔ Esplora incoming and outgoing amounts are per-address net, not all outputs [90m(1.247987ms)[39m[39m
[32m✔ Bitcoin Core decimal LTC amounts convert to integer satoshis [90m(0.573946ms)[39m[39m
[32m✔ unknown addresses, missing values and unsafe numbers do not invent a net [90m(0.571085ms)[39m[39m
[32m✔ fees are derived only when all input and output values are present [90m(0.377411ms)[39m[39m
[32m✔ non-Litecoin transactions do not get LTC satoshi interpretations [90m(0.650357ms)[39m[39m
[32m✔ silent background hydration does not trigger the blocking transaction spinner [90m(0.908858ms)[39m[39m
[32m✔ BlockCypher outputs and previous output_value supply a visible amount [90m(0.795873ms)[39m[39m
[32m✔ Insight normalization aliases do not turn decimal LTC into satoshi integers [90m(0.527387ms)[39m[39m
[32m✔ BlockCypher transactions are treated as full UTXO rows [90m(1.206343ms)[39m[39m
[32m✔ expanded Litecoin view renders two transaction-flow tables while retaining raw JSON [90m(0.887306ms)[39m[39m
[32m✔ transaction-flow output targets label zero-value scripts [90m(2.368339ms)[39m[39m
[32m✔ base58 LTC addresses use exact case for per-address net calculations [90m(0.700724ms)[39m[39m
[32m✔ coinbase and OP_RETURN rows remain visible with sensible labels [90m(1.041963ms)[39m[39m
[32m✔ expanded Litecoin view keeps ledger flow ahead of supporting artifacts after the leading media preview [90m(0.946984ms)[39m[39m
[32m✔ Blockchair is a mainnet verification option without becoming a JSON API [90m(33.358152ms)[39m[39m
[32m✔ BlockCypher history follows every before cursor and reads confirmation timestamps [90m(70.003968ms)[39m[39m
[32m✔ Esplora failover pages all confirmed history after the first 25 while retaining mempool rows [90m(11.498335ms)[39m[39m
[32m✔ an unavailable older page preserves new rows and is retried instead of claiming complete history [90m(51.362471ms)[39m[39m
[32m✔ repeated pages terminate with a partial-history warning instead of an infinite loop [90m(6.722539ms)[39m[39m
[32m✔ new transactions stream into Portal before older pages finish, with pending first and no duplicate rows [90m(35.634706ms)[39m[39m
[32m✔ a FileProxy record is navy until ledger history confirms the same transaction [90m(11.633692ms)[39m[39m
[32m✔ only a complete history permits refresh to stop at a previously known confirmed transaction [90m(21.784996ms)[39m[39m
[32m✔ retrying an older page first catches up with new pages before resuming the previously covered history [90m(18.648156ms)[39m[39m
[31m✖ the configured two-minute timer runs the live refresh and can be disabled [90m(9.667957ms)[39m[39m
  ReferenceError [Error]: startLiveBlockPolling is not defined
      at startLiveLedgerPolling (eval at <anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-history.test.mjs:190:19), <anonymous>:4:5[90m)[39m
      at TestContext.<anonymous> [90m(file:///mnt/volume_sfo3_03/chisel/[39mtests/portal-history.test.mjs:194:3[90m)[39m
  [90m    at Test.runInAsyncScope (node:async_hooks:206:9)[39m
  [90m    at Test.run (node:internal/test_runner/test:789:25)[39m
  [90m    at Test.processPendingSubtests (node:internal/test_runner/test:517:18)[39m
  [90m    at Test.postRun (node:internal/test_runner/test:885:19)[39m
  [90m    at Test.run (node:internal/test_runner/test:831:12)[39m
  [90m    at async Test.processPendingSubtests (node:internal/test_runner/test:517:7)[39m

[32m✔ saved account history restores immediately offline with its own address and cannot overwrite fresher live rows [90m(37.724519ms)[39m[39m
[32m✔ recent decoded text and media survive a reset, a sparse index refresh and a new page load [90m(27.097386ms)[39m[39m
[32m✔ FileProxy background reads hydrate the visible recent page before older records in index order [90m(23.552881ms)[39m[39m
[32m✔ a hung Python API times out once, then catalog and transaction reads use static HTTP [90m(90.656314ms)[39m[39m
[32m✔ the pasted HTTP directory remains unchanged and works without any Python or ledger request [90m(11.1151ms)[39m[39m
[32m✔ static HTTP hydration fills the visible recent records before older history [90m(24.776192ms)[39m[39m
[32m✔ recent presentation cache stays bounded and excludes unrelated summary fields [90m(21.538011ms)[39m[39m
[32m✔ a slow transaction read finishing after reset cannot repopulate the cleared stream [90m(8.947057ms)[39m[39m
[32m✔ refresh is throttled on return, skips hidden/other-mode pages, and suppresses overlapping requests [90m(15.730795ms)[39m[39m
[32m✔ a new confirmed ledger read retains reviewed media and supplies the sent row's final timestamp [90m(12.520997ms)[39m[39m
[32m✔ clearing the Portal word search preserves identity and source selection [90m(5.238333ms)[39m[39m
[32m✔ direct Polygon calldata supplies the title without FileProxy [90m(11.529844ms)[39m[39m
[32m✔ evm multiline bytes use a literal pre and are not classified as YAML [90m(4.134518ms)[39m[39m
[32m✔ litecoin multiline bytes use a literal pre and are not classified as YAML [90m(0.577452ms)[39m[39m
[32m✔ digibyte multiline bytes use a literal pre and are not classified as YAML [90m(0.239235ms)[39m[39m
[32m✔ bsv multiline bytes use a literal pre and are not classified as YAML [90m(0.427802ms)[39m[39m
[32m✔ ravencoin multiline bytes use a literal pre and are not classified as YAML [90m(0.392165ms)[39m[39m
[32m✔ multiline disclosure does not replace or truncate the stored pre [90m(0.830355ms)[39m[39m
[32m✔ MVC and SPACE rows link to their native transaction explorer [90m(3.504435ms)[39m[39m
[32m✔ MAN links use the owner output rather than the data output [90m(2.36731ms)[39m[39m
[32m✔ Agent Browser opens Buzz using the protocol route and preserves the MAN PIN [90m(3.325211ms)[39m[39m
[32m✔ legacy category, note and fix migrate into one blob without losing text or duplicating it [90m(2.719702ms)[39m[39m
[32m✔ metadata is an optional bounded JSON object and supports notes without text [90m(1.420431ms)[39m[39m
[32m✔ note files use chain/TXID identity and separate EVM source views and networks [90m(1.718017ms)[39m[39m
[32m✔ a note from another transaction or format cannot attach to this record [90m(0.784163ms)[39m[39m
[32m✔ the published trapezoid note identifies the real first chunk and both continuation records [90m(12.410442ms)[39m[39m
[32m✔ an extra upward swipe at the list bottom advances exactly once and reveals the first new record [90m(6.107184ms)[39m[39m
[32m✔ ordinary scrolling to the bottom needs a separate swipe before changing page [90m(1.522378ms)[39m[39m
[32m✔ short, downward and horizontal gestures do not change pages [90m(4.779244ms)[39m[39m
[32m✔ nested readers, editable fields, multitouch and cancelled touches retain native behavior [90m(7.071755ms)[39m[39m
[32m✔ the last or only page, other modes and open records never paginate by swiping [90m(6.815646ms)[39m[39m
[32m✔ a view change during a touch cancels the pending page turn [90m(6.925664ms)[39m[39m
[32m✔ mobile results can turn once the pager is visible without scrolling through settings [90m(4.364789ms)[39m[39m
[32m✔ the document bottom also works below the results, but not inside an unfinished desktop list [90m(3.420564ms)[39m[39m
[32m✔ fractional scroll positions are accepted at the boundary and downward top swipes return one page [90m(6.466898ms)[39m[39m
[32m✔ the screenshot transaction is 80 binary bytes, preserved exactly as HEX and Base64 [90m(3.895622ms)[39m[39m
[32m✔ ASCII, Unicode and Base64 text retain their literal bytes and text [90m(2.456017ms)[39m[39m
[32m✔ control bytes and invalid UTF-8 never become replacement-character text [90m(0.77322ms)[39m[39m
[32m✔ push lengths, multiple pushes and truncated scripts preserve boundaries without inventing data [90m(0.800505ms)[39m[39m
[32m✔ Base64 conversion round-trips every byte value without browser or Node-specific encoders [90m(37.159887ms)[39m[39m
[32m✔ BSV OP_FALSE OP_RETURN keeps the original script and recognizes provider truncation [90m(0.866431ms)[39m[39m
[32m✔ public receipt is reconstructed from the sent bytes and keeps only matching reviewed metadata [90m(17.315624ms)[39m[39m
[32m✔ broadcast immediately emits a pending record before any ledger read and duplicate acceptance reuses its TXID [90m(10.787786ms)[39m[39m
[32m✔ not-found, mismatched bytes and a TXID-only response stay pending and schedule another live read [90m(8.596955ms)[39m[39m
[32m✔ an independent exact byte read changes the existing record to seen, without claiming a block confirmation [90m(5.416756ms)[39m[39m
[32m✔ overlapping retries never launch a second read for the same transaction [90m(7.383374ms)[39m[39m
[32m✔ a timeout retains the in-flight reader so a retry cannot multiply hanging network requests [90m(6.21179ms)[39m[39m
[32m✔ reload restores the public receipt as pending and ignores a persisted seen claim [90m(13.711251ms)[39m[39m
[32m✔ mainnet and testnet receipts never share the same chain key or output address prefix [90m(3.796875ms)[39m[39m
[32m✔ one read budget bounds transactions and notes while reserving a slot for an opened record [90m(11.736181ms)[39m[39m
[32m✔ a second consumer promotes and shares the queued transaction instead of starting another read [90m(4.25414ms)[39m[39m
[32m✔ visible work precedes history and newer history precedes older records [90m(2.264383ms)[39m[39m
[32m✔ changing pages reprioritizes pending owners without recreating their requests [90m(1.739097ms)[39m[39m
[32m✔ reset cancels obsolete callers and their queued work without freeing active network slots early [90m(1.735316ms)[39m[39m
[32m✔ replaced row owners cannot inherit or complete one another's request [90m(1.298865ms)[39m[39m
[32m✔ a failed read releases its slot and permits an explicit retry of the same key [90m(1.276595ms)[39m[39m
[32m✔ record URLs preserve the app/IPFS path, identify currency and source, and exclude unrelated state [90m(40.878038ms)[39m[39m
[32m✔ compact Base58 links round-trip full hashes and fit an 80-byte Pages payload [90m(11.01034ms)[39m[39m
[32m✔ unqualified fragment displays every matching record rather than selecting one currency [90m(7.680955ms)[39m[39m
[32m✔ shared links exclude API credentials, private hosts and token-bearing source URLs [90m(5.25878ms)[39m[39m
[32m✔ open and Back preserve the existing list nodes, page, filter, expansion and scroll with no network reads [90m(92.962101ms)[39m[39m
[32m✔ a fresh record URL reads its direct JSON source without an index, Python or ledger request [90m(32.799455ms)[39m[39m
[32m✔ returning while a record is loading prevents a late completion from reopening the page [90m(12.078042ms)[39m[39m
[32m✔ opening a record already loading in the background shares its pending read [90m(21.174171ms)[39m[39m
[31m✖ a visible date lookup and record expansion share one transaction request [90m(13.032648ms)[39m[39m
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

[32m✔ opening a queued record uses reserved capacity and shares the background transaction read [90m(38.183708ms)[39m[39m
[32m✔ reset drops queued reads and old completions cannot detach the new read for the same transaction [90m(27.238452ms)[39m[39m
[32m✔ JSON download contains the public transaction and lossless payloads without identity or receipt state [90m(28.075087ms)[39m[39m
[32m✔ FileProxy notes round-trip across browsers and export without rewriting transaction data [90m(34.064018ms)[39m[39m
[32m✔ note controls require confirmed FileProxy connectivity [90m(19.106929ms)[39m[39m
[32m✔ ordinary HTTP notes load when Python is unavailable and newer browser notes survive older mirrors [90m(11.908187ms)[39m[39m
[32m✔ a concurrently edited shared note is detected before writing and the draft remains intact [90m(8.855315ms)[39m[39m
[32m✔ a failed FileProxy save preserves both the previous note and the unsent draft [90m(9.126009ms)[39m[39m
[32m✔ the two-field editor retains an active draft during background rendering and rejects invalid metadata [90m(18.895614ms)[39m[39m
[32m✔ media JSON has a compact feed entry and a sourced format card instead of dumping presentation fields [90m(30.507655ms)[39m[39m
[32m✔ HTML presentation gets an inert source entry and does not become record-page prose or executable markup [90m(27.31677ms)[39m[39m
[32m✔ cached structured summaries are compact before hydration and plain UTF-8 prose remains unchanged [90m(8.766921ms)[39m[39m
[32m✔ BSV_SECTION_1 is named from its observed shape and its format tag filters the loaded catalog [90m(14.961091ms)[39m[39m
[32m✔ an unrelated history update preserves mounted rows, an open editor, caret, payload control and disclosure [90m(22.872941ms)[39m[39m
[32m✔ unverified saved rows are navy; ledger-observed rows become black without replacing the row [90m(12.099575ms)[39m[39m
[32m✔ direct record pages use the same navy-to-black ledger display rule [90m(51.528892ms)[39m[39m
[32m✔ a changed transaction updates its own date, ledger state and amounts without replacing its editor [90m(34.257634ms)[39m[39m
[32m✔ shared note updates retain the dirty editor and its live save handler while refreshing displayed text [90m(29.195476ms)[39m[39m
[32m✔ a running note function keeps its iframe, canvas and pending execution across its own record updates [90m(28.734154ms)[39m[39m
[32m✔ a changed function disposes its old runtime but keeps the open editor and row [90m(29.507622ms)[39m[39m
[32m✔ record-page background changes retain the running function and its existing note controls [90m(34.243777ms)[39m[39m
[32m✔ keyed ordering preserves a focused row while inserting, sorting and removing its siblings [90m(9.032261ms)[39m[39m
[32m✔ keyed rendering keeps the visible scroll anchor after a new transaction is inserted above it [90m(9.646884ms)[39m[39m
[32m✔ same-source thumbnails and the expanded media image remain mounted when the record text changes [90m(43.516372ms)[39m[39m
[32m✔ pagination reuses focused page controls and disposes only the rows leaving the visible page [90m(32.14565ms)[39m[39m
[32m✔ resetting a stream with the same transaction ID creates a fresh view and disposes the old function [90m(32.524186ms)[39m[39m
[32m✔ a static image that reached its fallback source is retained when its logical source list is unchanged [90m(6.535177ms)[39m[39m
[31m✖ twelve BSV transactions are labelled as one page with disabled navigation [90m(11.7065ms)[39m[39m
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

[31m✖ filtered BSV navigation advances and returns across refreshed page buttons [90m(11.140594ms)[39m[39m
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

[31m✖ an unrelated EVM catalog refresh preserves the current BSV page [90m(31.830373ms)[39m[39m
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

[32m✔ Chisel and Thunderword qualified URLs and Facebook shares retain their source and chain [90m(7.146132ms)[39m[39m
[32m✔ raw BSV JSON downloads locally without FileProxy or any network request [90m(7.669215ms)[39m[39m
[32m✔ shared media renderer omits empty thumbnails and removes failed images without losing URLs [90m(9.011891ms)[39m[39m
[32m✔ MVC records support qualified links with exact public raw archive paths [90m(5.480985ms)[39m[39m
[32m✔ record header opens except nested controls, modified clicks and text selection [90m(4.067641ms)[39m[39m
[32m✔ Gomez decoded titles, text and receiver words survive generic catalog refreshes [90m(5.467194ms)[39m[39m
[32m✔ 2.8.18 parity: receipt, sparse cache, live ledger and later observation update merge into one row [90m(4.350222ms)[39m[39m
[32m✔ 2.8.18 parity: chain and EVM source identities remain distinct [90m(2.158346ms)[39m[39m
[32m✔ 2.8.18 parity: index times and rich media survive sparse refreshes without a publication [90m(1.350988ms)[39m[39m
[32m✔ 2.8.18 parity: invalid transaction identity is ignored [90m(2.489551ms)[39m[39m
[32m✔ FileProxy records remain navy until an actual ledger read confirms them [90m(1.023992ms)[39m[39m
[32m✔ an ordinary cached row without publication has no ledger-authoritative color [90m(0.492697ms)[39m[39m
[32m✔ the public state object remains writable and the store resets only its record fields [90m(0.818613ms)[39m[39m
[32m✔ recent display snapshots preserve the existing cache schema without storing receipt authority [90m(2.632441ms)[39m[39m
[32m✔ the caller controls snapshot priority and reset retains an in-memory snapshot without a write [90m(4.660159ms)[39m[39m
[32m✔ unavailable or malformed storage does not prevent reading records and failed saves keep the prior snapshot [90m(1.456577ms)[39m[39m
[32m✔ the browser entry loads the store before Portal with relative script paths [90m(20.921744ms)[39m[39m
[32m✔ generic Mogwai and Chisel titles cannot replace ledger text [90m(0.610683ms)[39m[39m
[32m✔ MVC hydration cannot discard indexed MetaID protocol metadata [90m(1.161578ms)[39m[39m
[32m✔ existing November 15 NCS record decodes name from output address and digest from OP_RETURN [90m(9.594312ms)[39m[39m
[32m✔ sha256-prefixed ASCII OP_RETURN is still accepted without changing the original bytes [90m(1.421671ms)[39m[39m
[32m✔ another transaction to same named address can carry an ordinary URL [90m(1.30775ms)[39m[39m
[32m✔ ignore unrelated outputs, malformed text and binary that is not 64 ASCII hex [90m(1.507129ms)[39m[39m
[32m✔ Viewing now ignores Arrived and opens the selected Portal record [90m(50.684777ms)[39m[39m
[32m✔ Duplicate events collapse by ledger record and show a popularity count [90m(4.268512ms)[39m[39m
[32m✔ Latest selected record survives reload with its ledger identity [90m(4.408491ms)[39m[39m
[32m✔ Legacy title-only cache can resolve a matching selection before opening [90m(2.296799ms)[39m[39m
[32m✔ No selected record displays a neutral non-clickable state [90m(4.587893ms)[39m[39m
[32m✔ Compact Portal links and release cache keys are current [90m(2.964567ms)[39m[39m
[32m✔ preserve YAML source: "--- register hashtag x.com\n- aaa\n- afdfsdfsd\n" [90m(3.022841ms)[39m[39m
[32m✔ preserve YAML source: " \r\n--- register # x.com\r\n  - aaa  \r\n\r\n    - b\r\n" [90m(0.451366ms)[39m[39m
[32m✔ preserve YAML source: "Intro\n---\nkey: value\nnested:\n  child: a\n...\nOutro" [90m(0.175236ms)[39m[39m
[32m✔ preserve YAML source: "key: value\nother: value\n" [90m(0.480937ms)[39m[39m
[32m✔ preserve YAML source: "normal prose\nanother sentence" [90m(0.171431ms)[39m[39m
[32m✔ preserve YAML source: "---" [90m(0.186926ms)[39m[39m
[32m✔ preserve YAML source: "--- register # x.com\n  - <script>alert(1)</script>" [90m(0.167688ms)[39m[39m
[32m✔ YAML renderer uses original text, not markup or normalization [90m(0.664702ms)[39m[39m
[32m✔ only URL substrings become anchors; YAML text stays identical [90m(6.368799ms)[39m[39m
[32m✔ record titles, media cards and thumbnails are not external anchors [90m(1.518317ms)[39m[39m
[32m✔ stream and expanded records share the same real pre enclosure [90m(2.379564ms)[39m[39m
[32m✔ YAML source selection prefers original text and rejects flattened summaries [90m(3.490216ms)[39m[39m
[32m✔ YAML stream bypasses the clamped title class [90m(0.473705ms)[39m[39m
[32m✔ record search results use the shared renderer and a separate navigation anchor [90m(35.198704ms)[39m[39m
[32m✔ shared renderer keeps the complete original text mounted during disclosure [90m(5.015711ms)[39m[39m
[32m✔ YAML uses one CSS presentation and leads the expanded record page [90m(6.593169ms)[39m[39m
[32m✔ UTXO reads advance in configured order after HTTP/JSON failures and stop at success [90m(122.124326ms)[39m[39m
[32m✔ a stalled first provider is aborted and the coin GUI bridge automatically uses the next [90m(17.12924ms)[39m[39m
[32m✔ unknown providers, wrong networks, missing methods, and invalid UTXO payloads fall through [90m(5.115956ms)[39m[39m
[32m✔ an empty but valid UTXO list is a successful result, and explicit cross-checks still query every provider [90m(4.45274ms)[39m[39m
[32m✔ transaction lookups skip failed/stalled providers and return immediately on success [90m(7.368696ms)[39m[39m
[32m✔ broadcast failures try the next provider with exactly the same signed bytes [90m(12.962332ms)[39m[39m
[32m✔ a broadcast timeout advances to the next provider and passes cancellation to native fetch [90m(16.641799ms)[39m[39m
[32m✔ broadcast stops at first acceptance; total failure retains each attempt and uncertain outcome [90m(7.599453ms)[39m[39m
[32m✔ explicit caller cancellation stops the list instead of starting another provider [90m(5.305794ms)[39m[39m
[32m✔ Blockchair can supply normalized UTXOs and accept the same raw transaction as a final fallback [90m(11.112327ms)[39m[39m
[32m✔ Blockchair truncation and malformed acceptance responses are failures, not successful fallbacks [90m(5.694309ms)[39m[39m
[32m✔ raw previous-transaction lookups reject wrong hashes and fall through to verified bytes [90m(16.860595ms)[39m[39m
[32m✔ BlockCypher and Blockchair raw adapters preserve the configured provider order [90m(11.963721ms)[39m[39m
[32m✔ normal scanner start requests the rear camera instead of camera zero [90m(3.2862ms)[39m[39m
[32m✔ scanner handoff carries the public address and returns to Etch [90m(0.774407ms)[39m[39m
[32m✔ Etch exposes the derived address and an explicit thunderword search [90m(0.90224ms)[39m[39m
[32m✔ Etch loads its local QR library before the app, regardless of cache revision [90m(14.76562ms)[39m[39m
[32m✔ scanner handoff refreshes an already-current personal stream [90m(9.646582ms)[39m[39m
[32m✔ manual search refreshes an already-current personal stream [90m(4.00722ms)[39m[39m
[32m✔ restoring the same personal stream can skip a redundant network load [90m(3.601687ms)[39m[39m
[32m✔ empty handoffs do nothing and explorer failures reach the status message [90m(5.778084ms)[39m[39m
[32m✔ public QR renders only the receiving address, with phone-sized dimensions and medium correction [90m(2.848884ms)[39m[39m
[32m✔ an empty address or QR rendering failure reports an error without leaving a blank dialog open [90m(3.269196ms)[39m[39m
[32m✔ hosted Recast files match the recorded Mogwai distribution [90m(26.716872ms)[39m[39m
[32m✔ Recast runtime assets are self-contained and the tool is linked from Chisel [90m(8.078027ms)[39m[39m
[32m✔ SRT imports as independent phrase-level transcript with exact timestamps [90m(4.932746ms)[39m[39m
[32m✔ WebVTT settings and markup are stripped, no markup execution [90m(0.600546ms)[39m[39m
[32m✔ word timestamp JSON retains word-by-word timing and offset [90m(1.024767ms)[39m[39m
[32m✔ projects preserve transcripts, separate from 100 layout cue limit [90m(0.920643ms)[39m[39m
[32m✔ malformed and untimed captions are rejected [90m(1.071362ms)[39m[39m
[32m✔ Gomez ascii recovers meaningful presentation in closed and expanded records [90m(33.460008ms)[39m[39m
[32m✔ Gomez html recovers meaningful presentation in closed and expanded records [90m(16.578905ms)[39m[39m
[32m✔ Gomez legacy-image recovers meaningful presentation in closed and expanded records [90m(86.519848ms)[39m[39m
[32m✔ decoded image tags produce actual thumbnails without executing HTML handlers [90m(6.006948ms)[39m[39m
[32m✔ BlockCypher OP_RETURN script text appears in closed records even with a generic saved title [90m(38.101184ms)[39m[39m
[32m✔ all decoded OP_RETURN outputs remain visible as literal text beside media metadata [90m(7.768187ms)[39m[39m
[32m✔ cached OP_RETURN notes display in full before raw data loads without repeating the title [90m(3.10532ms)[39m[39m
[32m✔ BSV payload URLs are clickable while Markdown punctuation and HTML remain literal text [90m(4.229201ms)[39m[39m
[32m✔ binary OP_RETURN has a lossless encoding selector and no corrupted text in either view [90m(38.39178ms)[39m[39m
[32m✔ saved asset pictures use ordinary HTTP paths in closed and expanded records [90m(5.281159ms)[39m[39m
[32m✔ transaction-note metadata supplies the same media description and picture to both views [90m(4.246766ms)[39m[39m
[32m✔ rich record parsing binds metadata to the exact shared text and rejects malformed or oversized records [90m(3.793691ms)[39m[39m
[32m✔ ledger preview uses form values and exact outgoing bytes, while imported metadata supplies display fields only [90m(1.456161ms)[39m[39m
[32m✔ editing text or switching to HEX removes the previous record's title, picture and metadata [90m(1.023783ms)[39m[39m
[32m✔ preview matches Send normalization and rejects conflicting or invalid payload fields [90m(0.923633ms)[39m[39m
[32m✔ unsafe media links are inert and invalid metadata cannot break the working text draft [90m(1.12119ms)[39m[39m
[32m✔ the actual Portal renderer shows one image and full metadata, expands independently, and never inserts the draft into its live stream [90m(5.619075ms)[39m[39m
[32m✔ a sent record changes ledger color without changing visible content or layout, and survives refresh [90m(22.225114ms)[39m[39m
[32m✔ a fetched ledger result replaces the submitted data in the same row and later receipt updates retain it [90m(8.115127ms)[39m[39m
[32m✔ cached and submitted UTXO copies share chain/TXID identity while mainnet and testnet stay distinct [90m(2.12003ms)[39m[39m
[32m✔ closed Netflix rows show saved title, description and a small picture; expanded records put that picture first [90m(6.343589ms)[39m[39m
[32m✔ legacy Netflix preview metadata supplies the same picture to the closed and expanded views [90m(4.050783ms)[39m[39m
[32m✔ captured media titles remain visible without a local annotation and unsafe picture sources stay inert [90m(3.953285ms)[39m[39m
[32m✔ IPFS payload links retain original text and support configurable or native destinations [90m(1.699651ms)[39m[39m
[32m✔ record mode accepts one whole ID and hands it to catalog lookup without key derivation [90m(10.962111ms)[39m[39m
[32m✔ record mode rejects a full key; key4 still needs four distinct stickers [90m(4.179412ms)[39m[39m
[32m✔ artifact mode retains its chain address derivation path [90m(2.421492ms)[39m[39m
[32m✔ all scanner modes extract the same ID from a sticker URL without navigating to its host [90m(5.925911ms)[39m[39m
[32m✔ the same sticker remains usable in public lookup and key scans [90m(2.664693ms)[39m[39m
[32m✔ a scanned ID only navigates automatically to a previously selected private service [90m(5.005277ms)[39m[39m
[32m✔ launcher validates the endpoint and preserves a reverse proxy prefix [90m(1.827677ms)[39m[39m
[32m✔ DER round-trip preserves a compact 64-byte signature [90m(4.3867ms)[39m[39m
[32m✔ DER encoder adds a positive sign byte when scalar high bit is set [90m(0.544969ms)[39m[39m
[32m✔ DER encoder removes redundant scalar leading zeros [90m(0.404134ms)[39m[39m
[32m✔ DER decoder rejects non-minimal integers and trailing bytes [90m(1.039526ms)[39m[39m
[32m✔ backend boundary enforces 32-byte private keys and digests [90m(0.735607ms)[39m[39m
[32m✔ declining the actual send review prevents signing and broadcast [90m(8.123928ms)[39m[39m
[32m✔ an accepted transaction is signed and broadcast only after its review [90m(2.07406ms)[39m[39m
[32m✔ an indexed YouTube video exits before build, approval, signing or broadcast [90m(1.701615ms)[39m[39m
[32m✔ ordinary text bypasses YouTube lookup and uses the same reviewed signing path [90m(1.515804ms)[39m[39m
[32m✔ malicious minimum-fee response cannot change the fee or trigger a second signing flow [90m(2.179628ms)[39m[39m
[32m✔ manual signing also requires the audited review before invoking the signer [90m(1.908615ms)[39m[39m
[32m✔ accepted broadcasts insert their public Portal receipt and navigate to Portal [90m(3.171364ms)[39m[39m
[32m✔ rejected broadcasts create no optimistic Portal record and do not redirect [90m(1.667334ms)[39m[39m
[32m✔ YouTube subclass recognizes videos without matching hostile hostnames [90m(4.81916ms)[39m[39m
[32m✔ Share driver hands off a draft, not signing authority [90m(3.537032ms)[39m[39m
[32m✔ a shared video fills ASCII, clears conflicting hex, and opens Send without accessing keys or recipients [90m(15.307316ms)[39m[39m
[32m✔ query-based URL openers preserve complete URL text including ampersands and fragments [90m(3.690092ms)[39m[39m
[32m✔ missing, empty, and oversized handoffs leave the previous draft untouched [90m(9.609503ms)[39m[39m
[32m✔ a rich handoff goes to the preview only, preserves the text-only draft boundary, and is consumed once [90m(4.340449ms)[39m[39m
[32m✔ invalid rich metadata leaves the shared text usable and reports the preview error [90m(3.946003ms)[39m[39m
[32m✔ an indexed YouTube URL is routed by Portal before opening the Send workbench [90m(6.801029ms)[39m[39m
[32m✔ bundled static home icon exactly matches the canonical Chisel SVG fixture [90m(18.165468ms)[39m[39m
[32m✔ a static Apache mirror is enough; no FileProxy or Polygon request [90m(12.509609ms)[39m[39m
[32m✔ tampering with bytes, size or a pinned digest fails closed [90m(2.920912ms)[39m[39m
[32m✔ relative traversal, wrong media type and unsafe manifest URLs are rejected [90m(1.161827ms)[39m[39m
[32m✔ missing static material can be handled by caller without claiming Polygon provenance [90m(0.520893ms)[39m[39m
[32m✔ the exact currency directory is an HTTP source with FileProxy paths mapped to ordinary URLs [90m(11.842704ms)[39m[39m
[32m✔ directory listings add files omitted by an older portable index [90m(3.714434ms)[39m[39m
[32m✔ a directory alone is sufficient, including Chisel Base58 transaction filenames [90m(6.006223ms)[39m[39m
[32m✔ relative manifest bases stay under their HTTP/IPFS origin, with a fallback for legacy manifests [90m(2.210298ms)[39m[39m
[32m✔ hash validation uses the same manifest-relative paths [90m(15.779621ms)[39m[39m
[32m✔ wrong transaction data is rejected while another static source can supply the correct JSON [90m(2.029445ms)[39m[39m
[32m✔ a hung reader cannot hold fallback open even if fetch ignores abort [90m(1.591215ms)[39m[39m
[32m✔ a data root merges unindexed BSV files independently of FileProxy and scan manifests [90m(17.948239ms)[39m[39m
[32m✔ root directory discovery survives missing indexes and a forbidden Litecoin listing [90m(9.918738ms)[39m[39m
[32m✔ root discovery enumerates every published chain directory and skips external or nested links [90m(5.687634ms)[39m[39m
[32m✔ plain text inventories work without directory listings, indexes, or live services [90m(3.077428ms)[39m[39m
[32m✔ sticker URLs contain only the homepage and a bare hex fragment [90m(6.094997ms)[39m[39m
[32m✔ raw hex and previously printed sticker URLs remain readable [90m(2.096311ms)[39m[39m
[32m✔ invalid or ambiguous sticker values are rejected [90m(2.653427ms)[39m[39m
[32m✔ loading or reading a sticker URL never redirects or records a usage choice [90m(4.007598ms)[39m[39m
[32m✔ known transaction signatures remain byte-for-byte compatible [90m(556.587677ms)[39m[39m
[32m✔ CompactSize input/output/script lengths handle the 252/253 boundary [90m(47.178542ms)[39m[39m
[32m✔ malformed, duplicate, unsafe, and nonminimal transaction encodings fail closed [90m(2.10555ms)[39m[39m
[32m✔ previous witness transaction IDs exclude witness data; legacy signing rejects witness [90m(9.546156ms)[39m[39m
[32m✔ decimal amounts are exact and reject hex, exponent, rounding, and unsafe values [90m(1.610942ms)[39m[39m
[32m✔ input selection uses verified values, leaves unused coins alone, and rejects duplicates or large batches [90m(28.813702ms)[39m[39m
[32m✔ previous transaction hash, ownership, outpoint and local fee bounds are enforced [90m(5.147727ms)[39m[39m
[32m✔ raw audit catches explorer under-reporting, RPC output replacement and wrong fees before signing [90m(9.752822ms)[39m[39m
[32m✔ web URL allowlist rejects executable schemes, credentials and control-character evasions [90m(1.445325ms)[39m[39m
[32m✔ one canonical release value is shared by Chisel pages [90m(18.687521ms)[39m[39m
[32m✔ Ian Coleman m/44'/0'/0'/0/0 [90m(196.365792ms)[39m[39m
[32m✔ Ian Coleman m/44'/2'/0'/0/0 [90m(53.322531ms)[39m[39m
[32m✔ Ian Coleman m/44'/2'/0'/0/1 [90m(68.761605ms)[39m[39m
[32m✔ Ian Coleman m/44'/20'/0'/0/0 [90m(33.354807ms)[39m[39m
[32m✔ Ian Coleman m/44'/20'/0'/0/1 [90m(33.206397ms)[39m[39m
[32m✔ WIF conversion preserves scalar and compression across networks [90m(174.460013ms)[39m[39m
[32m✔ fixed path compatibility, uncompressed keys and bad checksum [90m(76.128937ms)[39m[39m
[32m✔ YouTube link renders thumbnail and only public identity information [90m(10.348814ms)[39m[39m
[32m✔ Go with no identity only reveals settings, without entering the send path [90m(3.705016ms)[39m[39m
[32m✔ Go with public address delegates to the existing audited Send button [90m(1.820034ms)[39m[39m
[32m✔ Cancel drops the unsent text and hex, returns to Portal, and never sends [90m(2.344563ms)[39m[39m
[32m✔ shared metadata title is shown only for the exact linked draft [90m(1.804385ms)[39m[39m
[32m✔ a saved UTXO choice restores the audited Send route [90m(4.186384ms)[39m[39m
[32m✔ saved local choice routes public text only, not UTXO Send [90m(2.3128ms)[39m[39m
[32m✔ saved metamask choice routes public text only, not UTXO Send [90m(2.140142ms)[39m[39m
[32m✔ saved polygon choice routes public text only, not UTXO Send [90m(3.397934ms)[39m[39m
[32m✔ an invalid saved publishing choice does not select an external wallet [90m(2.18654ms)[39m[39m
[34mℹ tests 555[39m
[34mℹ suites 0[39m
[34mℹ pass 545[39m
[34mℹ fail 10[39m
[34mℹ cancelled 0[39m
[34mℹ skipped 0[39m
[34mℹ todo 0[39m
[34mℹ duration_ms 43270.389077[39m

[31m✖ failing tests:[39m

test at tests/bitcoin-chain-context.test.mjs:7:1
[31m✖ Bitcoin readable marker preserves one leading 1 and exact P2PKH payload [90m(58.727234ms)[39m[39m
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
[31m✖ /mnt/volume_sfo3_03/chisel/tests/ecash-etch.test.mjs [90m(279.974857ms)[39m[39m
  [32m'test failed'[39m

test at tests/js-layout.test.mjs:19:1
[31m✖ Litecoin receipt loader resolves its sibling exactly once under arbitrary site prefixes [90m(6.14635ms)[39m[39m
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
[31m✖ /mnt/volume_sfo3_03/chisel/tests/keeper-signing.test.mjs [90m(282.575481ms)[39m[39m
  [32m'test failed'[39m

test at tests/link-policy.test.mjs:53:1
[31m✖ CSP authorizes the exact inline scripts and limits script and object execution [90m(26.5235ms)[39m[39m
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
[31m✖ the configured two-minute timer runs the live refresh and can be disabled [90m(9.667957ms)[39m[39m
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
[31m✖ a visible date lookup and record expansion share one transaction request [90m(13.032648ms)[39m[39m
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
[31m✖ twelve BSV transactions are labelled as one page with disabled navigation [90m(11.7065ms)[39m[39m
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
[31m✖ filtered BSV navigation advances and returns across refreshed page buttons [90m(11.140594ms)[39m[39m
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
[31m✖ an unrelated EVM catalog refresh preserves the current BSV page [90m(31.830373ms)[39m[39m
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

=== Bitcoin zero-address backfill ===
remote: Enumerating objects: 536, done.[K
remote: Counting objects:   0% (1/536)[Kremote: Counting objects:   1% (6/536)[Kremote: Counting objects:   2% (11/536)[Kremote: Counting objects:   3% (17/536)[Kremote: Counting objects:   4% (22/536)[Kremote: Counting objects:   5% (27/536)[Kremote: Counting objects:   6% (33/536)[Kremote: Counting objects:   7% (38/536)[Kremote: Counting objects:   8% (43/536)[Kremote: Counting objects:   9% (49/536)[Kremote: Counting objects:  10% (54/536)[Kremote: Counting objects:  11% (59/536)[Kremote: Counting objects:  12% (65/536)[Kremote: Counting objects:  13% (70/536)[Kremote: Counting objects:  14% (76/536)[Kremote: Counting objects:  15% (81/536)[Kremote: Counting objects:  16% (86/536)[Kremote: Counting objects:  17% (92/536)[Kremote: Counting objects:  18% (97/536)[Kremote: Counting objects:  19% (102/536)[Kremote: Counting objects:  20% (108/536)[Kremote: Counting objects:  21% (113/536)[Kremote: Counting objects:  22% (118/536)[Kremote: Counting objects:  23% (124/536)[Kremote: Counting objects:  24% (129/536)[Kremote: Counting objects:  25% (134/536)[Kremote: Counting objects:  26% (140/536)[Kremote: Counting objects:  27% (145/536)[Kremote: Counting objects:  28% (151/536)[Kremote: Counting objects:  29% (156/536)[Kremote: Counting objects:  30% (161/536)[Kremote: Counting objects:  31% (167/536)[Kremote: Counting objects:  32% (172/536)[Kremote: Counting objects:  33% (177/536)[Kremote: Counting objects:  34% (183/536)[Kremote: Counting objects:  35% (188/536)[Kremote: Counting objects:  36% (193/536)[Kremote: Counting objects:  37% (199/536)[Kremote: Counting objects:  38% (204/536)[Kremote: Counting objects:  39% (210/536)[Kremote: Counting objects:  40% (215/536)[Kremote: Counting objects:  41% (220/536)[Kremote: Counting objects:  42% (226/536)[Kremote: Counting objects:  43% (231/536)[Kremote: Counting objects:  44% (236/536)[Kremote: Counting objects:  45% (242/536)[Kremote: Counting objects:  46% (247/536)[Kremote: Counting objects:  47% (252/536)[Kremote: Counting objects:  48% (258/536)[Kremote: Counting objects:  49% (263/536)[Kremote: Counting objects:  50% (268/536)[Kremote: Counting objects:  51% (274/536)[Kremote: Counting objects:  52% (279/536)[Kremote: Counting objects:  53% (285/536)[Kremote: Counting objects:  54% (290/536)[Kremote: Counting objects:  55% (295/536)[Kremote: Counting objects:  56% (301/536)[Kremote: Counting objects:  57% (306/536)[Kremote: Counting objects:  58% (311/536)[Kremote: Counting objects:  59% (317/536)[Kremote: Counting objects:  60% (322/536)[Kremote: Counting objects:  61% (327/536)[Kremote: Counting objects:  62% (333/536)[Kremote: Counting objects:  63% (338/536)[Kremote: Counting objects:  64% (344/536)[Kremote: Counting objects:  65% (349/536)[Kremote: Counting objects:  66% (354/536)[Kremote: Counting objects:  67% (360/536)[Kremote: Counting objects:  68% (365/536)[Kremote: Counting objects:  69% (370/536)[Kremote: Counting objects:  70% (376/536)[Kremote: Counting objects:  71% (381/536)[Kremote: Counting objects:  72% (386/536)[Kremote: Counting objects:  73% (392/536)[Kremote: Counting objects:  74% (397/536)[Kremote: Counting objects:  75% (402/536)[Kremote: Counting objects:  76% (408/536)[Kremote: Counting objects:  77% (413/536)[Kremote: Counting objects:  78% (419/536)[Kremote: Counting objects:  79% (424/536)[Kremote: Counting objects:  80% (429/536)[Kremote: Counting objects:  81% (435/536)[Kremote: Counting objects:  82% (440/536)[Kremote: Counting objects:  83% (445/536)[Kremote: Counting objects:  84% (451/536)[Kremote: Counting objects:  85% (456/536)[Kremote: Counting objects:  86% (461/536)[Kremote: Counting objects:  87% (467/536)[Kremote: Counting objects:  88% (472/536)[Kremote: Counting objects:  89% (478/536)[Kremote: Counting objects:  90% (483/536)[Kremote: Counting objects:  91% (488/536)[Kremote: Counting objects:  92% (494/536)[Kremote: Counting objects:  93% (499/536)[Kremote: Counting objects:  94% (504/536)[Kremote: Counting objects:  95% (510/536)[Kremote: Counting objects:  96% (515/536)[Kremote: Counting objects:  97% (520/536)[Kremote: Counting objects:  98% (526/536)[Kremote: Counting objects:  99% (531/536)[Kremote: Counting objects: 100% (536/536)[Kremote: Counting objects: 100% (536/536), done.[K
remote: Compressing objects:   0% (1/284)[Kremote: Compressing objects:   1% (3/284)[Kremote: Compressing objects:   2% (6/284)[Kremote: Compressing objects:   3% (9/284)[Kremote: Compressing objects:   4% (12/284)[Kremote: Compressing objects:   5% (15/284)[Kremote: Compressing objects:   6% (18/284)[Kremote: Compressing objects:   7% (20/284)[Kremote: Compressing objects:   8% (23/284)[Kremote: Compressing objects:   9% (26/284)[Kremote: Compressing objects:  10% (29/284)[Kremote: Compressing objects:  11% (32/284)[Kremote: Compressing objects:  12% (35/284)[Kremote: Compressing objects:  13% (37/284)[Kremote: Compressing objects:  14% (40/284)[Kremote: Compressing objects:  15% (43/284)[Kremote: Compressing objects:  16% (46/284)[Kremote: Compressing objects:  17% (49/284)[Kremote: Compressing objects:  18% (52/284)[Kremote: Compressing objects:  19% (54/284)[Kremote: Compressing objects:  20% (57/284)[Kremote: Compressing objects:  21% (60/284)[Kremote: Compressing objects:  22% (63/284)[Kremote: Compressing objects:  23% (66/284)[Kremote: Compressing objects:  24% (69/284)[Kremote: Compressing objects:  25% (71/284)[Kremote: Compressing objects:  26% (74/284)[Kremote: Compressing objects:  27% (77/284)[Kremote: Compressing objects:  28% (80/284)[Kremote: Compressing objects:  29% (83/284)[Kremote: Compressing objects:  30% (86/284)[Kremote: Compressing objects:  31% (89/284)[Kremote: Compressing objects:  32% (91/284)[Kremote: Compressing objects:  33% (94/284)[Kremote: Compressing objects:  34% (97/284)[Kremote: Compressing objects:  35% (100/284)[Kremote: Compressing objects:  36% (103/284)[Kremote: Compressing objects:  37% (106/284)[Kremote: Compressing objects:  38% (108/284)[Kremote: Compressing objects:  39% (111/284)[Kremote: Compressing objects:  40% (114/284)[Kremote: Compressing objects:  41% (117/284)[Kremote: Compressing objects:  42% (120/284)[Kremote: Compressing objects:  43% (123/284)[Kremote: Compressing objects:  44% (125/284)[Kremote: Compressing objects:  45% (128/284)[Kremote: Compressing objects:  46% (131/284)[Kremote: Compressing objects:  47% (134/284)[Kremote: Compressing objects:  48% (137/284)[Kremote: Compressing objects:  49% (140/284)[Kremote: Compressing objects:  50% (142/284)[Kremote: Compressing objects:  51% (145/284)[Kremote: Compressing objects:  52% (148/284)[Kremote: Compressing objects:  53% (151/284)[Kremote: Compressing objects:  54% (154/284)[Kremote: Compressing objects:  55% (157/284)[Kremote: Compressing objects:  56% (160/284)[Kremote: Compressing objects:  57% (162/284)[Kremote: Compressing objects:  58% (165/284)[Kremote: Compressing objects:  59% (168/284)[Kremote: Compressing objects:  60% (171/284)[Kremote: Compressing objects:  61% (174/284)[Kremote: Compressing objects:  62% (177/284)[Kremote: Compressing objects:  63% (179/284)[Kremote: Compressing objects:  64% (182/284)[Kremote: Compressing objects:  65% (185/284)[Kremote: Compressing objects:  66% (188/284)[Kremote: Compressing objects:  67% (191/284)[Kremote: Compressing objects:  67% (193/284)[Kremote: Compressing objects:  68% (194/284)[Kremote: Compressing objects:  69% (196/284)[Kremote: Compressing objects:  70% (199/284)[Kremote: Compressing objects:  71% (202/284)[Kremote: Compressing objects:  72% (205/284)[Kremote: Compressing objects:  73% (208/284)[Kremote: Compressing objects:  74% (211/284)[Kremote: Compressing objects:  75% (213/284)[Kremote: Compressing objects:  76% (216/284)[Kremote: Compressing objects:  77% (219/284)[Kremote: Compressing objects:  78% (222/284)[Kremote: Compressing objects:  79% (225/284)[Kremote: Compressing objects:  80% (228/284)[Kremote: Compressing objects:  81% (231/284)[Kremote: Compressing objects:  82% (233/284)[Kremote: Compressing objects:  83% (236/284)[Kremote: Compressing objects:  84% (239/284)[Kremote: Compressing objects:  85% (242/284)[Kremote: Compressing objects:  86% (245/284)[Kremote: Compressing objects:  87% (248/284)[Kremote: Compressing objects:  88% (250/284)[Kremote: Compressing objects:  89% (253/284)[Kremote: Compressing objects:  90% (256/284)[Kremote: Compressing objects:  91% (259/284)[Kremote: Compressing objects:  92% (262/284)[Kremote: Compressing objects:  93% (265/284)[Kremote: Compressing objects:  94% (267/284)[Kremote: Compressing objects:  95% (270/284)[Kremote: Compressing objects:  96% (273/284)[Kremote: Compressing objects:  97% (276/284)[Kremote: Compressing objects:  98% (279/284)[Kremote: Compressing objects:  99% (282/284)[Kremote: Compressing objects: 100% (284/284)[Kremote: Compressing objects: 100% (284/284), done.[K
Receiving objects:   0% (1/513)Receiving objects:   1% (6/513)Receiving objects:   2% (11/513)Receiving objects:   3% (16/513)Receiving objects:   4% (21/513)Receiving objects:   5% (26/513)Receiving objects:   6% (31/513)Receiving objects:   7% (36/513)Receiving objects:   8% (42/513), 44.00 KiB | 77.00 KiB/sReceiving objects:   9% (47/513), 44.00 KiB | 77.00 KiB/sReceiving objects:  10% (52/513), 44.00 KiB | 77.00 KiB/sReceiving objects:  11% (57/513), 44.00 KiB | 77.00 KiB/sReceiving objects:  12% (62/513), 44.00 KiB | 77.00 KiB/sReceiving objects:  13% (67/513), 44.00 KiB | 77.00 KiB/sReceiving objects:  14% (72/513), 44.00 KiB | 77.00 KiB/sReceiving objects:  14% (75/513), 44.00 KiB | 77.00 KiB/sReceiving objects:  15% (77/513), 44.00 KiB | 77.00 KiB/sReceiving objects:  16% (83/513), 1.90 MiB | 1.85 MiB/s  Receiving objects:  17% (88/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  18% (93/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  19% (98/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  20% (103/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  21% (108/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  22% (113/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  23% (118/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  24% (124/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  25% (129/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  26% (134/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  27% (139/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  28% (144/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  29% (149/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  30% (154/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  31% (160/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  32% (165/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  33% (170/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  34% (175/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  35% (180/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  36% (185/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  37% (190/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  38% (195/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  39% (201/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  40% (206/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  41% (211/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  42% (216/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  43% (221/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  44% (226/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  45% (231/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  46% (236/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  47% (242/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  48% (247/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  49% (252/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  50% (257/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  51% (262/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  52% (267/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  53% (272/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  54% (278/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  55% (283/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  56% (288/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  57% (293/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  58% (298/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  59% (303/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  60% (308/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  61% (313/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  62% (319/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  63% (324/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  64% (329/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  65% (334/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  66% (339/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  67% (344/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  68% (349/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  69% (354/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  70% (360/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  71% (365/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  72% (370/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  73% (375/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  74% (380/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  75% (385/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  76% (390/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  77% (396/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  78% (401/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  79% (406/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  80% (411/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  81% (416/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  82% (421/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  83% (426/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  84% (431/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  85% (437/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  86% (442/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  87% (447/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  88% (452/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  89% (457/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  90% (462/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  91% (467/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  92% (472/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  93% (478/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  94% (483/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  95% (488/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  96% (493/513), 1.90 MiB | 1.85 MiB/sremote: Total 513 (delta 291), reused 434 (delta 225), pack-reused 0 (from 0)[K
Receiving objects:  97% (498/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  98% (503/513), 1.90 MiB | 1.85 MiB/sReceiving objects:  99% (508/513), 1.90 MiB | 1.85 MiB/sReceiving objects: 100% (513/513), 1.90 MiB | 1.85 MiB/sReceiving objects: 100% (513/513), 6.79 MiB | 4.98 MiB/s, done.
Resolving deltas:   0% (0/291)Resolving deltas:   1% (3/291)Resolving deltas:   2% (6/291)Resolving deltas:   3% (9/291)Resolving deltas:   4% (12/291)Resolving deltas:   5% (15/291)Resolving deltas:   6% (18/291)Resolving deltas:   7% (21/291)Resolving deltas:   8% (24/291)Resolving deltas:   9% (27/291)Resolving deltas:  10% (30/291)Resolving deltas:  11% (33/291)Resolving deltas:  12% (35/291)Resolving deltas:  13% (38/291)Resolving deltas:  14% (41/291)Resolving deltas:  15% (44/291)Resolving deltas:  16% (47/291)Resolving deltas:  17% (50/291)Resolving deltas:  18% (53/291)Resolving deltas:  19% (56/291)Resolving deltas:  20% (59/291)Resolving deltas:  21% (62/291)Resolving deltas:  22% (65/291)Resolving deltas:  23% (67/291)Resolving deltas:  24% (70/291)Resolving deltas:  25% (73/291)Resolving deltas:  26% (76/291)Resolving deltas:  27% (79/291)Resolving deltas:  28% (82/291)Resolving deltas:  29% (85/291)Resolving deltas:  30% (88/291)Resolving deltas:  31% (91/291)Resolving deltas:  32% (94/291)Resolving deltas:  33% (97/291)Resolving deltas:  34% (99/291)Resolving deltas:  35% (102/291)Resolving deltas:  36% (105/291)Resolving deltas:  37% (108/291)Resolving deltas:  38% (111/291)Resolving deltas:  39% (114/291)Resolving deltas:  40% (117/291)Resolving deltas:  41% (120/291)Resolving deltas:  42% (123/291)Resolving deltas:  43% (126/291)Resolving deltas:  44% (129/291)Resolving deltas:  45% (131/291)Resolving deltas:  46% (134/291)Resolving deltas:  47% (137/291)Resolving deltas:  48% (140/291)Resolving deltas:  49% (143/291)Resolving deltas:  50% (146/291)Resolving deltas:  51% (149/291)Resolving deltas:  52% (152/291)Resolving deltas:  53% (155/291)Resolving deltas:  54% (158/291)Resolving deltas:  55% (161/291)Resolving deltas:  56% (163/291)Resolving deltas:  57% (166/291)Resolving deltas:  58% (169/291)Resolving deltas:  59% (172/291)Resolving deltas:  60% (175/291)Resolving deltas:  61% (178/291)Resolving deltas:  62% (181/291)Resolving deltas:  63% (184/291)Resolving deltas:  64% (187/291)Resolving deltas:  65% (190/291)Resolving deltas:  66% (193/291)Resolving deltas:  67% (195/291)Resolving deltas:  68% (198/291)Resolving deltas:  69% (201/291)Resolving deltas:  70% (204/291)Resolving deltas:  71% (207/291)Resolving deltas:  72% (210/291)Resolving deltas:  73% (213/291)Resolving deltas:  74% (216/291)Resolving deltas:  75% (219/291)Resolving deltas:  76% (222/291)Resolving deltas:  77% (225/291)Resolving deltas:  78% (227/291)Resolving deltas:  79% (230/291)Resolving deltas:  80% (233/291)Resolving deltas:  81% (236/291)Resolving deltas:  82% (239/291)Resolving deltas:  83% (242/291)Resolving deltas:  84% (245/291)Resolving deltas:  85% (248/291)Resolving deltas:  86% (251/291)Resolving deltas:  87% (254/291)Resolving deltas:  88% (257/291)Resolving deltas:  89% (259/291)Resolving deltas:  90% (262/291)Resolving deltas:  90% (264/291)Resolving deltas:  91% (265/291)Resolving deltas:  92% (268/291)Resolving deltas:  93% (271/291)Resolving deltas:  94% (274/291)Resolving deltas:  95% (277/291)Resolving deltas:  96% (280/291)Resolving deltas:  97% (283/291)Resolving deltas:  98% (286/291)Resolving deltas:  99% (289/291)Resolving deltas: 100% (291/291)Resolving deltas: 100% (291/291), completed with 19 local objects.
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
   63fb1ff9c..d9165f65c  main       -> origin/main
Updating 63fb1ff9c..d9165f65c
Fast-forward
 .github/workflows/bsv-ingest.yml                       |    60 [32m+[m
 .github/workflows/mvc-ingest.yml                       |    23 [32m+[m[31m-[m
 .github/workflows/pages.yml                            |     2 [32m+[m[31m-[m
 README.md                                              |     9 [32m+[m
 bsv_forward.py                                         |     8 [32m+[m
 ...57f942a4d62abd95945a4394e66c27d199a14f8db8410d.json |  1001 [32m++[m
 ...740f8a1f95c522e7f7e5dd19ad28f2dee34c8accc3c3a6.json |   811 [32m++[m
 data/coverage/mvc/forward.json                         |   160 [32m+[m
 data/index/portal.index.json                           | 12577 [32m++++++++++++[m[31m--------[m
 .../weekly/2026-W49/all-0001-4b13ceb6bf26af4c.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0002-be3a992886574bbf.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0003-d9e3874be44e75c4.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0004-3d48d51faf0becb0.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0005-e2f2e2044cc99999.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0006-bd56394039973c47.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0007-1c327247507520f4.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0008-adb250459b779f16.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0009-3f29f409e55906e5.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0010-998eaa49180f9c9e.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0011-24e52871fb081454.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0012-9d1d28057820e6c1.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0013-7181cb399b97e7a2.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0014-009003fb66783a05.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0015-30757f35632648eb.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0016-8cee1488d704d388.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0017-f63fef839fceae75.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0018-93eb5027efac831f.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0019-d4a0e7e8892d5303.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0020-8cd7a64dd755c076.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0021-f3ef3264b2a95969.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0022-21ae3aebf80cf17e.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0023-094ba9bbd2f9d0f1.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0024-d67398a0e80fb1a4.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0025-58313cfcb1dee7a0.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0026-9a43da093ad83b2b.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0027-3697669e10e39e62.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0028-a3835396e88b1e8f.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0029-4c946d58bf233a52.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0030-132d32868455d958.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0031-ea95cda198973d4d.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0032-ef49891ec1db925a.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0033-0a708a5eba3ce083.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0034-786d5f13cfa9c5c0.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0035-f62a8e5bb1cd16c4.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0036-491435add82e7e9c.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0037-9c8fef32b7777674.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0038-204dd184e1145713.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0039-50d3182e07d81606.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0040-03ea1c0b1fcf9d67.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0041-88363ceab67de2b1.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0042-02cfd42d18363750.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0043-13620d69623025b9.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0044-f199dc1be1e58827.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0045-f6f42f4fbe066014.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0046-2cf6a73e191d22d2.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0047-d98f4c977759d49c.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0048-5b968a642ff7ffb7.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0049-c6662767bc5b6264.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0050-6bf46e0168a8c4bf.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0051-c804df0bf0bd2d15.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0052-82995dc670199da9.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0053-c861466dc6245f3a.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0054-2e2afbeb63cdd94b.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0055-5db5efbfd3ec5dcc.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0056-772e260647963f83.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0057-ea4217743d4e70a5.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0058-a10824ac9a68ae00.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0059-40dc2a3639702721.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0060-29adf82324306314.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0061-7db6cf5a51ffcc0b.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0062-63e86baecd79bca3.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0063-08c1bca6f1352156.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0064-60bb544e754fabe6.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0065-e90431e29e84aa03.json     |     1 [32m+[m
 .../weekly/2026-W49/all-0066-ca057408417318aa.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0001-4b13ceb6bf26af4c.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0002-be3a992886574bbf.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0003-d9e3874be44e75c4.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0004-3d48d51faf0becb0.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0005-e2f2e2044cc99999.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0006-bd56394039973c47.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0007-1c327247507520f4.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0008-adb250459b779f16.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0009-3f29f409e55906e5.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0010-998eaa49180f9c9e.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0011-24e52871fb081454.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0012-9d1d28057820e6c1.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0013-7181cb399b97e7a2.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0014-009003fb66783a05.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0015-30757f35632648eb.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0016-8cee1488d704d388.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0017-f63fef839fceae75.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0018-93eb5027efac831f.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0019-d4a0e7e8892d5303.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0020-8cd7a64dd755c076.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0021-f3ef3264b2a95969.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0022-21ae3aebf80cf17e.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0023-094ba9bbd2f9d0f1.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0024-d67398a0e80fb1a4.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0025-58313cfcb1dee7a0.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0026-9a43da093ad83b2b.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0027-3697669e10e39e62.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0028-a3835396e88b1e8f.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0029-4c946d58bf233a52.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0030-132d32868455d958.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0031-ea95cda198973d4d.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0032-ef49891ec1db925a.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0033-0a708a5eba3ce083.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0034-786d5f13cfa9c5c0.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0035-f62a8e5bb1cd16c4.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0036-491435add82e7e9c.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0037-9c8fef32b7777674.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0038-204dd184e1145713.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0039-50d3182e07d81606.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0040-03ea1c0b1fcf9d67.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0041-88363ceab67de2b1.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0042-02cfd42d18363750.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0043-13620d69623025b9.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0044-f199dc1be1e58827.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0045-f6f42f4fbe066014.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0046-2cf6a73e191d22d2.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0047-d98f4c977759d49c.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0048-5b968a642ff7ffb7.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0049-c6662767bc5b6264.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0050-6bf46e0168a8c4bf.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0051-c804df0bf0bd2d15.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0052-82995dc670199da9.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0053-c861466dc6245f3a.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0054-2e2afbeb63cdd94b.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0055-5db5efbfd3ec5dcc.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0056-772e260647963f83.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0057-ea4217743d4e70a5.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0058-a10824ac9a68ae00.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0059-40dc2a3639702721.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0060-29adf82324306314.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0061-7db6cf5a51ffcc0b.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0062-63e86baecd79bca3.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0063-08c1bca6f1352156.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0064-60bb544e754fabe6.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0065-e90431e29e84aa03.json     |     1 [32m+[m
 .../weekly/2026-W49/mvc-0066-ca057408417318aa.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0001-46fc6d9c67e8f211.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0001-f129b2eef851248c.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0002-0d396ff6c8d70e86.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0002-184d5336d473185f.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0003-8424cdcaa94d771e.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0003-91d29318c9c72a21.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0004-648863dbeb51bebe.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0004-e9a6ba45de1cec1d.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0005-0bfef543f24a05b3.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0005-5227a6f9a2f8f5ab.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0006-c24c33487e18f4cd.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0006-df3991f79e7f5723.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0007-80f10714347111d2.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0007-b50fb4d4a90b4e60.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0008-95f38b4a66b5d4e3.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0008-99d0eb5ce6a82806.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0009-2702b7e397844abc.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0009-bd75e838669274cd.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0010-087d431fb38b1389.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0010-24f1deb76ee62197.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0011-21937ad51711bc90.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0011-2dfc7721925b1f52.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0012-6338eb06cc97468d.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0012-85100d4b046045a4.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0013-11526e545232800d.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0013-ca0983206411e734.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0014-5ece9bd8f6334d8b.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0014-654665006ee96ce9.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0015-1dd7648464ca86cf.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0015-7b37d975a2efe6d8.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0016-189c1b246b31f4a6.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0016-c96847fd1c60ceaf.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0017-71c85df05a78ec38.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0017-7bd911c4c5fdd38d.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0018-7f9cbe54255e1bbb.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0018-8da4f50547eb7c38.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0019-4e0e4bf7bff0dbc2.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0019-aeb255ecef0f437f.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0020-04d00222adcfd11f.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0020-a37745b7877aed6c.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0021-4ec3ebd5266d57c8.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0021-a063d03d6b94cee0.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0022-537962a35e363138.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0022-7b8d9b39ea3d521f.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0023-8b1f1a4f492eecea.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0023-d32a8681fa8202d0.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0024-2ff356e6952fd96e.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0024-b493229622d76464.json     |     1 [32m+[m
 .../weekly/2026-W50/all-0025-8cedc76c9a2f2b0a.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0001-46fc6d9c67e8f211.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0001-f129b2eef851248c.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0002-0d396ff6c8d70e86.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0002-184d5336d473185f.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0003-8424cdcaa94d771e.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0003-91d29318c9c72a21.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0004-648863dbeb51bebe.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0004-e9a6ba45de1cec1d.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0005-0bfef543f24a05b3.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0005-5227a6f9a2f8f5ab.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0006-c24c33487e18f4cd.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0006-df3991f79e7f5723.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0007-80f10714347111d2.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0007-b50fb4d4a90b4e60.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0008-95f38b4a66b5d4e3.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0008-99d0eb5ce6a82806.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0009-2702b7e397844abc.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0009-bd75e838669274cd.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0010-087d431fb38b1389.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0010-24f1deb76ee62197.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0011-21937ad51711bc90.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0011-2dfc7721925b1f52.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0012-6338eb06cc97468d.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0012-85100d4b046045a4.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0013-11526e545232800d.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0013-ca0983206411e734.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0014-5ece9bd8f6334d8b.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0014-654665006ee96ce9.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0015-1dd7648464ca86cf.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0015-7b37d975a2efe6d8.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0016-189c1b246b31f4a6.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0016-c96847fd1c60ceaf.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0017-71c85df05a78ec38.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0017-7bd911c4c5fdd38d.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0018-7f9cbe54255e1bbb.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0018-8da4f50547eb7c38.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0019-4e0e4bf7bff0dbc2.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0019-aeb255ecef0f437f.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0020-04d00222adcfd11f.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0020-a37745b7877aed6c.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0021-4ec3ebd5266d57c8.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0021-a063d03d6b94cee0.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0022-537962a35e363138.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0022-7b8d9b39ea3d521f.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0023-8b1f1a4f492eecea.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0023-d32a8681fa8202d0.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0024-2ff356e6952fd96e.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0024-b493229622d76464.json     |     1 [32m+[m
 .../weekly/2026-W50/mvc-0025-8cedc76c9a2f2b0a.json     |     1 [32m+[m
 data/manifest.json                                     |     2 [32m+[m[31m-[m
 ...393ff834a76a636ae4269814e43b953a358f5b47f.meta.json |     1 [32m+[m
 ...f47207f393ff834a76a636ae4269814e43b953a358f5b47f.tx |   Bin [31m0[m -> [32m3127[m bytes
 ...8fe3288ba0d2b13f0b4f91e82ab144b9e1d2d7170.meta.json |     1 [32m+[m
 ...5a301488fe3288ba0d2b13f0b4f91e82ab144b9e1d2d7170.tx |   Bin [31m0[m -> [32m2865[m bytes
 ...97ed83f187a76df3f656589ddb14431be9c59354b.meta.json |     1 [32m+[m
 ...5369cc197ed83f187a76df3f656589ddb14431be9c59354b.tx |   Bin [31m0[m -> [32m387[m bytes
 ...b023a30640170df135d1c104ff61b0b87b90bc27b.meta.json |     1 [32m+[m
 ...e9b0d7db023a30640170df135d1c104ff61b0b87b90bc27b.tx |   Bin [31m0[m -> [32m568[m bytes
 ...19bffe15275ee7eb41bf83903b7a807e30063264c.meta.json |     1 [32m+[m
 ...300bd2419bffe15275ee7eb41bf83903b7a807e30063264c.tx |   Bin [31m0[m -> [32m567[m bytes
 ...24bb64dd9c1e2f712d8c8e2e0ac20880a9e2c5e6e.meta.json |     1 [32m+[m
 ...2ac649324bb64dd9c1e2f712d8c8e2e0ac20880a9e2c5e6e.tx |   Bin [31m0[m -> [32m1228[m bytes
 ...dbb09d57b6ae5073ac428c7838ba406ae97924eb0.meta.json |     1 [32m+[m
 ...0d59aa6dbb09d57b6ae5073ac428c7838ba406ae97924eb0.tx |   Bin [31m0[m -> [32m567[m bytes
 ...548703b76a131fb750da7b38e12ad2b58a409bb30.meta.json |     1 [32m+[m
 ...f740864548703b76a131fb750da7b38e12ad2b58a409bb30.tx |   Bin [31m0[m -> [32m2178[m bytes
 ...f186b144589d8d0a9d7f6ec7b748556251c21b0cd.meta.json |     1 [32m+[m
 ...7e8b0aef186b144589d8d0a9d7f6ec7b748556251c21b0cd.tx |   Bin [31m0[m -> [32m3403[m bytes
 ...c18321294e355a5f7c3a6202c7b79080c8b715d45.meta.json |     1 [32m+[m
 ...e801455c18321294e355a5f7c3a6202c7b79080c8b715d45.tx |   Bin [31m0[m -> [32m567[m bytes
 ...9c3c506c8e97fc4343b24cd08a9b21c2c1919e9d5.meta.json |     1 [32m+[m
 ...b1ff3499c3c506c8e97fc4343b24cd08a9b21c2c1919e9d5.tx |   Bin [31m0[m -> [32m1924[m bytes
 ...e6ff7597469c74b1918afa9edde2f2c473e8b60a0.meta.json |     1 [32m+[m
 ...066a8fbe6ff7597469c74b1918afa9edde2f2c473e8b60a0.tx |   Bin [31m0[m -> [32m3352[m bytes
 ...6089118d504b61cb19f79dc92cdefa6b5cc3dd597.meta.json |     1 [32m+[m
 ...3c141ae6089118d504b61cb19f79dc92cdefa6b5cc3dd597.tx |   Bin [31m0[m -> [32m9227[m bytes
 ...c0c26784b84fb3aaa35e4ae2c8a918a1cb5c44d6e.meta.json |     1 [32m+[m
 ...98cf315c0c26784b84fb3aaa35e4ae2c8a918a1cb5c44d6e.tx |   Bin [31m0[m -> [32m8408[m bytes
 ...ad5a5562abc0ac7ad882165fcb3f16aa40e6aba1e.meta.json |     1 [32m+[m
 ...9ce2a26ad5a5562abc0ac7ad882165fcb3f16aa40e6aba1e.tx |   Bin [31m0[m -> [32m11439[m bytes
 ...9a60969e9ab0d40d72828d45c5a7a56c481214aad.meta.json |     1 [32m+[m
 ...450393f9a60969e9ab0d40d72828d45c5a7a56c481214aad.tx |   Bin [31m0[m -> [32m621[m bytes
 ...0b61ee3bf781152150e0e255c20bad9670ee0cb3e.meta.json |     1 [32m+[m
 ...70aaeaf0b61ee3bf781152150e0e255c20bad9670ee0cb3e.tx |   Bin [31m0[m -> [32m2205[m bytes
 ...ade165d671bdf06089cd68fa4fa8d96a103bfacde.meta.json |     1 [32m+[m
 ...6ffcb67ade165d671bdf06089cd68fa4fa8d96a103bfacde.tx |   Bin [31m0[m -> [32m80762[m bytes
 ...576ac00a1f23a4cdfeb71b2c691af9cc61aafa116.meta.json |     1 [32m+[m
 ...c25cac9576ac00a1f23a4cdfeb71b2c691af9cc61aafa116.tx |   Bin [31m0[m -> [32m567[m bytes
 ...3d6ed4bcfcc680b917ca4ab74d10eeac7f8c3914f.meta.json |     1 [32m+[m
 ...8599a1a3d6ed4bcfcc680b917ca4ab74d10eeac7f8c3914f.tx |   Bin [31m0[m -> [32m386[m bytes
 ...f623f6f5625b8994bf00bbd3800f9defb378fd8ac.meta.json |     1 [32m+[m
 ...f29f9f6f623f6f5625b8994bf00bbd3800f9defb378fd8ac.tx |   Bin [31m0[m -> [32m285[m bytes
 ...5b694ef000f2f1533077d5f1507ff74d9ae92627b.meta.json |     1 [32m+[m
 ...c5a6c285b694ef000f2f1533077d5f1507ff74d9ae92627b.tx |   Bin [31m0[m -> [32m1373[m bytes
 ...10d30ea41289b8de0d053d1e849a21890a43130b2.meta.json |     1 [32m+[m
 ...e8df5d810d30ea41289b8de0d053d1e849a21890a43130b2.tx |   Bin [31m0[m -> [32m2727[m bytes
 ...d30fd345226cfcfeb57dda624409ce5e8e6b1eee4.meta.json |     1 [32m+[m
 ...4d927a2d30fd345226cfcfeb57dda624409ce5e8e6b1eee4.tx |   Bin [31m0[m -> [32m465[m bytes
 ...40448d92205fdfe7046e03fd05361f27bacc5e13a.meta.json |     1 [32m+[m
 ...926880a40448d92205fdfe7046e03fd05361f27bacc5e13a.tx |   Bin [31m0[m -> [32m1412[m bytes
 ...9cffa283a956b6a3fe22b79227ed4d7f8656cfdc8.meta.json |     1 [32m+[m
 ...794aef69cffa283a956b6a3fe22b79227ed4d7f8656cfdc8.tx |   Bin [31m0[m -> [32m285[m bytes
 ...53da0b3ddb39ebd9f2d110a012330c4cae96a0d3b.meta.json |     1 [32m+[m
 ...0e0aaf653da0b3ddb39ebd9f2d110a012330c4cae96a0d3b.tx |   Bin [31m0[m -> [32m598[m bytes
 ...318c9b19f50c86499ccaea6ca2b00e08ed86195ab.meta.json |     1 [32m+[m
 ...0fe88a5318c9b19f50c86499ccaea6ca2b00e08ed86195ab.tx |   Bin [31m0[m -> [32m2337[m bytes
 ...d38ee9c157935a67faa86f7fc5b031d9d2234d64e.meta.json |     1 [32m+[m
 ...f09342fd38ee9c157935a67faa86f7fc5b031d9d2234d64e.tx |   Bin [31m0[m -> [32m567[m bytes
 ...982c550d2721ecd02c21946af636f913f7ae2065f.meta.json |     1 [32m+[m
 ...501fc74982c550d2721ecd02c21946af636f913f7ae2065f.tx |   Bin [31m0[m -> [32m3353[m bytes
 ...092e7b22b370cb75d9253a3c18d949749be650b46.meta.json |     1 [32m+[m
 ...6fd0453092e7b22b370cb75d9253a3c18d949749be650b46.tx |   Bin [31m0[m -> [32m598[m bytes
 ...d565cb38b44788512a9567d81ba66d30fc2557fd5.meta.json |     1 [32m+[m
 ...1bd9040d565cb38b44788512a9567d81ba66d30fc2557fd5.tx |   Bin [31m0[m -> [32m569[m bytes
 ...923ade001f25b52475175b07f3ff4049e2e9a661b.meta.json |     1 [32m+[m
 ...3e1a436923ade001f25b52475175b07f3ff4049e2e9a661b.tx |   Bin [31m0[m -> [32m2881[m bytes
 ...317cb5a740e6fbec6b5a98b34b3811fb77a464d13.meta.json |     1 [32m+[m
 ...d29ac6d317cb5a740e6fbec6b5a98b34b3811fb77a464d13.tx |   Bin [31m0[m -> [32m4568[m bytes
 ...fba98e88431e5dc220daa54a9f0fc4cfb1c2e4e0c.meta.json |     1 [32m+[m
 ...4cc2772fba98e88431e5dc220daa54a9f0fc4cfb1c2e4e0c.tx |   Bin [31m0[m -> [32m2434[m bytes
 ...d6294c39969dd0f997bc7ca0fa5d5306bc05ffa78.meta.json |     1 [32m+[m
 ...9c699d8d6294c39969dd0f997bc7ca0fa5d5306bc05ffa78.tx |   Bin [31m0[m -> [32m569[m bytes
 ...15423a56d1b5b19e8f8fb906f49ab6d3b55cfeb6d.meta.json |     1 [32m+[m
 ...2c6e80715423a56d1b5b19e8f8fb906f49ab6d3b55cfeb6d.tx |   Bin [31m0[m -> [32m7326[m bytes
 ...2432964f6be010470cc4d0c71edff31482cbe3be8.meta.json |     1 [32m+[m
 ...5c9a69f2432964f6be010470cc4d0c71edff31482cbe3be8.tx |   Bin [31m0[m -> [32m568[m bytes
 ...c9a253e83d0c30889aac032c60b01c1ae7e9e1496.meta.json |     1 [32m+[m
 ...07f34a4c9a253e83d0c30889aac032c60b01c1ae7e9e1496.tx |   Bin [31m0[m -> [32m387[m bytes
 ...9d0e968167a1553d96b3bf8f06626e5e89fffa7dd.meta.json |     1 [32m+[m
 ...e98e6c99d0e968167a1553d96b3bf8f06626e5e89fffa7dd.tx |   Bin [31m0[m -> [32m568[m bytes
 ...fca7824fb1020d1624f531632d91183c75982d7c9.meta.json |     1 [32m+[m
 ...3658951fca7824fb1020d1624f531632d91183c75982d7c9.tx |   Bin [31m0[m -> [32m31515[m bytes
 ...8585e5afd3a93553628ab0ecaf695dcacf9c4daf9.meta.json |     1 [32m+[m
 ...254a1f98585e5afd3a93553628ab0ecaf695dcacf9c4daf9.tx |   Bin [31m0[m -> [32m567[m bytes
 ...237c850e19319ef10837998eb7f8bc467206b8a86.meta.json |     1 [32m+[m
 ...521cd81237c850e19319ef10837998eb7f8bc467206b8a86.tx |   Bin [31m0[m -> [32m2738[m bytes
 ...7571f0e1a0decd610b1e3858e012e768c658d2bba.meta.json |     1 [32m+[m
 ...783a4837571f0e1a0decd610b1e3858e012e768c658d2bba.tx |   Bin [31m0[m -> [32m9028[m bytes
 ...61e25d25f0903d84b6c6098c429eefe7849cdc993.meta.json |     1 [32m+[m
 ...c3c9f2961e25d25f0903d84b6c6098c429eefe7849cdc993.tx |   Bin [31m0[m -> [32m468[m bytes
 ...ed4b73dd3db1efa6370b6d868a6c247cb1d76edbb.meta.json |     1 [32m+[m
 ...36363fded4b73dd3db1efa6370b6d868a6c247cb1d76edbb.tx |   Bin [31m0[m -> [32m4089[m bytes
 ...5104e6fdb10465fa93e0a7ad50af90f0d60708293.meta.json |     1 [32m+[m
 ...e58474c5104e6fdb10465fa93e0a7ad50af90f0d60708293.tx |   Bin [31m0[m -> [32m568[m bytes
 ...c00d94b51bf15c8b5a8666914dc7027b82e61eb83.meta.json |     1 [32m+[m
 ...4932693c00d94b51bf15c8b5a8666914dc7027b82e61eb83.tx |   Bin [31m0[m -> [32m3154[m bytes
 ...e194b5f1c37bce09af7d8876b72a8a6d55c183cd9.meta.json |     1 [32m+[m
 ...52b469de194b5f1c37bce09af7d8876b72a8a6d55c183cd9.tx |   Bin [31m0[m -> [32m5128[m bytes
 ...15b09b368fbb58a09cae51332d377fea3eed36678.meta.json |     1 [32m+[m
 ...7225db215b09b368fbb58a09cae51332d377fea3eed36678.tx |   Bin [31m0[m -> [32m569[m bytes
 ...199630a0222f13bde41572ce3ad32c4b98a0c2db0.meta.json |     1 [32m+[m
 ...1536a93199630a0222f13bde41572ce3ad32c4b98a0c2db0.tx |   Bin [31m0[m -> [32m546[m bytes
 ...e3bf3cfea4b7d5947dc564e6fb17ef014d20ee29d.meta.json |     1 [32m+[m
 ...25a2ae5e3bf3cfea4b7d5947dc564e6fb17ef014d20ee29d.tx |   Bin [31m0[m -> [32m568[m bytes
 ...800c9a38fa76337e614f5b56dde16651cc8992160.meta.json |     1 [32m+[m
 ...42a0c51800c9a38fa76337e614f5b56dde16651cc8992160.tx |   Bin [31m0[m -> [32m568[m bytes
 ...12df7382ba04a3a699df4d53c6d5a9173ca1aec59.meta.json |     1 [32m+[m
 ...5f820a612df7382ba04a3a699df4d53c6d5a9173ca1aec59.tx |   Bin [31m0[m -> [32m475[m bytes
 ...5858bd20c1f72a56f1853bcf235251e56d55f5ecb.meta.json |     1 [32m+[m
 ...f03c0865858bd20c1f72a56f1853bcf235251e56d55f5ecb.tx |   Bin [31m0[m -> [32m568[m bytes
 ...34bde1fe6d2d9fec75dd8a0310572ed89c2f4c054.meta.json |     1 [32m+[m
 ...180711134bde1fe6d2d9fec75dd8a0310572ed89c2f4c054.tx |   Bin [31m0[m -> [32m567[m bytes
 ...c18e57db965757f48e0fbae35f073e7bc4f273220.meta.json |     1 [32m+[m
 ...f629926c18e57db965757f48e0fbae35f073e7bc4f273220.tx |   Bin [31m0[m -> [32m1435[m bytes
 ...84466a369435ec9c44d4b912c103884a22a62d497.meta.json |     1 [32m+[m
 ...5cebc7884466a369435ec9c44d4b912c103884a22a62d497.tx |   Bin [31m0[m -> [32m2326[m bytes
 ...1f0bb26860f9d11053cfe88b7b9770a92cfe83b04.meta.json |     1 [32m+[m
 ...b2f1ba51f0bb26860f9d11053cfe88b7b9770a92cfe83b04.tx |   Bin [31m0[m -> [32m386[m bytes
 ...064275541d5206b73d5b24b344a1c3d2f3ec30501.meta.json |     1 [32m+[m
 ...b66ba6f064275541d5206b73d5b24b344a1c3d2f3ec30501.tx |   Bin [31m0[m -> [32m568[m bytes
 ...a29840537d07bbdd2f4907501c3aaef6679a536e9.meta.json |     1 [32m+[m
 ...a494a54a29840537d07bbdd2f4907501c3aaef6679a536e9.tx |   Bin [31m0[m -> [32m3346[m bytes
 ...6274b0a24bb08e1eac261f2ec37629c5b6008b627.meta.json |     1 [32m+[m
 ...86287786274b0a24bb08e1eac261f2ec37629c5b6008b627.tx |   Bin [31m0[m -> [32m568[m bytes
 ...8e9407bf9f4f8dbd8f1d9f6545a98d6d451a4625e.meta.json |     1 [32m+[m
 ...86622538e9407bf9f4f8dbd8f1d9f6545a98d6d451a4625e.tx |   Bin [31m0[m -> [32m568[m bytes
 ...933006edc87896581a5cd0aef661250c3009dbc25.meta.json |     1 [32m+[m
 ...e4817e1933006edc87896581a5cd0aef661250c3009dbc25.tx |   Bin [31m0[m -> [32m521[m bytes
 ...c34c8341e0bae8d6ed39a7396a460fd2049ba0e1d.meta.json |     1 [32m+[m
 ...803eb17c34c8341e0bae8d6ed39a7396a460fd2049ba0e1d.tx |   Bin [31m0[m -> [32m92460[m bytes
 ...ae2b3f7c63ccb936f7d0c42a44d2c20b6993452c0.meta.json |     1 [32m+[m
 ...1d6b304ae2b3f7c63ccb936f7d0c42a44d2c20b6993452c0.tx |   Bin [31m0[m -> [32m76819[m bytes
 ...2bc46366f85c56123462bcfbfa7ed440d61435984.meta.json |     1 [32m+[m
 ...f2091452bc46366f85c56123462bcfbfa7ed440d61435984.tx |   Bin [31m0[m -> [32m857[m bytes
 ...94a4d93ad42db8cd096546505acac4e7dca4c3589.meta.json |     1 [32m+[m
 ...a73521a94a4d93ad42db8cd096546505acac4e7dca4c3589.tx |   Bin [31m0[m -> [32m42046[m bytes
 ...0f28be7b978314e5569dbd0e8e5e2933a02025f07.meta.json |     1 [32m+[m
 ...1d2bec40f28be7b978314e5569dbd0e8e5e2933a02025f07.tx |   Bin [31m0[m -> [32m2801[m bytes
 ...252043c8ca8ea076d135bbbd563a5da5e6ae219b5.meta.json |     1 [32m+[m
 ...55bef2c252043c8ca8ea076d135bbbd563a5da5e6ae219b5.tx |   Bin [31m0[m -> [32m74522[m bytes
 ...02057b3599efeaa5e9c6ff00c299e7fb75327427f.meta.json |     1 [32m+[m
 ...e8bc02a02057b3599efeaa5e9c6ff00c299e7fb75327427f.tx |   Bin [31m0[m -> [32m2268[m bytes
 ...f52c05cefc4680af78d54f91efcdeb212b13f80aa.meta.json |     1 [32m+[m
 ...a398daef52c05cefc4680af78d54f91efcdeb212b13f80aa.tx |   Bin [31m0[m -> [32m44256[m bytes
 ...2ff06c309738274e6c7dd78de80a0019c20c822ca.meta.json |     1 [32m+[m
 ...97678f92ff06c309738274e6c7dd78de80a0019c20c822ca.tx |   Bin [31m0[m -> [32m856[m bytes
 ...3c62c649c647b28327f4c32e3b5e0d38b5f8ee839.meta.json |     1 [32m+[m
 ...0421fbd3c62c649c647b28327f4c32e3b5e0d38b5f8ee839.tx |   Bin [31m0[m -> [32m466[m bytes
 ...2975a07c8ab8d765703d377855fbd5adae341118d.meta.json |     1 [32m+[m
 ...dc268b82975a07c8ab8d765703d377855fbd5adae341118d.tx |   Bin [31m0[m -> [32m522[m bytes
 ...3e1e738ffee85df514b8477f79b1da180b52dbc1c.meta.json |     1 [32m+[m
 ...4bdc86c3e1e738ffee85df514b8477f79b1da180b52dbc1c.tx |   Bin [31m0[m -> [32m81483[m bytes
 ...52b976e8159aa47c49428f8a5534eed5bb2cda5c3.meta.json |     1 [32m+[m
 ...503a0d152b976e8159aa47c49428f8a5534eed5bb2cda5c3.tx |   Bin [31m0[m -> [32m569[m bytes
 ...74798c3a3ec7e593c6ea2827557d46df8e3e9fef0.meta.json |     1 [32m+[m
 ...733e52674798c3a3ec7e593c6ea2827557d46df8e3e9fef0.tx |   Bin [31m0[m -> [32m569[m bytes
 ...06b2e2e9bac2b95411294ff1f6182d11e33ea21e0.meta.json |     1 [32m+[m
 ...177019306b2e2e9bac2b95411294ff1f6182d11e33ea21e0.tx |   Bin [31m0[m -> [32m994[m bytes
 ...bd433af121a176f4bc5268b0cdd3ce7c6541939cd.meta.json |     1 [32m+[m
 ...9bcfec4bd433af121a176f4bc5268b0cdd3ce7c6541939cd.tx |   Bin [31m0[m -> [32m863[m bytes
 ...0d6380ef797c9057e10a9458feca0a064c44fe938.meta.json |     1 [32m+[m
 ...3fb28f40d6380ef797c9057e10a9458feca0a064c44fe938.tx |   Bin [31m0[m -> [32m386[m bytes
 ...9695016f28fdc1b78c68da80dfe379c4210d5447d.meta.json |     1 [32m+[m
 ...513ae569695016f28fdc1b78c68da80dfe379c4210d5447d.tx |   Bin [31m0[m -> [32m75823[m bytes
 ...ff27fdc17d569453678a776afc76ccbd9f8ea4b02.meta.json |     1 [32m+[m
 ...9654a65ff27fdc17d569453678a776afc76ccbd9f8ea4b02.tx |   Bin [31m0[m -> [32m2528[m bytes
 ...7f91b453bc1bf28f4c0f9d684d757ae2f7a821667.meta.json |     1 [32m+[m
 ...4bc8a9e7f91b453bc1bf28f4c0f9d684d757ae2f7a821667.tx |   Bin [31m0[m -> [32m567[m bytes
 ...bc6675f4e862a7dea1cc04418a1982c1b8c813ef3.meta.json |     1 [32m+[m
 ...f2468cabc6675f4e862a7dea1cc04418a1982c1b8c813ef3.tx |   Bin [31m0[m -> [32m620[m bytes
 ...c5745c59f839abb9b4eed6c52caf809b56e1441b6.meta.json |     1 [32m+[m
 ...647252ec5745c59f839abb9b4eed6c52caf809b56e1441b6.tx |   Bin [31m0[m -> [32m568[m bytes
 ...273b58e3f8b947021608061bc39c9ba06adb3788d.meta.json |     1 [32m+[m
 ...a9ab13d273b58e3f8b947021608061bc39c9ba06adb3788d.tx |   Bin [31m0[m -> [32m6756[m bytes
 ...b29a288eff981c672ba7c7f8471e53a22d0dc8a6d.meta.json |     1 [32m+[m
 ...ecf810cb29a288eff981c672ba7c7f8471e53a22d0dc8a6d.tx |   Bin [31m0[m -> [32m3861[m bytes
 ...965dc97e219ab5e8106c31a62270fd3b8fb8b9711.meta.json |     1 [32m+[m
 ...f430a5b965dc97e219ab5e8106c31a62270fd3b8fb8b9711.tx |   Bin [31m0[m -> [32m599[m bytes
 ...03b7b4604b59a8430c0b09545d6dbcd3e7150464b.meta.json |     1 [32m+[m
 ...fa667e003b7b4604b59a8430c0b09545d6dbcd3e7150464b.tx |   Bin [31m0[m -> [32m1857[m bytes
 ...a6f88468a9d2a60412d53ba18bc751a23ab507c91.meta.json |     1 [32m+[m
 ...b1549cfa6f88468a9d2a60412d53ba18bc751a23ab507c91.tx |   Bin [31m0[m -> [32m1728[m bytes
 ...d8b74a0f3f5179bcfa1dc7e718778b3e2f7f4fe46.meta.json |     1 [32m+[m
 ...925d02bd8b74a0f3f5179bcfa1dc7e718778b3e2f7f4fe46.tx |   Bin [31m0[m -> [32m3153[m bytes
 ...7545983fdede5b8bef9a060a106b6b57dd8fdb535.meta.json |     1 [32m+[m
 ...a0df3257545983fdede5b8bef9a060a106b6b57dd8fdb535.tx |   Bin [31m0[m -> [32m7062[m bytes
 ...5bdf328a1119c4fb574f8a087249129971989c3d2.meta.json |     1 [32m+[m
 ...2d99fef5bdf328a1119c4fb574f8a087249129971989c3d2.tx |   Bin [31m0[m -> [32m2669[m bytes
 ...3b54de7a0590c68111b883e625681a75815ee6d9a.meta.json |     1 [32m+[m
 ...498f7703b54de7a0590c68111b883e625681a75815ee6d9a.tx |   Bin [31m0[m -> [32m598[m bytes
 ...ea65ab1bce97dba64c9936d5d166ca95d7024c334.meta.json |     1 [32m+[m
 ...ebb92feea65ab1bce97dba64c9936d5d166ca95d7024c334.tx |   Bin [31m0[m -> [32m523[m bytes
 ...60df5d9495c1a383bb9c457e41f2cb0db5fa62be7.meta.json |     1 [32m+[m
 ...c2c759760df5d9495c1a383bb9c457e41f2cb0db5fa62be7.tx |   Bin [31m0[m -> [32m2305[m bytes
 ...8a65979909b12cfc167a143c32a9d5f361d18dfc9.meta.json |     1 [32m+[m
 ...88e59828a65979909b12cfc167a143c32a9d5f361d18dfc9.tx |   Bin [31m0[m -> [32m4463[m bytes
 ...c1a38b3bd87a105cfc990d0eeabd4db27250a14e0.meta.json |     1 [32m+[m
 ...c52dc9ec1a38b3bd87a105cfc990d0eeabd4db27250a14e0.tx |   Bin [31m0[m -> [32m568[m bytes
 ...b8d37849a030b0ccb9c42810dbebd82e53bf3767c.meta.json |     1 [32m+[m
 ...19bbd94b8d37849a030b0ccb9c42810dbebd82e53bf3767c.tx |   Bin [31m0[m -> [32m546[m bytes
 ...936bca03572a787339de9bf8ac0bd1ac72ec2feac.meta.json |     1 [32m+[m
 ...44cecf9936bca03572a787339de9bf8ac0bd1ac72ec2feac.tx |   Bin [31m0[m -> [32m3154[m bytes
 ...e79ba3092e65052ef22b0f48ac16fd2c9391b1a94.meta.json |     1 [32m+[m
 ...00168b2e79ba3092e65052ef22b0f48ac16fd2c9391b1a94.tx |   Bin [31m0[m -> [32m26719[m bytes
 ...eb1e24c13d5b307a829d0a4331af2770109482f97.meta.json |     1 [32m+[m
 ...c1f20dbeb1e24c13d5b307a829d0a4331af2770109482f97.tx |   Bin [31m0[m -> [32m567[m bytes
 ...2ddb24462478ca7a4bc0dd6c2afeb666c30210458.meta.json |     1 [32m+[m
 ...e5418862ddb24462478ca7a4bc0dd6c2afeb666c30210458.tx |   Bin [31m0[m -> [32m567[m bytes
 ...8dc8346653b875632e650d3f3a8695cb20162faee.meta.json |     1 [32m+[m
 ...489cfe18dc8346653b875632e650d3f3a8695cb20162faee.tx |   Bin [31m0[m -> [32m386[m bytes
 ...aebad0472d614f7646f5dbf0458d56206e62aec46.meta.json |     1 [32m+[m
 ...be7d83daebad0472d614f7646f5dbf0458d56206e62aec46.tx |   Bin [31m0[m -> [32m1228[m bytes
 ...36b3091c45fec64ac86fc12c77a5dddaed4e1936f.meta.json |     1 [32m+[m
 ...d96dff936b3091c45fec64ac86fc12c77a5dddaed4e1936f.tx |   Bin [31m0[m -> [32m7491[m bytes
 ...83dba118ebfd222d3d28c5ead7a046db045ea5d85.meta.json |     1 [32m+[m
 ...b8c259383dba118ebfd222d3d28c5ead7a046db045ea5d85.tx |   Bin [31m0[m -> [32m97265[m bytes
 ...c561aee3d69a2b1c9bcd2c75fd3d15bdd87b7ba74.meta.json |     1 [32m+[m
 ...8585a4dc561aee3d69a2b1c9bcd2c75fd3d15bdd87b7ba74.tx |   Bin [31m0[m -> [32m3154[m bytes
 ...4c0ca67448738f32a9226fbee29cb28e430d593a3.meta.json |     1 [32m+[m
 ...d5b19b94c0ca67448738f32a9226fbee29cb28e430d593a3.tx |   Bin [31m0[m -> [32m3440[m bytes
 ...c6da7270542a18a96d271a7e25311f0f707dabf9b.meta.json |     1 [32m+[m
 ...1b6fabec6da7270542a18a96d271a7e25311f0f707dabf9b.tx |   Bin [31m0[m -> [32m8583[m bytes
 ...5b063518a43ddc99d4d7db84e9845f9244b309ea4.meta.json |     1 [32m+[m
 ...fa7832d5b063518a43ddc99d4d7db84e9845f9244b309ea4.tx |   Bin [31m0[m -> [32m467[m bytes
 ...4af264e7feec7ede3ba7445c4427dc58a31864e9c.meta.json |     1 [32m+[m
 ...e278d6e4af264e7feec7ede3ba7445c4427dc58a31864e9c.tx |   Bin [31m0[m -> [32m386[m bytes
 ...5ab1fae4fa1be25c608cfb54c331a694491d3183c.meta.json |     1 [32m+[m
 ...7b204125ab1fae4fa1be25c608cfb54c331a694491d3183c.tx |   Bin [31m0[m -> [32m569[m bytes
 ...779d1f0504562983e4b544283908ec70e72beb688.meta.json |     1 [32m+[m
 ...849b79b779d1f0504562983e4b544283908ec70e72beb688.tx |   Bin [31m0[m -> [32m1606[m bytes
 ...f72efe643a38dc45d577d2cbf3fc9f9a927e1c8a8.meta.json |     1 [32m+[m
 ...54d5f9ef72efe643a38dc45d577d2cbf3fc9f9a927e1c8a8.tx |   Bin [31m0[m -> [32m387[m bytes
 ...7b8040bd0ed54ad30caa4cba88fd5a6c0d9cdaade.meta.json |     1 [32m+[m
 ...ce1c5f67b8040bd0ed54ad30caa4cba88fd5a6c0d9cdaade.tx |   Bin [31m0[m -> [32m1154[m bytes
 ...bca74a87e79eb2ed2fea3c0721ff6f6a25e1f5140.meta.json |     1 [32m+[m
 ...ded253cbca74a87e79eb2ed2fea3c0721ff6f6a25e1f5140.tx |   Bin [31m0[m -> [32m1640[m bytes
 ...548542c27650d0c5aeca5242404d4ba1e8f622fde.meta.json |     1 [32m+[m
 ...9b6cd30548542c27650d0c5aeca5242404d4ba1e8f622fde.tx |   Bin [31m0[m -> [32m568[m bytes
 data/transactions/mvc/202/202174/block.json            |   204 [32m+[m
 ...e16492bdc02f8a6f042f8964d382be9eb79de2b14.meta.json |     1 [32m+[m
 ...f804498e16492bdc02f8a6f042f8964d382be9eb79de2b14.tx |   Bin [31m0[m -> [32m568[m bytes
 ...975346bf862dc9866145beb7768d06ccbdc73aff4.meta.json |     1 [32m+[m
 ...e0255da975346bf862dc9866145beb7768d06ccbdc73aff4.tx |   Bin [31m0[m -> [32m598[m bytes
 ...b46f74b7267b7b800906e7d69618d6b33becdbb2f.meta.json |     1 [32m+[m
 ...241741bb46f74b7267b7b800906e7d69618d6b33becdbb2f.tx |   Bin [31m0[m -> [32m1353[m bytes
 ...9e5418573637a428b518beb0a246665fdf4ca10b9.meta.json |     1 [32m+[m
 ...02004e19e5418573637a428b518beb0a246665fdf4ca10b9.tx |   Bin [31m0[m -> [32m568[m bytes
 ...9c08ffff3159684d6d471c08826baae6e20a024e5.meta.json |     1 [32m+[m
 ...cbe46789c08ffff3159684d6d471c08826baae6e20a024e5.tx |   Bin [31m0[m -> [32m2280[m bytes
 ...0765c7ad0c428f2da1e860b300320f486058df141.meta.json |     1 [32m+[m
 ...623b8680765c7ad0c428f2da1e860b300320f486058df141.tx |   Bin [31m0[m -> [32m467[m bytes
 ...5c6491161cd3397e431892bdd36bde22d65d74a74.meta.json |     1 [32m+[m
 ...74f4a7e5c6491161cd3397e431892bdd36bde22d65d74a74.tx |   Bin [31m0[m -> [32m464[m bytes
 ...d1fb7ef89c22993a20c98e975bb2a3f1097db7ccc.meta.json |     1 [32m+[m
 ...54f3871d1fb7ef89c22993a20c98e975bb2a3f1097db7ccc.tx |   Bin [31m0[m -> [32m569[m bytes
 ...4f20cf3c905f9e815a7bd64aa6a4b8accf0bd9843.meta.json |     1 [32m+[m
 ...6c78d5a4f20cf3c905f9e815a7bd64aa6a4b8accf0bd9843.tx |   Bin [31m0[m -> [32m3365[m bytes
 ...78763f4b6b217816aaa035d75e28df7e38b659237.meta.json |     1 [32m+[m
 ...00152ee78763f4b6b217816aaa035d75e28df7e38b659237.tx |   Bin [31m0[m -> [32m3352[m bytes
 ...b267f92ca9e42132c5ae1617ff79e43b1908eb5ec.meta.json |     1 [32m+[m
 ...82fa9f8b267f92ca9e42132c5ae1617ff79e43b1908eb5ec.tx |   Bin [31m0[m -> [32m545[m bytes
 ...4bfb9b6bc7dd64e3d6937736590d7c01a81d76251.meta.json |     1 [32m+[m
 ...339ff6c4bfb9b6bc7dd64e3d6937736590d7c01a81d76251.tx |   Bin [31m0[m -> [32m386[m bytes
 ...f5ebb9174a1bfb18d4b948fabf4f60cbae1b22dfd.meta.json |     1 [32m+[m
 ...0273794f5ebb9174a1bfb18d4b948fabf4f60cbae1b22dfd.tx |   Bin [31m0[m -> [32m41385[m bytes
 ...867e9d2c112e974f11ad9525af1f6cf844b486bf0.meta.json |     1 [32m+[m
 ...e8755b5867e9d2c112e974f11ad9525af1f6cf844b486bf0.tx |   Bin [31m0[m -> [32m3959[m bytes
 ...6a4b317646d28cc5a814f1229d00b30459bea6e8e.meta.json |     1 [32m+[m
 ...f12b5a36a4b317646d28cc5a814f1229d00b30459bea6e8e.tx |   Bin [31m0[m -> [32m3353[m bytes
 ...44fdb488eb7583a24124a38d30d3a3b618fdc9b3b.meta.json |     1 [32m+[m
 ...e2d3a7b44fdb488eb7583a24124a38d30d3a3b618fdc9b3b.tx |   Bin [31m0[m -> [32m619[m bytes
 ...0586af6eaec552be9805cc496b65403599054ce82.meta.json |     1 [32m+[m
 ...eff3fb40586af6eaec552be9805cc496b65403599054ce82.tx |   Bin [31m0[m -> [32m1517[m bytes
 ...b57b62e7cafcbe052b3298b008da21064002f10e6.meta.json |     1 [32m+[m
 ...8aac1e3b57b62e7cafcbe052b3298b008da21064002f10e6.tx |   Bin [31m0[m -> [32m567[m bytes
 ...716eecf0c5e561a3f0646963312cd722b55a71c0a.meta.json |     1 [32m+[m
 ...0f51a5b716eecf0c5e561a3f0646963312cd722b55a71c0a.tx |   Bin [31m0[m -> [32m567[m bytes
 ...48947af2e1f1f30c5ec83d8043a5cc6e684db2b58.meta.json |     1 [32m+[m
 ...ac5bdfd48947af2e1f1f30c5ec83d8043a5cc6e684db2b58.tx |   Bin [31m0[m -> [32m597[m bytes
 ...20905578661d15bae652e27c31e6b1bc33f13ff8a.meta.json |     1 [32m+[m
 ...cb5675420905578661d15bae652e27c31e6b1bc33f13ff8a.tx |   Bin [31m0[m -> [32m1970[m bytes
 ...ac822599c6ab2cb88786f2aca437e2beb1de310f2.meta.json |     1 [32m+[m
 ...4d430f1ac822599c6ab2cb88786f2aca437e2beb1de310f2.tx |   Bin [31m0[m -> [32m72918[m bytes
 ...4e3bc40c2dd129118e252af84c822c5f8955b4cc0.meta.json |     1 [32m+[m
 ...bead1e54e3bc40c2dd129118e252af84c822c5f8955b4cc0.tx |   Bin [31m0[m -> [32m4913[m bytes
 ...f6edf8eae04004998261319b963647b419533f69c.meta.json |     1 [32m+[m
 ...5e2cfbbf6edf8eae04004998261319b963647b419533f69c.tx |   Bin [31m0[m -> [32m466[m bytes
 ...10eec9603f0899a5dfcc4b75b631d45be84b6de79.meta.json |     1 [32m+[m
 ...180dced10eec9603f0899a5dfcc4b75b631d45be84b6de79.tx |   Bin [31m0[m -> [32m72649[m bytes
 ...b2b983201e9a2e1599486fd02dd93c5c4644968df.meta.json |     1 [32m+[m
 ...2aea35bb2b983201e9a2e1599486fd02dd93c5c4644968df.tx |   Bin [31m0[m -> [32m3170[m bytes
 ...7266358c5d1fe79e2cb91b0687bd0e06db5547bc6.meta.json |     1 [32m+[m
 ...26692437266358c5d1fe79e2cb91b0687bd0e06db5547bc6.tx |   Bin [31m0[m -> [32m3737[m bytes
 ...750bb42f8f277934feb4069a9a0204d8623f9c04a.meta.json |     1 [32m+[m
 ...dabd48f750bb42f8f277934feb4069a9a0204d8623f9c04a.tx |   Bin [31m0[m -> [32m567[m bytes
 data/weekly.manifest.json                              |     2 [32m+[m[31m-[m
 enrich_mvc.cjs                                         |    28 [32m+[m[31m-[m
 mvc_ingest.py                                          |   107 [32m+[m[31m-[m
 run_bsv_local.py                                       |     8 [32m+[m
 run_mvc_local.py                                       |    33 [32m+[m[31m-[m
 test_bsv_ingest.py                                     |    50 [32m+[m
 test_mvc_ingest.py                                     |     5 [32m+[m
 542 files changed, 10678 insertions(+), 4789 deletions(-)
 create mode 100644 .github/workflows/bsv-ingest.yml
 create mode 100644 bsv_forward.py
 create mode 100644 data/coverage/mvc/attempts/202174/40c1fdcca9fb15243457f942a4d62abd95945a4394e66c27d199a14f8db8410d.json
 create mode 100644 data/coverage/mvc/attempts/202174/d28500190367cd8137740f8a1f95c522e7f7e5dd19ad28f2dee34c8accc3c3a6.json
 create mode 100644 data/coverage/mvc/forward.json
 create mode 100644 data/index/weekly/2026-W49/all-0001-4b13ceb6bf26af4c.json
 create mode 100644 data/index/weekly/2026-W49/all-0002-be3a992886574bbf.json
 create mode 100644 data/index/weekly/2026-W49/all-0003-d9e3874be44e75c4.json
 create mode 100644 data/index/weekly/2026-W49/all-0004-3d48d51faf0becb0.json
 create mode 100644 data/index/weekly/2026-W49/all-0005-e2f2e2044cc99999.json
 create mode 100644 data/index/weekly/2026-W49/all-0006-bd56394039973c47.json
 create mode 100644 data/index/weekly/2026-W49/all-0007-1c327247507520f4.json
 create mode 100644 data/index/weekly/2026-W49/all-0008-adb250459b779f16.json
 create mode 100644 data/index/weekly/2026-W49/all-0009-3f29f409e55906e5.json
 create mode 100644 data/index/weekly/2026-W49/all-0010-998eaa49180f9c9e.json
 create mode 100644 data/index/weekly/2026-W49/all-0011-24e52871fb081454.json
 create mode 100644 data/index/weekly/2026-W49/all-0012-9d1d28057820e6c1.json
 create mode 100644 data/index/weekly/2026-W49/all-0013-7181cb399b97e7a2.json
 create mode 100644 data/index/weekly/2026-W49/all-0014-009003fb66783a05.json
 create mode 100644 data/index/weekly/2026-W49/all-0015-30757f35632648eb.json
 create mode 100644 data/index/weekly/2026-W49/all-0016-8cee1488d704d388.json
 create mode 100644 data/index/weekly/2026-W49/all-0017-f63fef839fceae75.json
 create mode 100644 data/index/weekly/2026-W49/all-0018-93eb5027efac831f.json
 create mode 100644 data/index/weekly/2026-W49/all-0019-d4a0e7e8892d5303.json
 create mode 100644 data/index/weekly/2026-W49/all-0020-8cd7a64dd755c076.json
 create mode 100644 data/index/weekly/2026-W49/all-0021-f3ef3264b2a95969.json
 create mode 100644 data/index/weekly/2026-W49/all-0022-21ae3aebf80cf17e.json
 create mode 100644 data/index/weekly/2026-W49/all-0023-094ba9bbd2f9d0f1.json
 create mode 100644 data/index/weekly/2026-W49/all-0024-d67398a0e80fb1a4.json
 create mode 100644 data/index/weekly/2026-W49/all-0025-58313cfcb1dee7a0.json
 create mode 100644 data/index/weekly/2026-W49/all-0026-9a43da093ad83b2b.json
 create mode 100644 data/index/weekly/2026-W49/all-0027-3697669e10e39e62.json
 create mode 100644 data/index/weekly/2026-W49/all-0028-a3835396e88b1e8f.json
 create mode 100644 data/index/weekly/2026-W49/all-0029-4c946d58bf233a52.json
 create mode 100644 data/index/weekly/2026-W49/all-0030-132d32868455d958.json
 create mode 100644 data/index/weekly/2026-W49/all-0031-ea95cda198973d4d.json
 create mode 100644 data/index/weekly/2026-W49/all-0032-ef49891ec1db925a.json
 create mode 100644 data/index/weekly/2026-W49/all-0033-0a708a5eba3ce083.json
 create mode 100644 data/index/weekly/2026-W49/all-0034-786d5f13cfa9c5c0.json
 create mode 100644 data/index/weekly/2026-W49/all-0035-f62a8e5bb1cd16c4.json
 create mode 100644 data/index/weekly/2026-W49/all-0036-491435add82e7e9c.json
 create mode 100644 data/index/weekly/2026-W49/all-0037-9c8fef32b7777674.json
 create mode 100644 data/index/weekly/2026-W49/all-0038-204dd184e1145713.json
 create mode 100644 data/index/weekly/2026-W49/all-0039-50d3182e07d81606.json
 create mode 100644 data/index/weekly/2026-W49/all-0040-03ea1c0b1fcf9d67.json
 create mode 100644 data/index/weekly/2026-W49/all-0041-88363ceab67de2b1.json
 create mode 100644 data/index/weekly/2026-W49/all-0042-02cfd42d18363750.json
 create mode 100644 data/index/weekly/2026-W49/all-0043-13620d69623025b9.json
 create mode 100644 data/index/weekly/2026-W49/all-0044-f199dc1be1e58827.json
 create mode 100644 data/index/weekly/2026-W49/all-0045-f6f42f4fbe066014.json
 create mode 100644 data/index/weekly/2026-W49/all-0046-2cf6a73e191d22d2.json
 create mode 100644 data/index/weekly/2026-W49/all-0047-d98f4c977759d49c.json
 create mode 100644 data/index/weekly/2026-W49/all-0048-5b968a642ff7ffb7.json
 create mode 100644 data/index/weekly/2026-W49/all-0049-c6662767bc5b6264.json
 create mode 100644 data/index/weekly/2026-W49/all-0050-6bf46e0168a8c4bf.json
 create mode 100644 data/index/weekly/2026-W49/all-0051-c804df0bf0bd2d15.json
 create mode 100644 data/index/weekly/2026-W49/all-0052-82995dc670199da9.json
 create mode 100644 data/index/weekly/2026-W49/all-0053-c861466dc6245f3a.json
 create mode 100644 data/index/weekly/2026-W49/all-0054-2e2afbeb63cdd94b.json
 create mode 100644 data/index/weekly/2026-W49/all-0055-5db5efbfd3ec5dcc.json
 create mode 100644 data/index/weekly/2026-W49/all-0056-772e260647963f83.json
 create mode 100644 data/index/weekly/2026-W49/all-0057-ea4217743d4e70a5.json
 create mode 100644 data/index/weekly/2026-W49/all-0058-a10824ac9a68ae00.json
 create mode 100644 data/index/weekly/2026-W49/all-0059-40dc2a3639702721.json
 create mode 100644 data/index/weekly/2026-W49/all-0060-29adf82324306314.json
 create mode 100644 data/index/weekly/2026-W49/all-0061-7db6cf5a51ffcc0b.json
 create mode 100644 data/index/weekly/2026-W49/all-0062-63e86baecd79bca3.json
 create mode 100644 data/index/weekly/2026-W49/all-0063-08c1bca6f1352156.json
 create mode 100644 data/index/weekly/2026-W49/all-0064-60bb544e754fabe6.json
 create mode 100644 data/index/weekly/2026-W49/all-0065-e90431e29e84aa03.json
 create mode 100644 data/index/weekly/2026-W49/all-0066-ca057408417318aa.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0001-4b13ceb6bf26af4c.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0002-be3a992886574bbf.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0003-d9e3874be44e75c4.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0004-3d48d51faf0becb0.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0005-e2f2e2044cc99999.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0006-bd56394039973c47.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0007-1c327247507520f4.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0008-adb250459b779f16.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0009-3f29f409e55906e5.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0010-998eaa49180f9c9e.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0011-24e52871fb081454.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0012-9d1d28057820e6c1.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0013-7181cb399b97e7a2.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0014-009003fb66783a05.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0015-30757f35632648eb.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0016-8cee1488d704d388.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0017-f63fef839fceae75.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0018-93eb5027efac831f.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0019-d4a0e7e8892d5303.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0020-8cd7a64dd755c076.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0021-f3ef3264b2a95969.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0022-21ae3aebf80cf17e.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0023-094ba9bbd2f9d0f1.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0024-d67398a0e80fb1a4.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0025-58313cfcb1dee7a0.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0026-9a43da093ad83b2b.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0027-3697669e10e39e62.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0028-a3835396e88b1e8f.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0029-4c946d58bf233a52.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0030-132d32868455d958.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0031-ea95cda198973d4d.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0032-ef49891ec1db925a.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0033-0a708a5eba3ce083.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0034-786d5f13cfa9c5c0.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0035-f62a8e5bb1cd16c4.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0036-491435add82e7e9c.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0037-9c8fef32b7777674.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0038-204dd184e1145713.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0039-50d3182e07d81606.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0040-03ea1c0b1fcf9d67.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0041-88363ceab67de2b1.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0042-02cfd42d18363750.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0043-13620d69623025b9.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0044-f199dc1be1e58827.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0045-f6f42f4fbe066014.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0046-2cf6a73e191d22d2.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0047-d98f4c977759d49c.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0048-5b968a642ff7ffb7.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0049-c6662767bc5b6264.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0050-6bf46e0168a8c4bf.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0051-c804df0bf0bd2d15.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0052-82995dc670199da9.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0053-c861466dc6245f3a.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0054-2e2afbeb63cdd94b.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0055-5db5efbfd3ec5dcc.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0056-772e260647963f83.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0057-ea4217743d4e70a5.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0058-a10824ac9a68ae00.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0059-40dc2a3639702721.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0060-29adf82324306314.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0061-7db6cf5a51ffcc0b.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0062-63e86baecd79bca3.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0063-08c1bca6f1352156.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0064-60bb544e754fabe6.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0065-e90431e29e84aa03.json
 create mode 100644 data/index/weekly/2026-W49/mvc-0066-ca057408417318aa.json
 create mode 100644 data/index/weekly/2026-W50/all-0001-46fc6d9c67e8f211.json
 create mode 100644 data/index/weekly/2026-W50/all-0001-f129b2eef851248c.json
 create mode 100644 data/index/weekly/2026-W50/all-0002-0d396ff6c8d70e86.json
 create mode 100644 data/index/weekly/2026-W50/all-0002-184d5336d473185f.json
 create mode 100644 data/index/weekly/2026-W50/all-0003-8424cdcaa94d771e.json
 create mode 100644 data/index/weekly/2026-W50/all-0003-91d29318c9c72a21.json
 create mode 100644 data/index/weekly/2026-W50/all-0004-648863dbeb51bebe.json
 create mode 100644 data/index/weekly/2026-W50/all-0004-e9a6ba45de1cec1d.json
 create mode 100644 data/index/weekly/2026-W50/all-0005-0bfef543f24a05b3.json
 create mode 100644 data/index/weekly/2026-W50/all-0005-5227a6f9a2f8f5ab.json
 create mode 100644 data/index/weekly/2026-W50/all-0006-c24c33487e18f4cd.json
 create mode 100644 data/index/weekly/2026-W50/all-0006-df3991f79e7f5723.json
 create mode 100644 data/index/weekly/2026-W50/all-0007-80f10714347111d2.json
 create mode 100644 data/index/weekly/2026-W50/all-0007-b50fb4d4a90b4e60.json
 create mode 100644 data/index/weekly/2026-W50/all-0008-95f38b4a66b5d4e3.json
 create mode 100644 data/index/weekly/2026-W50/all-0008-99d0eb5ce6a82806.json
 create mode 100644 data/index/weekly/2026-W50/all-0009-2702b7e397844abc.json
 create mode 100644 data/index/weekly/2026-W50/all-0009-bd75e838669274cd.json
 create mode 100644 data/index/weekly/2026-W50/all-0010-087d431fb38b1389.json
 create mode 100644 data/index/weekly/2026-W50/all-0010-24f1deb76ee62197.json
 create mode 100644 data/index/weekly/2026-W50/all-0011-21937ad51711bc90.json
 create mode 100644 data/index/weekly/2026-W50/all-0011-2dfc7721925b1f52.json
 create mode 100644 data/index/weekly/2026-W50/all-0012-6338eb06cc97468d.json
 create mode 100644 data/index/weekly/2026-W50/all-0012-85100d4b046045a4.json
 create mode 100644 data/index/weekly/2026-W50/all-0013-11526e545232800d.json
 create mode 100644 data/index/weekly/2026-W50/all-0013-ca0983206411e734.json
 create mode 100644 data/index/weekly/2026-W50/all-0014-5ece9bd8f6334d8b.json
 create mode 100644 data/index/weekly/2026-W50/all-0014-654665006ee96ce9.json
 create mode 100644 data/index/weekly/2026-W50/all-0015-1dd7648464ca86cf.json
 create mode 100644 data/index/weekly/2026-W50/all-0015-7b37d975a2efe6d8.json
 create mode 100644 data/index/weekly/2026-W50/all-0016-189c1b246b31f4a6.json
 create mode 100644 data/index/weekly/2026-W50/all-0016-c96847fd1c60ceaf.json
 create mode 100644 data/index/weekly/2026-W50/all-0017-71c85df05a78ec38.json
 create mode 100644 data/index/weekly/2026-W50/all-0017-7bd911c4c5fdd38d.json
 create mode 100644 data/index/weekly/2026-W50/all-0018-7f9cbe54255e1bbb.json
 create mode 100644 data/index/weekly/2026-W50/all-0018-8da4f50547eb7c38.json
 create mode 100644 data/index/weekly/2026-W50/all-0019-4e0e4bf7bff0dbc2.json
 create mode 100644 data/index/weekly/2026-W50/all-0019-aeb255ecef0f437f.json
 create mode 100644 data/index/weekly/2026-W50/all-0020-04d00222adcfd11f.json
 create mode 100644 data/index/weekly/2026-W50/all-0020-a37745b7877aed6c.json
 create mode 100644 data/index/weekly/2026-W50/all-0021-4ec3ebd5266d57c8.json
 create mode 100644 data/index/weekly/2026-W50/all-0021-a063d03d6b94cee0.json
 create mode 100644 data/index/weekly/2026-W50/all-0022-537962a35e363138.json
 create mode 100644 data/index/weekly/2026-W50/all-0022-7b8d9b39ea3d521f.json
 create mode 100644 data/index/weekly/2026-W50/all-0023-8b1f1a4f492eecea.json
 create mode 100644 data/index/weekly/2026-W50/all-0023-d32a8681fa8202d0.json
 create mode 100644 data/index/weekly/2026-W50/all-0024-2ff356e6952fd96e.json
 create mode 100644 data/index/weekly/2026-W50/all-0024-b493229622d76464.json
 create mode 100644 data/index/weekly/2026-W50/all-0025-8cedc76c9a2f2b0a.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0001-46fc6d9c67e8f211.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0001-f129b2eef851248c.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0002-0d396ff6c8d70e86.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0002-184d5336d473185f.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0003-8424cdcaa94d771e.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0003-91d29318c9c72a21.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0004-648863dbeb51bebe.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0004-e9a6ba45de1cec1d.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0005-0bfef543f24a05b3.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0005-5227a6f9a2f8f5ab.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0006-c24c33487e18f4cd.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0006-df3991f79e7f5723.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0007-80f10714347111d2.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0007-b50fb4d4a90b4e60.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0008-95f38b4a66b5d4e3.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0008-99d0eb5ce6a82806.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0009-2702b7e397844abc.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0009-bd75e838669274cd.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0010-087d431fb38b1389.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0010-24f1deb76ee62197.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0011-21937ad51711bc90.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0011-2dfc7721925b1f52.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0012-6338eb06cc97468d.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0012-85100d4b046045a4.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0013-11526e545232800d.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0013-ca0983206411e734.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0014-5ece9bd8f6334d8b.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0014-654665006ee96ce9.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0015-1dd7648464ca86cf.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0015-7b37d975a2efe6d8.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0016-189c1b246b31f4a6.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0016-c96847fd1c60ceaf.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0017-71c85df05a78ec38.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0017-7bd911c4c5fdd38d.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0018-7f9cbe54255e1bbb.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0018-8da4f50547eb7c38.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0019-4e0e4bf7bff0dbc2.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0019-aeb255ecef0f437f.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0020-04d00222adcfd11f.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0020-a37745b7877aed6c.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0021-4ec3ebd5266d57c8.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0021-a063d03d6b94cee0.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0022-537962a35e363138.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0022-7b8d9b39ea3d521f.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0023-8b1f1a4f492eecea.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0023-d32a8681fa8202d0.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0024-2ff356e6952fd96e.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0024-b493229622d76464.json
 create mode 100644 data/index/weekly/2026-W50/mvc-0025-8cedc76c9a2f2b0a.json
 create mode 100644 data/transactions/mvc/202/202174/018895257433e4cbf47207f393ff834a76a636ae4269814e43b953a358f5b47f.meta.json
 create mode 100644 data/transactions/mvc/202/202174/018895257433e4cbf47207f393ff834a76a636ae4269814e43b953a358f5b47f.tx
 create mode 100644 data/transactions/mvc/202/202174/03733eb1fe7d6c105a301488fe3288ba0d2b13f0b4f91e82ab144b9e1d2d7170.meta.json
 create mode 100644 data/transactions/mvc/202/202174/03733eb1fe7d6c105a301488fe3288ba0d2b13f0b4f91e82ab144b9e1d2d7170.tx
 create mode 100644 data/transactions/mvc/202/202174/042f04a6358a41985369cc197ed83f187a76df3f656589ddb14431be9c59354b.meta.json
 create mode 100644 data/transactions/mvc/202/202174/042f04a6358a41985369cc197ed83f187a76df3f656589ddb14431be9c59354b.tx
 create mode 100644 data/transactions/mvc/202/202174/05813d1347626b60e9b0d7db023a30640170df135d1c104ff61b0b87b90bc27b.meta.json
 create mode 100644 data/transactions/mvc/202/202174/05813d1347626b60e9b0d7db023a30640170df135d1c104ff61b0b87b90bc27b.tx
 create mode 100644 data/transactions/mvc/202/202174/06269b75d8ce2e8c300bd2419bffe15275ee7eb41bf83903b7a807e30063264c.meta.json
 create mode 100644 data/transactions/mvc/202/202174/06269b75d8ce2e8c300bd2419bffe15275ee7eb41bf83903b7a807e30063264c.tx
 create mode 100644 data/transactions/mvc/202/202174/06e69061cd3e8a1a2ac649324bb64dd9c1e2f712d8c8e2e0ac20880a9e2c5e6e.meta.json
 create mode 100644 data/transactions/mvc/202/202174/06e69061cd3e8a1a2ac649324bb64dd9c1e2f712d8c8e2e0ac20880a9e2c5e6e.tx
 create mode 100644 data/transactions/mvc/202/202174/07759e9d032ddfdd0d59aa6dbb09d57b6ae5073ac428c7838ba406ae97924eb0.meta.json
 create mode 100644 data/transactions/mvc/202/202174/07759e9d032ddfdd0d59aa6dbb09d57b6ae5073ac428c7838ba406ae97924eb0.tx
 create mode 100644 data/transactions/mvc/202/202174/09c4ea6e8c8e7f6ef740864548703b76a131fb750da7b38e12ad2b58a409bb30.meta.json
 create mode 100644 data/transactions/mvc/202/202174/09c4ea6e8c8e7f6ef740864548703b76a131fb750da7b38e12ad2b58a409bb30.tx
 create mode 100644 data/transactions/mvc/202/202174/0ae33e362142ec1e7e8b0aef186b144589d8d0a9d7f6ec7b748556251c21b0cd.meta.json
 create mode 100644 data/transactions/mvc/202/202174/0ae33e362142ec1e7e8b0aef186b144589d8d0a9d7f6ec7b748556251c21b0cd.tx
 create mode 100644 data/transactions/mvc/202/202174/0c38f734aa35ed8de801455c18321294e355a5f7c3a6202c7b79080c8b715d45.meta.json
 create mode 100644 data/transactions/mvc/202/202174/0c38f734aa35ed8de801455c18321294e355a5f7c3a6202c7b79080c8b715d45.tx
 create mode 100644 data/transactions/mvc/202/202174/0db2b6a6a1fb7c54b1ff3499c3c506c8e97fc4343b24cd08a9b21c2c1919e9d5.meta.json
 create mode 100644 data/transactions/mvc/202/202174/0db2b6a6a1fb7c54b1ff3499c3c506c8e97fc4343b24cd08a9b21c2c1919e9d5.tx
 create mode 100644 data/transactions/mvc/202/202174/0e408a8f3343b873066a8fbe6ff7597469c74b1918afa9edde2f2c473e8b60a0.meta.json
 create mode 100644 data/transactions/mvc/202/202174/0e408a8f3343b873066a8fbe6ff7597469c74b1918afa9edde2f2c473e8b60a0.tx
 create mode 100644 data/transactions/mvc/202/202174/0ed58afeeb74620d3c141ae6089118d504b61cb19f79dc92cdefa6b5cc3dd597.meta.json
 create mode 100644 data/transactions/mvc/202/202174/0ed58afeeb74620d3c141ae6089118d504b61cb19f79dc92cdefa6b5cc3dd597.tx
 create mode 100644 data/transactions/mvc/202/202174/10191a779d700a9c98cf315c0c26784b84fb3aaa35e4ae2c8a918a1cb5c44d6e.meta.json
 create mode 100644 data/transactions/mvc/202/202174/10191a779d700a9c98cf315c0c26784b84fb3aaa35e4ae2c8a918a1cb5c44d6e.tx
 create mode 100644 data/transactions/mvc/202/202174/117fb9d839bedf3c9ce2a26ad5a5562abc0ac7ad882165fcb3f16aa40e6aba1e.meta.json
 create mode 100644 data/transactions/mvc/202/202174/117fb9d839bedf3c9ce2a26ad5a5562abc0ac7ad882165fcb3f16aa40e6aba1e.tx
 create mode 100644 data/transactions/mvc/202/202174/11cf3073000f32ae450393f9a60969e9ab0d40d72828d45c5a7a56c481214aad.meta.json
 create mode 100644 data/transactions/mvc/202/202174/11cf3073000f32ae450393f9a60969e9ab0d40d72828d45c5a7a56c481214aad.tx
 create mode 100644 data/transactions/mvc/202/202174/127d6637a362cd2970aaeaf0b61ee3bf781152150e0e255c20bad9670ee0cb3e.meta.json
 create mode 100644 data/transactions/mvc/202/202174/127d6637a362cd2970aaeaf0b61ee3bf781152150e0e255c20bad9670ee0cb3e.tx
 create mode 100644 data/transactions/mvc/202/202174/186daf90726144676ffcb67ade165d671bdf06089cd68fa4fa8d96a103bfacde.meta.json
 create mode 100644 data/transactions/mvc/202/202174/186daf90726144676ffcb67ade165d671bdf06089cd68fa4fa8d96a103bfacde.tx
 create mode 100644 data/transactions/mvc/202/202174/18717a5d828da146c25cac9576ac00a1f23a4cdfeb71b2c691af9cc61aafa116.meta.json
 create mode 100644 data/transactions/mvc/202/202174/18717a5d828da146c25cac9576ac00a1f23a4cdfeb71b2c691af9cc61aafa116.tx
 create mode 100644 data/transactions/mvc/202/202174/18a412867c43ecf98599a1a3d6ed4bcfcc680b917ca4ab74d10eeac7f8c3914f.meta.json
 create mode 100644 data/transactions/mvc/202/202174/18a412867c43ecf98599a1a3d6ed4bcfcc680b917ca4ab74d10eeac7f8c3914f.tx
 create mode 100644 data/transactions/mvc/202/202174/1a55c3a8c7fd4507f29f9f6f623f6f5625b8994bf00bbd3800f9defb378fd8ac.meta.json
 create mode 100644 data/transactions/mvc/202/202174/1a55c3a8c7fd4507f29f9f6f623f6f5625b8994bf00bbd3800f9defb378fd8ac.tx
 create mode 100644 data/transactions/mvc/202/202174/1aecf500e21d1c37c5a6c285b694ef000f2f1533077d5f1507ff74d9ae92627b.meta.json
 create mode 100644 data/transactions/mvc/202/202174/1aecf500e21d1c37c5a6c285b694ef000f2f1533077d5f1507ff74d9ae92627b.tx
 create mode 100644 data/transactions/mvc/202/202174/1b61a4172acfc897e8df5d810d30ea41289b8de0d053d1e849a21890a43130b2.meta.json
 create mode 100644 data/transactions/mvc/202/202174/1b61a4172acfc897e8df5d810d30ea41289b8de0d053d1e849a21890a43130b2.tx
 create mode 100644 data/transactions/mvc/202/202174/1b6fa898407070d54d927a2d30fd345226cfcfeb57dda624409ce5e8e6b1eee4.meta.json
 create mode 100644 data/transactions/mvc/202/202174/1b6fa898407070d54d927a2d30fd345226cfcfeb57dda624409ce5e8e6b1eee4.tx
 create mode 100644 data/transactions/mvc/202/202174/2084f870528dc5cb926880a40448d92205fdfe7046e03fd05361f27bacc5e13a.meta.json
 create mode 100644 data/transactions/mvc/202/202174/2084f870528dc5cb926880a40448d92205fdfe7046e03fd05361f27bacc5e13a.tx
 create mode 100644 data/transactions/mvc/202/202174/20e76e01b8f1ca74794aef69cffa283a956b6a3fe22b79227ed4d7f8656cfdc8.meta.json
 create mode 100644 data/transactions/mvc/202/202174/20e76e01b8f1ca74794aef69cffa283a956b6a3fe22b79227ed4d7f8656cfdc8.tx
 create mode 100644 data/transactions/mvc/202/202174/2214fb609476ca8a0e0aaf653da0b3ddb39ebd9f2d110a012330c4cae96a0d3b.meta.json
 create mode 100644 data/transactions/mvc/202/202174/2214fb609476ca8a0e0aaf653da0b3ddb39ebd9f2d110a012330c4cae96a0d3b.tx
 create mode 100644 data/transactions/mvc/202/202174/22eee66cf642e5b40fe88a5318c9b19f50c86499ccaea6ca2b00e08ed86195ab.meta.json
 create mode 100644 data/transactions/mvc/202/202174/22eee66cf642e5b40fe88a5318c9b19f50c86499ccaea6ca2b00e08ed86195ab.tx
 create mode 100644 data/transactions/mvc/202/202174/23d3f3ec55851531f09342fd38ee9c157935a67faa86f7fc5b031d9d2234d64e.meta.json
 create mode 100644 data/transactions/mvc/202/202174/23d3f3ec55851531f09342fd38ee9c157935a67faa86f7fc5b031d9d2234d64e.tx
 create mode 100644 data/transactions/mvc/202/202174/24cc3b5d7e0c9aab501fc74982c550d2721ecd02c21946af636f913f7ae2065f.meta.json
 create mode 100644 data/transactions/mvc/202/202174/24cc3b5d7e0c9aab501fc74982c550d2721ecd02c21946af636f913f7ae2065f.tx
 create mode 100644 data/transactions/mvc/202/202174/2526c90e422fed266fd0453092e7b22b370cb75d9253a3c18d949749be650b46.meta.json
 create mode 100644 data/transactions/mvc/202/202174/2526c90e422fed266fd0453092e7b22b370cb75d9253a3c18d949749be650b46.tx
 create mode 100644 data/transactions/mvc/202/202174/27546ba4027f99a91bd9040d565cb38b44788512a9567d81ba66d30fc2557fd5.meta.json
 create mode 100644 data/transactions/mvc/202/202174/27546ba4027f99a91bd9040d565cb38b44788512a9567d81ba66d30fc2557fd5.tx
 create mode 100644 data/transactions/mvc/202/202174/2bd25c8a5c1351fd3e1a436923ade001f25b52475175b07f3ff4049e2e9a661b.meta.json
 create mode 100644 data/transactions/mvc/202/202174/2bd25c8a5c1351fd3e1a436923ade001f25b52475175b07f3ff4049e2e9a661b.tx
 create mode 100644 data/transactions/mvc/202/202174/2f594cb47781e1cad29ac6d317cb5a740e6fbec6b5a98b34b3811fb77a464d13.meta.json
 create mode 100644 data/transactions/mvc/202/202174/2f594cb47781e1cad29ac6d317cb5a740e6fbec6b5a98b34b3811fb77a464d13.tx
 create mode 100644 data/transactions/mvc/202/202174/303b04433164dd7f4cc2772fba98e88431e5dc220daa54a9f0fc4cfb1c2e4e0c.meta.json
 create mode 100644 data/transactions/mvc/202/202174/303b04433164dd7f4cc2772fba98e88431e5dc220daa54a9f0fc4cfb1c2e4e0c.tx
 create mode 100644 data/transactions/mvc/202/202174/31440e91762732ef9c699d8d6294c39969dd0f997bc7ca0fa5d5306bc05ffa78.meta.json
 create mode 100644 data/transactions/mvc/202/202174/31440e91762732ef9c699d8d6294c39969dd0f997bc7ca0fa5d5306bc05ffa78.tx
 create mode 100644 data/transactions/mvc/202/202174/372930d8c89e2f0c2c6e80715423a56d1b5b19e8f8fb906f49ab6d3b55cfeb6d.meta.json
 create mode 100644 data/transactions/mvc/202/202174/372930d8c89e2f0c2c6e80715423a56d1b5b19e8f8fb906f49ab6d3b55cfeb6d.tx
 create mode 100644 data/transactions/mvc/202/202174/3bce5a187aba4a665c9a69f2432964f6be010470cc4d0c71edff31482cbe3be8.meta.json
 create mode 100644 data/transactions/mvc/202/202174/3bce5a187aba4a665c9a69f2432964f6be010470cc4d0c71edff31482cbe3be8.tx
 create mode 100644 data/transactions/mvc/202/202174/3c6d375ad468e8bc07f34a4c9a253e83d0c30889aac032c60b01c1ae7e9e1496.meta.json
 create mode 100644 data/transactions/mvc/202/202174/3c6d375ad468e8bc07f34a4c9a253e83d0c30889aac032c60b01c1ae7e9e1496.tx
 create mode 100644 data/transactions/mvc/202/202174/3cf872d6e3fb0932e98e6c99d0e968167a1553d96b3bf8f06626e5e89fffa7dd.meta.json
 create mode 100644 data/transactions/mvc/202/202174/3cf872d6e3fb0932e98e6c99d0e968167a1553d96b3bf8f06626e5e89fffa7dd.tx
 create mode 100644 data/transactions/mvc/202/202174/3d5c5f7148adfdbe3658951fca7824fb1020d1624f531632d91183c75982d7c9.meta.json
 create mode 100644 data/transactions/mvc/202/202174/3d5c5f7148adfdbe3658951fca7824fb1020d1624f531632d91183c75982d7c9.tx
 create mode 100644 data/transactions/mvc/202/202174/3e642fa344309425254a1f98585e5afd3a93553628ab0ecaf695dcacf9c4daf9.meta.json
 create mode 100644 data/transactions/mvc/202/202174/3e642fa344309425254a1f98585e5afd3a93553628ab0ecaf695dcacf9c4daf9.tx
 create mode 100644 data/transactions/mvc/202/202174/3efe62ba81b97354521cd81237c850e19319ef10837998eb7f8bc467206b8a86.meta.json
 create mode 100644 data/transactions/mvc/202/202174/3efe62ba81b97354521cd81237c850e19319ef10837998eb7f8bc467206b8a86.tx
 create mode 100644 data/transactions/mvc/202/202174/40a050e22af2a45a783a4837571f0e1a0decd610b1e3858e012e768c658d2bba.meta.json
 create mode 100644 data/transactions/mvc/202/202174/40a050e22af2a45a783a4837571f0e1a0decd610b1e3858e012e768c658d2bba.tx
 create mode 100644 data/transactions/mvc/202/202174/40de1cf662acba75c3c9f2961e25d25f0903d84b6c6098c429eefe7849cdc993.meta.json
 create mode 100644 data/transactions/mvc/202/202174/40de1cf662acba75c3c9f2961e25d25f0903d84b6c6098c429eefe7849cdc993.tx
 create mode 100644 data/transactions/mvc/202/202174/4200b4cf21a4802936363fded4b73dd3db1efa6370b6d868a6c247cb1d76edbb.meta.json
 create mode 100644 data/transactions/mvc/202/202174/4200b4cf21a4802936363fded4b73dd3db1efa6370b6d868a6c247cb1d76edbb.tx
 create mode 100644 data/transactions/mvc/202/202174/4728b1cdeb5152d7e58474c5104e6fdb10465fa93e0a7ad50af90f0d60708293.meta.json
 create mode 100644 data/transactions/mvc/202/202174/4728b1cdeb5152d7e58474c5104e6fdb10465fa93e0a7ad50af90f0d60708293.tx
 create mode 100644 data/transactions/mvc/202/202174/473608cbb6f74c564932693c00d94b51bf15c8b5a8666914dc7027b82e61eb83.meta.json
 create mode 100644 data/transactions/mvc/202/202174/473608cbb6f74c564932693c00d94b51bf15c8b5a8666914dc7027b82e61eb83.tx
 create mode 100644 data/transactions/mvc/202/202174/49ee921b99b98b9552b469de194b5f1c37bce09af7d8876b72a8a6d55c183cd9.meta.json
 create mode 100644 data/transactions/mvc/202/202174/49ee921b99b98b9552b469de194b5f1c37bce09af7d8876b72a8a6d55c183cd9.tx
 create mode 100644 data/transactions/mvc/202/202174/4bc6ad7885ef950d7225db215b09b368fbb58a09cae51332d377fea3eed36678.meta.json
 create mode 100644 data/transactions/mvc/202/202174/4bc6ad7885ef950d7225db215b09b368fbb58a09cae51332d377fea3eed36678.tx
 create mode 100644 data/transactions/mvc/202/202174/5694327f8a581e851536a93199630a0222f13bde41572ce3ad32c4b98a0c2db0.meta.json
 create mode 100644 data/transactions/mvc/202/202174/5694327f8a581e851536a93199630a0222f13bde41572ce3ad32c4b98a0c2db0.tx
 create mode 100644 data/transactions/mvc/202/202174/56a5a8e1244200fa25a2ae5e3bf3cfea4b7d5947dc564e6fb17ef014d20ee29d.meta.json
 create mode 100644 data/transactions/mvc/202/202174/56a5a8e1244200fa25a2ae5e3bf3cfea4b7d5947dc564e6fb17ef014d20ee29d.tx
 create mode 100644 data/transactions/mvc/202/202174/57eb15308e6e090f42a0c51800c9a38fa76337e614f5b56dde16651cc8992160.meta.json
 create mode 100644 data/transactions/mvc/202/202174/57eb15308e6e090f42a0c51800c9a38fa76337e614f5b56dde16651cc8992160.tx
 create mode 100644 data/transactions/mvc/202/202174/5cb103b0d5ebddc55f820a612df7382ba04a3a699df4d53c6d5a9173ca1aec59.meta.json
 create mode 100644 data/transactions/mvc/202/202174/5cb103b0d5ebddc55f820a612df7382ba04a3a699df4d53c6d5a9173ca1aec59.tx
 create mode 100644 data/transactions/mvc/202/202174/5d5ab81599f77da8f03c0865858bd20c1f72a56f1853bcf235251e56d55f5ecb.meta.json
 create mode 100644 data/transactions/mvc/202/202174/5d5ab81599f77da8f03c0865858bd20c1f72a56f1853bcf235251e56d55f5ecb.tx
 create mode 100644 data/transactions/mvc/202/202174/5dcf1d574ba90a7b180711134bde1fe6d2d9fec75dd8a0310572ed89c2f4c054.meta.json
 create mode 100644 data/transactions/mvc/202/202174/5dcf1d574ba90a7b180711134bde1fe6d2d9fec75dd8a0310572ed89c2f4c054.tx
 create mode 100644 data/transactions/mvc/202/202174/60a62021cf074fc4f629926c18e57db965757f48e0fbae35f073e7bc4f273220.meta.json
 create mode 100644 data/transactions/mvc/202/202174/60a62021cf074fc4f629926c18e57db965757f48e0fbae35f073e7bc4f273220.tx
 create mode 100644 data/transactions/mvc/202/202174/61637bd5da5625605cebc7884466a369435ec9c44d4b912c103884a22a62d497.meta.json
 create mode 100644 data/transactions/mvc/202/202174/61637bd5da5625605cebc7884466a369435ec9c44d4b912c103884a22a62d497.tx
 create mode 100644 data/transactions/mvc/202/202174/61679a2d9361e790b2f1ba51f0bb26860f9d11053cfe88b7b9770a92cfe83b04.meta.json
 create mode 100644 data/transactions/mvc/202/202174/61679a2d9361e790b2f1ba51f0bb26860f9d11053cfe88b7b9770a92cfe83b04.tx
 create mode 100644 data/transactions/mvc/202/202174/61fea0515b5a9295b66ba6f064275541d5206b73d5b24b344a1c3d2f3ec30501.meta.json
 create mode 100644 data/transactions/mvc/202/202174/61fea0515b5a9295b66ba6f064275541d5206b73d5b24b344a1c3d2f3ec30501.tx
 create mode 100644 data/transactions/mvc/202/202174/62a9e1111067041ca494a54a29840537d07bbdd2f4907501c3aaef6679a536e9.meta.json
 create mode 100644 data/transactions/mvc/202/202174/62a9e1111067041ca494a54a29840537d07bbdd2f4907501c3aaef6679a536e9.tx
 create mode 100644 data/transactions/mvc/202/202174/62cc26cd33b3015886287786274b0a24bb08e1eac261f2ec37629c5b6008b627.meta.json
 create mode 100644 data/transactions/mvc/202/202174/62cc26cd33b3015886287786274b0a24bb08e1eac261f2ec37629c5b6008b627.tx
 create mode 100644 data/transactions/mvc/202/202174/62ece9034c41e4ba86622538e9407bf9f4f8dbd8f1d9f6545a98d6d451a4625e.meta.json
 create mode 100644 data/transactions/mvc/202/202174/62ece9034c41e4ba86622538e9407bf9f4f8dbd8f1d9f6545a98d6d451a4625e.tx
 create mode 100644 data/transactions/mvc/202/202174/6433dbb6bf86ef19e4817e1933006edc87896581a5cd0aef661250c3009dbc25.meta.json
 create mode 100644 data/transactions/mvc/202/202174/6433dbb6bf86ef19e4817e1933006edc87896581a5cd0aef661250c3009dbc25.tx
 create mode 100644 data/transactions/mvc/202/202174/66607538c68f09ab803eb17c34c8341e0bae8d6ed39a7396a460fd2049ba0e1d.meta.json
 create mode 100644 data/transactions/mvc/202/202174/66607538c68f09ab803eb17c34c8341e0bae8d6ed39a7396a460fd2049ba0e1d.tx
 create mode 100644 data/transactions/mvc/202/202174/687bf8acc486be361d6b304ae2b3f7c63ccb936f7d0c42a44d2c20b6993452c0.meta.json
 create mode 100644 data/transactions/mvc/202/202174/687bf8acc486be361d6b304ae2b3f7c63ccb936f7d0c42a44d2c20b6993452c0.tx
 create mode 100644 data/transactions/mvc/202/202174/69ae24d29a8f955af2091452bc46366f85c56123462bcfbfa7ed440d61435984.meta.json
 create mode 100644 data/transactions/mvc/202/202174/69ae24d29a8f955af2091452bc46366f85c56123462bcfbfa7ed440d61435984.tx
 create mode 100644 data/transactions/mvc/202/202174/6a3cd4bf5d801e06a73521a94a4d93ad42db8cd096546505acac4e7dca4c3589.meta.json
 create mode 100644 data/transactions/mvc/202/202174/6a3cd4bf5d801e06a73521a94a4d93ad42db8cd096546505acac4e7dca4c3589.tx
 create mode 100644 data/transactions/mvc/202/202174/6b6d09dc5c23f16a1d2bec40f28be7b978314e5569dbd0e8e5e2933a02025f07.meta.json
 create mode 100644 data/transactions/mvc/202/202174/6b6d09dc5c23f16a1d2bec40f28be7b978314e5569dbd0e8e5e2933a02025f07.tx
 create mode 100644 data/transactions/mvc/202/202174/6fc23e401a08778a55bef2c252043c8ca8ea076d135bbbd563a5da5e6ae219b5.meta.json
 create mode 100644 data/transactions/mvc/202/202174/6fc23e401a08778a55bef2c252043c8ca8ea076d135bbbd563a5da5e6ae219b5.tx
 create mode 100644 data/transactions/mvc/202/202174/70bd8968e03d80c7e8bc02a02057b3599efeaa5e9c6ff00c299e7fb75327427f.meta.json
 create mode 100644 data/transactions/mvc/202/202174/70bd8968e03d80c7e8bc02a02057b3599efeaa5e9c6ff00c299e7fb75327427f.tx
 create mode 100644 data/transactions/mvc/202/202174/70d8f6ed72f4ff2ca398daef52c05cefc4680af78d54f91efcdeb212b13f80aa.meta.json
 create mode 100644 data/transactions/mvc/202/202174/70d8f6ed72f4ff2ca398daef52c05cefc4680af78d54f91efcdeb212b13f80aa.tx
 create mode 100644 data/transactions/mvc/202/202174/71d045eb33e93f5f97678f92ff06c309738274e6c7dd78de80a0019c20c822ca.meta.json
 create mode 100644 data/transactions/mvc/202/202174/71d045eb33e93f5f97678f92ff06c309738274e6c7dd78de80a0019c20c822ca.tx
 create mode 100644 data/transactions/mvc/202/202174/732d1bcafea96a860421fbd3c62c649c647b28327f4c32e3b5e0d38b5f8ee839.meta.json
 create mode 100644 data/transactions/mvc/202/202174/732d1bcafea96a860421fbd3c62c649c647b28327f4c32e3b5e0d38b5f8ee839.tx
 create mode 100644 data/transactions/mvc/202/202174/73570022e574de0fdc268b82975a07c8ab8d765703d377855fbd5adae341118d.meta.json
 create mode 100644 data/transactions/mvc/202/202174/73570022e574de0fdc268b82975a07c8ab8d765703d377855fbd5adae341118d.tx
 create mode 100644 data/transactions/mvc/202/202174/77ce4104c04ab5094bdc86c3e1e738ffee85df514b8477f79b1da180b52dbc1c.meta.json
 create mode 100644 data/transactions/mvc/202/202174/77ce4104c04ab5094bdc86c3e1e738ffee85df514b8477f79b1da180b52dbc1c.tx
 create mode 100644 data/transactions/mvc/202/202174/7af5d7473e56e8ec503a0d152b976e8159aa47c49428f8a5534eed5bb2cda5c3.meta.json
 create mode 100644 data/transactions/mvc/202/202174/7af5d7473e56e8ec503a0d152b976e8159aa47c49428f8a5534eed5bb2cda5c3.tx
 create mode 100644 data/transactions/mvc/202/202174/7ca5820891473600733e52674798c3a3ec7e593c6ea2827557d46df8e3e9fef0.meta.json
 create mode 100644 data/transactions/mvc/202/202174/7ca5820891473600733e52674798c3a3ec7e593c6ea2827557d46df8e3e9fef0.tx
 create mode 100644 data/transactions/mvc/202/202174/7d922f3c6512a22b177019306b2e2e9bac2b95411294ff1f6182d11e33ea21e0.meta.json
 create mode 100644 data/transactions/mvc/202/202174/7d922f3c6512a22b177019306b2e2e9bac2b95411294ff1f6182d11e33ea21e0.tx
 create mode 100644 data/transactions/mvc/202/202174/7f45de544c9678c39bcfec4bd433af121a176f4bc5268b0cdd3ce7c6541939cd.meta.json
 create mode 100644 data/transactions/mvc/202/202174/7f45de544c9678c39bcfec4bd433af121a176f4bc5268b0cdd3ce7c6541939cd.tx
 create mode 100644 data/transactions/mvc/202/202174/8025389b017e74e23fb28f40d6380ef797c9057e10a9458feca0a064c44fe938.meta.json
 create mode 100644 data/transactions/mvc/202/202174/8025389b017e74e23fb28f40d6380ef797c9057e10a9458feca0a064c44fe938.tx
 create mode 100644 data/transactions/mvc/202/202174/82760ae84df49889513ae569695016f28fdc1b78c68da80dfe379c4210d5447d.meta.json
 create mode 100644 data/transactions/mvc/202/202174/82760ae84df49889513ae569695016f28fdc1b78c68da80dfe379c4210d5447d.tx
 create mode 100644 data/transactions/mvc/202/202174/8292bc077209a5819654a65ff27fdc17d569453678a776afc76ccbd9f8ea4b02.meta.json
 create mode 100644 data/transactions/mvc/202/202174/8292bc077209a5819654a65ff27fdc17d569453678a776afc76ccbd9f8ea4b02.tx
 create mode 100644 data/transactions/mvc/202/202174/85bd00bf6266384e4bc8a9e7f91b453bc1bf28f4c0f9d684d757ae2f7a821667.meta.json
 create mode 100644 data/transactions/mvc/202/202174/85bd00bf6266384e4bc8a9e7f91b453bc1bf28f4c0f9d684d757ae2f7a821667.tx
 create mode 100644 data/transactions/mvc/202/202174/85c900677e29335ef2468cabc6675f4e862a7dea1cc04418a1982c1b8c813ef3.meta.json
 create mode 100644 data/transactions/mvc/202/202174/85c900677e29335ef2468cabc6675f4e862a7dea1cc04418a1982c1b8c813ef3.tx
 create mode 100644 data/transactions/mvc/202/202174/87f23b4a414e35af647252ec5745c59f839abb9b4eed6c52caf809b56e1441b6.meta.json
 create mode 100644 data/transactions/mvc/202/202174/87f23b4a414e35af647252ec5745c59f839abb9b4eed6c52caf809b56e1441b6.tx
 create mode 100644 data/transactions/mvc/202/202174/8840ca45d2f9d999a9ab13d273b58e3f8b947021608061bc39c9ba06adb3788d.meta.json
 create mode 100644 data/transactions/mvc/202/202174/8840ca45d2f9d999a9ab13d273b58e3f8b947021608061bc39c9ba06adb3788d.tx
 create mode 100644 data/transactions/mvc/202/202174/8afcf01163a959c5ecf810cb29a288eff981c672ba7c7f8471e53a22d0dc8a6d.meta.json
 create mode 100644 data/transactions/mvc/202/202174/8afcf01163a959c5ecf810cb29a288eff981c672ba7c7f8471e53a22d0dc8a6d.tx
 create mode 100644 data/transactions/mvc/202/202174/8d4db211d90196cef430a5b965dc97e219ab5e8106c31a62270fd3b8fb8b9711.meta.json
 create mode 100644 data/transactions/mvc/202/202174/8d4db211d90196cef430a5b965dc97e219ab5e8106c31a62270fd3b8fb8b9711.tx
 create mode 100644 data/transactions/mvc/202/202174/8d67a24c5834f8befa667e003b7b4604b59a8430c0b09545d6dbcd3e7150464b.meta.json
 create mode 100644 data/transactions/mvc/202/202174/8d67a24c5834f8befa667e003b7b4604b59a8430c0b09545d6dbcd3e7150464b.tx
 create mode 100644 data/transactions/mvc/202/202174/8dcb199c7e868c60b1549cfa6f88468a9d2a60412d53ba18bc751a23ab507c91.meta.json
 create mode 100644 data/transactions/mvc/202/202174/8dcb199c7e868c60b1549cfa6f88468a9d2a60412d53ba18bc751a23ab507c91.tx
 create mode 100644 data/transactions/mvc/202/202174/8ff06a114ca9c55f925d02bd8b74a0f3f5179bcfa1dc7e718778b3e2f7f4fe46.meta.json
 create mode 100644 data/transactions/mvc/202/202174/8ff06a114ca9c55f925d02bd8b74a0f3f5179bcfa1dc7e718778b3e2f7f4fe46.tx
 create mode 100644 data/transactions/mvc/202/202174/944da648c92b8ef0a0df3257545983fdede5b8bef9a060a106b6b57dd8fdb535.meta.json
 create mode 100644 data/transactions/mvc/202/202174/944da648c92b8ef0a0df3257545983fdede5b8bef9a060a106b6b57dd8fdb535.tx
 create mode 100644 data/transactions/mvc/202/202174/98b51c026401509e2d99fef5bdf328a1119c4fb574f8a087249129971989c3d2.meta.json
 create mode 100644 data/transactions/mvc/202/202174/98b51c026401509e2d99fef5bdf328a1119c4fb574f8a087249129971989c3d2.tx
 create mode 100644 data/transactions/mvc/202/202174/98c7a2cfe9e4d0c5498f7703b54de7a0590c68111b883e625681a75815ee6d9a.meta.json
 create mode 100644 data/transactions/mvc/202/202174/98c7a2cfe9e4d0c5498f7703b54de7a0590c68111b883e625681a75815ee6d9a.tx
 create mode 100644 data/transactions/mvc/202/202174/9a0de826339bf1f7ebb92feea65ab1bce97dba64c9936d5d166ca95d7024c334.meta.json
 create mode 100644 data/transactions/mvc/202/202174/9a0de826339bf1f7ebb92feea65ab1bce97dba64c9936d5d166ca95d7024c334.tx
 create mode 100644 data/transactions/mvc/202/202174/9a57c36bfdb00abec2c759760df5d9495c1a383bb9c457e41f2cb0db5fa62be7.meta.json
 create mode 100644 data/transactions/mvc/202/202174/9a57c36bfdb00abec2c759760df5d9495c1a383bb9c457e41f2cb0db5fa62be7.tx
 create mode 100644 data/transactions/mvc/202/202174/9cb5d64fc62b0a4c88e59828a65979909b12cfc167a143c32a9d5f361d18dfc9.meta.json
 create mode 100644 data/transactions/mvc/202/202174/9cb5d64fc62b0a4c88e59828a65979909b12cfc167a143c32a9d5f361d18dfc9.tx
 create mode 100644 data/transactions/mvc/202/202174/a0d060be349e8dbec52dc9ec1a38b3bd87a105cfc990d0eeabd4db27250a14e0.meta.json
 create mode 100644 data/transactions/mvc/202/202174/a0d060be349e8dbec52dc9ec1a38b3bd87a105cfc990d0eeabd4db27250a14e0.tx
 create mode 100644 data/transactions/mvc/202/202174/a33030bce36f0fc219bbd94b8d37849a030b0ccb9c42810dbebd82e53bf3767c.meta.json
 create mode 100644 data/transactions/mvc/202/202174/a33030bce36f0fc219bbd94b8d37849a030b0ccb9c42810dbebd82e53bf3767c.tx
 create mode 100644 data/transactions/mvc/202/202174/a65d5fcfcd6c0b4d44cecf9936bca03572a787339de9bf8ac0bd1ac72ec2feac.meta.json
 create mode 100644 data/transactions/mvc/202/202174/a65d5fcfcd6c0b4d44cecf9936bca03572a787339de9bf8ac0bd1ac72ec2feac.tx
 create mode 100644 data/transactions/mvc/202/202174/a6a91789f6d1c1c500168b2e79ba3092e65052ef22b0f48ac16fd2c9391b1a94.meta.json
 create mode 100644 data/transactions/mvc/202/202174/a6a91789f6d1c1c500168b2e79ba3092e65052ef22b0f48ac16fd2c9391b1a94.tx
 create mode 100644 data/transactions/mvc/202/202174/a8868f785da77815c1f20dbeb1e24c13d5b307a829d0a4331af2770109482f97.meta.json
 create mode 100644 data/transactions/mvc/202/202174/a8868f785da77815c1f20dbeb1e24c13d5b307a829d0a4331af2770109482f97.tx
 create mode 100644 data/transactions/mvc/202/202174/a8d4e0611ee37be3e5418862ddb24462478ca7a4bc0dd6c2afeb666c30210458.meta.json
 create mode 100644 data/transactions/mvc/202/202174/a8d4e0611ee37be3e5418862ddb24462478ca7a4bc0dd6c2afeb666c30210458.tx
 create mode 100644 data/transactions/mvc/202/202174/ada55883d5d317dd489cfe18dc8346653b875632e650d3f3a8695cb20162faee.meta.json
 create mode 100644 data/transactions/mvc/202/202174/ada55883d5d317dd489cfe18dc8346653b875632e650d3f3a8695cb20162faee.tx
 create mode 100644 data/transactions/mvc/202/202174/af6351946f72573cbe7d83daebad0472d614f7646f5dbf0458d56206e62aec46.meta.json
 create mode 100644 data/transactions/mvc/202/202174/af6351946f72573cbe7d83daebad0472d614f7646f5dbf0458d56206e62aec46.tx
 create mode 100644 data/transactions/mvc/202/202174/afd320dbc58e00e6d96dff936b3091c45fec64ac86fc12c77a5dddaed4e1936f.meta.json
 create mode 100644 data/transactions/mvc/202/202174/afd320dbc58e00e6d96dff936b3091c45fec64ac86fc12c77a5dddaed4e1936f.tx
 create mode 100644 data/transactions/mvc/202/202174/b0ded343ce1967ebb8c259383dba118ebfd222d3d28c5ead7a046db045ea5d85.meta.json
 create mode 100644 data/transactions/mvc/202/202174/b0ded343ce1967ebb8c259383dba118ebfd222d3d28c5ead7a046db045ea5d85.tx
 create mode 100644 data/transactions/mvc/202/202174/b1368d6a44462d458585a4dc561aee3d69a2b1c9bcd2c75fd3d15bdd87b7ba74.meta.json
 create mode 100644 data/transactions/mvc/202/202174/b1368d6a44462d458585a4dc561aee3d69a2b1c9bcd2c75fd3d15bdd87b7ba74.tx
 create mode 100644 data/transactions/mvc/202/202174/b23bb5f941844544d5b19b94c0ca67448738f32a9226fbee29cb28e430d593a3.meta.json
 create mode 100644 data/transactions/mvc/202/202174/b23bb5f941844544d5b19b94c0ca67448738f32a9226fbee29cb28e430d593a3.tx
 create mode 100644 data/transactions/mvc/202/202174/b471323ba3270b731b6fabec6da7270542a18a96d271a7e25311f0f707dabf9b.meta.json
 create mode 100644 data/transactions/mvc/202/202174/b471323ba3270b731b6fabec6da7270542a18a96d271a7e25311f0f707dabf9b.tx
 create mode 100644 data/transactions/mvc/202/202174/b551308203b300c5fa7832d5b063518a43ddc99d4d7db84e9845f9244b309ea4.meta.json
 create mode 100644 data/transactions/mvc/202/202174/b551308203b300c5fa7832d5b063518a43ddc99d4d7db84e9845f9244b309ea4.tx
 create mode 100644 data/transactions/mvc/202/202174/b64f8ceba4b2dcd9e278d6e4af264e7feec7ede3ba7445c4427dc58a31864e9c.meta.json
 create mode 100644 data/transactions/mvc/202/202174/b64f8ceba4b2dcd9e278d6e4af264e7feec7ede3ba7445c4427dc58a31864e9c.tx
 create mode 100644 data/transactions/mvc/202/202174/b82d03d88750eb3a7b204125ab1fae4fa1be25c608cfb54c331a694491d3183c.meta.json
 create mode 100644 data/transactions/mvc/202/202174/b82d03d88750eb3a7b204125ab1fae4fa1be25c608cfb54c331a694491d3183c.tx
 create mode 100644 data/transactions/mvc/202/202174/b88175006dfb25c1849b79b779d1f0504562983e4b544283908ec70e72beb688.meta.json
 create mode 100644 data/transactions/mvc/202/202174/b88175006dfb25c1849b79b779d1f0504562983e4b544283908ec70e72beb688.tx
 create mode 100644 data/transactions/mvc/202/202174/bb026e023c31816954d5f9ef72efe643a38dc45d577d2cbf3fc9f9a927e1c8a8.meta.json
 create mode 100644 data/transactions/mvc/202/202174/bb026e023c31816954d5f9ef72efe643a38dc45d577d2cbf3fc9f9a927e1c8a8.tx
 create mode 100644 data/transactions/mvc/202/202174/bea3ac503277e373ce1c5f67b8040bd0ed54ad30caa4cba88fd5a6c0d9cdaade.meta.json
 create mode 100644 data/transactions/mvc/202/202174/bea3ac503277e373ce1c5f67b8040bd0ed54ad30caa4cba88fd5a6c0d9cdaade.tx
 create mode 100644 data/transactions/mvc/202/202174/bf552a68deb7b6c4ded253cbca74a87e79eb2ed2fea3c0721ff6f6a25e1f5140.meta.json
 create mode 100644 data/transactions/mvc/202/202174/bf552a68deb7b6c4ded253cbca74a87e79eb2ed2fea3c0721ff6f6a25e1f5140.tx
 create mode 100644 data/transactions/mvc/202/202174/bff3189c0c9f206f9b6cd30548542c27650d0c5aeca5242404d4ba1e8f622fde.meta.json
 create mode 100644 data/transactions/mvc/202/202174/bff3189c0c9f206f9b6cd30548542c27650d0c5aeca5242404d4ba1e8f622fde.tx
 create mode 100644 data/transactions/mvc/202/202174/block.json
 create mode 100644 data/transactions/mvc/202/202174/cabd9d182ab152abf804498e16492bdc02f8a6f042f8964d382be9eb79de2b14.meta.json
 create mode 100644 data/transactions/mvc/202/202174/cabd9d182ab152abf804498e16492bdc02f8a6f042f8964d382be9eb79de2b14.tx
 create mode 100644 data/transactions/mvc/202/202174/cacd76cef04ecd4ae0255da975346bf862dc9866145beb7768d06ccbdc73aff4.meta.json
 create mode 100644 data/transactions/mvc/202/202174/cacd76cef04ecd4ae0255da975346bf862dc9866145beb7768d06ccbdc73aff4.tx
 create mode 100644 data/transactions/mvc/202/202174/ccefa16ca03c5a2f241741bb46f74b7267b7b800906e7d69618d6b33becdbb2f.meta.json
 create mode 100644 data/transactions/mvc/202/202174/ccefa16ca03c5a2f241741bb46f74b7267b7b800906e7d69618d6b33becdbb2f.tx
 create mode 100644 data/transactions/mvc/202/202174/d066b9c25c38466802004e19e5418573637a428b518beb0a246665fdf4ca10b9.meta.json
 create mode 100644 data/transactions/mvc/202/202174/d066b9c25c38466802004e19e5418573637a428b518beb0a246665fdf4ca10b9.tx
 create mode 100644 data/transactions/mvc/202/202174/d22650e62eb509cecbe46789c08ffff3159684d6d471c08826baae6e20a024e5.meta.json
 create mode 100644 data/transactions/mvc/202/202174/d22650e62eb509cecbe46789c08ffff3159684d6d471c08826baae6e20a024e5.tx
 create mode 100644 data/transactions/mvc/202/202174/d31ea3eb50a4d458623b8680765c7ad0c428f2da1e860b300320f486058df141.meta.json
 create mode 100644 data/transactions/mvc/202/202174/d31ea3eb50a4d458623b8680765c7ad0c428f2da1e860b300320f486058df141.tx
 create mode 100644 data/transactions/mvc/202/202174/d3d421851f9882b874f4a7e5c6491161cd3397e431892bdd36bde22d65d74a74.meta.json
 create mode 100644 data/transactions/mvc/202/202174/d3d421851f9882b874f4a7e5c6491161cd3397e431892bdd36bde22d65d74a74.tx
 create mode 100644 data/transactions/mvc/202/202174/d67f4e4ab82c37d454f3871d1fb7ef89c22993a20c98e975bb2a3f1097db7ccc.meta.json
 create mode 100644 data/transactions/mvc/202/202174/d67f4e4ab82c37d454f3871d1fb7ef89c22993a20c98e975bb2a3f1097db7ccc.tx
 create mode 100644 data/transactions/mvc/202/202174/d7b8d965106b4d6a6c78d5a4f20cf3c905f9e815a7bd64aa6a4b8accf0bd9843.meta.json
 create mode 100644 data/transactions/mvc/202/202174/d7b8d965106b4d6a6c78d5a4f20cf3c905f9e815a7bd64aa6a4b8accf0bd9843.tx
 create mode 100644 data/transactions/mvc/202/202174/d816c05ebf0aeb5700152ee78763f4b6b217816aaa035d75e28df7e38b659237.meta.json
 create mode 100644 data/transactions/mvc/202/202174/d816c05ebf0aeb5700152ee78763f4b6b217816aaa035d75e28df7e38b659237.tx
 create mode 100644 data/transactions/mvc/202/202174/d89c9fc03cb3ce3382fa9f8b267f92ca9e42132c5ae1617ff79e43b1908eb5ec.meta.json
 create mode 100644 data/transactions/mvc/202/202174/d89c9fc03cb3ce3382fa9f8b267f92ca9e42132c5ae1617ff79e43b1908eb5ec.tx
 create mode 100644 data/transactions/mvc/202/202174/da1ae448bb0262dc339ff6c4bfb9b6bc7dd64e3d6937736590d7c01a81d76251.meta.json
 create mode 100644 data/transactions/mvc/202/202174/da1ae448bb0262dc339ff6c4bfb9b6bc7dd64e3d6937736590d7c01a81d76251.tx
 create mode 100644 data/transactions/mvc/202/202174/dd44fbc6b59a54230273794f5ebb9174a1bfb18d4b948fabf4f60cbae1b22dfd.meta.json
 create mode 100644 data/transactions/mvc/202/202174/dd44fbc6b59a54230273794f5ebb9174a1bfb18d4b948fabf4f60cbae1b22dfd.tx
 create mode 100644 data/transactions/mvc/202/202174/e15eb89f314f9237e8755b5867e9d2c112e974f11ad9525af1f6cf844b486bf0.meta.json
 create mode 100644 data/transactions/mvc/202/202174/e15eb89f314f9237e8755b5867e9d2c112e974f11ad9525af1f6cf844b486bf0.tx
 create mode 100644 data/transactions/mvc/202/202174/e17c7b8a5e55c9eef12b5a36a4b317646d28cc5a814f1229d00b30459bea6e8e.meta.json
 create mode 100644 data/transactions/mvc/202/202174/e17c7b8a5e55c9eef12b5a36a4b317646d28cc5a814f1229d00b30459bea6e8e.tx
 create mode 100644 data/transactions/mvc/202/202174/e41dde6115d80a3ae2d3a7b44fdb488eb7583a24124a38d30d3a3b618fdc9b3b.meta.json
 create mode 100644 data/transactions/mvc/202/202174/e41dde6115d80a3ae2d3a7b44fdb488eb7583a24124a38d30d3a3b618fdc9b3b.tx
 create mode 100644 data/transactions/mvc/202/202174/e65395f0954225e5eff3fb40586af6eaec552be9805cc496b65403599054ce82.meta.json
 create mode 100644 data/transactions/mvc/202/202174/e65395f0954225e5eff3fb40586af6eaec552be9805cc496b65403599054ce82.tx
 create mode 100644 data/transactions/mvc/202/202174/ea129c094d034e8e8aac1e3b57b62e7cafcbe052b3298b008da21064002f10e6.meta.json
 create mode 100644 data/transactions/mvc/202/202174/ea129c094d034e8e8aac1e3b57b62e7cafcbe052b3298b008da21064002f10e6.tx
 create mode 100644 data/transactions/mvc/202/202174/ec924de6cc542e1a0f51a5b716eecf0c5e561a3f0646963312cd722b55a71c0a.meta.json
 create mode 100644 data/transactions/mvc/202/202174/ec924de6cc542e1a0f51a5b716eecf0c5e561a3f0646963312cd722b55a71c0a.tx
 create mode 100644 data/transactions/mvc/202/202174/ee2bcb19a1896a44ac5bdfd48947af2e1f1f30c5ec83d8043a5cc6e684db2b58.meta.json
 create mode 100644 data/transactions/mvc/202/202174/ee2bcb19a1896a44ac5bdfd48947af2e1f1f30c5ec83d8043a5cc6e684db2b58.tx
 create mode 100644 data/transactions/mvc/202/202174/f13984f762f7c5f9cb5675420905578661d15bae652e27c31e6b1bc33f13ff8a.meta.json
 create mode 100644 data/transactions/mvc/202/202174/f13984f762f7c5f9cb5675420905578661d15bae652e27c31e6b1bc33f13ff8a.tx
 create mode 100644 data/transactions/mvc/202/202174/f1b420d9c5f61bba4d430f1ac822599c6ab2cb88786f2aca437e2beb1de310f2.meta.json
 create mode 100644 data/transactions/mvc/202/202174/f1b420d9c5f61bba4d430f1ac822599c6ab2cb88786f2aca437e2beb1de310f2.tx
 create mode 100644 data/transactions/mvc/202/202174/f6644c2a33a332ffbead1e54e3bc40c2dd129118e252af84c822c5f8955b4cc0.meta.json
 create mode 100644 data/transactions/mvc/202/202174/f6644c2a33a332ffbead1e54e3bc40c2dd129118e252af84c822c5f8955b4cc0.tx
 create mode 100644 data/transactions/mvc/202/202174/f84087cf66fef0d45e2cfbbf6edf8eae04004998261319b963647b419533f69c.meta.json
 create mode 100644 data/transactions/mvc/202/202174/f84087cf66fef0d45e2cfbbf6edf8eae04004998261319b963647b419533f69c.tx
 create mode 100644 data/transactions/mvc/202/202174/f911fd80564d7be8180dced10eec9603f0899a5dfcc4b75b631d45be84b6de79.meta.json
 create mode 100644 data/transactions/mvc/202/202174/f911fd80564d7be8180dced10eec9603f0899a5dfcc4b75b631d45be84b6de79.tx
 create mode 100644 data/transactions/mvc/202/202174/fe3c02e26b0f93592aea35bb2b983201e9a2e1599486fd02dd93c5c4644968df.meta.json
 create mode 100644 data/transactions/mvc/202/202174/fe3c02e26b0f93592aea35bb2b983201e9a2e1599486fd02dd93c5c4644968df.tx
 create mode 100644 data/transactions/mvc/202/202174/fe3e89a7b473cc1026692437266358c5d1fe79e2cb91b0687bd0e06db5547bc6.meta.json
 create mode 100644 data/transactions/mvc/202/202174/fe3e89a7b473cc1026692437266358c5d1fe79e2cb91b0687bd0e06db5547bc6.tx
 create mode 100644 data/transactions/mvc/202/202174/ff3c649ea2aceacfdabd48f750bb42f8f277934feb4069a9a0204d8623f9c04a.meta.json
 create mode 100644 data/transactions/mvc/202/202174/ff3c649ea2aceacfdabd48f750bb42f8f277934feb4069a9a0204d8623f9c04a.tx
 create mode 100644 run_bsv_local.py
 create mode 100644 test_bsv_ingest.py
{"txid": "6ab89a4640ba4762a225f5526b4c74f00f03735c4748b276105df30311b0c86a", "height": 962104, "exists": false, "opReturn": ["6a4c5058325b87bda448ee9610d02cc70e3f426cccfff7409a8a97712b837a4741e643cfa2f25768bbc5f87b94e38efef8d06431c8ef22556db8adb1d8b9853f69a8f70c5bcf000eae3704b0000d536100308b"], "path": "data/transactions/bitcoin/2026-W33/962104/6a/6ab89a4640ba4762a225f5526b4c74f00f03735c4748b276105df30311b0c86a.json"}
{"txid": "3749812a1aec476bc26619da6056ad5877ecf534b8fa84bd693c92c972e956a6", "height": 962104, "exists": false, "opReturn": ["6a4c5058325b87bda448ee9610d02cc70e3f426cccfff7409a8a97712b837a4741e643cfa2f25768bbc5f87b94e38efef8d06431c8ef22556db8adb1d8b9853f69a8f70c5bcf000eae3704b0000e2eb000118b"], "path": "data/transactions/bitcoin/2026-W33/962104/37/3749812a1aec476bc26619da6056ad5877ecf534b8fa84bd693c92c972e956a6.json"}
{"txid": "14c1850f95a2d1a6800f5e9c6e0129438b4495c4b852beb8808a9aff78241795", "height": 962104, "exists": false, "opReturn": ["6a4c5058325b87bda448ee9610d02cc70e3f426cccfff7409a8a97712b837a4741e643cfa2f25768bbc5f87b94e38efef8d06431c8ef22556db8adb1d8b9853f69a8f70c5bcf000eae3704b0000d3dbc00e08b"], "path": "data/transactions/bitcoin/2026-W33/962104/14/14c1850f95a2d1a6800f5e9c6e0129438b4495c4b852beb8808a9aff78241795.json"}
{"txid": "7d6af9063a16d352bf672d4755a02f9ad180a00b8c64f368bb762db5d3b0558d", "height": 962104, "exists": false, "opReturn": ["6a4c5058325b87bda448ee9610d02cc70e3f426cccfff7409a8a97712b837a4741e643cfa2f25768bbc5f87b94e38efef8d06431c8ef22556db8adb1d8b9853f69a8f70c5bcf000eae3704b0000d4edc000c8b"], "path": "data/transactions/bitcoin/2026-W33/962104/7d/7d6af9063a16d352bf672d4755a02f9ad180a00b8c64f368bb762db5d3b0558d.json"}
{"txid": "045f6a37294856d7ec7f989e23116d7674640ba053ca2f6718ce759be9734bdc", "height": 962103, "exists": false, "opReturn": ["6a4c5058325ba9be84fb8a13b41f00df5c033f60357ac6148897debe7092fa29de9a7c4122dcb8176bf78106be7b26f3abb04fd038dda6e198d773676b64bdf69d61e847280a000eae360094000e56ef00048a"], "path": "data/transactions/bitcoin/2026-W33/962103/04/045f6a37294856d7ec7f989e23116d7674640ba053ca2f6718ce759be9734bdc.json"}
{"txid": "a64dd479c8a96e41c29d825d439339d127ae7f5ca4991e22ed14a2ff920365f2", "height": 962103, "exists": false, "opReturn": ["6a4c5058325ba9be84fb8a13b41f00df5c033f60357ac6148897debe7092fa29de9a7c4122dcb8176bf78106be7b26f3abb04fd038dda6e198d773676b64bdf69d61e847280a000eae360094000d536100308a"], "path": "data/transactions/bitcoin/2026-W33/962103/a6/a64dd479c8a96e41c29d825d439339d127ae7f5ca4991e22ed14a2ff920365f2.json"}
{"txid": "adf96386dc678018e455abc88dbaa24235bfad366d07216690dda2e3ed072de1", "height": 962103, "exists": false, "opReturn": ["6a4c5058325ba9be84fb8a13b41f00df5c033f60357ac6148897debe7092fa29de9a7c4122dcb8176bf78106be7b26f3abb04fd038dda6e198d773676b64bdf69d61e847280a000eae360094000e2eb000118a"], "path": "data/transactions/bitcoin/2026-W33/962103/ad/adf96386dc678018e455abc88dbaa24235bfad366d07216690dda2e3ed072de1.json"}
{"txid": "3b64af7f9ab790a8ed9f8fe0b467a3893a270746dc25790a0c518de9819a3914", "height": 962103, "exists": false, "opReturn": ["6a4c5058325ba9be84fb8a13b41f00df5c033f60357ac6148897debe7092fa29de9a7c4122dcb8176bf78106be7b26f3abb04fd038dda6e198d773676b64bdf69d61e847280a000eae360094000d4edc000c8a"], "path": "data/transactions/bitcoin/2026-W33/962103/3b/3b64af7f9ab790a8ed9f8fe0b467a3893a270746dc25790a0c518de9819a3914.json"}
{"txid": "175ab9ef1433b31a76638647e7217f736894725a0ff27f9e041388b3d413b57a", "height": 962103, "exists": false, "opReturn": ["6a4c5058325ba9be84fb8a13b41f00df5c033f60357ac6148897debe7092fa29de9a7c4122dcb8176bf78106be7b26f3abb04fd038dda6e198d773676b64bdf69d61e847280a000eae360094000d3dbc00e08a"], "path": "data/transactions/bitcoin/2026-W33/962103/17/175ab9ef1433b31a76638647e7217f736894725a0ff27f9e041388b3d413b57a.json"}
{"txid": "c285afaa39f303a3f68e3001b4a6b6cfec8e7a66dea655b435b8045d8a03d1c7", "height": 962102, "exists": false, "opReturn": ["6a4c5058325b32c39ecd44ea6862aecc4139feb5015159c279b1d56946115b8c444ebdfe3e077a13342f689450115995490d0add0cdc9a2a3fb4ff695ee10c4030d3aa4802ee000eae3400f0000d5361003089"], "path": "data/transactions/bitcoin/2026-W33/962102/c2/c285afaa39f303a3f68e3001b4a6b6cfec8e7a66dea655b435b8045d8a03d1c7.json"}
{"txid": "bde1d11bc005a6e39dca937e9a94226bb17c56a919edb00a2e6d782596158bc0", "height": 962102, "exists": false, "opReturn": ["6a4c5058325b32c39ecd44ea6862aecc4139feb5015159c279b1d56946115b8c444ebdfe3e077a13342f689450115995490d0add0cdc9a2a3fb4ff695ee10c4030d3aa4802ee000eae3400f0000e56ef000489"], "path": "data/transactions/bitcoin/2026-W33/962102/bd/bde1d11bc005a6e39dca937e9a94226bb17c56a919edb00a2e6d782596158bc0.json"}
{"txid": "89c3514f3d3e4030d3a96b89ba38e147666e8ac74362e0914c3780eb7384acc1", "height": 962102, "exists": false, "opReturn": ["6a4c5058325b32c39ecd44ea6862aecc4139feb5015159c279b1d56946115b8c444ebdfe3e077a13342f689450115995490d0add0cdc9a2a3fb4ff695ee10c4030d3aa4802ee000eae3400f0000e2eb0001189"], "path": "data/transactions/bitcoin/2026-W33/962102/89/89c3514f3d3e4030d3a96b89ba38e147666e8ac74362e0914c3780eb7384acc1.json"}
{"txid": "9cdcb4ad52fe79afa01374b9166e2a38649c563389a51843a15e24279a4caa9c", "height": 962102, "exists": false, "opReturn": ["6a4c5058325b32c39ecd44ea6862aecc4139feb5015159c279b1d56946115b8c444ebdfe3e077a13342f689450115995490d0add0cdc9a2a3fb4ff695ee10c4030d3aa4802ee000eae3400f0000d3dbc00e089"], "path": "data/transactions/bitcoin/2026-W33/962102/9c/9cdcb4ad52fe79afa01374b9166e2a38649c563389a51843a15e24279a4caa9c.json"}
{"txid": "3a584ad8923e6a7128ca0ff5caa8b87cf394b8687e9a044e343f1995c3d50e30", "height": 962102, "exists": false, "opReturn": ["6a4c5058325b32c39ecd44ea6862aecc4139feb5015159c279b1d56946115b8c444ebdfe3e077a13342f689450115995490d0add0cdc9a2a3fb4ff695ee10c4030d3aa4802ee000eae3400f0000d4edc000c89"], "path": "data/transactions/bitcoin/2026-W33/962102/3a/3a584ad8923e6a7128ca0ff5caa8b87cf394b8687e9a044e343f1995c3d50e30.json"}
{"txid": "ef999061570ee2dab5ac182391f608c25d758d65cda4f2411c6d23089dfb11a8", "height": 962100, "exists": false, "opReturn": ["6a4c5058325b34ed74b2da05a465fddfd5705a4283fb9ae177f1b0435658e2e11468b18737830dfdbab0b504924202cb1dec057300274e5bfd2f989652358eb586ffdc5a5f3c000eae330282000e56ef00048c"], "path": "data/transactions/bitcoin/2026-W33/962100/ef/ef999061570ee2dab5ac182391f608c25d758d65cda4f2411c6d23089dfb11a8.json"}
{"txid": "d91466e0b1fe7aefa2b86b3194c476a6c6da7957e7fc1622a5b9074ce52752cd", "height": 962100, "exists": false, "opReturn": ["6a4c5058325b34ed74b2da05a465fddfd5705a4283fb9ae177f1b0435658e2e11468b18737830dfdbab0b504924202cb1dec057300274e5bfd2f989652358eb586ffdc5a5f3c000eae330282000d536100308c"], "path": "data/transactions/bitcoin/2026-W33/962100/d9/d91466e0b1fe7aefa2b86b3194c476a6c6da7957e7fc1622a5b9074ce52752cd.json"}
{"txid": "a884e60d6cb981b7835a67384fcde8ab267e6e1d8c0b3d45abe0871b3e20e379", "height": 962100, "exists": false, "opReturn": ["6a4c5058325b34ed74b2da05a465fddfd5705a4283fb9ae177f1b0435658e2e11468b18737830dfdbab0b504924202cb1dec057300274e5bfd2f989652358eb586ffdc5a5f3c000eae330282000e2eb000118c"], "path": "data/transactions/bitcoin/2026-W33/962100/a8/a884e60d6cb981b7835a67384fcde8ab267e6e1d8c0b3d45abe0871b3e20e379.json"}
{"txid": "c70a532f96010dc3c7a845496452b54ae3cb5711157af02dd0e013eb138d373a", "height": 962100, "exists": false, "opReturn": ["6a4c5058325b34ed74b2da05a465fddfd5705a4283fb9ae177f1b0435658e2e11468b18737830dfdbab0b504924202cb1dec057300274e5bfd2f989652358eb586ffdc5a5f3c000eae330282000d3dbc00e08c"], "path": "data/transactions/bitcoin/2026-W33/962100/c7/c70a532f96010dc3c7a845496452b54ae3cb5711157af02dd0e013eb138d373a.json"}
{"txid": "55cdc029a8184bc7b962c34d779170196d5a68472c561a7c8262f618c830dfa4", "height": 962100, "exists": false, "opReturn": ["6a4c5058325b34ed74b2da05a465fddfd5705a4283fb9ae177f1b0435658e2e11468b18737830dfdbab0b504924202cb1dec057300274e5bfd2f989652358eb586ffdc5a5f3c000eae330282000d4edc000c8c"], "path": "data/transactions/bitcoin/2026-W33/962100/55/55cdc029a8184bc7b962c34d779170196d5a68472c561a7c8262f618c830dfa4.json"}
{"txid": "ab0b5097933d0963309a2e1d55d4aceca5092744fd7c362a10cfd25332d528ae", "height": 962099, "exists": false, "opReturn": ["6a4c5058325b0da4e08a56b43660de4ad659a9c82217687ac7ddd93d66383bcfecbc60deb6d9ed19e4ebbc13386118d7f41dcc5faec8789d348515aad6e8d6f1f1feacd20edb000eae32008d000e56ef00048b"], "path": "data/transactions/bitcoin/2026-W33/962099/ab/ab0b5097933d0963309a2e1d55d4aceca5092744fd7c362a10cfd25332d528ae.json"}
{"txid": "c016584adace8888ee44c91d5e1b7b5efaffcd09c3632b4d30973603e5ab55dc", "height": 962099, "exists": false, "opReturn": ["6a4c5058325b0da4e08a56b43660de4ad659a9c82217687ac7ddd93d66383bcfecbc60deb6d9ed19e4ebbc13386118d7f41dcc5faec8789d348515aad6e8d6f1f1feacd20edb000eae32008d000d536100308b"], "path": "data/transactions/bitcoin/2026-W33/962099/c0/c016584adace8888ee44c91d5e1b7b5efaffcd09c3632b4d30973603e5ab55dc.json"}
{"txid": "833a03a282d45148665c8186b4b1b36ea7a90e701bebeac1f6aa747ecb6b456e", "height": 962099, "exists": false, "opReturn": ["6a4c5058325b0da4e08a56b43660de4ad659a9c82217687ac7ddd93d66383bcfecbc60deb6d9ed19e4ebbc13386118d7f41dcc5faec8789d348515aad6e8d6f1f1feacd20edb000eae32008d000e2eb000118b"], "path": "data/transactions/bitcoin/2026-W33/962099/83/833a03a282d45148665c8186b4b1b36ea7a90e701bebeac1f6aa747ecb6b456e.json"}
{"txid": "5f34d30448e50623b6785ad099a7337e4c8f43397822acacab7e6a114199e2de", "height": 962099, "exists": false, "opReturn": ["6a4c5058325b0da4e08a56b43660de4ad659a9c82217687ac7ddd93d66383bcfecbc60deb6d9ed19e4ebbc13386118d7f41dcc5faec8789d348515aad6e8d6f1f1feacd20edb000eae32008d000d3dbc00e08b"], "path": "data/transactions/bitcoin/2026-W33/962099/5f/5f34d30448e50623b6785ad099a7337e4c8f43397822acacab7e6a114199e2de.json"}
{"txid": "4b9147ede87c82f70fcc7ba6d5e02d4d800afdecf8c2162fb85a192cc25b0a80", "height": 962099, "exists": false, "opReturn": ["6a4c5058325b0da4e08a56b43660de4ad659a9c82217687ac7ddd93d66383bcfecbc60deb6d9ed19e4ebbc13386118d7f41dcc5faec8789d348515aad6e8d6f1f1feacd20edb000eae32008d000d4edc000c8b"], "path": "data/transactions/bitcoin/2026-W33/962099/4b/4b9147ede87c82f70fcc7ba6d5e02d4d800afdecf8c2162fb85a192cc25b0a80.json"}
{"txid": "838106f9c33d0c6899f2e6f315eca3e088cad8939b4379d1255f79bead004d76", "height": 962098, "exists": false, "opReturn": ["6a4c5058325baec31270c7352255275688ef379556f3caa0c6bfd21af2f42fbca5acede1e78abc6791395f29cdbb349944b717260556b30b9f6b7d92a814ac4b20ee8e1c2dcb000eae310206000e56ef00048a"], "path": "data/transactions/bitcoin/2026-W33/962098/83/838106f9c33d0c6899f2e6f315eca3e088cad8939b4379d1255f79bead004d76.json"}
{"received": 25, "written": 25, "outsideArchiveYear": 0, "olderThanArchiveYear": 0, "nextBefore": "838106f9c33d0c6899f2e6f315eca3e088cad8939b4379d1255f79bead004d76", "mode": "write"}
[main 586a24e5a] Archive Bitcoin Thunderword scan
 26 files changed, 1631 insertions(+), 1 deletion(-)
 create mode 100644 data/transactions/bitcoin/2026-W33/962098/83/838106f9c33d0c6899f2e6f315eca3e088cad8939b4379d1255f79bead004d76.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962099/4b/4b9147ede87c82f70fcc7ba6d5e02d4d800afdecf8c2162fb85a192cc25b0a80.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962099/5f/5f34d30448e50623b6785ad099a7337e4c8f43397822acacab7e6a114199e2de.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962099/83/833a03a282d45148665c8186b4b1b36ea7a90e701bebeac1f6aa747ecb6b456e.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962099/ab/ab0b5097933d0963309a2e1d55d4aceca5092744fd7c362a10cfd25332d528ae.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962099/c0/c016584adace8888ee44c91d5e1b7b5efaffcd09c3632b4d30973603e5ab55dc.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962100/55/55cdc029a8184bc7b962c34d779170196d5a68472c561a7c8262f618c830dfa4.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962100/a8/a884e60d6cb981b7835a67384fcde8ab267e6e1d8c0b3d45abe0871b3e20e379.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962100/c7/c70a532f96010dc3c7a845496452b54ae3cb5711157af02dd0e013eb138d373a.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962100/d9/d91466e0b1fe7aefa2b86b3194c476a6c6da7957e7fc1622a5b9074ce52752cd.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962100/ef/ef999061570ee2dab5ac182391f608c25d758d65cda4f2411c6d23089dfb11a8.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962102/3a/3a584ad8923e6a7128ca0ff5caa8b87cf394b8687e9a044e343f1995c3d50e30.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962102/89/89c3514f3d3e4030d3a96b89ba38e147666e8ac74362e0914c3780eb7384acc1.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962102/9c/9cdcb4ad52fe79afa01374b9166e2a38649c563389a51843a15e24279a4caa9c.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962102/bd/bde1d11bc005a6e39dca937e9a94226bb17c56a919edb00a2e6d782596158bc0.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962102/c2/c285afaa39f303a3f68e3001b4a6b6cfec8e7a66dea655b435b8045d8a03d1c7.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962103/04/045f6a37294856d7ec7f989e23116d7674640ba053ca2f6718ce759be9734bdc.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962103/17/175ab9ef1433b31a76638647e7217f736894725a0ff27f9e041388b3d413b57a.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962103/3b/3b64af7f9ab790a8ed9f8fe0b467a3893a270746dc25790a0c518de9819a3914.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962103/a6/a64dd479c8a96e41c29d825d439339d127ae7f5ca4991e22ed14a2ff920365f2.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962103/ad/adf96386dc678018e455abc88dbaa24235bfad366d07216690dda2e3ed072de1.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962104/14/14c1850f95a2d1a6800f5e9c6e0129438b4495c4b852beb8808a9aff78241795.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962104/37/3749812a1aec476bc26619da6056ad5877ecf534b8fa84bd693c92c972e956a6.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962104/6a/6ab89a4640ba4762a225f5526b4c74f00f03735c4748b276105df30311b0c86a.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962104/7d/7d6af9063a16d352bf672d4755a02f9ad180a00b8c64f368bb762db5d3b0558d.json
Enumerating objects: 74, done.
Counting objects:   1% (1/74)Counting objects:   2% (2/74)Counting objects:   4% (3/74)Counting objects:   5% (4/74)Counting objects:   6% (5/74)Counting objects:   8% (6/74)Counting objects:   9% (7/74)Counting objects:  10% (8/74)Counting objects:  12% (9/74)Counting objects:  13% (10/74)Counting objects:  14% (11/74)Counting objects:  16% (12/74)Counting objects:  17% (13/74)Counting objects:  18% (14/74)Counting objects:  20% (15/74)Counting objects:  21% (16/74)Counting objects:  22% (17/74)Counting objects:  24% (18/74)Counting objects:  25% (19/74)Counting objects:  27% (20/74)Counting objects:  28% (21/74)Counting objects:  29% (22/74)Counting objects:  31% (23/74)Counting objects:  32% (24/74)Counting objects:  33% (25/74)Counting objects:  35% (26/74)Counting objects:  36% (27/74)Counting objects:  37% (28/74)Counting objects:  39% (29/74)Counting objects:  40% (30/74)Counting objects:  41% (31/74)Counting objects:  43% (32/74)Counting objects:  44% (33/74)Counting objects:  45% (34/74)Counting objects:  47% (35/74)Counting objects:  48% (36/74)Counting objects:  50% (37/74)Counting objects:  51% (38/74)Counting objects:  52% (39/74)Counting objects:  54% (40/74)Counting objects:  55% (41/74)Counting objects:  56% (42/74)Counting objects:  58% (43/74)Counting objects:  59% (44/74)Counting objects:  60% (45/74)Counting objects:  62% (46/74)Counting objects:  63% (47/74)Counting objects:  64% (48/74)Counting objects:  66% (49/74)Counting objects:  67% (50/74)Counting objects:  68% (51/74)Counting objects:  70% (52/74)Counting objects:  71% (53/74)Counting objects:  72% (54/74)Counting objects:  74% (55/74)Counting objects:  75% (56/74)Counting objects:  77% (57/74)Counting objects:  78% (58/74)Counting objects:  79% (59/74)Counting objects:  81% (60/74)Counting objects:  82% (61/74)Counting objects:  83% (62/74)Counting objects:  85% (63/74)Counting objects:  86% (64/74)Counting objects:  87% (65/74)Counting objects:  89% (66/74)Counting objects:  90% (67/74)Counting objects:  91% (68/74)Counting objects:  93% (69/74)Counting objects:  94% (70/74)Counting objects:  95% (71/74)Counting objects:  97% (72/74)Counting objects:  98% (73/74)Counting objects: 100% (74/74)Counting objects: 100% (74/74), done.
Delta compression using up to 2 threads
Compressing objects:   1% (1/63)Compressing objects:   3% (2/63)Compressing objects:   4% (3/63)Compressing objects:   6% (4/63)Compressing objects:   7% (5/63)Compressing objects:   9% (6/63)Compressing objects:  11% (7/63)Compressing objects:  12% (8/63)Compressing objects:  14% (9/63)Compressing objects:  15% (10/63)Compressing objects:  17% (11/63)Compressing objects:  19% (12/63)Compressing objects:  20% (13/63)Compressing objects:  22% (14/63)Compressing objects:  23% (15/63)Compressing objects:  25% (16/63)Compressing objects:  26% (17/63)Compressing objects:  28% (18/63)Compressing objects:  30% (19/63)Compressing objects:  31% (20/63)Compressing objects:  33% (21/63)Compressing objects:  34% (22/63)Compressing objects:  36% (23/63)Compressing objects:  38% (24/63)Compressing objects:  39% (25/63)Compressing objects:  41% (26/63)Compressing objects:  42% (27/63)Compressing objects:  44% (28/63)Compressing objects:  46% (29/63)Compressing objects:  47% (30/63)Compressing objects:  49% (31/63)Compressing objects:  50% (32/63)Compressing objects:  52% (33/63)Compressing objects:  53% (34/63)Compressing objects:  55% (35/63)Compressing objects:  57% (36/63)Compressing objects:  58% (37/63)Compressing objects:  60% (38/63)Compressing objects:  61% (39/63)Compressing objects:  63% (40/63)Compressing objects:  65% (41/63)Compressing objects:  66% (42/63)Compressing objects:  68% (43/63)Compressing objects:  69% (44/63)Compressing objects:  71% (45/63)Compressing objects:  73% (46/63)Compressing objects:  74% (47/63)Compressing objects:  76% (48/63)Compressing objects:  77% (49/63)Compressing objects:  79% (50/63)Compressing objects:  80% (51/63)Compressing objects:  82% (52/63)Compressing objects:  84% (53/63)Compressing objects:  85% (54/63)Compressing objects:  87% (55/63)Compressing objects:  88% (56/63)Compressing objects:  90% (57/63)Compressing objects:  92% (58/63)Compressing objects:  93% (59/63)Compressing objects:  95% (60/63)Compressing objects:  96% (61/63)Compressing objects:  98% (62/63)Compressing objects: 100% (63/63)Compressing objects: 100% (63/63), done.
Writing objects:   1% (1/65)Writing objects:   3% (2/65)Writing objects:   4% (3/65)Writing objects:   6% (4/65)Writing objects:   7% (5/65)Writing objects:   9% (6/65)Writing objects:  10% (7/65)Writing objects:  12% (8/65)Writing objects:  13% (9/65)Writing objects:  15% (10/65)Writing objects:  16% (11/65)Writing objects:  23% (15/65)Writing objects:  24% (16/65)Writing objects:  26% (17/65)Writing objects:  27% (18/65)Writing objects:  29% (19/65)Writing objects:  30% (20/65)Writing objects:  32% (21/65)Writing objects:  35% (23/65)Writing objects:  36% (24/65)Writing objects:  38% (25/65)Writing objects:  40% (26/65)Writing objects:  41% (27/65)Writing objects:  43% (28/65)Writing objects:  44% (29/65)Writing objects:  46% (30/65)Writing objects:  47% (31/65)Writing objects:  49% (32/65)Writing objects:  52% (34/65)Writing objects:  53% (35/65)Writing objects:  55% (36/65)Writing objects:  56% (37/65)Writing objects:  58% (38/65)Writing objects:  61% (40/65)Writing objects:  63% (41/65)Writing objects:  66% (43/65)Writing objects:  67% (44/65)Writing objects:  69% (45/65)Writing objects:  70% (46/65)Writing objects:  72% (47/65)Writing objects:  73% (48/65)Writing objects:  75% (49/65)Writing objects:  76% (50/65)Writing objects:  78% (51/65)Writing objects:  80% (52/65)Writing objects:  81% (53/65)Writing objects:  83% (54/65)Writing objects:  84% (55/65)Writing objects:  86% (56/65)Writing objects:  87% (57/65)Writing objects:  89% (58/65)Writing objects:  92% (60/65)Writing objects:  93% (61/65)Writing objects:  95% (62/65)Writing objects:  96% (63/65)Writing objects:  98% (64/65)Writing objects: 100% (65/65)Writing objects: 100% (65/65), 16.67 KiB | 1.39 MiB/s, done.
Total 65 (delta 28), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/28)[Kremote: Resolving deltas:   3% (1/28)[Kremote: Resolving deltas:   7% (2/28)[Kremote: Resolving deltas:  10% (3/28)[Kremote: Resolving deltas:  14% (4/28)[Kremote: Resolving deltas:  17% (5/28)[Kremote: Resolving deltas:  21% (6/28)[Kremote: Resolving deltas:  25% (7/28)[Kremote: Resolving deltas:  28% (8/28)[Kremote: Resolving deltas:  32% (9/28)[Kremote: Resolving deltas:  35% (10/28)[Kremote: Resolving deltas:  39% (11/28)[Kremote: Resolving deltas:  42% (12/28)[Kremote: Resolving deltas:  46% (13/28)[Kremote: Resolving deltas:  50% (14/28)[Kremote: Resolving deltas:  53% (15/28)[Kremote: Resolving deltas:  57% (16/28)[Kremote: Resolving deltas:  60% (17/28)[Kremote: Resolving deltas:  64% (18/28)[Kremote: Resolving deltas:  67% (19/28)[Kremote: Resolving deltas:  71% (20/28)[Kremote: Resolving deltas:  75% (21/28)[Kremote: Resolving deltas:  78% (22/28)[Kremote: Resolving deltas:  82% (23/28)[Kremote: Resolving deltas:  85% (24/28)[Kremote: Resolving deltas:  89% (25/28)[Kremote: Resolving deltas:  92% (26/28)[Kremote: Resolving deltas:  96% (27/28)[Kremote: Resolving deltas: 100% (28/28)[Kremote: Resolving deltas: 100% (28/28), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   d9165f65c..586a24e5a  HEAD -> main
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
Already up to date.
{"txid": "bab331878239984afca66705fd9cc8bf37b63c2e1c83e5be3340417be0f21eb5", "height": 962098, "exists": false, "opReturn": ["6a4c5058325baec31270c7352255275688ef379556f3caa0c6bfd21af2f42fbca5acede1e78abc6791395f29cdbb349944b717260556b30b9f6b7d92a814ac4b20ee8e1c2dcb000eae310206000d536100308a"], "path": "data/transactions/bitcoin/2026-W33/962098/ba/bab331878239984afca66705fd9cc8bf37b63c2e1c83e5be3340417be0f21eb5.json"}
{"txid": "e1fa5dea9c73bbc93bb50c32f505d4081a2877755010359f66e323050b85adf8", "height": 962098, "exists": false, "opReturn": ["6a4c5058325baec31270c7352255275688ef379556f3caa0c6bfd21af2f42fbca5acede1e78abc6791395f29cdbb349944b717260556b30b9f6b7d92a814ac4b20ee8e1c2dcb000eae310206000e2eb000118a"], "path": "data/transactions/bitcoin/2026-W33/962098/e1/e1fa5dea9c73bbc93bb50c32f505d4081a2877755010359f66e323050b85adf8.json"}
{"txid": "3d4023d40cfec85ce16f0da707e27bf57ed3e6d81d89145abec3f8385b2b511b", "height": 962098, "exists": false, "opReturn": ["6a4c5058325baec31270c7352255275688ef379556f3caa0c6bfd21af2f42fbca5acede1e78abc6791395f29cdbb349944b717260556b30b9f6b7d92a814ac4b20ee8e1c2dcb000eae310206000d3dbc00e08a"], "path": "data/transactions/bitcoin/2026-W33/962098/3d/3d4023d40cfec85ce16f0da707e27bf57ed3e6d81d89145abec3f8385b2b511b.json"}
{"txid": "39e53d4f57ad196b573161fa040b442653f024cd9f6d62351d21e830f3ca8e4b", "height": 962098, "exists": false, "opReturn": ["6a4c5058325baec31270c7352255275688ef379556f3caa0c6bfd21af2f42fbca5acede1e78abc6791395f29cdbb349944b717260556b30b9f6b7d92a814ac4b20ee8e1c2dcb000eae310206000d4edc000c8a"], "path": "data/transactions/bitcoin/2026-W33/962098/39/39e53d4f57ad196b573161fa040b442653f024cd9f6d62351d21e830f3ca8e4b.json"}
{"txid": "f5d543a0cda75333d9b1842346c10f3db3b39f244f984511884a0062851280cd", "height": 962097, "exists": false, "opReturn": ["6a4c5058325b086a99176654e12d1cf1e31aff0970ca33f882c8075601d106d3001aec4439c3e11c3e5195f5bb2be44b5ad84fea19dbd6c9d8c71b6b51ef2f4d7eb2c2516fe0000eae2f0420000e2eb0001189"], "path": "data/transactions/bitcoin/2026-W33/962097/f5/f5d543a0cda75333d9b1842346c10f3db3b39f244f984511884a0062851280cd.json"}
{"txid": "17c3a8175a80a59ffd0d90a15a2a917bd85472c70a3e97e8e95f13ef72de96a1", "height": 962097, "exists": false, "opReturn": ["6a4c5058325b086a99176654e12d1cf1e31aff0970ca33f882c8075601d106d3001aec4439c3e11c3e5195f5bb2be44b5ad84fea19dbd6c9d8c71b6b51ef2f4d7eb2c2516fe0000eae2f0420000d3dbc00e089"], "path": "data/transactions/bitcoin/2026-W33/962097/17/17c3a8175a80a59ffd0d90a15a2a917bd85472c70a3e97e8e95f13ef72de96a1.json"}
{"txid": "712d75fd311a9583776e3f93890faed162db1fec323590e79989a604147cb000", "height": 962097, "exists": false, "opReturn": ["6a4c5058325b086a99176654e12d1cf1e31aff0970ca33f882c8075601d106d3001aec4439c3e11c3e5195f5bb2be44b5ad84fea19dbd6c9d8c71b6b51ef2f4d7eb2c2516fe0000eae2f0420000d5361003089"], "path": "data/transactions/bitcoin/2026-W33/962097/71/712d75fd311a9583776e3f93890faed162db1fec323590e79989a604147cb000.json"}
{"txid": "d73256aab7578b15ea25ad6163c3873d54fb37cd7db1a00e48b8880a80bdad8d", "height": 962097, "exists": false, "opReturn": ["6a4c5058325b086a99176654e12d1cf1e31aff0970ca33f882c8075601d106d3001aec4439c3e11c3e5195f5bb2be44b5ad84fea19dbd6c9d8c71b6b51ef2f4d7eb2c2516fe0000eae2f0420000e56ef000489"], "path": "data/transactions/bitcoin/2026-W33/962097/d7/d73256aab7578b15ea25ad6163c3873d54fb37cd7db1a00e48b8880a80bdad8d.json"}
{"txid": "9adef1ff7109fe1006a18272ffb1d91755d6b77f95ffddc192a832a84f8511dc", "height": 962097, "exists": false, "opReturn": ["6a4c5058325b086a99176654e12d1cf1e31aff0970ca33f882c8075601d106d3001aec4439c3e11c3e5195f5bb2be44b5ad84fea19dbd6c9d8c71b6b51ef2f4d7eb2c2516fe0000eae2f0420000d4edc000c89"], "path": "data/transactions/bitcoin/2026-W33/962097/9a/9adef1ff7109fe1006a18272ffb1d91755d6b77f95ffddc192a832a84f8511dc.json"}
{"txid": "5ffecc22b88eab65dbff2af2feae568d43ffb1881e00f93ec56a3706eed149ea", "height": 962095, "exists": false, "opReturn": ["6a4c5058325be1350d79979af490e7ed0f896b2cb23e522a9ea629e8f5b1a89d19d20190c4edf311b0551ed6ea55a8ccbc1f6d3526f916c6c3df518e24114e36ff432ce749e9000eae2e02eb000e56ef00048c"], "path": "data/transactions/bitcoin/2026-W33/962095/5f/5ffecc22b88eab65dbff2af2feae568d43ffb1881e00f93ec56a3706eed149ea.json"}
{"txid": "99a3aadc75de8afa5876b77f9a004722378537dac573d0186c6155c5f1e0bc57", "height": 962095, "exists": false, "opReturn": ["6a4c5058325be1350d79979af490e7ed0f896b2cb23e522a9ea629e8f5b1a89d19d20190c4edf311b0551ed6ea55a8ccbc1f6d3526f916c6c3df518e24114e36ff432ce749e9000eae2e02eb000d536100308c"], "path": "data/transactions/bitcoin/2026-W33/962095/99/99a3aadc75de8afa5876b77f9a004722378537dac573d0186c6155c5f1e0bc57.json"}
{"txid": "cd44b2c7515f5d223529958e15a9be96995b124cd2990cbe5a0edc563d8269c0", "height": 962095, "exists": false, "opReturn": ["6a4c5058325be1350d79979af490e7ed0f896b2cb23e522a9ea629e8f5b1a89d19d20190c4edf311b0551ed6ea55a8ccbc1f6d3526f916c6c3df518e24114e36ff432ce749e9000eae2e02eb000d4edc000c8c"], "path": "data/transactions/bitcoin/2026-W33/962095/cd/cd44b2c7515f5d223529958e15a9be96995b124cd2990cbe5a0edc563d8269c0.json"}
{"txid": "86759f6b8fa2f4c98ad5e1ee384db41d5506049eb64073f59d44e09d9e58bfa6", "height": 962095, "exists": false, "opReturn": ["6a4c5058325be1350d79979af490e7ed0f896b2cb23e522a9ea629e8f5b1a89d19d20190c4edf311b0551ed6ea55a8ccbc1f6d3526f916c6c3df518e24114e36ff432ce749e9000eae2e02eb000e2eb000118c"], "path": "data/transactions/bitcoin/2026-W33/962095/86/86759f6b8fa2f4c98ad5e1ee384db41d5506049eb64073f59d44e09d9e58bfa6.json"}
{"txid": "64bf63f8255de214c8baff04acca2de478f9680587e5fa234e8652b9ab5a2620", "height": 962095, "exists": false, "opReturn": ["6a4c5058325be1350d79979af490e7ed0f896b2cb23e522a9ea629e8f5b1a89d19d20190c4edf311b0551ed6ea55a8ccbc1f6d3526f916c6c3df518e24114e36ff432ce749e9000eae2e02eb000d3dbc00e08c"], "path": "data/transactions/bitcoin/2026-W33/962095/64/64bf63f8255de214c8baff04acca2de478f9680587e5fa234e8652b9ab5a2620.json"}
{"txid": "a02057e07cb6306a3a1048fb52961a037c612a19216408d49370a0d5c8b62fbb", "height": 962094, "exists": false, "opReturn": ["6a4c5058325b054daa350beabc1cbf6833a8a0f0f2f79030d4f0a5357576b529f67481d039b8f96d2eb247c23f0fbd9e16ee26be887bcc1cf6aa1a1bd119fc78779726ccb8a6000eae2c0115000d536100308b"], "path": "data/transactions/bitcoin/2026-W33/962094/a0/a02057e07cb6306a3a1048fb52961a037c612a19216408d49370a0d5c8b62fbb.json"}
{"txid": "dec9c97f9be7f0a4f657f9173659065ce65d41208773e76a5927a53581470134", "height": 962094, "exists": false, "opReturn": ["6a4c5058325b054daa350beabc1cbf6833a8a0f0f2f79030d4f0a5357576b529f67481d039b8f96d2eb247c23f0fbd9e16ee26be887bcc1cf6aa1a1bd119fc78779726ccb8a6000eae2c0115000e56ef00048b"], "path": "data/transactions/bitcoin/2026-W33/962094/de/dec9c97f9be7f0a4f657f9173659065ce65d41208773e76a5927a53581470134.json"}
{"txid": "668b966125e88a9f8f9ca42ebc0ed079b3b39011570261cc32c7ae41410a75d9", "height": 962094, "exists": false, "opReturn": ["6a4c5058325b054daa350beabc1cbf6833a8a0f0f2f79030d4f0a5357576b529f67481d039b8f96d2eb247c23f0fbd9e16ee26be887bcc1cf6aa1a1bd119fc78779726ccb8a6000eae2c0115000e2eb000118b"], "path": "data/transactions/bitcoin/2026-W33/962094/66/668b966125e88a9f8f9ca42ebc0ed079b3b39011570261cc32c7ae41410a75d9.json"}
{"txid": "40c0ae996afd8175a1449a716b930923f99682b8bf7b6c90ec83460f33d01687", "height": 962094, "exists": false, "opReturn": ["6a4c5058325b054daa350beabc1cbf6833a8a0f0f2f79030d4f0a5357576b529f67481d039b8f96d2eb247c23f0fbd9e16ee26be887bcc1cf6aa1a1bd119fc78779726ccb8a6000eae2c0115000d3dbc00e08b"], "path": "data/transactions/bitcoin/2026-W33/962094/40/40c0ae996afd8175a1449a716b930923f99682b8bf7b6c90ec83460f33d01687.json"}
{"txid": "8588c4d32a052bb78abe159ab7869827731affabfd9d3f0d5befa161f40e90e2", "height": 962094, "exists": false, "opReturn": ["6a4c5058325b054daa350beabc1cbf6833a8a0f0f2f79030d4f0a5357576b529f67481d039b8f96d2eb247c23f0fbd9e16ee26be887bcc1cf6aa1a1bd119fc78779726ccb8a6000eae2c0115000d4edc000c8b"], "path": "data/transactions/bitcoin/2026-W33/962094/85/8588c4d32a052bb78abe159ab7869827731affabfd9d3f0d5befa161f40e90e2.json"}
{"txid": "7d9276b1b481cbd85d907d313ab35914737c037b2425402dca5827f141220a8b", "height": 962092, "exists": false, "opReturn": ["6a4c5058325bbde12af1890c25e6b3c2140c013ac797582777f081aaf57377baf273bf3bb45464ea36945f6222a0aeb95dbf38dfec33a72e3b417b1e38b6a3aa6d389d33190f000eae2b0059000e56ef000489"], "path": "data/transactions/bitcoin/2026-W33/962092/7d/7d9276b1b481cbd85d907d313ab35914737c037b2425402dca5827f141220a8b.json"}
{"txid": "1e466cc1eb9d5921af8ab4839b3ba4411748c4c2adcbe9f01a48c348bd3a3b0f", "height": 962092, "exists": false, "opReturn": ["6a4c5058325bbde12af1890c25e6b3c2140c013ac797582777f081aaf57377baf273bf3bb45464ea36945f6222a0aeb95dbf38dfec33a72e3b417b1e38b6a3aa6d389d33190f000eae2b0059000d5361003089"], "path": "data/transactions/bitcoin/2026-W33/962092/1e/1e466cc1eb9d5921af8ab4839b3ba4411748c4c2adcbe9f01a48c348bd3a3b0f.json"}
{"txid": "02701bef4045e58b4ed7440f064c9cc4da0aff931bb78f9e238d861fecc592ab", "height": 962092, "exists": false, "opReturn": ["6a4c5058325bbde12af1890c25e6b3c2140c013ac797582777f081aaf57377baf273bf3bb45464ea36945f6222a0aeb95dbf38dfec33a72e3b417b1e38b6a3aa6d389d33190f000eae2b0059000e2eb0001189"], "path": "data/transactions/bitcoin/2026-W33/962092/02/02701bef4045e58b4ed7440f064c9cc4da0aff931bb78f9e238d861fecc592ab.json"}
{"txid": "25b4c8d22c39697fbcfd49933c77a5973b3289b1768002faec908285c70fc5a1", "height": 962092, "exists": false, "opReturn": ["6a4c5058325bbde12af1890c25e6b3c2140c013ac797582777f081aaf57377baf273bf3bb45464ea36945f6222a0aeb95dbf38dfec33a72e3b417b1e38b6a3aa6d389d33190f000eae2b0059000d3dbc00e089"], "path": "data/transactions/bitcoin/2026-W33/962092/25/25b4c8d22c39697fbcfd49933c77a5973b3289b1768002faec908285c70fc5a1.json"}
{"txid": "0b83deabf30ee8c3236a5a4733cf06b33736a27c9ba9566dc476cdbdd93eda31", "height": 962092, "exists": false, "opReturn": ["6a4c5058325bbde12af1890c25e6b3c2140c013ac797582777f081aaf57377baf273bf3bb45464ea36945f6222a0aeb95dbf38dfec33a72e3b417b1e38b6a3aa6d389d33190f000eae2b0059000d4edc000c89"], "path": "data/transactions/bitcoin/2026-W33/962092/0b/0b83deabf30ee8c3236a5a4733cf06b33736a27c9ba9566dc476cdbdd93eda31.json"}
{"txid": "caed470006ca004ab7f624869821e7d82659196a3b3aecc3fc02fb36508fa4be", "height": 962091, "exists": false, "opReturn": ["6a4c5058325b9c8ac5561e556fab4c4c3b26e2a87c318fefd6717f975b78391e1e4cca4b6794605e9efc267d1aa81ffe400add22c8b9a510fb7f042240fc0b06dd4780622ea1000eae2a02fe000d5361003088"], "path": "data/transactions/bitcoin/2026-W33/962091/ca/caed470006ca004ab7f624869821e7d82659196a3b3aecc3fc02fb36508fa4be.json"}
{"received": 25, "written": 25, "outsideArchiveYear": 0, "olderThanArchiveYear": 0, "nextBefore": "caed470006ca004ab7f624869821e7d82659196a3b3aecc3fc02fb36508fa4be", "mode": "write"}
[main d8336ff7b] Archive Bitcoin Thunderword scan
 26 files changed, 1631 insertions(+), 1 deletion(-)
 create mode 100644 data/transactions/bitcoin/2026-W33/962091/ca/caed470006ca004ab7f624869821e7d82659196a3b3aecc3fc02fb36508fa4be.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962092/02/02701bef4045e58b4ed7440f064c9cc4da0aff931bb78f9e238d861fecc592ab.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962092/0b/0b83deabf30ee8c3236a5a4733cf06b33736a27c9ba9566dc476cdbdd93eda31.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962092/1e/1e466cc1eb9d5921af8ab4839b3ba4411748c4c2adcbe9f01a48c348bd3a3b0f.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962092/25/25b4c8d22c39697fbcfd49933c77a5973b3289b1768002faec908285c70fc5a1.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962092/7d/7d9276b1b481cbd85d907d313ab35914737c037b2425402dca5827f141220a8b.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962094/40/40c0ae996afd8175a1449a716b930923f99682b8bf7b6c90ec83460f33d01687.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962094/66/668b966125e88a9f8f9ca42ebc0ed079b3b39011570261cc32c7ae41410a75d9.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962094/85/8588c4d32a052bb78abe159ab7869827731affabfd9d3f0d5befa161f40e90e2.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962094/a0/a02057e07cb6306a3a1048fb52961a037c612a19216408d49370a0d5c8b62fbb.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962094/de/dec9c97f9be7f0a4f657f9173659065ce65d41208773e76a5927a53581470134.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962095/5f/5ffecc22b88eab65dbff2af2feae568d43ffb1881e00f93ec56a3706eed149ea.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962095/64/64bf63f8255de214c8baff04acca2de478f9680587e5fa234e8652b9ab5a2620.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962095/86/86759f6b8fa2f4c98ad5e1ee384db41d5506049eb64073f59d44e09d9e58bfa6.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962095/99/99a3aadc75de8afa5876b77f9a004722378537dac573d0186c6155c5f1e0bc57.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962095/cd/cd44b2c7515f5d223529958e15a9be96995b124cd2990cbe5a0edc563d8269c0.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962097/17/17c3a8175a80a59ffd0d90a15a2a917bd85472c70a3e97e8e95f13ef72de96a1.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962097/71/712d75fd311a9583776e3f93890faed162db1fec323590e79989a604147cb000.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962097/9a/9adef1ff7109fe1006a18272ffb1d91755d6b77f95ffddc192a832a84f8511dc.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962097/d7/d73256aab7578b15ea25ad6163c3873d54fb37cd7db1a00e48b8880a80bdad8d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962097/f5/f5d543a0cda75333d9b1842346c10f3db3b39f244f984511884a0062851280cd.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962098/39/39e53d4f57ad196b573161fa040b442653f024cd9f6d62351d21e830f3ca8e4b.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962098/3d/3d4023d40cfec85ce16f0da707e27bf57ed3e6d81d89145abec3f8385b2b511b.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962098/ba/bab331878239984afca66705fd9cc8bf37b63c2e1c83e5be3340417be0f21eb5.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962098/e1/e1fa5dea9c73bbc93bb50c32f505d4081a2877755010359f66e323050b85adf8.json
Enumerating objects: 74, done.
Counting objects:   1% (1/74)Counting objects:   2% (2/74)Counting objects:   4% (3/74)Counting objects:   5% (4/74)Counting objects:   6% (5/74)Counting objects:   8% (6/74)Counting objects:   9% (7/74)Counting objects:  10% (8/74)Counting objects:  12% (9/74)Counting objects:  13% (10/74)Counting objects:  14% (11/74)Counting objects:  16% (12/74)Counting objects:  17% (13/74)Counting objects:  18% (14/74)Counting objects:  20% (15/74)Counting objects:  21% (16/74)Counting objects:  22% (17/74)Counting objects:  24% (18/74)Counting objects:  25% (19/74)Counting objects:  27% (20/74)Counting objects:  28% (21/74)Counting objects:  29% (22/74)Counting objects:  31% (23/74)Counting objects:  32% (24/74)Counting objects:  33% (25/74)Counting objects:  35% (26/74)Counting objects:  36% (27/74)Counting objects:  37% (28/74)Counting objects:  39% (29/74)Counting objects:  40% (30/74)Counting objects:  41% (31/74)Counting objects:  43% (32/74)Counting objects:  44% (33/74)Counting objects:  45% (34/74)Counting objects:  47% (35/74)Counting objects:  48% (36/74)Counting objects:  50% (37/74)Counting objects:  51% (38/74)Counting objects:  52% (39/74)Counting objects:  54% (40/74)Counting objects:  55% (41/74)Counting objects:  56% (42/74)Counting objects:  58% (43/74)Counting objects:  59% (44/74)Counting objects:  60% (45/74)Counting objects:  62% (46/74)Counting objects:  63% (47/74)Counting objects:  64% (48/74)Counting objects:  66% (49/74)Counting objects:  67% (50/74)Counting objects:  68% (51/74)Counting objects:  70% (52/74)Counting objects:  71% (53/74)Counting objects:  72% (54/74)Counting objects:  74% (55/74)Counting objects:  75% (56/74)Counting objects:  77% (57/74)Counting objects:  78% (58/74)Counting objects:  79% (59/74)Counting objects:  81% (60/74)Counting objects:  82% (61/74)Counting objects:  83% (62/74)Counting objects:  85% (63/74)Counting objects:  86% (64/74)Counting objects:  87% (65/74)Counting objects:  89% (66/74)Counting objects:  90% (67/74)Counting objects:  91% (68/74)Counting objects:  93% (69/74)Counting objects:  94% (70/74)Counting objects:  95% (71/74)Counting objects:  97% (72/74)Counting objects:  98% (73/74)Counting objects: 100% (74/74)Counting objects: 100% (74/74), done.
Delta compression using up to 2 threads
Compressing objects:   1% (1/63)Compressing objects:   3% (2/63)Compressing objects:   4% (3/63)Compressing objects:   6% (4/63)Compressing objects:   7% (5/63)Compressing objects:   9% (6/63)Compressing objects:  11% (7/63)Compressing objects:  12% (8/63)Compressing objects:  14% (9/63)Compressing objects:  15% (10/63)Compressing objects:  17% (11/63)Compressing objects:  19% (12/63)Compressing objects:  20% (13/63)Compressing objects:  22% (14/63)Compressing objects:  23% (15/63)Compressing objects:  25% (16/63)Compressing objects:  26% (17/63)Compressing objects:  28% (18/63)Compressing objects:  30% (19/63)Compressing objects:  31% (20/63)Compressing objects:  33% (21/63)Compressing objects:  34% (22/63)Compressing objects:  36% (23/63)Compressing objects:  38% (24/63)Compressing objects:  39% (25/63)Compressing objects:  41% (26/63)Compressing objects:  42% (27/63)Compressing objects:  44% (28/63)Compressing objects:  46% (29/63)Compressing objects:  47% (30/63)Compressing objects:  49% (31/63)Compressing objects:  50% (32/63)Compressing objects:  52% (33/63)Compressing objects:  53% (34/63)Compressing objects:  55% (35/63)Compressing objects:  57% (36/63)Compressing objects:  58% (37/63)Compressing objects:  60% (38/63)Compressing objects:  61% (39/63)Compressing objects:  63% (40/63)Compressing objects:  65% (41/63)Compressing objects:  66% (42/63)Compressing objects:  68% (43/63)Compressing objects:  69% (44/63)Compressing objects:  71% (45/63)Compressing objects:  73% (46/63)Compressing objects:  74% (47/63)Compressing objects:  76% (48/63)Compressing objects:  77% (49/63)Compressing objects:  79% (50/63)Compressing objects:  80% (51/63)Compressing objects:  82% (52/63)Compressing objects:  84% (53/63)Compressing objects:  85% (54/63)Compressing objects:  87% (55/63)Compressing objects:  88% (56/63)Compressing objects:  90% (57/63)Compressing objects:  92% (58/63)Compressing objects:  93% (59/63)Compressing objects:  95% (60/63)Compressing objects:  96% (61/63)Compressing objects:  98% (62/63)Compressing objects: 100% (63/63)Compressing objects: 100% (63/63), done.
Writing objects:   1% (1/65)Writing objects:   3% (2/65)Writing objects:   4% (3/65)Writing objects:   6% (4/65)Writing objects:   7% (5/65)Writing objects:   9% (6/65)Writing objects:  10% (7/65)Writing objects:  12% (8/65)Writing objects:  13% (9/65)Writing objects:  15% (10/65)Writing objects:  16% (11/65)Writing objects:  18% (12/65)Writing objects:  20% (13/65)Writing objects:  21% (14/65)Writing objects:  24% (16/65)Writing objects:  26% (17/65)Writing objects:  29% (19/65)Writing objects:  30% (20/65)Writing objects:  32% (21/65)Writing objects:  38% (25/65)Writing objects:  40% (26/65)Writing objects:  41% (27/65)Writing objects:  43% (28/65)Writing objects:  44% (29/65)Writing objects:  46% (30/65)Writing objects:  47% (31/65)Writing objects:  49% (32/65)Writing objects:  50% (33/65)Writing objects:  52% (34/65)Writing objects:  53% (35/65)Writing objects:  55% (36/65)Writing objects:  56% (37/65)Writing objects:  58% (38/65)Writing objects:  60% (39/65)Writing objects:  61% (40/65)Writing objects:  63% (41/65)Writing objects:  64% (42/65)Writing objects:  66% (43/65)Writing objects:  67% (44/65)Writing objects:  69% (45/65)Writing objects:  70% (46/65)Writing objects:  72% (47/65)Writing objects:  73% (48/65)Writing objects:  75% (49/65)Writing objects:  76% (50/65)Writing objects:  78% (51/65)Writing objects:  80% (52/65)Writing objects:  81% (53/65)Writing objects:  83% (54/65)Writing objects:  84% (55/65)Writing objects:  86% (56/65)Writing objects:  87% (57/65)Writing objects:  89% (58/65)Writing objects:  90% (59/65)Writing objects:  92% (60/65)Writing objects:  93% (61/65)Writing objects:  95% (62/65)Writing objects:  96% (63/65)Writing objects:  98% (64/65)Writing objects: 100% (65/65)Writing objects: 100% (65/65), 15.95 KiB | 1.45 MiB/s, done.
Total 65 (delta 29), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/29)[Kremote: Resolving deltas:   3% (1/29)[Kremote: Resolving deltas:   6% (2/29)[Kremote: Resolving deltas:  10% (3/29)[Kremote: Resolving deltas:  13% (4/29)[Kremote: Resolving deltas:  17% (5/29)[Kremote: Resolving deltas:  20% (6/29)[Kremote: Resolving deltas:  24% (7/29)[Kremote: Resolving deltas:  27% (8/29)[Kremote: Resolving deltas:  31% (9/29)[Kremote: Resolving deltas:  34% (10/29)[Kremote: Resolving deltas:  37% (11/29)[Kremote: Resolving deltas:  41% (12/29)[Kremote: Resolving deltas:  44% (13/29)[Kremote: Resolving deltas:  48% (14/29)[Kremote: Resolving deltas:  51% (15/29)[Kremote: Resolving deltas:  55% (16/29)[Kremote: Resolving deltas:  58% (17/29)[Kremote: Resolving deltas:  62% (18/29)[Kremote: Resolving deltas:  65% (19/29)[Kremote: Resolving deltas:  68% (20/29)[Kremote: Resolving deltas:  72% (21/29)[Kremote: Resolving deltas:  75% (22/29)[Kremote: Resolving deltas:  79% (23/29)[Kremote: Resolving deltas:  82% (24/29)[Kremote: Resolving deltas:  86% (25/29)[Kremote: Resolving deltas:  89% (26/29)[Kremote: Resolving deltas:  93% (27/29)[Kremote: Resolving deltas:  96% (28/29)[Kremote: Resolving deltas: 100% (29/29)[Kremote: Resolving deltas: 100% (29/29), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   586a24e5a..d8336ff7b  HEAD -> main
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
Already up to date.
{"txid": "87779e7eb6fe923a39abc8a01109a7146a281bbe9dd1e4cd659c92d444585073", "height": 962091, "exists": false, "opReturn": ["6a4c5058325b9c8ac5561e556fab4c4c3b26e2a87c318fefd6717f975b78391e1e4cca4b6794605e9efc267d1aa81ffe400add22c8b9a510fb7f042240fc0b06dd4780622ea1000eae2a02fe000e56ef000488"], "path": "data/transactions/bitcoin/2026-W33/962091/87/87779e7eb6fe923a39abc8a01109a7146a281bbe9dd1e4cd659c92d444585073.json"}
{"txid": "7cd5cd278a207786a90229425be15daeb34c63c45436fac3815431d4950ef6ae", "height": 962091, "exists": false, "opReturn": ["6a4c5058325b9c8ac5561e556fab4c4c3b26e2a87c318fefd6717f975b78391e1e4cca4b6794605e9efc267d1aa81ffe400add22c8b9a510fb7f042240fc0b06dd4780622ea1000eae2a02fe000e2eb0001188"], "path": "data/transactions/bitcoin/2026-W33/962091/7c/7cd5cd278a207786a90229425be15daeb34c63c45436fac3815431d4950ef6ae.json"}
{"txid": "5792c875f0aaa93ab8dfc8d1e9b587541974a2f406cc86f7e06a8cd15b30bb77", "height": 962091, "exists": false, "opReturn": ["6a4c5058325b9c8ac5561e556fab4c4c3b26e2a87c318fefd6717f975b78391e1e4cca4b6794605e9efc267d1aa81ffe400add22c8b9a510fb7f042240fc0b06dd4780622ea1000eae2a02fe000d4edc000c88"], "path": "data/transactions/bitcoin/2026-W33/962091/57/5792c875f0aaa93ab8dfc8d1e9b587541974a2f406cc86f7e06a8cd15b30bb77.json"}
{"txid": "24272f8c3cded005eb274043c055a87a1331e00f7313e821c3b9b12f2b71b721", "height": 962091, "exists": false, "opReturn": ["6a4c5058325b9c8ac5561e556fab4c4c3b26e2a87c318fefd6717f975b78391e1e4cca4b6794605e9efc267d1aa81ffe400add22c8b9a510fb7f042240fc0b06dd4780622ea1000eae2a02fe000d3dbc00e088"], "path": "data/transactions/bitcoin/2026-W33/962091/24/24272f8c3cded005eb274043c055a87a1331e00f7313e821c3b9b12f2b71b721.json"}
{"txid": "55717bd59a7b352e71d5ad26649430e76fe00d8da95a5dd1cc2181510f1e3a10", "height": 962090, "exists": false, "opReturn": ["6a4c5058325b70131e8971e4e7b639c04a871db28e6e5c9abf33a8047c3ec5de4658d849eede6f4cd7f4578e1be32a5f8a24fe45f7e0de83561f135722a6fd22ca79c342ebd9000eae2902eb000e56ef00048c"], "path": "data/transactions/bitcoin/2026-W33/962090/55/55717bd59a7b352e71d5ad26649430e76fe00d8da95a5dd1cc2181510f1e3a10.json"}
{"txid": "724546fc434d684aa1743f521607aa72dd08467682b12149dc1f5ec54dfa2aa0", "height": 962090, "exists": false, "opReturn": ["6a4c5058325b70131e8971e4e7b639c04a871db28e6e5c9abf33a8047c3ec5de4658d849eede6f4cd7f4578e1be32a5f8a24fe45f7e0de83561f135722a6fd22ca79c342ebd9000eae2902eb000d536100308c"], "path": "data/transactions/bitcoin/2026-W33/962090/72/724546fc434d684aa1743f521607aa72dd08467682b12149dc1f5ec54dfa2aa0.json"}
{"txid": "cfed098315b4ed6cdcd9f9eaae1dff0b7f9de0aea1f99e34310895b833d30f28", "height": 962090, "exists": false, "opReturn": ["6a4c5058325b70131e8971e4e7b639c04a871db28e6e5c9abf33a8047c3ec5de4658d849eede6f4cd7f4578e1be32a5f8a24fe45f7e0de83561f135722a6fd22ca79c342ebd9000eae2902eb000e2eb000118c"], "path": "data/transactions/bitcoin/2026-W33/962090/cf/cfed098315b4ed6cdcd9f9eaae1dff0b7f9de0aea1f99e34310895b833d30f28.json"}
{"txid": "f7c5869e2c8d5403c697ba96f97093e5f4072799e58aa6fe441328c19b4a4214", "height": 962090, "exists": false, "opReturn": ["6a4c5058325b70131e8971e4e7b639c04a871db28e6e5c9abf33a8047c3ec5de4658d849eede6f4cd7f4578e1be32a5f8a24fe45f7e0de83561f135722a6fd22ca79c342ebd9000eae2902eb000d3dbc00e08c"], "path": "data/transactions/bitcoin/2026-W33/962090/f7/f7c5869e2c8d5403c697ba96f97093e5f4072799e58aa6fe441328c19b4a4214.json"}
{"txid": "69eff6679d552ef8d5a942ec52c9c124888cf1f846443c997f8c1636768dcd10", "height": 962090, "exists": false, "opReturn": ["6a4c5058325b70131e8971e4e7b639c04a871db28e6e5c9abf33a8047c3ec5de4658d849eede6f4cd7f4578e1be32a5f8a24fe45f7e0de83561f135722a6fd22ca79c342ebd9000eae2902eb000d4edc000c8c"], "path": "data/transactions/bitcoin/2026-W33/962090/69/69eff6679d552ef8d5a942ec52c9c124888cf1f846443c997f8c1636768dcd10.json"}
{"txid": "a1b0da4905df536c255a88831232407690469773eb8e5e09fc7f951b6b2e04f3", "height": 962089, "exists": false, "opReturn": ["6a4c5058325bd4f246fdd520a1f1ee93449282856dca714e409333acf05c428d94cf3c33e37a0faa0b7f8219352aeabf666cad5799132ee1db0823e51d7c3d68a0c86dab4e0d000eae2801f6000e56ef00048b"], "path": "data/transactions/bitcoin/2026-W33/962089/a1/a1b0da4905df536c255a88831232407690469773eb8e5e09fc7f951b6b2e04f3.json"}
{"txid": "d24c5f661695c82ee24bf1d4aca25228f534344959b8b27fb9b0a3d6f9f2f896", "height": 962089, "exists": false, "opReturn": ["6a4c5058325bd4f246fdd520a1f1ee93449282856dca714e409333acf05c428d94cf3c33e37a0faa0b7f8219352aeabf666cad5799132ee1db0823e51d7c3d68a0c86dab4e0d000eae2801f6000d536100308b"], "path": "data/transactions/bitcoin/2026-W33/962089/d2/d24c5f661695c82ee24bf1d4aca25228f534344959b8b27fb9b0a3d6f9f2f896.json"}
{"txid": "eb8cc38a9e64ea81b1486c6b206c82eca76f6b758dee38c9bf8c22b8c9a8229c", "height": 962089, "exists": false, "opReturn": ["6a4c5058325bd4f246fdd520a1f1ee93449282856dca714e409333acf05c428d94cf3c33e37a0faa0b7f8219352aeabf666cad5799132ee1db0823e51d7c3d68a0c86dab4e0d000eae2801f6000e2eb000118b"], "path": "data/transactions/bitcoin/2026-W33/962089/eb/eb8cc38a9e64ea81b1486c6b206c82eca76f6b758dee38c9bf8c22b8c9a8229c.json"}
{"txid": "cfcd34935118a4d3ee97e7d7c1c51ed44515e8bb2bfbaf92724d9c5d1087e325", "height": 962089, "exists": false, "opReturn": ["6a4c5058325bd4f246fdd520a1f1ee93449282856dca714e409333acf05c428d94cf3c33e37a0faa0b7f8219352aeabf666cad5799132ee1db0823e51d7c3d68a0c86dab4e0d000eae2801f6000d4edc000c8b"], "path": "data/transactions/bitcoin/2026-W33/962089/cf/cfcd34935118a4d3ee97e7d7c1c51ed44515e8bb2bfbaf92724d9c5d1087e325.json"}
{"txid": "d43f3c975934576fbc5316f179d507649bfd614204911723596a976cd3d8c1ba", "height": 962089, "exists": false, "opReturn": ["6a4c5058325bd4f246fdd520a1f1ee93449282856dca714e409333acf05c428d94cf3c33e37a0faa0b7f8219352aeabf666cad5799132ee1db0823e51d7c3d68a0c86dab4e0d000eae2801f6000d3dbc00e08b"], "path": "data/transactions/bitcoin/2026-W33/962089/d4/d43f3c975934576fbc5316f179d507649bfd614204911723596a976cd3d8c1ba.json"}
{"txid": "48687fb4382c07dca1bb8e3fbb901602e0046b9c35c519ff027fcc909c60f31a", "height": 962088, "exists": false, "opReturn": ["6a4c5058325bd61d21f91afec3cd87abe9f2941df07dcc7456a0ebc9d7340198eca2e98ed29aa53e58697877b3b6e80218db990172f8e45c6a97e49f28a684761d6ce7dbb621000eae270343000e56ef00048a"], "path": "data/transactions/bitcoin/2026-W33/962088/48/48687fb4382c07dca1bb8e3fbb901602e0046b9c35c519ff027fcc909c60f31a.json"}
{"txid": "f7f5cf7d8c48da93ca02cf522fb526d4005ff13c52a36ad528941195ab6bd461", "height": 962088, "exists": false, "opReturn": ["6a4c5058325bd61d21f91afec3cd87abe9f2941df07dcc7456a0ebc9d7340198eca2e98ed29aa53e58697877b3b6e80218db990172f8e45c6a97e49f28a684761d6ce7dbb621000eae270343000d536100308a"], "path": "data/transactions/bitcoin/2026-W33/962088/f7/f7f5cf7d8c48da93ca02cf522fb526d4005ff13c52a36ad528941195ab6bd461.json"}
{"txid": "03a9fdac085681d0c74a1cd5bfc508bf50d1c251f3024b786a14ab11539a8c8d", "height": 962088, "exists": false, "opReturn": ["6a4c5058325bd61d21f91afec3cd87abe9f2941df07dcc7456a0ebc9d7340198eca2e98ed29aa53e58697877b3b6e80218db990172f8e45c6a97e49f28a684761d6ce7dbb621000eae270343000d4edc000c8a"], "path": "data/transactions/bitcoin/2026-W33/962088/03/03a9fdac085681d0c74a1cd5bfc508bf50d1c251f3024b786a14ab11539a8c8d.json"}
{"txid": "48881f30bb86d2e1f631464fb6146ff757a2e254e03ab50e76bed8fa795a2a85", "height": 962088, "exists": false, "opReturn": ["6a4c5058325bd61d21f91afec3cd87abe9f2941df07dcc7456a0ebc9d7340198eca2e98ed29aa53e58697877b3b6e80218db990172f8e45c6a97e49f28a684761d6ce7dbb621000eae270343000e2eb000118a"], "path": "data/transactions/bitcoin/2026-W33/962088/48/48881f30bb86d2e1f631464fb6146ff757a2e254e03ab50e76bed8fa795a2a85.json"}
{"txid": "1d11d501b9b1ede6fe189167ca910240a9baa1d0590387daa3f69713d7bbbd94", "height": 962088, "exists": false, "opReturn": ["6a4c5058325bd61d21f91afec3cd87abe9f2941df07dcc7456a0ebc9d7340198eca2e98ed29aa53e58697877b3b6e80218db990172f8e45c6a97e49f28a684761d6ce7dbb621000eae270343000d3dbc00e08a"], "path": "data/transactions/bitcoin/2026-W33/962088/1d/1d11d501b9b1ede6fe189167ca910240a9baa1d0590387daa3f69713d7bbbd94.json"}
{"txid": "98d739126f9c056185287dc0856de8143a28ed26f5a9105b05331f1a03ea318d", "height": 962087, "exists": false, "opReturn": ["6a4c5058325b4feae6db218a06b96a389c9f7690693e15883a4fdd943c0f6283b5eeb66f96618a70ebfed2d73fad7ae6c8a731ccf8571f4572ba26086d3f56fdb62164114bf0000eae260126000e56ef000489"], "path": "data/transactions/bitcoin/2026-W33/962087/98/98d739126f9c056185287dc0856de8143a28ed26f5a9105b05331f1a03ea318d.json"}
{"txid": "fc8eb0423cb835bf42941252bd009d1e4bfd9eea17ab6eb5186d4e1b1bfbec2c", "height": 962087, "exists": false, "opReturn": ["6a4c5058325b4feae6db218a06b96a389c9f7690693e15883a4fdd943c0f6283b5eeb66f96618a70ebfed2d73fad7ae6c8a731ccf8571f4572ba26086d3f56fdb62164114bf0000eae260126000d5361003089"], "path": "data/transactions/bitcoin/2026-W33/962087/fc/fc8eb0423cb835bf42941252bd009d1e4bfd9eea17ab6eb5186d4e1b1bfbec2c.json"}
{"txid": "648d8c2583924a9195103c97c1f1be853860cf7c1d88dd832a1bad245da1a703", "height": 962087, "exists": false, "opReturn": ["6a4c5058325b4feae6db218a06b96a389c9f7690693e15883a4fdd943c0f6283b5eeb66f96618a70ebfed2d73fad7ae6c8a731ccf8571f4572ba26086d3f56fdb62164114bf0000eae260126000d4edc000c89"], "path": "data/transactions/bitcoin/2026-W33/962087/64/648d8c2583924a9195103c97c1f1be853860cf7c1d88dd832a1bad245da1a703.json"}
{"txid": "cf632d2eba7d67d72cf12edffc12fe2c327aa26ed8b86e4cdaa3adec3b07a67c", "height": 962087, "exists": false, "opReturn": ["6a4c5058325b4feae6db218a06b96a389c9f7690693e15883a4fdd943c0f6283b5eeb66f96618a70ebfed2d73fad7ae6c8a731ccf8571f4572ba26086d3f56fdb62164114bf0000eae260126000e2eb0001189"], "path": "data/transactions/bitcoin/2026-W33/962087/cf/cf632d2eba7d67d72cf12edffc12fe2c327aa26ed8b86e4cdaa3adec3b07a67c.json"}
{"txid": "bfb90c028a0472c544a69ebca1cc2a0542c3ffacfe7644b116162490cff12585", "height": 962087, "exists": false, "opReturn": ["6a4c5058325b4feae6db218a06b96a389c9f7690693e15883a4fdd943c0f6283b5eeb66f96618a70ebfed2d73fad7ae6c8a731ccf8571f4572ba26086d3f56fdb62164114bf0000eae260126000d3dbc00e089"], "path": "data/transactions/bitcoin/2026-W33/962087/bf/bfb90c028a0472c544a69ebca1cc2a0542c3ffacfe7644b116162490cff12585.json"}
{"txid": "3311bc39cc8d29ae32785da572e20a0fc43740f166ce5aa81d218275b70511f5", "height": 962086, "exists": false, "opReturn": ["6a4c5058325bbed76f1b5405a051658a0b637c92a23a157e4b788fa6353a824a0ba1b1fa6680c79c9e55f1916bfd2e5c808bc5b7bde1541ed0847265ed2b120e2b7490984837000eae2505f7000e56ef000488"], "path": "data/transactions/bitcoin/2026-W33/962086/33/3311bc39cc8d29ae32785da572e20a0fc43740f166ce5aa81d218275b70511f5.json"}
{"received": 25, "written": 25, "outsideArchiveYear": 0, "olderThanArchiveYear": 0, "nextBefore": "3311bc39cc8d29ae32785da572e20a0fc43740f166ce5aa81d218275b70511f5", "mode": "write"}
[main d57fb4716] Archive Bitcoin Thunderword scan
 26 files changed, 1631 insertions(+), 1 deletion(-)
 create mode 100644 data/transactions/bitcoin/2026-W33/962086/33/3311bc39cc8d29ae32785da572e20a0fc43740f166ce5aa81d218275b70511f5.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962087/64/648d8c2583924a9195103c97c1f1be853860cf7c1d88dd832a1bad245da1a703.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962087/98/98d739126f9c056185287dc0856de8143a28ed26f5a9105b05331f1a03ea318d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962087/bf/bfb90c028a0472c544a69ebca1cc2a0542c3ffacfe7644b116162490cff12585.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962087/cf/cf632d2eba7d67d72cf12edffc12fe2c327aa26ed8b86e4cdaa3adec3b07a67c.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962087/fc/fc8eb0423cb835bf42941252bd009d1e4bfd9eea17ab6eb5186d4e1b1bfbec2c.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962088/03/03a9fdac085681d0c74a1cd5bfc508bf50d1c251f3024b786a14ab11539a8c8d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962088/1d/1d11d501b9b1ede6fe189167ca910240a9baa1d0590387daa3f69713d7bbbd94.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962088/48/48687fb4382c07dca1bb8e3fbb901602e0046b9c35c519ff027fcc909c60f31a.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962088/48/48881f30bb86d2e1f631464fb6146ff757a2e254e03ab50e76bed8fa795a2a85.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962088/f7/f7f5cf7d8c48da93ca02cf522fb526d4005ff13c52a36ad528941195ab6bd461.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962089/a1/a1b0da4905df536c255a88831232407690469773eb8e5e09fc7f951b6b2e04f3.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962089/cf/cfcd34935118a4d3ee97e7d7c1c51ed44515e8bb2bfbaf92724d9c5d1087e325.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962089/d2/d24c5f661695c82ee24bf1d4aca25228f534344959b8b27fb9b0a3d6f9f2f896.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962089/d4/d43f3c975934576fbc5316f179d507649bfd614204911723596a976cd3d8c1ba.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962089/eb/eb8cc38a9e64ea81b1486c6b206c82eca76f6b758dee38c9bf8c22b8c9a8229c.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962090/55/55717bd59a7b352e71d5ad26649430e76fe00d8da95a5dd1cc2181510f1e3a10.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962090/69/69eff6679d552ef8d5a942ec52c9c124888cf1f846443c997f8c1636768dcd10.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962090/72/724546fc434d684aa1743f521607aa72dd08467682b12149dc1f5ec54dfa2aa0.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962090/cf/cfed098315b4ed6cdcd9f9eaae1dff0b7f9de0aea1f99e34310895b833d30f28.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962090/f7/f7c5869e2c8d5403c697ba96f97093e5f4072799e58aa6fe441328c19b4a4214.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962091/24/24272f8c3cded005eb274043c055a87a1331e00f7313e821c3b9b12f2b71b721.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962091/57/5792c875f0aaa93ab8dfc8d1e9b587541974a2f406cc86f7e06a8cd15b30bb77.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962091/7c/7cd5cd278a207786a90229425be15daeb34c63c45436fac3815431d4950ef6ae.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962091/87/87779e7eb6fe923a39abc8a01109a7146a281bbe9dd1e4cd659c92d444585073.json
Enumerating objects: 73, done.
Counting objects:   1% (1/73)Counting objects:   2% (2/73)Counting objects:   4% (3/73)Counting objects:   5% (4/73)Counting objects:   6% (5/73)Counting objects:   8% (6/73)Counting objects:   9% (7/73)Counting objects:  10% (8/73)Counting objects:  12% (9/73)Counting objects:  13% (10/73)Counting objects:  15% (11/73)Counting objects:  16% (12/73)Counting objects:  17% (13/73)Counting objects:  19% (14/73)Counting objects:  20% (15/73)Counting objects:  21% (16/73)Counting objects:  23% (17/73)Counting objects:  24% (18/73)Counting objects:  26% (19/73)Counting objects:  27% (20/73)Counting objects:  28% (21/73)Counting objects:  30% (22/73)Counting objects:  31% (23/73)Counting objects:  32% (24/73)Counting objects:  34% (25/73)Counting objects:  35% (26/73)Counting objects:  36% (27/73)Counting objects:  38% (28/73)Counting objects:  39% (29/73)Counting objects:  41% (30/73)Counting objects:  42% (31/73)Counting objects:  43% (32/73)Counting objects:  45% (33/73)Counting objects:  46% (34/73)Counting objects:  47% (35/73)Counting objects:  49% (36/73)Counting objects:  50% (37/73)Counting objects:  52% (38/73)Counting objects:  53% (39/73)Counting objects:  54% (40/73)Counting objects:  56% (41/73)Counting objects:  57% (42/73)Counting objects:  58% (43/73)Counting objects:  60% (44/73)Counting objects:  61% (45/73)Counting objects:  63% (46/73)Counting objects:  64% (47/73)Counting objects:  65% (48/73)Counting objects:  67% (49/73)Counting objects:  68% (50/73)Counting objects:  69% (51/73)Counting objects:  71% (52/73)Counting objects:  72% (53/73)Counting objects:  73% (54/73)Counting objects:  75% (55/73)Counting objects:  76% (56/73)Counting objects:  78% (57/73)Counting objects:  79% (58/73)Counting objects:  80% (59/73)Counting objects:  82% (60/73)Counting objects:  83% (61/73)Counting objects:  84% (62/73)Counting objects:  86% (63/73)Counting objects:  87% (64/73)Counting objects:  89% (65/73)Counting objects:  90% (66/73)Counting objects:  91% (67/73)Counting objects:  93% (68/73)Counting objects:  94% (69/73)Counting objects:  95% (70/73)Counting objects:  97% (71/73)Counting objects:  98% (72/73)Counting objects: 100% (73/73)Counting objects: 100% (73/73), done.
Delta compression using up to 2 threads
Compressing objects:   1% (1/62)Compressing objects:   3% (2/62)Compressing objects:   4% (3/62)Compressing objects:   6% (4/62)Compressing objects:   8% (5/62)Compressing objects:   9% (6/62)Compressing objects:  11% (7/62)Compressing objects:  12% (8/62)Compressing objects:  14% (9/62)Compressing objects:  16% (10/62)Compressing objects:  17% (11/62)Compressing objects:  19% (12/62)Compressing objects:  20% (13/62)Compressing objects:  22% (14/62)Compressing objects:  24% (15/62)Compressing objects:  25% (16/62)Compressing objects:  27% (17/62)Compressing objects:  29% (18/62)Compressing objects:  30% (19/62)Compressing objects:  32% (20/62)Compressing objects:  33% (21/62)Compressing objects:  35% (22/62)Compressing objects:  37% (23/62)Compressing objects:  38% (24/62)Compressing objects:  40% (25/62)Compressing objects:  41% (26/62)Compressing objects:  43% (27/62)Compressing objects:  45% (28/62)Compressing objects:  46% (29/62)Compressing objects:  48% (30/62)Compressing objects:  50% (31/62)Compressing objects:  51% (32/62)Compressing objects:  53% (33/62)Compressing objects:  54% (34/62)Compressing objects:  56% (35/62)Compressing objects:  58% (36/62)Compressing objects:  59% (37/62)Compressing objects:  61% (38/62)Compressing objects:  62% (39/62)Compressing objects:  64% (40/62)Compressing objects:  66% (41/62)Compressing objects:  67% (42/62)Compressing objects:  69% (43/62)Compressing objects:  70% (44/62)Compressing objects:  72% (45/62)Compressing objects:  74% (46/62)Compressing objects:  75% (47/62)Compressing objects:  77% (48/62)Compressing objects:  79% (49/62)Compressing objects:  80% (50/62)Compressing objects:  82% (51/62)Compressing objects:  83% (52/62)Compressing objects:  85% (53/62)Compressing objects:  87% (54/62)Compressing objects:  88% (55/62)Compressing objects:  90% (56/62)Compressing objects:  91% (57/62)Compressing objects:  93% (58/62)Compressing objects:  95% (59/62)Compressing objects:  96% (60/62)Compressing objects:  98% (61/62)Compressing objects: 100% (62/62)Compressing objects: 100% (62/62), done.
Writing objects:   1% (1/64)Writing objects:   3% (2/64)Writing objects:   4% (3/64)Writing objects:   6% (4/64)Writing objects:   7% (5/64)Writing objects:   9% (6/64)Writing objects:  10% (7/64)Writing objects:  12% (8/64)Writing objects:  14% (9/64)Writing objects:  15% (10/64)Writing objects:  17% (11/64)Writing objects:  25% (16/64)Writing objects:  26% (17/64)Writing objects:  28% (18/64)Writing objects:  31% (20/64)Writing objects:  32% (21/64)Writing objects:  34% (22/64)Writing objects:  39% (25/64)Writing objects:  40% (26/64)Writing objects:  42% (27/64)Writing objects:  43% (28/64)Writing objects:  45% (29/64)Writing objects:  46% (30/64)Writing objects:  48% (31/64)Writing objects:  50% (32/64)Writing objects:  51% (33/64)Writing objects:  53% (34/64)Writing objects:  54% (35/64)Writing objects:  56% (36/64)Writing objects:  57% (37/64)Writing objects:  59% (38/64)Writing objects:  60% (39/64)Writing objects:  62% (40/64)Writing objects:  64% (41/64)Writing objects:  65% (42/64)Writing objects:  67% (43/64)Writing objects:  68% (44/64)Writing objects:  70% (45/64)Writing objects:  71% (46/64)Writing objects:  73% (47/64)Writing objects:  75% (48/64)Writing objects:  78% (50/64)Writing objects:  79% (51/64)Writing objects:  81% (52/64)Writing objects:  82% (53/64)Writing objects:  84% (54/64)Writing objects:  85% (55/64)Writing objects:  87% (56/64)Writing objects:  89% (57/64)Writing objects:  90% (58/64)Writing objects:  92% (59/64)Writing objects:  93% (60/64)Writing objects:  95% (61/64)Writing objects:  96% (62/64)Writing objects:  98% (63/64)Writing objects: 100% (64/64)Writing objects: 100% (64/64), 16.31 KiB | 1.09 MiB/s, done.
Total 64 (delta 28), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/28)[Kremote: Resolving deltas:   3% (1/28)[Kremote: Resolving deltas:   7% (2/28)[Kremote: Resolving deltas:  10% (3/28)[Kremote: Resolving deltas:  14% (4/28)[Kremote: Resolving deltas:  17% (5/28)[Kremote: Resolving deltas:  21% (6/28)[Kremote: Resolving deltas:  25% (7/28)[Kremote: Resolving deltas:  28% (8/28)[Kremote: Resolving deltas:  32% (9/28)[Kremote: Resolving deltas:  35% (10/28)[Kremote: Resolving deltas:  39% (11/28)[Kremote: Resolving deltas:  42% (12/28)[Kremote: Resolving deltas:  46% (13/28)[Kremote: Resolving deltas:  50% (14/28)[Kremote: Resolving deltas:  53% (15/28)[Kremote: Resolving deltas:  57% (16/28)[Kremote: Resolving deltas:  60% (17/28)[Kremote: Resolving deltas:  64% (18/28)[Kremote: Resolving deltas:  67% (19/28)[Kremote: Resolving deltas:  71% (20/28)[Kremote: Resolving deltas:  75% (21/28)[Kremote: Resolving deltas:  78% (22/28)[Kremote: Resolving deltas:  82% (23/28)[Kremote: Resolving deltas:  85% (24/28)[Kremote: Resolving deltas:  89% (25/28)[Kremote: Resolving deltas:  92% (26/28)[Kremote: Resolving deltas:  96% (27/28)[Kremote: Resolving deltas: 100% (28/28)[Kremote: Resolving deltas: 100% (28/28), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   d8336ff7b..d57fb4716  HEAD -> main
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
Already up to date.
{"txid": "688d33170c8381bfbf8e70628a9dfb7585228a186ad6087896eb80bc9ad5f33e", "height": 962086, "exists": false, "opReturn": ["6a4c5058325bbed76f1b5405a051658a0b637c92a23a157e4b788fa6353a824a0ba1b1fa6680c79c9e55f1916bfd2e5c808bc5b7bde1541ed0847265ed2b120e2b7490984837000eae2505f7000d5361003088"], "path": "data/transactions/bitcoin/2026-W33/962086/68/688d33170c8381bfbf8e70628a9dfb7585228a186ad6087896eb80bc9ad5f33e.json"}
{"txid": "1ca325c595b5864d05e6592382f5a69905ada0181233b98c515ff2111eae1a7f", "height": 962086, "exists": false, "opReturn": ["6a4c5058325bbed76f1b5405a051658a0b637c92a23a157e4b788fa6353a824a0ba1b1fa6680c79c9e55f1916bfd2e5c808bc5b7bde1541ed0847265ed2b120e2b7490984837000eae2505f7000e2eb0001188"], "path": "data/transactions/bitcoin/2026-W33/962086/1c/1ca325c595b5864d05e6592382f5a69905ada0181233b98c515ff2111eae1a7f.json"}
{"txid": "75399780c429310a0f80756e5cbb2d4220a9c39281f6fe9ec35da21fc5881232", "height": 962086, "exists": false, "opReturn": ["6a4c5058325bbed76f1b5405a051658a0b637c92a23a157e4b788fa6353a824a0ba1b1fa6680c79c9e55f1916bfd2e5c808bc5b7bde1541ed0847265ed2b120e2b7490984837000eae2505f7000d4edc000c88"], "path": "data/transactions/bitcoin/2026-W33/962086/75/75399780c429310a0f80756e5cbb2d4220a9c39281f6fe9ec35da21fc5881232.json"}
{"txid": "4c23cdfd0a882f3155150093f70ef1b07952806e62a15f78a29f4033252947b0", "height": 962086, "exists": false, "opReturn": ["6a4c5058325bbed76f1b5405a051658a0b637c92a23a157e4b788fa6353a824a0ba1b1fa6680c79c9e55f1916bfd2e5c808bc5b7bde1541ed0847265ed2b120e2b7490984837000eae2505f7000d3dbc00e088"], "path": "data/transactions/bitcoin/2026-W33/962086/4c/4c23cdfd0a882f3155150093f70ef1b07952806e62a15f78a29f4033252947b0.json"}
{"txid": "32834f7b53282c87a3f6d3b1f8283fd864b22044507e19c5bd92d35ed4cd819d", "height": 962085, "exists": false, "opReturn": ["6a4c5058325b6cdfe8f5980758f2fc0efbb78a0ee9601992bb7ca8b8569d520d4c8ff9c21d5f331bf2ce674d9dfacd8e9ec7509cff541f0f5d38f9fa0cda27822cb95a795d40000eae2400ec000e56ef00048c"], "path": "data/transactions/bitcoin/2026-W33/962085/32/32834f7b53282c87a3f6d3b1f8283fd864b22044507e19c5bd92d35ed4cd819d.json"}
{"txid": "4480834aae13a0b6e611d6bd0864cdbc77b50d62b4dc85c17769016accf4aa44", "height": 962085, "exists": false, "opReturn": ["6a4c5058325b6cdfe8f5980758f2fc0efbb78a0ee9601992bb7ca8b8569d520d4c8ff9c21d5f331bf2ce674d9dfacd8e9ec7509cff541f0f5d38f9fa0cda27822cb95a795d40000eae2400ec000d536100308c"], "path": "data/transactions/bitcoin/2026-W33/962085/44/4480834aae13a0b6e611d6bd0864cdbc77b50d62b4dc85c17769016accf4aa44.json"}
{"txid": "e2d041d2fef6d25cf6e3dddcfc43ecdd35080f536c9e3e3bf3a1d8b6dd82da9a", "height": 962085, "exists": false, "opReturn": ["6a4c5058325b6cdfe8f5980758f2fc0efbb78a0ee9601992bb7ca8b8569d520d4c8ff9c21d5f331bf2ce674d9dfacd8e9ec7509cff541f0f5d38f9fa0cda27822cb95a795d40000eae2400ec000e2eb000118c"], "path": "data/transactions/bitcoin/2026-W33/962085/e2/e2d041d2fef6d25cf6e3dddcfc43ecdd35080f536c9e3e3bf3a1d8b6dd82da9a.json"}
{"txid": "a070a8054cd3cc3bd4fc5b0fadfe5779152170a5bcd4464c4cde110205d7dbfa", "height": 962085, "exists": false, "opReturn": ["6a4c5058325b6cdfe8f5980758f2fc0efbb78a0ee9601992bb7ca8b8569d520d4c8ff9c21d5f331bf2ce674d9dfacd8e9ec7509cff541f0f5d38f9fa0cda27822cb95a795d40000eae2400ec000d3dbc00e08c"], "path": "data/transactions/bitcoin/2026-W33/962085/a0/a070a8054cd3cc3bd4fc5b0fadfe5779152170a5bcd4464c4cde110205d7dbfa.json"}
{"txid": "ec44057ae86ba53832e6b18e1901902592627597e2e935c00c5035b4cdd4cb95", "height": 962085, "exists": false, "opReturn": ["6a4c5058325b6cdfe8f5980758f2fc0efbb78a0ee9601992bb7ca8b8569d520d4c8ff9c21d5f331bf2ce674d9dfacd8e9ec7509cff541f0f5d38f9fa0cda27822cb95a795d40000eae2400ec000d4edc000c8c"], "path": "data/transactions/bitcoin/2026-W33/962085/ec/ec44057ae86ba53832e6b18e1901902592627597e2e935c00c5035b4cdd4cb95.json"}
{"txid": "ee74af90086ad15d580c46b44ef42ea8d75e7c26c684283d89d4ebee6d871fc4", "height": 962084, "exists": false, "opReturn": ["6a4c5058325b04fd092aba2b1958ce5c6e12c4382e3fc839446b9d280b663efd22f096fb44315f380da1c4da429fb281bf5e061bed80a49c92a126934b055367f7feeb779cce000eae23020d000e56ef00048b"], "path": "data/transactions/bitcoin/2026-W33/962084/ee/ee74af90086ad15d580c46b44ef42ea8d75e7c26c684283d89d4ebee6d871fc4.json"}
{"txid": "e5c645b1d3287bf6e780aa90a26c11c3d76f917027beb3ad99fcf72d704e9245", "height": 962084, "exists": false, "opReturn": ["6a4c5058325b04fd092aba2b1958ce5c6e12c4382e3fc839446b9d280b663efd22f096fb44315f380da1c4da429fb281bf5e061bed80a49c92a126934b055367f7feeb779cce000eae23020d000d536100308b"], "path": "data/transactions/bitcoin/2026-W33/962084/e5/e5c645b1d3287bf6e780aa90a26c11c3d76f917027beb3ad99fcf72d704e9245.json"}
{"txid": "5b912ef6173435076aa54db2249f4e344a75853263f8357c9f3db8d3d5b112c3", "height": 962084, "exists": false, "opReturn": ["6a4c5058325b04fd092aba2b1958ce5c6e12c4382e3fc839446b9d280b663efd22f096fb44315f380da1c4da429fb281bf5e061bed80a49c92a126934b055367f7feeb779cce000eae23020d000e2eb000118b"], "path": "data/transactions/bitcoin/2026-W33/962084/5b/5b912ef6173435076aa54db2249f4e344a75853263f8357c9f3db8d3d5b112c3.json"}
{"txid": "19959c61e63976a16be6574f8e45d96c502c2eab704cfe3c5b8e4ca0fd9af98d", "height": 962084, "exists": false, "opReturn": ["6a4c5058325b04fd092aba2b1958ce5c6e12c4382e3fc839446b9d280b663efd22f096fb44315f380da1c4da429fb281bf5e061bed80a49c92a126934b055367f7feeb779cce000eae23020d000d3dbc00e08b"], "path": "data/transactions/bitcoin/2026-W33/962084/19/19959c61e63976a16be6574f8e45d96c502c2eab704cfe3c5b8e4ca0fd9af98d.json"}
{"txid": "c214608d115fca78a539d585c7b9bc56476aaf8f39dff23df2c64ba3c844f998", "height": 962084, "exists": false, "opReturn": ["6a4c5058325b04fd092aba2b1958ce5c6e12c4382e3fc839446b9d280b663efd22f096fb44315f380da1c4da429fb281bf5e061bed80a49c92a126934b055367f7feeb779cce000eae23020d000d4edc000c8b"], "path": "data/transactions/bitcoin/2026-W33/962084/c2/c214608d115fca78a539d585c7b9bc56476aaf8f39dff23df2c64ba3c844f998.json"}
{"txid": "9c28bf57f1921d2daf09b4bf6ed5219f97fb61776bf0002b7076da0b9972d0bc", "height": 962083, "exists": false, "opReturn": ["6a4c5058325b28dfeeb2bec69eb648aaee6041d2c99cdb59908e2770b99144af76f5c96381bdcdd25925fc2d99c4519fb92dda2f227bd16bc60dc753f6850164dc784e696f0e000eae2202fb000d536100308a"], "path": "data/transactions/bitcoin/2026-W33/962083/9c/9c28bf57f1921d2daf09b4bf6ed5219f97fb61776bf0002b7076da0b9972d0bc.json"}
{"txid": "713e049f807cbe834e4a641a455668ae8db1f9565b9686b561b498dcc03a3eb3", "height": 962083, "exists": false, "opReturn": ["6a4c5058325b28dfeeb2bec69eb648aaee6041d2c99cdb59908e2770b99144af76f5c96381bdcdd25925fc2d99c4519fb92dda2f227bd16bc60dc753f6850164dc784e696f0e000eae2202fb000e56ef00048a"], "path": "data/transactions/bitcoin/2026-W33/962083/71/713e049f807cbe834e4a641a455668ae8db1f9565b9686b561b498dcc03a3eb3.json"}
{"txid": "3500a881eff846ec53efde5d127c5bc56bc3fb234a602c000db3ec6ce90eb90e", "height": 962083, "exists": false, "opReturn": ["6a4c5058325b28dfeeb2bec69eb648aaee6041d2c99cdb59908e2770b99144af76f5c96381bdcdd25925fc2d99c4519fb92dda2f227bd16bc60dc753f6850164dc784e696f0e000eae2202fb000e2eb000118a"], "path": "data/transactions/bitcoin/2026-W33/962083/35/3500a881eff846ec53efde5d127c5bc56bc3fb234a602c000db3ec6ce90eb90e.json"}
{"txid": "17e463c385b4e12d99cb719120c14d0fe8de186b593954222706edfbfd3fbc97", "height": 962083, "exists": false, "opReturn": ["6a4c5058325b28dfeeb2bec69eb648aaee6041d2c99cdb59908e2770b99144af76f5c96381bdcdd25925fc2d99c4519fb92dda2f227bd16bc60dc753f6850164dc784e696f0e000eae2202fb000d3dbc00e08a"], "path": "data/transactions/bitcoin/2026-W33/962083/17/17e463c385b4e12d99cb719120c14d0fe8de186b593954222706edfbfd3fbc97.json"}
{"txid": "4fc24e5d477a908d4031b224995c014ebcf7a883eccbe0f6961b249753fc9a6c", "height": 962083, "exists": false, "opReturn": ["6a4c5058325b28dfeeb2bec69eb648aaee6041d2c99cdb59908e2770b99144af76f5c96381bdcdd25925fc2d99c4519fb92dda2f227bd16bc60dc753f6850164dc784e696f0e000eae2202fb000d4edc000c8a"], "path": "data/transactions/bitcoin/2026-W33/962083/4f/4fc24e5d477a908d4031b224995c014ebcf7a883eccbe0f6961b249753fc9a6c.json"}
{"txid": "d87d1e1b6dbc53417df8a3ea2dc91c30d4743776ed6d5f50fdee4690650f2346", "height": 962082, "exists": false, "opReturn": ["6a4c5058325b82c59ab765269691b34c2c0d5a7b35d5a5f20564bbb4b89cc480a8331dc3498d31d946edabcd1242eebe5601db0ef96882046981681222a4c41698fb7e8c545c000eae2101c7000e56ef000489"], "path": "data/transactions/bitcoin/2026-W33/962082/d8/d87d1e1b6dbc53417df8a3ea2dc91c30d4743776ed6d5f50fdee4690650f2346.json"}
{"txid": "777dab8feaf5f79dde226b1a06b711529e398e5f57f479098224ce30a9748620", "height": 962082, "exists": false, "opReturn": ["6a4c5058325b82c59ab765269691b34c2c0d5a7b35d5a5f20564bbb4b89cc480a8331dc3498d31d946edabcd1242eebe5601db0ef96882046981681222a4c41698fb7e8c545c000eae2101c7000d5361003089"], "path": "data/transactions/bitcoin/2026-W33/962082/77/777dab8feaf5f79dde226b1a06b711529e398e5f57f479098224ce30a9748620.json"}
{"txid": "0cc53431ddb1d257891de34e6b76a9ebdb7e80b5fe0ec7c94e8333840aa13321", "height": 962082, "exists": false, "opReturn": ["6a4c5058325b82c59ab765269691b34c2c0d5a7b35d5a5f20564bbb4b89cc480a8331dc3498d31d946edabcd1242eebe5601db0ef96882046981681222a4c41698fb7e8c545c000eae2101c7000e2eb0001189"], "path": "data/transactions/bitcoin/2026-W33/962082/0c/0cc53431ddb1d257891de34e6b76a9ebdb7e80b5fe0ec7c94e8333840aa13321.json"}
{"txid": "3d8b749bb867bd32b39424dd7a5a8ba3079cc545a537df7df02843926a2f7030", "height": 962082, "exists": false, "opReturn": ["6a4c5058325b82c59ab765269691b34c2c0d5a7b35d5a5f20564bbb4b89cc480a8331dc3498d31d946edabcd1242eebe5601db0ef96882046981681222a4c41698fb7e8c545c000eae2101c7000d3dbc00e089"], "path": "data/transactions/bitcoin/2026-W33/962082/3d/3d8b749bb867bd32b39424dd7a5a8ba3079cc545a537df7df02843926a2f7030.json"}
{"txid": "c260f5a0d6b7afb1318967071fb922f15cb0b26bea2899883bf337329be340fb", "height": 962082, "exists": false, "opReturn": ["6a4c5058325b82c59ab765269691b34c2c0d5a7b35d5a5f20564bbb4b89cc480a8331dc3498d31d946edabcd1242eebe5601db0ef96882046981681222a4c41698fb7e8c545c000eae2101c7000d4edc000c89"], "path": "data/transactions/bitcoin/2026-W33/962082/c2/c260f5a0d6b7afb1318967071fb922f15cb0b26bea2899883bf337329be340fb.json"}
{"txid": "5e3a8df8701fbf19302a0985e732d184913270c7649e2b9084a59cd6554f4e18", "height": 962081, "exists": false, "opReturn": ["6a4c5058325b3b7f1e36b587b5b8a220271865c0011de27a268cdfab2d5508e3145bc02772fb9a492edc2a886ccee4aa0070f3da7468e36dc691e740861d011b5f559b9fc126000eae20076b000e56ef000488"], "path": "data/transactions/bitcoin/2026-W33/962081/5e/5e3a8df8701fbf19302a0985e732d184913270c7649e2b9084a59cd6554f4e18.json"}
{"received": 25, "written": 25, "outsideArchiveYear": 0, "olderThanArchiveYear": 0, "nextBefore": "5e3a8df8701fbf19302a0985e732d184913270c7649e2b9084a59cd6554f4e18", "mode": "write"}
[main 83d5876c3] Archive Bitcoin Thunderword scan
 26 files changed, 1631 insertions(+), 1 deletion(-)
 create mode 100644 data/transactions/bitcoin/2026-W33/962081/5e/5e3a8df8701fbf19302a0985e732d184913270c7649e2b9084a59cd6554f4e18.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962082/0c/0cc53431ddb1d257891de34e6b76a9ebdb7e80b5fe0ec7c94e8333840aa13321.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962082/3d/3d8b749bb867bd32b39424dd7a5a8ba3079cc545a537df7df02843926a2f7030.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962082/77/777dab8feaf5f79dde226b1a06b711529e398e5f57f479098224ce30a9748620.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962082/c2/c260f5a0d6b7afb1318967071fb922f15cb0b26bea2899883bf337329be340fb.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962082/d8/d87d1e1b6dbc53417df8a3ea2dc91c30d4743776ed6d5f50fdee4690650f2346.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962083/17/17e463c385b4e12d99cb719120c14d0fe8de186b593954222706edfbfd3fbc97.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962083/35/3500a881eff846ec53efde5d127c5bc56bc3fb234a602c000db3ec6ce90eb90e.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962083/4f/4fc24e5d477a908d4031b224995c014ebcf7a883eccbe0f6961b249753fc9a6c.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962083/71/713e049f807cbe834e4a641a455668ae8db1f9565b9686b561b498dcc03a3eb3.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962083/9c/9c28bf57f1921d2daf09b4bf6ed5219f97fb61776bf0002b7076da0b9972d0bc.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962084/19/19959c61e63976a16be6574f8e45d96c502c2eab704cfe3c5b8e4ca0fd9af98d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962084/5b/5b912ef6173435076aa54db2249f4e344a75853263f8357c9f3db8d3d5b112c3.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962084/c2/c214608d115fca78a539d585c7b9bc56476aaf8f39dff23df2c64ba3c844f998.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962084/e5/e5c645b1d3287bf6e780aa90a26c11c3d76f917027beb3ad99fcf72d704e9245.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962084/ee/ee74af90086ad15d580c46b44ef42ea8d75e7c26c684283d89d4ebee6d871fc4.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962085/32/32834f7b53282c87a3f6d3b1f8283fd864b22044507e19c5bd92d35ed4cd819d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962085/44/4480834aae13a0b6e611d6bd0864cdbc77b50d62b4dc85c17769016accf4aa44.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962085/a0/a070a8054cd3cc3bd4fc5b0fadfe5779152170a5bcd4464c4cde110205d7dbfa.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962085/e2/e2d041d2fef6d25cf6e3dddcfc43ecdd35080f536c9e3e3bf3a1d8b6dd82da9a.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962085/ec/ec44057ae86ba53832e6b18e1901902592627597e2e935c00c5035b4cdd4cb95.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962086/1c/1ca325c595b5864d05e6592382f5a69905ada0181233b98c515ff2111eae1a7f.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962086/4c/4c23cdfd0a882f3155150093f70ef1b07952806e62a15f78a29f4033252947b0.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962086/68/688d33170c8381bfbf8e70628a9dfb7585228a186ad6087896eb80bc9ad5f33e.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962086/75/75399780c429310a0f80756e5cbb2d4220a9c39281f6fe9ec35da21fc5881232.json
Enumerating objects: 74, done.
Counting objects:   1% (1/74)Counting objects:   2% (2/74)Counting objects:   4% (3/74)Counting objects:   5% (4/74)Counting objects:   6% (5/74)Counting objects:   8% (6/74)Counting objects:   9% (7/74)Counting objects:  10% (8/74)Counting objects:  12% (9/74)Counting objects:  13% (10/74)Counting objects:  14% (11/74)Counting objects:  16% (12/74)Counting objects:  17% (13/74)Counting objects:  18% (14/74)Counting objects:  20% (15/74)Counting objects:  21% (16/74)Counting objects:  22% (17/74)Counting objects:  24% (18/74)Counting objects:  25% (19/74)Counting objects:  27% (20/74)Counting objects:  28% (21/74)Counting objects:  29% (22/74)Counting objects:  31% (23/74)Counting objects:  32% (24/74)Counting objects:  33% (25/74)Counting objects:  35% (26/74)Counting objects:  36% (27/74)Counting objects:  37% (28/74)Counting objects:  39% (29/74)Counting objects:  40% (30/74)Counting objects:  41% (31/74)Counting objects:  43% (32/74)Counting objects:  44% (33/74)Counting objects:  45% (34/74)Counting objects:  47% (35/74)Counting objects:  48% (36/74)Counting objects:  50% (37/74)Counting objects:  51% (38/74)Counting objects:  52% (39/74)Counting objects:  54% (40/74)Counting objects:  55% (41/74)Counting objects:  56% (42/74)Counting objects:  58% (43/74)Counting objects:  59% (44/74)Counting objects:  60% (45/74)Counting objects:  62% (46/74)Counting objects:  63% (47/74)Counting objects:  64% (48/74)Counting objects:  66% (49/74)Counting objects:  67% (50/74)Counting objects:  68% (51/74)Counting objects:  70% (52/74)Counting objects:  71% (53/74)Counting objects:  72% (54/74)Counting objects:  74% (55/74)Counting objects:  75% (56/74)Counting objects:  77% (57/74)Counting objects:  78% (58/74)Counting objects:  79% (59/74)Counting objects:  81% (60/74)Counting objects:  82% (61/74)Counting objects:  83% (62/74)Counting objects:  85% (63/74)Counting objects:  86% (64/74)Counting objects:  87% (65/74)Counting objects:  89% (66/74)Counting objects:  90% (67/74)Counting objects:  91% (68/74)Counting objects:  93% (69/74)Counting objects:  94% (70/74)Counting objects:  95% (71/74)Counting objects:  97% (72/74)Counting objects:  98% (73/74)Counting objects: 100% (74/74)Counting objects: 100% (74/74), done.
Delta compression using up to 2 threads
Compressing objects:   1% (1/63)Compressing objects:   3% (2/63)Compressing objects:   4% (3/63)Compressing objects:   6% (4/63)Compressing objects:   7% (5/63)Compressing objects:   9% (6/63)Compressing objects:  11% (7/63)Compressing objects:  12% (8/63)Compressing objects:  14% (9/63)Compressing objects:  15% (10/63)Compressing objects:  17% (11/63)Compressing objects:  19% (12/63)Compressing objects:  20% (13/63)Compressing objects:  22% (14/63)Compressing objects:  23% (15/63)Compressing objects:  25% (16/63)Compressing objects:  26% (17/63)Compressing objects:  28% (18/63)Compressing objects:  30% (19/63)Compressing objects:  31% (20/63)Compressing objects:  33% (21/63)Compressing objects:  34% (22/63)Compressing objects:  36% (23/63)Compressing objects:  38% (24/63)Compressing objects:  39% (25/63)Compressing objects:  41% (26/63)Compressing objects:  42% (27/63)Compressing objects:  44% (28/63)Compressing objects:  46% (29/63)Compressing objects:  47% (30/63)Compressing objects:  49% (31/63)Compressing objects:  50% (32/63)Compressing objects:  52% (33/63)Compressing objects:  53% (34/63)Compressing objects:  55% (35/63)Compressing objects:  57% (36/63)Compressing objects:  58% (37/63)Compressing objects:  60% (38/63)Compressing objects:  61% (39/63)Compressing objects:  63% (40/63)Compressing objects:  65% (41/63)Compressing objects:  66% (42/63)Compressing objects:  68% (43/63)Compressing objects:  69% (44/63)Compressing objects:  71% (45/63)Compressing objects:  73% (46/63)Compressing objects:  74% (47/63)Compressing objects:  76% (48/63)Compressing objects:  77% (49/63)Compressing objects:  79% (50/63)Compressing objects:  80% (51/63)Compressing objects:  82% (52/63)Compressing objects:  84% (53/63)Compressing objects:  85% (54/63)Compressing objects:  87% (55/63)Compressing objects:  88% (56/63)Compressing objects:  90% (57/63)Compressing objects:  92% (58/63)Compressing objects:  93% (59/63)Compressing objects:  95% (60/63)Compressing objects:  96% (61/63)Compressing objects:  98% (62/63)Compressing objects: 100% (63/63)Compressing objects: 100% (63/63), done.
Writing objects:   1% (1/65)Writing objects:   3% (2/65)Writing objects:   4% (3/65)Writing objects:   6% (4/65)Writing objects:   7% (5/65)Writing objects:   9% (6/65)Writing objects:  10% (7/65)Writing objects:  12% (8/65)Writing objects:  13% (9/65)Writing objects:  15% (10/65)Writing objects:  16% (11/65)Writing objects:  24% (16/65)Writing objects:  26% (17/65)Writing objects:  27% (18/65)Writing objects:  30% (20/65)Writing objects:  32% (21/65)Writing objects:  33% (22/65)Writing objects:  35% (23/65)Writing objects:  36% (24/65)Writing objects:  38% (25/65)Writing objects:  40% (26/65)Writing objects:  41% (27/65)Writing objects:  43% (28/65)Writing objects:  44% (29/65)Writing objects:  47% (31/65)Writing objects:  49% (32/65)Writing objects:  50% (33/65)Writing objects:  52% (34/65)Writing objects:  53% (35/65)Writing objects:  55% (36/65)Writing objects:  58% (38/65)Writing objects:  60% (39/65)Writing objects:  61% (40/65)Writing objects:  63% (41/65)Writing objects:  64% (42/65)Writing objects:  66% (43/65)Writing objects:  67% (44/65)Writing objects:  69% (45/65)Writing objects:  70% (46/65)Writing objects:  72% (47/65)Writing objects:  75% (49/65)Writing objects:  76% (50/65)Writing objects:  78% (51/65)Writing objects:  80% (52/65)Writing objects:  81% (53/65)Writing objects:  83% (54/65)Writing objects:  84% (55/65)Writing objects:  86% (56/65)Writing objects:  87% (57/65)Writing objects:  89% (58/65)Writing objects:  90% (59/65)Writing objects:  92% (60/65)Writing objects:  93% (61/65)Writing objects:  95% (62/65)Writing objects:  96% (63/65)Writing objects:  98% (64/65)Writing objects: 100% (65/65)Writing objects: 100% (65/65), 16.25 KiB | 1.16 MiB/s, done.
Total 65 (delta 28), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/28)[Kremote: Resolving deltas:   3% (1/28)[Kremote: Resolving deltas:   7% (2/28)[Kremote: Resolving deltas:  10% (3/28)[Kremote: Resolving deltas:  14% (4/28)[Kremote: Resolving deltas:  17% (5/28)[Kremote: Resolving deltas:  21% (6/28)[Kremote: Resolving deltas:  25% (7/28)[Kremote: Resolving deltas:  28% (8/28)[Kremote: Resolving deltas:  32% (9/28)[Kremote: Resolving deltas:  35% (10/28)[Kremote: Resolving deltas:  39% (11/28)[Kremote: Resolving deltas:  42% (12/28)[Kremote: Resolving deltas:  46% (13/28)[Kremote: Resolving deltas:  50% (14/28)[Kremote: Resolving deltas:  53% (15/28)[Kremote: Resolving deltas:  57% (16/28)[Kremote: Resolving deltas:  60% (17/28)[Kremote: Resolving deltas:  64% (18/28)[Kremote: Resolving deltas:  67% (19/28)[Kremote: Resolving deltas:  71% (20/28)[Kremote: Resolving deltas:  75% (21/28)[Kremote: Resolving deltas:  78% (22/28)[Kremote: Resolving deltas:  82% (23/28)[Kremote: Resolving deltas:  85% (24/28)[Kremote: Resolving deltas:  89% (25/28)[Kremote: Resolving deltas:  92% (26/28)[Kremote: Resolving deltas:  96% (27/28)[Kremote: Resolving deltas: 100% (28/28)[Kremote: Resolving deltas: 100% (28/28), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   d57fb4716..83d5876c3  HEAD -> main
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
Already up to date.
{"txid": "218251f770d1d4989012726444caba9df7d34da6a88459b0824ac7a95f049fc9", "height": 962081, "exists": false, "opReturn": ["6a4c5058325b3b7f1e36b587b5b8a220271865c0011de27a268cdfab2d5508e3145bc02772fb9a492edc2a886ccee4aa0070f3da7468e36dc691e740861d011b5f559b9fc126000eae20076b000d5361003088"], "path": "data/transactions/bitcoin/2026-W33/962081/21/218251f770d1d4989012726444caba9df7d34da6a88459b0824ac7a95f049fc9.json"}
{"txid": "63aa77692a34df5c16aecf5d9eabe6e513bdf1d615f9cf2b6be1157d054217a9", "height": 962081, "exists": false, "opReturn": ["6a4c5058325b3b7f1e36b587b5b8a220271865c0011de27a268cdfab2d5508e3145bc02772fb9a492edc2a886ccee4aa0070f3da7468e36dc691e740861d011b5f559b9fc126000eae20076b000e2eb0001188"], "path": "data/transactions/bitcoin/2026-W33/962081/63/63aa77692a34df5c16aecf5d9eabe6e513bdf1d615f9cf2b6be1157d054217a9.json"}
{"txid": "fd65dc52306c98300562d6da3a633b4d9da66aa40057efa69e74847ae234f5a8", "height": 962081, "exists": false, "opReturn": ["6a4c5058325b3b7f1e36b587b5b8a220271865c0011de27a268cdfab2d5508e3145bc02772fb9a492edc2a886ccee4aa0070f3da7468e36dc691e740861d011b5f559b9fc126000eae20076b000d4edc000c88"], "path": "data/transactions/bitcoin/2026-W33/962081/fd/fd65dc52306c98300562d6da3a633b4d9da66aa40057efa69e74847ae234f5a8.json"}
{"txid": "7921a99a6806de42ab95965fc5ee27f10fa820ced878ebd733669db324e4e9c6", "height": 962081, "exists": false, "opReturn": ["6a4c5058325b3b7f1e36b587b5b8a220271865c0011de27a268cdfab2d5508e3145bc02772fb9a492edc2a886ccee4aa0070f3da7468e36dc691e740861d011b5f559b9fc126000eae20076b000d3dbc00e088"], "path": "data/transactions/bitcoin/2026-W33/962081/79/7921a99a6806de42ab95965fc5ee27f10fa820ced878ebd733669db324e4e9c6.json"}
{"txid": "47a9bd3fc26b0370202d49a77e5032b836459d456d9adffc32281814c20b6c42", "height": 962080, "exists": false, "opReturn": ["6a4c5058325b465f5f34e4b4925e2f3ef816cdc1ad2dbf5bf75953eb91d0ca6fe78101611766c1b07cb38d0514886fb7ec9b3fab0496d48aa10ae281d6dec00cd75a4fff5d14000eae1f049d000d536100308c"], "path": "data/transactions/bitcoin/2026-W33/962080/47/47a9bd3fc26b0370202d49a77e5032b836459d456d9adffc32281814c20b6c42.json"}
{"txid": "57e677c7f60fb7c17fe31886e8b0f3ef6501d7c3d6c6533c3c5aca5635c8c430", "height": 962080, "exists": false, "opReturn": ["6a4c5058325b465f5f34e4b4925e2f3ef816cdc1ad2dbf5bf75953eb91d0ca6fe78101611766c1b07cb38d0514886fb7ec9b3fab0496d48aa10ae281d6dec00cd75a4fff5d14000eae1f049d000e56ef00048c"], "path": "data/transactions/bitcoin/2026-W33/962080/57/57e677c7f60fb7c17fe31886e8b0f3ef6501d7c3d6c6533c3c5aca5635c8c430.json"}
{"txid": "ec4effb67be81e5535f7fbcc8a21dcb508bf9b38e018b0d426c71c436083f6fc", "height": 962080, "exists": false, "opReturn": ["6a4c5058325b465f5f34e4b4925e2f3ef816cdc1ad2dbf5bf75953eb91d0ca6fe78101611766c1b07cb38d0514886fb7ec9b3fab0496d48aa10ae281d6dec00cd75a4fff5d14000eae1f049d000d4edc000c8c"], "path": "data/transactions/bitcoin/2026-W33/962080/ec/ec4effb67be81e5535f7fbcc8a21dcb508bf9b38e018b0d426c71c436083f6fc.json"}
{"txid": "484fc5b3d9cfc0e2a1a30f689e1ac0d04b90f0beb9179bc3ba813969a695647a", "height": 962080, "exists": false, "opReturn": ["6a4c5058325b465f5f34e4b4925e2f3ef816cdc1ad2dbf5bf75953eb91d0ca6fe78101611766c1b07cb38d0514886fb7ec9b3fab0496d48aa10ae281d6dec00cd75a4fff5d14000eae1f049d000e2eb000118c"], "path": "data/transactions/bitcoin/2026-W33/962080/48/484fc5b3d9cfc0e2a1a30f689e1ac0d04b90f0beb9179bc3ba813969a695647a.json"}
{"txid": "a85720e24779222fdf76286d0f26c8962d293e0d25bfdcb9b7470bfa8dbc95e1", "height": 962080, "exists": false, "opReturn": ["6a4c5058325b465f5f34e4b4925e2f3ef816cdc1ad2dbf5bf75953eb91d0ca6fe78101611766c1b07cb38d0514886fb7ec9b3fab0496d48aa10ae281d6dec00cd75a4fff5d14000eae1f049d000d3dbc00e08c"], "path": "data/transactions/bitcoin/2026-W33/962080/a8/a85720e24779222fdf76286d0f26c8962d293e0d25bfdcb9b7470bfa8dbc95e1.json"}
{"txid": "bcc788573ca3019aa200e855a53d5636947436eb181511ed803cdacb15eed163", "height": 962079, "exists": false, "opReturn": ["6a4c5058325bbe6cb960b22c54137cd9912a02fe49edb415a79200111ecfd0d161dc5e4f1cde2dd73ad480d46e749b861cfa4169ae8185c3f01bb797127d2a1a16dc6c9a259f000eae1e05bb000e56ef00048b"], "path": "data/transactions/bitcoin/2026-W33/962079/bc/bcc788573ca3019aa200e855a53d5636947436eb181511ed803cdacb15eed163.json"}
{"txid": "5fc052b99d15312afb8b95fe7d741bef12d03a4a147327b5cfefe092ed65b05c", "height": 962079, "exists": false, "opReturn": ["6a4c5058325bbe6cb960b22c54137cd9912a02fe49edb415a79200111ecfd0d161dc5e4f1cde2dd73ad480d46e749b861cfa4169ae8185c3f01bb797127d2a1a16dc6c9a259f000eae1e05bb000d536100308b"], "path": "data/transactions/bitcoin/2026-W33/962079/5f/5fc052b99d15312afb8b95fe7d741bef12d03a4a147327b5cfefe092ed65b05c.json"}
{"txid": "b17cdd797bd1dad508cd22280937e65deb8425aa21e9d7951ed193038e13b50a", "height": 962079, "exists": false, "opReturn": ["6a4c5058325bbe6cb960b22c54137cd9912a02fe49edb415a79200111ecfd0d161dc5e4f1cde2dd73ad480d46e749b861cfa4169ae8185c3f01bb797127d2a1a16dc6c9a259f000eae1e05bb000e2eb000118b"], "path": "data/transactions/bitcoin/2026-W33/962079/b1/b17cdd797bd1dad508cd22280937e65deb8425aa21e9d7951ed193038e13b50a.json"}
{"txid": "35888fe1df2c8053798cc483d42825657080e619530f5cd0481ded57df877135", "height": 962079, "exists": false, "opReturn": ["6a4c5058325bbe6cb960b22c54137cd9912a02fe49edb415a79200111ecfd0d161dc5e4f1cde2dd73ad480d46e749b861cfa4169ae8185c3f01bb797127d2a1a16dc6c9a259f000eae1e05bb000d3dbc00e08b"], "path": "data/transactions/bitcoin/2026-W33/962079/35/35888fe1df2c8053798cc483d42825657080e619530f5cd0481ded57df877135.json"}
{"txid": "410203d0d76a77be90ae8e568aed89e285394d026e13497878aec0db763b639a", "height": 962079, "exists": false, "opReturn": ["6a4c5058325bbe6cb960b22c54137cd9912a02fe49edb415a79200111ecfd0d161dc5e4f1cde2dd73ad480d46e749b861cfa4169ae8185c3f01bb797127d2a1a16dc6c9a259f000eae1e05bb000d4edc000c8b"], "path": "data/transactions/bitcoin/2026-W33/962079/41/410203d0d76a77be90ae8e568aed89e285394d026e13497878aec0db763b639a.json"}
{"txid": "9893bbf4fd948c68b9040dfd2bf86a5cbf6f8a874edaf1c249d187f6f8aaec3f", "height": 962078, "exists": false, "opReturn": ["6a4c5058325bce02d0b6fe3d2fa9a375e6d5af0cb894acbeaf9662ad8d3727ff956af3e07ba0a008cf5f3dc4a1a48fe054a548acf5184f595e78ed6f54e74021eb8a340325ff000eae1d0387000d536100308a"], "path": "data/transactions/bitcoin/2026-W33/962078/98/9893bbf4fd948c68b9040dfd2bf86a5cbf6f8a874edaf1c249d187f6f8aaec3f.json"}
{"txid": "6db80369772eec9c917786f49822a64f2ec6bdf5ba4fe7424f5ebbe79ac22b2e", "height": 962078, "exists": false, "opReturn": ["6a4c5058325bce02d0b6fe3d2fa9a375e6d5af0cb894acbeaf9662ad8d3727ff956af3e07ba0a008cf5f3dc4a1a48fe054a548acf5184f595e78ed6f54e74021eb8a340325ff000eae1d0387000e56ef00048a"], "path": "data/transactions/bitcoin/2026-W33/962078/6d/6db80369772eec9c917786f49822a64f2ec6bdf5ba4fe7424f5ebbe79ac22b2e.json"}
{"txid": "58ff0d0a9ff60fd6932b349a0c83dae1a75d72478f9aa11d52d1e05bf6e93a4f", "height": 962078, "exists": false, "opReturn": ["6a4c5058325bce02d0b6fe3d2fa9a375e6d5af0cb894acbeaf9662ad8d3727ff956af3e07ba0a008cf5f3dc4a1a48fe054a548acf5184f595e78ed6f54e74021eb8a340325ff000eae1d0387000e2eb000118a"], "path": "data/transactions/bitcoin/2026-W33/962078/58/58ff0d0a9ff60fd6932b349a0c83dae1a75d72478f9aa11d52d1e05bf6e93a4f.json"}
{"txid": "9c680c226a6514eed0c97ac682fb93fd1919c793566a882ea64918f7e80faf0a", "height": 962078, "exists": false, "opReturn": ["6a4c5058325bce02d0b6fe3d2fa9a375e6d5af0cb894acbeaf9662ad8d3727ff956af3e07ba0a008cf5f3dc4a1a48fe054a548acf5184f595e78ed6f54e74021eb8a340325ff000eae1d0387000d4edc000c8a"], "path": "data/transactions/bitcoin/2026-W33/962078/9c/9c680c226a6514eed0c97ac682fb93fd1919c793566a882ea64918f7e80faf0a.json"}
{"txid": "dfb08f2d91bd5c9cb021934768ffb89bff5acc2c229bd987d70811802961cdfd", "height": 962078, "exists": false, "opReturn": ["6a4c5058325bce02d0b6fe3d2fa9a375e6d5af0cb894acbeaf9662ad8d3727ff956af3e07ba0a008cf5f3dc4a1a48fe054a548acf5184f595e78ed6f54e74021eb8a340325ff000eae1d0387000d3dbc00e08a"], "path": "data/transactions/bitcoin/2026-W33/962078/df/dfb08f2d91bd5c9cb021934768ffb89bff5acc2c229bd987d70811802961cdfd.json"}
{"txid": "43cad6de0663ee5dfcc35b686ffad38181f26f5896afd84a51f880d9d6c9f319", "height": 962077, "exists": false, "opReturn": ["6a4c5058325b6e12280c981e62a82909653fa72b1d3508bfade7ead97a0cfcee2e9095ab5070fce9ca1f9a5e08927377451f9684c15481adba5aca6ae50eeae958796978b023000eae1c0374000d5361003089"], "path": "data/transactions/bitcoin/2026-W33/962077/43/43cad6de0663ee5dfcc35b686ffad38181f26f5896afd84a51f880d9d6c9f319.json"}
{"txid": "44fc6cdd167dbf8372e18567be65d794f5dc831dda4e1d814d735a54659b356e", "height": 962077, "exists": false, "opReturn": ["6a4c5058325b6e12280c981e62a82909653fa72b1d3508bfade7ead97a0cfcee2e9095ab5070fce9ca1f9a5e08927377451f9684c15481adba5aca6ae50eeae958796978b023000eae1c0374000e56ef000489"], "path": "data/transactions/bitcoin/2026-W33/962077/44/44fc6cdd167dbf8372e18567be65d794f5dc831dda4e1d814d735a54659b356e.json"}
{"txid": "4feb01170a7f7d3f36f61b9995c0553edbafb78902ebb35bd2177ca06811bb8f", "height": 962077, "exists": false, "opReturn": ["6a4c5058325b6e12280c981e62a82909653fa72b1d3508bfade7ead97a0cfcee2e9095ab5070fce9ca1f9a5e08927377451f9684c15481adba5aca6ae50eeae958796978b023000eae1c0374000e2eb0001189"], "path": "data/transactions/bitcoin/2026-W33/962077/4f/4feb01170a7f7d3f36f61b9995c0553edbafb78902ebb35bd2177ca06811bb8f.json"}
{"txid": "93df49aa1b0982c7e0bb9f8b8b7f34585a8370f718a527ce4078eb92da89766c", "height": 962077, "exists": false, "opReturn": ["6a4c5058325b6e12280c981e62a82909653fa72b1d3508bfade7ead97a0cfcee2e9095ab5070fce9ca1f9a5e08927377451f9684c15481adba5aca6ae50eeae958796978b023000eae1c0374000d3dbc00e089"], "path": "data/transactions/bitcoin/2026-W33/962077/93/93df49aa1b0982c7e0bb9f8b8b7f34585a8370f718a527ce4078eb92da89766c.json"}
{"txid": "589488ae6500803244544fc853e240d9dc01463b360780179666b84f711a83fd", "height": 962077, "exists": false, "opReturn": ["6a4c5058325b6e12280c981e62a82909653fa72b1d3508bfade7ead97a0cfcee2e9095ab5070fce9ca1f9a5e08927377451f9684c15481adba5aca6ae50eeae958796978b023000eae1c0374000d4edc000c89"], "path": "data/transactions/bitcoin/2026-W33/962077/58/589488ae6500803244544fc853e240d9dc01463b360780179666b84f711a83fd.json"}
{"txid": "1c14c5769e35dd6338fecd972d51686dab2499b1c5c9a6faa73b60b250c6dd54", "height": 962076, "exists": false, "opReturn": ["6a4c5058325b54dc91733200304c9ea9d66c3ae658c4ca36050a40a3435eec5ddbacdc731c8c2e37b638425977cb603fcad77c398fc898180ed906f57a2b3ba705a45958e5d0000eae1b05be000e56ef000488"], "path": "data/transactions/bitcoin/2026-W33/962076/1c/1c14c5769e35dd6338fecd972d51686dab2499b1c5c9a6faa73b60b250c6dd54.json"}
{"received": 25, "written": 25, "outsideArchiveYear": 0, "olderThanArchiveYear": 0, "nextBefore": "1c14c5769e35dd6338fecd972d51686dab2499b1c5c9a6faa73b60b250c6dd54", "mode": "write"}
[main 84e65834e] Archive Bitcoin Thunderword scan
 26 files changed, 1650 insertions(+), 1 deletion(-)
 create mode 100644 data/transactions/bitcoin/2026-W33/962076/1c/1c14c5769e35dd6338fecd972d51686dab2499b1c5c9a6faa73b60b250c6dd54.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962077/43/43cad6de0663ee5dfcc35b686ffad38181f26f5896afd84a51f880d9d6c9f319.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962077/44/44fc6cdd167dbf8372e18567be65d794f5dc831dda4e1d814d735a54659b356e.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962077/4f/4feb01170a7f7d3f36f61b9995c0553edbafb78902ebb35bd2177ca06811bb8f.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962077/58/589488ae6500803244544fc853e240d9dc01463b360780179666b84f711a83fd.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962077/93/93df49aa1b0982c7e0bb9f8b8b7f34585a8370f718a527ce4078eb92da89766c.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962078/58/58ff0d0a9ff60fd6932b349a0c83dae1a75d72478f9aa11d52d1e05bf6e93a4f.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962078/6d/6db80369772eec9c917786f49822a64f2ec6bdf5ba4fe7424f5ebbe79ac22b2e.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962078/98/9893bbf4fd948c68b9040dfd2bf86a5cbf6f8a874edaf1c249d187f6f8aaec3f.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962078/9c/9c680c226a6514eed0c97ac682fb93fd1919c793566a882ea64918f7e80faf0a.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962078/df/dfb08f2d91bd5c9cb021934768ffb89bff5acc2c229bd987d70811802961cdfd.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962079/35/35888fe1df2c8053798cc483d42825657080e619530f5cd0481ded57df877135.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962079/41/410203d0d76a77be90ae8e568aed89e285394d026e13497878aec0db763b639a.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962079/5f/5fc052b99d15312afb8b95fe7d741bef12d03a4a147327b5cfefe092ed65b05c.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962079/b1/b17cdd797bd1dad508cd22280937e65deb8425aa21e9d7951ed193038e13b50a.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962079/bc/bcc788573ca3019aa200e855a53d5636947436eb181511ed803cdacb15eed163.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962080/47/47a9bd3fc26b0370202d49a77e5032b836459d456d9adffc32281814c20b6c42.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962080/48/484fc5b3d9cfc0e2a1a30f689e1ac0d04b90f0beb9179bc3ba813969a695647a.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962080/57/57e677c7f60fb7c17fe31886e8b0f3ef6501d7c3d6c6533c3c5aca5635c8c430.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962080/a8/a85720e24779222fdf76286d0f26c8962d293e0d25bfdcb9b7470bfa8dbc95e1.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962080/ec/ec4effb67be81e5535f7fbcc8a21dcb508bf9b38e018b0d426c71c436083f6fc.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962081/21/218251f770d1d4989012726444caba9df7d34da6a88459b0824ac7a95f049fc9.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962081/63/63aa77692a34df5c16aecf5d9eabe6e513bdf1d615f9cf2b6be1157d054217a9.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962081/79/7921a99a6806de42ab95965fc5ee27f10fa820ced878ebd733669db324e4e9c6.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962081/fd/fd65dc52306c98300562d6da3a633b4d9da66aa40057efa69e74847ae234f5a8.json
Enumerating objects: 74, done.
Counting objects:   1% (1/74)Counting objects:   2% (2/74)Counting objects:   4% (3/74)Counting objects:   5% (4/74)Counting objects:   6% (5/74)Counting objects:   8% (6/74)Counting objects:   9% (7/74)Counting objects:  10% (8/74)Counting objects:  12% (9/74)Counting objects:  13% (10/74)Counting objects:  14% (11/74)Counting objects:  16% (12/74)Counting objects:  17% (13/74)Counting objects:  18% (14/74)Counting objects:  20% (15/74)Counting objects:  21% (16/74)Counting objects:  22% (17/74)Counting objects:  24% (18/74)Counting objects:  25% (19/74)Counting objects:  27% (20/74)Counting objects:  28% (21/74)Counting objects:  29% (22/74)Counting objects:  31% (23/74)Counting objects:  32% (24/74)Counting objects:  33% (25/74)Counting objects:  35% (26/74)Counting objects:  36% (27/74)Counting objects:  37% (28/74)Counting objects:  39% (29/74)Counting objects:  40% (30/74)Counting objects:  41% (31/74)Counting objects:  43% (32/74)Counting objects:  44% (33/74)Counting objects:  45% (34/74)Counting objects:  47% (35/74)Counting objects:  48% (36/74)Counting objects:  50% (37/74)Counting objects:  51% (38/74)Counting objects:  52% (39/74)Counting objects:  54% (40/74)Counting objects:  55% (41/74)Counting objects:  56% (42/74)Counting objects:  58% (43/74)Counting objects:  59% (44/74)Counting objects:  60% (45/74)Counting objects:  62% (46/74)Counting objects:  63% (47/74)Counting objects:  64% (48/74)Counting objects:  66% (49/74)Counting objects:  67% (50/74)Counting objects:  68% (51/74)Counting objects:  70% (52/74)Counting objects:  71% (53/74)Counting objects:  72% (54/74)Counting objects:  74% (55/74)Counting objects:  75% (56/74)Counting objects:  77% (57/74)Counting objects:  78% (58/74)Counting objects:  79% (59/74)Counting objects:  81% (60/74)Counting objects:  82% (61/74)Counting objects:  83% (62/74)Counting objects:  85% (63/74)Counting objects:  86% (64/74)Counting objects:  87% (65/74)Counting objects:  89% (66/74)Counting objects:  90% (67/74)Counting objects:  91% (68/74)Counting objects:  93% (69/74)Counting objects:  94% (70/74)Counting objects:  95% (71/74)Counting objects:  97% (72/74)Counting objects:  98% (73/74)Counting objects: 100% (74/74)Counting objects: 100% (74/74), done.
Delta compression using up to 2 threads
Compressing objects:   1% (1/63)Compressing objects:   3% (2/63)Compressing objects:   4% (3/63)Compressing objects:   6% (4/63)Compressing objects:   7% (5/63)Compressing objects:   9% (6/63)Compressing objects:  11% (7/63)Compressing objects:  12% (8/63)Compressing objects:  14% (9/63)Compressing objects:  15% (10/63)Compressing objects:  17% (11/63)Compressing objects:  19% (12/63)Compressing objects:  20% (13/63)Compressing objects:  22% (14/63)Compressing objects:  23% (15/63)Compressing objects:  25% (16/63)Compressing objects:  26% (17/63)Compressing objects:  28% (18/63)Compressing objects:  30% (19/63)Compressing objects:  31% (20/63)Compressing objects:  33% (21/63)Compressing objects:  34% (22/63)Compressing objects:  36% (23/63)Compressing objects:  38% (24/63)Compressing objects:  39% (25/63)Compressing objects:  41% (26/63)Compressing objects:  42% (27/63)Compressing objects:  44% (28/63)Compressing objects:  46% (29/63)Compressing objects:  47% (30/63)Compressing objects:  49% (31/63)Compressing objects:  50% (32/63)Compressing objects:  52% (33/63)Compressing objects:  53% (34/63)Compressing objects:  55% (35/63)Compressing objects:  57% (36/63)Compressing objects:  58% (37/63)Compressing objects:  60% (38/63)Compressing objects:  61% (39/63)Compressing objects:  63% (40/63)Compressing objects:  65% (41/63)Compressing objects:  66% (42/63)Compressing objects:  68% (43/63)Compressing objects:  69% (44/63)Compressing objects:  71% (45/63)Compressing objects:  73% (46/63)Compressing objects:  74% (47/63)Compressing objects:  76% (48/63)Compressing objects:  77% (49/63)Compressing objects:  79% (50/63)Compressing objects:  80% (51/63)Compressing objects:  82% (52/63)Compressing objects:  84% (53/63)Compressing objects:  85% (54/63)Compressing objects:  87% (55/63)Compressing objects:  88% (56/63)Compressing objects:  90% (57/63)Compressing objects:  92% (58/63)Compressing objects:  93% (59/63)Compressing objects:  95% (60/63)Compressing objects:  96% (61/63)Compressing objects:  98% (62/63)Compressing objects: 100% (63/63)Compressing objects: 100% (63/63), done.
Writing objects:   1% (1/65)Writing objects:   3% (2/65)Writing objects:   4% (3/65)Writing objects:   6% (4/65)Writing objects:   7% (5/65)Writing objects:   9% (6/65)Writing objects:  10% (7/65)Writing objects:  12% (8/65)Writing objects:  13% (9/65)Writing objects:  15% (10/65)Writing objects:  16% (11/65)Writing objects:  21% (14/65)Writing objects:  23% (15/65)Writing objects:  24% (16/65)Writing objects:  26% (17/65)Writing objects:  27% (18/65)Writing objects:  30% (20/65)Writing objects:  32% (21/65)Writing objects:  35% (23/65)Writing objects:  36% (24/65)Writing objects:  38% (25/65)Writing objects:  40% (26/65)Writing objects:  41% (27/65)Writing objects:  43% (28/65)Writing objects:  44% (29/65)Writing objects:  46% (30/65)Writing objects:  47% (31/65)Writing objects:  49% (32/65)Writing objects:  50% (33/65)Writing objects:  52% (34/65)Writing objects:  53% (35/65)Writing objects:  55% (36/65)Writing objects:  56% (37/65)Writing objects:  58% (38/65)Writing objects:  60% (39/65)Writing objects:  61% (40/65)Writing objects:  63% (41/65)Writing objects:  64% (42/65)Writing objects:  66% (43/65)Writing objects:  67% (44/65)Writing objects:  69% (45/65)Writing objects:  70% (46/65)Writing objects:  72% (47/65)Writing objects:  75% (49/65)Writing objects:  76% (50/65)Writing objects:  78% (51/65)Writing objects:  80% (52/65)Writing objects:  81% (53/65)Writing objects:  83% (54/65)Writing objects:  86% (56/65)Writing objects:  87% (57/65)Writing objects:  89% (58/65)Writing objects:  90% (59/65)Writing objects:  92% (60/65)Writing objects:  93% (61/65)Writing objects:  95% (62/65)Writing objects:  96% (63/65)Writing objects:  98% (64/65)Writing objects: 100% (65/65)Writing objects: 100% (65/65), 16.98 KiB | 1.89 MiB/s, done.
Total 65 (delta 27), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/27)[Kremote: Resolving deltas:   3% (1/27)[Kremote: Resolving deltas:   7% (2/27)[Kremote: Resolving deltas:  11% (3/27)[Kremote: Resolving deltas:  14% (4/27)[Kremote: Resolving deltas:  18% (5/27)[Kremote: Resolving deltas:  22% (6/27)[Kremote: Resolving deltas:  25% (7/27)[Kremote: Resolving deltas:  29% (8/27)[Kremote: Resolving deltas:  33% (9/27)[Kremote: Resolving deltas:  37% (10/27)[Kremote: Resolving deltas:  40% (11/27)[Kremote: Resolving deltas:  44% (12/27)[Kremote: Resolving deltas:  48% (13/27)[Kremote: Resolving deltas:  51% (14/27)[Kremote: Resolving deltas:  55% (15/27)[Kremote: Resolving deltas:  59% (16/27)[Kremote: Resolving deltas:  62% (17/27)[Kremote: Resolving deltas:  66% (18/27)[Kremote: Resolving deltas:  70% (19/27)[Kremote: Resolving deltas:  74% (20/27)[Kremote: Resolving deltas:  77% (21/27)[Kremote: Resolving deltas:  81% (22/27)[Kremote: Resolving deltas:  85% (23/27)[Kremote: Resolving deltas:  88% (24/27)[Kremote: Resolving deltas:  92% (25/27)[Kremote: Resolving deltas:  96% (26/27)[Kremote: Resolving deltas: 100% (27/27)[Kremote: Resolving deltas: 100% (27/27), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   83d5876c3..84e65834e  HEAD -> main
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
Already up to date.
{"txid": "5fcab8b97f8c94fcf748ed3d2fff823f51d208fd6ef1c19110562c512c8a36fb", "height": 962076, "exists": false, "opReturn": ["6a4c5058325b54dc91733200304c9ea9d66c3ae658c4ca36050a40a3435eec5ddbacdc731c8c2e37b638425977cb603fcad77c398fc898180ed906f57a2b3ba705a45958e5d0000eae1b05be000d5361003088"], "path": "data/transactions/bitcoin/2026-W33/962076/5f/5fcab8b97f8c94fcf748ed3d2fff823f51d208fd6ef1c19110562c512c8a36fb.json"}
{"txid": "b23936de9487ccaa350c72b5e8c887ff22ec55c8f1dd14fe9277c4a461309fd1", "height": 962076, "exists": false, "opReturn": ["6a4c5058325b54dc91733200304c9ea9d66c3ae658c4ca36050a40a3435eec5ddbacdc731c8c2e37b638425977cb603fcad77c398fc898180ed906f57a2b3ba705a45958e5d0000eae1b05be000e2eb0001188"], "path": "data/transactions/bitcoin/2026-W33/962076/b2/b23936de9487ccaa350c72b5e8c887ff22ec55c8f1dd14fe9277c4a461309fd1.json"}
{"txid": "aa2267901f3e88bae43ee6efb2dada6068e211f5c6a050b4016398afce682e1b", "height": 962076, "exists": false, "opReturn": ["6a4c5058325b54dc91733200304c9ea9d66c3ae658c4ca36050a40a3435eec5ddbacdc731c8c2e37b638425977cb603fcad77c398fc898180ed906f57a2b3ba705a45958e5d0000eae1b05be000d4edc000c88"], "path": "data/transactions/bitcoin/2026-W33/962076/aa/aa2267901f3e88bae43ee6efb2dada6068e211f5c6a050b4016398afce682e1b.json"}
{"txid": "c78c7e44440a769c5a559e0d7de0b5949ff2114b4a8131a7bb65d12a2434cb37", "height": 962076, "exists": false, "opReturn": ["6a4c5058325b54dc91733200304c9ea9d66c3ae658c4ca36050a40a3435eec5ddbacdc731c8c2e37b638425977cb603fcad77c398fc898180ed906f57a2b3ba705a45958e5d0000eae1b05be000d3dbc00e088"], "path": "data/transactions/bitcoin/2026-W33/962076/c7/c78c7e44440a769c5a559e0d7de0b5949ff2114b4a8131a7bb65d12a2434cb37.json"}
{"txid": "a5776ef0a60ec1eafa75c85a4b36176c9ae8166d7f77a0deb6b3f09a2631a24d", "height": 962075, "exists": false, "opReturn": ["6a4c5058325b31dc7b22b781c1474c6249351f68da6e4a39989e2a73c23b57dfee0fc973ab7d839eb62cb1b231126e32418b34a36b1b9a78d460c22a4edd8a0a226486d63811000eae1a041e000e56ef00048c"], "path": "data/transactions/bitcoin/2026-W33/962075/a5/a5776ef0a60ec1eafa75c85a4b36176c9ae8166d7f77a0deb6b3f09a2631a24d.json"}
{"txid": "f8cfda6140a83ece188f91843805e7813461a661c798b4b952b4c4e4d1afbe2a", "height": 962075, "exists": false, "opReturn": ["6a4c5058325b31dc7b22b781c1474c6249351f68da6e4a39989e2a73c23b57dfee0fc973ab7d839eb62cb1b231126e32418b34a36b1b9a78d460c22a4edd8a0a226486d63811000eae1a041e000d536100308c"], "path": "data/transactions/bitcoin/2026-W33/962075/f8/f8cfda6140a83ece188f91843805e7813461a661c798b4b952b4c4e4d1afbe2a.json"}
{"txid": "8530887c9542ff2954a22f2b9168a8fc6045f2d9c4519bdd9678ce36be9b39e5", "height": 962075, "exists": false, "opReturn": ["6a4c5058325b31dc7b22b781c1474c6249351f68da6e4a39989e2a73c23b57dfee0fc973ab7d839eb62cb1b231126e32418b34a36b1b9a78d460c22a4edd8a0a226486d63811000eae1a041e000e2eb000118c"], "path": "data/transactions/bitcoin/2026-W33/962075/85/8530887c9542ff2954a22f2b9168a8fc6045f2d9c4519bdd9678ce36be9b39e5.json"}
{"txid": "470b3547df0f98ac9dc9370cf0e9c16b0957da4c4832bbf344c3d662e154484d", "height": 962075, "exists": false, "opReturn": ["6a4c5058325b31dc7b22b781c1474c6249351f68da6e4a39989e2a73c23b57dfee0fc973ab7d839eb62cb1b231126e32418b34a36b1b9a78d460c22a4edd8a0a226486d63811000eae1a041e000d3dbc00e08c"], "path": "data/transactions/bitcoin/2026-W33/962075/47/470b3547df0f98ac9dc9370cf0e9c16b0957da4c4832bbf344c3d662e154484d.json"}
{"txid": "cf3b7ae2692a34ebfbf09a05f80fb12f4e45bb3e6d44f6e64e3621a384587d8e", "height": 962075, "exists": false, "opReturn": ["6a4c5058325b31dc7b22b781c1474c6249351f68da6e4a39989e2a73c23b57dfee0fc973ab7d839eb62cb1b231126e32418b34a36b1b9a78d460c22a4edd8a0a226486d63811000eae1a041e000d4edc000c8c"], "path": "data/transactions/bitcoin/2026-W33/962075/cf/cf3b7ae2692a34ebfbf09a05f80fb12f4e45bb3e6d44f6e64e3621a384587d8e.json"}
{"txid": "11e4ad25a019a116361af9cb31c9dea4abddd01eefca9afb99b645826e317b08", "height": 962074, "exists": false, "opReturn": ["6a4c5058325b9ed82bd4595b3b33c56000ee3851fbb73b5e4f37a346e8d27cb151e550db70f2822bbd409758ea17cabf48e56d0f8f65ebdb55a0f5c86df04b8712174df77bee000eae18023c000d536100308b"], "path": "data/transactions/bitcoin/2026-W33/962074/11/11e4ad25a019a116361af9cb31c9dea4abddd01eefca9afb99b645826e317b08.json"}
{"txid": "84bbdbeba7db63097c41f244aa0b7321e6edb9c8b8491ae65686cb6228093794", "height": 962074, "exists": false, "opReturn": ["6a4c5058325b9ed82bd4595b3b33c56000ee3851fbb73b5e4f37a346e8d27cb151e550db70f2822bbd409758ea17cabf48e56d0f8f65ebdb55a0f5c86df04b8712174df77bee000eae18023c000e56ef00048b"], "path": "data/transactions/bitcoin/2026-W33/962074/84/84bbdbeba7db63097c41f244aa0b7321e6edb9c8b8491ae65686cb6228093794.json"}
{"txid": "0a00c82cd84fc1eae90fd62aa61d0659bc8e914d16b3044cf23aedc40259919e", "height": 962074, "exists": false, "opReturn": ["6a4c5058325b9ed82bd4595b3b33c56000ee3851fbb73b5e4f37a346e8d27cb151e550db70f2822bbd409758ea17cabf48e56d0f8f65ebdb55a0f5c86df04b8712174df77bee000eae18023c000d4edc000c8b"], "path": "data/transactions/bitcoin/2026-W33/962074/0a/0a00c82cd84fc1eae90fd62aa61d0659bc8e914d16b3044cf23aedc40259919e.json"}
{"txid": "07654c5688d9fae9c6f5d0e12c4fc2a9c4a2399bf3fdcc1d1e13780a991b685f", "height": 962074, "exists": false, "opReturn": ["6a4c5058325b9ed82bd4595b3b33c56000ee3851fbb73b5e4f37a346e8d27cb151e550db70f2822bbd409758ea17cabf48e56d0f8f65ebdb55a0f5c86df04b8712174df77bee000eae18023c000e2eb000118b"], "path": "data/transactions/bitcoin/2026-W33/962074/07/07654c5688d9fae9c6f5d0e12c4fc2a9c4a2399bf3fdcc1d1e13780a991b685f.json"}
{"txid": "a652aa976f74e10495bbe828159c4b9ea1fd60e6a6378fad2823b1bf4150b534", "height": 962074, "exists": false, "opReturn": ["6a4c5058325b9ed82bd4595b3b33c56000ee3851fbb73b5e4f37a346e8d27cb151e550db70f2822bbd409758ea17cabf48e56d0f8f65ebdb55a0f5c86df04b8712174df77bee000eae18023c000d3dbc00e08b"], "path": "data/transactions/bitcoin/2026-W33/962074/a6/a652aa976f74e10495bbe828159c4b9ea1fd60e6a6378fad2823b1bf4150b534.json"}
{"txid": "640f5f306bd36458e21ccc5500032bffba0717108a90c910d8042b85cccabae7", "height": 962072, "exists": false, "opReturn": ["6a4c5058325b1f6eb0cf507a3f23f2bbaeae9f2a186e5932082729a035420f9117b6b6153838ee435633e1be6c89617ca6001f6f60ac86e29355b2610d8792a89bb1634e2209000eae1703ce000e56ef000489"], "path": "data/transactions/bitcoin/2026-W33/962072/64/640f5f306bd36458e21ccc5500032bffba0717108a90c910d8042b85cccabae7.json"}
{"txid": "914bab1901af121e3067a2302c88291a7974ded3da70d6ea8a9e32217eddef00", "height": 962072, "exists": false, "opReturn": ["6a4c5058325b1f6eb0cf507a3f23f2bbaeae9f2a186e5932082729a035420f9117b6b6153838ee435633e1be6c89617ca6001f6f60ac86e29355b2610d8792a89bb1634e2209000eae1703ce000d5361003089"], "path": "data/transactions/bitcoin/2026-W33/962072/91/914bab1901af121e3067a2302c88291a7974ded3da70d6ea8a9e32217eddef00.json"}
{"txid": "3c79cce1ddd644dbdf7f896f4e17c3a88f827dcdbeed4f2d9e10969dbda70ea0", "height": 962072, "exists": false, "opReturn": ["6a4c5058325b1f6eb0cf507a3f23f2bbaeae9f2a186e5932082729a035420f9117b6b6153838ee435633e1be6c89617ca6001f6f60ac86e29355b2610d8792a89bb1634e2209000eae1703ce000d4edc000c89"], "path": "data/transactions/bitcoin/2026-W33/962072/3c/3c79cce1ddd644dbdf7f896f4e17c3a88f827dcdbeed4f2d9e10969dbda70ea0.json"}
{"txid": "70bc498bf0a0e91fccc5b025c1b6879158c11467671731c8dca76993651c3552", "height": 962072, "exists": false, "opReturn": ["6a4c5058325b1f6eb0cf507a3f23f2bbaeae9f2a186e5932082729a035420f9117b6b6153838ee435633e1be6c89617ca6001f6f60ac86e29355b2610d8792a89bb1634e2209000eae1703ce000e2eb0001189"], "path": "data/transactions/bitcoin/2026-W33/962072/70/70bc498bf0a0e91fccc5b025c1b6879158c11467671731c8dca76993651c3552.json"}
{"txid": "ca9be40403d13fcd7d9d5c159174029d95bb5703fd4b146160109abf38d11690", "height": 962072, "exists": false, "opReturn": ["6a4c5058325b1f6eb0cf507a3f23f2bbaeae9f2a186e5932082729a035420f9117b6b6153838ee435633e1be6c89617ca6001f6f60ac86e29355b2610d8792a89bb1634e2209000eae1703ce000d3dbc00e089"], "path": "data/transactions/bitcoin/2026-W33/962072/ca/ca9be40403d13fcd7d9d5c159174029d95bb5703fd4b146160109abf38d11690.json"}
{"txid": "c0a9b72caa02704484d664cc94fedda30ad209ebd697c61e3e5fdf2fc0c8247b", "height": 962071, "exists": false, "opReturn": ["6a4c5058325bbd9ce50129484a0a849ab3bd14c813dda1e8b5919a1ed13f72655cb4c0aa22db422b37a926547206238364b7d4140f51fb4e1f0399787ebf72bba92888b766e2000eae1601db000e56ef000488"], "path": "data/transactions/bitcoin/2026-W33/962071/c0/c0a9b72caa02704484d664cc94fedda30ad209ebd697c61e3e5fdf2fc0c8247b.json"}
{"txid": "859024038aba9e4a591e6b1b253421b21e7f3029485e5f160cad9c793e67a52d", "height": 962071, "exists": false, "opReturn": ["6a4c5058325bbd9ce50129484a0a849ab3bd14c813dda1e8b5919a1ed13f72655cb4c0aa22db422b37a926547206238364b7d4140f51fb4e1f0399787ebf72bba92888b766e2000eae1601db000d5361003088"], "path": "data/transactions/bitcoin/2026-W33/962071/85/859024038aba9e4a591e6b1b253421b21e7f3029485e5f160cad9c793e67a52d.json"}
{"txid": "8f4b8c64694468b4e0577612303da56ab7e839eafac820cf16454a85c839d325", "height": 962071, "exists": false, "opReturn": ["6a4c5058325bbd9ce50129484a0a849ab3bd14c813dda1e8b5919a1ed13f72655cb4c0aa22db422b37a926547206238364b7d4140f51fb4e1f0399787ebf72bba92888b766e2000eae1601db000d4edc000c88"], "path": "data/transactions/bitcoin/2026-W33/962071/8f/8f4b8c64694468b4e0577612303da56ab7e839eafac820cf16454a85c839d325.json"}
{"txid": "beb54bc4bc85615ddb605ac02a38a5a4d85c34e06807391c47eed0f63d83243b", "height": 962071, "exists": false, "opReturn": ["6a4c5058325bbd9ce50129484a0a849ab3bd14c813dda1e8b5919a1ed13f72655cb4c0aa22db422b37a926547206238364b7d4140f51fb4e1f0399787ebf72bba92888b766e2000eae1601db000e2eb0001188"], "path": "data/transactions/bitcoin/2026-W33/962071/be/beb54bc4bc85615ddb605ac02a38a5a4d85c34e06807391c47eed0f63d83243b.json"}
{"txid": "da594f70b72ba767248dd314050d046ee1eddf24c54442c4fd472f9df7d3e9d3", "height": 962071, "exists": false, "opReturn": ["6a4c5058325bbd9ce50129484a0a849ab3bd14c813dda1e8b5919a1ed13f72655cb4c0aa22db422b37a926547206238364b7d4140f51fb4e1f0399787ebf72bba92888b766e2000eae1601db000d3dbc00e088"], "path": "data/transactions/bitcoin/2026-W33/962071/da/da594f70b72ba767248dd314050d046ee1eddf24c54442c4fd472f9df7d3e9d3.json"}
{"txid": "3dce764df943a04dfb0c2a988e335669eb7a934e8409d95469c66970757c07ba", "height": 962070, "exists": false, "opReturn": ["6a4c5058325bb85fad752a6c6653324b135b2c220a6fa9ddf287eed9601bb1804a76731ea0f020db3e7369554b8080bff8d13bceb3b6d438b50030b098cc9a44f31e8b75fd5f000eae1502cb000e56ef00048c"], "path": "data/transactions/bitcoin/2026-W33/962070/3d/3dce764df943a04dfb0c2a988e335669eb7a934e8409d95469c66970757c07ba.json"}
{"received": 25, "written": 25, "outsideArchiveYear": 0, "olderThanArchiveYear": 0, "nextBefore": "3dce764df943a04dfb0c2a988e335669eb7a934e8409d95469c66970757c07ba", "mode": "write"}
[main a8d328d47] Archive Bitcoin Thunderword scan
 26 files changed, 1631 insertions(+), 1 deletion(-)
 create mode 100644 data/transactions/bitcoin/2026-W33/962070/3d/3dce764df943a04dfb0c2a988e335669eb7a934e8409d95469c66970757c07ba.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962071/85/859024038aba9e4a591e6b1b253421b21e7f3029485e5f160cad9c793e67a52d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962071/8f/8f4b8c64694468b4e0577612303da56ab7e839eafac820cf16454a85c839d325.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962071/be/beb54bc4bc85615ddb605ac02a38a5a4d85c34e06807391c47eed0f63d83243b.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962071/c0/c0a9b72caa02704484d664cc94fedda30ad209ebd697c61e3e5fdf2fc0c8247b.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962071/da/da594f70b72ba767248dd314050d046ee1eddf24c54442c4fd472f9df7d3e9d3.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962072/3c/3c79cce1ddd644dbdf7f896f4e17c3a88f827dcdbeed4f2d9e10969dbda70ea0.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962072/64/640f5f306bd36458e21ccc5500032bffba0717108a90c910d8042b85cccabae7.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962072/70/70bc498bf0a0e91fccc5b025c1b6879158c11467671731c8dca76993651c3552.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962072/91/914bab1901af121e3067a2302c88291a7974ded3da70d6ea8a9e32217eddef00.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962072/ca/ca9be40403d13fcd7d9d5c159174029d95bb5703fd4b146160109abf38d11690.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962074/07/07654c5688d9fae9c6f5d0e12c4fc2a9c4a2399bf3fdcc1d1e13780a991b685f.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962074/0a/0a00c82cd84fc1eae90fd62aa61d0659bc8e914d16b3044cf23aedc40259919e.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962074/11/11e4ad25a019a116361af9cb31c9dea4abddd01eefca9afb99b645826e317b08.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962074/84/84bbdbeba7db63097c41f244aa0b7321e6edb9c8b8491ae65686cb6228093794.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962074/a6/a652aa976f74e10495bbe828159c4b9ea1fd60e6a6378fad2823b1bf4150b534.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962075/47/470b3547df0f98ac9dc9370cf0e9c16b0957da4c4832bbf344c3d662e154484d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962075/85/8530887c9542ff2954a22f2b9168a8fc6045f2d9c4519bdd9678ce36be9b39e5.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962075/a5/a5776ef0a60ec1eafa75c85a4b36176c9ae8166d7f77a0deb6b3f09a2631a24d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962075/cf/cf3b7ae2692a34ebfbf09a05f80fb12f4e45bb3e6d44f6e64e3621a384587d8e.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962075/f8/f8cfda6140a83ece188f91843805e7813461a661c798b4b952b4c4e4d1afbe2a.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962076/5f/5fcab8b97f8c94fcf748ed3d2fff823f51d208fd6ef1c19110562c512c8a36fb.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962076/aa/aa2267901f3e88bae43ee6efb2dada6068e211f5c6a050b4016398afce682e1b.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962076/b2/b23936de9487ccaa350c72b5e8c887ff22ec55c8f1dd14fe9277c4a461309fd1.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962076/c7/c78c7e44440a769c5a559e0d7de0b5949ff2114b4a8131a7bb65d12a2434cb37.json
Enumerating objects: 74, done.
Counting objects:   1% (1/74)Counting objects:   2% (2/74)Counting objects:   4% (3/74)Counting objects:   5% (4/74)Counting objects:   6% (5/74)Counting objects:   8% (6/74)Counting objects:   9% (7/74)Counting objects:  10% (8/74)Counting objects:  12% (9/74)Counting objects:  13% (10/74)Counting objects:  14% (11/74)Counting objects:  16% (12/74)Counting objects:  17% (13/74)Counting objects:  18% (14/74)Counting objects:  20% (15/74)Counting objects:  21% (16/74)Counting objects:  22% (17/74)Counting objects:  24% (18/74)Counting objects:  25% (19/74)Counting objects:  27% (20/74)Counting objects:  28% (21/74)Counting objects:  29% (22/74)Counting objects:  31% (23/74)Counting objects:  32% (24/74)Counting objects:  33% (25/74)Counting objects:  35% (26/74)Counting objects:  36% (27/74)Counting objects:  37% (28/74)Counting objects:  39% (29/74)Counting objects:  40% (30/74)Counting objects:  41% (31/74)Counting objects:  43% (32/74)Counting objects:  44% (33/74)Counting objects:  45% (34/74)Counting objects:  47% (35/74)Counting objects:  48% (36/74)Counting objects:  50% (37/74)Counting objects:  51% (38/74)Counting objects:  52% (39/74)Counting objects:  54% (40/74)Counting objects:  55% (41/74)Counting objects:  56% (42/74)Counting objects:  58% (43/74)Counting objects:  59% (44/74)Counting objects:  60% (45/74)Counting objects:  62% (46/74)Counting objects:  63% (47/74)Counting objects:  64% (48/74)Counting objects:  66% (49/74)Counting objects:  67% (50/74)Counting objects:  68% (51/74)Counting objects:  70% (52/74)Counting objects:  71% (53/74)Counting objects:  72% (54/74)Counting objects:  74% (55/74)Counting objects:  75% (56/74)Counting objects:  77% (57/74)Counting objects:  78% (58/74)Counting objects:  79% (59/74)Counting objects:  81% (60/74)Counting objects:  82% (61/74)Counting objects:  83% (62/74)Counting objects:  85% (63/74)Counting objects:  86% (64/74)Counting objects:  87% (65/74)Counting objects:  89% (66/74)Counting objects:  90% (67/74)Counting objects:  91% (68/74)Counting objects:  93% (69/74)Counting objects:  94% (70/74)Counting objects:  95% (71/74)Counting objects:  97% (72/74)Counting objects:  98% (73/74)Counting objects: 100% (74/74)Counting objects: 100% (74/74), done.
Delta compression using up to 2 threads
Compressing objects:   1% (1/63)Compressing objects:   3% (2/63)Compressing objects:   4% (3/63)Compressing objects:   6% (4/63)Compressing objects:   7% (5/63)Compressing objects:   9% (6/63)Compressing objects:  11% (7/63)Compressing objects:  12% (8/63)Compressing objects:  14% (9/63)Compressing objects:  15% (10/63)Compressing objects:  17% (11/63)Compressing objects:  19% (12/63)Compressing objects:  20% (13/63)Compressing objects:  22% (14/63)Compressing objects:  23% (15/63)Compressing objects:  25% (16/63)Compressing objects:  26% (17/63)Compressing objects:  28% (18/63)Compressing objects:  30% (19/63)Compressing objects:  31% (20/63)Compressing objects:  33% (21/63)Compressing objects:  34% (22/63)Compressing objects:  36% (23/63)Compressing objects:  38% (24/63)Compressing objects:  39% (25/63)Compressing objects:  41% (26/63)Compressing objects:  42% (27/63)Compressing objects:  44% (28/63)Compressing objects:  46% (29/63)Compressing objects:  47% (30/63)Compressing objects:  49% (31/63)Compressing objects:  50% (32/63)Compressing objects:  52% (33/63)Compressing objects:  53% (34/63)Compressing objects:  55% (35/63)Compressing objects:  57% (36/63)Compressing objects:  58% (37/63)Compressing objects:  60% (38/63)Compressing objects:  61% (39/63)Compressing objects:  63% (40/63)Compressing objects:  65% (41/63)Compressing objects:  66% (42/63)Compressing objects:  68% (43/63)Compressing objects:  69% (44/63)Compressing objects:  71% (45/63)Compressing objects:  73% (46/63)Compressing objects:  74% (47/63)Compressing objects:  76% (48/63)Compressing objects:  77% (49/63)Compressing objects:  79% (50/63)Compressing objects:  80% (51/63)Compressing objects:  82% (52/63)Compressing objects:  84% (53/63)Compressing objects:  85% (54/63)Compressing objects:  87% (55/63)Compressing objects:  88% (56/63)Compressing objects:  90% (57/63)Compressing objects:  92% (58/63)Compressing objects:  93% (59/63)Compressing objects:  95% (60/63)Compressing objects:  96% (61/63)Compressing objects:  98% (62/63)Compressing objects: 100% (63/63)Compressing objects: 100% (63/63), done.
Writing objects:   1% (1/65)Writing objects:   3% (2/65)Writing objects:   4% (3/65)Writing objects:   6% (4/65)Writing objects:   7% (5/65)Writing objects:   9% (6/65)Writing objects:  10% (7/65)Writing objects:  12% (8/65)Writing objects:  13% (9/65)Writing objects:  15% (10/65)Writing objects:  16% (11/65)Writing objects:  20% (13/65)Writing objects:  21% (14/65)Writing objects:  23% (15/65)Writing objects:  24% (16/65)Writing objects:  26% (17/65)Writing objects:  32% (21/65)Writing objects:  33% (22/65)Writing objects:  35% (23/65)Writing objects:  36% (24/65)Writing objects:  38% (25/65)Writing objects:  43% (28/65)Writing objects:  44% (29/65)Writing objects:  46% (30/65)Writing objects:  47% (31/65)Writing objects:  49% (32/65)Writing objects:  52% (34/65)Writing objects:  53% (35/65)Writing objects:  55% (36/65)Writing objects:  58% (38/65)Writing objects:  60% (39/65)Writing objects:  61% (40/65)Writing objects:  63% (41/65)Writing objects:  64% (42/65)Writing objects:  67% (44/65)Writing objects:  69% (45/65)Writing objects:  70% (46/65)Writing objects:  72% (47/65)Writing objects:  73% (48/65)Writing objects:  75% (49/65)Writing objects:  76% (50/65)Writing objects:  78% (51/65)Writing objects:  80% (52/65)Writing objects:  81% (53/65)Writing objects:  83% (54/65)Writing objects:  84% (55/65)Writing objects:  86% (56/65)Writing objects:  87% (57/65)Writing objects:  89% (58/65)Writing objects:  90% (59/65)Writing objects:  92% (60/65)Writing objects:  93% (61/65)Writing objects:  95% (62/65)Writing objects:  96% (63/65)Writing objects:  98% (64/65)Writing objects: 100% (65/65)Writing objects: 100% (65/65), 16.19 KiB | 1.80 MiB/s, done.
Total 65 (delta 29), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/29)[Kremote: Resolving deltas:   3% (1/29)[Kremote: Resolving deltas:   6% (2/29)[Kremote: Resolving deltas:  10% (3/29)[Kremote: Resolving deltas:  13% (4/29)[Kremote: Resolving deltas:  17% (5/29)[Kremote: Resolving deltas:  20% (6/29)[Kremote: Resolving deltas:  24% (7/29)[Kremote: Resolving deltas:  27% (8/29)[Kremote: Resolving deltas:  31% (9/29)[Kremote: Resolving deltas:  34% (10/29)[Kremote: Resolving deltas:  37% (11/29)[Kremote: Resolving deltas:  41% (12/29)[Kremote: Resolving deltas:  44% (13/29)[Kremote: Resolving deltas:  48% (14/29)[Kremote: Resolving deltas:  51% (15/29)[Kremote: Resolving deltas:  55% (16/29)[Kremote: Resolving deltas:  58% (17/29)[Kremote: Resolving deltas:  62% (18/29)[Kremote: Resolving deltas:  65% (19/29)[Kremote: Resolving deltas:  68% (20/29)[Kremote: Resolving deltas:  72% (21/29)[Kremote: Resolving deltas:  75% (22/29)[Kremote: Resolving deltas:  79% (23/29)[Kremote: Resolving deltas:  82% (24/29)[Kremote: Resolving deltas:  86% (25/29)[Kremote: Resolving deltas:  89% (26/29)[Kremote: Resolving deltas:  93% (27/29)[Kremote: Resolving deltas:  96% (28/29)[Kremote: Resolving deltas: 100% (29/29)[Kremote: Resolving deltas: 100% (29/29), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   84e65834e..a8d328d47  HEAD -> main
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
Already up to date.
{"txid": "81a827ec1190b0d119732c5b60616665a8a651b67001bcaf71a006543eaa804e", "height": 962070, "exists": false, "opReturn": ["6a4c5058325bb85fad752a6c6653324b135b2c220a6fa9ddf287eed9601bb1804a76731ea0f020db3e7369554b8080bff8d13bceb3b6d438b50030b098cc9a44f31e8b75fd5f000eae1502cb000d536100308c"], "path": "data/transactions/bitcoin/2026-W33/962070/81/81a827ec1190b0d119732c5b60616665a8a651b67001bcaf71a006543eaa804e.json"}
{"txid": "7f9198eee211c4e9358b35afa2e93ff68a8ef5ff67720d0d300cba700db0b281", "height": 962070, "exists": false, "opReturn": ["6a4c5058325bb85fad752a6c6653324b135b2c220a6fa9ddf287eed9601bb1804a76731ea0f020db3e7369554b8080bff8d13bceb3b6d438b50030b098cc9a44f31e8b75fd5f000eae1502cb000e2eb000118c"], "path": "data/transactions/bitcoin/2026-W33/962070/7f/7f9198eee211c4e9358b35afa2e93ff68a8ef5ff67720d0d300cba700db0b281.json"}
{"txid": "93c3a607b53dbe73bdaaa7bb2fbfb941371e83226285168af83bb39c0559a31b", "height": 962070, "exists": false, "opReturn": ["6a4c5058325bb85fad752a6c6653324b135b2c220a6fa9ddf287eed9601bb1804a76731ea0f020db3e7369554b8080bff8d13bceb3b6d438b50030b098cc9a44f31e8b75fd5f000eae1502cb000d3dbc00e08c"], "path": "data/transactions/bitcoin/2026-W33/962070/93/93c3a607b53dbe73bdaaa7bb2fbfb941371e83226285168af83bb39c0559a31b.json"}
{"txid": "b3961d40d774e67c1716e6f8fea70f159633924d26e07d0e65db900fc1fdefdb", "height": 962070, "exists": false, "opReturn": ["6a4c5058325bb85fad752a6c6653324b135b2c220a6fa9ddf287eed9601bb1804a76731ea0f020db3e7369554b8080bff8d13bceb3b6d438b50030b098cc9a44f31e8b75fd5f000eae1502cb000d4edc000c8c"], "path": "data/transactions/bitcoin/2026-W33/962070/b3/b3961d40d774e67c1716e6f8fea70f159633924d26e07d0e65db900fc1fdefdb.json"}
{"txid": "6d974f1c2a947d899447df3e997b0ebf3117fe38d7003d2d6989daadd5658291", "height": 962069, "exists": false, "opReturn": ["6a4c5058325bdb2f3241386f1760fa2451ea97e621965e3e47e945106f4e5b91380bde6b3ee21b2d6ccfc3f266dc5503ae8babda84227e62f849735b39ad99dd1bcb4d8c98d6000eae1400e2000e56ef00048b"], "path": "data/transactions/bitcoin/2026-W33/962069/6d/6d974f1c2a947d899447df3e997b0ebf3117fe38d7003d2d6989daadd5658291.json"}
{"txid": "caf18af66f383355844d30e0609fcc8cc8abe1ad06de24120a166b0b43ab1aa0", "height": 962069, "exists": false, "opReturn": ["6a4c5058325bdb2f3241386f1760fa2451ea97e621965e3e47e945106f4e5b91380bde6b3ee21b2d6ccfc3f266dc5503ae8babda84227e62f849735b39ad99dd1bcb4d8c98d6000eae1400e2000d536100308b"], "path": "data/transactions/bitcoin/2026-W33/962069/ca/caf18af66f383355844d30e0609fcc8cc8abe1ad06de24120a166b0b43ab1aa0.json"}
{"txid": "32210a215860b76d33ee30d693dce2fcfc63aea04b6acbce3bd56cc2b19f523d", "height": 962069, "exists": false, "opReturn": ["6a4c5058325bdb2f3241386f1760fa2451ea97e621965e3e47e945106f4e5b91380bde6b3ee21b2d6ccfc3f266dc5503ae8babda84227e62f849735b39ad99dd1bcb4d8c98d6000eae1400e2000e2eb000118b"], "path": "data/transactions/bitcoin/2026-W33/962069/32/32210a215860b76d33ee30d693dce2fcfc63aea04b6acbce3bd56cc2b19f523d.json"}
{"txid": "05fafa0b8fbc9820f5c2f612c55f8e3752c78e633cc81e56dc5ba96ff117c98e", "height": 962069, "exists": false, "opReturn": ["6a4c5058325bdb2f3241386f1760fa2451ea97e621965e3e47e945106f4e5b91380bde6b3ee21b2d6ccfc3f266dc5503ae8babda84227e62f849735b39ad99dd1bcb4d8c98d6000eae1400e2000d3dbc00e08b"], "path": "data/transactions/bitcoin/2026-W33/962069/05/05fafa0b8fbc9820f5c2f612c55f8e3752c78e633cc81e56dc5ba96ff117c98e.json"}
{"txid": "fb7022c2d06a118b3aea1d9665025f8ca57219535cf82ea2a67208dec48390a4", "height": 962069, "exists": false, "opReturn": ["6a4c5058325bdb2f3241386f1760fa2451ea97e621965e3e47e945106f4e5b91380bde6b3ee21b2d6ccfc3f266dc5503ae8babda84227e62f849735b39ad99dd1bcb4d8c98d6000eae1400e2000d4edc000c8b"], "path": "data/transactions/bitcoin/2026-W33/962069/fb/fb7022c2d06a118b3aea1d9665025f8ca57219535cf82ea2a67208dec48390a4.json"}
{"txid": "976d248d78eea2dfcc0a6bba79ba3a200a49257b47cd624f18fd5cf84815a77c", "height": 962068, "exists": false, "opReturn": ["6a4c5058325bc7a7b52b7f9494ba48750f633536b42344896b28f5850c8bb544505df4ae042ee31b0830327454f9d20ab182e2b2d1beeb0c464c88061400b4c7604dbe5ffd07000eae130320000d536100308a"], "path": "data/transactions/bitcoin/2026-W33/962068/97/976d248d78eea2dfcc0a6bba79ba3a200a49257b47cd624f18fd5cf84815a77c.json"}
{"txid": "f729aeee19ab7b1b41465d9629126be0cc6528dd2c8cd7caeb7ceb36b965da45", "height": 962068, "exists": false, "opReturn": ["6a4c5058325bc7a7b52b7f9494ba48750f633536b42344896b28f5850c8bb544505df4ae042ee31b0830327454f9d20ab182e2b2d1beeb0c464c88061400b4c7604dbe5ffd07000eae130320000e56ef00048a"], "path": "data/transactions/bitcoin/2026-W33/962068/f7/f729aeee19ab7b1b41465d9629126be0cc6528dd2c8cd7caeb7ceb36b965da45.json"}
{"txid": "01ae9571535f9facac2bc642798f1c159545f06198ae3ac86ed7b9e4096ef360", "height": 962068, "exists": false, "opReturn": ["6a4c5058325bc7a7b52b7f9494ba48750f633536b42344896b28f5850c8bb544505df4ae042ee31b0830327454f9d20ab182e2b2d1beeb0c464c88061400b4c7604dbe5ffd07000eae130320000d4edc000c8a"], "path": "data/transactions/bitcoin/2026-W33/962068/01/01ae9571535f9facac2bc642798f1c159545f06198ae3ac86ed7b9e4096ef360.json"}
{"txid": "3d2d2da07f6eb1b517315a9b114799bbea0e11246f33268ab46f0f7da77bd629", "height": 962068, "exists": false, "opReturn": ["6a4c5058325bc7a7b52b7f9494ba48750f633536b42344896b28f5850c8bb544505df4ae042ee31b0830327454f9d20ab182e2b2d1beeb0c464c88061400b4c7604dbe5ffd07000eae130320000e2eb000118a"], "path": "data/transactions/bitcoin/2026-W33/962068/3d/3d2d2da07f6eb1b517315a9b114799bbea0e11246f33268ab46f0f7da77bd629.json"}
{"txid": "953148cb8d368d1caecbe1680d2c97af4ed47f3b71145a1afdea92dca299738d", "height": 962068, "exists": false, "opReturn": ["6a4c5058325bc7a7b52b7f9494ba48750f633536b42344896b28f5850c8bb544505df4ae042ee31b0830327454f9d20ab182e2b2d1beeb0c464c88061400b4c7604dbe5ffd07000eae130320000d3dbc00e08a"], "path": "data/transactions/bitcoin/2026-W33/962068/95/953148cb8d368d1caecbe1680d2c97af4ed47f3b71145a1afdea92dca299738d.json"}
{"txid": "d2e52806a2187922486a210fc8ca1ae62e0c6a00fed659d7c201816d4330f572", "height": 962067, "exists": false, "opReturn": ["6a4c5058325b9c01762b88ce8687c567cefaf3767d7ee07d4830d7b61de1241f6aff99ab30a0e02c6b38d205db0e51587d8a976e0455649976e7e713c90fde9f4b323193a83f000eae120141000d5361003089"], "path": "data/transactions/bitcoin/2026-W33/962067/d2/d2e52806a2187922486a210fc8ca1ae62e0c6a00fed659d7c201816d4330f572.json"}
{"txid": "2544ce0a2fbe76c20de17ab94c2ddc1936adcf794014cb56b7eee8827912338f", "height": 962067, "exists": false, "opReturn": ["6a4c5058325b9c01762b88ce8687c567cefaf3767d7ee07d4830d7b61de1241f6aff99ab30a0e02c6b38d205db0e51587d8a976e0455649976e7e713c90fde9f4b323193a83f000eae120141000e56ef000489"], "path": "data/transactions/bitcoin/2026-W33/962067/25/2544ce0a2fbe76c20de17ab94c2ddc1936adcf794014cb56b7eee8827912338f.json"}
{"txid": "6815b42c55de94f2711b1a26e001b2f730ae01549c192fc2d39d4bcd675a5ac7", "height": 962067, "exists": false, "opReturn": ["6a4c5058325b9c01762b88ce8687c567cefaf3767d7ee07d4830d7b61de1241f6aff99ab30a0e02c6b38d205db0e51587d8a976e0455649976e7e713c90fde9f4b323193a83f000eae120141000e2eb0001189"], "path": "data/transactions/bitcoin/2026-W33/962067/68/6815b42c55de94f2711b1a26e001b2f730ae01549c192fc2d39d4bcd675a5ac7.json"}
{"txid": "912120d450e52a563170f94796e52ebd76c75c2ff3b5e60e911ca09b5036f44c", "height": 962067, "exists": false, "opReturn": ["6a4c5058325b9c01762b88ce8687c567cefaf3767d7ee07d4830d7b61de1241f6aff99ab30a0e02c6b38d205db0e51587d8a976e0455649976e7e713c90fde9f4b323193a83f000eae120141000d4edc000c89"], "path": "data/transactions/bitcoin/2026-W33/962067/91/912120d450e52a563170f94796e52ebd76c75c2ff3b5e60e911ca09b5036f44c.json"}
{"txid": "3b253ff2943af31838578324631a99bde45961eb62cbc8f9627c77d2aca8498c", "height": 962067, "exists": false, "opReturn": ["6a4c5058325b9c01762b88ce8687c567cefaf3767d7ee07d4830d7b61de1241f6aff99ab30a0e02c6b38d205db0e51587d8a976e0455649976e7e713c90fde9f4b323193a83f000eae120141000d3dbc00e089"], "path": "data/transactions/bitcoin/2026-W33/962067/3b/3b253ff2943af31838578324631a99bde45961eb62cbc8f9627c77d2aca8498c.json"}
{"txid": "370ae0f8915c8e84a137a236d257358ae775eb4df00c67c69c2fcc385c46b0ff", "height": 962066, "exists": false, "opReturn": ["6a4c5058325b33652a3e61fad62f089e22f492c239688d7e318cce244b47c8214f394124d277a9c772f2f0b3573c8bf59eeab9994d3af841bf4015d40ab79471c387cd5dbf86000eae1104f2000e56ef000488"], "path": "data/transactions/bitcoin/2026-W33/962066/37/370ae0f8915c8e84a137a236d257358ae775eb4df00c67c69c2fcc385c46b0ff.json"}
{"txid": "6e0cb96b19361279c9aac2b851b26fe1f5ef232f12a18d3870b5436bd1f8a536", "height": 962066, "exists": false, "opReturn": ["6a4c5058325b33652a3e61fad62f089e22f492c239688d7e318cce244b47c8214f394124d277a9c772f2f0b3573c8bf59eeab9994d3af841bf4015d40ab79471c387cd5dbf86000eae1104f2000d5361003088"], "path": "data/transactions/bitcoin/2026-W33/962066/6e/6e0cb96b19361279c9aac2b851b26fe1f5ef232f12a18d3870b5436bd1f8a536.json"}
{"txid": "06740a9b3f9e08b0c1bc811cff1408aed6171be4878cf664f3c29c81064f74c0", "height": 962066, "exists": false, "opReturn": ["6a4c5058325b33652a3e61fad62f089e22f492c239688d7e318cce244b47c8214f394124d277a9c772f2f0b3573c8bf59eeab9994d3af841bf4015d40ab79471c387cd5dbf86000eae1104f2000d4edc000c88"], "path": "data/transactions/bitcoin/2026-W33/962066/06/06740a9b3f9e08b0c1bc811cff1408aed6171be4878cf664f3c29c81064f74c0.json"}
{"txid": "7353b46ac07d077257473c7586a59274cedeb201dc2a7a819aa1f9451644ed49", "height": 962066, "exists": false, "opReturn": ["6a4c5058325b33652a3e61fad62f089e22f492c239688d7e318cce244b47c8214f394124d277a9c772f2f0b3573c8bf59eeab9994d3af841bf4015d40ab79471c387cd5dbf86000eae1104f2000e2eb0001188"], "path": "data/transactions/bitcoin/2026-W33/962066/73/7353b46ac07d077257473c7586a59274cedeb201dc2a7a819aa1f9451644ed49.json"}
{"txid": "e8cf290ea454588126260c4acd7b96c5107e3ee0afbe2f78724e4f61301bd174", "height": 962066, "exists": false, "opReturn": ["6a4c5058325b33652a3e61fad62f089e22f492c239688d7e318cce244b47c8214f394124d277a9c772f2f0b3573c8bf59eeab9994d3af841bf4015d40ab79471c387cd5dbf86000eae1104f2000d3dbc00e088"], "path": "data/transactions/bitcoin/2026-W33/962066/e8/e8cf290ea454588126260c4acd7b96c5107e3ee0afbe2f78724e4f61301bd174.json"}
{"txid": "10147cacb1254d7a2b536270cf49c05b331c58bffb077e7aa1d0c588af3f73df", "height": 962065, "exists": false, "opReturn": ["6a4c5058325ba437dfe74d251eede228bf485c274a8dac9ea233df6698b62a8123eb66e16a55c35acdb5176588e4e0720ef2963870fabb5530e2064dcca91d240924c05c0c9b000eae100303000d536100308c"], "path": "data/transactions/bitcoin/2026-W33/962065/10/10147cacb1254d7a2b536270cf49c05b331c58bffb077e7aa1d0c588af3f73df.json"}
{"received": 25, "written": 25, "outsideArchiveYear": 0, "olderThanArchiveYear": 0, "nextBefore": "10147cacb1254d7a2b536270cf49c05b331c58bffb077e7aa1d0c588af3f73df", "mode": "write"}
[main 2dff74525] Archive Bitcoin Thunderword scan
 26 files changed, 1631 insertions(+), 1 deletion(-)
 create mode 100644 data/transactions/bitcoin/2026-W33/962065/10/10147cacb1254d7a2b536270cf49c05b331c58bffb077e7aa1d0c588af3f73df.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962066/06/06740a9b3f9e08b0c1bc811cff1408aed6171be4878cf664f3c29c81064f74c0.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962066/37/370ae0f8915c8e84a137a236d257358ae775eb4df00c67c69c2fcc385c46b0ff.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962066/6e/6e0cb96b19361279c9aac2b851b26fe1f5ef232f12a18d3870b5436bd1f8a536.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962066/73/7353b46ac07d077257473c7586a59274cedeb201dc2a7a819aa1f9451644ed49.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962066/e8/e8cf290ea454588126260c4acd7b96c5107e3ee0afbe2f78724e4f61301bd174.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962067/25/2544ce0a2fbe76c20de17ab94c2ddc1936adcf794014cb56b7eee8827912338f.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962067/3b/3b253ff2943af31838578324631a99bde45961eb62cbc8f9627c77d2aca8498c.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962067/68/6815b42c55de94f2711b1a26e001b2f730ae01549c192fc2d39d4bcd675a5ac7.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962067/91/912120d450e52a563170f94796e52ebd76c75c2ff3b5e60e911ca09b5036f44c.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962067/d2/d2e52806a2187922486a210fc8ca1ae62e0c6a00fed659d7c201816d4330f572.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962068/01/01ae9571535f9facac2bc642798f1c159545f06198ae3ac86ed7b9e4096ef360.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962068/3d/3d2d2da07f6eb1b517315a9b114799bbea0e11246f33268ab46f0f7da77bd629.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962068/95/953148cb8d368d1caecbe1680d2c97af4ed47f3b71145a1afdea92dca299738d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962068/97/976d248d78eea2dfcc0a6bba79ba3a200a49257b47cd624f18fd5cf84815a77c.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962068/f7/f729aeee19ab7b1b41465d9629126be0cc6528dd2c8cd7caeb7ceb36b965da45.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962069/05/05fafa0b8fbc9820f5c2f612c55f8e3752c78e633cc81e56dc5ba96ff117c98e.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962069/32/32210a215860b76d33ee30d693dce2fcfc63aea04b6acbce3bd56cc2b19f523d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962069/6d/6d974f1c2a947d899447df3e997b0ebf3117fe38d7003d2d6989daadd5658291.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962069/ca/caf18af66f383355844d30e0609fcc8cc8abe1ad06de24120a166b0b43ab1aa0.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962069/fb/fb7022c2d06a118b3aea1d9665025f8ca57219535cf82ea2a67208dec48390a4.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962070/7f/7f9198eee211c4e9358b35afa2e93ff68a8ef5ff67720d0d300cba700db0b281.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962070/81/81a827ec1190b0d119732c5b60616665a8a651b67001bcaf71a006543eaa804e.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962070/93/93c3a607b53dbe73bdaaa7bb2fbfb941371e83226285168af83bb39c0559a31b.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962070/b3/b3961d40d774e67c1716e6f8fea70f159633924d26e07d0e65db900fc1fdefdb.json
Enumerating objects: 74, done.
Counting objects:   1% (1/74)Counting objects:   2% (2/74)Counting objects:   4% (3/74)Counting objects:   5% (4/74)Counting objects:   6% (5/74)Counting objects:   8% (6/74)Counting objects:   9% (7/74)Counting objects:  10% (8/74)Counting objects:  12% (9/74)Counting objects:  13% (10/74)Counting objects:  14% (11/74)Counting objects:  16% (12/74)Counting objects:  17% (13/74)Counting objects:  18% (14/74)Counting objects:  20% (15/74)Counting objects:  21% (16/74)Counting objects:  22% (17/74)Counting objects:  24% (18/74)Counting objects:  25% (19/74)Counting objects:  27% (20/74)Counting objects:  28% (21/74)Counting objects:  29% (22/74)Counting objects:  31% (23/74)Counting objects:  32% (24/74)Counting objects:  33% (25/74)Counting objects:  35% (26/74)Counting objects:  36% (27/74)Counting objects:  37% (28/74)Counting objects:  39% (29/74)Counting objects:  40% (30/74)Counting objects:  41% (31/74)Counting objects:  43% (32/74)Counting objects:  44% (33/74)Counting objects:  45% (34/74)Counting objects:  47% (35/74)Counting objects:  48% (36/74)Counting objects:  50% (37/74)Counting objects:  51% (38/74)Counting objects:  52% (39/74)Counting objects:  54% (40/74)Counting objects:  55% (41/74)Counting objects:  56% (42/74)Counting objects:  58% (43/74)Counting objects:  59% (44/74)Counting objects:  60% (45/74)Counting objects:  62% (46/74)Counting objects:  63% (47/74)Counting objects:  64% (48/74)Counting objects:  66% (49/74)Counting objects:  67% (50/74)Counting objects:  68% (51/74)Counting objects:  70% (52/74)Counting objects:  71% (53/74)Counting objects:  72% (54/74)Counting objects:  74% (55/74)Counting objects:  75% (56/74)Counting objects:  77% (57/74)Counting objects:  78% (58/74)Counting objects:  79% (59/74)Counting objects:  81% (60/74)Counting objects:  82% (61/74)Counting objects:  83% (62/74)Counting objects:  85% (63/74)Counting objects:  86% (64/74)Counting objects:  87% (65/74)Counting objects:  89% (66/74)Counting objects:  90% (67/74)Counting objects:  91% (68/74)Counting objects:  93% (69/74)Counting objects:  94% (70/74)Counting objects:  95% (71/74)Counting objects:  97% (72/74)Counting objects:  98% (73/74)Counting objects: 100% (74/74)Counting objects: 100% (74/74), done.
Delta compression using up to 2 threads
Compressing objects:   1% (1/63)Compressing objects:   3% (2/63)Compressing objects:   4% (3/63)Compressing objects:   6% (4/63)Compressing objects:   7% (5/63)Compressing objects:   9% (6/63)Compressing objects:  11% (7/63)Compressing objects:  12% (8/63)Compressing objects:  14% (9/63)Compressing objects:  15% (10/63)Compressing objects:  17% (11/63)Compressing objects:  19% (12/63)Compressing objects:  20% (13/63)Compressing objects:  22% (14/63)Compressing objects:  23% (15/63)Compressing objects:  25% (16/63)Compressing objects:  26% (17/63)Compressing objects:  28% (18/63)Compressing objects:  30% (19/63)Compressing objects:  31% (20/63)Compressing objects:  33% (21/63)Compressing objects:  34% (22/63)Compressing objects:  36% (23/63)Compressing objects:  38% (24/63)Compressing objects:  39% (25/63)Compressing objects:  41% (26/63)Compressing objects:  42% (27/63)Compressing objects:  44% (28/63)Compressing objects:  46% (29/63)Compressing objects:  47% (30/63)Compressing objects:  49% (31/63)Compressing objects:  50% (32/63)Compressing objects:  52% (33/63)Compressing objects:  53% (34/63)Compressing objects:  55% (35/63)Compressing objects:  57% (36/63)Compressing objects:  58% (37/63)Compressing objects:  60% (38/63)Compressing objects:  61% (39/63)Compressing objects:  63% (40/63)Compressing objects:  65% (41/63)Compressing objects:  66% (42/63)Compressing objects:  68% (43/63)Compressing objects:  69% (44/63)Compressing objects:  71% (45/63)Compressing objects:  73% (46/63)Compressing objects:  74% (47/63)Compressing objects:  76% (48/63)Compressing objects:  77% (49/63)Compressing objects:  79% (50/63)Compressing objects:  80% (51/63)Compressing objects:  82% (52/63)Compressing objects:  84% (53/63)Compressing objects:  85% (54/63)Compressing objects:  87% (55/63)Compressing objects:  88% (56/63)Compressing objects:  90% (57/63)Compressing objects:  92% (58/63)Compressing objects:  93% (59/63)Compressing objects:  95% (60/63)Compressing objects:  96% (61/63)Compressing objects:  98% (62/63)Compressing objects: 100% (63/63)Compressing objects: 100% (63/63), done.
Writing objects:   1% (1/65)Writing objects:   3% (2/65)Writing objects:   4% (3/65)Writing objects:   6% (4/65)Writing objects:   7% (5/65)Writing objects:   9% (6/65)Writing objects:  10% (7/65)Writing objects:  12% (8/65)Writing objects:  13% (9/65)Writing objects:  15% (10/65)Writing objects:  16% (11/65)Writing objects:  20% (13/65)Writing objects:  21% (14/65)Writing objects:  23% (15/65)Writing objects:  27% (18/65)Writing objects:  29% (19/65)Writing objects:  30% (20/65)Writing objects:  33% (22/65)Writing objects:  35% (23/65)Writing objects:  38% (25/65)Writing objects:  40% (26/65)Writing objects:  41% (27/65)Writing objects:  43% (28/65)Writing objects:  44% (29/65)Writing objects:  46% (30/65)Writing objects:  47% (31/65)Writing objects:  50% (33/65)Writing objects:  52% (34/65)Writing objects:  53% (35/65)Writing objects:  55% (36/65)Writing objects:  56% (37/65)Writing objects:  58% (38/65)Writing objects:  60% (39/65)Writing objects:  61% (40/65)Writing objects:  63% (41/65)Writing objects:  64% (42/65)Writing objects:  66% (43/65)Writing objects:  67% (44/65)Writing objects:  69% (45/65)Writing objects:  70% (46/65)Writing objects:  72% (47/65)Writing objects:  73% (48/65)Writing objects:  75% (49/65)Writing objects:  76% (50/65)Writing objects:  78% (51/65)Writing objects:  80% (52/65)Writing objects:  81% (53/65)Writing objects:  83% (54/65)Writing objects:  84% (55/65)Writing objects:  86% (56/65)Writing objects:  87% (57/65)Writing objects:  89% (58/65)Writing objects:  90% (59/65)Writing objects:  92% (60/65)Writing objects:  93% (61/65)Writing objects:  95% (62/65)Writing objects:  96% (63/65)Writing objects:  98% (64/65)Writing objects: 100% (65/65)Writing objects: 100% (65/65), 16.44 KiB | 1.37 MiB/s, done.
Total 65 (delta 28), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/28)[Kremote: Resolving deltas:   3% (1/28)[Kremote: Resolving deltas:   7% (2/28)[Kremote: Resolving deltas:  10% (3/28)[Kremote: Resolving deltas:  14% (4/28)[Kremote: Resolving deltas:  17% (5/28)[Kremote: Resolving deltas:  21% (6/28)[Kremote: Resolving deltas:  25% (7/28)[Kremote: Resolving deltas:  28% (8/28)[Kremote: Resolving deltas:  32% (9/28)[Kremote: Resolving deltas:  35% (10/28)[Kremote: Resolving deltas:  39% (11/28)[Kremote: Resolving deltas:  42% (12/28)[Kremote: Resolving deltas:  46% (13/28)[Kremote: Resolving deltas:  50% (14/28)[Kremote: Resolving deltas:  53% (15/28)[Kremote: Resolving deltas:  57% (16/28)[Kremote: Resolving deltas:  60% (17/28)[Kremote: Resolving deltas:  64% (18/28)[Kremote: Resolving deltas:  67% (19/28)[Kremote: Resolving deltas:  71% (20/28)[Kremote: Resolving deltas:  75% (21/28)[Kremote: Resolving deltas:  78% (22/28)[Kremote: Resolving deltas:  82% (23/28)[Kremote: Resolving deltas:  85% (24/28)[Kremote: Resolving deltas:  89% (25/28)[Kremote: Resolving deltas:  92% (26/28)[Kremote: Resolving deltas:  96% (27/28)[Kremote: Resolving deltas: 100% (28/28)[Kremote: Resolving deltas: 100% (28/28), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   a8d328d47..2dff74525  HEAD -> main
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
Already up to date.
{"txid": "646bcacfea4270256d72444fadefa67bf82d3b34de38d89eb0148883f878dbc9", "height": 962065, "exists": false, "opReturn": ["6a4c5058325ba437dfe74d251eede228bf485c274a8dac9ea233df6698b62a8123eb66e16a55c35acdb5176588e4e0720ef2963870fabb5530e2064dcca91d240924c05c0c9b000eae100303000d4edc000c8c"], "path": "data/transactions/bitcoin/2026-W33/962065/64/646bcacfea4270256d72444fadefa67bf82d3b34de38d89eb0148883f878dbc9.json"}
{"txid": "f1d03aa1ce49a1d5aafcc45316e40eca2f16957b786e0943b42133104370ba0a", "height": 962065, "exists": false, "opReturn": ["6a4c5058325ba437dfe74d251eede228bf485c274a8dac9ea233df6698b62a8123eb66e16a55c35acdb5176588e4e0720ef2963870fabb5530e2064dcca91d240924c05c0c9b000eae100303000e2eb000118c"], "path": "data/transactions/bitcoin/2026-W33/962065/f1/f1d03aa1ce49a1d5aafcc45316e40eca2f16957b786e0943b42133104370ba0a.json"}
{"txid": "83c67a2559a4ed1fc48e4471b9236b8507eb97f2a628efe6d14fc3ca602bf7c2", "height": 962065, "exists": false, "opReturn": ["6a4c5058325ba437dfe74d251eede228bf485c274a8dac9ea233df6698b62a8123eb66e16a55c35acdb5176588e4e0720ef2963870fabb5530e2064dcca91d240924c05c0c9b000eae100303000e56ef00048c"], "path": "data/transactions/bitcoin/2026-W33/962065/83/83c67a2559a4ed1fc48e4471b9236b8507eb97f2a628efe6d14fc3ca602bf7c2.json"}
{"txid": "d14a40dc2ebdef6e11eac0b9c5a5fe0b29d55ef3ea04f23918a9566f37e701ab", "height": 962065, "exists": false, "opReturn": ["6a4c5058325ba437dfe74d251eede228bf485c274a8dac9ea233df6698b62a8123eb66e16a55c35acdb5176588e4e0720ef2963870fabb5530e2064dcca91d240924c05c0c9b000eae100303000d3dbc00e08c"], "path": "data/transactions/bitcoin/2026-W33/962065/d1/d14a40dc2ebdef6e11eac0b9c5a5fe0b29d55ef3ea04f23918a9566f37e701ab.json"}
{"txid": "e2a5280a43cf4dc5c43a5912cea4ef3528592c646fe8ccd26e7cb437051f906d", "height": 962064, "exists": false, "opReturn": ["6a4c5058325b0face0d14a60d5ce3e20cca7a01bbf5b027cfc4604964c505d490e694cde3c55da980bf06e9a0ef4d774e7fa6fc8551fdeda03bd842ea8cc0c466de454223884000eae0f0d5d000d536100308b"], "path": "data/transactions/bitcoin/2026-W33/962064/e2/e2a5280a43cf4dc5c43a5912cea4ef3528592c646fe8ccd26e7cb437051f906d.json"}
{"txid": "c0cf65338e647684af3da231429b6792fb7660081eaf2dad151164873f15103f", "height": 962064, "exists": false, "opReturn": ["6a4c5058325b0face0d14a60d5ce3e20cca7a01bbf5b027cfc4604964c505d490e694cde3c55da980bf06e9a0ef4d774e7fa6fc8551fdeda03bd842ea8cc0c466de454223884000eae0f0d5d000e56ef00048b"], "path": "data/transactions/bitcoin/2026-W33/962064/c0/c0cf65338e647684af3da231429b6792fb7660081eaf2dad151164873f15103f.json"}
{"txid": "bbd26008f5faaca97b8e34c37345cac255d28ac33557ffab48fd9b2bd0126074", "height": 962064, "exists": false, "opReturn": ["6a4c5058325b0face0d14a60d5ce3e20cca7a01bbf5b027cfc4604964c505d490e694cde3c55da980bf06e9a0ef4d774e7fa6fc8551fdeda03bd842ea8cc0c466de454223884000eae0f0d5d000e2eb000118b"], "path": "data/transactions/bitcoin/2026-W33/962064/bb/bbd26008f5faaca97b8e34c37345cac255d28ac33557ffab48fd9b2bd0126074.json"}
{"txid": "843b6f056f1dd5db14e5644581aab39917cd719c6fec052540a54f8a1795f920", "height": 962064, "exists": false, "opReturn": ["6a4c5058325b0face0d14a60d5ce3e20cca7a01bbf5b027cfc4604964c505d490e694cde3c55da980bf06e9a0ef4d774e7fa6fc8551fdeda03bd842ea8cc0c466de454223884000eae0f0d5d000d4edc000c8b"], "path": "data/transactions/bitcoin/2026-W33/962064/84/843b6f056f1dd5db14e5644581aab39917cd719c6fec052540a54f8a1795f920.json"}
{"txid": "1fd677c6f316d01a388a71d81983c92a4c73d28cc3aca19dfba793b6eb65205c", "height": 962064, "exists": false, "opReturn": ["6a4c5058325b0face0d14a60d5ce3e20cca7a01bbf5b027cfc4604964c505d490e694cde3c55da980bf06e9a0ef4d774e7fa6fc8551fdeda03bd842ea8cc0c466de454223884000eae0f0d5d000d3dbc00e08b"], "path": "data/transactions/bitcoin/2026-W33/962064/1f/1fd677c6f316d01a388a71d81983c92a4c73d28cc3aca19dfba793b6eb65205c.json"}
{"txid": "b6be30634d41443a64eaaef9418cb0439eab87be468aae6715c6fccd1421e7c2", "height": 962063, "exists": false, "opReturn": ["6a4c5058325baedab0147de7a7ce0c608ee8af6874e747f1ebcd484c8ad1c623ae67c693158c6df0bde0c30ad387affb9d8e598f2dc5a0f51a8066b9342e21fb8959d99e0ac4000eae0e040c000d536100308a"], "path": "data/transactions/bitcoin/2026-W33/962063/b6/b6be30634d41443a64eaaef9418cb0439eab87be468aae6715c6fccd1421e7c2.json"}
{"txid": "561ccf93564948949827758d308237133baa93d0863818562a8a95159d82c699", "height": 962063, "exists": false, "opReturn": ["6a4c5058325baedab0147de7a7ce0c608ee8af6874e747f1ebcd484c8ad1c623ae67c693158c6df0bde0c30ad387affb9d8e598f2dc5a0f51a8066b9342e21fb8959d99e0ac4000eae0e040c000e56ef00048a"], "path": "data/transactions/bitcoin/2026-W33/962063/56/561ccf93564948949827758d308237133baa93d0863818562a8a95159d82c699.json"}
{"txid": "1951d0ca93e6ea768992082913e45c63c8d2610deb8aa91b61d15f4ec630f446", "height": 962063, "exists": false, "opReturn": ["6a4c5058325baedab0147de7a7ce0c608ee8af6874e747f1ebcd484c8ad1c623ae67c693158c6df0bde0c30ad387affb9d8e598f2dc5a0f51a8066b9342e21fb8959d99e0ac4000eae0e040c000e2eb000118a"], "path": "data/transactions/bitcoin/2026-W33/962063/19/1951d0ca93e6ea768992082913e45c63c8d2610deb8aa91b61d15f4ec630f446.json"}
{"txid": "8ab19bf7870957d123a70382c7ff6aaf2625027c574c67e4ae742cfbf57def7e", "height": 962063, "exists": false, "opReturn": ["6a4c5058325baedab0147de7a7ce0c608ee8af6874e747f1ebcd484c8ad1c623ae67c693158c6df0bde0c30ad387affb9d8e598f2dc5a0f51a8066b9342e21fb8959d99e0ac4000eae0e040c000d4edc000c8a"], "path": "data/transactions/bitcoin/2026-W33/962063/8a/8ab19bf7870957d123a70382c7ff6aaf2625027c574c67e4ae742cfbf57def7e.json"}
{"txid": "3a30a920e43867983b90a189c6eb39b423e186c6729189f29f58412a170d1c8d", "height": 962063, "exists": false, "opReturn": ["6a4c5058325baedab0147de7a7ce0c608ee8af6874e747f1ebcd484c8ad1c623ae67c693158c6df0bde0c30ad387affb9d8e598f2dc5a0f51a8066b9342e21fb8959d99e0ac4000eae0e040c000d3dbc00e08a"], "path": "data/transactions/bitcoin/2026-W33/962063/3a/3a30a920e43867983b90a189c6eb39b423e186c6729189f29f58412a170d1c8d.json"}
{"txid": "cd0e8a179fc4f2705919e698ff8a0cac2889901f494fe9b5ca625f2b0d59da8d", "height": 962062, "exists": false, "opReturn": ["6a4c5058325bc0b4e155db771f6b094b26f59fb53864892402c2c0f7746e1d683ee813d7689cb86c6aa2bda800408ec2818f90990dade0296ba9633f5bf00eb2cf410c8f04ad000eae0d0677000d5361003089"], "path": "data/transactions/bitcoin/2026-W33/962062/cd/cd0e8a179fc4f2705919e698ff8a0cac2889901f494fe9b5ca625f2b0d59da8d.json"}
{"txid": "c694f0c19730e17452a66bebea43c68cf7fe58058a332047cc73516f39123c66", "height": 962062, "exists": false, "opReturn": ["6a4c5058325bc0b4e155db771f6b094b26f59fb53864892402c2c0f7746e1d683ee813d7689cb86c6aa2bda800408ec2818f90990dade0296ba9633f5bf00eb2cf410c8f04ad000eae0d0677000e56ef000489"], "path": "data/transactions/bitcoin/2026-W33/962062/c6/c694f0c19730e17452a66bebea43c68cf7fe58058a332047cc73516f39123c66.json"}
{"txid": "92e2839e23e93e4db4612bed26358515508c8208d3381bcbd625301c68db17dd", "height": 962062, "exists": false, "opReturn": ["6a4c5058325bc0b4e155db771f6b094b26f59fb53864892402c2c0f7746e1d683ee813d7689cb86c6aa2bda800408ec2818f90990dade0296ba9633f5bf00eb2cf410c8f04ad000eae0d0677000e2eb0001189"], "path": "data/transactions/bitcoin/2026-W33/962062/92/92e2839e23e93e4db4612bed26358515508c8208d3381bcbd625301c68db17dd.json"}
{"txid": "e187966a345f9c85d8b83def51793623e489f3ef2d2921f788357d99542469b7", "height": 962062, "exists": false, "opReturn": ["6a4c5058325bc0b4e155db771f6b094b26f59fb53864892402c2c0f7746e1d683ee813d7689cb86c6aa2bda800408ec2818f90990dade0296ba9633f5bf00eb2cf410c8f04ad000eae0d0677000d4edc000c89"], "path": "data/transactions/bitcoin/2026-W33/962062/e1/e187966a345f9c85d8b83def51793623e489f3ef2d2921f788357d99542469b7.json"}
{"txid": "1b54384e69a5de32c9eb4581fbe47101822272485917e088f306bb50361f7ce0", "height": 962062, "exists": false, "opReturn": ["6a4c5058325bc0b4e155db771f6b094b26f59fb53864892402c2c0f7746e1d683ee813d7689cb86c6aa2bda800408ec2818f90990dade0296ba9633f5bf00eb2cf410c8f04ad000eae0d0677000d3dbc00e089"], "path": "data/transactions/bitcoin/2026-W33/962062/1b/1b54384e69a5de32c9eb4581fbe47101822272485917e088f306bb50361f7ce0.json"}
{"txid": "bf7902ee9cb231be8e39191a3e620450fc2334a33ddd87725261b7eb8a13beb9", "height": 962061, "exists": false, "opReturn": ["6a4c5058325b84289ebe93d2eb65703f47e7ebb1de51ac5fd11b02510259b30b176c160a8ac4211b709ea79dcf0f43f280ec295b845db2f2faa8bf573cbd34333fd158c874e5000eae0c0806000d5361003088"], "path": "data/transactions/bitcoin/2026-W33/962061/bf/bf7902ee9cb231be8e39191a3e620450fc2334a33ddd87725261b7eb8a13beb9.json"}
{"txid": "eb8e450c01aec603ae39bd0012d150e380daa542821d6aa18eb7a0336a6c83ca", "height": 962061, "exists": false, "opReturn": ["6a4c5058325b84289ebe93d2eb65703f47e7ebb1de51ac5fd11b02510259b30b176c160a8ac4211b709ea79dcf0f43f280ec295b845db2f2faa8bf573cbd34333fd158c874e5000eae0c0806000e56ef000488"], "path": "data/transactions/bitcoin/2026-W33/962061/eb/eb8e450c01aec603ae39bd0012d150e380daa542821d6aa18eb7a0336a6c83ca.json"}
{"txid": "35c5605abf6e6a35fe7bee0b1f5f5e14bbb2ee1e4d346dfbbaaa42a90e6ed5ae", "height": 962061, "exists": false, "opReturn": ["6a4c5058325b84289ebe93d2eb65703f47e7ebb1de51ac5fd11b02510259b30b176c160a8ac4211b709ea79dcf0f43f280ec295b845db2f2faa8bf573cbd34333fd158c874e5000eae0c0806000d4edc000c88"], "path": "data/transactions/bitcoin/2026-W33/962061/35/35c5605abf6e6a35fe7bee0b1f5f5e14bbb2ee1e4d346dfbbaaa42a90e6ed5ae.json"}
{"txid": "3b8a7b0f137ab5220d3483e0e75660a8b30b43c91b6a1c2a645d3ec5ac3bd89e", "height": 962061, "exists": false, "opReturn": ["6a4c5058325b84289ebe93d2eb65703f47e7ebb1de51ac5fd11b02510259b30b176c160a8ac4211b709ea79dcf0f43f280ec295b845db2f2faa8bf573cbd34333fd158c874e5000eae0c0806000e2eb0001188"], "path": "data/transactions/bitcoin/2026-W33/962061/3b/3b8a7b0f137ab5220d3483e0e75660a8b30b43c91b6a1c2a645d3ec5ac3bd89e.json"}
{"txid": "b48223621581d9da8667fb8ef6b6b22a5faaa6798510a1ab02c11306a17cd410", "height": 962061, "exists": false, "opReturn": ["6a4c5058325b84289ebe93d2eb65703f47e7ebb1de51ac5fd11b02510259b30b176c160a8ac4211b709ea79dcf0f43f280ec295b845db2f2faa8bf573cbd34333fd158c874e5000eae0c0806000d3dbc00e088"], "path": "data/transactions/bitcoin/2026-W33/962061/b4/b48223621581d9da8667fb8ef6b6b22a5faaa6798510a1ab02c11306a17cd410.json"}
{"txid": "e2035cf00e49be44a670b5b994cd8125f53669f460df4350d7f3db2f592fa859", "height": 962060, "exists": false, "opReturn": ["6a4c5058325b830e2021075332f51420753fb66b96663d9922434c88d6a7b5211613142888f743f654ead9d6dfa62ffc73af63090dd2c3a143e9cc2c70c9557b92168511a316000eae0b0550000d536100308c"], "path": "data/transactions/bitcoin/2026-W33/962060/e2/e2035cf00e49be44a670b5b994cd8125f53669f460df4350d7f3db2f592fa859.json"}
{"received": 25, "written": 25, "outsideArchiveYear": 0, "olderThanArchiveYear": 0, "nextBefore": "e2035cf00e49be44a670b5b994cd8125f53669f460df4350d7f3db2f592fa859", "mode": "write"}
[main c878f765e] Archive Bitcoin Thunderword scan
 26 files changed, 1631 insertions(+), 1 deletion(-)
 create mode 100644 data/transactions/bitcoin/2026-W33/962060/e2/e2035cf00e49be44a670b5b994cd8125f53669f460df4350d7f3db2f592fa859.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962061/35/35c5605abf6e6a35fe7bee0b1f5f5e14bbb2ee1e4d346dfbbaaa42a90e6ed5ae.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962061/3b/3b8a7b0f137ab5220d3483e0e75660a8b30b43c91b6a1c2a645d3ec5ac3bd89e.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962061/b4/b48223621581d9da8667fb8ef6b6b22a5faaa6798510a1ab02c11306a17cd410.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962061/bf/bf7902ee9cb231be8e39191a3e620450fc2334a33ddd87725261b7eb8a13beb9.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962061/eb/eb8e450c01aec603ae39bd0012d150e380daa542821d6aa18eb7a0336a6c83ca.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962062/1b/1b54384e69a5de32c9eb4581fbe47101822272485917e088f306bb50361f7ce0.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962062/92/92e2839e23e93e4db4612bed26358515508c8208d3381bcbd625301c68db17dd.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962062/c6/c694f0c19730e17452a66bebea43c68cf7fe58058a332047cc73516f39123c66.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962062/cd/cd0e8a179fc4f2705919e698ff8a0cac2889901f494fe9b5ca625f2b0d59da8d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962062/e1/e187966a345f9c85d8b83def51793623e489f3ef2d2921f788357d99542469b7.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962063/19/1951d0ca93e6ea768992082913e45c63c8d2610deb8aa91b61d15f4ec630f446.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962063/3a/3a30a920e43867983b90a189c6eb39b423e186c6729189f29f58412a170d1c8d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962063/56/561ccf93564948949827758d308237133baa93d0863818562a8a95159d82c699.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962063/8a/8ab19bf7870957d123a70382c7ff6aaf2625027c574c67e4ae742cfbf57def7e.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962063/b6/b6be30634d41443a64eaaef9418cb0439eab87be468aae6715c6fccd1421e7c2.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962064/1f/1fd677c6f316d01a388a71d81983c92a4c73d28cc3aca19dfba793b6eb65205c.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962064/84/843b6f056f1dd5db14e5644581aab39917cd719c6fec052540a54f8a1795f920.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962064/bb/bbd26008f5faaca97b8e34c37345cac255d28ac33557ffab48fd9b2bd0126074.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962064/c0/c0cf65338e647684af3da231429b6792fb7660081eaf2dad151164873f15103f.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962064/e2/e2a5280a43cf4dc5c43a5912cea4ef3528592c646fe8ccd26e7cb437051f906d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962065/64/646bcacfea4270256d72444fadefa67bf82d3b34de38d89eb0148883f878dbc9.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962065/83/83c67a2559a4ed1fc48e4471b9236b8507eb97f2a628efe6d14fc3ca602bf7c2.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962065/d1/d14a40dc2ebdef6e11eac0b9c5a5fe0b29d55ef3ea04f23918a9566f37e701ab.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962065/f1/f1d03aa1ce49a1d5aafcc45316e40eca2f16957b786e0943b42133104370ba0a.json
Enumerating objects: 74, done.
Counting objects:   1% (1/74)Counting objects:   2% (2/74)Counting objects:   4% (3/74)Counting objects:   5% (4/74)Counting objects:   6% (5/74)Counting objects:   8% (6/74)Counting objects:   9% (7/74)Counting objects:  10% (8/74)Counting objects:  12% (9/74)Counting objects:  13% (10/74)Counting objects:  14% (11/74)Counting objects:  16% (12/74)Counting objects:  17% (13/74)Counting objects:  18% (14/74)Counting objects:  20% (15/74)Counting objects:  21% (16/74)Counting objects:  22% (17/74)Counting objects:  24% (18/74)Counting objects:  25% (19/74)Counting objects:  27% (20/74)Counting objects:  28% (21/74)Counting objects:  29% (22/74)Counting objects:  31% (23/74)Counting objects:  32% (24/74)Counting objects:  33% (25/74)Counting objects:  35% (26/74)Counting objects:  36% (27/74)Counting objects:  37% (28/74)Counting objects:  39% (29/74)Counting objects:  40% (30/74)Counting objects:  41% (31/74)Counting objects:  43% (32/74)Counting objects:  44% (33/74)Counting objects:  45% (34/74)Counting objects:  47% (35/74)Counting objects:  48% (36/74)Counting objects:  50% (37/74)Counting objects:  51% (38/74)Counting objects:  52% (39/74)Counting objects:  54% (40/74)Counting objects:  55% (41/74)Counting objects:  56% (42/74)Counting objects:  58% (43/74)Counting objects:  59% (44/74)Counting objects:  60% (45/74)Counting objects:  62% (46/74)Counting objects:  63% (47/74)Counting objects:  64% (48/74)Counting objects:  66% (49/74)Counting objects:  67% (50/74)Counting objects:  68% (51/74)Counting objects:  70% (52/74)Counting objects:  71% (53/74)Counting objects:  72% (54/74)Counting objects:  74% (55/74)Counting objects:  75% (56/74)Counting objects:  77% (57/74)Counting objects:  78% (58/74)Counting objects:  79% (59/74)Counting objects:  81% (60/74)Counting objects:  82% (61/74)Counting objects:  83% (62/74)Counting objects:  85% (63/74)Counting objects:  86% (64/74)Counting objects:  87% (65/74)Counting objects:  89% (66/74)Counting objects:  90% (67/74)Counting objects:  91% (68/74)Counting objects:  93% (69/74)Counting objects:  94% (70/74)Counting objects:  95% (71/74)Counting objects:  97% (72/74)Counting objects:  98% (73/74)Counting objects: 100% (74/74)Counting objects: 100% (74/74), done.
Delta compression using up to 2 threads
Compressing objects:   1% (1/63)Compressing objects:   3% (2/63)Compressing objects:   4% (3/63)Compressing objects:   6% (4/63)Compressing objects:   7% (5/63)Compressing objects:   9% (6/63)Compressing objects:  11% (7/63)Compressing objects:  12% (8/63)Compressing objects:  14% (9/63)Compressing objects:  15% (10/63)Compressing objects:  17% (11/63)Compressing objects:  19% (12/63)Compressing objects:  20% (13/63)Compressing objects:  22% (14/63)Compressing objects:  23% (15/63)Compressing objects:  25% (16/63)Compressing objects:  26% (17/63)Compressing objects:  28% (18/63)Compressing objects:  30% (19/63)Compressing objects:  31% (20/63)Compressing objects:  33% (21/63)Compressing objects:  34% (22/63)Compressing objects:  36% (23/63)Compressing objects:  38% (24/63)Compressing objects:  39% (25/63)Compressing objects:  41% (26/63)Compressing objects:  42% (27/63)Compressing objects:  44% (28/63)Compressing objects:  46% (29/63)Compressing objects:  47% (30/63)Compressing objects:  49% (31/63)Compressing objects:  50% (32/63)Compressing objects:  52% (33/63)Compressing objects:  53% (34/63)Compressing objects:  55% (35/63)Compressing objects:  57% (36/63)Compressing objects:  58% (37/63)Compressing objects:  60% (38/63)Compressing objects:  61% (39/63)Compressing objects:  63% (40/63)Compressing objects:  65% (41/63)Compressing objects:  66% (42/63)Compressing objects:  68% (43/63)Compressing objects:  69% (44/63)Compressing objects:  71% (45/63)Compressing objects:  73% (46/63)Compressing objects:  74% (47/63)Compressing objects:  76% (48/63)Compressing objects:  77% (49/63)Compressing objects:  79% (50/63)Compressing objects:  80% (51/63)Compressing objects:  82% (52/63)Compressing objects:  84% (53/63)Compressing objects:  85% (54/63)Compressing objects:  87% (55/63)Compressing objects:  88% (56/63)Compressing objects:  90% (57/63)Compressing objects:  92% (58/63)Compressing objects:  93% (59/63)Compressing objects:  95% (60/63)Compressing objects:  96% (61/63)Compressing objects:  98% (62/63)Compressing objects: 100% (63/63)Compressing objects: 100% (63/63), done.
Writing objects:   1% (1/65)Writing objects:   3% (2/65)Writing objects:   4% (3/65)Writing objects:   6% (4/65)Writing objects:   7% (5/65)Writing objects:   9% (6/65)Writing objects:  10% (7/65)Writing objects:  12% (8/65)Writing objects:  13% (9/65)Writing objects:  15% (10/65)Writing objects:  16% (11/65)Writing objects:  23% (15/65)Writing objects:  24% (16/65)Writing objects:  26% (17/65)Writing objects:  27% (18/65)Writing objects:  29% (19/65)Writing objects:  30% (20/65)Writing objects:  32% (21/65)Writing objects:  33% (22/65)Writing objects:  35% (23/65)Writing objects:  36% (24/65)Writing objects:  38% (25/65)Writing objects:  41% (27/65)Writing objects:  43% (28/65)Writing objects:  44% (29/65)Writing objects:  46% (30/65)Writing objects:  47% (31/65)Writing objects:  49% (32/65)Writing objects:  50% (33/65)Writing objects:  52% (34/65)Writing objects:  53% (35/65)Writing objects:  55% (36/65)Writing objects:  56% (37/65)Writing objects:  60% (39/65)Writing objects:  61% (40/65)Writing objects:  63% (41/65)Writing objects:  64% (42/65)Writing objects:  66% (43/65)Writing objects:  67% (44/65)Writing objects:  69% (45/65)Writing objects:  70% (46/65)Writing objects:  72% (47/65)Writing objects:  73% (48/65)Writing objects:  75% (49/65)Writing objects:  76% (50/65)Writing objects:  80% (52/65)Writing objects:  81% (53/65)Writing objects:  83% (54/65)Writing objects:  84% (55/65)Writing objects:  86% (56/65)Writing objects:  87% (57/65)Writing objects:  89% (58/65)Writing objects:  90% (59/65)Writing objects:  93% (61/65)Writing objects:  95% (62/65)Writing objects:  96% (63/65)Writing objects:  98% (64/65)Writing objects: 100% (65/65)Writing objects: 100% (65/65), 16.39 KiB | 1.09 MiB/s, done.
Total 65 (delta 28), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/28)[Kremote: Resolving deltas:   3% (1/28)[Kremote: Resolving deltas:   7% (2/28)[Kremote: Resolving deltas:  10% (3/28)[Kremote: Resolving deltas:  14% (4/28)[Kremote: Resolving deltas:  17% (5/28)[Kremote: Resolving deltas:  21% (6/28)[Kremote: Resolving deltas:  25% (7/28)[Kremote: Resolving deltas:  28% (8/28)[Kremote: Resolving deltas:  32% (9/28)[Kremote: Resolving deltas:  35% (10/28)[Kremote: Resolving deltas:  39% (11/28)[Kremote: Resolving deltas:  42% (12/28)[Kremote: Resolving deltas:  46% (13/28)[Kremote: Resolving deltas:  50% (14/28)[Kremote: Resolving deltas:  53% (15/28)[Kremote: Resolving deltas:  57% (16/28)[Kremote: Resolving deltas:  60% (17/28)[Kremote: Resolving deltas:  64% (18/28)[Kremote: Resolving deltas:  67% (19/28)[Kremote: Resolving deltas:  71% (20/28)[Kremote: Resolving deltas:  75% (21/28)[Kremote: Resolving deltas:  78% (22/28)[Kremote: Resolving deltas:  82% (23/28)[Kremote: Resolving deltas:  85% (24/28)[Kremote: Resolving deltas:  89% (25/28)[Kremote: Resolving deltas:  92% (26/28)[Kremote: Resolving deltas:  96% (27/28)[Kremote: Resolving deltas: 100% (28/28)[Kremote: Resolving deltas: 100% (28/28), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   2dff74525..c878f765e  HEAD -> main
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
Already up to date.
{"txid": "d6f070b09bc4165306d117d523a8ab84eba297816daeaf2f6cbe08686f59cbe6", "height": 962060, "exists": false, "opReturn": ["6a4c5058325b830e2021075332f51420753fb66b96663d9922434c88d6a7b5211613142888f743f654ead9d6dfa62ffc73af63090dd2c3a143e9cc2c70c9557b92168511a316000eae0b0550000e56ef00048c"], "path": "data/transactions/bitcoin/2026-W33/962060/d6/d6f070b09bc4165306d117d523a8ab84eba297816daeaf2f6cbe08686f59cbe6.json"}
{"txid": "a0e954040127f705211c65358e5fe21c83b788331526b14ef141643adc2cfd40", "height": 962060, "exists": false, "opReturn": ["6a4c5058325b830e2021075332f51420753fb66b96663d9922434c88d6a7b5211613142888f743f654ead9d6dfa62ffc73af63090dd2c3a143e9cc2c70c9557b92168511a316000eae0b0550000e2eb000118c"], "path": "data/transactions/bitcoin/2026-W33/962060/a0/a0e954040127f705211c65358e5fe21c83b788331526b14ef141643adc2cfd40.json"}
{"txid": "9574f5d49d9191fcf7e408c09fdcec2b5add07476cbdeeec051c4fd86a6f4fae", "height": 962060, "exists": false, "opReturn": ["6a4c5058325b830e2021075332f51420753fb66b96663d9922434c88d6a7b5211613142888f743f654ead9d6dfa62ffc73af63090dd2c3a143e9cc2c70c9557b92168511a316000eae0b0550000d4edc000c8c"], "path": "data/transactions/bitcoin/2026-W33/962060/95/9574f5d49d9191fcf7e408c09fdcec2b5add07476cbdeeec051c4fd86a6f4fae.json"}
{"txid": "bf906803f4558634a31881f0369317103ef9019a68fe602e70aa93871a4e1e95", "height": 962060, "exists": false, "opReturn": ["6a4c5058325b830e2021075332f51420753fb66b96663d9922434c88d6a7b5211613142888f743f654ead9d6dfa62ffc73af63090dd2c3a143e9cc2c70c9557b92168511a316000eae0b0550000d3dbc00e08c"], "path": "data/transactions/bitcoin/2026-W33/962060/bf/bf906803f4558634a31881f0369317103ef9019a68fe602e70aa93871a4e1e95.json"}
{"txid": "7e5c313601e81c962f2d6c24193b214f79764dbde1463527a29bf9aa0e4b46ac", "height": 962059, "exists": false, "opReturn": ["6a4c5058325be1548cc4da9c724745f6d98d2d0980f29329a6de1a872fbb3b5bfc92ccacdc62a720093fdb0a49a0505ed353f3edf827f2b7efcf80354ee27ed4370de1e047c4000eae0a0757000d536100308b"], "path": "data/transactions/bitcoin/2026-W33/962059/7e/7e5c313601e81c962f2d6c24193b214f79764dbde1463527a29bf9aa0e4b46ac.json"}
{"txid": "d71dc027184859a12ba35f59de5f5a9b3584ac68481e500b5e598c77057aec69", "height": 962059, "exists": false, "opReturn": ["6a4c5058325be1548cc4da9c724745f6d98d2d0980f29329a6de1a872fbb3b5bfc92ccacdc62a720093fdb0a49a0505ed353f3edf827f2b7efcf80354ee27ed4370de1e047c4000eae0a0757000e56ef00048b"], "path": "data/transactions/bitcoin/2026-W33/962059/d7/d71dc027184859a12ba35f59de5f5a9b3584ac68481e500b5e598c77057aec69.json"}
{"txid": "8e3f5a8e25636a23a4f39becc364b84566990a187b469d09219db2fe6046ed67", "height": 962059, "exists": false, "opReturn": ["6a4c5058325be1548cc4da9c724745f6d98d2d0980f29329a6de1a872fbb3b5bfc92ccacdc62a720093fdb0a49a0505ed353f3edf827f2b7efcf80354ee27ed4370de1e047c4000eae0a0757000d4edc000c8b"], "path": "data/transactions/bitcoin/2026-W33/962059/8e/8e3f5a8e25636a23a4f39becc364b84566990a187b469d09219db2fe6046ed67.json"}
{"txid": "ac49d7c9ee82ea083ac80b2c8dc5392767746ebed0b7aa32b245c1b3f6eef745", "height": 962059, "exists": false, "opReturn": ["6a4c5058325be1548cc4da9c724745f6d98d2d0980f29329a6de1a872fbb3b5bfc92ccacdc62a720093fdb0a49a0505ed353f3edf827f2b7efcf80354ee27ed4370de1e047c4000eae0a0757000e2eb000118b"], "path": "data/transactions/bitcoin/2026-W33/962059/ac/ac49d7c9ee82ea083ac80b2c8dc5392767746ebed0b7aa32b245c1b3f6eef745.json"}
{"txid": "dd9b53d42e8b11a649e2ae1f88220e464147f97f63ade377ce93f72679ec03c1", "height": 962059, "exists": false, "opReturn": ["6a4c5058325be1548cc4da9c724745f6d98d2d0980f29329a6de1a872fbb3b5bfc92ccacdc62a720093fdb0a49a0505ed353f3edf827f2b7efcf80354ee27ed4370de1e047c4000eae0a0757000d3dbc00e08b"], "path": "data/transactions/bitcoin/2026-W33/962059/dd/dd9b53d42e8b11a649e2ae1f88220e464147f97f63ade377ce93f72679ec03c1.json"}
{"txid": "91a52fe0b902ba2f59806615b6a5cfddb1a1a0e5d9429346a486ad374da82877", "height": 962058, "exists": false, "opReturn": ["6a4c5058325bc24f289c5f3271d535a37b9a263bedddaf7d0259ebdab56b9a0a82c53afc192f582f3952b0fa0ac5bc165b3e90fb5d9f4a5ed91ccc084560c8f117abd27180c4000eae090f11000e56ef00048a"], "path": "data/transactions/bitcoin/2026-W33/962058/91/91a52fe0b902ba2f59806615b6a5cfddb1a1a0e5d9429346a486ad374da82877.json"}
{"txid": "faecf06c2141e909f1526128984f406efc4f0d301904da7d547bfbea03047bcd", "height": 962058, "exists": false, "opReturn": ["6a4c5058325bc24f289c5f3271d535a37b9a263bedddaf7d0259ebdab56b9a0a82c53afc192f582f3952b0fa0ac5bc165b3e90fb5d9f4a5ed91ccc084560c8f117abd27180c4000eae090f11000d536100308a"], "path": "data/transactions/bitcoin/2026-W33/962058/fa/faecf06c2141e909f1526128984f406efc4f0d301904da7d547bfbea03047bcd.json"}
{"txid": "206fb287539d06a03066dcba6a1a16010aa3b7cb60003816ee5a4c2acbe5b833", "height": 962058, "exists": false, "opReturn": ["6a4c5058325bc24f289c5f3271d535a37b9a263bedddaf7d0259ebdab56b9a0a82c53afc192f582f3952b0fa0ac5bc165b3e90fb5d9f4a5ed91ccc084560c8f117abd27180c4000eae090f11000d4edc000c8a"], "path": "data/transactions/bitcoin/2026-W33/962058/20/206fb287539d06a03066dcba6a1a16010aa3b7cb60003816ee5a4c2acbe5b833.json"}
{"txid": "63ba07761378d821460c4b40eea3727bb44eed64bfa43ab7dfe2b95ecaffd6f5", "height": 962058, "exists": false, "opReturn": ["6a4c5058325bc24f289c5f3271d535a37b9a263bedddaf7d0259ebdab56b9a0a82c53afc192f582f3952b0fa0ac5bc165b3e90fb5d9f4a5ed91ccc084560c8f117abd27180c4000eae090f11000e2eb000118a"], "path": "data/transactions/bitcoin/2026-W33/962058/63/63ba07761378d821460c4b40eea3727bb44eed64bfa43ab7dfe2b95ecaffd6f5.json"}
{"txid": "92e8f703709bdfe74b239d4047ac78596b5b28c7d8abcdff8c6a5c0260417b7a", "height": 962058, "exists": false, "opReturn": ["6a4c5058325bc24f289c5f3271d535a37b9a263bedddaf7d0259ebdab56b9a0a82c53afc192f582f3952b0fa0ac5bc165b3e90fb5d9f4a5ed91ccc084560c8f117abd27180c4000eae090f11000d3dbc00e08a"], "path": "data/transactions/bitcoin/2026-W33/962058/92/92e8f703709bdfe74b239d4047ac78596b5b28c7d8abcdff8c6a5c0260417b7a.json"}
{"txid": "95c0534299490b3d8f5baa52eb09d1ac99b5e62aa42c5c715a8d5fb88ce0c1b0", "height": 962057, "exists": false, "opReturn": ["6a4c5058325b4069846884a5e45461d967278dae1dbe92f1bb4632f6ec4448a59461d8c25502335661550f2aa893e0af581c867b8ae927ab4490e303ad222b697dc6c5459ff9000eae080a35000e56ef000489"], "path": "data/transactions/bitcoin/2026-W33/962057/95/95c0534299490b3d8f5baa52eb09d1ac99b5e62aa42c5c715a8d5fb88ce0c1b0.json"}
{"txid": "57bafd5957accdca24b8e93351a69cbd9ff420d78ce5a050681fa63e5b41cbb5", "height": 962057, "exists": false, "opReturn": ["6a4c5058325b4069846884a5e45461d967278dae1dbe92f1bb4632f6ec4448a59461d8c25502335661550f2aa893e0af581c867b8ae927ab4490e303ad222b697dc6c5459ff9000eae080a35000d5361003089"], "path": "data/transactions/bitcoin/2026-W33/962057/57/57bafd5957accdca24b8e93351a69cbd9ff420d78ce5a050681fa63e5b41cbb5.json"}
{"txid": "6333fc71d2568dc33f17be2ae4502332e240a45ca566af52b1d107d97f1b67c5", "height": 962057, "exists": false, "opReturn": ["6a4c5058325b4069846884a5e45461d967278dae1dbe92f1bb4632f6ec4448a59461d8c25502335661550f2aa893e0af581c867b8ae927ab4490e303ad222b697dc6c5459ff9000eae080a35000e2eb0001189"], "path": "data/transactions/bitcoin/2026-W33/962057/63/6333fc71d2568dc33f17be2ae4502332e240a45ca566af52b1d107d97f1b67c5.json"}
{"txid": "dfde739bcd658adb3fd2c512742a03d174e4f1648fe7e9c1bc62df037646791d", "height": 962057, "exists": false, "opReturn": ["6a4c5058325b4069846884a5e45461d967278dae1dbe92f1bb4632f6ec4448a59461d8c25502335661550f2aa893e0af581c867b8ae927ab4490e303ad222b697dc6c5459ff9000eae080a35000d4edc000c89"], "path": "data/transactions/bitcoin/2026-W33/962057/df/dfde739bcd658adb3fd2c512742a03d174e4f1648fe7e9c1bc62df037646791d.json"}
{"txid": "4e13e5f90f974f851ea26560500bf57ec436b78aaf38b3f1d8e4820c4989d137", "height": 962057, "exists": false, "opReturn": ["6a4c5058325b4069846884a5e45461d967278dae1dbe92f1bb4632f6ec4448a59461d8c25502335661550f2aa893e0af581c867b8ae927ab4490e303ad222b697dc6c5459ff9000eae080a35000d3dbc00e089"], "path": "data/transactions/bitcoin/2026-W33/962057/4e/4e13e5f90f974f851ea26560500bf57ec436b78aaf38b3f1d8e4820c4989d137.json"}
{"txid": "9058d1554e314b0dd83561bfd308962dc3b04f382a738da792ddc211978a1da8", "height": 962056, "exists": false, "opReturn": ["6a4c5058325bfcc5851e6c2342010d75023a5fe001b4256ce1f99d08eb1bb75c75835ed454f6003b95269c39e4c2db966cf23d5d074429fd1994d739f14166d876ab4f232aed000eae0705eb000e56ef000488"], "path": "data/transactions/bitcoin/2026-W33/962056/90/9058d1554e314b0dd83561bfd308962dc3b04f382a738da792ddc211978a1da8.json"}
{"txid": "74647c747fde9c0d57e2f4b5a559479cd61edce9ec469183b556aa6f2952bab8", "height": 962056, "exists": false, "opReturn": ["6a4c5058325bfcc5851e6c2342010d75023a5fe001b4256ce1f99d08eb1bb75c75835ed454f6003b95269c39e4c2db966cf23d5d074429fd1994d739f14166d876ab4f232aed000eae0705eb000d5361003088"], "path": "data/transactions/bitcoin/2026-W33/962056/74/74647c747fde9c0d57e2f4b5a559479cd61edce9ec469183b556aa6f2952bab8.json"}
{"txid": "fa496094dca17bfb96611e0c1045848a1f6942f4ec71cd96715bfb1827617b79", "height": 962056, "exists": false, "opReturn": ["6a4c5058325bfcc5851e6c2342010d75023a5fe001b4256ce1f99d08eb1bb75c75835ed454f6003b95269c39e4c2db966cf23d5d074429fd1994d739f14166d876ab4f232aed000eae0705eb000e2eb0001188"], "path": "data/transactions/bitcoin/2026-W33/962056/fa/fa496094dca17bfb96611e0c1045848a1f6942f4ec71cd96715bfb1827617b79.json"}
{"txid": "1b66b225e10ad5fecd6ac8dccd7e2bc7f7239542eb5d3d0d5b300c0590844e4e", "height": 962056, "exists": false, "opReturn": ["6a4c5058325bfcc5851e6c2342010d75023a5fe001b4256ce1f99d08eb1bb75c75835ed454f6003b95269c39e4c2db966cf23d5d074429fd1994d739f14166d876ab4f232aed000eae0705eb000d4edc000c88"], "path": "data/transactions/bitcoin/2026-W33/962056/1b/1b66b225e10ad5fecd6ac8dccd7e2bc7f7239542eb5d3d0d5b300c0590844e4e.json"}
{"txid": "28b8a903cd113215e0440bfc903aef69138a6f17bf9b48d6b898516d4a2108a6", "height": 962056, "exists": false, "opReturn": ["6a4c5058325bfcc5851e6c2342010d75023a5fe001b4256ce1f99d08eb1bb75c75835ed454f6003b95269c39e4c2db966cf23d5d074429fd1994d739f14166d876ab4f232aed000eae0705eb000d3dbc00e088"], "path": "data/transactions/bitcoin/2026-W33/962056/28/28b8a903cd113215e0440bfc903aef69138a6f17bf9b48d6b898516d4a2108a6.json"}
{"txid": "4def1704e40bbdc8027a3012838cfc1cc148c0ca5cc15e5a60012a95685bc5d4", "height": 962055, "exists": false, "opReturn": ["6a4c5058325bbe059d41c5f5e61dedfd78d4a3f520051f66c1262574dbf9e464f43e5ac17a89328198a83e66a4558e3875101b9423e4af591d077fbf223c90170ff2732df142000eae06073f000e2eb000118c"], "path": "data/transactions/bitcoin/2026-W33/962055/4d/4def1704e40bbdc8027a3012838cfc1cc148c0ca5cc15e5a60012a95685bc5d4.json"}
{"received": 25, "written": 25, "outsideArchiveYear": 0, "olderThanArchiveYear": 0, "nextBefore": "4def1704e40bbdc8027a3012838cfc1cc148c0ca5cc15e5a60012a95685bc5d4", "mode": "write"}
[main 726971b39] Archive Bitcoin Thunderword scan
 26 files changed, 1631 insertions(+), 1 deletion(-)
 create mode 100644 data/transactions/bitcoin/2026-W33/962055/4d/4def1704e40bbdc8027a3012838cfc1cc148c0ca5cc15e5a60012a95685bc5d4.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962056/1b/1b66b225e10ad5fecd6ac8dccd7e2bc7f7239542eb5d3d0d5b300c0590844e4e.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962056/28/28b8a903cd113215e0440bfc903aef69138a6f17bf9b48d6b898516d4a2108a6.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962056/74/74647c747fde9c0d57e2f4b5a559479cd61edce9ec469183b556aa6f2952bab8.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962056/90/9058d1554e314b0dd83561bfd308962dc3b04f382a738da792ddc211978a1da8.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962056/fa/fa496094dca17bfb96611e0c1045848a1f6942f4ec71cd96715bfb1827617b79.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962057/4e/4e13e5f90f974f851ea26560500bf57ec436b78aaf38b3f1d8e4820c4989d137.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962057/57/57bafd5957accdca24b8e93351a69cbd9ff420d78ce5a050681fa63e5b41cbb5.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962057/63/6333fc71d2568dc33f17be2ae4502332e240a45ca566af52b1d107d97f1b67c5.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962057/95/95c0534299490b3d8f5baa52eb09d1ac99b5e62aa42c5c715a8d5fb88ce0c1b0.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962057/df/dfde739bcd658adb3fd2c512742a03d174e4f1648fe7e9c1bc62df037646791d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962058/20/206fb287539d06a03066dcba6a1a16010aa3b7cb60003816ee5a4c2acbe5b833.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962058/63/63ba07761378d821460c4b40eea3727bb44eed64bfa43ab7dfe2b95ecaffd6f5.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962058/91/91a52fe0b902ba2f59806615b6a5cfddb1a1a0e5d9429346a486ad374da82877.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962058/92/92e8f703709bdfe74b239d4047ac78596b5b28c7d8abcdff8c6a5c0260417b7a.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962058/fa/faecf06c2141e909f1526128984f406efc4f0d301904da7d547bfbea03047bcd.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962059/7e/7e5c313601e81c962f2d6c24193b214f79764dbde1463527a29bf9aa0e4b46ac.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962059/8e/8e3f5a8e25636a23a4f39becc364b84566990a187b469d09219db2fe6046ed67.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962059/ac/ac49d7c9ee82ea083ac80b2c8dc5392767746ebed0b7aa32b245c1b3f6eef745.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962059/d7/d71dc027184859a12ba35f59de5f5a9b3584ac68481e500b5e598c77057aec69.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962059/dd/dd9b53d42e8b11a649e2ae1f88220e464147f97f63ade377ce93f72679ec03c1.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962060/95/9574f5d49d9191fcf7e408c09fdcec2b5add07476cbdeeec051c4fd86a6f4fae.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962060/a0/a0e954040127f705211c65358e5fe21c83b788331526b14ef141643adc2cfd40.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962060/bf/bf906803f4558634a31881f0369317103ef9019a68fe602e70aa93871a4e1e95.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962060/d6/d6f070b09bc4165306d117d523a8ab84eba297816daeaf2f6cbe08686f59cbe6.json
Enumerating objects: 74, done.
Counting objects:   1% (1/74)Counting objects:   2% (2/74)Counting objects:   4% (3/74)Counting objects:   5% (4/74)Counting objects:   6% (5/74)Counting objects:   8% (6/74)Counting objects:   9% (7/74)Counting objects:  10% (8/74)Counting objects:  12% (9/74)Counting objects:  13% (10/74)Counting objects:  14% (11/74)Counting objects:  16% (12/74)Counting objects:  17% (13/74)Counting objects:  18% (14/74)Counting objects:  20% (15/74)Counting objects:  21% (16/74)Counting objects:  22% (17/74)Counting objects:  24% (18/74)Counting objects:  25% (19/74)Counting objects:  27% (20/74)Counting objects:  28% (21/74)Counting objects:  29% (22/74)Counting objects:  31% (23/74)Counting objects:  32% (24/74)Counting objects:  33% (25/74)Counting objects:  35% (26/74)Counting objects:  36% (27/74)Counting objects:  37% (28/74)Counting objects:  39% (29/74)Counting objects:  40% (30/74)Counting objects:  41% (31/74)Counting objects:  43% (32/74)Counting objects:  44% (33/74)Counting objects:  45% (34/74)Counting objects:  47% (35/74)Counting objects:  48% (36/74)Counting objects:  50% (37/74)Counting objects:  51% (38/74)Counting objects:  52% (39/74)Counting objects:  54% (40/74)Counting objects:  55% (41/74)Counting objects:  56% (42/74)Counting objects:  58% (43/74)Counting objects:  59% (44/74)Counting objects:  60% (45/74)Counting objects:  62% (46/74)Counting objects:  63% (47/74)Counting objects:  64% (48/74)Counting objects:  66% (49/74)Counting objects:  67% (50/74)Counting objects:  68% (51/74)Counting objects:  70% (52/74)Counting objects:  71% (53/74)Counting objects:  72% (54/74)Counting objects:  74% (55/74)Counting objects:  75% (56/74)Counting objects:  77% (57/74)Counting objects:  78% (58/74)Counting objects:  79% (59/74)Counting objects:  81% (60/74)Counting objects:  82% (61/74)Counting objects:  83% (62/74)Counting objects:  85% (63/74)Counting objects:  86% (64/74)Counting objects:  87% (65/74)Counting objects:  89% (66/74)Counting objects:  90% (67/74)Counting objects:  91% (68/74)Counting objects:  93% (69/74)Counting objects:  94% (70/74)Counting objects:  95% (71/74)Counting objects:  97% (72/74)Counting objects:  98% (73/74)Counting objects: 100% (74/74)Counting objects: 100% (74/74), done.
Delta compression using up to 2 threads
Compressing objects:   1% (1/63)Compressing objects:   3% (2/63)Compressing objects:   4% (3/63)Compressing objects:   6% (4/63)Compressing objects:   7% (5/63)Compressing objects:   9% (6/63)Compressing objects:  11% (7/63)Compressing objects:  12% (8/63)Compressing objects:  14% (9/63)Compressing objects:  15% (10/63)Compressing objects:  17% (11/63)Compressing objects:  19% (12/63)Compressing objects:  20% (13/63)Compressing objects:  22% (14/63)Compressing objects:  23% (15/63)Compressing objects:  25% (16/63)Compressing objects:  26% (17/63)Compressing objects:  28% (18/63)Compressing objects:  30% (19/63)Compressing objects:  31% (20/63)Compressing objects:  33% (21/63)Compressing objects:  34% (22/63)Compressing objects:  36% (23/63)Compressing objects:  38% (24/63)Compressing objects:  39% (25/63)Compressing objects:  41% (26/63)Compressing objects:  42% (27/63)Compressing objects:  44% (28/63)Compressing objects:  46% (29/63)Compressing objects:  47% (30/63)Compressing objects:  49% (31/63)Compressing objects:  50% (32/63)Compressing objects:  52% (33/63)Compressing objects:  53% (34/63)Compressing objects:  55% (35/63)Compressing objects:  57% (36/63)Compressing objects:  58% (37/63)Compressing objects:  60% (38/63)Compressing objects:  61% (39/63)Compressing objects:  63% (40/63)Compressing objects:  65% (41/63)Compressing objects:  66% (42/63)Compressing objects:  68% (43/63)Compressing objects:  69% (44/63)Compressing objects:  71% (45/63)Compressing objects:  73% (46/63)Compressing objects:  74% (47/63)Compressing objects:  76% (48/63)Compressing objects:  77% (49/63)Compressing objects:  79% (50/63)Compressing objects:  80% (51/63)Compressing objects:  82% (52/63)Compressing objects:  84% (53/63)Compressing objects:  85% (54/63)Compressing objects:  87% (55/63)Compressing objects:  88% (56/63)Compressing objects:  90% (57/63)Compressing objects:  92% (58/63)Compressing objects:  93% (59/63)Compressing objects:  95% (60/63)Compressing objects:  96% (61/63)Compressing objects:  98% (62/63)Compressing objects: 100% (63/63)Compressing objects: 100% (63/63), done.
Writing objects:   1% (1/65)Writing objects:   3% (2/65)Writing objects:   4% (3/65)Writing objects:   6% (4/65)Writing objects:   7% (5/65)Writing objects:   9% (6/65)Writing objects:  10% (7/65)Writing objects:  12% (8/65)Writing objects:  13% (9/65)Writing objects:  15% (10/65)Writing objects:  16% (11/65)Writing objects:  23% (15/65)Writing objects:  24% (16/65)Writing objects:  26% (17/65)Writing objects:  27% (18/65)Writing objects:  29% (19/65)Writing objects:  32% (21/65)Writing objects:  33% (22/65)Writing objects:  35% (23/65)Writing objects:  36% (24/65)Writing objects:  38% (25/65)Writing objects:  40% (26/65)Writing objects:  41% (27/65)Writing objects:  43% (28/65)Writing objects:  44% (29/65)Writing objects:  46% (30/65)Writing objects:  47% (31/65)Writing objects:  49% (32/65)Writing objects:  50% (33/65)Writing objects:  52% (34/65)Writing objects:  53% (35/65)Writing objects:  55% (36/65)Writing objects:  56% (37/65)Writing objects:  58% (38/65)Writing objects:  60% (39/65)Writing objects:  61% (40/65)Writing objects:  67% (44/65)Writing objects:  69% (45/65)Writing objects:  70% (46/65)Writing objects:  72% (47/65)Writing objects:  73% (48/65)Writing objects:  75% (49/65)Writing objects:  76% (50/65)Writing objects:  78% (51/65)Writing objects:  80% (52/65)Writing objects:  81% (53/65)Writing objects:  83% (54/65)Writing objects:  84% (55/65)Writing objects:  86% (56/65)Writing objects:  87% (57/65)Writing objects:  89% (58/65)Writing objects:  90% (59/65)Writing objects:  92% (60/65)Writing objects:  93% (61/65)Writing objects:  95% (62/65)Writing objects:  96% (63/65)Writing objects:  98% (64/65)Writing objects: 100% (65/65)Writing objects: 100% (65/65), 15.74 KiB | 947.00 KiB/s, done.
Total 65 (delta 29), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/29)[Kremote: Resolving deltas:   3% (1/29)[Kremote: Resolving deltas:   6% (2/29)[Kremote: Resolving deltas:  10% (3/29)[Kremote: Resolving deltas:  13% (4/29)[Kremote: Resolving deltas:  17% (5/29)[Kremote: Resolving deltas:  20% (6/29)[Kremote: Resolving deltas:  24% (7/29)[Kremote: Resolving deltas:  27% (8/29)[Kremote: Resolving deltas:  31% (9/29)[Kremote: Resolving deltas:  34% (10/29)[Kremote: Resolving deltas:  37% (11/29)[Kremote: Resolving deltas:  41% (12/29)[Kremote: Resolving deltas:  44% (13/29)[Kremote: Resolving deltas:  48% (14/29)[Kremote: Resolving deltas:  51% (15/29)[Kremote: Resolving deltas:  55% (16/29)[Kremote: Resolving deltas:  58% (17/29)[Kremote: Resolving deltas:  62% (18/29)[Kremote: Resolving deltas:  65% (19/29)[Kremote: Resolving deltas:  68% (20/29)[Kremote: Resolving deltas:  72% (21/29)[Kremote: Resolving deltas:  75% (22/29)[Kremote: Resolving deltas:  79% (23/29)[Kremote: Resolving deltas:  82% (24/29)[Kremote: Resolving deltas:  86% (25/29)[Kremote: Resolving deltas:  89% (26/29)[Kremote: Resolving deltas:  93% (27/29)[Kremote: Resolving deltas:  96% (28/29)[Kremote: Resolving deltas: 100% (29/29)[Kremote: Resolving deltas: 100% (29/29), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   c878f765e..726971b39  HEAD -> main
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
Already up to date.
{"txid": "887f509bd4b9e9c4e3fb1cfc9cace769169766f470fb6c5b519b09e2f07bb143", "height": 962055, "exists": false, "opReturn": ["6a4c5058325bbe059d41c5f5e61dedfd78d4a3f520051f66c1262574dbf9e464f43e5ac17a89328198a83e66a4558e3875101b9423e4af591d077fbf223c90170ff2732df142000eae06073f000d4edc000c8c"], "path": "data/transactions/bitcoin/2026-W33/962055/88/887f509bd4b9e9c4e3fb1cfc9cace769169766f470fb6c5b519b09e2f07bb143.json"}
{"txid": "bd142a279112fa552b08a7db7ff9913d7ad9458f8ea03f8b94cf89cfd306a651", "height": 962055, "exists": false, "opReturn": ["6a4c5058325bbe059d41c5f5e61dedfd78d4a3f520051f66c1262574dbf9e464f43e5ac17a89328198a83e66a4558e3875101b9423e4af591d077fbf223c90170ff2732df142000eae06073f000d536100308c"], "path": "data/transactions/bitcoin/2026-W33/962055/bd/bd142a279112fa552b08a7db7ff9913d7ad9458f8ea03f8b94cf89cfd306a651.json"}
{"txid": "c5334c3fe6fb6a4b667d2d664af61c9a9d822a73fa560f2e6216ec8d14a007c0", "height": 962055, "exists": false, "opReturn": ["6a4c5058325bbe059d41c5f5e61dedfd78d4a3f520051f66c1262574dbf9e464f43e5ac17a89328198a83e66a4558e3875101b9423e4af591d077fbf223c90170ff2732df142000eae06073f000e56ef00048c"], "path": "data/transactions/bitcoin/2026-W33/962055/c5/c5334c3fe6fb6a4b667d2d664af61c9a9d822a73fa560f2e6216ec8d14a007c0.json"}
{"txid": "41d79edb4a7fa96a4d817329e0a633dacd313e5a0af7a024adf78cd826ba6eda", "height": 962055, "exists": false, "opReturn": ["6a4c5058325bbe059d41c5f5e61dedfd78d4a3f520051f66c1262574dbf9e464f43e5ac17a89328198a83e66a4558e3875101b9423e4af591d077fbf223c90170ff2732df142000eae06073f000d3dbc00e08c"], "path": "data/transactions/bitcoin/2026-W33/962055/41/41d79edb4a7fa96a4d817329e0a633dacd313e5a0af7a024adf78cd826ba6eda.json"}
{"txid": "854086ca85dafa8fbc9cc51355a00daad8cc4ae6d5a7ba86c6600fc85a311365", "height": 962054, "exists": false, "opReturn": ["6a4c5058325bc33813253c62efcf740ce5e0c7aab51dd225b9e6385ef1a5f647059945dd3b22e97e95e8d63f36dd54d5dd9bcec2d8b512265bf698bb13f650be325b31c1b77c000eae0505c8000d536100308b"], "path": "data/transactions/bitcoin/2026-W33/962054/85/854086ca85dafa8fbc9cc51355a00daad8cc4ae6d5a7ba86c6600fc85a311365.json"}
{"txid": "2c2929d4025fe1c18a66e5f3667cdd0ce051306db4ab8e75c680653e0a474995", "height": 962054, "exists": false, "opReturn": ["6a4c5058325bc33813253c62efcf740ce5e0c7aab51dd225b9e6385ef1a5f647059945dd3b22e97e95e8d63f36dd54d5dd9bcec2d8b512265bf698bb13f650be325b31c1b77c000eae0505c8000e56ef00048b"], "path": "data/transactions/bitcoin/2026-W33/962054/2c/2c2929d4025fe1c18a66e5f3667cdd0ce051306db4ab8e75c680653e0a474995.json"}
{"txid": "50687a4d52f5dc662420167de6ecc0043147ff5cb54329a1800a64b135c032ac", "height": 962054, "exists": false, "opReturn": ["6a4c5058325bc33813253c62efcf740ce5e0c7aab51dd225b9e6385ef1a5f647059945dd3b22e97e95e8d63f36dd54d5dd9bcec2d8b512265bf698bb13f650be325b31c1b77c000eae0505c8000e2eb000118b"], "path": "data/transactions/bitcoin/2026-W33/962054/50/50687a4d52f5dc662420167de6ecc0043147ff5cb54329a1800a64b135c032ac.json"}
{"txid": "c85d62b0227f384bc4734ebb7ae8876c136e923325d5531a356fc8ff1f0d467e", "height": 962054, "exists": false, "opReturn": ["6a4c5058325bc33813253c62efcf740ce5e0c7aab51dd225b9e6385ef1a5f647059945dd3b22e97e95e8d63f36dd54d5dd9bcec2d8b512265bf698bb13f650be325b31c1b77c000eae0505c8000d4edc000c8b"], "path": "data/transactions/bitcoin/2026-W33/962054/c8/c85d62b0227f384bc4734ebb7ae8876c136e923325d5531a356fc8ff1f0d467e.json"}
{"txid": "faea9d76a1af166a25abae285fc3cb5f6853a932d50e22d4cdd669d7536df40d", "height": 962054, "exists": false, "opReturn": ["6a4c5058325bc33813253c62efcf740ce5e0c7aab51dd225b9e6385ef1a5f647059945dd3b22e97e95e8d63f36dd54d5dd9bcec2d8b512265bf698bb13f650be325b31c1b77c000eae0505c8000d3dbc00e08b"], "path": "data/transactions/bitcoin/2026-W33/962054/fa/faea9d76a1af166a25abae285fc3cb5f6853a932d50e22d4cdd669d7536df40d.json"}
{"txid": "7c3de657afd0e7a965da77a86ea60be896f831efdd2bd94e521e6709e9edd7fc", "height": 962053, "exists": false, "opReturn": ["6a4c5058325be3ed0cb9eab08008de51996587875394f181f92952c3a32af97a85b5a7f539d2e6fd7d655895d57c0583c7e8f510f82ddb8cc61d7bb5e5059694c6079b36aa19000eae0401d8000d536100308a"], "path": "data/transactions/bitcoin/2026-W33/962053/7c/7c3de657afd0e7a965da77a86ea60be896f831efdd2bd94e521e6709e9edd7fc.json"}
{"txid": "bcc090f7498a7762389a19320ff61ea06123340b941b62df7ee101e4d32146ab", "height": 962053, "exists": false, "opReturn": ["6a4c5058325be3ed0cb9eab08008de51996587875394f181f92952c3a32af97a85b5a7f539d2e6fd7d655895d57c0583c7e8f510f82ddb8cc61d7bb5e5059694c6079b36aa19000eae0401d8000e56ef00048a"], "path": "data/transactions/bitcoin/2026-W33/962053/bc/bcc090f7498a7762389a19320ff61ea06123340b941b62df7ee101e4d32146ab.json"}
{"txid": "ce866fe81f109f80010f7cc2fe276f69afbb489d1eb1f0f28dec0ace5226c46c", "height": 962053, "exists": false, "opReturn": ["6a4c5058325be3ed0cb9eab08008de51996587875394f181f92952c3a32af97a85b5a7f539d2e6fd7d655895d57c0583c7e8f510f82ddb8cc61d7bb5e5059694c6079b36aa19000eae0401d8000e2eb000118a"], "path": "data/transactions/bitcoin/2026-W33/962053/ce/ce866fe81f109f80010f7cc2fe276f69afbb489d1eb1f0f28dec0ace5226c46c.json"}
{"txid": "170d076b1b0878bb2fa1bbdaade65a2ba5f6a41b6de14f0d5836fc8d9c2cf43c", "height": 962053, "exists": false, "opReturn": ["6a4c5058325be3ed0cb9eab08008de51996587875394f181f92952c3a32af97a85b5a7f539d2e6fd7d655895d57c0583c7e8f510f82ddb8cc61d7bb5e5059694c6079b36aa19000eae0401d8000d4edc000c8a"], "path": "data/transactions/bitcoin/2026-W33/962053/17/170d076b1b0878bb2fa1bbdaade65a2ba5f6a41b6de14f0d5836fc8d9c2cf43c.json"}
{"txid": "f6313dd95df59ce7e5c59d8b03368e511f715fdacfab59da05c9df98009746b7", "height": 962053, "exists": false, "opReturn": ["6a4c5058325be3ed0cb9eab08008de51996587875394f181f92952c3a32af97a85b5a7f539d2e6fd7d655895d57c0583c7e8f510f82ddb8cc61d7bb5e5059694c6079b36aa19000eae0401d8000d3dbc00e08a"], "path": "data/transactions/bitcoin/2026-W33/962053/f6/f6313dd95df59ce7e5c59d8b03368e511f715fdacfab59da05c9df98009746b7.json"}
{"txid": "5df9bda50cdb5235b58024b796d1dde37c364a5af0396d92744ce8c8f52b981e", "height": 962052, "exists": false, "opReturn": ["6a4c5058325b158a7068d715b997f28128761e65c75af44d9bdb961a22a8dce4f76f27cb458e863b99e573997d32bdfb5b601e0a4f23eaaecb5e5aa914b4c13745bef6a3fa68000eae030e43000e56ef000489"], "path": "data/transactions/bitcoin/2026-W33/962052/5d/5df9bda50cdb5235b58024b796d1dde37c364a5af0396d92744ce8c8f52b981e.json"}
{"txid": "c270f09ce01266d3f8668e8b7b1ded5fe3c9ab762149f58a993894cb85d51354", "height": 962052, "exists": false, "opReturn": ["6a4c5058325b158a7068d715b997f28128761e65c75af44d9bdb961a22a8dce4f76f27cb458e863b99e573997d32bdfb5b601e0a4f23eaaecb5e5aa914b4c13745bef6a3fa68000eae030e43000d5361003089"], "path": "data/transactions/bitcoin/2026-W33/962052/c2/c270f09ce01266d3f8668e8b7b1ded5fe3c9ab762149f58a993894cb85d51354.json"}
{"txid": "54964cfd4b4b0160c92713554b53b3dfd3dd643e958de74a68a4064960743dff", "height": 962052, "exists": false, "opReturn": ["6a4c5058325b158a7068d715b997f28128761e65c75af44d9bdb961a22a8dce4f76f27cb458e863b99e573997d32bdfb5b601e0a4f23eaaecb5e5aa914b4c13745bef6a3fa68000eae030e43000e2eb0001189"], "path": "data/transactions/bitcoin/2026-W33/962052/54/54964cfd4b4b0160c92713554b53b3dfd3dd643e958de74a68a4064960743dff.json"}
{"txid": "e306d345f1757f35c74c8d49ecfcb13f21c4ccf548f0b822dc7e30882bc1b0fd", "height": 962052, "exists": false, "opReturn": ["6a4c5058325b158a7068d715b997f28128761e65c75af44d9bdb961a22a8dce4f76f27cb458e863b99e573997d32bdfb5b601e0a4f23eaaecb5e5aa914b4c13745bef6a3fa68000eae030e43000d4edc000c89"], "path": "data/transactions/bitcoin/2026-W33/962052/e3/e306d345f1757f35c74c8d49ecfcb13f21c4ccf548f0b822dc7e30882bc1b0fd.json"}
{"txid": "ddd349ab41b94e72143e5e5bdff709b5f78bb81caccb2cb19cb3beaffcbb3fbd", "height": 962052, "exists": false, "opReturn": ["6a4c5058325b158a7068d715b997f28128761e65c75af44d9bdb961a22a8dce4f76f27cb458e863b99e573997d32bdfb5b601e0a4f23eaaecb5e5aa914b4c13745bef6a3fa68000eae030e43000d3dbc00e089"], "path": "data/transactions/bitcoin/2026-W33/962052/dd/ddd349ab41b94e72143e5e5bdff709b5f78bb81caccb2cb19cb3beaffcbb3fbd.json"}
{"txid": "354ac0932bbc345e07efdf4685fad3d8777310599f21d88635ece1017183c62f", "height": 962051, "exists": false, "opReturn": ["6a4c5058325b2b33ff22e50e66bbe87eb6c6dc29b72bf32608a0fd09645cccebc25aaccbadb3dc4c00b8a0ae39e009cffe5248704640356eef53d56960eee8f78fb3b9ba4998000eae0202a7000e56ef000488"], "path": "data/transactions/bitcoin/2026-W33/962051/35/354ac0932bbc345e07efdf4685fad3d8777310599f21d88635ece1017183c62f.json"}
{"txid": "22c542f4656a3de4a7cbb9e15f0fe3a6325c6a4431ff771ae5b8e78a8ca0a995", "height": 962051, "exists": false, "opReturn": ["6a4c5058325b2b33ff22e50e66bbe87eb6c6dc29b72bf32608a0fd09645cccebc25aaccbadb3dc4c00b8a0ae39e009cffe5248704640356eef53d56960eee8f78fb3b9ba4998000eae0202a7000d5361003088"], "path": "data/transactions/bitcoin/2026-W33/962051/22/22c542f4656a3de4a7cbb9e15f0fe3a6325c6a4431ff771ae5b8e78a8ca0a995.json"}
{"txid": "463bd562f215de01ba7aa84d3148cffae3c5261870f4d418afa04269204c4a80", "height": 962051, "exists": false, "opReturn": ["6a4c5058325b2b33ff22e50e66bbe87eb6c6dc29b72bf32608a0fd09645cccebc25aaccbadb3dc4c00b8a0ae39e009cffe5248704640356eef53d56960eee8f78fb3b9ba4998000eae0202a7000e2eb0001188"], "path": "data/transactions/bitcoin/2026-W33/962051/46/463bd562f215de01ba7aa84d3148cffae3c5261870f4d418afa04269204c4a80.json"}
{"txid": "e7b283780b998b15c470c6d4d2d9821348b39d7836cef5c41829193b0249e644", "height": 962051, "exists": false, "opReturn": ["6a4c5058325b2b33ff22e50e66bbe87eb6c6dc29b72bf32608a0fd09645cccebc25aaccbadb3dc4c00b8a0ae39e009cffe5248704640356eef53d56960eee8f78fb3b9ba4998000eae0202a7000d4edc000c88"], "path": "data/transactions/bitcoin/2026-W33/962051/e7/e7b283780b998b15c470c6d4d2d9821348b39d7836cef5c41829193b0249e644.json"}
{"txid": "9323cbf580fb0dde18c5d9cf374e3a7c74251071ac25b7a8ef3c10d15e366cc5", "height": 962051, "exists": false, "opReturn": ["6a4c5058325b2b33ff22e50e66bbe87eb6c6dc29b72bf32608a0fd09645cccebc25aaccbadb3dc4c00b8a0ae39e009cffe5248704640356eef53d56960eee8f78fb3b9ba4998000eae0202a7000d3dbc00e088"], "path": "data/transactions/bitcoin/2026-W33/962051/93/9323cbf580fb0dde18c5d9cf374e3a7c74251071ac25b7a8ef3c10d15e366cc5.json"}
{"txid": "9e5b9641139fa4ee5ecdf38112e29b1346b9e577b4c2410becc2ad966a240e14", "height": 962050, "exists": false, "opReturn": ["6a4c5058325b61addc080ff7b149bd8e92142f9ef3dc1bf968b52f100863c2b4376037904d9b04c80c7aae323260e82cc6caf07f2acd3dc82b50068a1dc97daeecbfff34dff5000eae010461000e56ef00048c"], "path": "data/transactions/bitcoin/2026-W33/962050/9e/9e5b9641139fa4ee5ecdf38112e29b1346b9e577b4c2410becc2ad966a240e14.json"}
{"received": 25, "written": 25, "outsideArchiveYear": 0, "olderThanArchiveYear": 0, "nextBefore": "9e5b9641139fa4ee5ecdf38112e29b1346b9e577b4c2410becc2ad966a240e14", "mode": "write"}
[main fe3d387f7] Archive Bitcoin Thunderword scan
 26 files changed, 1638 insertions(+), 1 deletion(-)
 create mode 100644 data/transactions/bitcoin/2026-W33/962050/9e/9e5b9641139fa4ee5ecdf38112e29b1346b9e577b4c2410becc2ad966a240e14.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962051/22/22c542f4656a3de4a7cbb9e15f0fe3a6325c6a4431ff771ae5b8e78a8ca0a995.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962051/35/354ac0932bbc345e07efdf4685fad3d8777310599f21d88635ece1017183c62f.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962051/46/463bd562f215de01ba7aa84d3148cffae3c5261870f4d418afa04269204c4a80.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962051/93/9323cbf580fb0dde18c5d9cf374e3a7c74251071ac25b7a8ef3c10d15e366cc5.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962051/e7/e7b283780b998b15c470c6d4d2d9821348b39d7836cef5c41829193b0249e644.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962052/54/54964cfd4b4b0160c92713554b53b3dfd3dd643e958de74a68a4064960743dff.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962052/5d/5df9bda50cdb5235b58024b796d1dde37c364a5af0396d92744ce8c8f52b981e.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962052/c2/c270f09ce01266d3f8668e8b7b1ded5fe3c9ab762149f58a993894cb85d51354.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962052/dd/ddd349ab41b94e72143e5e5bdff709b5f78bb81caccb2cb19cb3beaffcbb3fbd.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962052/e3/e306d345f1757f35c74c8d49ecfcb13f21c4ccf548f0b822dc7e30882bc1b0fd.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962053/17/170d076b1b0878bb2fa1bbdaade65a2ba5f6a41b6de14f0d5836fc8d9c2cf43c.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962053/7c/7c3de657afd0e7a965da77a86ea60be896f831efdd2bd94e521e6709e9edd7fc.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962053/bc/bcc090f7498a7762389a19320ff61ea06123340b941b62df7ee101e4d32146ab.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962053/ce/ce866fe81f109f80010f7cc2fe276f69afbb489d1eb1f0f28dec0ace5226c46c.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962053/f6/f6313dd95df59ce7e5c59d8b03368e511f715fdacfab59da05c9df98009746b7.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962054/2c/2c2929d4025fe1c18a66e5f3667cdd0ce051306db4ab8e75c680653e0a474995.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962054/50/50687a4d52f5dc662420167de6ecc0043147ff5cb54329a1800a64b135c032ac.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962054/85/854086ca85dafa8fbc9cc51355a00daad8cc4ae6d5a7ba86c6600fc85a311365.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962054/c8/c85d62b0227f384bc4734ebb7ae8876c136e923325d5531a356fc8ff1f0d467e.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962054/fa/faea9d76a1af166a25abae285fc3cb5f6853a932d50e22d4cdd669d7536df40d.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962055/41/41d79edb4a7fa96a4d817329e0a633dacd313e5a0af7a024adf78cd826ba6eda.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962055/88/887f509bd4b9e9c4e3fb1cfc9cace769169766f470fb6c5b519b09e2f07bb143.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962055/bd/bd142a279112fa552b08a7db7ff9913d7ad9458f8ea03f8b94cf89cfd306a651.json
 create mode 100644 data/transactions/bitcoin/2026-W33/962055/c5/c5334c3fe6fb6a4b667d2d664af61c9a9d822a73fa560f2e6216ec8d14a007c0.json
Enumerating objects: 74, done.
Counting objects:   1% (1/74)Counting objects:   2% (2/74)Counting objects:   4% (3/74)Counting objects:   5% (4/74)Counting objects:   6% (5/74)Counting objects:   8% (6/74)Counting objects:   9% (7/74)Counting objects:  10% (8/74)Counting objects:  12% (9/74)Counting objects:  13% (10/74)Counting objects:  14% (11/74)Counting objects:  16% (12/74)Counting objects:  17% (13/74)Counting objects:  18% (14/74)Counting objects:  20% (15/74)Counting objects:  21% (16/74)Counting objects:  22% (17/74)Counting objects:  24% (18/74)Counting objects:  25% (19/74)Counting objects:  27% (20/74)Counting objects:  28% (21/74)Counting objects:  29% (22/74)Counting objects:  31% (23/74)Counting objects:  32% (24/74)Counting objects:  33% (25/74)Counting objects:  35% (26/74)Counting objects:  36% (27/74)Counting objects:  37% (28/74)Counting objects:  39% (29/74)Counting objects:  40% (30/74)Counting objects:  41% (31/74)Counting objects:  43% (32/74)Counting objects:  44% (33/74)Counting objects:  45% (34/74)Counting objects:  47% (35/74)Counting objects:  48% (36/74)Counting objects:  50% (37/74)Counting objects:  51% (38/74)Counting objects:  52% (39/74)Counting objects:  54% (40/74)Counting objects:  55% (41/74)Counting objects:  56% (42/74)Counting objects:  58% (43/74)Counting objects:  59% (44/74)Counting objects:  60% (45/74)Counting objects:  62% (46/74)Counting objects:  63% (47/74)Counting objects:  64% (48/74)Counting objects:  66% (49/74)Counting objects:  67% (50/74)Counting objects:  68% (51/74)Counting objects:  70% (52/74)Counting objects:  71% (53/74)Counting objects:  72% (54/74)Counting objects:  74% (55/74)Counting objects:  75% (56/74)Counting objects:  77% (57/74)Counting objects:  78% (58/74)Counting objects:  79% (59/74)Counting objects:  81% (60/74)Counting objects:  82% (61/74)Counting objects:  83% (62/74)Counting objects:  85% (63/74)Counting objects:  86% (64/74)Counting objects:  87% (65/74)Counting objects:  89% (66/74)Counting objects:  90% (67/74)Counting objects:  91% (68/74)Counting objects:  93% (69/74)Counting objects:  94% (70/74)Counting objects:  95% (71/74)Counting objects:  97% (72/74)Counting objects:  98% (73/74)Counting objects: 100% (74/74)Counting objects: 100% (74/74), done.
Delta compression using up to 2 threads
Compressing objects:   1% (1/63)Compressing objects:   3% (2/63)Compressing objects:   4% (3/63)Compressing objects:   6% (4/63)Compressing objects:   7% (5/63)Compressing objects:   9% (6/63)Compressing objects:  11% (7/63)Compressing objects:  12% (8/63)Compressing objects:  14% (9/63)Compressing objects:  15% (10/63)Compressing objects:  17% (11/63)Compressing objects:  19% (12/63)Compressing objects:  20% (13/63)Compressing objects:  22% (14/63)Compressing objects:  23% (15/63)Compressing objects:  25% (16/63)Compressing objects:  26% (17/63)Compressing objects:  28% (18/63)Compressing objects:  30% (19/63)Compressing objects:  31% (20/63)Compressing objects:  33% (21/63)Compressing objects:  34% (22/63)Compressing objects:  36% (23/63)Compressing objects:  38% (24/63)Compressing objects:  39% (25/63)Compressing objects:  41% (26/63)Compressing objects:  42% (27/63)Compressing objects:  44% (28/63)Compressing objects:  46% (29/63)Compressing objects:  47% (30/63)Compressing objects:  49% (31/63)Compressing objects:  50% (32/63)Compressing objects:  52% (33/63)Compressing objects:  53% (34/63)Compressing objects:  55% (35/63)Compressing objects:  57% (36/63)Compressing objects:  58% (37/63)Compressing objects:  60% (38/63)Compressing objects:  61% (39/63)Compressing objects:  63% (40/63)Compressing objects:  65% (41/63)Compressing objects:  66% (42/63)Compressing objects:  68% (43/63)Compressing objects:  69% (44/63)Compressing objects:  71% (45/63)Compressing objects:  73% (46/63)Compressing objects:  74% (47/63)Compressing objects:  76% (48/63)Compressing objects:  77% (49/63)Compressing objects:  79% (50/63)Compressing objects:  80% (51/63)Compressing objects:  82% (52/63)Compressing objects:  84% (53/63)Compressing objects:  85% (54/63)Compressing objects:  87% (55/63)Compressing objects:  88% (56/63)Compressing objects:  90% (57/63)Compressing objects:  92% (58/63)Compressing objects:  93% (59/63)Compressing objects:  95% (60/63)Compressing objects:  96% (61/63)Compressing objects:  98% (62/63)Compressing objects: 100% (63/63)Compressing objects: 100% (63/63), done.
Writing objects:   1% (1/65)Writing objects:   3% (2/65)Writing objects:   4% (3/65)Writing objects:   6% (4/65)Writing objects:   7% (5/65)Writing objects:   9% (6/65)Writing objects:  10% (7/65)Writing objects:  12% (8/65)Writing objects:  13% (9/65)Writing objects:  15% (10/65)Writing objects:  16% (11/65)Writing objects:  23% (15/65)Writing objects:  24% (16/65)Writing objects:  26% (17/65)Writing objects:  32% (21/65)Writing objects:  33% (22/65)Writing objects:  38% (25/65)Writing objects:  40% (26/65)Writing objects:  41% (27/65)Writing objects:  43% (28/65)Writing objects:  44% (29/65)Writing objects:  46% (30/65)Writing objects:  47% (31/65)Writing objects:  49% (32/65)Writing objects:  50% (33/65)Writing objects:  52% (34/65)Writing objects:  53% (35/65)Writing objects:  55% (36/65)Writing objects:  56% (37/65)Writing objects:  58% (38/65)Writing objects:  60% (39/65)Writing objects:  61% (40/65)Writing objects:  66% (43/65)Writing objects:  67% (44/65)Writing objects:  69% (45/65)Writing objects:  70% (46/65)Writing objects:  72% (47/65)Writing objects:  73% (48/65)Writing objects:  76% (50/65)Writing objects:  78% (51/65)Writing objects:  80% (52/65)Writing objects:  81% (53/65)Writing objects:  83% (54/65)Writing objects:  84% (55/65)Writing objects:  86% (56/65)Writing objects:  87% (57/65)Writing objects:  89% (58/65)Writing objects:  90% (59/65)Writing objects:  92% (60/65)Writing objects:  93% (61/65)Writing objects:  95% (62/65)Writing objects:  96% (63/65)Writing objects:  98% (64/65)Writing objects: 100% (65/65)Writing objects: 100% (65/65), 16.89 KiB | 1.69 MiB/s, done.
Total 65 (delta 28), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/28)[Kremote: Resolving deltas:   3% (1/28)[Kremote: Resolving deltas:   7% (2/28)[Kremote: Resolving deltas:  10% (3/28)[Kremote: Resolving deltas:  14% (4/28)[Kremote: Resolving deltas:  17% (5/28)[Kremote: Resolving deltas:  21% (6/28)[Kremote: Resolving deltas:  25% (7/28)[Kremote: Resolving deltas:  28% (8/28)[Kremote: Resolving deltas:  32% (9/28)[Kremote: Resolving deltas:  35% (10/28)[Kremote: Resolving deltas:  39% (11/28)[Kremote: Resolving deltas:  42% (12/28)[Kremote: Resolving deltas:  46% (13/28)[Kremote: Resolving deltas:  50% (14/28)[Kremote: Resolving deltas:  53% (15/28)[Kremote: Resolving deltas:  57% (16/28)[Kremote: Resolving deltas:  60% (17/28)[Kremote: Resolving deltas:  64% (18/28)[Kremote: Resolving deltas:  67% (19/28)[Kremote: Resolving deltas:  71% (20/28)[Kremote: Resolving deltas:  75% (21/28)[Kremote: Resolving deltas:  78% (22/28)[Kremote: Resolving deltas:  82% (23/28)[Kremote: Resolving deltas:  85% (24/28)[Kremote: Resolving deltas:  89% (25/28)[Kremote: Resolving deltas:  92% (26/28)[Kremote: Resolving deltas:  96% (27/28)[Kremote: Resolving deltas: 100% (28/28)[Kremote: Resolving deltas: 100% (28/28), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   726971b39..fe3d387f7  HEAD -> main

Core tests exit: 1; Bitcoin scan exit: 0 (125 = skipped)
CHISEL DEBUG COMPLETE 2026-12-13T23:14:44+00:00

Script done on 2026-12-13 23:14:44+00:00 [COMMAND_EXIT_CODE="0"]
