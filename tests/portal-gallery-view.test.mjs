import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
const source=path=>readFile(new URL('../'+path,import.meta.url),'utf8');
async function fixture(href) {
  const location={href}, history={state:{foo:'bar'},replaceState(state,_,url){assert.equal(state,this.state);location.href=url;}};
  const events=new Map();
  const list={dataset:{},children:[{key:'bsv:one'},{key:'mvc:two'},{key:'evm:three'}],style:{setProperty(k,v){this[k]=v;}},
    addEventListener(name,callback){events.set(name,callback);},scrollTop:0,clientHeight:500,scrollHeight:500};
  const toggle={setAttribute(k,v){this[k]=v;}},heading={},smaller={},larger={},steps=[];
  const ctx=vm.createContext({URL,location,history,document:{getElementById:()=>null,scrollingElement:{scrollHeight:500,clientHeight:500,scrollTop:0}},Date});
  vm.runInContext(await source('js/chisel.portal.gallery.js'),ctx);
  const api=ctx.CHISEL_PORTAL_GALLERY;
  const controller=api.bind({list,toggle,heading,smaller,larger,page:d=>steps.push(d)});
  return {api,controller,location,history,list,toggle,heading,smaller,larger,steps,events};
}
test('gallery toggles the same rendered records, keeping exact year, multi-currency and all filter values',async()=>{
  const f=await fixture('https://host/chisel/?mode=portal&year=2019&sources=bsv,mvc,ecash&q=hello&minBytes=100&content=all&pageSize=50');
  const original=f.list.children, before=new URL(f.location.href);
  f.toggle.onclick();
  assert.equal(f.list.dataset.presentation,'gallery');
  assert.equal(f.heading.textContent,'Image gallery');
  assert.equal(f.toggle.textContent,'TRANSACTION STREAM');
  assert.equal(f.list.children,original);
  const after=new URL(f.location.href);
  assert.equal(after.searchParams.get('view'),'gallery');
  for(const [key,value] of before.searchParams)assert.equal(after.searchParams.get(key),value);
  // A change made through the Portal's shared controls survives switching back.
  after.searchParams.set('year','2025');after.searchParams.set('sources','ecash');f.location.href=after.href;
  f.toggle.onclick();
  assert.equal(f.list.dataset.presentation,'stream');
  assert.equal(f.list.children,original);
  assert.equal(new URL(f.location.href).searchParams.get('year'),'2025');
  assert.equal(new URL(f.location.href).searchParams.get('sources'),'ecash');
  assert.equal(new URL(f.location.href).searchParams.has('view'),false);
});
test('direct gallery and legacy bookmarks preserve Portal selection without loading another index',async()=>{
  const f=await fixture('https://host/chisel/index.html?mode=portal&view=gallery&year=2019&sources=bsv');
  assert.equal(f.controller.isGallery(),true);
  const old=new URL(f.api.legacyTarget('https://host/chisel/thumbnails.html?year=2019&coin=bsv'));
  assert.equal(old.pathname,'/chisel/index.html');
  assert.equal(old.searchParams.get('view'),'gallery');
  assert.equal(old.searchParams.get('year'),'2019');
  assert.equal(old.searchParams.get('sources'),'bsv');
  assert.equal(new URL(f.api.legacyTarget('https://host/ipfs/CID/thumbnails.html?coin=all')).pathname,'/ipfs/CID/index.html');
  const multi=new URL(f.api.legacyTarget('https://host/chisel/thumbnails.html?coin=mvc&sources=bsv,ecash&year=2026'));
  assert.equal(multi.searchParams.get('sources'),'bsv,ecash');
});
test('gallery sizing and finger gestures keep the same rows and use shared pagination',async()=>{
  const f=await fixture('https://host/chisel/?view=gallery');
  const original=f.list.children;
  const start=parseInt(f.list.style['--gallery-width']);
  f.smaller.onclick();assert.ok(parseInt(f.list.style['--gallery-width'])<start);
  f.larger.onclick();assert.equal(parseInt(f.list.style['--gallery-width']),start);
  function swipe(dx,dy) {
    let prevented=false;
    const touch=(x,y)=>({identifier:1,clientX:x,clientY:y});
    f.events.get('touchstart')({touches:[touch(100,100)],target:{}});
    f.events.get('touchmove')({touches:[touch(100+dx,100+dy)],cancelable:true,preventDefault(){prevented=true;}});
    f.events.get('touchend')({touches:[],changedTouches:[touch(100+dx,100+dy)]});
    assert.equal(prevented,true);
  }
  swipe(-80,0);assert.ok(parseInt(f.list.style['--gallery-width'])>start);
  swipe(80,0);assert.equal(parseInt(f.list.style['--gallery-width']),start);
  swipe(0,-80);swipe(0,80);assert.deepEqual(f.steps,[-1,1]);
  assert.equal(f.list.children,original);
});
test('Portal mounts the gallery on its only stream list, with its own year/currency controls and media hydration',async()=>{
  const html=await source('index.html'), portal=await source('js/chisel.portal.js'), legacy=await source('thumbnails.html'), gallery=await source('js/chisel.portal.gallery.js');
  assert.equal((html.match(/id="portalTransactionList"/g)||[]).length,1);
  assert.match(html,/id="portalGalleryToggle"[^>]*aria-controls="portalTransactionList"/);
  assert.match(portal,/CHISEL_PORTAL_GALLERY\?\.bind\(\{\s*list:streamList/);
  assert.match(portal,/page:delta=>setPortalPage\(state.portalPage\+delta\)/);
  assert.match(portal,/streamList\.render\(list, pageRows\);[\s\S]*?scheduleVisibleBsvThumbnails\(pageRows\)/);
  assert.match(portal,/if \(!portalFiltersReady\) applyPortalFilterConfig\(\);\s*restoreUrlPortalFilters\(\);/);
  assert.doesNotMatch(gallery,/\bfetch\s*\(/);
  assert.doesNotMatch(legacy,/chisel\.gallery\.js|id="gallery"/);
  assert.match(legacy,/chisel\.portal\.gallery\.js/);
});
