import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
const source = await readFile(new URL('../chisel.portal.js', import.meta.url), 'utf8');
const code = source.match(/  function findYamlBlock\(value\) \{[\s\S]*?\n  \}\n(?=\n  function yamlSourceForRow)/)[0];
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
  const renderer = source.slice(source.indexOf('  function appendYamlRecord('), source.indexOf('  function extractUrlsFromText('));
  assert.match(renderer, /appendReadablePortalText\(section, value, true\)/);
  assert.match(renderer, /copyPortalText\(value, copy\)/);
  assert.doesNotMatch(renderer, /innerHTML/);
});

test('only URL substrings become anchors; YAML text stays identical', () => {
  const functions = source.slice(source.indexOf('  function transactionTextUrlRanges('), source.indexOf('  function findYamlBlock('));
  const node = tag => ({tag, children: [], textContent: '', appendChild(child) { this.children.push(child); }});
  const context = {
    document: {createElement: node},
    CHISEL: {safeWebUrl: value => /^https?:\/\//.test(value) ? value : ''},
    window: {location: {href: 'https://example.org/'}},
    decodeHtmlEntities: value => value,
    setSafeHref: (element, value) => {element.href = value;}
  };
  const append = vm.runInNewContext(functions + '\nappendLinkedTransactionText', context);
  const original = '--- register # https://x.com\n  - aaa\n  - https://example.org/path\n';
  const pre = node('pre');
  append(pre, original);
  assert.equal(pre.children.map(child => child.textContent).join(''), original);
  assert.deepEqual(pre.children.filter(child => child.tag === 'a').map(child => [child.textContent, child.href]),
    [['https://x.com', 'https://x.com'], ['https://example.org/path', 'https://example.org/path']]);
});
test('record titles, media cards and thumbnails are not external anchors', () => {
  assert.doesNotMatch(source, /const titleLink = document\.createElement\("a"\)/);
  assert.doesNotMatch(source, /const media = document\.createElement\(url \? "a" : "div"\)/);
  assert.doesNotMatch(source, /const thumbnailLink = document\.createElement\("a"\)/);
  assert.match(source, /a\.textContent = url;/);
});

test('stream and expanded records share the same real pre enclosure', () => {
  const stream = source.slice(source.indexOf('  function renderPortalStreamItem('), source.indexOf('  function appendPortalDraftDetails('));
  assert.match(stream, /const yamlText = findYamlBlock\(yamlSource\);/);
  assert.match(stream, /appendReadablePortalText\(titleWrap, yamlText, true\);/);
  assert.match(stream, /if \(!yamlText && opText && !post\)/);
  const helper = source.slice(source.indexOf('  function makeYamlPre('), source.indexOf('  function appendYamlRecord('));
  assert.match(helper, /document\.createElement\("pre"\)/);
  assert.match(helper, /pre\.textContent = value;/);
  assert.match(helper, /whiteSpace = "pre"/);
});
test('YAML source selection prefers original text and rejects flattened summaries', () => {
  const helper = source.slice(source.indexOf('  function yamlSourceForRow('), source.indexOf('  function makeYamlPre('));
  const pick = vm.runInNewContext(code + '\n' + helper + '\nyamlSourceForRow', {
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
});

test('YAML stream bypasses the clamped title class', () => {
  assert.match(source, /titleWrap\.className = yamlText \? "portalStreamYaml" : "portalStreamTitle";/);
});

test('record search results use the shared renderer and a separate navigation anchor', async () => {
  const explore = await readFile(new URL('../chisel.portal.explore.js', import.meta.url), 'utf8');
  assert.match(source, /renderPayload: appendReadablePortalText/);
  assert.match(explore, /deps.renderPayload\(view.title, title, payload.yaml\)/);
  assert.match(explore, /const node = doc.createElement\("div"\); node.className = "portalRecordResult"/);
});
test('shared renderer preserves the first ten lines and expands to the original text', () => {
  const code = source.slice(source.indexOf('  function makeYamlPre('), source.indexOf('  function appendYamlRecord('));
  function node(tag) {
    return {tag, children: [], style: {}, attributes: {}, textContent: '',
      appendChild(child) { child.parentNode = this; this.children.push(child); },
      replaceChild(next, old) { next.parentNode = this; this.children[this.children.indexOf(old)] = next; },
      get firstChild() { return this.children[0]; },
      setAttribute(key, value) { this.attributes[key] = value; },
      getAttribute(key) { return this.attributes[key]; }};
  }
  const append = vm.runInNewContext(code + '\nappendReadablePortalText', {
    document: {createElement: node}, appendLinkedTransactionText: (el, text) => { el.textContent = text; }
  });
  const lines = Array.from({length: 13}, (_, i) => '  - line ' + i + '  \r\n');
  const container = node('div');
  append(container, lines.join(''), true);
  const wrapper = container.firstChild, button = wrapper.children[1];
  assert.equal(wrapper.firstChild.tag, 'pre');
  assert.equal(wrapper.style.marginBottom, '1em');
  assert.equal(wrapper.firstChild.textContent, lines.slice(0, 10).join(''));
  assert.equal(button.textContent, '[more]');
  const click = {currentTarget: button, preventDefault() {}, stopPropagation() {}};
  button.onclick(click);
  assert.equal(wrapper.firstChild.textContent, lines.join(''));
  assert.equal(button.textContent, '[less]');
  button.onclick(click);
  assert.equal(wrapper.firstChild.textContent, lines.slice(0, 10).join(''));
  const short = node('div');
  append(short, '---\n  - one\n', true);
  assert.equal(short.firstChild.children.length, 1);
});
