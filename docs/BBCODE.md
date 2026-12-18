# BBCode ledger reading

Chisel's shared Portal renderer recognizes a conservative BBCode subset in readable
ledger content independently of the chain. This is a derived view, not a new
record protocol or a change to transaction construction.

| Tag | Presentation |
|---|---|
| `[b]`, `[i]`, `[u]`, `[s]` | Bold, italic, underline, strikethrough |
| `[quote]` or `[quote=author]` | Quoted text |
| `[code]` | Literal code, without nested tag interpretation or linkification |
| `[url]` or `[url=destination]` | Validated HTTP(S) or IPFS link |
| `[img]` | Explicit image navigation link, never a background request |
| `[twt]` | eCashChat X/Twitter numeric status ID (including a share-query suffix) |

Tags are case insensitive and must be balanced. Unknown tags remain literal;
malformed markup or excessive nesting/length falls back to ordinary text. Raw
HTML and scripts never become DOM markup. Only the existing safe URL policy is
used for explicit destinations. A tweet link uses its canonical numeric ID;
the original share suffix remains intact in the source, not in the destination.
No external embed libraries, frames, or automatic image loads are introduced.

The record view offers COPY SOURCE for interpreted markup. Native OP_RETURN
script, message, HEX and Base64 remain unchanged. Explicit YAML continues to
use the literal shared preformatted renderer; multiline BBCode retains its
whitespace in a preformatted enclosure.

Regression fixture: eCash block 898289 (2025), transaction
`4b3a736a215e9827297f9fdc298f33f5b63f6a94a85fb716f2cc09b79698facf`.
The test verifies the original transaction ID, decodes its separate
`chat` / `post` pushes and renders the X post ID `1926433340103573973`.

This is not a complete specification of eCashChat's custom tags. Expand only
with verified examples and regression fixtures.
