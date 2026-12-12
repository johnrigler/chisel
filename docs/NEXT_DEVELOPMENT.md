# Chisel: Next Development Sequence

## Active: MVC protocol inventory and read-only agent discovery

The [tools/metaapp proposal](../tools/metaapp/README.md) preserves the example PIN, portable reader and upstream pull request strategy. Read-only discovery resumed 2026-12-12. First inventory uses loaded MVC records and preserves native custody unchanged. Next: independently verify actual identity/app PINs, inspect exact protocol definitions and derive provenance-bearing relationships from native records. Upstream pull requests and app execution remain deferred.

## Current archive ingestion priority: December 9, 2026

Follow the [shared transaction-first Skulker contract](FEDERATED_ARCHIVES.md#shared-transaction-first-skulker-contract-2026-12-09).
Generalize the MVC pilot without adopting its complete-block commit
requirement as the common design. Use a sparse DigiByte fixture as a
second adapter acceptance case; selected transactions are independent
custody units and gaps are normal. Implement binary/JSON coexistence
and recoverable directory browsing without requiring a complete
catalog. Keep the existing SQLite and BSI decisions below.

## Earlier priority: December 2, 2026

Follow [federated annual archives and ledger recovery](FEDERATED_ARCHIVES.md).
Shared BSV thumbnail preservation and a static image gallery are
implemented. The shared JavaScript interpreter and Node runner are
in [SHARED_TRANSFORM.md](SHARED_TRANSFORM.md). Next is a read-only browser SQLite experiment on an
immutable annual snapshot. Public
reads must work with FileProxy stopped. [Binary block selections](BLOCK_SELECTION.md)
are a recorded design for later ledger-based archive rehydration, not
an immediate implementation task. M64 remains deferred.


## TODO: Binary block selection index (BSI / hex block record)

Status: design saved; implementation deferred until the browser SQLite
read experiment is working. Search terms: interesting transactions in a
block, hex block record, skip8, FF continuation, ledger rehydration.

- [ ] Implement a small binary encoder/decoder for selected transaction
  ordinals in an identified ledger block (network and block height).
- [ ] Use one-byte skips: 00..FE skip then select; FF skips 255 without
  selecting. Store native bytes, not ASCII hex, JSON or Base64.
- [ ] Test against a real historical BSV block and recover its selected
  TXIDs using the original consensus transaction order.
- [ ] Define deterministic obviously unspendable subject addresses for
  finding selection publications by target ledger, year or block.
- [ ] Support append-only revisions and independent curator selections;
  allow readers to replace, combine or ignore later publications.
- [ ] Rehydrate a fresh annual transaction archive and rebuild SQLite
  from the selected ledger records, without the original repository.

Canonical design: [BLOCK_SELECTION.md](BLOCK_SELECTION.md).
The original ledger is the external transaction dictionary. Preserve
complete payloads separately when independent archival value warrants
it. A selection record alone cannot recover unavailable ledger data.

Current Bitcoin/BSV work follows [the November 20 phased plan](BITCOIN-BSV-PHASES.md).
M64 development is deferred. The M64 sequence below is historical, not the next
implementation priority.

Status: historical roadmap snapshot, last revised 2026-10-06.

> This document preserves the sequence and assumptions at that date. Some status claims, including statements that the initial Polygon dictionary deployment is still pending, are no longer a reliable description of November 2026 work. Check [the 2026-11-15 infrastructure audit](INFRASTRUCTURE_AUDIT_2026-11-15.md), the current code and concrete chain deployment records before interpreting a listed task as unfinished.

This is the durable order of operations for the next Chisel work. The goal is to keep Chisel useful while turning M64 from an experimental compression feature into a stable recovery substrate without turning any one ledger or carrier into a required platform.

## Current baseline

- Portal public reads are intended to survive without fileProxy. Static/bundled/public ledger sources are the public runtime path; fileProxy remains a local write/import/SQLite helper.
- A small GitHub Actions regression floor is active. Do not broadly refactor signing, serialization, fee selection, UTXO selection, or broadcast until representative transaction fixtures exist.
- M64 v3 is the only active user-facing artifact format. The old v2 staging UI was replaced by a v3 Dark Star Z host; historical v2 codec/validator and tests remain in source pending targeted removal.
- M64 v3 now has an executable schema, external dictionary references, canonical byte count and SHA-256 integrity metadata. The standalone Dark Star Z viewer supports local graphics, read-only IPFS hydration and chain-aware dictionary reads, explicit execution, wallet-authorized vocabulary insertion, and session-only Pinata uploads. Its live browser integrations still need field testing.
- `js-canonical-v1` is an explicit conservative JavaScript adapter. It rejects syntax the old mini-canonicalizer cannot safely handle instead of silently changing it.
- `m64.dictionary.js` defines a transport-neutral resolver and append-only in-memory reference provider.
- `m64.v3.js` proves JavaScript -> canonical source -> dictionary IDs -> M64 -> v3 artifact -> hydrate -> byte/hash verification, including Dark Star.
- The first Polygon/EVM resolver provider and permissionless append-only Solidity dictionary are implemented. The same contract now also exposes a generic indexed Packet event/log carrier with opaque bytes. No real Polygon deployment has occurred yet.
- Chisel's carrier rule is now explicit: MacDougall/UTXO encodings, EVM state/logs/calldata, IPFS, Ravencoin-style metadata, HTTP/static files, and future adapters are peer publication surfaces. Artifacts should not depend on the carrier that happened to publish them.

## 1. Regression floor

Status: first tranche implemented and running in GitHub Actions.

Covered now:

- M64 byte encode/decode round trip;
- stage/hydrate equality;
- dictionary indexes above 63;
- external dictionary resolution;
- malformed/reserved encoding rejection;
- v2/v3 artifact validation;
- JavaScript adapter safety, including Dark Star;
- append-only in-memory dictionary behavior;
- end-to-end v3 publish/hydrate/integrity;
- EVM resolver behavior and duplicate-term reuse;
- Solidity dictionary and generic Packet carrier surface checks;
- pinned Solidity compilation;
- captured deployment-bytecode equality against fresh compiler output;
- browser inline-script syntax checks, including the packet console;
- fileProxy Python syntax checks.

Still add incrementally:

- WIF -> known address for each supported UTXO chain;
- known raw transaction -> deterministic decode;
- known inputs -> deterministic signed raw transaction;
- MacDougall/unspendable generation;
- one provider-normalization fixture per supported chain;
- Portal static dataset normalization/merge fixtures.

Safety rule: do not perform broad transaction-core rewrites before those fixtures exist.

## 2. M64 v3 protocol

Status: client protocol loop implemented; first real shared dictionary deployment pending.

Current artifact shape:

```json
{
  "kind": "chisel-m64-artifact",
  "version": 3,
  "language": "javascript",
  "languageVersion": "es2026",
  "codec": "m64-dict-v1",
  "canonicalizer": "js-canonical-v1",
  "dictionary": {
    "kind": "ledger-dictionary",
    "ref": "eip155:137:0x...",
    "version": 1,
    "language": "javascript"
  },
  "runtime": "CHISEL-PURE1",
  "entry": "a",
  "payload": "<M64>",
  "canonicalBytes": 0,
  "sha256": "<64 lowercase hex characters>"
}
```

`m64-dict-v1` fixes the transport alphabet to:

```text
ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_
```

Protocol boundaries to preserve:

- dictionary identity says which shared vocabulary an artifact uses;
- artifact `languageVersion` and `canonicalizer` belong to the artifact, not the dictionary contract;
- M64 transport remains independent of JavaScript, Polygon, ethers, IPFS, MacDougall, Ravencoin, or any one provider;
- new artifacts are v3 with an external dictionary reference; no new v2 artifact packaging. Keep historical decoder code isolated until its remaining consumers and tests are removed.

## 3. JavaScript adapter

Status: explicit safe-subset boundary implemented.

`m64.javascript.js` exposes:

```text
inspectJavascriptV1(source)
canonicalizeJavascriptV1(source, identifierMap)
JS_CANONICAL_V1.id
```

`js-canonical-v1` accepts the current Dark Star source and ordinary division. It rejects template literals, regex literals/ambiguous slash positions, unterminated strings/comments, and unbalanced parentheses discovered by preflight.

Do not widen this adapter casually. Every newly accepted lexical form needs regression fixtures showing that canonicalization does not silently alter it.

Future physical extraction may continue toward:

```text
m64.core.js          byte transport and varuint references
m64.dictionary.js    resolver semantics
m64.javascript.js    JavaScript source adapter
m64.artifact.js      artifact validation/integrity fields
m64.v3.js            v3 publish/hydrate orchestration
m64.js               compatibility facade
```

Preserve `ChiselM64` compatibility while moving internals.

## 4. Shared ledger dictionary and generic packet log

Status: client resolver, in-memory provider, Polygon/EVM provider, Solidity contract, CI compile, captured bytecode, deployment UI, and generic Packet log surface implemented. First on-chain deployment is the next external action.

Resolver API:

```text
describe()
idForTerm(term)
termForId(id)
ensureTerm(term)
ensureTerms(terms[])
```

Polygon dictionary API:

```text
language()
dictionaryVersion()
termCount()
lookupTerm(id)
lookupId(term)
addTerm(term)
addTerms(terms[])
```

Generic event carrier:

```solidity
event Packet(
    bytes32 indexed namespace,
    bytes32 indexed objectId,
    uint256 indexed part,
    address publisher,
    bytes data
);

publishPacket(namespace, objectId, part, data)
```

Contract invariants:

- permissionless writes;
- append-only stable dictionary IDs;
- no owner/admin path;
- no edit, delete, or renumber operation;
- duplicate dictionary terms reuse the existing ID;
- empty dictionary terms rejected;
- batch dictionary insertion supported;
- Packet payload bytes live only in EVM log history, not contract storage;
- namespace/objectId/part are generic searchable routing fields;
- the contract assigns no meaning to M64, thunderwords, CIDs, JavaScript, or other packet conventions;
- M64 logic remains client-side.

Polygon dictionary identity is:

```text
eip155:137:0x<contract-address>
```

Operational files:

- `tools/m64Artifact/contracts/M64Dictionary.sol`
- `tools/m64Artifact/contracts/M64Dictionary.compiled.json`
- `tools/m64Artifact/m64.dictionary.evm.js`
- `tools/m64Artifact/deploy-dictionary-polygon.html`
- `tools/m64Artifact/dictionary-polygon.html`
- `tools/m64Artifact/packet-polygon.html`
- `tools/m64Artifact/POLYGON_DICTIONARY.md`
- `tools/m64Artifact/CARRIER_MODEL.md`

The normal deployment path must use the captured CI-tested bytecode. Do not switch to an ad-hoc Remix/browser compilation as the canonical path.

## 5. Carrier-neutral publication and bootstrap reader

Status: architecture recorded; generic EVM log carrier implemented; bootstrap reader remains a next-stage tool.

Thunderwords are conventions, not storage types. A recognizable `0x1111...`-style marker may be used as an EVM namespace topic, an object/stream identifier, text in an IPFS manifest, a MacDougall convention, or another locator. Chisel may provide convenience helpers, but it should not require one placement.

A future bootstrap reader should be deliberately small ASCII/minified JavaScript whose job is only:

```text
recognize locator
  -> read carrier
  -> resolve dictionary if needed
  -> decode M64
  -> verify integrity
  -> return artifact
```

That bootstrap can itself be replicated across many carriers. The useful property is recoverability without a privileged hosted service, not loyalty to a particular ledger.

## 6. Immediate live experiment

After this pre-deployment carrier patch is merged, the next user action is one wallet-signed Polygon deployment from `deploy-dictionary-polygon.html`.

After deployment:

1. record the returned `eip155:137:<address>` descriptor;
2. verify `language() == "javascript"`, dictionary version 1, and initial term count 0;
3. add a small seed vocabulary through the dictionary console;
4. publish a tiny Packet under a chosen namespace/object ID and read it back through `packet-polygon.html`;
5. build a small v3 JavaScript artifact against the live resolver;
6. hydrate it from the live contract and verify `canonicalBytes` and SHA-256;
7. publish/reference that artifact through one or more carriers;
8. use `elliptic` or a selected browser subset as the second serious reconstruction test;
9. continue with Dark Star and selected Chisel modules;
10. retain deployment tx, block, contract address, gas used, packet gas, and seed-write gas as measurement data.

No production vocabulary needs curation. If strangers add terms later, Chisel may simply reuse those IDs. They cannot change the meaning of existing IDs. Unknown packet namespaces can simply be ignored by readers that do not understand them.

## 7. Measure compression and ledger cost

Status: immediately after the first live dictionary/packet carrier is deployed.

Produce repeatable reports containing:

```text
original source bytes
canonical source bytes
abstract dictionary-stream bytes
M64 characters / UTF-8 bytes
v2 embedded dictionary bytes
v3 artifact bytes
new dictionary terms added
reused dictionary terms
packet/chunk count
packet payload bytes
ledger calldata/log bytes
dictionary gas used
packet/artifact publish gas/cost
hydration equality/hash
```

Corpus:

- small ordinary JavaScript function;
- `elliptic` browser build or selected reconstructable subset;
- Dark Star raster renderer;
- MIDI generator;
- image/pattern generator;
- selected Chisel modules;
- eventually the smallest recoverable Chisel subset.

The important metric is the marginal cost of a new program after most vocabulary already exists on-ledger, not merely whether M64 beats gzip.

## 8. Recursive Chisel rebuild

Do not encode the whole repository first.

Milestones:

1. identify the smallest subset that can locate one ledger/carrier artifact and hydrate M64;
2. represent that subset through the dictionary/carrier model;
3. reconstruct it without loading the original source files;
4. use the reconstructed subset to retrieve a second, larger artifact;
5. reconstruct elliptic/EC primitives or another real dependency and prove useful runtime behavior;
6. repeat toward the intended Chisel tool tree;
7. reconstruct a canonical directory/tree;
8. compare a recorded tree hash and later a deterministic IPFS/CAR root CID.

Success changes M64 from compact storage into part of Chisel's recovery substrate.


## 9. eCash messaging, subscriptions, and identity provenance

Status: design notes captured from live CashTab/XEC experiments; no Chisel implementation yet.

A live CashTab experiment showed several distinct behaviors that Chisel should treat separately:

- CashTab's "Stake" flow can be a UI wrapper around an Agora purchase of a third-party token such as XECX, not a native consensus staking operation.
- XECX reward payments arrive as ordinary XEC transactions and can therefore be independently verified from address history through Chronik rather than trusted from wallet UI labels.
- unsolicited broadcasters can send tiny XEC outputs plus OP_RETURN/application metadata so that a message appears in wallet transaction history;
- CashTab may mark such transactions as possible spam/scam, but a binary warning does not explain provenance;
- one observed broadcaster used the chain for delivery while routing replies toward mutable Web2 identities such as Telegram, short URLs, and GitHub accounts. That breaks the strongest identity continuity available in the transaction itself.

This suggests a Chisel communication layer built around explicit consent and address-rooted identity.

Candidate message types:

```text
MSG
REPLY
SUB
UNSUB
CLAIM
ACK
```

A subscription should be an actual transaction from subscriber to publisher, for example a tiny XEC payment plus a Chisel marker. The subscriber address then becomes the return route and the ledger becomes the subscription history.

A publisher may broadcast efficiently with one transaction containing:

- one shared OP_RETURN or locator payload;
- many tiny subscriber outputs;
- a sequence number or object identifier;
- optionally an IPFS CID or another carrier-neutral content reference.

The whole publication should not be duplicated into every output. The payment/output is the notification primitive; larger content may live on IPFS or another carrier and be verified by hash/signature.

Trust state should be derived from history instead of reduced to a generic spam flag:

```text
unknown sender
    -> unsolicited

address I previously paid with SUB
    -> subscribed

sender I have replied to
    -> conversational

signed identity claim present
    -> claimed external identity

UNSUB seen later
    -> muted/unsubscribed
```

Chisel should preserve the difference between a sender address and claims made by that sender. Telegram handles, GitHub usernames, websites, names, and avatars are mutable external claims, not the root identity.

A claim can be represented conceptually as:

```text
CLAIM github=johnrigler
CLAIM telegram=@example
CLAIM url=https://example.org
```

The useful proof is that the same key/address that emits the message also emits or signs the claim. Reciprocal proof on the external service is stronger still.

Chisel should therefore present provenance directly, for example:

```text
Sender: <address>
Prior relationship: none / subscribed / replied
Messages seen: <count>
Shortened external link: yes/no
Claimed identities:
  GitHub <name>    signed by sender
  Telegram <name>  signed by sender
External link owner matches claimed identity: unknown / yes / no
```

Do not infer that a short-link destination, Telegram account, GitHub repository owner, and on-chain broadcaster are the same entity merely because free-form text connects them.

The live eCash experiment also suggests a useful anti-spam rule: payment itself can be part of the rate limiter. A Chisel inbox may accept a message when the sender is subscribed/trusted, or require a configurable minimum amount from unknown senders. Unknown message-bearing dust may be collapsed by default rather than rendered with the same prominence as established contacts.

Chronik is the preferred eCash read path for this work. The implementation goal is to classify raw address history into explicit Chisel semantics without depending on CashTab rendering.

## Technical debt policy

Ordinary Chisel debt still includes browser-global integration, large UI controllers, legacy pages, provider duplication, compatibility entry points, and satellite tools. Do not make cleanup an end in itself.

Refactor when:

- debt blocks a roadmap milestone;
- a regression fixture makes the extraction safe;
- duplication caused a concrete failure;
- a public runtime dependency can be removed; or
- a compatibility boundary can be preserved while internals simplify.

Otherwise prefer the protocol milestone over aesthetic restructuring.

## Immediate next code after first deployment

Build the repeatable compression/gas report and a live-v3 publish/hydrate page using the deployed dictionary descriptor. Then add the tiny carrier-aware bootstrap reader and exercise a real dependency such as elliptic before attempting a much larger recursive Chisel rebuild.

## Related documents

- `tools/m64Artifact/CARRIER_MODEL.md` - carrier-neutral publication, thunderwords, bootstrap reader, and elliptic reconstruction direction.
- `tools/m64Artifact/POLYGON_DICTIONARY.md` - EVM dictionary and generic packet/log implementation.
- `tools/m64Artifact/LEDGER_IPFS_ARCHITECTURE.md` - ledger/dictionary/IPFS architecture notes.
- `tools/m64Artifact/SELF_REBUILD.md` - staged recursive recovery direction.
- `docs/refactor-phases.md` - conservative general refactor sequence.
- `REFACTOR-MAP.md` - executable-source dependency/refactor inventory.
