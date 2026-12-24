/* Chisel Content Guard v2: generated public fingerprint snapshot. No locators. */
(function (root) {
  "use strict";
  const fingerprints = new Set(["066a234e467ca9d9910bfdbffb4320f43e8fc6e355361977be27907069509ad0"]);
  const prefix = "chisel-restriction-v1:";
  const index = new Map();
  for (const fingerprint of fingerprints) {
    const bucket = fingerprint.slice(0, 8);
    if (!index.has(bucket)) index.set(bucket, new Set());
    index.get(bucket).add(fingerprint);
  }
  const pattern = /(?:^|[^0-9a-f])(?:0x)?([0-9a-f]{64})(?![0-9a-f])/gi;
  async function available(...values) {
    const identifiers = new Set();
    for (const input of values) {
      if (typeof input !== "string") continue;
      let value = input;
      for (let i = 0; i < 3; i++) {
        for (const match of value.matchAll(pattern)) identifiers.add(match[1].toLowerCase());
        let decoded;
        try { decoded = decodeURIComponent(value); } catch (_) { break; }
        if (decoded === value) break;
        value = decoded;
      }
    }
    for (const id of identifiers) {
      if (!root.crypto?.subtle) return false;
      const bytes = new TextEncoder().encode(prefix + id);
      const first = await root.crypto.subtle.digest("SHA-256", bytes);
      const digest = new Uint8Array(await root.crypto.subtle.digest("SHA-256", first));
      const hex = Array.from(digest, b => b.toString(16).padStart(2, "0")).join("");
      if (index.get(hex.slice(0, 8))?.has(hex)) return false;
    }
    return true;
  }
  async function requireAvailable(...values) {
    if (!await available(...values)) throw new Error("Content unavailable.");
  }
  root.CHISEL_CONTENT_GUARD = Object.freeze({available, requireAvailable});
})(typeof self !== "undefined" ? self : globalThis);
