import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const source = await readFile(new URL('../chisel.portal.js', import.meta.url), 'utf8');
const config = JSON.parse(await readFile(new URL('../chisel.portal.config.json', import.meta.url), 'utf8'));
const start = source.indexOf('  const portalArchiveLoads = new Map();');
const end = source.indexOf('  function portalRowIsVisible', start);
const code = source.slice(start, end);

function fixture(loader) {
  const state = {portalLoadGeneration: 0};
  const context = {state, configValue: (name, fallback) => config[name] ?? fallback,
    loadStaticManifest: loader};
  vm.runInNewContext(code + '\nthis.api = {archiveManifestForYear, loadPortalArchiveYear};', context);
  return {state, ...context.api};
}

test('annual archive registry is explicit and complete', () => {
  const {archiveManifestForYear} = fixture(() => {});
  assert.equal(Object.keys(config.archiveManifests).length, 9);
  for (let year = 2019; year <= 2027; year++) {
    assert.equal(archiveManifestForYear(String(year)),
      'https://raw.githubusercontent.com/johnrigler/chisel_' + year + '/main/data/manifest.json');
  }
  assert.equal(archiveManifestForYear('Legacy'), '');
  assert.equal(archiveManifestForYear('toString'), '');
});

test('selected archives load on demand, share pending requests and refresh explicitly', async () => {
  const calls = [];
  const {state, loadPortalArchiveYear} = fixture(async (url, opts) => {
    calls.push({url, opts}); return {total: 5};
  });
  assert.equal(await loadPortalArchiveYear(''), null);
  assert.equal(calls.length, 0);
  await Promise.all([loadPortalArchiveYear('2022'), loadPortalArchiveYear('2022', {refresh: true})]);
  await loadPortalArchiveYear('2022');
  assert.equal(calls.length, 1);
  await loadPortalArchiveYear('2022', {refresh: true});
  assert.equal(calls.length, 2);
  assert.equal(calls[1].opts.refresh, true);
  state.portalLoadGeneration++;
  await loadPortalArchiveYear('2022');
  assert.equal(calls.length, 3);
  assert.equal(calls[2].opts.generation, 1);
});

test('a failed archive load can be retried', async () => {
  let attempts = 0;
  const {loadPortalArchiveYear} = fixture(async () => {
    if (++attempts === 1) throw Error('offline');
    return {total: 2};
  });
  await assert.rejects(loadPortalArchiveYear('2019'), /offline/);
  assert.equal((await loadPortalArchiveYear('2019')).total, 2);
});
