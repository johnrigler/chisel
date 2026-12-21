import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(new URL('../'+path,import.meta.url),'utf8');

test('touch targets are shared, versioned and cached for all three entry points',async()=>{
  const css=await read('chisel.touch.css');
  assert.match(css, /\(max-width: 760px\), \(hover: none\) and \(pointer: coarse\) and \(max-width: 1000px\)/);
  assert.match(css,/--touch-target: 48px/);
  const pages=await Promise.all(['index.html','identity.html','bitcoin.html'].map(read));
  const rev=pages[0].match(/chisel\.touch\.css\?rev=([^"]+)/)?.[1];
  assert.ok(rev);
  for(const page of pages) assert.ok(page.includes('chisel.touch.css?rev='+rev));
  assert.ok((await read('service-worker.js')).includes('chisel.touch.css?rev='+rev));
  assert.match(css,/\.headerIcon\[href="identity\.html"\]::after\s*\{\s*content: "Identity"/);
  assert.match(css,/grid-template-areas: "first prev next last" "jump jump go go"/);
  assert.match(css,/\.portalExpandButton\s*\{\s*grid-area: toggle;\s*width: var\(--touch-target\)/);
  assert.match(css,/#indexControls > button.*min-width: var\(--touch-target\)/);
});
