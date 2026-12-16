import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const source = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const start = source.indexOf('  const staticManifestImports = new Map();');
const end = source.indexOf('  async function importStaticManifest(', start);
assert.ok(start >= 0 && end > start);

function fixture(importer) {
  const state = {portalLoadGeneration:1};
  const calls = [];
  const context = {state, URL, window:{location:{href:'https://example.test/chisel/'}},
    importStaticManifest: (url, opts) => {calls.push({url, opts}); return importer(url, opts);}};
  vm.runInNewContext(source.slice(start, end) +
    '\nthis.api = {loadStaticManifest, clear:()=>staticManifestImports.clear()};', context);
  return {state, calls, ...context.api};
}
const manifest = 'https://example.test/chisel/data/manifest.json';
const report = {added:22000,updated:0,total:22000};

test('concurrent and sequential callers perform one full import per generation', async () => {
  let finish;
  const f = fixture(() => new Promise(resolve => {finish=resolve;}));
  const initial = f.loadStaticManifest(manifest);
  const concurrent = f.loadStaticManifest('data/manifest.json');
  assert.equal(f.calls.length,1);
  finish(report);
  assert.equal((await initial).added,22000);
  const second = await concurrent;
  assert.equal(second.total,22000);
  assert.equal(second.added,0);
  assert.equal(second.reused,true);
  assert.equal((await f.loadStaticManifest(manifest)).updated,0);
  assert.equal(f.calls.length,1);
});

test('explicit refresh and a new generation import again, failed reads are retryable', async () => {
  let fail = false;
  const f = fixture(async () => {if (fail) throw Error('offline'); return report;});
  await f.loadStaticManifest(manifest);
  await f.loadStaticManifest(manifest,{refresh:true});
  assert.equal(f.calls.length,2);
  f.state.portalLoadGeneration++;
  fail = true;
  await assert.rejects(f.loadStaticManifest(manifest), /offline/);
  fail = false;
  await f.loadStaticManifest(manifest);
  assert.equal(f.calls.length,4);
});

test('reset fences a late import and does not reuse its report in the next generation', async () => {
  const pending = [];
  const f = fixture(() => new Promise(resolve => pending.push(resolve)));
  const a = f.loadStaticManifest(manifest);
  const joined = f.loadStaticManifest(manifest);
  f.state.portalLoadGeneration++;
  f.clear();
  const b = f.loadStaticManifest(manifest);
  pending[0](null); await a;
  assert.equal(await joined,null);
  pending[1](report);
  await b;
  assert.equal((await f.loadStaticManifest(manifest)).reused,true);
  assert.equal(f.calls.length,2);
});
