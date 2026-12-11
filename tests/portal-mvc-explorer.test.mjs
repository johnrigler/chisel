import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
const portal = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const store = await readFile(new URL('../js/chisel.portal.store.js', import.meta.url), 'utf8');
const window = {};
vm.runInNewContext(store, {window});
const source = portal.match(/  function rowExplorerUrl\(row\) \{[\s\S]*?\n  \}/)[0];
const resolve = vm.runInNewContext(source + '\nrowExplorerUrl', {canonicalCoinForRow: window.CHISEL_PORTAL_STORE.canonicalCoinForRow, getThunderwords: () => null});
test('MVC and SPACE rows link to their native transaction explorer', () => {
  const txid = 'acd06fee07d3045834ef65d90672a68c6c2d8f3b1f81a6ac5f795d6062254a6e';
  for (const coin of ['mvc', 'SPACE', 'microvisionchain']) {
    assert.equal(resolve({txid, summary:{coin, explorerUrl:'https://example.com/old'}}), 'https://www.mvcscan.com/tx/' + txid);
  }
  assert.equal(resolve({txid, summary:{coin:'mvc'}, draftRecord:true}), '');
  assert.equal(resolve({txid:'bad', summary:{coin:'mvc'}}), '');
  assert.equal(resolve({txid, summary:{coin:'litecoin'}}), 'https://blockchair.com/litecoin/transaction/' + txid);
  assert.match(portal, /label:"MVCScan", url:rowExplorerUrl\(row\)/);
});

test('MAN links use the owner output rather than the data output', () => {
  const source = portal.match(/  function rowMetaIdUrl\(row\) \{[\s\S]*?\n  \}/)[0];
  const resolvePin = vm.runInNewContext(source + '\nrowMetaIdUrl', {
    canonicalCoinForRow: window.CHISEL_PORTAL_STORE.canonicalCoinForRow,
    getOutputAddress: output => output.scriptPubKey?.address || ''
  });
  const txid = 'acd06fee07d3045834ef65d90672a68c6c2d8f3b1f81a6ac5f795d6062254a6e';
  const summary = {coin:'mvc', files:[{protocol:'MetaID',output:1}]};
  const data = {scriptPubKey:{type:'nulldata'}};
  const owner = {scriptPubKey:{type:'pubkeyhash',address:'owner'}};
  const base = 'https://man.metaid.io/pin/' + txid + 'i';
  assert.equal(resolvePin({txid,summary,raw:{vout:[owner,data]}}),base+'0');
  assert.equal(resolvePin({txid,summary,raw:{vout:[data,owner]}}),base+'1');
  assert.equal(resolvePin({txid,summary}),base+'0');
  assert.equal(resolvePin({txid,summary:{...summary,pinId:txid+'i3'}}),base+'3');
  assert.equal(resolvePin({txid,summary:{coin:'mvc'}}),'');
  assert.equal(resolvePin({txid,summary:{...summary,coin:'bsv'}}),'');
  assert.equal(resolvePin({txid,summary,draftRecord:true}),'');
});

test('Agent Browser opens Buzz using the protocol route and preserves the MAN PIN', () => {
  const pinSource = portal.match(/  function rowMetaIdUrl\(row\) \{[\s\S]*?\n  \}/)[0];
  const agentSource = portal.match(/  function rowAgentBrowserUrl\(row\) \{[\s\S]*?\n  \}/)[0];
  const resolveAgent = vm.runInNewContext(pinSource + '\n' + agentSource + '\nrowAgentBrowserUrl', {
    canonicalCoinForRow: window.CHISEL_PORTAL_STORE.canonicalCoinForRow,
    getOutputAddress: output => output.scriptPubKey?.address || ''
  });
  const txid = '1e81704c03fbf5c8c60ecb9da43af46caabe950c3cc8bca05d08115c0e2076e7';
  const base = 'https://openagentinternet.org/browser/';
  const row = name => ({txid, summary:{coin:'mvc',pinId:txid+'i3',files:[{protocol:'MetaID',name}]}});
  assert.equal(resolveAgent(row('bc1p20k3x2c4mglfxr5wa5sgtgechwstpld80kru2cg4gmm4urvuaqqsvapxu0:/protocols/simplebuzz')), base+'map/simplebuzz/pin/'+txid+'i3');
  assert.equal(resolveAgent(row('/protocols/metaapp')), base+'metaapp/'+txid+'i3');
  assert.equal(resolveAgent(row('/protocols/paylike')), base+'pin/'+txid+'i3');
  assert.equal(resolveAgent({...row('/protocols/simplebuzz'),draftRecord:true}), '');
  assert.equal(resolveAgent({txid,summary:{coin:'mvc'}}), '');
  assert.equal(resolveAgent({txid,summary:{coin:'bsv',files:[{protocol:'MetaID',name:'/protocols/simplebuzz'}]}}), '');
  assert.match(portal, /label:"Agent Browser", url:rowAgentBrowserUrl\(row\)/);
});
