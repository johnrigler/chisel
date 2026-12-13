import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';
import test from 'node:test';
import vm from 'node:vm';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
const paths=['js/chisel.js','js/chisel.sign.js','vendor/noble-secp256k1-3.2.0.browser.js','js/chisel.secp256k1.js','js/chisel.secp256k1.noble.js','js/chisel.sign.backend.js','js/chisel.networks.js','js/chisel.bitcoin.js','js/chisel.safety.js','js/chisel.thunderwords.js'];
const source=await Promise.all(paths.map(read));
const marker='1111111111111111111114oLvT2',key='0'.repeat(63)+'1';
function fixture(fetcher=()=>{throw Error('Unexpected network request');}){
  const store=new Map(),context={crypto:webcrypto,Uint8Array,TextEncoder,TextDecoder,AbortController,setTimeout,clearTimeout,fetch:fetcher,localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}};
  context.window=context;vm.createContext(context);source.forEach(s=>vm.runInContext(s,context));return context;
}
test('BTC marker decodes to version zero and zero HASH160, with chain-isolated indexes',async()=>{
  const ctx=fixture(),C=ctx.CHISEL,T=ctx.CHISEL_THUNDERWORDS;
  assert.equal(C.bytesToHex(await C.base58CheckDecode(marker)),'00'.repeat(21));
  for(const chain of ['bitcoin','bsv','mvc'])assert.equal(T.listSendIndexes(chain)[0].address,marker);
  assert.ok(T.listSendIndexes('bitcoin').every(e=>e.coin==='bitcoin'));
  assert.notEqual(T.getIndex('polygonGeneral').address,marker);
  await assert.rejects(T.addCustomIndex('bitcoin','0x'+'1'.repeat(40),'wrong'));
  const coin=C.getCoin('bitcoin'),account=await coin.wifToAccount(await C.keys.toWif(key,coin,true));
  await T.addCustomIndex('bitcoin',account.address,'public test');
  assert.equal(T.listSendIndexes('bitcoin').length,2);
  assert.equal(T.listSendIndexes('bsv').length,1);
});
test('Bitcoin uses verified legacy outputs and preserves audited fee',async()=>{
  const ctx=fixture(),C=ctx.CHISEL,coin=C.getCoin('bitcoin');
  assert.equal(coin.CAN_SEND,true);assert.equal(C.getCoin('bsv').CAN_SEND,false);
  const account=await coin.wifToAccount(await C.keys.toWif(key,coin,true)),script=await C.buildP2pkhLockScript(key,true);
  const prev='0100000001'+'22'.repeat(32)+'0000000000ffffffff01'+C.uint64LEHex(10000)+'19'+script+'00000000';
  const txid=await C.transactionId(prev),vin=[{txid,vout:0}],vout={[account.address]:'0.00008600',[marker]:'0.00000600',data:'6869'};
  const raw=await coin.createRawTransaction(null,{},vin,vout);
  const review=await C.transactionSafety.audit(raw,{coin,loadRaw:async()=>prev,expectedScript:script,vin,vout,expectedFee:800,feeLimit:6000});
  assert.equal(review.feeUnits,800);assert.equal(review.outputs.find(o=>o.type==='op_return').script,'6a026869');
  const signed=await coin.signRawTransaction(raw,[{privateKeyHex:key,compressed:true}]);
  assert.ok(C.parseRawTransactionDetailed(signed).vin[0].scriptSig);
  await assert.rejects(coin.createRawTransaction(null,{},vin,{data:'aa'.repeat(81)}),/80 payload bytes/);
  await assert.rejects(coin.createRawTransaction(null,{},vin,{[marker]:'0.00000001'}),/dust/);
  await assert.rejects(coin.createRawTransaction(null,{},vin,{[marker]:'0.00000600',ipfs:'abc'}),/OP_RETURN/);
});
test('only confirmed UTXOs enter the writer; it never contacts another chain',async()=>{
  const ctx=fixture(async(url,options)=>{
    assert.match(url,/^https:\/\/mempool\.space\/api\/address\/.*\/utxo$/);
    assert.equal(options.credentials,'omit');assert.equal(options.body,undefined);
    return new Response(JSON.stringify([{txid:'ab'.repeat(32),vout:1,value:10000,status:{confirmed:true}},{txid:'cd'.repeat(32),vout:2,value:20000,status:{confirmed:false}}]));
  });
  const rows=await ctx.CHISEL.getCoin('bitcoin').getAddressUtxos(null,{},marker);
  assert.equal(rows.length,1);assert.equal(rows[0].satoshis,10000);
});
