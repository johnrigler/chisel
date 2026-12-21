# Wallet interoperability

Reference: [Ian Coleman BIP39](https://iancoleman.io/bip39/) and [offline releases](https://github.com/iancoleman/bip39/releases/latest). No runtime dependency; links never transmit keys.

- Recovery words: BIP39 and currency-specific BIP44, account 0, external chain 0, selectable index, optional passphrase.
- WIF: validate checksum, extract scalar and compression flag, convert to selected format. It cannot recover seed or sibling keys.
- Existing Chisel fixed-path identities use the explicit legacy mode (m/44'/0'/0'/0/0); existing application identity requests default to that mode.
- MVC preview deliberately uses Bitcoin-compatible path and encoding. Other MVC wallets may differ. MVC signing and balance integration remain separate.
- All supplied fixtures are disposable public test material, never fund them. Run node --test tests/wallet-compatibility.test.mjs tests/identity-address-formats.test.mjs tests/version-release.test.mjs.
- Send already uses CHISEL.keys.accountFromKey for cross-currency WIF normalization.

## Currency accounts overview

One identity screen owns the seed or imported key. The read-only overview receives public keys/paths, never the seed, passphrase or private keys. It derives the same BIP44 account 0 / change 0 / selected index as the identity selector, using coin types BTC 0, LTC 2, DOGE 3, DGB 20, ETH/POL 60, BCH 145, RVN 175, BSV 236 and XEC 899. MVC deliberately follows Chisel's compatibility path (coin type 0); Polygon deliberately uses the Ethereum path. These are specific paths, not an exhaustive wallet search. Older fork wallets can use the BTC path or imported WIF instead.

Fixed-path and imported WIF modes represent one scalar across address formats; the imported compression selector is shared by the identity and overview. XEC is displayed as mainnet CashAddr. The overview checks native mainnet balances only on an explicit user click. Public address queries can correlate activity; a hosted JavaScript origin is not equivalent to an audited offline tool. No new secret storage or identity handoff is introduced. Existing explicit handoff behavior is unchanged.

Balance provider failures show unavailable, never zero. MVC balance and Zcash derivation are not configured. Tokens, alternative scripts and arbitrary additional account/change branches are not enumerated. 

## BIP39 seed recovery and explicit password-manager storage

The 512-bit BIP39 seed is represented as 128 hex characters, exactly the seed field in Ian Coleman's tool. Enter mnemonic words plus their optional BIP39 passphrase, or import the already-computed seed directly. The seed incorporates the passphrase; it must not be applied again. The active identity retains the seed in JavaScript memory for all subsequent BIP32 child derivations; the mnemonic and passphrase inputs are cleared after successful recovery. A WIF is still single-key-only.

Only an explicit Save seed to password manager action calls the browser's PasswordCredential API. Its credential ID is `chisel-bip39-seed:<BTC BIP44 account 0/change 0/index 0 P2PKH address>`, independent of the selected asset, path mode or index, and distinct from leaf WIF credentials. Restoring requires an explicit credential chooser and checks the credential ID against the recovered seed. If PasswordCredential is unavailable, manual entry or copy/reveal is available. Chisel does not place the seed in localStorage, sessionStorage, URL, FileProxy, ledger, or logs. Existing explicit handoff uses only the selected child key. Clearing the identity or leaving the page drops application-held seed references and clears secret fields; JavaScript cannot promise secure zeroization. Password managers may sync with provider accounts; a saved seed unlocks the whole wallet. Use an independent offline backup and a trusted offline copy for valuable funds.
