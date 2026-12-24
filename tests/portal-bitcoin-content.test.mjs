import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';

const source = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const start = source.indexOf('  function readablePortalContent(');
const end = source.indexOf('  function installPortalYearFilter(', start);
assert.ok(start >= 0 && end > start);
const ctx = vm.createContext({
  rawDecodedForRow: () => null, metaIdPresentation: () => false,
  safeArray: v => Array.isArray(v) ? v : [],
  rowTime: row => row.summary?.blockTime || 0,
  portalRowMatchesSearch: (row, query) => !query || row.summary?.title?.toLowerCase().includes(query),
  extractOutputs: () => [], extractLines: () => [], looksLikeAddressLine: () => false
});
ctx.window = ctx;
vm.runInContext(await readFile(new URL('../js/chisel.portal.store.js', import.meta.url), 'utf8'), ctx);
ctx.canonicalCoinForRow = ctx.CHISEL_PORTAL_STORE.canonicalCoinForRow;
ctx.sourceIdForRow = ctx.CHISEL_PORTAL_STORE.sourceIdForRow;
vm.runInContext(source.slice(start, end), ctx);
const row = {coin:'bitcoin', txid:'a'.repeat(64), staticRawPath:'transactions/bitcoin/948/948283/'+'a'.repeat(64)+'.json',
  summary:{title:'ProofOfWork.Me pwm1', protocolCandidates:['pwm1']}};
test('curated Bitcoin protocol rows are visible before body hydration', () => {
  for (const prefix of ['pwm1','pwid1','pwb1','pwdns1'])
    assert.equal(ctx.portalRowHasContent({...row,summary:{...row.summary,protocolCandidates:[prefix]}}),true);
});
test('unknown prefixes, generic payments and non-Bitcoin hints do not bypass content filter', () => {
  assert.equal(ctx.portalRowHasContent({...row,summary:{title:'BTC transaction'}}),false);
  assert.equal(ctx.portalRowHasContent({...row,summary:{title:'Unknown',protocolCandidates:['arbitrary']}}),false);
  assert.equal(ctx.portalRowHasContent({...row,coin:'mvc'}),false);
  assert.equal(ctx.portalRowHasContent({...row,staticRawPath:''}),false);
});
test('existing readable OP_RETURN summary still qualifies', () => {
  assert.equal(ctx.portalRowHasContent({...row,summary:{opReturnText:'Hello World!'}}),true);
});

const publicationSources = [
  ['evmGomez', 'Gomez', '0x5a2220d56f56db9C9F5B0cb83ff35b42746503a2'],
  ['evmJethro', 'Jethro', '0x0076416C84c7151CaEfA74C3e09d6eBF2f296BA0'],
  ['evmChisel', 'Mogwai', '0x683cfa103fe5dbd0a47402d78fbf818d4160b1d3'],
  ['evmPolygonThunderword', 'polygon-main-thunderword', '0x1111111111111111111111111111111111111111']
];
function filter(overrides = {}) {
  return {contentOnly:true, exactId:'', query:'', words:[], addresses:new Set(),
    minBytes:0, year:'', sourceEnabled: () => true, ...overrides};
}
test('all named EVM publication sources count as content before decoding or hydration', () => {
  for (const [sourceId, contractName, contractAddress] of publicationSources) {
    const base = {coin:'evm', txid:'b'.repeat(64), index:{chainId:'137'}, summary:{title:'Transaction'}};
    for (const record of [
      {...base, sourceId},
      {...base, summary:{...base.summary, contractName}},
      {...base, summary:{...base.summary, contractAddress}},
      {...base, sourceId, raw:{input:'0xdeadbeef'}},
      {...base, sourceId, raw:{input:'0x'}},
    ]) {
      assert.equal(ctx.sourceIdForRow(record),sourceId);
      assert.equal(ctx.portalRowIsVisible(record,filter()),true, sourceId);
    }
  }
});
test('named EVM sources still obey source, search, archive year and byte-size filters', () => {
  const record = {coin:'evm', sourceId:'evmGomez', txid:'b'.repeat(64),
    summary:{title:'Gomez transaction',blockTime:Date.UTC(2025,0,1)/1000,transactionBytes:120}};
  assert.equal(ctx.portalRowIsVisible(record,filter()),true);
  assert.equal(ctx.portalRowIsVisible(record,filter({sourceEnabled: id => id !== 'evmGomez'})),false);
  assert.equal(ctx.portalRowIsVisible(record,filter({query:'other term',words:['other','term']})),false);
  assert.equal(ctx.portalRowIsVisible(record,filter({year:'2026'})),false);
  assert.equal(ctx.portalRowIsVisible(record,filter({minBytes:121})),false);
});
test('unknown EVM contracts and ordinary transfers still need content evidence', () => {
  for (const record of [
    {coin:'evm', summary:{title:'EVM transaction'}},
    {coin:'evm', summary:{contractName:'Unregistered contract'}, raw:{input:'0xdeadbeef'}},
    {coin:'ecash', summary:{title:'Transaction'}},
    {coin:'litecoin', summary:{title:'Transaction'}}
  ]) {
    assert.equal(ctx.portalRowIsVisible(record,filter()),false);
    assert.equal(ctx.portalRowIsVisible(record,filter({contentOnly:false})),true);
  }
  const message = {coin:'evm', summary:{opReturnText:'An intentional message'}};
  assert.equal(ctx.portalRowIsVisible(message,filter()),true);
});

