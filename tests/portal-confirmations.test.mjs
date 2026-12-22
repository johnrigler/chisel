import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const context={URL,setTimeout,clearTimeout};
vm.runInNewContext(await readFile(new URL('../js/chisel.portal.confirmations.js',import.meta.url),'utf8'),context);
const A=context.CHISEL_PORTAL_CONFIRMATIONS,id='ab'.repeat(32),hash='ca'.repeat(32);
const plain=x=>JSON.parse(JSON.stringify(x));
test('cache and seen receipt do not imply block inclusion',()=>{
  assert.equal(A.evidence({raw:{txid:id}}).state,'unknown');
  assert.equal(A.evidence({raw:{txid:id},publication:{ledgerState:'seen'}}).state,'seen');
  assert.match(A.label({summary:{blockHeight:100}}),/Block 100.*count not checked/);
  assert.match(A.label({raw:{status:{confirmed:false}}}),/Unconfirmed.*0 confirmations/);
});
test('Esplora chooses independent fallback and calculates one confirmation in tip block',async()=>{
  const calls=[];
  const readers=A.createReaders({request:async(url,text)=>{
    calls.push(url);
    if(url.startsWith('https://mempool.space'))throw Error('cooldown');
    if(text)return '101';
    return {confirmed:true,block_height:101,block_hash:hash,block_time:12345};
  }});
  const r=await readers.read('bitcoin',id,{});
  assert.equal(r.state,'included');assert.equal(r.blockHeight,101);assert.equal(r.confirmations,1);
  await readers.read('bitcoin','cd'.repeat(32),{});
  assert.equal(calls.filter(url=>url.endsWith('/blocks/tip/height')).length,1);
  assert.ok(calls.some(url=>url.startsWith('https://blockstream.info/api/tx/')));
});
test('tip failure never invents a count; absence across providers does not mean unconfirmed',async()=>{
  const r=A.createReaders({request:async(url,text)=>{
    if(text)throw Error('tip unavailable');
    return {confirmed:true,block_height:101,block_hash:hash};
  }});
  assert.equal((await r.read('bitcoin',id,{})).confirmations,null);
  const missing=A.createReaders({request:async()=>{throw Object.assign(Error('not found'),{status:404});}});
  assert.deepEqual(plain(await missing.read('bitcoin',id,{})),{notFound:true});
  const malformed=A.createReaders({request:async()=>({confirmed:true,block_height:101})});
  await assert.rejects(malformed.read('bitcoin',id,{}),/unavailable/);
});
test('Polygon receipt hash and chain are validated; reverted execution still has confirmations',async()=>{
  const rpc=async(method)=>({eth_chainId:'0x89',eth_getTransactionReceipt:{
    transactionHash:'0x'+id,blockHash:'0x'+hash,status:'0x0',blockNumber:'0x64'},eth_blockNumber:'0x68'})[method];
  const r=await A.createReaders({polygon:rpc}).read('polygon',id,{});
  assert.equal(r.confirmations,5);assert.equal(r.executionFailed,true);
  assert.equal(A.network({index:{chainId:1}},'evm'),'');
  assert.equal(A.network({index:{chainId:137}},'evm'),'polygon');
  await assert.rejects(A.createReaders({polygon:async()=> '0x1'}).read('polygon',id,{}),/Wrong Polygon chain/);
});
test('Chronik explicitly distinguishes mempool and mined transaction',async()=>{
  let block;
  const client={tx:async()=>({txid:id,block}),blockchainInfo:async()=>({tipHeight:101})};
  const r=A.createReaders({chronik:async()=>client});
  assert.equal((await r.read('ecash',id,{})).state,'mempool');
  block={height:100,hash,timestamp:12345};
  assert.equal((await r.read('ecash',id,{})).confirmations,2);
});
test('bounded watcher tracks broadcast through mempool and inclusion, preserves errors and handles reorg',async()=>{
  let t=1000000000, result={state:'mempool',confirmations:0},calls=0;
  const row={coin:'bitcoin',txid:id,raw:{},publication:{ledgerState:'seen'}};
  const archive={coin:'bitcoin',txid:'dd'.repeat(32),raw:{},summary:{blockHeight:1,blockTime:1}};
  const m=A.createMonitor({now:()=>t,coin:r=>r.coin,readers:{supports:()=>true,read:async()=>{
    calls++;if(result instanceof Error)throw result;return result;
  }},update(){}});
  await m.poll([row,archive]);assert.equal(calls,1);assert.equal(row.confirmationStatus.state,'mempool');
  t+=30000;result={state:'included',blockHeight:100,confirmations:1};await m.poll([row,archive]);assert.equal(row.confirmationStatus.confirmations,1);
  t+=60000;result=Error('provider unavailable');await m.poll([row]);assert.equal(row.confirmationStatus.state,'included');assert.equal(row.confirmationStatus.error,true);
  t+=60000;result={notFound:true};await m.poll([row]);assert.equal(row.confirmationStatus.state,'included');
  t+=60000;result={state:'mempool',confirmations:0};await m.poll([row]);assert.equal(row.confirmationStatus.state,'mempool');
  t+=30000;result={state:'included',blockHeight:102,confirmations:6};await m.poll([row]);const count=calls;
  t+=60000;await m.poll([row]);assert.equal(calls,count,'stop automatic checks at policy depth');
});
test('watcher limits foreground batches',async()=>{
  let n=0;
  const rows=Array.from({length:12},(_,i)=>({coin:'bitcoin',txid:i.toString(16).padStart(64,'0'),raw:{status:{confirmed:false}}}));
  const m=A.createMonitor({coin:r=>r.coin,readers:{supports:()=>true,read:async()=>{n++;return {state:'mempool',confirmations:0};}},update(){}});
  await m.poll(rows);assert.equal(n,3);
  await m.poll(rows);assert.equal(n,6);
});
