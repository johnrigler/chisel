import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
const portal = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const helper = portal.slice(portal.indexOf('  function compactPortalHeading('), portal.indexOf('  function renderPortalStreamItem('));
test('closed previews bound prose but retain complete multiline source', () => {
  const source = Array.from({length: 200}, (_, i) => 'line ' + i).join('\n');
  const code = portal.slice(portal.indexOf('  function bbCodeForText('), portal.indexOf('  function extractUrlsFromText('));
  function node(tag) {
    return {tag, children: [], dataset: {}, attributes: {}, textContent: '',
      appendChild(child) { child.parentNode = this; this.children.push(child); },
      setAttribute(k,v) { this.attributes[k] = v; }};
  }
  const render = vm.runInNewContext(code + '\nappendReadablePortalText', {
    document: {createElement: node},
    appendLinkedTransactionText: (n, v) => { n.textContent = v; }
  });
  const target = node('div');
  render(target, source, false);
  const [pre, disclosure] = target.children[0].children;
  assert.equal(pre.tag, 'pre');
  assert.equal(pre.textContent, source);
  assert.equal(pre.attributes['data-preview'], '');
  assert.equal(disclosure.textContent, '[more]');
  const prose = node('div'); render(prose, 'x'.repeat(10000), false);
  assert.equal(prose.children[0].children[0].textContent.length, 400);
  const short = node('div'); render(short, 'Short note', false);
  assert.equal(short.children[0].children[0].textContent, 'Short note');
  assert.equal(short.children[0].children.length, 1);
});
test('bare and JSON-carried base64 raster images are recognized without a protocol marker', () => {
  const context = vm.createContext({canonicalCoinForRow: () => 'bsv', atob, safeArray:v=>Array.isArray(v)?v:[]});
  vm.runInContext(portal.slice(portal.indexOf('  function base64NativeFileForRow('), portal.indexOf('  function looksLikeAddressLine(')), context);
  const png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAAB';
  const row = text => ({summary: {opReturnText: text}});
  assert.equal(context.bsvInlineImageForRow(row(png)).mime, 'image/png');
  assert.equal(context.bsvInlineImageForRow(row(JSON.stringify({image: png}))).mime, 'image/png');
  assert.equal(context.bsvInlineImageForRow(row('ordinary prose')), null);
});

test('headings collapse whitespace and never exceed 120 characters', () => {
  const context = vm.createContext({});
  vm.runInContext(helper, context);
  assert.equal(context.compactPortalHeading('Short\n  title'), 'Short title');
  assert.equal(context.compactPortalHeading('x'.repeat(10000)).length, 120);
  assert.ok(context.compactPortalHeading('x'.repeat(10000)).endsWith('…'));
  assert.equal(context.compactPortalHeading(''), '');
});
