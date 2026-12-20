import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const start = source.indexOf('  async function verifySavedTransactionReadback(');
const end = source.indexOf('  // Explicit browser export', start);
const id = 'a'.repeat(64), path = 'data/transactions/bsv/synthetic.json';

function harness(raw={txid:id,vin:[],vout:[{n:0,value:1}]}) {
  let base='https://proxy.example', response={ok:true,path,text:JSON.stringify(raw)}, ack={ok:true,path};
  const calls=[], messages=[];
  const cleanTxid=x=>String(x||'').replace(/^0x/i,'').toLowerCase();
  const ctx=vm.createContext({
    state:{}, window:{CHISEL_TRANSFORM:{inspectArchive:r=>({state:r.incomplete?'repair-needed':'complete'})}},
    getFileProxyUrl:()=>base, cleanTxid, extractTxid:r=>cleanTxid(r?.txid||r?.tx?.txid),
    tryParseJsonText:text=>{try{return JSON.parse(text);}catch(_){return null;}},
    TXID_RE:/^[0-9a-f]{64}$/, getCurrentCoinName:()=>'bsv', mainThunderwordForEntry:()=>null,
    fileProxyPostJson:async(url,body)=>{calls.push({method:'POST',url,body});return ack;},
    fileProxyJson:async(url,params,timeout)=>{calls.push({method:'GET',url,params,timeout});if(response instanceof Error)throw response;return typeof response==='function'?response():response;},
    setText:(_id,m)=>messages.push(m), setStatus:m=>messages.push(m), pretty:JSON.stringify
  });
  vm.runInContext(source.slice(start,end),ctx);
  return {raw,calls,messages,ctx,changeResponse:r=>response=r,changeAck:r=>ack=r,changeBase:b=>base=b,
    save:()=>ctx.saveTransactionToFileProxy(raw,id,{coin:'bsv'},{verifyReadback:true})};
}

test('explicit save verifies exact cache file with one write and one read',async()=>{
  const f=harness();
  const receipt=await f.save();
  assert.equal(receipt.readbackStatus,'cache-verified');
  assert.equal(f.calls.length,2);
  assert.equal(f.calls[0].url,'/save-tx');
  assert.equal(f.calls[1].url,'/load');
  assert.equal(f.calls[1].params.path,path);
  assert.match(f.messages.at(-1),/cache copy verified/);
});
test('server insertion of an absent top-level txid is accepted only with matching complete bytes',async()=>{
  const raw={tx:{txid:id},vin:[],vout:[]}, f=harness(raw);
  f.changeResponse({path,text:JSON.stringify({...raw,txid:id})});
  assert.equal((await f.save()).readbackStatus,'cache-verified');
});
test('readback failures and mismatches never turn an acknowledged write into verified storage or repeat the POST',async()=>{
  for(const bad of [new Error('offline'),{path:'other.json',text:JSON.stringify({txid:id})},
    {path,text:'not JSON'},{path,text:JSON.stringify({txid:'b'.repeat(64),vin:[],vout:[]})},
    {path,text:JSON.stringify({txid:id,vin:[],vout:[],incomplete:true})},
    {path,text:JSON.stringify({txid:id,vin:[],vout:[]})}]) {
    const f=harness();f.changeResponse(bad);
    assert.equal((await f.save()).readbackStatus,'readback-unconfirmed');
    assert.equal(f.calls.filter(c=>c.method==='POST').length,1);
    assert.match(f.messages.at(-1),/acknowledged; exact cache readback not confirmed/);
  }
});
test('endpoint switch and missing receipt path cannot verify an unrelated file',async()=>{
  const f=harness();
  f.changeResponse(()=>{f.changeBase('https://other.example');return {path,text:JSON.stringify(f.raw)};});
  assert.equal((await f.save()).readbackStatus,'readback-unconfirmed');
  const m=harness();m.changeAck({ok:true});
  assert.equal((await m.save()).readbackStatus,'unconfirmed');
  assert.equal(m.calls.length,1);
});
test('a conflicting transaction identity is rejected before writing',async()=>{
  const f=harness({txid:'b'.repeat(64)});
  await assert.rejects(f.save(),/conflicting transaction identity/);
  assert.equal(f.calls.length,0);
});
test('automatic browse saves do not add a read for every visible record',async()=>{
  const f=harness(); const receipt=await f.ctx.saveTransactionToFileProxy(f.raw,id,{coin:'bsv'},{quiet:true});
  assert.equal(receipt.readbackStatus,undefined);
  assert.equal(f.calls.length,1);
});
