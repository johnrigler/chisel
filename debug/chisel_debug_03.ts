Script started on 2026-12-10 23:24:32+00:00 [TERM="xterm-256color" TTY="/dev/pts/8" COLUMNS="100" LINES="50"]
bash: mogwai/scripts/libTools.sh: No such file or directory
[?2004hjohn@rigler:~/mnt/chisel/debug$ [7mgit -C ~/mnt/chisel pull --ff-only[27m

[7mnpx --yes --package=node@24 -c \[27m
[7m  'python3 ~/mnt/chisel/tools/relocate_js.py --apply'[27m[A[A[Agit -C ~/mnt/chisel pull --ff-only

npx --yes --package=node@24 -c \
  'python3 ~/mnt/chisel/tools/relocate_js.py --apply'
[?2004lremote: Enumerating objects: 7, done.[K
remote: Counting objects:  14% (1/7)[Kremote: Counting objects:  28% (2/7)[Kremote: Counting objects:  42% (3/7)[Kremote: Counting objects:  57% (4/7)[Kremote: Counting objects:  71% (5/7)[Kremote: Counting objects:  85% (6/7)[Kremote: Counting objects: 100% (7/7)[Kremote: Counting objects: 100% (7/7), done.[K
remote: Compressing objects:  25% (1/4)[Kremote: Compressing objects:  50% (2/4)[Kremote: Compressing objects:  75% (3/4)[Kremote: Compressing objects: 100% (4/4)[Kremote: Compressing objects: 100% (4/4), done.[K
remote: Total 4 (delta 3), reused 0 (delta 0), pack-reused 0 (from 0)[K
Unpacking objects:  25% (1/4)Unpacking objects:  50% (2/4)Unpacking objects:  75% (3/4)Unpacking objects: 100% (4/4)Unpacking objects: 100% (4/4), 802 bytes | 133.00 KiB/s, done.
From github.com:johnrigler/chisel
   e7bba53..01f48e5  js-layout  -> origin/js-layout
Updating e7bba53..01f48e5
Fast-forward
 tools/relocate_js.py | 19 [32m+++++++++++++++++++[m
 1 file changed, 19 insertions(+)
+ git worktree add --detach /tmp/chisel-layout-7asxsiiv/candidate 01f48e5213682102a48e6974e21351f80f633ded
Preparing worktree (detached HEAD 01f48e5)
HEAD is now at 01f48e5 Rebase moved ES module imports to stationary vendor dependencies
+ node tools/build-driver.mjs
Driver regenerated.
Moved 71 modules; candidate release 2.9.91
+ bash test.sh core
[32m✔ Portal status travels through the existing observer to the top panel as actual text [90m(42.260472ms)[39m[39m
[32m✔ idle changes the activity badge while keeping the last meaningful Portal message [90m(2.879997ms)[39m[39m
[32m✔ Portal errors display their actual reason and background status respects a latched error [90m(2.179132ms)[39m[39m
[32m✔ weekly catalog orders all-currency pages newest first, then optional coin pages [90m(16.15679ms)[39m[39m
[32m✔ weekly catalog rejects malformed paths, counts and out-of-year manifests [90m(0.677213ms)[39m[39m
[32m✔ weekly catalog accepts an empty snapshot but never a false total [90m(0.250229ms)[39m[39m
[32m✔ address evidence combines roles without asserting ownership [90m(1.674728ms)[39m[39m
[32m✔ address facet is case-sensitive and limited to the current ledger [90m(3.092324ms)[39m[39m
[32m✔ application, collection and parent facets isolate same-chain records [90m(9.9415ms)[39m[39m
[32m✔ Bitcom B label preserves original protocol key and address [90m(3.471479ms)[39m[39m
[32m✔ the square covers every height once, from oldest at the top left to newest at the bottom right [90m(2.283346ms)[39m[39m
[32m✔ a visited subset is shaded separately from a fully complete square, partial work and errors [90m(21.859202ms)[39m[39m
[32m✔ reader travel never paints unreported blocks green [90m(0.770311ms)[39m[39m
[32m✔ early and recent readers stay distinct while the historical cursor remains available as saved detail [90m(1.298216ms)[39m[39m
[32m✔ stopped or stale reports cannot make readers appear to be running [90m(0.760698ms)[39m[39m
[32m✔ a live tip extends the whole-ledger denominator without inventing new scanned sections [90m(7.960504ms)[39m[39m
[32m✔ missing or invalid reader positions are not converted to block zero [90m(0.580757ms)[39m[39m
[32m✔ large exports are binned without exceeding JavaScript argument limits [90m(317.781608ms)[39m[39m
[32m✔ Apollo cursors have distinct markers and split when sharing a map cell [90m(0.798715ms)[39m[39m
[32m✔ recent discoveries use unique valid BSV IDs and preserve scanner discovery order [90m(1.609426ms)[39m[39m
[32m✔ the live historical sample preserves coverage, candidate ordering and original data scripts [90m(64.194571ms)[39m[39m
[32m✔ BSV identity stays separate from Bitcoin while duplicate BSV feed rows merge [90m(5.182868ms)[39m[39m
[32m✔ discovery feeds load even when the general mirror succeeds and use their own raw paths [90m(19.943173ms)[39m[39m
[32m✔ preview labels preserve incomplete payloads and partial block coverage [90m(14.494125ms)[39m[39m
[32m✔ BSV records have navigable URLs, note paths and activity identities [90m(4.969867ms)[39m[39m
[32m✔ coverage notes render as text, including provider errors and partial rows [90m(3.834717ms)[39m[39m
[32m✔ the Alice anchor preserves a hash-checked native transaction without adding block coverage [90m(29.500481ms)[39m[39m
[32m✔ coverage describes both cursor directions and saved daemon heartbeat as text [90m(3.775541ms)[39m[39m
[32m✔ external destinations use inscription output and recognized mint application [90m(1.248869ms)[39m[39m
[32m✔ inline image error is copyable and survives rebuilding the expanded record [90m(28.740217ms)[39m[39m
[32m✔ encrypted wrapper preserves exact envelope and summarizes only metadata [90m(128.618969ms)[39m[39m
[32m✔ portal does not insert encrypted raw transaction JSON into the document [90m(7.407685ms)[39m[39m
[32m✔ B files preserve push boundaries, declared metadata and truncated image signatures [90m(8.959176ms)[39m[39m
[32m✔ full output fetch uses the exact network/output and rejects mismatched cached bytes [90m(5.191521ms)[39m[39m
[32m✔ bundled image search finds seven actual B files and keeps chain and block scope [90m(1251.620673ms)[39m[39m
[32m✔ record controls, search results and file buttons retain node identity during refresh [90m(28.034118ms)[39m[39m
[32m✔ loading an image retains its button and image node across record refreshes [90m(6.667307ms)[39m[39m
[32m✔ Zoide transaction exact script prefix and MAP output [90m(5.271882ms)[39m[39m
[32m✔ complete GLB metadata and closing envelope [90m(1.30681ms)[39m[39m
[32m✔ archived parent has correct hash and MAP application [90m(8.499766ms)[39m[39m
[32m✔ BSV thumbnails resize decoded images, retrieve incomplete bytes and revoke source URLs [90m(7.532594ms)[39m[39m
[32m✔ BSV thumbnails participate in collapsed feed rendering and display invalidation [90m(1.171762ms)[39m[39m
[32m✔ persistent thumbnail keys separate BSV networks and cache only small PNG previews [90m(1.990632ms)[39m[39m
[32m✔ the visible thumbnail scheduler reads the persistent cache before hydrating transaction data [90m(0.417407ms)[39m[39m
[32m✔ shared thumbnail inventory is checked before raw recovery and contribution is opt-in [90m(0.220731ms)[39m[39m
[32m✔ Twetch compound post and truncated PNG prefix [90m(7.186399ms)[39m[39m
BSV output roundtrip and Send registry checks passed
[32m✔ tests/bsv-write.test.mjs [90m(736.780523ms)[39m[39m
[32m✔ CertLedger handoff reconstructs the fixed tags and 71-byte ASCII without trusting imported outputs [90m(2.565062ms)[39m[39m
[32m✔ the existing Send artifact loader accepts the CertLedger plan, replaces recipients and leaves signing to review [90m(6.069613ms)[39m[39m
[32m✔ CertLedger review refreshes a changed URL fragment instead of retaining an earlier digest [90m(2.572711ms)[39m[39m
[32m✔ the contract factory can load the canonical Chisel artifact from the repository [90m(1.230348ms)[39m[39m
[32m✔ native solc build writes a deterministic, checked, cross-chain artifact [90m(975.836058ms)[39m[39m
[32m✔ the existing deployment engine accepts that manifest and preserves chain selection [90m(12.865091ms)[39m[39m
[32m✔ Thunderword formatting stays entirely in JavaScript and is round-trip safe [90m(2.152905ms)[39m[39m
[32m✔ composite call supports all sections or any omitted section [90m(0.914845ms)[39m[39m
[32m✔ best-effort allows zero addresses, zero amounts, and deliberate underfunding [90m(0.860465ms)[39m[39m
[32m✔ checked transfers validate recipients and exactly funded native value [90m(0.385343ms)[39m[39m
[32m✔ JavaScript rejects malformed calldata and money fields before wallet interaction [90m(0.494737ms)[39m[39m
[32m✔ adapter emits a reviewed-call payload, never sends or hardcodes a deployment [90m(0.489817ms)[39m[39m
[32m✔ Solidity exposes the optional operations and limits spending to msg.value [90m(7.881541ms)[39m[39m
[32m✔ shared parser uses real OP_RETURN bytes; Node and browser agree [90m(70.808488ms)[39m[39m
[32m✔ thumbnail candidate comes from the BSV media parser [90m(1.959643ms)[39m[39m
[32m✔ Bitcom text uses actual payload rather than protocol fields [90m(4.329221ms)[39m[39m
[32m✔ partial UTF-8 text keeps its valid prefix and does not affect the next file [90m(0.736213ms)[39m[39m
[32m✔ MVC MetaID public payload uses shared decoder and Node parity [90m(58.019147ms)[39m[39m
[32m✔ MVC MetaID 1.0.0 recognizes JSON and JPEG without accepting unknown or encrypted versions [90m(3.264964ms)[39m[39m
[32m✔ Commons SHA-256 handoff preserves complete hash and correct transport [90m(1.44254ms)[39m[39m
[32m✔ input normalization and invalid data rejection [90m(0.689261ms)[39m[39m
[32m✔ closed previews bound prose but retain complete multiline source [90m(4.390725ms)[39m[39m
[32m✔ bare and JSON-carried base64 raster images are recognized without a protocol marker [90m(2.760805ms)[39m[39m
[32m✔ headings collapse whitespace and never exceed 120 characters [90m(1.394548ms)[39m[39m
[32m✔ BLE connection is reused for successive jobs with the verified packet pacing [90m(5.617762ms)[39m[39m
[32m✔ Serial chooser is reused and each job releases its writer and port [90m(2.477548ms)[39m[39m
[32m✔ Serial failure reports accepted bytes, closes cleanly, and never retries [90m(1.668744ms)[39m[39m
[32m✔ overlapping Serial jobs are rejected without opening another writer [90m(1.845708ms)[39m[39m
[32m✔ a print session keeps the visible screen awake and removes its leave guard when finished [90m(2.355985ms)[39m[39m
[32m✔ a wake lock arriving after a print finishes is released instead of leaking [90m(1.631132ms)[39m[39m
[32m✔ wake-lock denial does not reject the print session [90m(1.619885ms)[39m[39m
[32m✔ failed pictures retain their actual resource URL without reporting a JavaScript failure [90m(32.491186ms)[39m[39m
[32m✔ a script resource failure names the asset and remains an error [90m(4.772029ms)[39m[39m
[32m✔ stylesheets remain errors while optional icons and media remain resource warnings [90m(17.191939ms)[39m[39m
[32m✔ real runtime errors retain their source, location and stack [90m(5.093171ms)[39m[39m
[32m✔ opaque runtime errors do not invent a failed script resource [90m(3.817637ms)[39m[39m
[32m✔ failed inline image payloads are not copied into activity or debug output [90m(4.232293ms)[39m[39m
[32m✔ actual messages and stack traces survive export while credentials, query values and key material do not [90m(4.482648ms)[39m[39m
[32m✔ promise rejections retain the reason and stack instead of only the Error type [90m(3.83654ms)[39m[39m
[32m✔ snapshot distinguishes entered and configured ports and Send currency from the Portal account [90m(4.124713ms)[39m[39m
[32m✔ requests to explicit 7799 and 47799 endpoints are preserved and failures record the exact port and status [90m(37.48671ms)[39m[39m
[32m✔ network failures and malformed JSON preserve their actual causes [90m(22.105758ms)[39m[39m
[32m✔ POST failures log request metadata without persisting the posted transaction [90m(4.764243ms)[39m[39m
[32m✔ diagnostics exceptions cannot change successful requests or hide the original failure [90m(9.636887ms)[39m[39m
[32m✔ native etch signs a ForkID Schnorr transaction with exact fee and same-address change [90m(21.195237ms)[39m[39m
[32m✔ uncompressed eCash keys retain their receiving address and verify [90m(3.494295ms)[39m[39m
[32m✔ token coins and coinbase coins cannot fund a note [90m(4.445137ms)[39m[39m
[32m✔ dust change is never burned as the entire fee; small native inputs can combine [90m(5.426902ms)[39m[39m
[32m✔ invalid keys, mismatched scripts, duplicate coins, and oversized UTF-8 notes fail [90m(3.120069ms)[39m[39m
[32m✔ broadcast rechecks inputs and keeps token safety enabled [90m(2.801648ms)[39m[39m
[32m✔ stale funds and altered reviews are rejected before broadcast [90m(2.328513ms)[39m[39m
[32m✔ an ambiguous broadcast failure is returned without automatic retries [90m(2.270272ms)[39m[39m
[32m✔ XEC units and endpoint restrictions are explicit [90m(0.749637ms)[39m[39m
[32m✔ deployer-supplied Chisel address is registered separately from Gomez and Jethro [90m(1.156587ms)[39m[39m
[32m✔ Chisel allowlist encodes every supported method with exact native value [90m(2.937194ms)[39m[39m
[32m✔ Chisel rejects invalid payment, log and artifact input before wallet interaction [90m(0.958984ms)[39m[39m
[32m✔ Chisel wallet simulation keeps payment value and sends only after explicit submit [90m(2.453841ms)[39m[39m
[32m✔ Chisel review blocks missing code, wrong chain, and reverted simulation [90m(1.094078ms)[39m[39m
[32m✔ original Gomez transaction inputs recover ASCII and HTML despite generic saved metadata [90m(13.950029ms)[39m[39m
[32m✔ legacy Gomez UTF-8 image repairs to the original 300 by 164 PNG bytes [90m(44.5907ms)[39m[39m
[32m✔ receiver word padding, Unicode and uint256 amounts are preserved without numeric rounding [90m(10.247077ms)[39m[39m
[32m✔ known selectors validate dynamic offsets, lengths and address padding; unknown inputs stay unknown [90m(2.724514ms)[39m[39m
[32m✔ the existing Jethro two-string ABI also decodes without a wallet library in the reader [90m(1.429236ms)[39m[39m
[32m✔ SVG icon seed and plan match exactly [90m(17.98826ms)[39m[39m
[32m✔ EVM factory exposes the SVG preset and after-deployment warning [90m(0.780295ms)[39m[39m
[32m✔ accepts minimal artifact and solc Standard JSON, rejects unlinked bytecode [90m(2.355276ms)[39m[39m
[32m✔ rejects an artifact with a mismatched declared creation hash [90m(13.251948ms)[39m[39m
[32m✔ enforces chain selection, no implicit connect and rejects missing constructor args [90m(2.41334ms)[39m[39m
[32m✔ review does not send; sender and network are revalidated before sending [90m(2.240622ms)[39m[39m
[32m✔ receipt distinguishes pending, failed and mined with exact runtime match [90m(1.385483ms)[39m[39m
[32m✔ switches injected provider with hex chain ID and skips request when already selected [90m(1.263209ms)[39m[39m
[32m✔ handles rejected, unknown, and ineffective chain-switch requests [90m(0.620312ms)[39m[39m
[32m✔ ABI encodes dynamic strings with correct head-relative offsets [90m(0.977068ms)[39m[39m
[32m✔ M64 constructor encodes all eight values and primary/secondary byte arrays [90m(6.909441ms)[39m[39m
[32m✔ constructor validation rejects bad hex, unsigned range and wrong counts before gas estimation [90m(2.290679ms)[39m[39m
[32m✔ supports fixed arrays, nested dynamic tuples, bool, address, signed ints, fixed bytes [90m(1.003104ms)[39m[39m
[32m✔ rejects ABI-encoded initcode beyond EIP-3860 bound [90m(0.681702ms)[39m[39m
[32m✔ runtime comparison honors only Solidity compiler-declared immutable locations [90m(0.436012ms)[39m[39m
[32m✔ Solidity Standard JSON immutableReferences propagate to reviewed artifacts and receipts [90m(1.130912ms)[39m[39m
[32m✔ read-only M64 inspector validates language, counts and snapshot digests without signing [90m(1.802479ms)[39m[39m
[32m✔ WIF network prefix and compression do not change Polygon identity [90m(65.173146ms)[39m[39m
[32m✔ local signer uses only raw signed Polygon bytes and locks on demand [90m(16.258518ms)[39m[39m
[32m✔ broadcast displays upstream RPC error and code without exposing signed bytes [90m(17.343465ms)[39m[39m
[32m✔ Polygon fee floor, manual fee caps, gas limit and reviewed signed values [90m(7.118891ms)[39m[39m
[32m✔ explicit Polygon gas tip rejection is retryable only after negative hash lookup [90m(7.444975ms)[39m[39m
[32m✔ shared key boundary accepts raw and WIF forms with identical EVM identity [90m(5.021664ms)[39m[39m
[32m✔ EVM workbench registers the all-ones recipient on Polygon 137, not Ethereum 1 [90m(1.574404ms)[39m[39m
[32m✔ Portal makes the saved Polygon stream selectable and preserves record identity [90m(0.818603ms)[39m[39m
[32m✔ This change leaves Bitcoin support optional and untouched [90m(0.462909ms)[39m[39m
[32m✔ Polygon workbench uses a bundled ethers UMD script [90m(11.466754ms)[39m[39m
[32m✔ main Send navigation retains the Polygon workbench [90m(4.647911ms)[39m[39m
[32m✔ an explicit Gomez Portal record opens Portal while a bare EVM link opens the workbench [90m(8.288382ms)[39m[39m
[32m✔ both EVM write panels mount using one wallet discovery and separate reviewed calls [90m(11.087688ms)[39m[39m
[32m✔ Gomez owner-only revert displays the error and does not permit a send [90m(3.356216ms)[39m[39m
[32m✔ editing Gomez fields invalidates approved calldata [90m(2.189637ms)[39m[39m
[32m✔ Chisel wallet writer renders, reviews and changes methods without sending [90m(4.056514ms)[39m[39m
[32m✔ Chisel invalid amounts fail before simulation and sending [90m(1.985465ms)[39m[39m
[32m✔ Polygon short-text handoff preloads only public bytes; wallet review remains explicit [90m(2.725315ms)[39m[39m
[32m✔ contract registry separates shared ABI, implementation and deployed Polygon address [90m(1.918551ms)[39m[39m
[32m✔ Jethro calldata retains exact Unicode and never signs or sends in the build stage [90m(1.404859ms)[39m[39m
[32m✔ Gomez registry encodes four address/uint256 pairs with exact, decimal-string amounts [90m(1.558947ms)[39m[39m
[32m✔ Gomez rejects malformed input before wallet interaction [90m(0.978071ms)[39m[39m
[32m✔ wallet connect, simulation and gas review never send a transaction [90m(1.594303ms)[39m[39m
[32m✔ Gomez wallet review simulates tell, checks code, and sends only approved calldata [90m(3.097984ms)[39m[39m
[32m✔ Gomez owner-only revert, wrong chain, missing code and stale review prevent sends [90m(1.080128ms)[39m[39m
[32m✔ wrong chain, no bytecode, and simulation failure all stop before send [90m(0.802318ms)[39m[39m
[32m✔ only exact previously reviewed calldata can be sent; a send cannot be replayed [90m(0.800124ms)[39m[39m
[32m✔ account changes, chain changes, code changes, and invalidation block stale submission [90m(4.358057ms)[39m[39m
[32m✔ an input or wallet change during asynchronous review cannot reactivate a stale send [90m(8.93301ms)[39m[39m
[32m✔ transaction receipt distinguishes pending, confirmed, and reverted execution [90m(0.663593ms)[39m[39m
[32m✔ EVM workbench includes the writer scripts and explicit review and send controls [90m(2.175151ms)[39m[39m
[32m✔ identical Polygon intent cannot be resent through a fresh writer and review [90m(1.358584ms)[39m[39m
[32m✔ ambiguous wallet outcome stays blocked on new review [90m(0.773045ms)[39m[39m
[32m✔ unloaded identity leaves the Send currency unchanged [90m(9.408774ms)[39m[39m
[32m✔ loaded Litecoin identity shows LTC instead of unrelated RVN [90m(2.363632ms)[39m[39m
[32m✔ loaded identity network is displayed in every Chisel mode [90m(2.351896ms)[39m[39m
[32m✔ account-only network choice labels the header without changing its selected chain [90m(1.821802ms)[39m[39m
[32m✔ Polygon Send displays POL even when Portal has a loaded LTC account [90m(3.399645ms)[39m[39m
[32m✔ same Chisel key produces known Bitcoin address and legacy Litecoin address [90m(140.844505ms)[39m[39m
[32m✔ format change updates the public output with the same key [90m(31.289909ms)[39m[39m
[32m✔ standard 24-word phrase recovers; invalid phrase rejects [90m(26.211677ms)[39m[39m
[32m✔ production Noble transaction and identity signing preserve known-good bytes without legacy signing [90m(99.654018ms)[39m[39m
[32m✔ high-S signature twins, invalid keys, altered payloads and malformed signatures are rejected [90m(4.072205ms)[39m[39m
[32m✔ canonical signing rejects exotic objects, getters, cycles, sparse arrays, hidden and unsupported values [90m(1.379574ms)[39m[39m
[32m✔ artifact signing snapshots JSON before awaiting cryptography [90m(8.360232ms)[39m[39m
[32m✔ Noble signs all 253 inputs with canonical CompactSize and locally verifiable signatures [90m(2038.222607ms)[39m[39m
[32m✔ a missing Noble vendor cannot silently fall back to legacy signing [90m(5.836285ms)[39m[39m
[32m✔ arrival, selection, engagement and comment are separate dated documents in reverse server order [90m(26.163704ms)[39m[39m
[32m✔ an unavailable API retains an exportable outbox across reload and never fabricates server confirmation [90m(1.635289ms)[39m[39m
[32m✔ retry after a lost write response reuses the same ID and creates no duplicate comment [90m(0.874096ms)[39m[39m
[32m✔ a busy shared history pages backward while preserving older entries when newer activity arrives [90m(36.319671ms)[39m[39m
[32m✔ catching up more than one page of new visitors does not skip the gap between the old and new heads [90m(30.816268ms)[39m[39m
[32m✔ comments are scoped by currency, transaction, EVM source and chain [90m(3.91275ms)[39m[39m
[32m✔ an authenticated comment signs its exact text, date and record, and binds the signature to a Litecoin identity [90m(97.712735ms)[39m[39m
[32m✔ an available identity cannot silently fall back to an unsigned comment if signing fails [90m(1.96677ms)[39m[39m
[32m✔ the scoped signer refuses non-comment payloads and a changed identity during signing [90m(6.841456ms)[39m[39m
[32m✔ pausing activity still allows explicit comments and clearing local data erases unsent entries [90m(1.060992ms)[39m[39m
[32m✔ changing API endpoints never sends a previous endpoint's pending history to the new server [90m(0.626446ms)[39m[39m
[32m✔ history schema excludes arbitrary fields and private or credential-bearing record sources [90m(0.859928ms)[39m[39m
[32m✔ Viewing now starts collapsed and the one-line summary follows the latest activity [90m(19.959915ms)[39m[39m
[32m✔ Viewing now links its dated synopsis back to the selected record and polls the shared API [90m(4.708061ms)[39m[39m
[32m✔ background interaction updates preserve a comment draft, focus and caret [90m(3.068295ms)[39m[39m
[32m✔ posting two comments appends both texts and dates instead of replacing the first comment or record note [90m(4.251589ms)[39m[39m
[32m✔ unsigned comments render literal text and a failed signer leaves the comment draft intact [90m(3.746591ms)[39m[39m
[32m✔ a verified signed comment shows its Litecoin author and exports the exact signature footer [90m(68.747204ms)[39m[39m
[32m✔ an unavailable API keeps a posted comment locally, marks it pending, and reports the missing shared service [90m(3.396908ms)[39m[39m
[32m✔ an unavailable comment API is not presented as an empty confirmed comment history [90m(2.406655ms)[39m[39m
[32m✔ the published synthetic signed-comment vector verifies with the production Noble backend [90m(3.84356ms)[39m[39m
[32m✔ the actual Portal history descriptor uses lossless binary text and includes only demonstrably shared notes [90m(3.896053ms)[39m[39m
[32m✔ Polygon Chisel and Thunderword records have valid distinct comment identities [90m(0.411666ms)[39m[39m
[32m✔ root JavaScript modules stay under js; service worker retains root scope [90m(7.15911ms)[39m[39m
[32m✔ Keeper uses local Noble while preserving the known DER signature and public key [90m(78.125452ms)[39m[39m
[32m✔ portal rejects executable links at rendering time and removes stale hrefs [90m(13.310075ms)[39m[39m
[32m✔ portal anchor writes use checked links or a locally generated download Blob [90m(5.565326ms)[39m[39m
[32m✔ CSP authorizes the exact inline scripts and limits script and object execution [90m(1.214359ms)[39m[39m
[32m✔ main page script assets exist and load Noble before identity and Send [90m(17.735521ms)[39m[39m
[32m✔ vendored QR libraries initialize with dynamic string compilation disabled [90m(33.113777ms)[39m[39m
[32m✔ the bare Chisel URL boots straight into Portal without adding a mode query [90m(1.465274ms)[39m[39m
[32m✔ About is a first-class tab with its own panel [90m(0.490453ms)[39m[39m
[32m✔ old Start links now lead to About while Examples and Tools remain accessible [90m(0.555932ms)[39m[39m
[32m✔ About explains current work, the author, and a public contact route [90m(0.313603ms)[39m[39m
[32m✔ one private key gives known P2PKH addresses on four explicit networks [90m(41.584386ms)[39m[39m
[32m✔ WIF conversion preserves the scalar and uncompressed public-key choice across networks [90m(16.063482ms)[39m[39m
[32m✔ invalid scalar, checksum errors and wrong-network addresses fail before requests [90m(10.987168ms)[39m[39m
[32m✔ same testnet address queries separate BTC and BSV providers and includes pending spending [90m(40.114173ms)[39m[39m
[32m✔ provider failure or malformed balance is never reported as a zero balance [90m(53.435434ms)[39m[39m
[32m✔ raw transaction lookup checks the requested TXID against independently hashed bytes [90m(22.348316ms)[39m[39m
[32m✔ a late balance response from a previous network cannot replace the active view [90m(2.457253ms)[39m[39m
[32m✔ public identity events preserve compression without exposing WIF or private key [90m(20.894191ms)[39m[39m
[32m✔ testnet funding and network choice are available in the static app and external driver [90m(19.153767ms)[39m[39m
[32m✔ Polygon hex, foreign WIF and native WIF converge on one Bitcoin identity locally [90m(17.025125ms)[39m[39m
[32m✔ real trapezoid bytes reconstruct the documented function from binary and ASCII-hex roots [90m(6.997089ms)[39m[39m
[32m✔ function descriptors and display formatting preserve executable source and strings [90m(4.978557ms)[39m[39m
[32m✔ note UI reconstructs without running, draws only after Run and restores completed output [90m(7.103002ms)[39m[39m
[32m✔ runner starts only for parent requests, bounds work and ignores late results from replaced jobs [90m(2.158007ms)[39m[39m
[32m✔ actual worker executes the reconstructed trapezoid and returns canvas pixels or a function error [90m(2.776695ms)[39m[39m
[32m✔ short Polygon share contains exact UTF-8 bytes and only public text [90m(9.8909ms)[39m[39m
[32m✔ decode Chisel logRecord calldata and reject truncation [90m(4.442297ms)[39m[39m
[32m✔ decode execute with one payment plus log [90m(3.187176ms)[39m[39m
[32m✔ MetaMask route retains only public draft and wallet preference [90m(3.421087ms)[39m[39m
[32m✔ annual archive registry is explicit and complete [90m(4.432955ms)[39m[39m
[32m✔ selected archives load on demand, share pending requests and refresh explicitly [90m(2.786829ms)[39m[39m
[32m✔ a failed archive load can be retried [90m(2.603332ms)[39m[39m
[32m✔ weekly archive loads one bounded catalog and falls back when invalid [90m(2.541653ms)[39m[39m
[32m✔ a repeated multi-currency catalog reuses its index and all inventories without fetching transaction bodies [90m(10.563226ms)[39m[39m
[32m✔ simultaneous manifest/index reads and repeated transaction reads share their pending fetches [90m(4.379485ms)[39m[39m
[32m✔ catalogs revalidate after five minutes and explicit refresh bypasses fresh cached content [90m(2.143464ms)[39m[39m
[32m✔ transaction files survive transient failures with bounded stale reuse and a retry pause [90m(2.862376ms)[39m[39m
[32m✔ fresh cached files stay readable offline without claiming a new live ledger observation [90m(1.820388ms)[39m[39m
[32m✔ invalid JSON, mismatched identities and hard HTTP failures cannot hide behind stale cache entries [90m(6.955352ms)[39m[39m
[32m✔ chain identities stay distinct and credential-bearing URLs are never persisted [90m(2.258257ms)[39m[39m
[32m✔ storage limits evict least recently used files, account for UTF-8 bytes and skip oversized payloads [90m(1.533753ms)[39m[39m
[32m✔ clearing catalogs preserves transaction files and fences late downloads from an older generation [90m(1.38834ms)[39m[39m
[32m✔ thumbnail entries share bounded storage and are removed by the cache clear control [90m(1.491055ms)[39m[39m
[32m✔ full hex and actual Twetch URL only [90m(3.461761ms)[39m[39m
[32m✔ static first, then BSV provider only on miss [90m(3.009912ms)[39m[39m
[32m✔ a date lookup completing after reset cannot clear the new load pending flag [90m(2.648834ms)[39m[39m
[32m✔ visible ledger data returns before a slow FileProxy save completes [90m(1.517167ms)[39m[39m
[32m✔ Esplora incoming and outgoing amounts are per-address net, not all outputs [90m(1.441669ms)[39m[39m
[32m✔ Bitcoin Core decimal LTC amounts convert to integer satoshis [90m(0.514856ms)[39m[39m
[32m✔ unknown addresses, missing values and unsafe numbers do not invent a net [90m(0.436872ms)[39m[39m
[32m✔ fees are derived only when all input and output values are present [90m(0.405058ms)[39m[39m
[32m✔ non-Litecoin transactions do not get LTC satoshi interpretations [90m(0.22731ms)[39m[39m
[32m✔ silent background hydration does not trigger the blocking transaction spinner [90m(1.130489ms)[39m[39m
[32m✔ BlockCypher outputs and previous output_value supply a visible amount [90m(0.479267ms)[39m[39m
[32m✔ Insight normalization aliases do not turn decimal LTC into satoshi integers [90m(0.440218ms)[39m[39m
[32m✔ BlockCypher transactions are treated as full UTXO rows [90m(1.264509ms)[39m[39m
[32m✔ expanded Litecoin view renders two transaction-flow tables while retaining raw JSON [90m(0.951663ms)[39m[39m
[32m✔ transaction-flow output targets label zero-value scripts [90m(1.63667ms)[39m[39m
[32m✔ base58 LTC addresses use exact case for per-address net calculations [90m(0.320568ms)[39m[39m
[32m✔ coinbase and OP_RETURN rows remain visible with sensible labels [90m(2.479241ms)[39m[39m
[32m✔ expanded Litecoin view keeps ledger flow ahead of supporting artifacts after the leading media preview [90m(0.808262ms)[39m[39m
[32m✔ Blockchair is a mainnet verification option without becoming a JSON API [90m(12.995444ms)[39m[39m
[32m✔ BlockCypher history follows every before cursor and reads confirmation timestamps [90m(48.589871ms)[39m[39m
[32m✔ Esplora failover pages all confirmed history after the first 25 while retaining mempool rows [90m(7.635121ms)[39m[39m
[32m✔ an unavailable older page preserves new rows and is retried instead of claiming complete history [90m(39.778303ms)[39m[39m
[32m✔ repeated pages terminate with a partial-history warning instead of an infinite loop [90m(4.738403ms)[39m[39m
[32m✔ new transactions stream into Portal before older pages finish, with pending first and no duplicate rows [90m(17.066018ms)[39m[39m
[32m✔ a FileProxy record is navy until ledger history confirms the same transaction [90m(8.020126ms)[39m[39m
[32m✔ only a complete history permits refresh to stop at a previously known confirmed transaction [90m(14.349315ms)[39m[39m
[32m✔ retrying an older page first catches up with new pages before resuming the previously covered history [90m(11.947887ms)[39m[39m
[32m✔ the configured two-minute timer runs the live refresh and can be disabled [90m(11.176364ms)[39m[39m
[32m✔ saved account history restores immediately offline with its own address and cannot overwrite fresher live rows [90m(16.096497ms)[39m[39m
[32m✔ recent decoded text and media survive a reset, a sparse index refresh and a new page load [90m(12.113398ms)[39m[39m
[32m✔ FileProxy background reads hydrate the visible recent page before older records in index order [90m(9.177865ms)[39m[39m
[32m✔ a hung Python API times out once, then catalog and transaction reads use static HTTP [90m(15.670645ms)[39m[39m
[32m✔ the pasted HTTP directory remains unchanged and works without any Python or ledger request [90m(6.967869ms)[39m[39m
[32m✔ static HTTP hydration fills the visible recent records before older history [90m(15.93972ms)[39m[39m
[32m✔ recent presentation cache stays bounded and excludes unrelated summary fields [90m(17.468312ms)[39m[39m
[32m✔ a slow transaction read finishing after reset cannot repopulate the cleared stream [90m(11.619982ms)[39m[39m
[32m✔ refresh is throttled on return, skips hidden/other-mode pages, and suppresses overlapping requests [90m(7.603569ms)[39m[39m
[32m✔ a new confirmed ledger read retains reviewed media and supplies the sent row's final timestamp [90m(5.583865ms)[39m[39m
[32m✔ clearing the Portal word search preserves identity and source selection [90m(3.343081ms)[39m[39m
[32m✔ direct Polygon calldata supplies the title without FileProxy [90m(6.52547ms)[39m[39m
[32m✔ evm multiline bytes use a literal pre and are not classified as YAML [90m(2.113426ms)[39m[39m
[32m✔ litecoin multiline bytes use a literal pre and are not classified as YAML [90m(0.448524ms)[39m[39m
[32m✔ digibyte multiline bytes use a literal pre and are not classified as YAML [90m(0.209846ms)[39m[39m
[32m✔ bsv multiline bytes use a literal pre and are not classified as YAML [90m(0.198245ms)[39m[39m
[32m✔ ravencoin multiline bytes use a literal pre and are not classified as YAML [90m(0.19845ms)[39m[39m
[32m✔ multiline disclosure does not replace or truncate the stored pre [90m(0.399594ms)[39m[39m
[32m✔ legacy category, note and fix migrate into one blob without losing text or duplicating it [90m(1.382355ms)[39m[39m
[32m✔ metadata is an optional bounded JSON object and supports notes without text [90m(0.881232ms)[39m[39m
[32m✔ note files use chain/TXID identity and separate EVM source views and networks [90m(1.141654ms)[39m[39m
[32m✔ a note from another transaction or format cannot attach to this record [90m(0.588019ms)[39m[39m
[32m✔ the published trapezoid note identifies the real first chunk and both continuation records [90m(6.292315ms)[39m[39m
[32m✔ an extra upward swipe at the list bottom advances exactly once and reveals the first new record [90m(4.362965ms)[39m[39m
[32m✔ ordinary scrolling to the bottom needs a separate swipe before changing page [90m(1.589511ms)[39m[39m
[32m✔ short, downward and horizontal gestures do not change pages [90m(4.098401ms)[39m[39m
[32m✔ nested readers, editable fields, multitouch and cancelled touches retain native behavior [90m(6.777754ms)[39m[39m
[32m✔ the last or only page, other modes and open records never paginate by swiping [90m(4.452687ms)[39m[39m
[32m✔ a view change during a touch cancels the pending page turn [90m(4.267258ms)[39m[39m
[32m✔ mobile results can turn once the pager is visible without scrolling through settings [90m(3.071225ms)[39m[39m
[32m✔ the document bottom also works below the results, but not inside an unfinished desktop list [90m(2.857762ms)[39m[39m
[32m✔ fractional scroll positions are accepted at the boundary and downward top swipes return one page [90m(3.664088ms)[39m[39m
[32m✔ the screenshot transaction is 80 binary bytes, preserved exactly as HEX and Base64 [90m(3.151011ms)[39m[39m
[32m✔ ASCII, Unicode and Base64 text retain their literal bytes and text [90m(2.110318ms)[39m[39m
[32m✔ control bytes and invalid UTF-8 never become replacement-character text [90m(0.587801ms)[39m[39m
[32m✔ push lengths, multiple pushes and truncated scripts preserve boundaries without inventing data [90m(0.701407ms)[39m[39m
[32m✔ Base64 conversion round-trips every byte value without browser or Node-specific encoders [90m(36.27413ms)[39m[39m
[32m✔ BSV OP_FALSE OP_RETURN keeps the original script and recognizes provider truncation [90m(0.5927ms)[39m[39m
[32m✔ public receipt is reconstructed from the sent bytes and keeps only matching reviewed metadata [90m(9.479247ms)[39m[39m
[32m✔ broadcast immediately emits a pending record before any ledger read and duplicate acceptance reuses its TXID [90m(7.432391ms)[39m[39m
[32m✔ not-found, mismatched bytes and a TXID-only response stay pending and schedule another live read [90m(6.712694ms)[39m[39m
[32m✔ an independent exact byte read changes the existing record to seen, without claiming a block confirmation [90m(3.01513ms)[39m[39m
[32m✔ overlapping retries never launch a second read for the same transaction [90m(3.476751ms)[39m[39m
[32m✔ a timeout retains the in-flight reader so a retry cannot multiply hanging network requests [90m(2.331159ms)[39m[39m
[32m✔ reload restores the public receipt as pending and ignores a persisted seen claim [90m(6.024886ms)[39m[39m
[32m✔ mainnet and testnet receipts never share the same chain key or output address prefix [90m(3.469862ms)[39m[39m
[32m✔ one read budget bounds transactions and notes while reserving a slot for an opened record [90m(5.786111ms)[39m[39m
[32m✔ a second consumer promotes and shares the queued transaction instead of starting another read [90m(1.16562ms)[39m[39m
[32m✔ visible work precedes history and newer history precedes older records [90m(0.943163ms)[39m[39m
[32m✔ changing pages reprioritizes pending owners without recreating their requests [90m(1.825075ms)[39m[39m
[32m✔ reset cancels obsolete callers and their queued work without freeing active network slots early [90m(1.004952ms)[39m[39m
[32m✔ replaced row owners cannot inherit or complete one another's request [90m(0.968742ms)[39m[39m
[32m✔ a failed read releases its slot and permits an explicit retry of the same key [90m(0.784702ms)[39m[39m
[32m✔ record URLs preserve the app/IPFS path, identify currency and source, and exclude unrelated state [90m(33.139069ms)[39m[39m
[32m✔ compact Base58 links round-trip full hashes and fit an 80-byte Pages payload [90m(6.220018ms)[39m[39m
[32m✔ unqualified fragment displays every matching record rather than selecting one currency [90m(8.523598ms)[39m[39m
[32m✔ shared links exclude API credentials, private hosts and token-bearing source URLs [90m(3.914265ms)[39m[39m
[32m✔ open and Back preserve the existing list nodes, page, filter, expansion and scroll with no network reads [90m(58.191042ms)[39m[39m
[32m✔ a fresh record URL reads its direct JSON source without an index, Python or ledger request [90m(16.391575ms)[39m[39m
[32m✔ returning while a record is loading prevents a late completion from reopening the page [90m(7.459786ms)[39m[39m
[32m✔ opening a record already loading in the background shares its pending read [90m(11.986206ms)[39m[39m
[32m✔ a visible date lookup and record expansion share one transaction request [90m(18.796911ms)[39m[39m
[32m✔ opening a queued record uses reserved capacity and shares the background transaction read [90m(24.694995ms)[39m[39m
[32m✔ reset drops queued reads and old completions cannot detach the new read for the same transaction [90m(17.486468ms)[39m[39m
[32m✔ JSON download contains the public transaction and lossless payloads without identity or receipt state [90m(18.547554ms)[39m[39m
[32m✔ FileProxy notes round-trip across browsers and export without rewriting transaction data [90m(20.37868ms)[39m[39m
[32m✔ ordinary HTTP notes load when Python is unavailable and newer browser notes survive older mirrors [90m(6.351855ms)[39m[39m
[32m✔ a concurrently edited shared note is detected before writing and the draft remains intact [90m(5.540243ms)[39m[39m
[32m✔ a failed FileProxy save preserves both the previous note and the unsent draft [90m(5.988255ms)[39m[39m
[32m✔ the two-field editor retains an active draft during background rendering and rejects invalid metadata [90m(16.113134ms)[39m[39m
[32m✔ media JSON has a compact feed entry and a sourced format card instead of dumping presentation fields [90m(17.078442ms)[39m[39m
[32m✔ HTML presentation gets an inert source entry and does not become record-page prose or executable markup [90m(19.692524ms)[39m[39m
[32m✔ cached structured summaries are compact before hydration and plain UTF-8 prose remains unchanged [90m(6.772134ms)[39m[39m
[32m✔ BSV_SECTION_1 is named from its observed shape and its format tag filters the loaded catalog [90m(14.824523ms)[39m[39m
[32m✔ an unrelated history update preserves mounted rows, an open editor, caret, payload control and disclosure [90m(14.73426ms)[39m[39m
[32m✔ unverified saved rows are navy; ledger-observed rows become black without replacing the row [90m(8.888542ms)[39m[39m
[32m✔ direct record pages use the same navy-to-black ledger display rule [90m(9.176231ms)[39m[39m
[32m✔ a changed transaction updates its own date, ledger state and amounts without replacing its editor [90m(16.808796ms)[39m[39m
[32m✔ shared note updates retain the dirty editor and its live save handler while refreshing displayed text [90m(21.576213ms)[39m[39m
[32m✔ a running note function keeps its iframe, canvas and pending execution across its own record updates [90m(29.314209ms)[39m[39m
[32m✔ a changed function disposes its old runtime but keeps the open editor and row [90m(14.525938ms)[39m[39m
[32m✔ record-page background changes retain the running function and its existing note controls [90m(11.511811ms)[39m[39m
[32m✔ keyed ordering preserves a focused row while inserting, sorting and removing its siblings [90m(3.489351ms)[39m[39m
[32m✔ keyed rendering keeps the visible scroll anchor after a new transaction is inserted above it [90m(3.149262ms)[39m[39m
[32m✔ same-source thumbnails and the expanded media image remain mounted when the record text changes [90m(16.237766ms)[39m[39m
[32m✔ pagination reuses focused page controls and disposes only the rows leaving the visible page [90m(14.827288ms)[39m[39m
[32m✔ resetting a stream with the same transaction ID creates a fresh view and disposes the old function [90m(12.449746ms)[39m[39m
[32m✔ a static image that reached its fallback source is retained when its logical source list is unchanged [90m(3.606625ms)[39m[39m
[32m✔ twelve BSV transactions are labelled as one page with disabled navigation [90m(11.178145ms)[39m[39m
[32m✔ filtered BSV navigation advances and returns across refreshed page buttons [90m(50.948216ms)[39m[39m
[32m✔ an unrelated EVM catalog refresh preserves the current BSV page [90m(31.361671ms)[39m[39m
[32m✔ Chisel and Thunderword qualified URLs and Facebook shares retain their source and chain [90m(4.893702ms)[39m[39m
[32m✔ raw BSV JSON downloads locally without FileProxy or any network request [90m(4.084177ms)[39m[39m
[32m✔ shared media renderer omits empty thumbnails and removes failed images without losing URLs [90m(6.73716ms)[39m[39m
[32m✔ record header opens except nested controls, modified clicks and text selection [90m(1.378301ms)[39m[39m
[32m✔ Gomez decoded titles, text and receiver words survive generic catalog refreshes [90m(3.880755ms)[39m[39m
[32m✔ 2.8.18 parity: receipt, sparse cache, live ledger and later observation update merge into one row [90m(3.27264ms)[39m[39m
[32m✔ 2.8.18 parity: chain and EVM source identities remain distinct [90m(1.727842ms)[39m[39m
[32m✔ 2.8.18 parity: index times and rich media survive sparse refreshes without a publication [90m(3.079561ms)[39m[39m
[32m✔ 2.8.18 parity: invalid transaction identity is ignored [90m(0.290697ms)[39m[39m
[32m✔ FileProxy records remain navy until an actual ledger read confirms them [90m(0.673331ms)[39m[39m
[32m✔ an ordinary cached row without publication has no ledger-authoritative color [90m(0.346933ms)[39m[39m
[32m✔ the public state object remains writable and the store resets only its record fields [90m(0.649772ms)[39m[39m
[32m✔ recent display snapshots preserve the existing cache schema without storing receipt authority [90m(1.787439ms)[39m[39m
[32m✔ the caller controls snapshot priority and reset retains an in-memory snapshot without a write [90m(4.566739ms)[39m[39m
[32m✔ unavailable or malformed storage does not prevent reading records and failed saves keep the prior snapshot [90m(1.127794ms)[39m[39m
[32m✔ the browser entry loads the store before Portal with relative script paths [90m(9.463068ms)[39m[39m
[32m✔ generic Mogwai and Chisel titles cannot replace ledger text [90m(0.528517ms)[39m[39m
[32m✔ existing November 15 NCS record decodes name from output address and digest from OP_RETURN [90m(4.486841ms)[39m[39m
[32m✔ sha256-prefixed ASCII OP_RETURN is still accepted without changing the original bytes [90m(1.594479ms)[39m[39m
[32m✔ another transaction to same named address can carry an ordinary URL [90m(0.615345ms)[39m[39m
[32m✔ ignore unrelated outputs, malformed text and binary that is not 64 ASCII hex [90m(0.943632ms)[39m[39m
[32m✔ Viewing now ignores Arrived and opens the selected Portal record [90m(36.216659ms)[39m[39m
[32m✔ Duplicate events collapse by ledger record and show a popularity count [90m(3.868545ms)[39m[39m
[32m✔ Latest selected record survives reload with its ledger identity [90m(4.42719ms)[39m[39m
[32m✔ Legacy title-only cache can resolve a matching selection before opening [90m(2.344919ms)[39m[39m
[32m✔ No selected record displays a neutral non-clickable state [90m(1.750451ms)[39m[39m
[32m✔ Compact Portal links and release cache keys are current [90m(1.208372ms)[39m[39m
[32m✔ preserve YAML source: "--- register hashtag x.com\n- aaa\n- afdfsdfsd\n" [90m(2.506272ms)[39m[39m
[32m✔ preserve YAML source: " \r\n--- register # x.com\r\n  - aaa  \r\n\r\n    - b\r\n" [90m(0.559376ms)[39m[39m
[32m✔ preserve YAML source: "Intro\n---\nkey: value\nnested:\n  child: a\n...\nOutro" [90m(0.207999ms)[39m[39m
[32m✔ preserve YAML source: "key: value\nother: value\n" [90m(0.528067ms)[39m[39m
[32m✔ preserve YAML source: "normal prose\nanother sentence" [90m(0.216779ms)[39m[39m
[32m✔ preserve YAML source: "---" [90m(0.227892ms)[39m[39m
[32m✔ preserve YAML source: "--- register # x.com\n  - <script>alert(1)</script>" [90m(0.16542ms)[39m[39m
[32m✔ YAML renderer uses original text, not markup or normalization [90m(0.770538ms)[39m[39m
[32m✔ only URL substrings become anchors; YAML text stays identical [90m(6.046056ms)[39m[39m
[32m✔ record titles, media cards and thumbnails are not external anchors [90m(4.999291ms)[39m[39m
[32m✔ stream and expanded records share the same real pre enclosure [90m(2.837648ms)[39m[39m
[32m✔ YAML source selection prefers original text and rejects flattened summaries [90m(3.951308ms)[39m[39m
[32m✔ YAML stream bypasses the clamped title class [90m(0.436434ms)[39m[39m
[32m✔ record search results use the shared renderer and a separate navigation anchor [90m(13.493958ms)[39m[39m
[32m✔ shared renderer keeps the complete original text mounted during disclosure [90m(3.404327ms)[39m[39m
[32m✔ YAML uses one CSS presentation and leads the expanded record page [90m(2.361311ms)[39m[39m
[32m✔ UTXO reads advance in configured order after HTTP/JSON failures and stop at success [90m(73.450065ms)[39m[39m
[32m✔ a stalled first provider is aborted and the coin GUI bridge automatically uses the next [90m(15.486851ms)[39m[39m
[32m✔ unknown providers, wrong networks, missing methods, and invalid UTXO payloads fall through [90m(5.946577ms)[39m[39m
[32m✔ an empty but valid UTXO list is a successful result, and explicit cross-checks still query every provider [90m(5.440426ms)[39m[39m
[32m✔ transaction lookups skip failed/stalled providers and return immediately on success [90m(10.598346ms)[39m[39m
[32m✔ broadcast failures try the next provider with exactly the same signed bytes [90m(4.786285ms)[39m[39m
[32m✔ a broadcast timeout advances to the next provider and passes cancellation to native fetch [90m(6.195654ms)[39m[39m
[32m✔ broadcast stops at first acceptance; total failure retains each attempt and uncertain outcome [90m(6.149518ms)[39m[39m
[32m✔ explicit caller cancellation stops the list instead of starting another provider [90m(5.305527ms)[39m[39m
[32m✔ Blockchair can supply normalized UTXOs and accept the same raw transaction as a final fallback [90m(8.701891ms)[39m[39m
[32m✔ Blockchair truncation and malformed acceptance responses are failures, not successful fallbacks [90m(5.201252ms)[39m[39m
[32m✔ raw previous-transaction lookups reject wrong hashes and fall through to verified bytes [90m(20.529934ms)[39m[39m
[32m✔ BlockCypher and Blockchair raw adapters preserve the configured provider order [90m(8.69482ms)[39m[39m
[32m✔ normal scanner start requests the rear camera instead of camera zero [90m(2.288078ms)[39m[39m
[32m✔ scanner handoff carries the public address and returns to Etch [90m(0.854987ms)[39m[39m
[32m✔ Etch exposes the derived address and an explicit thunderword search [90m(0.930498ms)[39m[39m
[32m✔ Etch loads its local QR library before the app, regardless of cache revision [90m(8.187317ms)[39m[39m
[32m✔ scanner handoff refreshes an already-current personal stream [90m(8.809087ms)[39m[39m
[32m✔ manual search refreshes an already-current personal stream [90m(4.75508ms)[39m[39m
[32m✔ restoring the same personal stream can skip a redundant network load [90m(4.417958ms)[39m[39m
[32m✔ empty handoffs do nothing and explorer failures reach the status message [90m(5.769983ms)[39m[39m
[32m✔ public QR renders only the receiving address, with phone-sized dimensions and medium correction [90m(3.271761ms)[39m[39m
[32m✔ an empty address or QR rendering failure reports an error without leaving a blank dialog open [90m(3.77973ms)[39m[39m
[32m✔ hosted Recast files match the recorded Mogwai distribution [90m(15.533711ms)[39m[39m
[32m✔ Recast runtime assets are self-contained and the tool is linked from Chisel [90m(7.250035ms)[39m[39m
[32m✔ SRT imports as independent phrase-level transcript with exact timestamps [90m(3.144201ms)[39m[39m
[32m✔ WebVTT settings and markup are stripped, no markup execution [90m(0.497819ms)[39m[39m
[32m✔ word timestamp JSON retains word-by-word timing and offset [90m(0.76152ms)[39m[39m
[32m✔ projects preserve transcripts, separate from 100 layout cue limit [90m(0.975756ms)[39m[39m
[32m✔ malformed and untimed captions are rejected [90m(1.213146ms)[39m[39m
[32m✔ Gomez ascii recovers meaningful presentation in closed and expanded records [90m(33.965431ms)[39m[39m
[32m✔ Gomez html recovers meaningful presentation in closed and expanded records [90m(27.761393ms)[39m[39m
[32m✔ Gomez legacy-image recovers meaningful presentation in closed and expanded records [90m(189.667628ms)[39m[39m
[32m✔ decoded image tags produce actual thumbnails without executing HTML handlers [90m(6.320692ms)[39m[39m
[32m✔ BlockCypher OP_RETURN script text appears in closed records even with a generic saved title [90m(55.373709ms)[39m[39m
[32m✔ all decoded OP_RETURN outputs remain visible as literal text beside media metadata [90m(10.149896ms)[39m[39m
[32m✔ cached OP_RETURN notes display in full before raw data loads without repeating the title [90m(3.744853ms)[39m[39m
[32m✔ BSV payload URLs are clickable while Markdown punctuation and HTML remain literal text [90m(4.588884ms)[39m[39m
[32m✔ binary OP_RETURN has a lossless encoding selector and no corrupted text in either view [90m(44.197919ms)[39m[39m
[32m✔ saved asset pictures use ordinary HTTP paths in closed and expanded records [90m(7.590638ms)[39m[39m
[32m✔ transaction-note metadata supplies the same media description and picture to both views [90m(8.984361ms)[39m[39m
[32m✔ rich record parsing binds metadata to the exact shared text and rejects malformed or oversized records [90m(2.319209ms)[39m[39m
[32m✔ ledger preview uses form values and exact outgoing bytes, while imported metadata supplies display fields only [90m(1.636446ms)[39m[39m
[32m✔ editing text or switching to HEX removes the previous record's title, picture and metadata [90m(2.022365ms)[39m[39m
[32m✔ preview matches Send normalization and rejects conflicting or invalid payload fields [90m(1.774899ms)[39m[39m
[32m✔ unsafe media links are inert and invalid metadata cannot break the working text draft [90m(1.214817ms)[39m[39m
[32m✔ the actual Portal renderer shows one image and full metadata, expands independently, and never inserts the draft into its live stream [90m(8.757296ms)[39m[39m
[32m✔ a sent record changes ledger color without changing visible content or layout, and survives refresh [90m(31.393037ms)[39m[39m
[32m✔ a fetched ledger result replaces the submitted data in the same row and later receipt updates retain it [90m(11.35129ms)[39m[39m
[32m✔ cached and submitted UTXO copies share chain/TXID identity while mainnet and testnet stay distinct [90m(2.622463ms)[39m[39m
[32m✔ closed Netflix rows show saved title, description and a small picture; expanded records put that picture first [90m(7.29807ms)[39m[39m
[32m✔ legacy Netflix preview metadata supplies the same picture to the closed and expanded views [90m(8.067464ms)[39m[39m
[32m✔ captured media titles remain visible without a local annotation and unsafe picture sources stay inert [90m(4.565615ms)[39m[39m
[32m✔ IPFS payload links retain original text and support configurable or native destinations [90m(1.80576ms)[39m[39m
[32m✔ record mode accepts one whole ID and hands it to catalog lookup without key derivation [90m(8.564142ms)[39m[39m
[32m✔ record mode rejects a full key; key4 still needs four distinct stickers [90m(4.655034ms)[39m[39m
[32m✔ artifact mode retains its chain address derivation path [90m(2.841152ms)[39m[39m
[32m✔ all scanner modes extract the same ID from a sticker URL without navigating to its host [90m(7.083353ms)[39m[39m
[32m✔ the same sticker remains usable in public lookup and key scans [90m(2.941052ms)[39m[39m
[32m✔ a scanned ID only navigates automatically to a previously selected private service [90m(13.574086ms)[39m[39m
[32m✔ launcher validates the endpoint and preserves a reverse proxy prefix [90m(2.152055ms)[39m[39m
[32m✔ DER round-trip preserves a compact 64-byte signature [90m(4.1829ms)[39m[39m
[32m✔ DER encoder adds a positive sign byte when scalar high bit is set [90m(4.625892ms)[39m[39m
[32m✔ DER encoder removes redundant scalar leading zeros [90m(0.619711ms)[39m[39m
[32m✔ DER decoder rejects non-minimal integers and trailing bytes [90m(1.662401ms)[39m[39m
[32m✔ backend boundary enforces 32-byte private keys and digests [90m(3.513353ms)[39m[39m
[32m✔ declining the actual send review prevents signing and broadcast [90m(6.268777ms)[39m[39m
[32m✔ an accepted transaction is signed and broadcast only after its review [90m(2.009996ms)[39m[39m
[32m✔ an indexed YouTube video exits before build, approval, signing or broadcast [90m(2.008727ms)[39m[39m
[32m✔ ordinary text bypasses YouTube lookup and uses the same reviewed signing path [90m(4.603836ms)[39m[39m
[32m✔ malicious minimum-fee response cannot change the fee or trigger a second signing flow [90m(3.463017ms)[39m[39m
[32m✔ manual signing also requires the audited review before invoking the signer [90m(2.128967ms)[39m[39m
[32m✔ accepted broadcasts insert their public Portal receipt and navigate to Portal [90m(3.28284ms)[39m[39m
[32m✔ rejected broadcasts create no optimistic Portal record and do not redirect [90m(1.859047ms)[39m[39m
[32m✔ YouTube subclass recognizes videos without matching hostile hostnames [90m(2.486364ms)[39m[39m
[32m✔ Share driver hands off a draft, not signing authority [90m(1.123027ms)[39m[39m
[32m✔ a shared video fills ASCII, clears conflicting hex, and opens Send without accessing keys or recipients [90m(7.574978ms)[39m[39m
[32m✔ query-based URL openers preserve complete URL text including ampersands and fragments [90m(2.758698ms)[39m[39m
[32m✔ missing, empty, and oversized handoffs leave the previous draft untouched [90m(7.818711ms)[39m[39m
[32m✔ a rich handoff goes to the preview only, preserves the text-only draft boundary, and is consumed once [90m(2.718289ms)[39m[39m
[32m✔ invalid rich metadata leaves the shared text usable and reports the preview error [90m(4.405383ms)[39m[39m
[32m✔ an indexed YouTube URL is routed by Portal before opening the Send workbench [90m(2.638576ms)[39m[39m
[32m✔ bundled static home icon exactly matches the canonical Chisel SVG fixture [90m(13.336224ms)[39m[39m
[32m✔ a static Apache mirror is enough; no FileProxy or Polygon request [90m(6.203949ms)[39m[39m
[32m✔ tampering with bytes, size or a pinned digest fails closed [90m(3.281198ms)[39m[39m
[32m✔ relative traversal, wrong media type and unsafe manifest URLs are rejected [90m(0.760489ms)[39m[39m
[32m✔ missing static material can be handled by caller without claiming Polygon provenance [90m(0.313782ms)[39m[39m
[32m✔ the exact currency directory is an HTTP source with FileProxy paths mapped to ordinary URLs [90m(8.919993ms)[39m[39m
[32m✔ directory listings add files omitted by an older portable index [90m(3.15719ms)[39m[39m
[32m✔ a directory alone is sufficient, including Chisel Base58 transaction filenames [90m(5.022769ms)[39m[39m
[32m✔ relative manifest bases stay under their HTTP/IPFS origin, with a fallback for legacy manifests [90m(1.509679ms)[39m[39m
[32m✔ hash validation uses the same manifest-relative paths [90m(17.194132ms)[39m[39m
[32m✔ wrong transaction data is rejected while another static source can supply the correct JSON [90m(1.427452ms)[39m[39m
[32m✔ a hung reader cannot hold fallback open even if fetch ignores abort [90m(1.491781ms)[39m[39m
[32m✔ a data root merges unindexed BSV files independently of FileProxy and scan manifests [90m(6.066554ms)[39m[39m
[32m✔ root directory discovery survives missing indexes and a forbidden Litecoin listing [90m(4.34893ms)[39m[39m
[32m✔ root discovery enumerates every published chain directory and skips external or nested links [90m(3.870562ms)[39m[39m
[32m✔ plain text inventories work without directory listings, indexes, or live services [90m(2.84655ms)[39m[39m
[32m✔ sticker URLs contain only the homepage and a bare hex fragment [90m(3.616885ms)[39m[39m
[32m✔ raw hex and previously printed sticker URLs remain readable [90m(1.824168ms)[39m[39m
[32m✔ invalid or ambiguous sticker values are rejected [90m(2.273385ms)[39m[39m
[32m✔ loading or reading a sticker URL never redirects or records a usage choice [90m(3.654402ms)[39m[39m
[32m✔ known transaction signatures remain byte-for-byte compatible [90m(497.382159ms)[39m[39m
[32m✔ CompactSize input/output/script lengths handle the 252/253 boundary [90m(53.051368ms)[39m[39m
[32m✔ malformed, duplicate, unsafe, and nonminimal transaction encodings fail closed [90m(1.909268ms)[39m[39m
[32m✔ previous witness transaction IDs exclude witness data; legacy signing rejects witness [90m(3.858574ms)[39m[39m
[32m✔ decimal amounts are exact and reject hex, exponent, rounding, and unsafe values [90m(1.109633ms)[39m[39m
[32m✔ input selection uses verified values, leaves unused coins alone, and rejects duplicates or large batches [90m(27.470475ms)[39m[39m
[32m✔ previous transaction hash, ownership, outpoint and local fee bounds are enforced [90m(6.295875ms)[39m[39m
[32m✔ raw audit catches explorer under-reporting, RPC output replacement and wrong fees before signing [90m(8.458206ms)[39m[39m
[32m✔ web URL allowlist rejects executable schemes, credentials and control-character evasions [90m(1.430085ms)[39m[39m
[32m✔ one canonical release value is shared by Chisel pages [90m(18.258679ms)[39m[39m
[32m✔ YouTube link renders thumbnail and only public identity information [90m(6.416838ms)[39m[39m
[32m✔ Go with no identity only reveals settings, without entering the send path [90m(3.77145ms)[39m[39m
[32m✔ Go with public address delegates to the existing audited Send button [90m(1.927626ms)[39m[39m
[32m✔ Cancel drops the unsent text and hex, returns to Portal, and never sends [90m(2.413694ms)[39m[39m
[32m✔ shared metadata title is shown only for the exact linked draft [90m(4.387216ms)[39m[39m
[32m✔ a saved UTXO choice restores the audited Send route [90m(2.323297ms)[39m[39m
[32m✔ saved local choice routes public text only, not UTXO Send [90m(2.253244ms)[39m[39m
[32m✔ saved metamask choice routes public text only, not UTXO Send [90m(1.804662ms)[39m[39m
[32m✔ saved polygon choice routes public text only, not UTXO Send [90m(2.255241ms)[39m[39m
[32m✔ an invalid saved publishing choice does not select an external wallet [90m(2.052255ms)[39m[39m
[34mℹ tests 525[39m
[34mℹ suites 0[39m
[34mℹ pass 525[39m
[34mℹ fail 0[39m
[34mℹ cancelled 0[39m
[34mℹ skipped 0[39m
[34mℹ todo 0[39m
[34mℹ duration_ms 20639.253988[39m
+ bash test.sh syntax
Vendor checksums and embedded legacy copy verified.
Driver matches its source modules.
tools/recorder/index.html: 1 inline script(s) parsed
tools/qrField/index.html: 1 inline script(s) parsed
records.html: 1 inline script(s) parsed
index.html: 2 inline script(s) parsed
evm.html: 1 inline script(s) parsed
qrScan.html: 1 inline script(s) parsed
+ bash test.sh python
test_ass_timestamps_and_highlights (test_recast_audio.RecastAudioTests.test_ass_timestamps_and_highlights) ... ok
test_audio_only_command_transcodes_opus_but_copies_aac (test_recast_audio.RecastAudioTests.test_audio_only_command_transcodes_opus_but_copies_aac) ... ok
test_audio_only_end_to_end_mp4 (test_recast_audio.RecastAudioTests.test_audio_only_end_to_end_mp4) ... skipped 'FFmpeg not installed'
test_audio_only_filtergraph_has_no_video_input (test_recast_audio.RecastAudioTests.test_audio_only_filtergraph_has_no_video_input) ... ok

----------------------------------------------------------------------
Ran 4 tests in 0.003s

OK (skipped=1)
+ python3 -m unittest discover -s tests -p test_archive*.py -v
test_counts_and_missing_paths (test_archive_audit.ArchiveAuditTests.test_counts_and_missing_paths) ... ok
test_paths (test_archive_audit.ArchiveAuditTests.test_paths) ... ok
test_independent_snapshot (test_archive_core.ReleaseTests.test_independent_snapshot) ... ok
test_bounded_pages_and_source_unchanged (test_archive_weekly.WeeklyTests.test_bounded_pages_and_source_unchanged) ... ok
test_iso_boundary_preserves_calendar_year (test_archive_weekly.WeeklyTests.test_iso_boundary_preserves_calendar_year) ... ok

----------------------------------------------------------------------
Ran 5 tests in 0.339s

OK
+ npm ci --ignore-scripts --no-audit --no-fund
(node:2434917) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
(Use `node --trace-deprecation ...` to show where the warning was created)
[?25l([107;97m#########[0m[100;90m⠂⠂⠂⠂⠂⠂⠂⠂⠂[0m) ⠼ reify:@noble/secp256k1: [32;40mtiming[0m [35mreify:loadBundles[0m Completed in 0ms[0m[K([107;97m#########[0m[100;90m⠂⠂⠂⠂⠂⠂⠂⠂⠂[0m) ⠼ reify:@noble/secp256k1: [32;40mtiming[0m [35mreify:loadBundles[0m Completed in 0ms[0m[K([107;97m#########[0m[100;90m⠂⠂⠂⠂⠂⠂⠂⠂⠂[0m) ⠼ reify:@noble/secp256k1: [32;40mtiming[0m [35mreify:loadBundles[0m Completed in 0ms[0m[K[K[?25h
added 1 package in 264ms
+ bash test.sh parity

> chisel-secp256k1-migration@0.0.0 test
> node --test parity.test.mjs transaction-parity.test.mjs

[32m✔ Noble adapter and Chisel elliptic derive the same public keys [90m(72.941472ms)[39m[39m
[32m✔ Noble adapter matches legacy deterministic low-S signatures on ordinary vectors [90m(73.142222ms)[39m[39m
[32m✔ Noble adapter verifies legacy signatures and legacy elliptic verifies Noble signatures [90m(104.567823ms)[39m[39m
[32m✔ Noble reproduces the exact legacy signed raw transaction [90m(161.165158ms)[39m[39m
[34mℹ tests 4[39m
[34mℹ suites 0[39m
[34mℹ pass 4[39m
[34mℹ fail 0[39m
[34mℹ cancelled 0[39m
[34mℹ skipped 0[39m
[34mℹ todo 0[39m
[34mℹ duration_ms 761.868989[39m
+ bash build.sh verify
Verified compiled Chisel artifact matches source and creation hash
+ git add -A
+ git diff --cached --stat
[?1h= AGENTS.md                                                       |   6 [32m+[m[31m-[m[m
 README.md                                                       |   6 [32m+[m[31m-[m[m
 REFACTOR-MAP.md                                                 |  42 [32m+++++[m[31m-----[m[m
 ctp500-test.html                                                |   2 [32m+[m[31m-[m[m
 dist/chisel-driver.js                                           |  36 [32m++++[m[31m----[m[m
 dist/chisel-driver.manifest.json                                |  44 [32m+++++[m[31m-----[m[m
 dist/chisel-driver.sha256                                       |   2 [32m+[m[31m-[m[m
 docs/ARCHITECTURE.md                                            |  10 [32m+[m[31m--[m[m
 docs/ARCHIVE_RELEASES.md                                        |   4 [32m+[m[31m-[m[m
 docs/BSV-PROTOCOL-REGISTRY.md                                   |   2 [32m+[m[31m-[m[m
 docs/BSV-SUPPORT-DIRECTION.md                                   |   4 [32m+[m[31m-[m[m
 docs/CHISEL_SEND_HYDRATION_PLAN_2026-11-17.md                   |   6 [32m+[m[31m-[m[m
 docs/EVM_CONTRACT_WORKBENCH.md                                  |  12 [32m+[m[31m--[m[m
 docs/GOMEZ-READER.md                                            |   4 [32m+[m[31m-[m[m
 docs/PORTAL_QUEUE.md                                            |   4 [32m+[m[31m-[m[m
 docs/PORTAL_STORE.md                                            |   6 [32m+[m[31m-[m[m
 docs/PORTAL_VIEW.md                                             |   2 [32m+[m[31m-[m[m
 docs/PWA_INSTALL_FOLLOWUP_2026-11-16.md                         |   4 [32m+[m[31m-[m[m
 docs/SECP256K1_MIGRATION.md                                     |  16 [32m++[m[31m--[m[m
 docs/SHARED_TRANSFORM.md                                        |   6 [32m+[m[31m-[m[m
 docs/origin-print.html                                          |  14 [32m++[m[31m--[m[m
 docs/origin.md                                                  |   8 [32m+[m[31m-[m[m
 docs/refactor-phases.md                                         |   4 [32m+[m[31m-[m[m
 evm.html                                                        |  14 [32m++[m[31m--[m[m
 identity.html                                                   |  12 [32m+[m[31m--[m[m
 index.html                                                      | 124 [32m++++++++++++++[m[31m--------------[m[m
 app.js => js/app.js                                             |   4 [32m+[m[31m-[m[m
 blockchair-doge.js => js/blockchair-doge.js                     |   0[m
 chisel.activity-monitor.js => js/chisel.activity-monitor.js     |   0[m
 chisel.ai-context.js => js/chisel.ai-context.js                 |   0[m
 chisel.bitcoin-family.js => js/chisel.bitcoin-family.js         |   0[m
 chisel.bsv.media.js => js/chisel.bsv.media.js                   |   0[m
 chisel.bsv.write.js => js/chisel.bsv.write.js                   |   0[m
 chisel.bundle.js => js/chisel.bundle.js                         |   0[m
 chisel.debug.js => js/chisel.debug.js                           |   0[m
 chisel.digibyte.js => js/chisel.digibyte.js                     |   0[m
 chisel.ecash.js => js/chisel.ecash.js                           |   2 [32m+[m[31m-[m[m
 chisel.evm.chisel.js => js/chisel.evm.chisel.js                 |   0[m
 chisel.evm.contracts.js => js/chisel.evm.contracts.js           |   0[m
 chisel.evm.decode.js => js/chisel.evm.decode.js                 |   0[m
 chisel.evm.local.js => js/chisel.evm.local.js                   |   0[m
 chisel.evm.share.js => js/chisel.evm.share.js                   |   0[m
 chisel.evm.write.js => js/chisel.evm.write.js                   |   0[m
 chisel.evm.write.ui.js => js/chisel.evm.write.ui.js             |   0[m
 chisel.header-identity.js => js/chisel.header-identity.js       |   0[m
 chisel.identity.js => js/chisel.identity.js                     |   0[m
 chisel.interactions.js => js/chisel.interactions.js             |   0[m
 chisel.interactions.ui.js => js/chisel.interactions.ui.js       |   0[m
 chisel.js => js/chisel.js                                       |   4 [32m+[m[31m-[m[m
:[K[K chisel.litecoin.js => js/chisel.litecoin.js                     |   6 [32m+[m[31m-[m[m
:[K[K[HM AGENTS.md                                                       |   6 [32m+[m[31m-[m[m
[50;1H[K:[K[K[?1l>Candidate staged. Review, commit and push manually.
+ git worktree remove --force /tmp/chisel-layout-7asxsiiv/candidate
[?2004hjohn@rigler:~/mnt/chisel/debug$ 
[?2004l[?2004hjohn@rigler:~/mnt/chisel/debug$ git push
[?2004lEverything up-to-date
[?2004hjohn@rigler:~/mnt/chisel/debug$ ecit[K[K[Kxit
[?2004lexit

Script done on 2026-12-10 23:25:53+00:00 [COMMAND_EXIT_CODE="0"]
