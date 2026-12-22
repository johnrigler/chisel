# Polygon address explorer

Open the sender of a Polygon transaction from the decoded record in the
Portal, or use the address lookup from Polygon home. This is Polygon mainnet
(137) only. The sender link requires a matching transaction hash and explicit
Polygon chain context; it is not inferred from a Thunderword or payload text.

The address page reads native POL balance through fixed Polygon RPCs and checks
their chain ID. It attempts paginated public top-level transaction history from
Polygon Blockscout. If the index is blocked or offline, the page says so,
keeps the linked transaction independently readable through Polygon RPC, and
links to PolygonScan's address page. Token transfers and internal calls are
not part of the indexed list. Values are not rounded to JavaScript floats.

The linked note stays in the original Portal record. No credentials, wallet
connection, signing, paid provider use, or writes are involved.

## Address profiles

The viewer automatically follows a validated history cursor up to five pages
(250 rows per visit), using Blockscout or the user's already configured
Etherscan browser key if Blockscout is unavailable. Etherscan must support
Polygon for that key; no FileProxy operator token or paid override is used.
Reached-end refers only to the index response, not complete chain coverage.
The summary counts unique top-level transactions and describes direction,
recognized Thunderword destinations, observed calldata, provider-reported
methods and frequent counterparties. These are address patterns, not proof of
an owner's identity or motives.

A native Polygon RPC verifies the linked sender and matching transaction
before keeping a local reference to a Thunderword hit. The save control
downloads the currently loaded profile with its coverage indicator and
source. No automatic broadcasts, archive publication, or repository changes
are made by the viewer.
