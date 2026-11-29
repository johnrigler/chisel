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
  assert.match(renderer, /appendLinkedTransactionText\(pre, value\);/);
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
