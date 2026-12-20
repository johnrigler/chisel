import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
test('MVC is first-class in main portal and discovery',async()=>{
  const window={};
  vm.runInNewContext(await read('js/chisel.portal.store.js'),{window});
  const api=window.CHISEL_PORTAL_STORE;
  for(const coin of ['mvc','SPACE','microvisionchain']) assert.equal(api.sourceIdForRow({summary:{coin}}),'mvc');
  const config=JSON.parse(await read('chisel.portal.config.json'));
  assert.equal(config.portalFilterMvc,true);
  assert.ok(config.staticDiscoveryManifestPaths.includes(config.archiveManifests['2026']));
  const html=await read('index.html');
  assert.match(html,/id="portalFilterMvc"/);
  assert.match(html,/id="portalFocusMvcButton"/);
  assert.match(html,/src="js\/chisel\.portal\.gallery\.js\?rev=/);
  assert.match(html,/id="portalGalleryToggle"[^>]*aria-controls="portalTransactionList"/);
  // Test the active shared record thumbnail renderer rather than the removed
  // standalone catalog. MVC summaries carry the same archive asset in both views.
  const portal=await read('js/chisel.portal.js');
  const context=vm.createContext({
    URL, window:{location:{href:'https://johnrigler.github.io/chisel/'}},
    state:{fileProxyAvailable:false}, getStaticDataSources:()=>[],
    safeArray:v=>Array.isArray(v)?v:[], decodedEvmValue:()=>({}),
    CHISEL:{safeWebUrl:value=>value}, staticData:{joinDataPath:(base,path)=>new URL(path,base).href},
    document:{createElement:tag=>({tag,dataset:{}})}, buzzArchivedImages:()=>[],
    bsvThumbnailForRow:()=>'', bsvInlineImageForRow:()=>null, coinLabelForRow:()=> 'MVC'
  });
  for(const [start,end] of [
    ['  function imageAssetFromSummary(', '  function mediaUrlFromYoutubeId('],
    ['  function setPortalAssetImage(', '  function normalizePathList('],
    ['  function appendRowThumbnail(', '  function decodeMacDougall(']
  ]) {
    const a=portal.indexOf(start),b=portal.indexOf(end,a);
    assert.ok(a>=0&&b>a,start);
    vm.runInContext(portal.slice(a,b),context);
  }
  const row={txid:'ab'.repeat(32),coin:'mvc',staticBaseUrl:new URL('.',config.archiveManifests['2026']).href,
    summary:{coin:'mvc',imageAssetPath:'assets/mvc/ab/image.png'}};
  const cell={children:[],appendChild(image){this.children.push(image);}};
  const imageUrl=context.appendRowThumbnail(cell,row);
  assert.equal(cell.children.length,1);
  assert.equal(cell.children[0].tag,'img');
  assert.equal(cell.children[0].src,new URL('assets/mvc/ab/image.png',row.staticBaseUrl).href);
  assert.equal(imageUrl,cell.children[0].src);
});
