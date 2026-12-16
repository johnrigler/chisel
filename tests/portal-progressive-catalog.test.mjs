import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';

const source = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const start = source.indexOf('  const STATIC_IMPORT_PAGE_SIZE =');
const end = source.indexOf('  async function loadStaticManifest(', start);
assert.ok(start >= 0 && end > start);
function harness(cancelAfterYield = false) {
  const sizes = [], imported = [], progress = [];
  const state = {portalLoadGeneration:1};
  let yields = 0, renders = 0;
  const ctx = {state, normalizeStaticDatasetRows:rows=>rows.filter(Boolean),
    mergeStaticRows:rows=>{sizes.push(rows.length);imported.push(...rows);return {added:rows.length,updated:0,total:rows.length};},
    requestPortalRender:()=>renders++,
    yieldPortalThread:async()=>{yields++;if(cancelAfterYield)state.portalLoadGeneration++;}
  };
  vm.createContext(ctx);vm.runInContext(source.slice(start,end),ctx);
  return {ctx,state,sizes,imported,progress,get yields(){return yields;},get renders(){return renders;}};
}
test('large static catalog imports every record in bounded pages and yields between pages',async()=>{
  const h=harness(), rows=Array.from({length:1201},(_,i)=>({id:i}));
  const r=await h.ctx.mergeStaticCatalogProgressively({transactions:rows},{},{silent:true,onProgress:(n,total)=>h.progress.push([n,total])});
  assert.deepEqual(h.sizes,[500,500,201]);
  assert.deepEqual(h.imported,rows);
  assert.deepEqual(h.progress,[[500,1201],[1000,1201],[1201,1201]]);
  assert.equal(h.yields,2);assert.equal(h.renders,2);
  assert.equal(r.total,1201);assert.equal(r.cancelled,false);
});
test('reset cancels the remaining pages before touching the next generation',async()=>{
  const h=harness(true), rows=Array.from({length:1200},(_,i)=>({id:i}));
  const r=await h.ctx.mergeStaticCatalogProgressively(rows,{},{silent:true});
  assert.equal(r.cancelled,true);assert.equal(r.processed,500);
  assert.equal(h.imported.length,500);
});
test('small catalogs preserve existing quiet behavior and supported rows aliases',async()=>{
  const h=harness();
  const r=await h.ctx.mergeStaticCatalogProgressively({records:[{id:1},null,{id:2}]},{},{silent:true});
  assert.equal(r.total,2);assert.equal(r.processed,3);assert.equal(h.renders,0);assert.equal(h.yields,0);
});

test('a 22,000-record import yields every 500 rows but redraws only first, last and each group',async()=>{
  const h=harness(), rows=Array.from({length:22000},(_,i)=>({id:i}));
  const r=await h.ctx.mergeStaticCatalogProgressively(rows,{},{silent:true,onProgress:(n,total)=>h.progress.push([n,total])});
  assert.equal(r.total,22000);
  assert.equal(h.sizes.length,44);
  assert.equal(h.yields,43);
  assert.equal(h.progress.length,44);
  assert.equal(h.renders,12);
  assert.deepEqual(h.imported,rows);
});
