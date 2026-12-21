# Bitcoin Explorer

Open [the Bitcoin explorer](https://johnrigler.github.io/chisel/bitcoin.html)
from Chisel’s Bitcoin home, or bookmark its address / transaction fragment.
This view is read-only and queries Mempool.space’s Bitcoin mainnet Esplora
API and falls back once to Blockstream on transport failure or a server error, not after a rate limit. It does not invoke a wallet, use FileProxy, queue publication, or
broadcast. Refresh is manual; older confirmed transactions load in pages.
Figures reflect the provider's current mainnet view, including pending
activity separately from confirmed balances.

OP_RETURN pushes use Chisel’s existing payload decoder. Decoded text and
script bytes remain inert. Only explicit HTTP(S) URLs are offered as external
links with visible hostnames. Address-history cards start collapsed; a
direct transaction link starts expanded. Expanded cards show decoded text,
script bytes, inputs and outputs. Recognized YouTube posts get a small
thumbnail from YouTube's fixed image host with no referrer. Other ledger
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
