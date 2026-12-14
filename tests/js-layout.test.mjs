import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readdirSync, readFileSync, existsSync} from 'node:fs';
const root = new URL('../', import.meta.url);
test('root JavaScript modules stay under js; service worker retains root scope', () => {
  assert.deepEqual(readdirSync(root).filter(n=>n.endsWith('.js')).sort(), ['service-worker.js']);
  for (const page of ['index.html','evm.html','qrScan.html','ctp500-test.html','identity.html','records.html','scan.html']) {
    const html = readFileSync(new URL(page,root),'utf8');
    for(const match of html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)){
      const url = new URL(match[1], new URL(page, root));
      if(url.protocol !== 'file:') continue;
      assert.ok(existsSync(url), page + ': missing ' + match[1]);
    }
  }
});

// Execute the actual dynamic loader: static HTML checks cannot see this URL.
test('Litecoin receipt loader resolves its sibling exactly once under arbitrary site prefixes', () => {
  const source = readFileSync(new URL('js/chisel.litecoin.js', root), 'utf8');
  const marker = '(function loadLitecoinReceiptTracker() {';
  const start = source.indexOf(marker);
  assert.ok(start >= 0);
  const loader = source.slice(start);
  for (const base of ['https://rigler.org/chisel/', 'https://example.org/ipfs/bafyfixture/', 'https://example.org/']) {
    const appended = [];
    const document = {
      currentScript: {src: base + 'js/chisel.litecoin.js?rev=test'},
      createElement: tag => { assert.equal(tag, 'script'); return {}; },
      head: {appendChild: script => appended.push(script)}
    };
    vm.runInNewContext(loader, {URL, document});
    assert.equal(appended.length, 1);
    assert.equal(appended[0].async, false);
    const receipt = new URL(appended[0].src);
    assert.equal(receipt.origin + receipt.pathname, base + 'js/chisel.litecoin.receipt.js');
    assert.ok(receipt.searchParams.get('rev'), 'receipt asset must have a cache revision');
    assert.ok(existsSync(new URL('js/chisel.litecoin.receipt.js', root)));
  }
});
