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
  assert.match(renderer, /pre\.textContent = value;/);
  assert.match(renderer, /copyPortalText\(value, copy\)/);
  assert.doesNotMatch(renderer, /innerHTML|appendLinkedTransactionText\(pre, value\)/);
});
