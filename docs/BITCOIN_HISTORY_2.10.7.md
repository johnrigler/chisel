# Chisel 2.10.7

Bitcoin mainnet address history now uses mempool.space and Blockstream's independent Esplora API. The existing provider health ordering applies to both the initial read and confirmed transaction-ID cursor pages. Partial history remains partial if both providers fail. Testnet, other chains, signing, UTXO selection and broadcast are unchanged. The additional public provider receives the queried public address only when selected for a read. The annual archive and FileProxy interfaces are unchanged.
