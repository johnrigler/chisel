import assert from 'node:assert/strict';
import {access,readFile} from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
const source=path=>readFile(new URL('../'+path,import.meta.url),'utf8');
async function fixture(href) {
  const location={href}, history={state:{foo:'bar'},replaceState(state,_,url){assert.equal(state,this.state);location.href=url;}};
  const events=new Map();const frames=[];
  const list={dataset:{},children:[{key:'bsv:one'},{key:'mvc:two'},{key:'evm:three'}],style:{setProperty(k,v){this[k]=v;}},
    addEventListener(name,callback){events.set(name,callback);},scrollTop:0,clientHeight:500,scrollHeight:1400,clientWidth:376,scrollBy({top}){this.scrollTop=Math.max(0,Math.min(this.scrollHeight-this.clientHeight,this.scrollTop+top));}};
  const toggle={setAttribute(k,v){this[k]=v;}},heading={},smaller={},larger={},steps=[],layouts=[],controls=[{},{}],previous=[{},{}],next=[{},{}];
  const ctx=vm.createContext({URL,location,history,requestAnimationFrame:cb=>frames.push(cb),innerHeight:800,document:{getElementById:()=>null,scrollingElement:{scrollHeight:500,clientHeight:500,scrollTop:0}},Date});
  vm.runInContext(await source('js/chisel.portal.gallery.js'),ctx);
  const api=ctx.CHISEL_PORTAL_GALLERY;
  let loads=0,viewports=0;
  const controller=api.bind({list,toggle,heading,smaller,larger,controls,previous,next,onLayout:n=>layouts.push(n),onMore:()=>{loads++;return false;},onViewport:()=>viewports++});
  return {api,controller,location,history,list,toggle,heading,smaller,larger,steps,layouts,controls,previous,next,events,flush(){while(frames.length)frames.shift()();},get loads(){return loads;},get viewports(){return viewports;}};
}
test('gallery toggles shared selection, keeping exact year, multi-currency and all filter values',async()=>{
  const f=await fixture('https://host/chisel/?mode=portal&year=2019&sources=bsv,mvc,ecash&q=hello&minBytes=100&content=all&pageSize=50');
  const original=f.list.children, before=new URL(f.location.href);
  f.toggle.onclick();
  assert.equal(f.list.dataset.presentation,'gallery');
  assert.equal(f.heading.textContent,'Image gallery');
  assert.ok(f.controls.every(c=>!c.hidden));
  assert.equal(f.toggle.textContent,'TRANSACTION STREAM');
  assert.equal(f.list.children,original);
  const after=new URL(f.location.href);
  assert.equal(after.searchParams.get('view'),'gallery');
  for(const [key,value] of before.searchParams)assert.equal(after.searchParams.get(key),value);
  // A change made through the Portal's shared controls survives switching back.
  after.searchParams.set('year','2025');after.searchParams.set('sources','ecash');f.location.href=after.href;
  f.toggle.onclick();
  assert.equal(f.list.dataset.presentation,'stream');
  assert.ok(f.controls.every(c=>c.hidden));
  assert.equal(f.list.children,original);
  assert.equal(new URL(f.location.href).searchParams.get('year'),'2025');
  assert.equal(new URL(f.location.href).searchParams.get('sources'),'ecash');
  assert.equal(new URL(f.location.href).searchParams.has('view'),false);
});
test('direct Portal gallery URL retains the same year and currency selection',async()=>{
  const href='https://host/chisel/index.html?mode=portal&view=gallery&year=2019&sources=bsv';
  const f=await fixture(href);
  assert.equal(f.controller.isGallery(),true);
  assert.equal(f.location.href,href);
  f.toggle.onclick();
  assert.equal(new URL(f.location.href).searchParams.get('year'),'2019');
  assert.equal(new URL(f.location.href).searchParams.get('sources'),'bsv');
});
test('gallery gestures ignore short or diagonal movement',async()=>{
  const {api}=await fixture('https://host/chisel/?view=gallery');
  for(const [dx,dy,action] of [[0,-70,''],[0,70,''],[-70,0,'larger'],[70,0,'smaller'],
    [-70,20,'larger'],[20,70,''],[30,0,''],[0,47,''],[70,70,''],[-80,-70,'']])
    assert.equal(api.swipeDirection(dx,dy),action);
});
test('gallery sizing preserves rows, vertical gestures scroll natively, controls scroll the viewport',async()=>{
  const f=await fixture('https://host/chisel/?view=gallery');
  const original=f.list.children;
  const height=()=>parseInt(f.list.style['--gallery-height']);
  const start=height(), pageSize=f.layouts.at(-1);
  assert.equal(parseInt(f.list.style['--gallery-columns']),2);
  f.smaller.onclick();assert.ok(height()<start);
  assert.ok(f.layouts.at(-1)>pageSize);
  f.larger.onclick();assert.equal(height(),start);
  assert.equal(f.layouts.at(-1),pageSize);
  function swipe(dx,dy) {
    let prevented=false;
    const touch=(x,y)=>({identifier:1,clientX:x,clientY:y});
    f.events.get('touchstart')({touches:[touch(100,100)],target:{}});
    f.events.get('touchmove')({touches:[touch(100+dx,100+dy)],cancelable:true,preventDefault(){prevented=true;}});
    f.events.get('touchend')({touches:[],changedTouches:[touch(100+dx,100+dy)]});
    assert.equal(prevented,Math.abs(dx)>Math.abs(dy));
  }
  swipe(-80,0);assert.ok(height()>start);assert.ok(f.layouts.at(-1)<pageSize);
  swipe(80,0);assert.equal(height(),start);
  swipe(0,-80);swipe(0,80);assert.equal(f.list.scrollTop,0);
  assert.equal(f.list.children,original);
  f.next[1].onclick();assert.equal(f.list.scrollTop,460);
  f.previous[0].onclick();assert.equal(f.list.scrollTop,0);
  f.flush();
  f.list.scrollTop=800;f.events.get('scroll')();f.flush();
  assert.equal(f.loads,1);assert.ok(f.viewports>0);
  assert.equal(f.controller.key({target:f.list,key:'ArrowLeft',preventDefault(){}}),true);
  assert.ok(height()>start);
});
test('gallery density uses viewport capacity and never changes stream page size',async()=>{
  const {api}=await fixture('https://host/chisel/?view=gallery');
  const phone=api.galleryLayout(360,512,2);
  assert.equal(phone.columns,2);
  assert.equal(phone.pageSize,6);
  assert.ok(api.galleryLayout(360,512,1).pageSize>phone.pageSize);
  assert.ok(api.galleryLayout(360,512,3).pageSize<phone.pageSize);
  assert.ok(api.galleryLayout(800,512,2).columns>phone.columns);
  const portal=await source('js/chisel.portal.js');
  const start=portal.indexOf('  function setGalleryPageSize(');
  const end=portal.indexOf('  function galleryWindowRows(',start);
  const state={portalPage:4,portalPageSize:50};
  const ctx=vm.createContext({state,galleryPageSize:6,galleryLimit:40,requestPortalRender(){}});
  vm.runInContext(portal.slice(start,end),ctx);
  ctx.setGalleryPageSize(2);
  assert.equal(state.portalPage,4);
  assert.equal(ctx.galleryLimit,40);
  assert.equal(state.portalPageSize,50);
  ctx.setGalleryPageSize(9);
  assert.equal(state.portalPage,4);
  assert.equal(ctx.galleryLimit,40);
});
test('full-resolution images and thumbnails use the same gallery tile grid',async()=>{
  const css=await source('chisel.portal.gallery.css');
  assert.doesNotMatch(css,/grid-column\s*:\s*1\/-1/);
  assert.match(css,/grid-template-columns:repeat\(var\(--gallery-columns,2\),minmax\(0,1fr\)\)/);
  assert.match(css,/object-fit:contain/);
  const html=await source('index.html');
  for (const id of ['portalGalleryPrevious','portalGalleryNext','portalGallerySmaller','portalGalleryLarger','portalGalleryPreviousBottom','portalGalleryNextBottom'])
    assert.match(html,new RegExp('id="'+id+'"'));
});
test('continuous gallery reserves unshrinkable row tracks at every density',async()=>{
  const css=await source('chisel.portal.gallery.css');
  const grid=css.match(/#portalTransactionList\[data-presentation="gallery"\] \{([\s\S]*?)\}/)[1];
  const tile=css.match(/> \.portalGalleryTile \{([\s\S]*?)\}/)[1];
  // Hundreds of auto-sized tracks in a max-height scrolling viewport used
  // to collapse to nearly zero, drawing each image over the following row.
  // The implicit tracks and the tiles must share the fixed row-height token.
  assert.match(grid,/--gallery-row-height:calc\(var\(--gallery-height,112px\) \+ 22px\)/);
  assert.match(grid,/grid-auto-rows:var\(--gallery-row-height\)/);
  assert.match(tile,/grid-template-rows:var\(--gallery-height,112px\) 18px/);
  assert.match(tile,/gap:4px/);
  assert.match(tile,/(?:^|\n)\s*height:var\(--gallery-row-height\)/);
  assert.match(tile,/min-height:var\(--gallery-row-height\)/);
  assert.match(grid,/overflow-y:auto/);
  assert.match(grid,/touch-action:pan-y pinch-zoom/);
});
test('Portal mounts the gallery on its only stream list, with its own year/currency controls and media hydration',async()=>{
  const html=await source('index.html'), portal=await source('js/chisel.portal.js'), gallery=await source('js/chisel.portal.gallery.js'), shell=await source('service-worker.js');
  assert.equal((html.match(/id="portalTransactionList"/g)||[]).length,1);
  assert.match(html,/id="portalGalleryToggle"[^>]*aria-controls="portalTransactionList"/);
  assert.match(portal,/CHISEL_PORTAL_GALLERY\?\.bind\(\{\s*list:streamList/);
  assert.match(portal,/onViewport:refreshGalleryViewport, onMore:appendGalleryRows/);
  assert.match(portal,/set\("pageSize", getStreamPortalPageSize\(\)\)/);
  assert.match(portal,/streamList\.render\(list, pageRows\);[\s\S]*?scheduleVisibleBsvThumbnails\(pageRows\)/);
  assert.match(portal,/if \(portalGalleryActive\(\)\) return galleryWindowRows\(rows\)/);
  assert.match(portal,/if \(!portalFiltersReady\) applyPortalFilterConfig\(\);\s*restoreUrlPortalFilters\(\);/);
  assert.doesNotMatch(gallery,/\bfetch\s*\(/);
  for(const path of ['thumbnails.html','js/chisel.gallery.js']) {
    await assert.rejects(access(new URL('../'+path,import.meta.url)), {code:'ENOENT'});
    assert.ok(!html.includes(path),path+' must not be a Portal dependency');
    assert.ok(!shell.includes(path),path+' must not be cached by the shell');
  }
  assert.doesNotMatch(shell,/20261215-gallery-v21037/);
});

test('gallery filters text-only records from the shared rows',async()=>{
  const portal=await source('js/chisel.portal.js');
  const start=portal.indexOf('  function getPresentedPortalRows(');
  const end=portal.indexOf('  const galleryTileState',start);
  let gallery=true;
  const rows=[{key:'text'},{key:'thumb',image:true},{key:'full',image:true}];
  const ctx=vm.createContext({rows,portalGalleryActive:()=>gallery,dataCache:null,
    portalGalleryHasImage:row=>!!row.image,getFilteredPortalRows:()=>rows});
  vm.runInContext(portal.slice(start,end),ctx);
  assert.deepEqual(Array.from(ctx.getPresentedPortalRows(),row=>row.key),['thumb','full']);
  gallery=false;
  assert.equal(ctx.getPresentedPortalRows(),rows);
});
test('gallery renders only loaded pixels, prefers full source and falls back to thumbnail',async()=>{
  const portal=await source('js/chisel.portal.js');
  const start=portal.indexOf('  const galleryTileState=');
  const end=portal.indexOf('  let galleryQualityScheduled',start);
  const created=[];
  function node(tag) {
    const el={tag,children:[],dataset:{},attrs:{},src:'',naturalWidth:0,complete:false,
      setAttribute(k,v){this.attrs[k]=v;},getAttribute(k){return k==='src'?this.src:this.attrs[k];},
      removeAttribute(k){delete this.attrs[k];if(k==='data-full')delete this.dataset.full;},
      appendChild(el){this.children.push(el);},replaceChildren(...children){this.children=children;},
      querySelector(t){for(const child of this.children){if(child.tag===t)return child;const found=child.querySelector(t);if(found)return found;}return null;}};
    created.push(el);return el;
  }
  const ctx=vm.createContext({document:{createElement:node},portalDisplayStamp:r=>JSON.stringify(r),
    coinLabelForRow:()=> 'BSV',formatRowTime:()=> '2019',portalRecordUrl:()=> '/record',
    setSafeHref:(el,href)=>el.href=href,openPortalRecord(){},buzzArchivedImages:()=>[],
    collectEvmImageAssets:r=>r.asset?[{inline:true,path:r.asset}]:[],bsvInlineImageForRow:()=>null,
    galleryNativeImage:()=>null,imageChordLinesFromRow:()=>[],bsvThumbnailForRow:r=>r.thumb||'',
    setPortalAssetImage:(el,path)=>el.src=path,appendRowThumbnail:(frame,row)=>{if(row.thumb){const img=node('img');img.src=row.thumb;frame.appendChild(img);}},
    URL,Blob,portalGalleryController:null});
  vm.runInContext(portal.slice(start,end),ctx);
  const missing=ctx.renderPortalGalleryItem({key:'text'});
  assert.equal(missing.hidden,true);assert.equal(missing.querySelector('img'),null);
  const thumb=ctx.renderPortalGalleryItem({key:'thumb',thumb:'thumb.png'});
  assert.equal(thumb.hidden,true);
  const preview=thumb.querySelector('img');preview.naturalWidth=208;preview.onload();
  assert.equal(thumb.hidden,false);assert.equal(thumb.dataset.full,'false');
  ctx.renderPortalGalleryItem({key:'thumb',thumb:'thumb.png',asset:'original.png'},thumb);
  assert.equal(thumb.hidden,false);assert.equal(thumb.querySelector('img'),preview);
  const promoted=created.filter(el=>el.tag==='img').at(-1);
  assert.equal(promoted.src,'original.png');
  promoted.naturalWidth=1200;promoted.onload();
  assert.equal(thumb.querySelector('img'),promoted);assert.equal(thumb.dataset.full,'true');
  const retained=ctx.renderPortalGalleryItem({key:'retained',thumb:'thumb.png'});
  const originalPreview=retained.querySelector('img');originalPreview.naturalWidth=208;originalPreview.onload();
  ctx.renderPortalGalleryItem({key:'retained',thumb:'thumb.png',asset:'bad.png'},retained);
  const bad=created.filter(el=>el.tag==='img').at(-1);bad.onerror({});bad.onerror({});
  assert.equal(retained.querySelector('img'),originalPreview);assert.equal(retained.hidden,false);
  const full=ctx.renderPortalGalleryItem({key:'full',asset:'original.png',thumb:'thumb.png'});
  const image=full.querySelector('img');assert.equal(image.src,'original.png');assert.equal(full.hidden,true);
  image.naturalWidth=1200;image.onload();assert.equal(full.hidden,false);assert.equal(full.dataset.full,'true');
  const fallback=ctx.renderPortalGalleryItem({key:'fallback',asset:'broken.png',thumb:'thumb.png'});
  const broken=fallback.querySelector('img');broken.onerror({});assert.equal(broken.src,'thumb.png');assert.equal(fallback.hidden,true);
  broken.naturalWidth=208;broken.onload();assert.equal(fallback.hidden,false);assert.equal(fallback.dataset.full,'false');
  const failed=ctx.renderPortalGalleryItem({key:'failed',asset:'broken.png'});
  failed.querySelector('img').onerror({});assert.equal(failed.hidden,true);
});

test('continuous gallery window appends without replacing prior images or changing the stream page',async()=>{
  const portal=await source('js/chisel.portal.js');
  const start=portal.indexOf('  function galleryWindowRows(');
  const end=portal.indexOf('  // Only bring original bytes',start);
  const rows=Array.from({length:50},(_,i)=>({key:String(i)}));
  let context='2019-bsv',renders=0;
  const list={scrollTop:500};
  const ctx=vm.createContext({galleryPageSize:3,galleryLimit:0,galleryContext:'',galleryTotal:0,galleryRows:[],
    galleryFilterContext:()=>context,$:()=>list,portalGalleryActive:()=>true,requestPortalRender:()=>renders++});
  vm.runInContext(portal.slice(start,end),ctx);
  let first=ctx.galleryWindowRows(rows);
  assert.equal(first.length,12);assert.equal(list.scrollTop,0);
  list.scrollTop=100;assert.equal(ctx.appendGalleryRows(),true);
  assert.equal(ctx.appendGalleryRows(),false,'only one batch before next render');
  let next=ctx.galleryWindowRows(rows);
  assert.equal(next.length,20);assert.deepEqual(Array.from(next.slice(0,12)),Array.from(first));assert.equal(list.scrollTop,100);
  context='2020-mvc';assert.equal(ctx.galleryWindowRows(rows).length,12);assert.equal(list.scrollTop,0);
  assert.equal(renders,1);
});
