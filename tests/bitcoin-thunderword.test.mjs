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

test('Bitcoin UTXO read fails over once to Blockstream without changing chain or signing',async()=>{
  const calls=[];
  const rows=[{txid:'ab'.repeat(32),vout:1,value:10000,status:{confirmed:true}},{txid:'cd'.repeat(32),vout:2,value:20000,status:{confirmed:false}}];
  const ctx=fixture(async(url,options)=>{
    calls.push({url,options});
    if(url.startsWith('https://mempool.space/'))return new Response('',{status:429});
    return new Response(JSON.stringify(rows));
  });
  const result=await ctx.CHISEL.getCoin('bitcoin').getAddressUtxos(null,{},marker);
  assert.equal(result.length,1);assert.equal(result[0].satoshis,10000);
  assert.deepEqual(calls.map(c=>c.url),[
    'https://mempool.space/api/address/'+marker+'/utxo',
    'https://blockstream.info/api/address/'+marker+'/utxo'
  ]);
  for(const {options} of calls){
    assert.equal(options.method,'GET');assert.equal(options.body,undefined);
    assert.equal(options.credentials,'omit');assert.equal(options.cache,'no-store');
  }
});
test('Bitcoin previous transaction fallback verifies exact TXID and does not weaken input audit',async()=>{
  const calls=[];
  const ctx=fixture(async(url,options)=>{
    calls.push({url,options});
    return url.startsWith('https://mempool.space/')?new Response('00'):new Response(prev);
  });
  const C=ctx.CHISEL,coin=C.getCoin('bitcoin'),script=await C.buildP2pkhLockScript(key,true);
  const prev='0100000001'+'22'.repeat(32)+'0000000000ffffffff01'+C.uint64LEHex(10000)+'19'+script+'00000000';
  const txid=await C.transactionId(prev);
  const loader=id=>coin.getRawTransaction(null,{},id);
  const verified=await C.transactionSafety.inputVerifier(loader,script)({txid,vout:0,satoshis:1});
  assert.equal(verified.satoshis,10000);
  assert.equal(verified.verified,true);
  assert.deepEqual(calls.map(c=>c.url),['https://mempool.space/api/tx/'+txid+'/hex','https://blockstream.info/api/tx/'+txid+'/hex']);
  await assert.rejects(loader('ef'.repeat(32)),/different transaction/);
  assert.ok(calls.every(c=>c.options.method==='GET'&&c.options.body===undefined));
});
test('Bitcoin read failure reports both providers; malformed UTXOs never become a zero balance',async()=>{
  const calls=[];
  const ctx=fixture(async url=>{
    calls.push(url);
    return url.startsWith('https://mempool.space/')?new Response('',{status:429}):new Response(JSON.stringify([{}]));
  });
  await assert.rejects(ctx.CHISEL.getCoin('bitcoin').getAddressUtxos(null,{},marker),/UTXO lookup unavailable.*mempool.space: HTTP 429.*blockstream.info: invalid UTXO response/);
  assert.equal(calls.length,2);
});
test('Bitcoin broadcast is a single POST even after a provider failure',async()=>{
  const calls=[];
  const ctx=fixture(async(url,options)=>{calls.push({url,options});return new Response('',{status:503});});
  // Mock transport, synthetically populated scriptSig; no on-chain transaction.
  const signed='0100000001'+'11'.repeat(32)+'000000000151ffffffff010000000000000000046a02686900000000';
  await assert.rejects(ctx.CHISEL.getCoin('bitcoin').sendRawTransaction(null,{},signed),/Check the transaction ID before retrying/);
  assert.equal(calls.length,1);
  assert.equal(calls[0].url,'https://mempool.space/api/tx');
  assert.equal(calls[0].options.method,'POST');
  assert.equal(calls[0].options.body,signed);
});

test('a browsing cooldown triggers read failover and both cooling providers stop without additional requests',async()=>{
  const calls=[];
  const ctx=fixture(async(url,options)=>{
    calls.push({url,options});
    return new Response('',{status:429,headers:{'Retry-After':'60'}});
  });
  // Load the actual shared fetch wrapper, then induce a browsing failure.
  ctx.URL=URL;ctx.location={href:'https://example.test/chisel/'};
  ctx.document={addEventListener(){}};
  ctx.navigator={};ctx.console={};
  const events=[];
  ctx.CHISEL_DIAGNOSTICS={record:(...args)=>events.push(args)};
  vm.runInContext(await read('js/chisel.network-diagnostics.js'),ctx);
  await ctx.fetch('https://mempool.space/api/address/'+marker+'/txs');
  const coin=ctx.CHISEL.getCoin('bitcoin');
  await assert.rejects(coin.getAddressUtxos(null,{},marker),/mempool.space: provider cooldown; retry in \d+s.*blockstream.info: HTTP 429; retry in \d+s/);
  assert.equal(calls.length,2);
  assert.match(calls[1].url,/^https:\/\/blockstream.info\/api\/address\/.*\/utxo$/);
  await assert.rejects(coin.getAddressUtxos(null,{},marker),/mempool.space: provider cooldown.*blockstream.info: provider cooldown/);
  assert.equal(calls.length,2,'both blocked until their own cooldown expires');
  assert.ok(calls.every(call=>call.options?.method!=='POST'));
  assert.doesNotMatch(JSON.stringify(events),new RegExp(marker));
});
