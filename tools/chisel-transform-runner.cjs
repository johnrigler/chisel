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
const MAX_INPUT = 64 * 1024 * 1024;

try {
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
  const input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  const coin = process.argv[2] || "bsv";
  const result = globalThis.CHISEL_TRANSFORM.classifyRecord(input,coin);
  process.stdout.write(JSON.stringify(result)+"\n");
} catch (error) {
  process.stderr.write("chisel-transform: "+error.message+"\n");
  process.exitCode = 1;
}
