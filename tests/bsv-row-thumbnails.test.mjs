import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const portal = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const helper = portal.slice(portal.indexOf('  const bsvRowThumbnails ='), portal.indexOf('  function appendRowThumbnail('));
test('BSV thumbnails resize decoded images, retrieve incomplete bytes and revoke source URLs', async () => {
  const raw = {}, row = {raw, txid: 'a'.repeat(64)};
  const partial = {mime:'image/png', bytes:100, complete:false};
  let fetched = 0, revoked = 0, canvas;
  const context = {
    window: {fetch(){}, CHISEL_BSV_MEDIA: {
      files: value => {assert.equal(value, raw); return [{mime:'model/gltf-binary'},partial];},
      loadFile: async (coin,id,file) => {assert.equal(coin,'bsv');assert.equal(id,row.txid);assert.equal(file,partial);fetched++;return {mime:'image/png',data:new Uint8Array([1])};}
    }},
    canonicalCoinForRow: () => 'bsv', AbortSignal, Blob, TextDecoder,
    URL: {createObjectURL: () => 'blob:test',revokeObjectURL: () => revoked++},
    document: {createElement: tag => tag === 'img' ? {naturalWidth:1000,naturalHeight:500,decode:async()=>{}} :
      (canvas = {getContext:()=>({drawImage(){}}),toDataURL:()=> 'data:image/png;base64,test'})}
  };
  vm.createContext(context);
  vm.runInContext(await readFile(new URL('../js/chisel.transform.js', import.meta.url),'utf8'),context);
  vm.runInContext(helper,context);
  assert.equal(await context.makeBsvRowThumbnail(row),'data:image/png;base64,test');
  assert.equal(fetched,1);assert.equal(revoked,1);
  assert.equal(canvas.width,208);assert.equal(canvas.height,104);
});
test('BSV thumbnails participate in collapsed feed rendering and display invalidation', () => {
  const renderer = portal.slice(portal.indexOf("  function appendRowThumbnail("), portal.indexOf("  function renderLineList("));
  assert.match(renderer,/const bsvThumbnail = bsvThumbnailForRow\(row\);[\s\S]*?if \(bsvThumbnail\) \{[\s\S]*?img\.src = bsvThumbnail;[\s\S]*?cell\.appendChild\(img\);/);
  assert.match(renderer,/buzzArchivedImages\(row\)\[0\]/);
  assert.match(portal,/JSON\.stringify\(\[bsvThumbnailForRow\(row\), row\.raw/);
  assert.match(portal,/genericTitle && thumb\.classList\.contains\("isEmpty"\)/);
  assert.match(portal,/scheduleVisibleBsvThumbnails\(pageRows\);/);
});

test('persistent thumbnail keys separate BSV networks and cache only small PNG previews', async () => {
  const context = vm.createContext({canonicalCoinForRow: row => row.coin});
  vm.runInContext(helper, context);
  const items = new Map(), writes = [];
  let hits = 0;
  const cache = {get: async key => items.get(key), hit: () => hits++,
    put: async (key,text,group,generation) => {writes.push({key,group,generation});items.set(key,{text});}};
  const row = {coin:'bsv',txid:'a'.repeat(64)}, testnet = {...row,coin:'bsvTestnet'};
  const png = 'data:image/png;base64,AAAA';
  await context.saveCachedBsvThumbnail(row,cache,png,7);
  assert.equal(writes[0].group,'thumbnail');assert.equal(writes[0].generation,7);
  assert.equal(await context.readCachedBsvThumbnail({...row,raw:null},cache),png);
  assert.equal(await context.readCachedBsvThumbnail(testnet,cache),'');
  assert.equal(hits,1);
  await context.saveCachedBsvThumbnail(row,cache,'data:image/svg+xml;base64,AAAA',7);
  await context.saveCachedBsvThumbnail(row,cache,'data:image/png;base64,'+'A'.repeat(262144),7);
  assert.equal(writes.length,1);
});
test('the visible thumbnail scheduler reads the persistent cache before hydrating transaction data', () => {
  assert.ok(helper.indexOf('const cached = await readCachedBsvThumbnail(row, dataCache)') <
    helper.indexOf('await hydratePortalRow(row.key'));
  assert.match(helper,/if \(cached\) \{[\s\S]*?return;/);
});

test('shared thumbnail inventory is checked before raw recovery and contribution is opt-in', () => {
  assert.ok(helper.indexOf('const shared = await readSharedBsvThumbnail(row)') <
    helper.indexOf('await hydratePortalRow(row.key'));
  assert.match(helper,/if \(!auth \|\| !id/);
  assert.match(helper,/redirect:"error"/);
});


test('Buzz feed reuses a successfully opened exact PIN image and never prefetches unopened links',()=>{
  const id='a'.repeat(64)+'i0',ref={image:true,pin:id,stream:'https://man.metaid.io/stream/'+id};
  const row={coin:'mvc',summary:{}};let redraw=0,archived=null;
  const context=vm.createContext({window:{CHISEL_METAID:{imageReferences:()=>[ref]}},canonicalCoinForRow:r=>r.coin,
    archivedMetaFile:()=>archived,requestPortalRender:()=>redraw++,document:{createElement(){throw Error('cross-origin');}}});
  vm.runInContext(portal.slice(portal.indexOf('  const openedBuzzImages ='),portal.indexOf('  function appendRowThumbnail(')),context);
  assert.equal(context.buzzArchivedImages(row).length,0);
  context.rememberOpenedBuzzImage({src:'https://invalid.example/x',naturalWidth:100,naturalHeight:100},ref);
  assert.equal(context.buzzArchivedImages(row).length,0);
  context.rememberOpenedBuzzImage({src:ref.stream,naturalWidth:100,naturalHeight:100},ref);
  assert.equal(context.buzzArchivedImages(row)[0].asset.path,ref.stream);
  assert.equal(context.buzzArchivedImages(row)[0].opened,true);assert.equal(redraw,1);
  context.rememberOpenedBuzzImage({src:ref.stream,naturalWidth:100,naturalHeight:100},ref);assert.equal(redraw,1);
  archived={row,asset:{path:'assets/mvc/verified.jpg'}};
  assert.equal(context.buzzArchivedImages(row)[0].asset.path,archived.asset.path);
});
