import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';
import test from 'node:test';
import vm from 'node:vm';
import {installPortalBrowserDependencies} from './helpers/portal-browser.mjs';

function node(tag) {
  return {
    tag, children: [], dataset: {}, attributes: {}, ownText: '',
    appendChild(child) { child.parentNode = this; this.children.push(child); },
    get textContent() { return this.ownText + this.children.map(child => child.textContent).join(''); },
    set textContent(text) { this.children = []; this.ownText = text; },
    setAttribute(key,value) { this.attributes[key] = value; },
    getAttribute(key) { return this.attributes[key]; },
    toggleAttribute(key,force) { if (force) this.attributes[key] = ''; else delete this.attributes[key]; }
  };
}
const context = installPortalBrowserDependencies({
  document: {createElement: node, createTextNode(text) { const n = node('#text'); n.textContent = text; return n; }},
  URL, TextDecoder, Uint8Array, crypto: webcrypto, ArrayBuffer, DataView
});
const B = context.window.CHISEL_BUNDLE;
for (const file of ['chisel.portal.payload.js','chisel.utxo.wire.js']) {
  vm.runInContext(await readFile(new URL('../js/' + file, import.meta.url), 'utf8'), context);
}
const portal = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const renderer = portal.slice(portal.indexOf('  function bbCodeForText('), portal.indexOf('  function extractUrlsFromText('));
context.appendLinkedTransactionText = B.appendLinkedTransactionText;
let copied;
context.copyPortalText = async text => { copied = text; };
const render = vm.runInContext(renderer + '\nappendReadablePortalText', context);
function renderMarkup(text) { const result = node('div'); B.appendLedgerMarkupText(result, text); return result; }
function tags(root, tag) { return (root.tag === tag ? [root] : []).concat(root.children.flatMap(child => tags(child, tag))); }

test('ordinary and nested BBCode renders locally, and unknown marks remain literal', () => {
  const result = renderMarkup('[B]bold [i]inner[/i][/B] [u]under[/u] [s]old[/s] [quote=Alice]answer[/quote] [new]unknown[/new]');
  assert.equal(tags(result,'strong')[0].textContent,'bold inner');
  assert.equal(tags(result,'em')[0].textContent,'inner');
  assert.equal(tags(result,'u')[0].textContent,'under');
  assert.equal(tags(result,'s')[0].textContent,'old');
  assert.equal(result.textContent,'bold inner under old Alice: answer [new]unknown[/new]');
});

test('complete raw archived XEC post verifies TXID and renders its X reference', async () => {
  // Wire bytes retrieved from chisel_2025/xec/898/898289/<txid>.tx.
  const bytes = Buffer.from('AgAAAAE3MFIQrXTr2xR7EwNWcAYZ4oCl0XPdVlfSZQtcczfmDAIAAABkQZUYOB55DmWGjhSZRVsAe5m6faA/YMOsReXiuGJj7KhUUzCGtY8Zyw/XiLj87/IMH5GE3Gep60q9mtebjFtnOMBBIQP1Bx+bECxUn/pwEnDV5aqUSG7YSrzXr+Ew4SONnTKRcv////8DAAAAAAAAAABIagRjaGF0BHBvc3Q8W3R3dF0xOTI2NDMzMzQwMTAzNTczOTczP3Q9aUFBZjNnQ0h5b0dsS05xUlZ4VEJyZyZzPTE5Wy90d3RdJgIAAAAAAAAZdqkUcKeEYz6UK34cmUclWRDIEyYjIlyIrHnbBAAAAAAAGXapFDtRSk/a9ItuPL6djZliaOIdJ9ixiKwAAAAA','base64');
  const tx = await context.CHISEL_UTXO_WIRE.decodeTransaction(bytes, 'ecash');
  assert.equal(tx.txid, '4b3a736a215e9827297f9fdc298f33f5b63f6a94a85fb716f2cc09b79698facf');
  const payload = context.CHISEL_PORTAL_PAYLOAD.fromOutput(tx.vout[0]);
  assert.equal(payload.protocol, 'ecash-chat');
  assert.equal(payload.action,'post');
  assert.equal(payload.text,'[twt]1926433340103573973?t=iAAf3gCHyoGlKNqRVxTBrg&s=19[/twt]');
  const rendered = node('div');
  render(rendered, payload.text, false, true);
  const link = tags(rendered,'a')[0];
  assert.equal(link.href,'https://x.com/i/status/1926433340103573973');
  assert.equal(link.textContent,'X post 1926433340103573973');
  assert.equal(link.rel,'noopener noreferrer');
  assert.equal(tags(rendered,'button')[0].textContent,'COPY SOURCE');
  tags(rendered,'button')[0].onclick({preventDefault(){},stopPropagation(){}});
  assert.equal(copied, payload.text);
  assert.equal(payload.scriptHex, tx.vout[0].scriptPubKey.hex);
  assert.equal(Buffer.from(payload.base64,'base64').toString('hex'), payload.hex);
});

