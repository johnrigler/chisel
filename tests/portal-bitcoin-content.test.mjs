import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';

const source = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const start = source.indexOf('  function readablePortalContent(');
const end = source.indexOf('  function portalContentAllows(', start);
assert.ok(start >= 0 && end > start);
const ctx = vm.createContext({
  rawDecodedForRow: () => null, metaIdPresentation: () => false,
  safeArray: v => Array.isArray(v) ? v : [],
  canonicalCoinForRow: row => row.coin,
  extractOutputs: () => [], extractLines: () => [], looksLikeAddressLine: () => false
});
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
