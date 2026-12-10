import test from 'node:test';
import assert from 'node:assert/strict';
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
