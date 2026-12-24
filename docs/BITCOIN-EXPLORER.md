# Bitcoin Explorer

Open [the Bitcoin explorer](https://johnrigler.github.io/chisel/bitcoin.html)
from Chisel’s Bitcoin home, or bookmark its address / transaction fragment.
This view is read-only and queries Mempool.space’s Bitcoin mainnet Esplora
API and falls back once to Blockstream on transport failure or a server error, not after a rate limit. It does not invoke a wallet, use FileProxy for ledger reads, queue publication, or
broadcast. Refresh is manual; older confirmed transactions load in pages.
Figures reflect the provider's current mainnet view, including pending
activity separately from confirmed balances.

OP_RETURN pushes use Chisel’s existing payload decoder. Decoded text and
script bytes remain inert. Only explicit HTTP(S) URLs are offered as external
links with visible hostnames. The ID appears in expanded details, not in the card summary. Address-history cards start collapsed; a
direct transaction link starts expanded. Expanded cards show decoded text,
script bytes, inputs and outputs. Recognized YouTube posts get a small
large thumbnail from YouTube's fixed image host with no referrer. The title
and channel are off-chain metadata: prefer the Portal's existing local cache
and FileProxy's existing YouTube metadata endpoint, falling back to the
Portal's two oEmbed sources if unavailable. Reads are bounded and card
rendering doesn't wait for them. Only the recognized video URL goes to these
metadata services. Play opens YouTube; Share record shares or copies the
public transaction link. Neither reacts on-chain. Other ledger
URLs are not loaded as previews. No HTML execution or embedded player.
Links can lead to untrusted destinations.

If a Bitcoin mainnet public address is loaded in Chisel, **Open your Bitcoin
history** is available in the Identity area (and on the Bitcoin home). The
address view surfaces the newest recognized direct YouTube URL found in an
outgoing transaction among loaded rows. This is a ledger observation, not
a claim about who authored the text or what is playing now.

**Save Chisel record** downloads the same `chisel-record-v1` format used by
the main Portal and static broadcast-page generator. **Open in Chisel
Portal** opens the native record view, including its existing cache controls
when FileProxy is connected. Saving, sharing a link, or caching a record is
not the same as publishing it to a public feed.

A future explicit feed publishing action should reuse verified archive
admission: an unconfirmed item may be saved as a draft, but publication
must wait for native transaction and block-membership verification and
a public readback. No Thunderword payment or rebroadcast is needed to
reference a transaction that is already on Bitcoin. This explorer does
not introduce a second archive writer.

## Chain-native actions

Keep Play and Share separate from ledger writes. The Bitcoin Explorer does not
claim that a local Like is a Bitcoin transaction. Only show a chain-native
reaction where the record identifies the exact target protocol and the chain
has a verified action and wallet-review flow. In particular, MVC MetaID and
eCashChat need distinct target resolution and action support; don't reuse a
Bitcoin transaction ID as a protocol-specific post reference.

## ProofOfWork.me records

Use `protocol:pow` in Portal search to isolate this family among the loaded
Bitcoin records. Before a curated archive row loads its native outputs, its
label is based on the saved protocol hint. The detail panel depends on the
actual OP_RETURN bytes. It recognizes public Mail (`pwm1`), Boost (`pwb1`),
including explicit tip references and their declared amounts, and supported ID and DNS registry event labels. A post and its identical Mail
copy are shown once for reading; both native outputs remain available. Reply
and quote anchors open other Bitcoin records in Chisel. The
[upstream protocol notes](https://github.com/proofofworkme/ProofOfWork.Me#op_return-protocol)
describe the application wire formats. This viewer does not resolve identity
or DNS state, verify token/payment claims, open attachments, execute posted
HTML, sign or send. Normal Bitcoin transfers and media records remain separate.

## Personal visibility

**Hidden records** holds the **Hide ProofOfWork.me** group filter and the list
of individually hidden Bitcoin transactions. Tap **Hide** on a Bitcoin row or
card and **Unhide** beside the saved item to restore it. A record can still be
opened directly while hidden from the history. Settings are shared by the
Portal and Explorer on the same origin and browser profile, not across
devices; they do not change transaction totals, the linked archive, or the
ledger. The group filters remain independent of individual hides.

**Hide PSVTEST (all currencies)** is enabled by default beside ProofOfWork.me.
It matches the complete version-one message `PSVTEST|1|<currency>|<digits>|<digits>`,
regardless of the record’s chain, year, block or transaction ID. A mention of
PSVTEST in ordinary prose is not a match. Uncheck it to restore these rows.
The Portal stream and gallery use the same filter; direct record access and
archive custody remain intact.

## Vocaroo

Native Bitcoin OP_RETURN Vocaroo links receive an audio card when expanded.
The card opens a dedicated audio reader and plays only on request, from the
fixed HTTPS Vocaroo media host. The explicit Save original MP3 action downloads
a bounded, MIME/header-checked copy, and retains it in a separate browser
cache when available. The first saved recording is not a new wire protocol.
Reference links return to the existing Bitcoin record, where Chisel's quick
notes and comments retain their normal identity and review behavior. No
automatic archive publication, broadcast, autoplay, or generic external
media retrieval is performed.
