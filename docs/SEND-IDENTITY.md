# Identity and Send

With **BIP44 (currency-specific)** selected in Identity, opening Send passes
only the supported public addresses and their paths for the selected index,
once and in the same tab. It passes neither the seed nor any private key.
On a currency change, Send shows that currency’s child address and locks the
previous signer. Networks without an account for that profile stay unselected
for signing rather than reusing a key.

**Unlock from saved seed** requests a credential from the browser’s password
manager. The credential identifier, selected path and exact derived address
must match before the child key can be loaded. The seed is not stored by Send
or sent to a provider. If browser credential selection is unavailable, use
the matching currency’s child key through the existing local key field.
The legacy fixed-path and imported-WIF modes remain single-key modes; they
do not reconstruct a BIP44 seed.

XEC is handled by the existing eCash Portal and external wallet review, not
by this native Send profile. Loading a child key does not broadcast.
