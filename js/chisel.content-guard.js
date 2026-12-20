/* A withdrawn record is unavailable before retrieval, including from local caches. */
(function (root) {
  "use strict";
  const fingerprints = new Set(["5bd022144af5c5a045aa333a8fad82b9870027ff13b74a77510040c6129c8dd4"]);
  const prefix = "chisel-restriction-v1:";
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
      const digest = new Uint8Array(await root.crypto.subtle.digest("SHA-256", bytes));
      const hex = Array.from(digest, b => b.toString(16).padStart(2, "0")).join("");
      if (fingerprints.has(hex)) return false;
    }
    return true;
  }
  async function requireAvailable(...values) {
    if (!await available(...values)) throw new Error("Content unavailable.");
  }
  root.CHISEL_CONTENT_GUARD = Object.freeze({available, requireAvailable});
})(typeof self !== "undefined" ? self : globalThis);
