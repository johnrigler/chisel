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
  const ctx = vm.createContext({URL,Blob,TextDecoder,Uint8Array,AbortController,AbortSignal,setTimeout,clearTimeout,Response,crypto:globalThis.crypto});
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

test('gallery swipe directions match the requested finger movement; short and diagonal moves do not act',async()=>{
  const {CHISEL_GALLERY:g}=await fixture();
  for (const [dx,dy,action] of [
    [0,-70,'previous'],[0,70,'next'],[-70,0,'larger'],[70,0,'smaller'],
    [-70,20,'larger'],[20,70,'next'],[30,0,''],[0,47,''],[70,70,''],[-80,-70,'']
  ]) assert.equal(g.swipeDirection(dx,dy),action);
});

test('gallery density changes both the thumbnail dimensions and the number of records in a viewport-sized page',async()=>{
  const {CHISEL_GALLERY:g}=await fixture();
  for (const [width,height] of [[328,500],[740,380],[1100,680]]) {
    const layouts=Array.from({length:6},(_,i)=>g.galleryLayout(width,height,i));
    for (const layout of layouts) {
      const rowCount=layout.pageSize/layout.columns;
      assert.ok(Number.isInteger(rowCount) && layout.pageSize>=1);
      assert.ok(rowCount*(layout.imageHeight+22)+(rowCount-1)*12<=height);
    }
    for (let i=1;i<layouts.length;i++) {
      assert.ok(layouts[i].pageSize<=layouts[i-1].pageSize);
      assert.ok(layouts[i].imageHeight>=layouts[i-1].imageHeight);
    }
    assert.ok(layouts[0].pageSize>layouts.at(-1).pageSize);
  }
  assert.equal(g.galleryLayout(100,20,5).pageSize,1,'retain one accessible record in an unusually short viewport');
});

test('gallery pointer events turn pages, adjust density, suppress swipe clicks and preserve taps',async()=>{
  const eventHandlers=new Map(), rootHandlers=new Map();
  const dimensions={width:328,top:220};
  const node=()=>({children:[],style:{setProperty(){}},append(...children){this.children.push(...children);},
    replaceChildren(){this.children=[];},setAttribute(name,value){this[name]=value;},getBoundingClientRect(){return dimensions;},
    addEventListener(type,callback){eventHandlers.set(type,callback);}});
  const elements=Object.fromEntries(['gallery','status','page','year','coin','prev','next','smaller','larger','refresh'].map(id=>[id,node()]));
  elements.coin.value='mvc';
  const records=Array.from({length:180},(_,i)=>make('mvc',{imageAssetPath:'assets/mvc/ab/img.png',blockTime:1800000000-i},i.toString(16).padStart(64,'0')));
  const ctx=vm.createContext({URL,URLSearchParams,AbortController,AbortSignal,setTimeout,clearTimeout,Response,location:{href:'https://host.test/thumbnails.html',search:''},
    innerHeight:780,scrollY:0,document:{getElementById:id=>elements[id],createElement:node},
    addEventListener(type,callback){rootHandlers.set(type,callback);},
    fetch:async url=>Response.json(String(url)==='chisel.portal.config.json'?{archiveManifests:{2026:base}}:
      String(url)===base?{defaultIndex:'catalog.json'}:{transactions:records})});
  vm.runInContext(await readFile(new URL('../js/chisel.gallery.js',import.meta.url),'utf8'),ctx);
  for (let i=0;i<20 && !elements.gallery.children.length;i++) await new Promise(resolve=>setImmediate(resolve));
  const count=()=>elements.gallery.children.length;
  const visible=()=>elements.gallery.children.map(link=>link.href);
  const label=()=>elements.page.textContent;
  assert.match(label(),/^Page 1 of/);
  const initial=count(), initialFirst=visible()[0];
  assert.ok(initial>0);
  function pointer(type,x=100,y=100,extra={}) {
    eventHandlers.get(type)({pointerId:1,pointerType:'touch',isPrimary:true,clientX:x,clientY:y,...extra});
  }
  function click(detail=1) {
    let prevented=false;
    eventHandlers.get('click')({detail,preventDefault(){prevented=true;},stopImmediatePropagation(){}});
    return prevented;
  }
  function swipe(dx,dy) {
    pointer('pointerdown');pointer('pointermove',100+dx,100+dy);pointer('pointerup',100+dx,100+dy);
    assert.equal(click(),true,'suppress the synthetic link click after the swipe');
  }
  swipe(0,80);assert.match(label(),/^Page 2 of/);assert.notEqual(visible()[0],initialFirst);
  const beforeResize=visible()[0];
  swipe(80,0);assert.ok(count()>initial);assert.ok(visible().includes(beforeResize));
  swipe(-80,0);assert.equal(count(),initial);
  elements.prev.onclick();assert.equal(visible()[0],initialFirst);
  swipe(0,-80);assert.equal(visible()[0],initialFirst,'do not wrap at first page');
  swipe(80,80);assert.equal(visible()[0],initialFirst,'diagonal drag ignored');
  assert.equal(click(0),false,'keyboard activation remains available');
  pointer('pointerdown');pointer('pointerup');assert.equal(click(),false,'ordinary tap remains a link');
  pointer('pointerdown');pointer('pointercancel');pointer('pointerup',100,180);assert.equal(visible()[0],initialFirst);
  pointer('pointerdown');pointer('pointerdown',200,200,{pointerId:2,isPrimary:false});pointer('pointerup',100,180);
  assert.equal(visible()[0],initialFirst,'multi-touch does not turn page');
  dimensions.width=700;dimensions.top=120;ctx.innerHeight=400;rootHandlers.get('resize')();
  assert.ok(visible().includes(initialFirst));
  assert.ok(count()>0);
});

