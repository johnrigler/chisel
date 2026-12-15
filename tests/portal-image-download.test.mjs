import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFile} from "node:fs/promises";
const source=await readFile(new URL("../js/chisel.portal.js",import.meta.url),"utf8");
const start=source.indexOf("  function portalImageFilename(");
const end=source.indexOf("  function appendPortalImageDownload(",start);
const api=vm.runInNewContext(source.slice(start,end)+"\n({portalImageFilename,portalImageBlob})",{Blob,Uint8Array,atob,canonicalCoinForRow:r=>r.coin});
test("embedded JPEG downloads original decoded bytes with ledger identity",async()=>{
  const bytes=Uint8Array.of(255,216,255,0,17,255,217);
  const blob=api.portalImageBlob("data:image/jpeg;base64,"+Buffer.from(bytes).toString("base64"));
  assert.equal(blob.type,"image/jpeg");
  assert.deepEqual(new Uint8Array(await blob.arrayBuffer()),bytes);
  assert.equal(api.portalImageFilename({coin:"bsv",txid:"a".repeat(64)},blob.type),"chisel-bsv-"+"a".repeat(64)+".jpg");
});
test("rejects unsupported or empty embedded images",()=>{
  assert.throws(()=>api.portalImageBlob("data:text/html;base64,AAAA"));
  assert.throws(()=>api.portalImageBlob("data:image/png;base64,"));
  assert.throws(()=>api.portalImageFilename({coin:"mvc"},"text/html"));
});
test("download control is attached to embedded, canvas and EVM image views",()=>{
  assert.match(source,/appendPortalImageDownload\(block, row, \(\) => portalImageBlob\(inlineImage.src\)\)/);
  assert.match(source,/canvas.toBlob\(resolve, "image\/png"\)/);
  assert.match(source,/appendPortalImageDownload\(frame, row, async function/);
});
