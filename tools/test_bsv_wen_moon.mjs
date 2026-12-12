// Node test harness only; the transaction codec itself is vanilla browser JS.
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash,webcrypto} from 'node:crypto';
import {createRequire} from 'node:module';
globalThis.crypto ??= webcrypto;
const {encodeTransaction,decodeTransaction}=createRequire(import.meta.url)('../js/chisel.utxo.wire.js');
const id='82630acc3c5d284ba07520a6dad3d749be32c67acee2ea308c438614c509837c';
const [source,dest]=process.argv.slice(2);
if(!source)throw Error('Usage: node tools/test_bsv_wen_moon.mjs raw.hex|raw.tx [TXID.tx]');
const original=await readFile(source);
const hex=original.toString('ascii').trim();
const bytes=source.endsWith('.tx')?original:(/^(?:[0-9a-f]{2})+$/i.test(hex)?Buffer.from(hex,'hex'):null);
if(!bytes)throw Error('Expected raw hexadecimal transaction or .tx file');
assert.equal(bytes.length,247767);
const record=await decodeTransaction(bytes,'bsv');
assert.equal(record.txid,id);
assert.deepEqual(Buffer.from(await encodeTransaction(record,'bsv')),bytes);
const output=Buffer.from(record.vout[1].scriptPubKey.hex,'hex');
assert.equal(output[0],0);
assert.equal(output[1],0x6a);
assert.equal(output[2],34);
assert.equal(output[37],0x4e);
const size=output.readUInt32LE(38);
assert.equal(size,247193);
const png=output.subarray(42,42+size);
assert.equal(png.length,size);
assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
assert.equal(png.readUInt32BE(16),500);
assert.equal(png.readUInt32BE(20),414);
assert.equal(png.subarray(-12).toString('hex'),'0000000049454e44ae426082');
if(dest){
  assert.equal(dest.split('/').at(-1),id+'.tx');
  await writeFile(dest,bytes,{flag:'wx'});
}
console.log('Verified BSV TXID:',id);
console.log('Native bytes:',bytes.length,'PNG bytes:',png.length);
console.log('PNG SHA-256:',createHash('sha256').update(png).digest('hex'));
