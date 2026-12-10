import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
const portal = await readFile(new URL('../chisel.portal.js', import.meta.url), 'utf8');
const store = await readFile(new URL('../chisel.portal.store.js', import.meta.url), 'utf8');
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
  assert.match(portal, /verify\.textContent = canonicalCoinForRow\(row\) === "mvc" \? "View on MVCScan"/);
});
