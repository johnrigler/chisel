#!/usr/bin/env node
"use strict";

// Node is a host for the same browser scripts, not a second interpreter.
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname,"..");
require(path.join(root,"js/chisel.bsv.media.js"));
require(path.join(root,"js/chisel.portal.payload.js"));
require(path.join(root,"js/chisel.evm.decode.js"));
require(path.join(root,"js/chisel.transform.js"));
require(path.join(root,"js/chisel.utxo.wire.js"));
const MAX_INPUT = 64 * 1024 * 1024;

async function main() {
  const chunks = [];
  let length = 0;
  const block = Buffer.alloc(65536);
  for (;;) {
    const n = fs.readSync(0,block,0,block.length,null);
    if (!n) break;
    length += n;
    if (length > MAX_INPUT) throw Error("Transaction input exceeds 64 MiB");
    chunks.push(Buffer.from(block.subarray(0,n)));
  }
  let input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  const coin = process.argv[2] || "bsv";
  if (process.argv[3] === "--native") {
    const metadata = input.metadata || {};
    const bytes = Buffer.from(input.wireBase64 || "", "base64");
    const crypto = require("node:crypto");
    if (!globalThis.crypto) globalThis.crypto = crypto.webcrypto;
    if (metadata.wireSha256 !== crypto.createHash("sha256").update(bytes).digest("hex"))
      throw Error("Native archive checksum mismatch");
    const decoded = await globalThis.CHISEL_UTXO_WIRE.decodeTransaction(bytes,coin === "bsvtestnet" ? "bsvTestnet" : coin);
    if (decoded.txid !== metadata.txid) throw Error("Native archive identity mismatch");
    input = decoded;
  }
  const result = globalThis.CHISEL_TRANSFORM.classifyRecord(input,coin);
  process.stdout.write(JSON.stringify(result)+"\n");
}
main().catch(error => {
  process.stderr.write("chisel-transform: "+error.message+"\n");
  process.exitCode = 1;
});
