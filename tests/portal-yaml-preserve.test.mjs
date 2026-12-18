import {installPortalBrowserDependencies} from "./helpers/portal-browser.mjs";
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
const source = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const code = source.match(/  function findYamlBlock\(value\) \{[\s\S]*?\n  \}\n(?=\n  function yamlTextForRow)/)[0];
const findYamlBlock = vm.runInNewContext(code + '\nfindYamlBlock');
const cases = [
  [
    "--- register hashtag x.com\n- aaa\n- afdfsdfsd\n",
    "--- register hashtag x.com\n- aaa\n- afdfsdfsd\n"
  ],
  [
    " \r\n--- register # x.com\r\n  - aaa  \r\n\r\n    - b\r\n",
    " \r\n--- register # x.com\r\n  - aaa  \r\n\r\n    - b\r\n"
  ],
  [
    "Intro\n---\nkey: value\nnested:\n  child: a\n...\nOutro",
    "---\nkey: value\nnested:\n  child: a\n...\n"
  ],
  [
    "key: value\nother: value\n",
    "key: value\nother: value\n"
  ],
  [
    "normal prose\nanother sentence",
    ""
  ],
  [
    "---",
    ""
  ],
  [
    "--- register # x.com\n  - <script>alert(1)</script>",
    "--- register # x.com\n  - <script>alert(1)</script>"
  ]
];
for (const [input, expected] of cases) {
  test('preserve YAML source: ' + JSON.stringify(input), () => assert.equal(findYamlBlock(input), expected));
}
test('YAML renderer uses original text, not markup or normalization', () => {
  const renderer = source.slice(source.indexOf('  function appendReadablePortalText('), source.indexOf('  function extractUrlsFromText('));
  assert.match(renderer, /copyPortalText\(text, copy\)/);
  assert.doesNotMatch(renderer, /innerHTML/);
});

