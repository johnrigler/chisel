# Wallet interoperability

Reference: [Ian Coleman BIP39](https://iancoleman.io/bip39/) and [offline releases](https://github.com/iancoleman/bip39/releases/latest). No runtime dependency; links never transmit keys.

- Recovery words: BIP39 and currency-specific BIP44, account 0, external chain 0, selectable index, optional passphrase.
- WIF: validate checksum, extract scalar and compression flag, convert to selected format. It cannot recover seed or sibling keys.
- Existing Chisel fixed-path identities use the explicit legacy mode (m/44'/0'/0'/0/0); existing application identity requests default to that mode.
- MVC preview deliberately uses Bitcoin-compatible path and encoding. Other MVC wallets may differ. MVC signing and balance integration remain separate.
- All supplied fixtures are disposable public test material, never fund them. Run node --test tests/wallet-compatibility.test.mjs tests/identity-address-formats.test.mjs tests/version-release.test.mjs.
- Send already uses CHISEL.keys.accountFromKey for cross-currency WIF normalization.