test('gallery keeps old links during catalog wait and cancels a superseded selection', async()=>{
  const node=()=>({children:[],style:{setProperty(){}},append(...children){this.children.push(...children);},
    replaceChildren(){this.children=[];},setAttribute(n,v){this[n]=v;},getBoundingClientRect(){return {width:330,top:100};},addEventListener(){}});
  const el=Object.fromEntries(['gallery','status','page','year','coin','prev','next','smaller','larger','refresh'].map(id=>[id,node()]));
  el.coin.value='mvc';
  const manifests=Object.fromEntries([2024,2025,2026].map(y=>[y,base.replace('_2026','_'+y)]));
  let oldSignal, unstick;
  const result = txid => Response.json({transactions:[make('mvc',{imageAssetPath:'assets/mvc/ab/a.png'},txid)]});
  const ctx=vm.createContext({URL,URLSearchParams,AbortController,AbortSignal,setTimeout,clearTimeout,Response,
    location:{href:'https://host.test/thumbnails.html',search:''},innerHeight:700,scrollY:0,
    document:{getElementById:id=>el[id],createElement:node},addEventListener(){},
    fetch:async (url,options)=>{
      const path=String(url);
      if(path==='chisel.portal.config.json')return Response.json({archiveManifests:manifests});
      if(path.endsWith('manifest.json'))return Response.json({defaultIndex:'catalog.json'});
      if(path.includes('_2026'))return result(id);
      if(path.includes('_2025')){
        oldSignal=options.signal;
        return new Promise(resolve=>{unstick=()=>resolve(result('ef'.repeat(32)));});
      }
      return result(other);
    }});
  vm.runInContext(await readFile(new URL('../js/chisel.gallery.js',import.meta.url),'utf8'),ctx);
  for(let i=0;i<20&&!el.gallery.children.length;i++)await new Promise(resolve=>setImmediate(resolve));
  const original=el.gallery.children[0];
  assert.ok(original);
  el.year.value='2025';
  let deferred=el.year.onchange();
  for(let i=0;i<20&&!oldSignal;i++)await new Promise(resolve=>setImmediate(resolve));
  assert.ok(oldSignal);
  assert.equal(el.gallery.children[0],original);
  assert.equal(new URL(original.href).searchParams.get('year'),'2026');
  assert.equal(el.gallery['aria-busy'],'true');
  assert.match(el.status.textContent,/Please wait: loading 2025/);
  assert.equal(el.prev.disabled,true);
  el.year.value='2024';
  await el.year.onchange();
  assert.equal(oldSignal.aborted,true);
  assert.equal(new URL(el.gallery.children[0].href).searchParams.get('txid'),other);
  assert.equal(new URL(el.gallery.children[0].href).searchParams.get('year'),'2024');
  assert.equal(el.gallery['aria-busy'],'false');
  unstick(); await deferred;
  assert.equal(new URL(el.gallery.children[0].href).searchParams.get('txid'),other);
});
