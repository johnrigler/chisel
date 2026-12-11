import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const window = {}, read = p => readFile(new URL('../'+p, import.meta.url),'utf8');
for (const path of ['js/chisel.metaid.js','js/chisel.portal.store.js','js/chisel.portal.record.js']) vm.runInNewContext(await read(path),{window,URL});
const api = window.CHISEL_METAID;
const pin = 'cff7c549f7d10e937cc6853cad3144733c7ed94ddf1651a16fd252d88887aba1i0';
const base = 'https://openagentinternet.org/browser/metaapp/';
test('MetaApp references preserve the PIN and reject other origins and unsupported suffixes',()=>{
  for (const ref of [pin,'metaapp://'+pin,base+pin]) {
    const app = api.metaAppReference(ref);
    assert.equal(app.pin,pin);assert.equal(app.txid,pin.slice(0,64));assert.equal(app.href,base+pin);
  }
  for (const ref of ['https://example.com/browser/metaapp/'+pin,base+pin+'?x=1','metaapp://'+pin.replace(/i0$/,'i1'),'javascript:'+pin]) assert.equal(api.metaAppReference(ref),null);
  assert.equal(api.reference('metaapp://'+pin).href,base+pin);
});
test('MetaApp metadata validates path and PIN and does not guess a chain',()=>{
  const record = {id:pin,path:'/protocols/metaapp',chainName:'mvc',contentSummary:'<script>alert(1)</script>'};
  assert.equal(api.metaAppRecord({data:{pin:record}},pin).coin,'mvc');
  assert.equal(api.metaAppRecord({data:{...record,chainName:''}},pin).coin,'');
  assert.equal(api.metaAppRecord({data:{...record,chainName:'constructor'}},pin).coin,'');
  assert.equal(api.metaAppRecord({data:{...record,path:'/protocols/simplebuzz'}},pin),null);
  assert.equal(api.metaAppRecord({data:{...record,id:'a'.repeat(64)+'i0'}},pin),null);
});
test('MVC transaction routes round trip',()=>{
  const route = window.CHISEL_PORTAL_RECORD.parseRoute('https://example.org/ipfs/test/index.html?mode=portal&coin=mvc&txid='+pin.slice(0,64));
  assert.equal(route.coin,'mvc');assert.equal(route.txid,pin.slice(0,64));
});
