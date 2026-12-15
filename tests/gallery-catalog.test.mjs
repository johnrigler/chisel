import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
import {createHash} from 'node:crypto';

const base = 'https://raw.githubusercontent.com/johnrigler/chisel_2026/main/data/manifest.json';
const id = 'ab'.repeat(32), other = 'cd'.repeat(32);
const path = (coin, txid=id, ext='json') => 'transactions/'+coin+'/202/202179/'+txid+'.'+ext;
const image = {mime:'image/png',bytes:12,complete:true};
const make = (coin, summary={}, txid=id, ext='json') => ({
  txid,coin,rawPath:path(coin,txid,ext),summary:{blockHeight:202179,blockTime:1796709693,...summary}
});
async function fixture() {
  const ctx = vm.createContext({URL,Blob,TextDecoder,Uint8Array,AbortSignal,Response,crypto:globalThis.crypto});
  for (const name of ['chisel.utxo.wire.js','chisel.bsv.media.js','chisel.portal.payload.js','chisel.transform.js','chisel.gallery.js']) {
    vm.runInContext(await readFile(new URL('../js/'+name,import.meta.url),'utf8'),ctx,{filename:name});
  }
  return ctx;
}
test('same current archive catalog recognizes MVC and BSV assets and exact native paths',async()=>{
  const {CHISEL_GALLERY:g}=await fixture();
  const mvc=make('mvc',{imageAssetPath:'assets/mvc/ab/image.png'},id,'tx');
  const bsv=make('bsv',{imageAssetPath:'assets/bsv/cd/image.jpg'},other);
  const data=g.catalogRows([mvc,bsv,make('bsv',{},'ef'.repeat(32))],'all',base);
  assert.equal(data.rows.length,2);
  assert.match(data.rows[0].rawUrl,/202\/202179\/abab.*\.tx$/);
  assert.match(data.rows[1].urls[0],/assets\/bsv\/cd\/image.jpg$/);
  assert.equal(data.unknown.bsv,1);
  assert.equal(g.catalogRows([mvc,bsv],'bsv',base).rows.length,1);
  const target=new URL(g.recordUrl(data.rows[0],'https://johnrigler.github.io/chisel/thumbnails.html','2026'));
  assert.equal(target.searchParams.get('block'),'202179');
  assert.equal(target.searchParams.get('year'),'2026');
  assert.match(target.searchParams.get('data'),/\.tx$/);
});
test('only complete unencrypted raster candidates use a safe exact archive path',async()=>{
  const {CHISEL_GALLERY:g}=await fixture();
  const good=make('bsv',{files:[image]});
  const wrong={...good,rawPath:path('mvc')};
  const escape={...good,rawPath:'transactions/bsv/../'+id+'.json'};
  const wrongId={...good,rawPath:path('bsv',other)};
  assert.equal(g.catalogRows([good],'all',base).rows[0].decode,true);
  assert.equal(g.catalogRows([wrong,escape,wrongId,make('bsv',{files:[{...image,encrypted:true}]}),make('bsv',{files:[{...image,complete:false}]})],'all',base).rows.length,0);
  assert.equal(g.catalogRows([make('bsv',{imageAssetPath:'assets/mvc/ab/image.png'})],'all',base).rows.length,0);
});
test('merge optional BSV PNG cache without duplicates; newest published records first',async()=>{
  const {CHISEL_GALLERY:g}=await fixture();
  const catalog=g.catalogRows([make('bsv',{files:[image]}),make('mvc',{imageAssetPath:'assets/mvc/ab/a.png',blockTime:1796709700},other)],'all',base);
  const inventory={schema:'chisel-bsv-thumbnails-v1',year:'2026',txids:[id],rawPaths:{[id]:path('bsv')}};
  const rows=g.mergeRows(catalog.rows,[[inventory,false],[inventory,true]],base,'https://rigler.org/fileproxy','2026','all');
  assert.equal(rows.length,2);
  assert.equal(rows[0].coin,'mvc');
  assert.equal(rows[1].urls.length,2);
  assert.equal(rows[1].decode,true);
  assert.equal(g.mergeRows([],[[inventory,false]],base,'','2026','mvc').length,0);
});
test('refresh reads actual catalog URL without caching, not just old thumbnail inventory',async()=>{
  const ctx=await fixture(), calls=[];
  ctx.fetch=async(url,options)=>{
    calls.push([String(url),options.cache]);
    return Response.json(calls.length===1?{defaultIndex:'index/portal.index.json'}:{transactions:[make('bsv',{files:[image]})]});
  };
  const result=await ctx.CHISEL_GALLERY.readCatalog(base,'all');
  assert.equal(result.rows.length,1);
  assert.deepEqual(calls.map(c=>c[1]),['no-store','no-store']);
  assert.match(calls[1][0],/data\/index\/portal.index.json$/);
});
test('classified BSV media without a PNG cache can be decoded directly from archived transaction bytes',async()=>{
  const ctx=await fixture();
  const marker=Buffer.from('19HxigV4QyBv3tHpQVcUEQyq1pzZVdoAut');
  const jpeg=Buffer.from([255,216,255,0,1]);
  const push=b=>Buffer.concat([Buffer.from([b.length]),b]);
  const script=Buffer.concat([Buffer.from([0,106]),push(marker),push(jpeg),push(Buffer.from('image/jpeg'))]);
  const raw={txid:id,vout:[{n:0,scriptPubKey:{hex:script.toString('hex')}}]};
  ctx.fetch=async()=>Response.json(raw);
  const row={id,coin:'bsv',rawUrl:new URL(path('bsv'),base).href};
  const blob=await ctx.CHISEL_GALLERY.decodePreview(row,new AbortController().signal);
  assert.equal(blob.type,'image/jpeg');
  assert.deepEqual(Buffer.from(await blob.arrayBuffer()),jpeg);
  await assert.rejects(ctx.CHISEL_GALLERY.decodePreview({...row,id:other},new AbortController().signal),/identity mismatch/);
});

test('native BSV archive bytes are decoded and txid verified',async()=>{
  const ctx=await fixture();
  const marker=Buffer.from('19HxigV4QyBv3tHpQVcUEQyq1pzZVdoAut');
  const jpeg=Buffer.from([255,216,255,0,1]);
  const push=b=>Buffer.concat([Buffer.from([b.length]),b]);
  const script=Buffer.concat([Buffer.from([0,106]),push(marker),push(jpeg),push(Buffer.from('image/jpeg'))]);
  const wire=Buffer.concat([Buffer.from('0100000001','hex'),Buffer.alloc(36),Buffer.from('00ffffffff01','hex'),
    Buffer.alloc(8),Buffer.from([script.length]),script,Buffer.alloc(4)]);
  const hash=b=>createHash('sha256').update(b).digest();
  const txid=hash(hash(wire)).reverse().toString('hex');
  ctx.fetch=async()=>new Response(wire);
  const row={id:txid,coin:'bsv',rawUrl:new URL(path('bsv',txid,'tx'),base).href};
  const blob=await ctx.CHISEL_GALLERY.decodePreview(row,new AbortController().signal);
  assert.deepEqual(Buffer.from(await blob.arrayBuffer()),jpeg);
});
