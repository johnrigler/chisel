import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const source = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const config = JSON.parse(await readFile(new URL('../chisel.portal.config.json', import.meta.url), 'utf8'));
const start = source.indexOf('  const portalArchiveLoads = new Map();');
const end = source.indexOf('  function portalRowIsVisible', start);
const code = source.slice(start, end);

function fixture(loader, extra = {}) {
  const state = {portalLoadGeneration: 0, staticDatasetReports: []};
  const context = {state, configValue: (name, fallback) => config[name] ?? fallback,
    loadStaticManifest: loader, URL, URLSearchParams, initialPortalFilters:new URLSearchParams(),
    window:{location:{href:"https://example.test/chisel/",hash:""}},
    getPortalSearchText:()=>"", ...extra};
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

test('weekly archive loads one bounded catalog and falls back when invalid', async () => {
  const calls = [];
  const page = {path:"index/weekly/2026-W50/all-0001-aaaaaaaaaaaaaaaa.json",coin:"all",records:2};
  const bsvPage = {path:"index/weekly/2026-W47/bsv-0001-bbbbbbbbbbbbbbbb.json",coin:"bsv",records:2};
  const manifest = {records:9,defaultIndex:page.path};
  const extra = {
    initialPortalFilters:new URLSearchParams("sources=bsv"),
    staticData:{
      weeklyCatalogPages:()=>[page,bsvPage],
      weeklyCatalogInitialPage:(pages,sources)=>pages.find(p=>p.coin===sources[0]) || pages.find(p=>p.coin==="all")
    },
    staticTransport:{
      fetchCatalogJson:async url=>{calls.push(url); return url.endsWith("weekly.manifest.json")?manifest:{records:10};},
      loadManifest:async (url,settings,initial)=>{calls.push(initial.defaultIndex);return {baseUrl:"https://example.test/data/",index:{transactions:[{},{}]}};}
    },
    normalizeStaticDatasetRows:index=>index.transactions,
    mergeStaticRows:rows=>({total:rows.length}),
    requestPortalRender(){}, recordPortalError(){}
  };
  let fallbacks=0;
  const {loadPortalArchiveYear}=fixture(async()=>{fallbacks++;return {total:10};},extra);
  const first=await loadPortalArchiveYear("2026");
  assert.equal(first.weekly,true);
  assert.equal(first.total,2);
  assert.equal(first.snapshotRecords,9);
  assert.equal(fallbacks,0);
  assert.equal(calls.filter(x=>x===bsvPage.path).length,1);
  extra.staticTransport.loadManifest=async()=>({index:{transactions:[]}});
  const fallback=await loadPortalArchiveYear("2026",{refresh:true});
  assert.equal(fallback.total,10);
  assert.equal(fallbacks,1);
});
