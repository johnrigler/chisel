import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';

const source=await readFile(new URL('../js/chisel.portal.js',import.meta.url),'utf8');
const manifest=JSON.parse(await readFile(new URL('../data-bundled/manifest.json',import.meta.url),'utf8'));
const config=JSON.parse(await readFile(new URL('../chisel.portal.config.json',import.meta.url),'utf8'));

test('default discovery no longer probes the retired central archive',()=>{
  assert.deepEqual(config.staticDataSources,[]);
  assert.deepEqual(config.staticManifestMirrors,[]);
  assert.deepEqual(config.staticManifestPaths,['data-bundled/manifest.json']);
  assert.ok(config.staticDiscoveryManifestPaths.every(x=>!x.includes('rigler.org/chisel_data/')));
  assert.ok(config.archiveManifests['2026']);
  assert.doesNotMatch(source,/rigler\.org\/chisel_data\//);
});

test('only indexed annotation URLs are scheduled, at most once per session',async()=>{
  const calls=[];
  const base='https://example.test/chisel/data-bundled/';
  const paths=manifest.annotationPaths;
  assert.ok(paths.length > 0);
  assert.equal(new Set(paths).size, paths.length);
  const context={
    URL, window:{location:{href:base}}, safeArray:v=>Array.isArray(v)?v:[],
    staticData:{joinDataPath:(base,path)=>new URL(path,base).href},
    indexedAnnotationUrls:new Set(), attemptedIndexedAnnotationUrls:new Set(),
    staticAnnotationUrls:row=>[base+row.path,'https://other.test/'+row.path],
    tickerForCoin:()=> 'LTC', canonicalCoinForRow:()=> 'litecoin',
    configBool:()=>true, visibleAnnotationsLoading:false, state:{portalLoadGeneration:1},
    loadPortalAnnotation:async (row,opts)=>calls.push({row,opts}),yieldPortalThread:async()=>{}
  };
  vm.createContext(context);
  vm.runInContext(source.slice(source.indexOf('  function registerAnnotationIndex('),source.indexOf('  function loadPortalAnnotation(')),context);
  vm.runInContext(source.slice(source.indexOf('  function scheduleVisiblePortalAnnotations('),source.indexOf('  function fileProxyRawUrl(')),context);
  context.registerAnnotationIndex({annotationPaths:[...manifest.annotationPaths,'../secret.json']},base);
  const rows=[...paths.map(path=>({path})),{path:'annotations/litecoin/'+'ab'.repeat(32)+'.json'}];
  context.scheduleVisiblePortalAnnotations(rows);
  await new Promise(resolve=>setImmediate(resolve));
  context.scheduleVisiblePortalAnnotations(rows);
  assert.equal(calls.length,paths.length);
  assert.deepEqual(calls.map(call=>call.row.path).sort(),[...paths].sort());
  for(const call of calls) {
    assert.equal(call.opts.indexedUrls.length,1);
    assert.equal(call.opts.indexedUrls[0],base+call.row.path);
  }
  assert.equal(context.indexedAnnotationUrls.size,paths.length);
  for(const path of manifest.annotationPaths) await readFile(new URL('../data-bundled/'+path,import.meta.url),'utf8');
});
