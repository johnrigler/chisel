# Falcon-512 signer lab

Standalone Chisel experiment, no ledger writes or FileProxy. Requires Node 22+ and network access **only to build**, not to use the page. Run from this directory:

```sh
npm install --ignore-scripts
npm run build
```

Open `falcon.html` locally (`file://`) or publish that single file to IPFS or HTTPS. If your browser blocks Web Crypto on local files, use localhost or HTTPS. Do not use `index.template.html` directly: it has no cryptographic engine. No runtime imports or CDN calls. The CSP blocks network connections. Use a trusted local copy or verified IPFS content, not an arbitrary gateway page, for signing.

The build uses the fixed 666-byte Falcon Round 3 padded signature via `@noble/post-quantum` 0.7.1. It runs a real cryptographic test before generating the HTML; the page runs a second startup test with positive and negative cases. No identity binding or blockchain transaction support is included. The browser holds a disposable key in memory; do not use these keys for production identities. Noble is not independently audited and does not claim constant-time execution. Falcon Round 3 is not the final FN-DSA standard.

The public JSON envelope uses UTF-8 message bytes as the exact signed payload. The composer uses the browser textarea LF convention. No trimming, Unicode normalization or hashing of the text before signing. The keyid is a SHA-256 public key fingerprint. JSON is for export only; not a proposed ledger encoding. Verification checks algorithm, record version, canonical Base64 lengths, key fingerprint and the signature. A verifier needs only the signed record. There is no timestamp, claim of real-world identity, private-key export, or persistence in this prototype.

Build inputs use pinned direct versions; run `npm install` to create a lockfile and preserve it for repeat builds. Verify upstream package provenance before using for anything sensitive. This source was syntax checked, but the full build was not executed in the authoring environment because npm DNS/network access was unavailable.
