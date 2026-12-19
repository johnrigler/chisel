import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';

const source = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const recordSource = await readFile(new URL('../js/chisel.portal.record.js', import.meta.url), 'utf8');
const start = source.indexOf('  function exactPortalSearchId(');
const end = source.indexOf('  let exactSearchSequence', start);
const id = '2a1d929620e0661c2f036d74aad5357dabc8725d128606a29ec9a5fa7370ad51';
function harness(staticResult, extra = {}) {
  const calls = [];
  const tx = {txid:id,vin:[],vout:[]};
  const context = {
    URL, window:{location:{href:'https://example.test/'},CHISEL_PORTAL_RECORD:{encodeTxid:()=> 'base58'}},
    getCoinIndexByCoinName:()=>({coin:'bsv'}), normalizeCoinName:x=>x,
    configBool:()=>true,fileProxyReadTimeout:()=>2000,
    loadLocalTransaction:async()=>{throw Error("FileProxy missing");},
    getStaticDataSources:()=>['https://example.test/data/'],
    staticData:{sourceLocation:x=>({baseUrl:x}),joinDataPath:(a,b)=>a+b},
    staticTransport:{
      fetchStaticRawFromRow:async row=>{calls.push(row.staticRawUrl);if(staticResult)return {json:tx,source:'static',url:row.staticRawUrl};throw Error('missing')},
      request:async (url,opts,read)=>{calls.push(url);return read({ok:true,json:async()=>tx})}
    },
    txObject:x=>x, extractTxid:x=>x.txid, extractSummary:()=>({title:'test'}), upsertPortalRow:x=>x,
    ...extra
  };
  vm.createContext(context);
  vm.runInContext(recordSource,context);
  context.window.CHISEL_PORTAL_RECORD.encodeTxid=()=> 'base58';
  vm.runInContext(source.slice(start,end)+';globalThis.api={exactPortalSearchId,readExactBsvTransaction,recoverArchivedBsvRow};',context);
  return {api:context.api,calls};
}
test('full hex and actual Twetch URL only',()=>{
  const {api}=harness(false);
  assert.equal(api.exactPortalSearchId(id.toUpperCase()),id);
  assert.equal(api.exactPortalSearchId('https://twetch.com/t/'+id),id);
  assert.equal(api.exactPortalSearchId('https://twetch.com.example/t/'+id),'');
  assert.equal(api.exactPortalSearchId('ordinary search words'),'');
});
test('static first, then BSV provider only on miss',async()=>{
  const cached=harness(true), live=harness(false);
  assert.equal((await cached.api.readExactBsvTransaction(id)).source,'static');
  assert.equal(cached.calls.length,2);
  assert.equal((await live.api.readExactBsvTransaction(id)).source,'live');
  assert.equal(live.calls[2],'https://api.whatsonchain.com/v1/bsv/main/tx/hash/'+id);
});

test('exact BSV search reuses a network-qualified FileProxy hit without consulting the provider',async()=>{
  const lookups=[],raw={txid:id,vin:[],vout:[]};
  const f=harness(false,{loadLocalTransaction:async(txid,coin,opts)=>{
    lookups.push([txid,coin,opts.proxyOnly,opts.timeoutMs]);
    return {raw,source:"annual-sqlite",path:"",fileProxyHit:true};
  }});
  const result=await f.api.readExactBsvTransaction(id);
  assert.deepEqual(lookups,[[id,"bsv",true,2000]]);
  assert.equal(f.calls.length,2,"only the static probes, never WhatsOnChain");
  assert.equal(result.fileProxyHit,true);
  assert.equal(result.row.rawReadSource,"fileproxy","empty native archive path must still register a hit");
  assert.equal(result.row.staticRawUrl,"");
  assert.equal(result.row.localPath,"");
});

test('exact BSV lookup rejects a wrong or incomplete local record and falls back to the provider',async()=>{
  for(const raw of [{txid:"b".repeat(64),vin:[],vout:[]},{txid:id}]){
    const f=harness(false,{loadLocalTransaction:async()=>({raw,source:"legacy"})});
    const result=await f.api.readExactBsvTransaction(id);
    assert.equal(result.source,"live");assert.equal(result.fileProxyHit,false);
    assert.match(f.calls.at(-1),/api\.whatsonchain\.com/);
  }
});

