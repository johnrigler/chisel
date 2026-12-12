// Verify the original Wen Moon BSV transaction and the full on-chain PNG.
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash,webcrypto} from 'node:crypto';
import {createRequire} from 'node:module';
import {join} from 'node:path';
const require=createRequire(import.meta.url);
globalThis.crypto ??=webcrypto;
const {decodeTransaction,encodeTransaction}=require('../js/chisel.utxo.wire.js');
const txid='82630acc3c5d284ba07520a6dad3d749be32c67acee2ea308c438614c509837c';
const [archive,source,destination]=process.argv.slice(2);
if(!archive||!source)throw Error('Usage: node tools/test_bsv_wen_moon.mjs ARCHIVE RAW_HEX_OR_TX [DESTINATION.tx]');
const fixture=JSON.parse(await readFile(join(archive,'data/transactions/bsv/2026/82',txid+'.json'),'utf8'));
const file=await readFile(source);
const candidate=file.toString('ascii').trim();
const bytes=/^(?:[0-9a-f]{2})+$/i.test(candidate)?Buffer.from(candidate,'hex'):file;
const decoded=await decodeTransaction(Uint8Array.from(bytes),'bsv');
assert.equal(fixture.txid,txid);
assert.equal(decoded.txid,txid);
assert.equal(decoded.size,247767);
assert.equal(decoded.size,fixture.size);
assert.equal(decoded.version,fixture.version);
assert.equal(decoded.vout.length,fixture.vout.length);
for(let i=0;i<decoded.vout.length;i++){
  const actual=decoded.vout[i].scriptPubKey.hex;
  const original=fixture.vout[i].scriptPubKey;
  if(original.isTruncated)assert.ok(actual.startsWith(original.hex));
  else assert.equal(actual,original.hex);
}
assert.deepEqual(await encodeTransaction(decoded,'bsv'),Uint8Array.from(bytes));
const script=Buffer.from(decoded.vout[1].scriptPubKey.hex,'hex');
assert.equal(script[0],0);assert.equal(script[1],0x6a);
assert.equal(script[2],34);
assert.equal(script[37],0x4e);
const size=script.readUInt32LE(38);
assert.equal(size,0x3c599);
const png=script.subarray(42,42+size);
assert.equal(png.length,size);
assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
assert.equal(png.subarray(12,16).toString('ascii'),'IHDR');
assert.equal(png.readUInt32BE(16),500);
assert.equal(png.readUInt32BE(20),414);
assert.equal(png.subarray(-12).toString('hex'),'0000000049454e44ae426082');
if(destination){
  assert.ok(destination.endsWith('/'+txid+'.tx')||destination===txid+'.tx','Destination filename must equal verified TXID');
  await writeFile(destination,bytes,{flag:'wx'});
}
console.log('Verified BSV TXID:',decoded.txid);
console.log('Native transaction:',bytes.length,'bytes');
console.log('PNG:',png.length,'bytes, 500x414');
console.log('PNG SHA-256:',createHash('sha256').update(png).digest('hex'));
