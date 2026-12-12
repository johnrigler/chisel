import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.crypto ??= webcrypto;
const {encodeTransaction,decodeTransaction}=require('../js/chisel.utxo.wire.js');
const [coin,source,destination]=process.argv.slice(2);
if (!['mvc','bsv'].includes(coin)||!source) throw Error('Usage: node tools/test_utxo_archive.mjs mvc|bsv original.json [verified.tx]');
const record=JSON.parse(await readFile(source,'utf8'));
const bytes=await encodeTransaction(record,coin);
const decoded=await decodeTransaction(bytes,coin);
assert.equal(decoded.txid,record.txid);
assert.equal(decoded.size,record.size);
assert.deepEqual(decoded.vout.map(v=>v.scriptPubKey.hex),record.vout.map(v=>v.scriptPubKey.hex));
assert.deepEqual(decoded.vin.map(v=>v.scriptSig.hex),record.vin.map(v=>v.scriptSig.hex));
assert.deepEqual(await encodeTransaction(decoded,coin),bytes);
await assert.rejects(encodeTransaction({...record,txid:'0'.repeat(64)},coin));
if(destination){
  if(destination.split('/').at(-1)!==record.txid+'.tx')throw Error('Destination filename must equal verified TXID');
  await writeFile(destination,bytes,{flag:'wx'});
}
console.log('Verified',coin,decoded.txid,bytes.length,'native bytes');