test('only URL substrings become anchors; YAML text stays identical', () => {
  const functions = source.slice(source.indexOf('  function transactionTextUrlRanges('), source.indexOf('  function findYamlBlock('));
  const node = tag => ({tag, children: [], textContent: '', appendChild(child) { this.children.push(child); }});
  const context = {
    document: {createElement: node, createTextNode(text) { const n = node("#text"); n.textContent = text; return n; }},
    CHISEL: {safeWebUrl: value => /^https?:\/\//.test(value) ? value : ''},
    window: {location: {href: 'https://example.org/'}},
    decodeHtmlEntities: value => value,
    setSafeHref: (element, value) => {element.href = value;}
  };
  installPortalBrowserDependencies(context);
  const append = vm.runInContext(functions + '\nappendLinkedTransactionText', context);
  const original = '--- register # https://x.com\n  - aaa\n  - https://example.org/path\n';
  const pre = node('pre');
  append(pre, original);
  assert.equal(pre.children.map(child => child.textContent).join(''), original);
  assert.deepEqual(pre.children.filter(child => child.tag === 'a').map(child => [child.textContent, child.href]),
    [['https://x.com', 'https://x.com/'], ['https://example.org/path', 'https://example.org/path']]);
});
test('record titles, media cards and thumbnails are not external anchors', () => {
  assert.doesNotMatch(source, /const titleLink = document\.createElement\("a"\)/);
  assert.doesNotMatch(source, /const media = document\.createElement\(url \? "a" : "div"\)/);
  assert.doesNotMatch(source, /const thumbnailLink = document\.createElement\("a"\)/);
  assert.match(source, /a\.textContent = url;/);
});

test('stream and expanded records share the same real pre enclosure', () => {
  const stream = source.slice(source.indexOf('  function renderPortalStreamItem('), source.indexOf('  function appendPortalDraftDetails('));
  assert.match(stream, /const payload = portalPayloadForRow\(row\);/);
  assert.match(stream, /if \(!expanded\) appendReadablePortalText\(titleWrap, payload.text, payload.yaml\);/);
  const expanded = source.slice(source.indexOf('  function appendPortalInlineDetails('), source.indexOf('  function appendPortalReadingText('));
  assert.match(expanded, /const payload = portalPayloadForRow\(row\);/);
  assert.match(expanded, /appendReadablePortalText\(target, payload.text, payload.yaml, true\)/);
  assert.doesNotMatch(source, /appendYamlRecord|portalYamlRecord/);
  assert.match(stream, /if \(!yamlText && opText && !post && !\(expanded && bbMarkup\)\)/);
  const helper = source.slice(source.indexOf('  function bbCodeForText('), source.indexOf('  function extractUrlsFromText('));
  assert.match(helper, /document\.createElement\("pre"\)/);
  assert.match(helper, /appendLinkedTransactionText\(pre,/);
  assert.match(helper, /portalYamlPre/);
});
test('YAML source selection prefers original text and rejects flattened summaries', () => {
  const helper = source.slice(source.indexOf('  function yamlTextForRow('), source.indexOf('  function bbCodeForText('));
  const pick = vm.runInNewContext(code + '\n' + helper + '\nyamlTextForRow', {
    sourceIdForRow: () => { throw new Error('YAML detection must not inspect chain identity'); },
    rawDecodedForRow: row => row.raw && row.raw.decoded || {},
    extractOutputs: raw => raw && raw.outputs || []
  });
  const original = '--- register hashtag x.com\n  - aaa\n  - DBxYoUTUBEvCoMzzzzzzzzzzzzzzZ31xMU';
  const flattened = original.replace(/\s+/g, ' ');
  for (const coin of ['polygon', 'digibyte', 'litecoin', 'bsv', 'dogecoin']) {
    assert.equal(pick({raw:{decoded:{message:original}},summary:{coin,title:flattened}}), original);
    assert.equal(pick({raw:{outputs:[{opReturnText:original}]},summary:{coin,title:flattened}}), original);
    assert.equal(pick({summary:{coin,originalText:original,title:flattened}}), original);
  }
  assert.equal(pick({draftRecord:{ledger:{opReturnText:original}},summary:{title:flattened}}), original);
  assert.equal(pick({summary:{originalText:original,title:flattened}}), original);
  assert.equal(pick({summary:{title:flattened,cleanText:flattened}}), '');
  assert.equal(pick({summary:{originalText:'Intro\n'+original+'\n...\nOutro'}}), original+'\n...\n');
});

test('YAML stream bypasses the clamped title class', () => {
  assert.match(source, /titleWrap\.className = yamlText \? "portalStreamYaml" : "portalStreamTitle";/);
});

test('record search results use the shared renderer and a separate navigation anchor', async () => {
  const explore = await readFile(new URL('../js/chisel.portal.explore.js', import.meta.url), 'utf8');
  assert.match(source, /renderPayload: appendReadablePortalText/);
  assert.match(explore, /deps.renderPayload\(view.title, title, payload.yaml\)/);
  assert.match(explore, /const node = doc.createElement\("div"\); node.className = "portalRecordResult"/);
});
test('shared renderer keeps the complete original text mounted during disclosure', () => {
  const code = source.slice(source.indexOf('  function bbCodeForText('), source.indexOf('  function extractUrlsFromText('));
  function node(tag) {
    return {tag, children: [], dataset: {}, style: {}, attributes: {}, textContent: '',
      appendChild(child) { child.parentNode = this; this.children.push(child); },
      replaceChild(next, old) { next.parentNode = this; this.children[this.children.indexOf(old)] = next; },
      get firstChild() { return this.children[0]; },
      setAttribute(key, value) { this.attributes[key] = value; },
      getAttribute(key) { return this.attributes[key]; },
      toggleAttribute(key, force) { if (force) this.attributes[key] = ''; else delete this.attributes[key]; }};
  }
  const append = vm.runInNewContext(code + '\nappendReadablePortalText', {
    document: {createElement: node}, appendLinkedTransactionText: (el, text) => { el.textContent = text; }
  });
  const lines = Array.from({length: 13}, (_, i) => '  - line ' + i + '  \r\n');
  const container = node('div');
  append(container, lines.join(''), true);
  const wrapper = container.firstChild, button = wrapper.children[1];
  assert.equal(wrapper.firstChild.tag, 'pre');
  assert.equal(wrapper.className, 'portalReadableText portalYamlText');
  assert.equal(wrapper.firstChild.textContent, lines.join('') + '\r\n');
  assert.equal(wrapper.firstChild.getAttribute('data-preview'), '');
  assert.equal(button.textContent, '[more]');
  const click = {currentTarget: button, preventDefault() {}, stopPropagation() {}};
  button.onclick(click);
  assert.equal(wrapper.firstChild.textContent, lines.join('') + '\r\n');
  assert.equal(button.textContent, '[less]');
  assert.equal(wrapper.firstChild.getAttribute('data-preview'), undefined);
  button.onclick(click);
  assert.equal(wrapper.firstChild.textContent, lines.join('') + '\r\n');
  assert.equal(wrapper.firstChild.getAttribute('data-preview'), '');
  const short = node('div');
  append(short, '---\n  - one\n', true);
  assert.equal(short.firstChild.children.length, 1);
  const original = '---\n  - one';
  for (const suffix of ['', '\n', '\r\n', '\n\n', '\r\n\r\n', '\r\r', '\n  \n']) {
    const target = node('div');
    append(target, original + suffix, true);
    const expected = suffix === '' ? '\n\n' : suffix === '\n' || suffix === '\r\n' ? suffix + suffix : suffix;
    assert.equal(target.firstChild.firstChild.textContent, original + expected);
  }
});

test('YAML uses one CSS presentation and leads the expanded record page', async () => {
  const css = await readFile(new URL('../chisel.portal.mobile.css', import.meta.url), 'utf8');
  assert.match(css, /\.portalYamlPre\s*\{[\s\S]*?white-space: pre;/);
  assert.doesNotMatch(css, /\.portalYamlText\s*\{[^}]*margin-bottom/);
  assert.match(source, /querySelector\("\.portalRecordText, \.portalYamlText"\)/);
  const evm = source.slice(source.indexOf('  function appendPortalEvmDecodedBlock('), source.indexOf('  function appendPortalEvmDecodedBlock(')+3500);
  assert.match(evm, /const reading = portalPayloadForRow\(row\);/);
  assert.match(evm, /const yamlRecord = reading.preformatted \? reading.text : "";/);
});

test('CJK sentence punctuation never extends a prose URL into the next words', () => {
  const node = tag => ({tag, children: [], textContent: '', appendChild(child) { this.children.push(child); }});
  const context = {
    document: {createElement: node, createTextNode(text) { const n = node('#text'); n.textContent = text; return n; }},
    window: {location: {href: 'https://example.org/'}},
  };
  installPortalBrowserDependencies(context);
  const bundle = context.window.CHISEL_BUNDLE;
  const invitation = "Hi, I'm alitayin. Please give a star to the project I'm working on: https://dub.sh/zy7g08m，and reply to this message with your GitHub username, and I'll send you 100,000 XEC";
  const pre = node('pre'); bundle.appendLinkedTransactionText(pre, invitation);
  assert.equal(pre.children.map(child => child.textContent).join(''), invitation);
  assert.deepEqual(pre.children.filter(child => child.tag === 'a').map(child => [child.textContent, child.href]), [
    ['https://dub.sh/zy7g08m', 'https://dub.sh/zy7g08m']
  ]);
  for (const delimiter of ['，', '。', '、', '；', '！', '？']) {
    const input = 'See https://example.org/a' + delimiter + '继续 https://example.org/b';
    const ranges = bundle.transactionTextUrlRanges(input);
    assert.equal(ranges.length, 2);
    assert.equal(ranges[0].raw, 'https://example.org/a');
    assert.equal(input[ranges[0].end], delimiter);
    assert.equal(ranges[1].raw, 'https://example.org/b');
  }
  const exact = 'https://example.org/中文%EF%BC%8Ctext?q=a,b';
  assert.equal(bundle.transactionTextUrlRanges(exact)[0].raw, exact);
  assert.equal(bundle.safePayloadUrl('https://example.org/中文，文件'), 'https://example.org/%E4%B8%AD%E6%96%87%EF%BC%8C%E6%96%87%E4%BB%B6');
});
