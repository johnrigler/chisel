import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {webcrypto, createHash} from 'node:crypto';
import vm from 'node:vm';
import test from 'node:test';

const source = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const wireCode = await readFile(new URL('../js/chisel.utxo.wire.js', import.meta.url), 'utf8');
const sha = b=>createHash('sha256').update(b).digest();
// A small syntactically valid legacy serialization, not a ledger assertion.
const bytes = Buffer.from('0100000001'+'00'.repeat(32)+'ffffffff0100ffffffff010000000000000000016a00000000','hex');
const id=sha(sha(bytes)).reverse().toString('hex');
function harness() {
  const ctx=vm.createContext({crypto:webcrypto,Uint8Array,ArrayBuffer,DataView,atob,
    normalizeCoinName:x=>String(x||'').toLowerCase()});
  ctx.window=ctx;
  vm.runInContext(wireCode,ctx);
  vm.runInContext(source.slice(source.indexOf('  async function decodeAnnualNativeCapture('),source.indexOf('  async function loadLocalTransaction(')),ctx);
  return ctx;
}
const packet={coin:'bsv',txid:id,format:'native',wireBase64:bytes.toString('base64'),metadata:{
  schema:'chisel-native-transaction-v1',coin:'bsv',txid:id,txidVerified:true,
  txidAlgorithm:'sha256d',size:bytes.length,wireSha256:sha(bytes).toString('hex'),
  blockHeight:724884,blockTime:1643775876
}};
test('annual native envelope is decoded by the shared wire decoder and retains archive block coordinates',async()=>{
  const ctx=harness(), result=await ctx.decodeAnnualNativeCapture(packet,id,'bsv');
  assert.equal(result.txid,id);
  assert.equal(result.hex,bytes.toString('hex'));
  assert.equal(result.vout.length,1);
  assert.equal(result.blockHeight,724884);
  assert.equal(result.blockTime,1643775876);
});
test('checksum, requested chain and recomputed identity are required',async()=>{
  const ctx=harness();
  await assert.rejects(ctx.decodeAnnualNativeCapture({...packet,metadata:{...packet.metadata,wireSha256:'00'.repeat(32)}},id,'bsv'),/checksum/);
  await assert.rejects(ctx.decodeAnnualNativeCapture(packet,id,'mvc'),/envelope/);
  const other='ab'.repeat(32);
  await assert.rejects(ctx.decodeAnnualNativeCapture({...packet,txid:other,metadata:{...packet.metadata,txid:other}},other,'bsv'),/identity/);
});
