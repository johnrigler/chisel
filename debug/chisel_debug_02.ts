Script started on 2026-12-10 23:21:10+00:00 [TERM="xterm-256color" TTY="/dev/pts/8" COLUMNS="100" LINES="50"]
bash: mogwai/scripts/libTools.sh: No such file or directory
[?2004hjohn@rigler:~/mnt/chisel/debug$ cd ..
[?2004l[?2004hjohn@rigler:~/mnt/chisel$ cd ..[1Pexitnpx --yes --package=node@24 -c   'python3 ~/mnt/chisel/tools/relocate_js.py --apply'
[?2004l+ git worktree add --detach /tmp/chisel-layout-4jza9dxm/candidate 63068fdfcf0f291fd9cf6e8d1dab4602891458bf
Preparing worktree (detached HEAD 63068fd)
HEAD is now at 63068fd Allow active debug recordings while protecting all staged and other local work
+ node tools/build-driver.mjs
Driver regenerated.
Moved 71 modules; candidate release 2.9.91
+ bash test.sh core
[32m✔ Portal status travels through the existing observer to the top panel as actual text [90m(40.752131ms)[39m[39m
[32m✔ idle changes the activity badge while keeping the last meaningful Portal message [90m(3.146218ms)[39m[39m
[32m✔ Portal errors display their actual reason and background status respects a latched error [90m(2.029943ms)[39m[39m
[32m✔ weekly catalog orders all-currency pages newest first, then optional coin pages [90m(18.868985ms)[39m[39m
[32m✔ weekly catalog rejects malformed paths, counts and out-of-year manifests [90m(0.829899ms)[39m[39m
[32m✔ weekly catalog accepts an empty snapshot but never a false total [90m(0.370861ms)[39m[39m
[32m✔ address evidence combines roles without asserting ownership [90m(1.645666ms)[39m[39m
[32m✔ address facet is case-sensitive and limited to the current ledger [90m(3.215722ms)[39m[39m
[32m✔ application, collection and parent facets isolate same-chain records [90m(8.344734ms)[39m[39m
[32m✔ Bitcom B label preserves original protocol key and address [90m(3.355248ms)[39m[39m
[32m✔ the square covers every height once, from oldest at the top left to newest at the bottom right [90m(2.297156ms)[39m[39m
[32m✔ a visited subset is shaded separately from a fully complete square, partial work and errors [90m(21.964743ms)[39m[39m
[32m✔ reader travel never paints unreported blocks green [90m(1.016491ms)[39m[39m
[32m✔ early and recent readers stay distinct while the historical cursor remains available as saved detail [90m(1.389414ms)[39m[39m
[32m✔ stopped or stale reports cannot make readers appear to be running [90m(0.871145ms)[39m[39m
[32m✔ a live tip extends the whole-ledger denominator without inventing new scanned sections [90m(7.819823ms)[39m[39m
[32m✔ missing or invalid reader positions are not converted to block zero [90m(0.580999ms)[39m[39m
[32m✔ large exports are binned without exceeding JavaScript argument limits [90m(278.835458ms)[39m[39m
[32m✔ Apollo cursors have distinct markers and split when sharing a map cell [90m(0.754514ms)[39m[39m
[32m✔ recent discoveries use unique valid BSV IDs and preserve scanner discovery order [90m(0.651977ms)[39m[39m
[32m✔ the live historical sample preserves coverage, candidate ordering and original data scripts [90m(66.726609ms)[39m[39m
[32m✔ BSV identity stays separate from Bitcoin while duplicate BSV feed rows merge [90m(5.816051ms)[39m[39m
[32m✔ discovery feeds load even when the general mirror succeeds and use their own raw paths [90m(23.536379ms)[39m[39m
[32m✔ preview labels preserve incomplete payloads and partial block coverage [90m(14.80064ms)[39m[39m
[32m✔ BSV records have navigable URLs, note paths and activity identities [90m(5.512376ms)[39m[39m
[32m✔ coverage notes render as text, including provider errors and partial rows [90m(4.261162ms)[39m[39m
[32m✔ the Alice anchor preserves a hash-checked native transaction without adding block coverage [90m(30.541082ms)[39m[39m
[32m✔ coverage describes both cursor directions and saved daemon heartbeat as text [90m(3.934956ms)[39m[39m
[32m✔ external destinations use inscription output and recognized mint application [90m(1.971249ms)[39m[39m
[32m✔ inline image error is copyable and survives rebuilding the expanded record [90m(31.939977ms)[39m[39m
[32m✔ encrypted wrapper preserves exact envelope and summarizes only metadata [90m(133.841296ms)[39m[39m
[32m✔ portal does not insert encrypted raw transaction JSON into the document [90m(6.792206ms)[39m[39m
[32m✔ B files preserve push boundaries, declared metadata and truncated image signatures [90m(9.362956ms)[39m[39m
[32m✔ full output fetch uses the exact network/output and rejects mismatched cached bytes [90m(6.423624ms)[39m[39m
[32m✔ bundled image search finds seven actual B files and keeps chain and block scope [90m(1206.031535ms)[39m[39m
[32m✔ record controls, search results and file buttons retain node identity during refresh [90m(26.58179ms)[39m[39m
[32m✔ loading an image retains its button and image node across record refreshes [90m(5.998517ms)[39m[39m
[32m✔ Zoide transaction exact script prefix and MAP output [90m(5.70862ms)[39m[39m
[32m✔ complete GLB metadata and closing envelope [90m(1.232798ms)[39m[39m
[32m✔ archived parent has correct hash and MAP application [90m(7.89512ms)[39m[39m
[32m✔ BSV thumbnails resize decoded images, retrieve incomplete bytes and revoke source URLs [90m(7.066621ms)[39m[39m
[32m✔ BSV thumbnails participate in collapsed feed rendering and display invalidation [90m(0.945094ms)[39m[39m
[32m✔ persistent thumbnail keys separate BSV networks and cache only small PNG previews [90m(1.582425ms)[39m[39m
[32m✔ the visible thumbnail scheduler reads the persistent cache before hydrating transaction data [90m(0.329295ms)[39m[39m
[32m✔ shared thumbnail inventory is checked before raw recovery and contribution is opt-in [90m(0.227289ms)[39m[39m
[32m✔ Twetch compound post and truncated PNG prefix [90m(7.04133ms)[39m[39m
BSV output roundtrip and Send registry checks passed
[32m✔ tests/bsv-write.test.mjs [90m(780.652661ms)[39m[39m
[32m✔ CertLedger handoff reconstructs the fixed tags and 71-byte ASCII without trusting imported outputs [90m(2.490301ms)[39m[39m
[32m✔ the existing Send artifact loader accepts the CertLedger plan, replaces recipients and leaves signing to review [90m(6.863127ms)[39m[39m
[32m✔ CertLedger review refreshes a changed URL fragment instead of retaining an earlier digest [90m(3.534ms)[39m[39m
[32m✔ the contract factory can load the canonical Chisel artifact from the repository [90m(1.928185ms)[39m[39m
[32m✔ native solc build writes a deterministic, checked, cross-chain artifact [90m(1023.364667ms)[39m[39m
[32m✔ the existing deployment engine accepts that manifest and preserves chain selection [90m(12.084574ms)[39m[39m
[32m✔ Thunderword formatting stays entirely in JavaScript and is round-trip safe [90m(2.075075ms)[39m[39m
[32m✔ composite call supports all sections or any omitted section [90m(0.874776ms)[39m[39m
[32m✔ best-effort allows zero addresses, zero amounts, and deliberate underfunding [90m(0.93036ms)[39m[39m
[32m✔ checked transfers validate recipients and exactly funded native value [90m(0.428137ms)[39m[39m
[32m✔ JavaScript rejects malformed calldata and money fields before wallet interaction [90m(0.50565ms)[39m[39m
[32m✔ adapter emits a reviewed-call payload, never sends or hardcodes a deployment [90m(0.533963ms)[39m[39m
[32m✔ Solidity exposes the optional operations and limits spending to msg.value [90m(7.641723ms)[39m[39m
[32m✔ shared parser uses real OP_RETURN bytes; Node and browser agree [90m(61.129273ms)[39m[39m
[32m✔ thumbnail candidate comes from the BSV media parser [90m(1.342215ms)[39m[39m
[32m✔ Bitcom text uses actual payload rather than protocol fields [90m(2.053683ms)[39m[39m
[32m✔ partial UTF-8 text keeps its valid prefix and does not affect the next file [90m(0.52875ms)[39m[39m
[32m✔ MVC MetaID public payload uses shared decoder and Node parity [90m(60.179373ms)[39m[39m
[32m✔ MVC MetaID 1.0.0 recognizes JSON and JPEG without accepting unknown or encrypted versions [90m(3.437172ms)[39m[39m
[32m✔ Commons SHA-256 handoff preserves complete hash and correct transport [90m(1.667166ms)[39m[39m
[32m✔ input normalization and invalid data rejection [90m(0.846873ms)[39m[39m
[32m✔ closed previews bound prose but retain complete multiline source [90m(3.564146ms)[39m[39m
[32m✔ bare and JSON-carried base64 raster images are recognized without a protocol marker [90m(2.724786ms)[39m[39m
[32m✔ headings collapse whitespace and never exceed 120 characters [90m(1.370713ms)[39m[39m
[32m✔ BLE connection is reused for successive jobs with the verified packet pacing [90m(5.396736ms)[39m[39m
[32m✔ Serial chooser is reused and each job releases its writer and port [90m(2.067126ms)[39m[39m
[32m✔ Serial failure reports accepted bytes, closes cleanly, and never retries [90m(1.477665ms)[39m[39m
[32m✔ overlapping Serial jobs are rejected without opening another writer [90m(1.310525ms)[39m[39m
[32m✔ a print session keeps the visible screen awake and removes its leave guard when finished [90m(1.874277ms)[39m[39m
[32m✔ a wake lock arriving after a print finishes is released instead of leaking [90m(1.633756ms)[39m[39m
[32m✔ wake-lock denial does not reject the print session [90m(1.129288ms)[39m[39m
[32m✔ failed pictures retain their actual resource URL without reporting a JavaScript failure [90m(33.490809ms)[39m[39m
[32m✔ a script resource failure names the asset and remains an error [90m(4.411055ms)[39m[39m
[32m✔ stylesheets remain errors while optional icons and media remain resource warnings [90m(16.28712ms)[39m[39m
[32m✔ real runtime errors retain their source, location and stack [90m(4.245036ms)[39m[39m
[32m✔ opaque runtime errors do not invent a failed script resource [90m(3.589854ms)[39m[39m
[32m✔ failed inline image payloads are not copied into activity or debug output [90m(3.580278ms)[39m[39m
[32m✔ actual messages and stack traces survive export while credentials, query values and key material do not [90m(4.033143ms)[39m[39m
[32m✔ promise rejections retain the reason and stack instead of only the Error type [90m(3.66231ms)[39m[39m
[32m✔ snapshot distinguishes entered and configured ports and Send currency from the Portal account [90m(3.659128ms)[39m[39m
[32m✔ requests to explicit 7799 and 47799 endpoints are preserved and failures record the exact port and status [90m(29.732405ms)[39m[39m
[32m✔ network failures and malformed JSON preserve their actual causes [90m(17.06307ms)[39m[39m
[32m✔ POST failures log request metadata without persisting the posted transaction [90m(4.580476ms)[39m[39m
[32m✔ diagnostics exceptions cannot change successful requests or hide the original failure [90m(8.363067ms)[39m[39m
node:internal/modules/run_main:107
    triggerUncaughtException(
    ^

Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/tmp/chisel-layout-4jza9dxm/candidate/js/vendor/ecash-sdk-4.14.4.js' imported from /tmp/chisel-layout-4jza9dxm/candidate/js/chisel.ecash.js
Did you mean to import "../vendor/ecash-sdk-4.14.4.js"?
[90m    at finalizeResolution (node:internal/modules/esm/resolve:272:11)[39m
[90m    at moduleResolve (node:internal/modules/esm/resolve:879:10)[39m
[90m    at defaultResolve (node:internal/modules/esm/resolve:1006:11)[39m
[90m    at #cachedDefaultResolve (node:internal/modules/esm/loader:705:20)[39m
[90m    at #resolveAndMaybeBlockOnLoaderThread (node:internal/modules/esm/loader:725:38)[39m
[90m    at ModuleLoader.resolveSync (node:internal/modules/esm/loader:763:56)[39m
[90m    at #resolve (node:internal/modules/esm/loader:687:17)[39m
[90m    at ModuleLoader.getOrCreateModuleJob (node:internal/modules/esm/loader:607:35)[39m
[90m    at ModuleJob.syncLink (node:internal/modules/esm/module_job:276:33)[39m
[90m    at ModuleJob.link (node:internal/modules/esm/module_job:381:17)[39m {
  code: [32m'ERR_MODULE_NOT_FOUND'[39m,
  url: [32m'file:///tmp/chisel-layout-4jza9dxm/candidate/js/vendor/ecash-sdk-4.14.4.js'[39m
}

Node.js v24.24.0
[31m✖ tests/ecash-etch.test.mjs [90m(58.426161ms)[39m[39m
[32m✔ deployer-supplied Chisel address is registered separately from Gomez and Jethro [90m(1.442755ms)[39m[39m
[32m✔ Chisel allowlist encodes every supported method with exact native value [90m(3.456827ms)[39m[39m
[32m✔ Chisel rejects invalid payment, log and artifact input before wallet interaction [90m(1.118282ms)[39m[39m
[32m✔ Chisel wallet simulation keeps payment value and sends only after explicit submit [90m(2.789983ms)[39m[39m
[32m✔ Chisel review blocks missing code, wrong chain, and reverted simulation [90m(1.244572ms)[39m[39m
[32m✔ original Gomez transaction inputs recover ASCII and HTML despite generic saved metadata [90m(12.894687ms)[39m[39m
[32m✔ legacy Gomez UTF-8 image repairs to the original 300 by 164 PNG bytes [90m(40.227232ms)[39m[39m
[32m✔ receiver word padding, Unicode and uint256 amounts are preserved without numeric rounding [90m(11.176389ms)[39m[39m
[32m✔ known selectors validate dynamic offsets, lengths and address padding; unknown inputs stay unknown [90m(2.396852ms)[39m[39m
[32m✔ the existing Jethro two-string ABI also decodes without a wallet library in the reader [90m(1.340492ms)[39m[39m
[32m✔ SVG icon seed and plan match exactly [90m(17.805732ms)[39m[39m
[32m✔ EVM factory exposes the SVG preset and after-deployment warning [90m(0.703152ms)[39m[39m
[32m✔ accepts minimal artifact and solc Standard JSON, rejects unlinked bytecode [90m(2.015084ms)[39m[39m
[32m✔ rejects an artifact with a mismatched declared creation hash [90m(11.938685ms)[39m[39m
[32m✔ enforces chain selection, no implicit connect and rejects missing constructor args [90m(2.850236ms)[39m[39m
[32m✔ review does not send; sender and network are revalidated before sending [90m(1.956976ms)[39m[39m
[32m✔ receipt distinguishes pending, failed and mined with exact runtime match [90m(1.664883ms)[39m[39m
[32m✔ switches injected provider with hex chain ID and skips request when already selected [90m(1.229349ms)[39m[39m
[32m✔ handles rejected, unknown, and ineffective chain-switch requests [90m(0.546384ms)[39m[39m
[32m✔ ABI encodes dynamic strings with correct head-relative offsets [90m(0.914655ms)[39m[39m
[32m✔ M64 constructor encodes all eight values and primary/secondary byte arrays [90m(6.681413ms)[39m[39m
[32m✔ constructor validation rejects bad hex, unsigned range and wrong counts before gas estimation [90m(2.509839ms)[39m[39m
[32m✔ supports fixed arrays, nested dynamic tuples, bool, address, signed ints, fixed bytes [90m(0.863249ms)[39m[39m
[32m✔ rejects ABI-encoded initcode beyond EIP-3860 bound [90m(0.616096ms)[39m[39m
[32m✔ runtime comparison honors only Solidity compiler-declared immutable locations [90m(0.525963ms)[39m[39m
[32m✔ Solidity Standard JSON immutableReferences propagate to reviewed artifacts and receipts [90m(1.48609ms)[39m[39m
[32m✔ read-only M64 inspector validates language, counts and snapshot digests without signing [90m(1.474709ms)[39m[39m
[32m✔ WIF network prefix and compression do not change Polygon identity [90m(59.618884ms)[39m[39m
[32m✔ local signer uses only raw signed Polygon bytes and locks on demand [90m(14.459918ms)[39m[39m
[32m✔ broadcast displays upstream RPC error and code without exposing signed bytes [90m(7.342768ms)[39m[39m
[32m✔ Polygon fee floor, manual fee caps, gas limit and reviewed signed values [90m(6.347184ms)[39m[39m
[32m✔ explicit Polygon gas tip rejection is retryable only after negative hash lookup [90m(5.98849ms)[39m[39m
[32m✔ shared key boundary accepts raw and WIF forms with identical EVM identity [90m(4.237857ms)[39m[39m
[32m✔ EVM workbench registers the all-ones recipient on Polygon 137, not Ethereum 1 [90m(1.72261ms)[39m[39m
[32m✔ Portal makes the saved Polygon stream selectable and preserves record identity [90m(0.840211ms)[39m[39m
[32m✔ This change leaves Bitcoin support optional and untouched [90m(0.402878ms)[39m[39m
[32m✔ Polygon workbench uses a bundled ethers UMD script [90m(7.403464ms)[39m[39m
[32m✔ main Send navigation retains the Polygon workbench [90m(4.392411ms)[39m[39m
[32m✔ an explicit Gomez Portal record opens Portal while a bare EVM link opens the workbench [90m(8.476964ms)[39m[39m
[32m✔ both EVM write panels mount using one wallet discovery and separate reviewed calls [90m(12.169299ms)[39m[39m
[32m✔ Gomez owner-only revert displays the error and does not permit a send [90m(5.404869ms)[39m[39m
[32m✔ editing Gomez fields invalidates approved calldata [90m(3.06195ms)[39m[39m
[32m✔ Chisel wallet writer renders, reviews and changes methods without sending [90m(5.244674ms)[39m[39m
[32m✔ Chisel invalid amounts fail before simulation and sending [90m(2.178001ms)[39m[39m
[32m✔ Polygon short-text handoff preloads only public bytes; wallet review remains explicit [90m(3.153556ms)[39m[39m
[32m✔ contract registry separates shared ABI, implementation and deployed Polygon address [90m(1.849063ms)[39m[39m
[32m✔ Jethro calldata retains exact Unicode and never signs or sends in the build stage [90m(1.592358ms)[39m[39m
[32m✔ Gomez registry encodes four address/uint256 pairs with exact, decimal-string amounts [90m(1.528736ms)[39m[39m
[32m✔ Gomez rejects malformed input before wallet interaction [90m(0.772323ms)[39m[39m
[32m✔ wallet connect, simulation and gas review never send a transaction [90m(1.66855ms)[39m[39m
[32m✔ Gomez wallet review simulates tell, checks code, and sends only approved calldata [90m(3.340157ms)[39m[39m
[32m✔ Gomez owner-only revert, wrong chain, missing code and stale review prevent sends [90m(1.115057ms)[39m[39m
[32m✔ wrong chain, no bytecode, and simulation failure all stop before send [90m(0.635163ms)[39m[39m
[32m✔ only exact previously reviewed calldata can be sent; a send cannot be replayed [90m(0.738125ms)[39m[39m
[32m✔ account changes, chain changes, code changes, and invalidation block stale submission [90m(0.887879ms)[39m[39m
[32m✔ an input or wallet change during asynchronous review cannot reactivate a stale send [90m(6.232647ms)[39m[39m
[32m✔ transaction receipt distinguishes pending, confirmed, and reverted execution [90m(0.700409ms)[39m[39m
[32m✔ EVM workbench includes the writer scripts and explicit review and send controls [90m(2.014817ms)[39m[39m
[32m✔ identical Polygon intent cannot be resent through a fresh writer and review [90m(1.1291ms)[39m[39m
[32m✔ ambiguous wallet outcome stays blocked on new review [90m(0.706201ms)[39m[39m
[32m✔ unloaded identity leaves the Send currency unchanged [90m(9.198172ms)[39m[39m
[32m✔ loaded Litecoin identity shows LTC instead of unrelated RVN [90m(3.277813ms)[39m[39m
[32m✔ loaded identity network is displayed in every Chisel mode [90m(2.868123ms)[39m[39m
[32m✔ account-only network choice labels the header without changing its selected chain [90m(2.015724ms)[39m[39m
[32m✔ Polygon Send displays POL even when Portal has a loaded LTC account [90m(2.02762ms)[39m[39m
[32m✔ same Chisel key produces known Bitcoin address and legacy Litecoin address [90m(111.333626ms)[39m[39m
[32m✔ format change updates the public output with the same key [90m(37.495623ms)[39m[39m
[32m✔ standard 24-word phrase recovers; invalid phrase rejects [90m(21.765383ms)[39m[39m
[32m✔ production Noble transaction and identity signing preserve known-good bytes without legacy signing [90m(96.121679ms)[39m[39m
[32m✔ high-S signature twins, invalid keys, altered payloads and malformed signatures are rejected [90m(3.474035ms)[39m[39m
[32m✔ canonical signing rejects exotic objects, getters, cycles, sparse arrays, hidden and unsupported values [90m(4.633878ms)[39m[39m
[32m✔ artifact signing snapshots JSON before awaiting cryptography [90m(6.944936ms)[39m[39m
[32m✔ Noble signs all 253 inputs with canonical CompactSize and locally verifiable signatures [90m(2101.909136ms)[39m[39m
[32m✔ a missing Noble vendor cannot silently fall back to legacy signing [90m(8.144878ms)[39m[39m
[32m✔ arrival, selection, engagement and comment are separate dated documents in reverse server order [90m(26.614282ms)[39m[39m
[32m✔ an unavailable API retains an exportable outbox across reload and never fabricates server confirmation [90m(1.355934ms)[39m[39m
[32m✔ retry after a lost write response reuses the same ID and creates no duplicate comment [90m(0.874805ms)[39m[39m
[32m✔ a busy shared history pages backward while preserving older entries when newer activity arrives [90m(33.777952ms)[39m[39m
[32m✔ catching up more than one page of new visitors does not skip the gap between the old and new heads [90m(29.443946ms)[39m[39m
[32m✔ comments are scoped by currency, transaction, EVM source and chain [90m(5.495979ms)[39m[39m
[32m✔ an authenticated comment signs its exact text, date and record, and binds the signature to a Litecoin identity [90m(95.981308ms)[39m[39m
[32m✔ an available identity cannot silently fall back to an unsigned comment if signing fails [90m(1.529332ms)[39m[39m
[32m✔ the scoped signer refuses non-comment payloads and a changed identity during signing [90m(5.876035ms)[39m[39m
[32m✔ pausing activity still allows explicit comments and clearing local data erases unsent entries [90m(1.513905ms)[39m[39m
[32m✔ changing API endpoints never sends a previous endpoint's pending history to the new server [90m(0.676211ms)[39m[39m
[32m✔ history schema excludes arbitrary fields and private or credential-bearing record sources [90m(0.985338ms)[39m[39m
[32m✔ Viewing now starts collapsed and the one-line summary follows the latest activity [90m(20.426065ms)[39m[39m
[32m✔ Viewing now links its dated synopsis back to the selected record and polls the shared API [90m(3.387441ms)[39m[39m
[32m✔ background interaction updates preserve a comment draft, focus and caret [90m(3.321277ms)[39m[39m
[32m✔ posting two comments appends both texts and dates instead of replacing the first comment or record note [90m(4.654916ms)[39m[39m
[32m✔ unsigned comments render literal text and a failed signer leaves the comment draft intact [90m(4.886798ms)[39m[39m
[32m✔ a verified signed comment shows its Litecoin author and exports the exact signature footer [90m(77.554992ms)[39m[39m
[32m✔ an unavailable API keeps a posted comment locally, marks it pending, and reports the missing shared service [90m(3.600893ms)[39m[39m
[32m✔ an unavailable comment API is not presented as an empty confirmed comment history [90m(1.979767ms)[39m[39m
[32m✔ the published synthetic signed-comment vector verifies with the production Noble backend [90m(4.828172ms)[39m[39m
[32m✔ the actual Portal history descriptor uses lossless binary text and includes only demonstrably shared notes [90m(3.264529ms)[39m[39m
[32m✔ Polygon Chisel and Thunderword records have valid distinct comment identities [90m(0.409846ms)[39m[39m
[32m✔ root JavaScript modules stay under js; service worker retains root scope [90m(6.426064ms)[39m[39m
[32m✔ Keeper uses local Noble while preserving the known DER signature and public key [90m(72.742724ms)[39m[39m
[32m✔ portal rejects executable links at rendering time and removes stale hrefs [90m(12.23041ms)[39m[39m
[32m✔ portal anchor writes use checked links or a locally generated download Blob [90m(5.20387ms)[39m[39m
[32m✔ CSP authorizes the exact inline scripts and limits script and object execution [90m(1.268784ms)[39m[39m
[32m✔ main page script assets exist and load Noble before identity and Send [90m(17.79763ms)[39m[39m
[32m✔ vendored QR libraries initialize with dynamic string compilation disabled [90m(29.878942ms)[39m[39m
[32m✔ the bare Chisel URL boots straight into Portal without adding a mode query [90m(1.36634ms)[39m[39m
[32m✔ About is a first-class tab with its own panel [90m(0.512242ms)[39m[39m
[32m✔ old Start links now lead to About while Examples and Tools remain accessible [90m(0.583132ms)[39m[39m
[32m✔ About explains current work, the author, and a public contact route [90m(0.35444ms)[39m[39m
[32m✔ one private key gives known P2PKH addresses on four explicit networks [90m(41.479249ms)[39m[39m
[32m✔ WIF conversion preserves the scalar and uncompressed public-key choice across networks [90m(16.285743ms)[39m[39m
[32m✔ invalid scalar, checksum errors and wrong-network addresses fail before requests [90m(12.328075ms)[39m[39m
[32m✔ same testnet address queries separate BTC and BSV providers and includes pending spending [90m(37.854239ms)[39m[39m
[32m✔ provider failure or malformed balance is never reported as a zero balance [90m(70.813051ms)[39m[39m
[32m✔ raw transaction lookup checks the requested TXID against independently hashed bytes [90m(7.397384ms)[39m[39m
[32m✔ a late balance response from a previous network cannot replace the active view [90m(2.597522ms)[39m[39m
[32m✔ public identity events preserve compression without exposing WIF or private key [90m(22.506477ms)[39m[39m
[32m✔ testnet funding and network choice are available in the static app and external driver [90m(20.09165ms)[39m[39m
[32m✔ Polygon hex, foreign WIF and native WIF converge on one Bitcoin identity locally [90m(22.587482ms)[39m[39m
[32m✔ real trapezoid bytes reconstruct the documented function from binary and ASCII-hex roots [90m(6.617546ms)[39m[39m
[32m✔ function descriptors and display formatting preserve executable source and strings [90m(4.592288ms)[39m[39m
[32m✔ note UI reconstructs without running, draws only after Run and restores completed output [90m(6.78346ms)[39m[39m
[32m✔ runner starts only for parent requests, bounds work and ignores late results from replaced jobs [90m(2.380125ms)[39m[39m
[32m✔ actual worker executes the reconstructed trapezoid and returns canvas pixels or a function error [90m(2.749367ms)[39m[39m
[32m✔ short Polygon share contains exact UTF-8 bytes and only public text [90m(8.342961ms)[39m[39m
[32m✔ decode Chisel logRecord calldata and reject truncation [90m(3.462238ms)[39m[39m
[32m✔ decode execute with one payment plus log [90m(2.653715ms)[39m[39m
[32m✔ MetaMask route retains only public draft and wallet preference [90m(2.464588ms)[39m[39m
[32m✔ annual archive registry is explicit and complete [90m(3.208213ms)[39m[39m
[32m✔ selected archives load on demand, share pending requests and refresh explicitly [90m(2.41445ms)[39m[39m
[32m✔ a failed archive load can be retried [90m(1.969104ms)[39m[39m
[32m✔ weekly archive loads one bounded catalog and falls back when invalid [90m(2.041361ms)[39m[39m
[32m✔ a repeated multi-currency catalog reuses its index and all inventories without fetching transaction bodies [90m(10.898416ms)[39m[39m
[32m✔ simultaneous manifest/index reads and repeated transaction reads share their pending fetches [90m(5.061264ms)[39m[39m
[32m✔ catalogs revalidate after five minutes and explicit refresh bypasses fresh cached content [90m(2.560695ms)[39m[39m
[32m✔ transaction files survive transient failures with bounded stale reuse and a retry pause [90m(2.875604ms)[39m[39m
[32m✔ fresh cached files stay readable offline without claiming a new live ledger observation [90m(2.007016ms)[39m[39m
[32m✔ invalid JSON, mismatched identities and hard HTTP failures cannot hide behind stale cache entries [90m(6.995076ms)[39m[39m
[32m✔ chain identities stay distinct and credential-bearing URLs are never persisted [90m(2.224257ms)[39m[39m
[32m✔ storage limits evict least recently used files, account for UTF-8 bytes and skip oversized payloads [90m(1.565174ms)[39m[39m
[32m✔ clearing catalogs preserves transaction files and fences late downloads from an older generation [90m(1.301788ms)[39m[39m
[32m✔ thumbnail entries share bounded storage and are removed by the cache clear control [90m(1.546258ms)[39m[39m
[32m✔ full hex and actual Twetch URL only [90m(3.273322ms)[39m[39m
[32m✔ static first, then BSV provider only on miss [90m(2.542256ms)[39m[39m
[32m✔ a date lookup completing after reset cannot clear the new load pending flag [90m(1.764176ms)[39m[39m
[32m✔ visible ledger data returns before a slow FileProxy save completes [90m(1.09808ms)[39m[39m
[32m✔ Esplora incoming and outgoing amounts are per-address net, not all outputs [90m(0.876468ms)[39m[39m
[32m✔ Bitcoin Core decimal LTC amounts convert to integer satoshis [90m(0.291739ms)[39m[39m
[32m✔ unknown addresses, missing values and unsafe numbers do not invent a net [90m(0.245405ms)[39m[39m
[32m✔ fees are derived only when all input and output values are present [90m(0.284111ms)[39m[39m
[32m✔ non-Litecoin transactions do not get LTC satoshi interpretations [90m(0.173102ms)[39m[39m
[32m✔ silent background hydration does not trigger the blocking transaction spinner [90m(0.83098ms)[39m[39m
[32m✔ BlockCypher outputs and previous output_value supply a visible amount [90m(0.28913ms)[39m[39m
[32m✔ Insight normalization aliases do not turn decimal LTC into satoshi integers [90m(0.338275ms)[39m[39m
[32m✔ BlockCypher transactions are treated as full UTXO rows [90m(0.906205ms)[39m[39m
[32m✔ expanded Litecoin view renders two transaction-flow tables while retaining raw JSON [90m(0.666399ms)[39m[39m
[32m✔ transaction-flow output targets label zero-value scripts [90m(1.134617ms)[39m[39m
[32m✔ base58 LTC addresses use exact case for per-address net calculations [90m(0.196885ms)[39m[39m
[32m✔ coinbase and OP_RETURN rows remain visible with sensible labels [90m(1.878529ms)[39m[39m
[32m✔ expanded Litecoin view keeps ledger flow ahead of supporting artifacts after the leading media preview [90m(0.597287ms)[39m[39m
[32m✔ Blockchair is a mainnet verification option without becoming a JSON API [90m(11.458252ms)[39m[39m
[32m✔ BlockCypher history follows every before cursor and reads confirmation timestamps [90m(34.342984ms)[39m[39m
[32m✔ Esplora failover pages all confirmed history after the first 25 while retaining mempool rows [90m(6.208421ms)[39m[39m
[32m✔ an unavailable older page preserves new rows and is retried instead of claiming complete history [90m(37.868451ms)[39m[39m
[32m✔ repeated pages terminate with a partial-history warning instead of an infinite loop [90m(4.741555ms)[39m[39m
[32m✔ new transactions stream into Portal before older pages finish, with pending first and no duplicate rows [90m(15.975046ms)[39m[39m
[32m✔ a FileProxy record is navy until ledger history confirms the same transaction [90m(8.13449ms)[39m[39m
[32m✔ only a complete history permits refresh to stop at a previously known confirmed transaction [90m(12.60501ms)[39m[39m
[32m✔ retrying an older page first catches up with new pages before resuming the previously covered history [90m(11.228401ms)[39m[39m
[32m✔ the configured two-minute timer runs the live refresh and can be disabled [90m(11.37925ms)[39m[39m
[32m✔ saved account history restores immediately offline with its own address and cannot overwrite fresher live rows [90m(15.734626ms)[39m[39m
[32m✔ recent decoded text and media survive a reset, a sparse index refresh and a new page load [90m(11.414751ms)[39m[39m
[32m✔ FileProxy background reads hydrate the visible recent page before older records in index order [90m(8.859259ms)[39m[39m
[32m✔ a hung Python API times out once, then catalog and transaction reads use static HTTP [90m(15.077705ms)[39m[39m
[32m✔ the pasted HTTP directory remains unchanged and works without any Python or ledger request [90m(7.815055ms)[39m[39m
[32m✔ static HTTP hydration fills the visible recent records before older history [90m(15.69732ms)[39m[39m
[32m✔ recent presentation cache stays bounded and excludes unrelated summary fields [90m(11.784243ms)[39m[39m
[32m✔ a slow transaction read finishing after reset cannot repopulate the cleared stream [90m(11.254633ms)[39m[39m
[32m✔ refresh is throttled on return, skips hidden/other-mode pages, and suppresses overlapping requests [90m(7.381928ms)[39m[39m
[32m✔ a new confirmed ledger read retains reviewed media and supplies the sent row's final timestamp [90m(5.852132ms)[39m[39m
[32m✔ clearing the Portal word search preserves identity and source selection [90m(3.131333ms)[39m[39m
[32m✔ direct Polygon calldata supplies the title without FileProxy [90m(6.311802ms)[39m[39m
[32m✔ evm multiline bytes use a literal pre and are not classified as YAML [90m(2.24286ms)[39m[39m
[32m✔ litecoin multiline bytes use a literal pre and are not classified as YAML [90m(0.488712ms)[39m[39m
[32m✔ digibyte multiline bytes use a literal pre and are not classified as YAML [90m(0.229369ms)[39m[39m
[32m✔ bsv multiline bytes use a literal pre and are not classified as YAML [90m(0.279138ms)[39m[39m
[32m✔ ravencoin multiline bytes use a literal pre and are not classified as YAML [90m(0.196445ms)[39m[39m
[32m✔ multiline disclosure does not replace or truncate the stored pre [90m(0.415804ms)[39m[39m
[32m✔ legacy category, note and fix migrate into one blob without losing text or duplicating it [90m(1.253205ms)[39m[39m
[32m✔ metadata is an optional bounded JSON object and supports notes without text [90m(0.862251ms)[39m[39m
[32m✔ note files use chain/TXID identity and separate EVM source views and networks [90m(1.048893ms)[39m[39m
[32m✔ a note from another transaction or format cannot attach to this record [90m(0.539792ms)[39m[39m
[32m✔ the published trapezoid note identifies the real first chunk and both continuation records [90m(5.85326ms)[39m[39m
[32m✔ an extra upward swipe at the list bottom advances exactly once and reveals the first new record [90m(4.655826ms)[39m[39m
[32m✔ ordinary scrolling to the bottom needs a separate swipe before changing page [90m(1.528727ms)[39m[39m
[32m✔ short, downward and horizontal gestures do not change pages [90m(4.105432ms)[39m[39m
[32m✔ nested readers, editable fields, multitouch and cancelled touches retain native behavior [90m(7.138878ms)[39m[39m
[32m✔ the last or only page, other modes and open records never paginate by swiping [90m(4.323747ms)[39m[39m
[32m✔ a view change during a touch cancels the pending page turn [90m(3.96229ms)[39m[39m
[32m✔ mobile results can turn once the pager is visible without scrolling through settings [90m(2.34772ms)[39m[39m
[32m✔ the document bottom also works below the results, but not inside an unfinished desktop list [90m(1.973692ms)[39m[39m
[32m✔ fractional scroll positions are accepted at the boundary and downward top swipes return one page [90m(2.42555ms)[39m[39m
[32m✔ the screenshot transaction is 80 binary bytes, preserved exactly as HEX and Base64 [90m(3.240205ms)[39m[39m
[32m✔ ASCII, Unicode and Base64 text retain their literal bytes and text [90m(1.933796ms)[39m[39m
[32m✔ control bytes and invalid UTF-8 never become replacement-character text [90m(0.651232ms)[39m[39m
[32m✔ push lengths, multiple pushes and truncated scripts preserve boundaries without inventing data [90m(0.773054ms)[39m[39m
[32m✔ Base64 conversion round-trips every byte value without browser or Node-specific encoders [90m(43.503905ms)[39m[39m
[32m✔ BSV OP_FALSE OP_RETURN keeps the original script and recognizes provider truncation [90m(0.773787ms)[39m[39m
[32m✔ public receipt is reconstructed from the sent bytes and keeps only matching reviewed metadata [90m(9.718037ms)[39m[39m
[32m✔ broadcast immediately emits a pending record before any ledger read and duplicate acceptance reuses its TXID [90m(4.341535ms)[39m[39m
[32m✔ not-found, mismatched bytes and a TXID-only response stay pending and schedule another live read [90m(7.112509ms)[39m[39m
[32m✔ an independent exact byte read changes the existing record to seen, without claiming a block confirmation [90m(2.880754ms)[39m[39m
[32m✔ overlapping retries never launch a second read for the same transaction [90m(3.001774ms)[39m[39m
[32m✔ a timeout retains the in-flight reader so a retry cannot multiply hanging network requests [90m(2.923593ms)[39m[39m
[32m✔ reload restores the public receipt as pending and ignores a persisted seen claim [90m(4.90056ms)[39m[39m
[32m✔ mainnet and testnet receipts never share the same chain key or output address prefix [90m(2.910249ms)[39m[39m
[32m✔ one read budget bounds transactions and notes while reserving a slot for an opened record [90m(7.053649ms)[39m[39m
[32m✔ a second consumer promotes and shares the queued transaction instead of starting another read [90m(1.248444ms)[39m[39m
[32m✔ visible work precedes history and newer history precedes older records [90m(1.004641ms)[39m[39m
[32m✔ changing pages reprioritizes pending owners without recreating their requests [90m(1.980816ms)[39m[39m
[32m✔ reset cancels obsolete callers and their queued work without freeing active network slots early [90m(1.05883ms)[39m[39m
[32m✔ replaced row owners cannot inherit or complete one another's request [90m(0.834105ms)[39m[39m
[32m✔ a failed read releases its slot and permits an explicit retry of the same key [90m(1.030421ms)[39m[39m
[32m✔ record URLs preserve the app/IPFS path, identify currency and source, and exclude unrelated state [90m(32.774135ms)[39m[39m
[32m✔ compact Base58 links round-trip full hashes and fit an 80-byte Pages payload [90m(6.607802ms)[39m[39m
[32m✔ unqualified fragment displays every matching record rather than selecting one currency [90m(7.575237ms)[39m[39m
[32m✔ shared links exclude API credentials, private hosts and token-bearing source URLs [90m(4.377602ms)[39m[39m
[32m✔ open and Back preserve the existing list nodes, page, filter, expansion and scroll with no network reads [90m(59.522998ms)[39m[39m
[32m✔ a fresh record URL reads its direct JSON source without an index, Python or ledger request [90m(16.461711ms)[39m[39m
[32m✔ returning while a record is loading prevents a late completion from reopening the page [90m(11.079409ms)[39m[39m
[32m✔ opening a record already loading in the background shares its pending read [90m(11.813114ms)[39m[39m
[32m✔ a visible date lookup and record expansion share one transaction request [90m(16.99973ms)[39m[39m
[32m✔ opening a queued record uses reserved capacity and shares the background transaction read [90m(23.942412ms)[39m[39m
[32m✔ reset drops queued reads and old completions cannot detach the new read for the same transaction [90m(22.116616ms)[39m[39m
[32m✔ JSON download contains the public transaction and lossless payloads without identity or receipt state [90m(29.788481ms)[39m[39m
[32m✔ FileProxy notes round-trip across browsers and export without rewriting transaction data [90m(15.728464ms)[39m[39m
[32m✔ ordinary HTTP notes load when Python is unavailable and newer browser notes survive older mirrors [90m(5.162885ms)[39m[39m
[32m✔ a concurrently edited shared note is detected before writing and the draft remains intact [90m(4.949111ms)[39m[39m
[32m✔ a failed FileProxy save preserves both the previous note and the unsent draft [90m(4.518884ms)[39m[39m
[32m✔ the two-field editor retains an active draft during background rendering and rejects invalid metadata [90m(12.125905ms)[39m[39m
[32m✔ media JSON has a compact feed entry and a sourced format card instead of dumping presentation fields [90m(21.155913ms)[39m[39m
[32m✔ HTML presentation gets an inert source entry and does not become record-page prose or executable markup [90m(19.144937ms)[39m[39m
[32m✔ cached structured summaries are compact before hydration and plain UTF-8 prose remains unchanged [90m(6.747793ms)[39m[39m
[32m✔ BSV_SECTION_1 is named from its observed shape and its format tag filters the loaded catalog [90m(10.056692ms)[39m[39m
[32m✔ an unrelated history update preserves mounted rows, an open editor, caret, payload control and disclosure [90m(16.256276ms)[39m[39m
[32m✔ unverified saved rows are navy; ledger-observed rows become black without replacing the row [90m(14.620394ms)[39m[39m
[32m✔ direct record pages use the same navy-to-black ledger display rule [90m(9.514957ms)[39m[39m
[32m✔ a changed transaction updates its own date, ledger state and amounts without replacing its editor [90m(17.439683ms)[39m[39m
[32m✔ shared note updates retain the dirty editor and its live save handler while refreshing displayed text [90m(15.399352ms)[39m[39m
[32m✔ a running note function keeps its iframe, canvas and pending execution across its own record updates [90m(24.617546ms)[39m[39m
[32m✔ a changed function disposes its old runtime but keeps the open editor and row [90m(14.196387ms)[39m[39m
[32m✔ record-page background changes retain the running function and its existing note controls [90m(13.725742ms)[39m[39m
[32m✔ keyed ordering preserves a focused row while inserting, sorting and removing its siblings [90m(4.422853ms)[39m[39m
[32m✔ keyed rendering keeps the visible scroll anchor after a new transaction is inserted above it [90m(3.762496ms)[39m[39m
[32m✔ same-source thumbnails and the expanded media image remain mounted when the record text changes [90m(18.727099ms)[39m[39m
[32m✔ pagination reuses focused page controls and disposes only the rows leaving the visible page [90m(18.377808ms)[39m[39m
[32m✔ resetting a stream with the same transaction ID creates a fresh view and disposes the old function [90m(14.011111ms)[39m[39m
[32m✔ a static image that reached its fallback source is retained when its logical source list is unchanged [90m(3.742778ms)[39m[39m
[32m✔ twelve BSV transactions are labelled as one page with disabled navigation [90m(11.955135ms)[39m[39m
[32m✔ filtered BSV navigation advances and returns across refreshed page buttons [90m(49.206967ms)[39m[39m
[32m✔ an unrelated EVM catalog refresh preserves the current BSV page [90m(30.322968ms)[39m[39m
[32m✔ Chisel and Thunderword qualified URLs and Facebook shares retain their source and chain [90m(4.100283ms)[39m[39m
[32m✔ raw BSV JSON downloads locally without FileProxy or any network request [90m(4.092521ms)[39m[39m
[32m✔ shared media renderer omits empty thumbnails and removes failed images without losing URLs [90m(6.218863ms)[39m[39m
[32m✔ record header opens except nested controls, modified clicks and text selection [90m(1.380182ms)[39m[39m
[32m✔ Gomez decoded titles, text and receiver words survive generic catalog refreshes [90m(3.258826ms)[39m[39m
[32m✔ 2.8.18 parity: receipt, sparse cache, live ledger and later observation update merge into one row [90m(2.832718ms)[39m[39m
[32m✔ 2.8.18 parity: chain and EVM source identities remain distinct [90m(1.363731ms)[39m[39m
[32m✔ 2.8.18 parity: index times and rich media survive sparse refreshes without a publication [90m(1.042587ms)[39m[39m
[32m✔ 2.8.18 parity: invalid transaction identity is ignored [90m(0.29779ms)[39m[39m
[32m✔ FileProxy records remain navy until an actual ledger read confirms them [90m(0.609903ms)[39m[39m
[32m✔ an ordinary cached row without publication has no ledger-authoritative color [90m(0.24815ms)[39m[39m
[32m✔ the public state object remains writable and the store resets only its record fields [90m(0.509021ms)[39m[39m
[32m✔ recent display snapshots preserve the existing cache schema without storing receipt authority [90m(1.420583ms)[39m[39m
[32m✔ the caller controls snapshot priority and reset retains an in-memory snapshot without a write [90m(2.957894ms)[39m[39m
[32m✔ unavailable or malformed storage does not prevent reading records and failed saves keep the prior snapshot [90m(0.83582ms)[39m[39m
[32m✔ the browser entry loads the store before Portal with relative script paths [90m(11.079991ms)[39m[39m
[32m✔ generic Mogwai and Chisel titles cannot replace ledger text [90m(0.469744ms)[39m[39m
[32m✔ existing November 15 NCS record decodes name from output address and digest from OP_RETURN [90m(3.296235ms)[39m[39m
[32m✔ sha256-prefixed ASCII OP_RETURN is still accepted without changing the original bytes [90m(0.72337ms)[39m[39m
[32m✔ another transaction to same named address can carry an ordinary URL [90m(0.479129ms)[39m[39m
[32m✔ ignore unrelated outputs, malformed text and binary that is not 64 ASCII hex [90m(0.712462ms)[39m[39m
[32m✔ Viewing now ignores Arrived and opens the selected Portal record [90m(30.190722ms)[39m[39m
[32m✔ Duplicate events collapse by ledger record and show a popularity count [90m(2.414788ms)[39m[39m
[32m✔ Latest selected record survives reload with its ledger identity [90m(2.64172ms)[39m[39m
[32m✔ Legacy title-only cache can resolve a matching selection before opening [90m(1.470352ms)[39m[39m
[32m✔ No selected record displays a neutral non-clickable state [90m(1.196056ms)[39m[39m
[32m✔ Compact Portal links and release cache keys are current [90m(1.080237ms)[39m[39m
[32m✔ preserve YAML source: "--- register hashtag x.com\n- aaa\n- afdfsdfsd\n" [90m(1.605677ms)[39m[39m
[32m✔ preserve YAML source: " \r\n--- register # x.com\r\n  - aaa  \r\n\r\n    - b\r\n" [90m(0.356098ms)[39m[39m
[32m✔ preserve YAML source: "Intro\n---\nkey: value\nnested:\n  child: a\n...\nOutro" [90m(0.142693ms)[39m[39m
[32m✔ preserve YAML source: "key: value\nother: value\n" [90m(0.334362ms)[39m[39m
[32m✔ preserve YAML source: "normal prose\nanother sentence" [90m(0.151012ms)[39m[39m
[32m✔ preserve YAML source: "---" [90m(0.111523ms)[39m[39m
[32m✔ preserve YAML source: "--- register # x.com\n  - <script>alert(1)</script>" [90m(0.12499ms)[39m[39m
[32m✔ YAML renderer uses original text, not markup or normalization [90m(0.557458ms)[39m[39m
[32m✔ only URL substrings become anchors; YAML text stays identical [90m(3.705567ms)[39m[39m
[32m✔ record titles, media cards and thumbnails are not external anchors [90m(1.188861ms)[39m[39m
[32m✔ stream and expanded records share the same real pre enclosure [90m(1.784201ms)[39m[39m
[32m✔ YAML source selection prefers original text and rejects flattened summaries [90m(4.161079ms)[39m[39m
[32m✔ YAML stream bypasses the clamped title class [90m(0.40463ms)[39m[39m
[32m✔ record search results use the shared renderer and a separate navigation anchor [90m(7.590364ms)[39m[39m
[32m✔ shared renderer keeps the complete original text mounted during disclosure [90m(2.938723ms)[39m[39m
[32m✔ YAML uses one CSS presentation and leads the expanded record page [90m(1.603811ms)[39m[39m
[32m✔ UTXO reads advance in configured order after HTTP/JSON failures and stop at success [90m(53.189297ms)[39m[39m
[32m✔ a stalled first provider is aborted and the coin GUI bridge automatically uses the next [90m(10.409303ms)[39m[39m
[32m✔ unknown providers, wrong networks, missing methods, and invalid UTXO payloads fall through [90m(4.034548ms)[39m[39m
[32m✔ an empty but valid UTXO list is a successful result, and explicit cross-checks still query every provider [90m(3.496677ms)[39m[39m
[32m✔ transaction lookups skip failed/stalled providers and return immediately on success [90m(7.008292ms)[39m[39m
[32m✔ broadcast failures try the next provider with exactly the same signed bytes [90m(3.569904ms)[39m[39m
[32m✔ a broadcast timeout advances to the next provider and passes cancellation to native fetch [90m(4.414144ms)[39m[39m
[32m✔ broadcast stops at first acceptance; total failure retains each attempt and uncertain outcome [90m(5.572591ms)[39m[39m
[32m✔ explicit caller cancellation stops the list instead of starting another provider [90m(4.299976ms)[39m[39m
[32m✔ Blockchair can supply normalized UTXOs and accept the same raw transaction as a final fallback [90m(5.70204ms)[39m[39m
[32m✔ Blockchair truncation and malformed acceptance responses are failures, not successful fallbacks [90m(4.588918ms)[39m[39m
[32m✔ raw previous-transaction lookups reject wrong hashes and fall through to verified bytes [90m(16.967916ms)[39m[39m
[32m✔ BlockCypher and Blockchair raw adapters preserve the configured provider order [90m(7.026528ms)[39m[39m
[32m✔ normal scanner start requests the rear camera instead of camera zero [90m(1.5177ms)[39m[39m
[32m✔ scanner handoff carries the public address and returns to Etch [90m(0.606133ms)[39m[39m
[32m✔ Etch exposes the derived address and an explicit thunderword search [90m(0.772434ms)[39m[39m
[32m✔ Etch loads its local QR library before the app, regardless of cache revision [90m(5.182878ms)[39m[39m
[32m✔ scanner handoff refreshes an already-current personal stream [90m(6.359571ms)[39m[39m
[32m✔ manual search refreshes an already-current personal stream [90m(3.260075ms)[39m[39m
[32m✔ restoring the same personal stream can skip a redundant network load [90m(2.982074ms)[39m[39m
[32m✔ empty handoffs do nothing and explorer failures reach the status message [90m(3.735162ms)[39m[39m
[32m✔ public QR renders only the receiving address, with phone-sized dimensions and medium correction [90m(2.021087ms)[39m[39m
[32m✔ an empty address or QR rendering failure reports an error without leaving a blank dialog open [90m(3.200433ms)[39m[39m
[32m✔ hosted Recast files match the recorded Mogwai distribution [90m(10.004108ms)[39m[39m
[32m✔ Recast runtime assets are self-contained and the tool is linked from Chisel [90m(4.694205ms)[39m[39m
[32m✔ SRT imports as independent phrase-level transcript with exact timestamps [90m(2.660969ms)[39m[39m
[32m✔ WebVTT settings and markup are stripped, no markup execution [90m(0.426705ms)[39m[39m
[32m✔ word timestamp JSON retains word-by-word timing and offset [90m(0.720246ms)[39m[39m
[32m✔ projects preserve transcripts, separate from 100 layout cue limit [90m(0.741211ms)[39m[39m
[32m✔ malformed and untimed captions are rejected [90m(0.798335ms)[39m[39m
[32m✔ Gomez ascii recovers meaningful presentation in closed and expanded records [90m(25.690511ms)[39m[39m
[32m✔ Gomez html recovers meaningful presentation in closed and expanded records [90m(16.218817ms)[39m[39m
[32m✔ Gomez legacy-image recovers meaningful presentation in closed and expanded records [90m(66.535443ms)[39m[39m
[32m✔ decoded image tags produce actual thumbnails without executing HTML handlers [90m(2.573982ms)[39m[39m
[32m✔ BlockCypher OP_RETURN script text appears in closed records even with a generic saved title [90m(32.345251ms)[39m[39m
[32m✔ all decoded OP_RETURN outputs remain visible as literal text beside media metadata [90m(7.466677ms)[39m[39m
[32m✔ cached OP_RETURN notes display in full before raw data loads without repeating the title [90m(2.887913ms)[39m[39m
[32m✔ BSV payload URLs are clickable while Markdown punctuation and HTML remain literal text [90m(3.692402ms)[39m[39m
[32m✔ binary OP_RETURN has a lossless encoding selector and no corrupted text in either view [90m(27.624639ms)[39m[39m
[32m✔ saved asset pictures use ordinary HTTP paths in closed and expanded records [90m(5.500374ms)[39m[39m
[32m✔ transaction-note metadata supplies the same media description and picture to both views [90m(4.961274ms)[39m[39m
[32m✔ rich record parsing binds metadata to the exact shared text and rejects malformed or oversized records [90m(1.411558ms)[39m[39m
[32m✔ ledger preview uses form values and exact outgoing bytes, while imported metadata supplies display fields only [90m(1.165606ms)[39m[39m
[32m✔ editing text or switching to HEX removes the previous record's title, picture and metadata [90m(0.829848ms)[39m[39m
[32m✔ preview matches Send normalization and rejects conflicting or invalid payload fields [90m(0.790849ms)[39m[39m
[32m✔ unsafe media links are inert and invalid metadata cannot break the working text draft [90m(0.719215ms)[39m[39m
[32m✔ the actual Portal renderer shows one image and full metadata, expands independently, and never inserts the draft into its live stream [90m(5.6027ms)[39m[39m
[32m✔ a sent record changes ledger color without changing visible content or layout, and survives refresh [90m(22.156573ms)[39m[39m
[32m✔ a fetched ledger result replaces the submitted data in the same row and later receipt updates retain it [90m(7.428567ms)[39m[39m
[32m✔ cached and submitted UTXO copies share chain/TXID identity while mainnet and testnet stay distinct [90m(1.978708ms)[39m[39m
[32m✔ closed Netflix rows show saved title, description and a small picture; expanded records put that picture first [90m(5.618058ms)[39m[39m
[32m✔ legacy Netflix preview metadata supplies the same picture to the closed and expanded views [90m(3.639412ms)[39m[39m
[32m✔ captured media titles remain visible without a local annotation and unsafe picture sources stay inert [90m(3.590411ms)[39m[39m
[32m✔ IPFS payload links retain original text and support configurable or native destinations [90m(1.441629ms)[39m[39m
[32m✔ record mode accepts one whole ID and hands it to catalog lookup without key derivation [90m(4.264539ms)[39m[39m
[32m✔ record mode rejects a full key; key4 still needs four distinct stickers [90m(2.525665ms)[39m[39m
[32m✔ artifact mode retains its chain address derivation path [90m(1.455369ms)[39m[39m
[32m✔ all scanner modes extract the same ID from a sticker URL without navigating to its host [90m(3.728598ms)[39m[39m
[32m✔ the same sticker remains usable in public lookup and key scans [90m(1.351262ms)[39m[39m
[32m✔ a scanned ID only navigates automatically to a previously selected private service [90m(5.176912ms)[39m[39m
[32m✔ launcher validates the endpoint and preserves a reverse proxy prefix [90m(1.334397ms)[39m[39m
[32m✔ DER round-trip preserves a compact 64-byte signature [90m(2.572201ms)[39m[39m
[32m✔ DER encoder adds a positive sign byte when scalar high bit is set [90m(1.719495ms)[39m[39m
[32m✔ DER encoder removes redundant scalar leading zeros [90m(0.343005ms)[39m[39m
[32m✔ DER decoder rejects non-minimal integers and trailing bytes [90m(0.708468ms)[39m[39m
[32m✔ backend boundary enforces 32-byte private keys and digests [90m(0.48436ms)[39m[39m
[32m✔ declining the actual send review prevents signing and broadcast [90m(4.882861ms)[39m[39m
[32m✔ an accepted transaction is signed and broadcast only after its review [90m(1.533452ms)[39m[39m
[32m✔ an indexed YouTube video exits before build, approval, signing or broadcast [90m(1.239723ms)[39m[39m
[32m✔ ordinary text bypasses YouTube lookup and uses the same reviewed signing path [90m(1.383424ms)[39m[39m
[32m✔ malicious minimum-fee response cannot change the fee or trigger a second signing flow [90m(2.118946ms)[39m[39m
[32m✔ manual signing also requires the audited review before invoking the signer [90m(1.535967ms)[39m[39m
[32m✔ accepted broadcasts insert their public Portal receipt and navigate to Portal [90m(2.235767ms)[39m[39m
[32m✔ rejected broadcasts create no optimistic Portal record and do not redirect [90m(1.355023ms)[39m[39m
[32m✔ YouTube subclass recognizes videos without matching hostile hostnames [90m(1.639814ms)[39m[39m
[32m✔ Share driver hands off a draft, not signing authority [90m(0.963879ms)[39m[39m
[32m✔ a shared video fills ASCII, clears conflicting hex, and opens Send without accessing keys or recipients [90m(6.064739ms)[39m[39m
[32m✔ query-based URL openers preserve complete URL text including ampersands and fragments [90m(5.442149ms)[39m[39m
[32m✔ missing, empty, and oversized handoffs leave the previous draft untouched [90m(5.375317ms)[39m[39m
[32m✔ a rich handoff goes to the preview only, preserves the text-only draft boundary, and is consumed once [90m(2.373406ms)[39m[39m
[32m✔ invalid rich metadata leaves the shared text usable and reports the preview error [90m(3.831315ms)[39m[39m
[32m✔ an indexed YouTube URL is routed by Portal before opening the Send workbench [90m(2.055813ms)[39m[39m
[32m✔ bundled static home icon exactly matches the canonical Chisel SVG fixture [90m(6.224203ms)[39m[39m
[32m✔ a static Apache mirror is enough; no FileProxy or Polygon request [90m(5.133692ms)[39m[39m
[32m✔ tampering with bytes, size or a pinned digest fails closed [90m(2.067877ms)[39m[39m
[32m✔ relative traversal, wrong media type and unsafe manifest URLs are rejected [90m(0.643358ms)[39m[39m
[32m✔ missing static material can be handled by caller without claiming Polygon provenance [90m(0.261253ms)[39m[39m
[32m✔ the exact currency directory is an HTTP source with FileProxy paths mapped to ordinary URLs [90m(5.394396ms)[39m[39m
[32m✔ directory listings add files omitted by an older portable index [90m(3.502714ms)[39m[39m
[32m✔ a directory alone is sufficient, including Chisel Base58 transaction filenames [90m(1.753321ms)[39m[39m
[32m✔ relative manifest bases stay under their HTTP/IPFS origin, with a fallback for legacy manifests [90m(0.884844ms)[39m[39m
[32m✔ hash validation uses the same manifest-relative paths [90m(10.003727ms)[39m[39m
[32m✔ wrong transaction data is rejected while another static source can supply the correct JSON [90m(0.885286ms)[39m[39m
[32m✔ a hung reader cannot hold fallback open even if fetch ignores abort [90m(1.016533ms)[39m[39m
[32m✔ a data root merges unindexed BSV files independently of FileProxy and scan manifests [90m(3.1198ms)[39m[39m
[32m✔ root directory discovery survives missing indexes and a forbidden Litecoin listing [90m(2.546817ms)[39m[39m
[32m✔ root discovery enumerates every published chain directory and skips external or nested links [90m(2.201528ms)[39m[39m
[32m✔ plain text inventories work without directory listings, indexes, or live services [90m(1.682103ms)[39m[39m
[32m✔ sticker URLs contain only the homepage and a bare hex fragment [90m(3.498493ms)[39m[39m
[32m✔ raw hex and previously printed sticker URLs remain readable [90m(1.615728ms)[39m[39m
[32m✔ invalid or ambiguous sticker values are rejected [90m(1.85425ms)[39m[39m
[32m✔ loading or reading a sticker URL never redirects or records a usage choice [90m(3.280194ms)[39m[39m
[32m✔ known transaction signatures remain byte-for-byte compatible [90m(381.431904ms)[39m[39m
[32m✔ CompactSize input/output/script lengths handle the 252/253 boundary [90m(34.922611ms)[39m[39m
[32m✔ malformed, duplicate, unsafe, and nonminimal transaction encodings fail closed [90m(1.35653ms)[39m[39m
[32m✔ previous witness transaction IDs exclude witness data; legacy signing rejects witness [90m(3.146827ms)[39m[39m
[32m✔ decimal amounts are exact and reject hex, exponent, rounding, and unsafe values [90m(0.844938ms)[39m[39m
[32m✔ input selection uses verified values, leaves unused coins alone, and rejects duplicates or large batches [90m(19.326531ms)[39m[39m
[32m✔ previous transaction hash, ownership, outpoint and local fee bounds are enforced [90m(2.742565ms)[39m[39m
[32m✔ raw audit catches explorer under-reporting, RPC output replacement and wrong fees before signing [90m(5.067163ms)[39m[39m
[32m✔ web URL allowlist rejects executable schemes, credentials and control-character evasions [90m(0.710535ms)[39m[39m
[32m✔ one canonical release value is shared by Chisel pages [90m(13.833663ms)[39m[39m
[32m✔ YouTube link renders thumbnail and only public identity information [90m(4.93685ms)[39m[39m
[32m✔ Go with no identity only reveals settings, without entering the send path [90m(2.29923ms)[39m[39m
[32m✔ Go with public address delegates to the existing audited Send button [90m(1.512299ms)[39m[39m
[32m✔ Cancel drops the unsent text and hex, returns to Portal, and never sends [90m(1.69023ms)[39m[39m
[32m✔ shared metadata title is shown only for the exact linked draft [90m(3.562703ms)[39m[39m
[32m✔ a saved UTXO choice restores the audited Send route [90m(1.315459ms)[39m[39m
[32m✔ saved local choice routes public text only, not UTXO Send [90m(1.633312ms)[39m[39m
[32m✔ saved metamask choice routes public text only, not UTXO Send [90m(1.226997ms)[39m[39m
[32m✔ saved polygon choice routes public text only, not UTXO Send [90m(1.543193ms)[39m[39m
[32m✔ an invalid saved publishing choice does not select an external wallet [90m(1.365272ms)[39m[39m
[34mℹ tests 517[39m
[34mℹ suites 0[39m
[34mℹ pass 516[39m
[34mℹ fail 1[39m
[34mℹ cancelled 0[39m
[34mℹ skipped 0[39m
[34mℹ todo 0[39m
[34mℹ duration_ms 18438.467134[39m

[31m✖ failing tests:[39m

test at tests/ecash-etch.test.mjs:1:1
[31m✖ tests/ecash-etch.test.mjs [90m(58.426161ms)[39m[39m
  [32m'test failed'[39m
+ git worktree remove --force /tmp/chisel-layout-4jza9dxm/candidate
Traceback (most recent call last):
  File "/home/john/mnt/chisel/tools/relocate_js.py", line 311, in <module>
    main()
  File "/home/john/mnt/chisel/tools/relocate_js.py", line 279, in main
    run(candidate, "bash", "test.sh", "core")
  File "/home/john/mnt/chisel/tools/relocate_js.py", line 35, in run
    subprocess.run(list(map(str, args)), cwd=root, check=True)
  File "/usr/lib/python3.12/subprocess.py", line 571, in run
    raise CalledProcessError(retcode, process.args,
subprocess.CalledProcessError: Command '['bash', 'test.sh', 'core']' returned non-zero exit status 1.
[?2004hjohn@rigler:~/mnt/chisel$ exit
[?2004lexit

Script done on 2026-12-10 23:21:58+00:00 [COMMAND_EXIT_CODE="1"]