test('PSVTEST exclusion matches the three exported records, including catalog-only rows, and is not restricted to BSV', async()=>{
  vm.runInContext(await readFile(new URL('../js/chisel.bitcoin-visibility.js',import.meta.url),'utf8'),ctx);
  const records=[
    ['e5fa1cac6b4aa3409d69bec8616c8e2ac18615c86242b962365964228b293cca','PSVTEST|1|BSV|1798118551|567112046'],
    ['9bb06eb8554d3a094fb14bca08ee05b39563c7a1e76e89d9306c94a16d65ef1b','PSVTEST|1|BSV|1798118553|567112048'],
    ['1fdcd76f97a16041c85ce0238755901d4c94385229b78f5327ab4746ebd11719','PSVTEST|1|BSV|1798118552|567112047']
  ];
  const prefs=ctx.CHISEL_BITCOIN_VISIBILITY.prefs;
  const hidden=filter({contentOnly:false,bitcoinVisibility:prefs.snapshot()});
  for(const [txid,text] of records){
    for(const coin of ['bsv','ecash','mvc','evm']){
      const row={coin,txid,summary:{title:text,blockHeight:981244}};
      assert.equal(ctx.portalRowIsVisible(row,hidden),false);
      row.summary.opReturnText=text;
      assert.equal(ctx.portalRowIsVisible(row,hidden),false);
      assert.equal(ctx.portalRowIsVisible(row,filter({bitcoinVisibility:{...prefs.snapshot(),psvtest:false}})),true);
    }
  }
  assert.equal(ctx.portalRowIsVisible({coin:'bsv',summary:{title:'A note',opReturnText:'Discuss PSVTEST|1|BSV|1798118551|567112046'}},hidden),true);
  assert.equal(ctx.portalRowIsVisible({coin:'bsv',draftRecord:{},summary:{title:records[0][1]}},hidden),true);
  const cache=new WeakMap();
  ctx.portalRowCacheFor=row=>{if(!cache.has(row))cache.set(row,{});return cache.get(row);};
  let reads=0;
  ctx.extractOutputs=raw=>{reads++;return raw.outputs;};
  const mutable={coin:'bsv',summary:{title:'Transaction'},raw:{outputs:[{opReturnText:records[0][1]}]}};
  assert.equal(ctx.portalRowIsVisible(mutable,hidden),false);
  assert.equal(ctx.portalRowIsVisible(mutable,hidden),false);
  assert.equal(reads,1);
  mutable.raw={outputs:[{opReturnText:'Human message'}]};
  assert.equal(ctx.portalRowIsVisible(mutable,hidden),true);
  assert.equal(reads,2);
});
