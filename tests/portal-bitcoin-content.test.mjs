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
