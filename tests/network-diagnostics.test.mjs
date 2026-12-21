import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../js/chisel.network-diagnostics.js',import.meta.url),'utf8');
function harness(fetch,storage=new Map()){
  const printed=[],events=[];
  const window={fetch,location:{href:'https://example.test/chisel/'},
    console:{log:(...args)=>printed.push(args),warn:()=>{}},
    navigator:{},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
    CHISEL_DIAGNOSTICS:{clean:s=>s.replace('secret','[redacted]'),record:(...args)=>events.push(args)}};
  const document={hidden:false,addEventListener(){}};
  vm.runInNewContext(source,{window,document,URL,Date,Map,Set,JSON,Error,Promise});
  return {window,document,printed,events,api:window.CHISEL_NETWORK_DIAGNOSTICS};
}
test('HTTP failure preserves response, removes query and unknown path values',async()=>{
  const response={status:400,ok:false};
  const h=harness(async()=>response);
  assert.equal(await h.window.fetch('https://polygon.drpc.org/privateValue?token=secret',{method:'POST',body:'private'}),response);
  const snap=h.api.snapshot();
  assert.equal(snap.recentFailures[0].status,400);
  assert.equal(snap.recentFailures[0].path,'/[segment]');
  assert.equal(snap.byOrigin['https://polygon.drpc.org'].httpError,1);
  assert.doesNotMatch(JSON.stringify(snap),/privateValue|token|secret/);
});
test('429 creates shared cooldown without retrying or intercepting POST',async()=>{
  const storage=new Map();let calls=0;
  const h=harness(async()=>{calls++;return {status:429,headers:{get:()=>null}};},storage);
  await h.window.fetch('https://mempool.space/api/address/abc');
  const other=harness(async()=>{calls++;return {status:200,ok:true};},storage);
  await assert.rejects(other.window.fetch('https://mempool.space/api/address/abc'),/cooling down/);
  assert.equal(calls,1);
  await other.window.fetch('https://mempool.space/api/tx',{method:'POST',body:'signed'});
  assert.equal(calls,2);
});
test('network rejection stays rejected and survives subsequent successes',async()=>{
  let failed=true;
  const h=harness(async()=>{if(failed)throw new TypeError('private');return {status:200,ok:true};});
  await assert.rejects(h.window.fetch('https://rigler.org:8769/'),/private/);
  failed=false;
  for(let i=0;i<120;i++)await h.window.fetch('https://rigler.org/fileproxy/ping');
  const snap=h.api.snapshot();
  assert.equal(snap.recentFailures.length,1);
  assert.equal(snap.recentFailures[0].kind,'networkError');
  assert.doesNotMatch(JSON.stringify(snap),/private/);
  h.window.console.log('secret',{privateKey:'private'});
  assert.equal(h.printed.length,1);
  assert.equal(h.api.snapshot().consoleCounts.log,1);
  assert.doesNotMatch(JSON.stringify(h.api.snapshot()),/secret|private/);
  h.api.clear();
  assert.equal(h.api.snapshot().recentFailures.length,0);
});
test('hidden tabs skip scheduled jobs and an unavailable lock skips work',async()=>{
  const h=harness(async()=>({status:200,ok:true}));
  let ran=0;h.document.hidden=true;
  await h.api.background('test',()=>ran++);
  assert.equal(ran,0);h.document.hidden=false;
  h.window.navigator.locks={request:(name,opts,cb)=>Promise.resolve(cb(null))};
  await h.api.background('test',()=>ran++);
  assert.equal(ran,0);
  h.window.navigator.locks={request:(name,opts,cb)=>Promise.resolve(cb({}))};
  await h.api.background('test',()=>ran++);
  assert.equal(ran,1);
});

test('Blockstream cooldown survives reload, exposes wait time and logs sanitized cause',async()=>{
  const storage=new Map();let calls=0;
  const h=harness(async()=>{calls++;return {status:429,headers:{get:()=> '60'}};},storage);
  const url='https://blockstream.info/api/address/privateaddress/utxo?token=secret';
  await h.window.fetch(url);
  assert.ok(h.api.retryAfterSeconds(url)>0);
  assert.match(h.events[0][1],/blockstream.info HTTP 429; retry in \d+s/);
  assert.equal(h.events[0][2].httpStatus,429);
  assert.doesNotMatch(JSON.stringify(h.events),/privateaddress|secret|token/);
  const fresh=harness(async()=>{calls++;return {status:200,ok:true};},storage);
  await assert.rejects(fresh.window.fetch(url),/blockstream.info; retry in \d+s/);
  assert.equal(calls,1);
  // Separate origins are not blocked and POST is not intercepted.
  await fresh.window.fetch('https://mempool.space/api/address/abc');
  await fresh.window.fetch('https://blockstream.info/api/tx',{method:'POST',body:'signed'});
  assert.equal(calls,3);
});