test('explicit URL and image references are links, not auto-loaded external media', () => {
  const result = renderMarkup('[url="https://example.org/?x=1&y=2"]website[/url] [url]ipfs://bafkreihdwdcefgh4dqkjv67uzcmw7ojee6xedzdetojuzjevtenxquvyku[/url] [img]https://example.org/a.png[/img]');
  const links = tags(result,'a');
  assert.equal(links.length,3);
  assert.equal(links[0].href,'https://example.org/?x=1&y=2');
  assert.equal(links[0].textContent,'website');
  assert.match(links[1].href,/^https:\/\/ipfs.io\/ipfs\//);
  assert.equal(links[2].href,'https://example.org/a.png');
  for (const tag of ['img','script','iframe']) assert.equal(tags(result,tag).length,0);
});

test('malformed, dangerous and excessive markup stays inert and recoverable', () => {
  for (const text of [
    '[b]unclosed', '[b][i]crossed[/b][/i]', '[b=x]invalid[/b]',
    '[url=javascript:alert(1)]bad[/url]', '[url=data:text/html,x]bad[/url]',
    '[url=https://user:password@example.org]bad[/url]', '[img]javascript:alert(1)[/img]',
    '[twt]1/../../evil[/twt]', '[url=https://example.org][url=https://evil.org]nested[/url][/url]',
    '[b]'.repeat(17)+'deep'+'[/b]'.repeat(17)
  ]) {
    const result = renderMarkup(text);
    assert.equal(tags(result,'a').length,0, text);
    assert.equal(result.textContent,text);
  }
  const injection = renderMarkup('[b]<script>alert(1)</script>[/b]');
  assert.equal(tags(injection,'script').length,0);
  assert.equal(injection.textContent,'<script>alert(1)</script>');
  const code = renderMarkup('[code][b]https://example.org[/b][/code]');
  assert.equal(tags(code,'a').length,0);
  assert.equal(tags(code,'strong').length,0);
  assert.equal(tags(code,'code')[0].textContent,'[b]https://example.org[/b]');
});

test('YAML remains literal; multiline BBCode keeps whitespace and raw copy', () => {
  const yaml = node('div');
  render(yaml,'---\n  label: "[b]literal[/b]"\n', true, true);
  assert.equal(tags(yaml,'strong').length,0);
  assert.match(tags(yaml,'pre')[0].textContent,/\[b\]literal\[\/b\]/);
  const text = '[b]heading[/b]\r\n  text  \r\n' + '  line\r\n'.repeat(12);
  const rich = node('div');
  render(rich,text,false,true);
  const pre = tags(rich,'pre')[0];
  assert.equal(pre.textContent,text.replace('[b]','').replace('[/b]',''));
  assert.equal(pre.getAttribute('data-preview'),'');
  const buttons = tags(rich,'button');
  buttons[0].onclick({currentTarget:buttons[0],preventDefault(){},stopPropagation(){}});
  assert.equal(pre.getAttribute('data-preview'),undefined);
  buttons[1].onclick({preventDefault(){},stopPropagation(){}});
  assert.equal(copied,text);
});

test('long single-line markup is never cut mid-tag by preview', () => {
  const value = '[b]' + 'x'.repeat(600) + '[/b]';
  const result = node('div');
  render(result,value,false);
  assert.equal(tags(result,'strong')[0].textContent,'x'.repeat(600));
  const control = tags(result,'button')[0];
  assert.equal(control.textContent,'[more]');
  control.onclick({currentTarget:control,preventDefault(){},stopPropagation(){}});
  assert.equal(tags(result,'strong')[0].textContent,'x'.repeat(600));
  assert.equal(control.textContent,'[less]');
});