test('static hits and disabling optional local-first reads do not invoke FileProxy',async()=>{
  let calls=0;
  const source=async()=>{calls++;throw Error("unexpected FileProxy read");};
  const f=harness(true,{loadLocalTransaction:source});
  assert.equal((await f.api.readExactBsvTransaction(id)).source,"static");
  const disabled=harness(false,{configBool:()=>false,loadLocalTransaction:source});
  assert.equal((await disabled.api.readExactBsvTransaction(id)).source,"live");
  assert.equal(calls,0);
});

test('explicit recovery follows a known annual archive and validates exact catalog identity', async()=>{
  const calls=[], tx={txid:id,vin:[],vout:[]};
  const base='https://raw.githubusercontent.com/johnrigler/chisel_2019/main/data/';
  const path='transactions/bsv/2019-W15/123/'+id+'.json';
  const {api}=harness(false,{
    archiveManifestForYear:year=>year==='2019'?base+'manifest.json':'',
    staticTransport:{
      fetchStaticRawFromRow:async row=>{calls.push(row.staticRawUrl);assert.equal(row.txid,id);
        if(row.staticRawUrl===base+path)return {json:tx,source:'static',url:row.staticRawUrl};
        throw Error('missing');},
      loadManifest:async url=>{assert.equal(url,base+'manifest.json');return {baseUrl:base,index:{transactions:[
        {coin:'mvc',txid:id,rawPath:'transactions/mvc/wrong.json'},
        {coin:'bsv',txid:id,rawPath:path}]}};}
    }
  });
  const result=await api.recoverArchivedBsvRow({txid:id,summary:{blockTime:Date.UTC(2019,3,8)/1000,blockHeight:123}});
  assert.equal(result.url,base+path);
  assert.equal(calls.filter(url=>url===base+path).length,1);
});
test('unknown archive year falls back to exact BSV provider without scanning all archives',async()=>{
  const {api,calls}=harness(false);
  const result=await api.recoverArchivedBsvRow({txid:id});
  assert.equal(result.source,'live');
  assert.equal(calls.length,3);
});
test('ordinary expansion enables explicit lookup without enabling it for background hydration',()=>{
  assert.match(source,/rowCanHydrate\(row\) \|\| \["bsv","mvc"\]\.includes\(canonicalCoinForRow\(row\)\)/);
  assert.match(source,/hydratePortalRow\(key, \{explicit:true\}\)/);
  assert.match(source,/opts && opts\.explicit && canonicalCoinForRow\(row\) === "bsv"/);
});

test('2026 canonical archive candidates precede legacy locations',()=>{
  const context = {window:{}, URL};
  vm.createContext(context);
  vm.runInContext(recordSource,context);
  const api=context.window.CHISEL_PORTAL_RECORD;
  assert.equal(api.archiveCandidates('bitcoin',962050,id)[0],'transactions/bitcoin/962/962050/'+id+'.json');
  assert.equal(api.archiveCandidates('mvc',203248,id)[0],'transactions/mvc/203/203248/'+id+'.tx');
  assert.equal(api.archiveCandidates('bsv',976666,id)[0],'transactions/bsv/976/976666/'+id+'.tx');
  assert.equal(api.archiveCandidates('evm',97514023,id,137)[0],'transactions/evm/137/97514/97514023/'+id+'.json');
  assert.equal(api.archiveCandidates('evm',97514023,id).length,0);
});
test('BSV exact recovery prefers canonical physical partition',async()=>{
  const base='https://raw.githubusercontent.com/johnrigler/chisel_2026/main/data/';
  const expected=base+'transactions/bsv/976/976666/'+id+'.json';
  const {api,calls}=harness(false,{
    archiveManifestForYear:y=>y==='2026'?base+'manifest.json':'',
    staticTransport:{fetchStaticRawFromRow:async row=>{
      calls.push(row.staticRawUrl);
      if(row.staticRawUrl===expected || row.staticRawUrl===base+'transactions/bsv/976666/'+id+'.json')
        return {json:{txid:id},url:row.staticRawUrl};
      throw Error('missing');
    }}
  });
  const result=await api.recoverArchivedBsvRow({txid:id,summary:{blockTime:Date.UTC(2026,11,15)/1000,blockHeight:976666}});
  assert.equal(result.url,expected);
});
