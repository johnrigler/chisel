import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const recordSource = await readFile(new URL('../js/chisel.portal.record.js', import.meta.url), 'utf8');

test('record storage status reports observed reads and distinguishes acknowledgements from readback', () => {
  const context = vm.createContext({window:{}});
  vm.runInContext(recordSource,context);
  const status=context.window.CHISEL_PORTAL_RECORD.storageStatus;
  const row={raw:{txid:'a'.repeat(64)}};
  assert.equal(status({...row,rawReadSource:'fileproxy',localPath:''},true),'Read: FileProxy hit');
  assert.equal(status({...row,rawReadSource:'static',localPath:'unverified/path'},true),'Read: public file · FileProxy: persistence not checked');
  assert.match(status({...row,rawReadSource:'browser-cache (offline)'},false),/browser cache \(offline\).*persistence not checked/);
  assert.match(status({...row,rawReadSource:'live',fileProxySaveState:'pending'},true),/save pending$/);
  assert.match(status({...row,rawReadSource:'live',fileProxySaveState:'acknowledged'},true),/save acknowledged \(readback not checked\)$/);
  assert.match(status({...row,rawReadSource:'live',fileProxySaveState:'unconfirmed',rawCacheSavedAt:123},true),/save not confirmed$/);
  assert.match(status({...row,rawReadSource:'live',fileProxySaveState:'failed'},true),/save failed$/);
  assert.match(status({...row,rawReadSource:'fileproxy',fileProxySaveState:'cache-verified'},true),/cache copy verified \(exact readback\)$/);
  assert.match(status({...row,rawReadSource:'fileproxy',fileProxySaveState:'incomplete'},true),/incomplete; repair required$/);
  assert.match(status({...row,rawReadSource:'public file',fileProxySaveState:'verified'},true),/available \(exact lookup confirmed\)$/);
  assert.equal(status({...row,draftRecord:true},true),'');
  assert.equal(status({summary:{title:'only a summary'}},true),'');
});
test('proxy-only transaction lookup cannot fall back through the static catalog or report a conflicting identity',async()=>{
  const id="a".repeat(64),calls=[],hits=[];
  let response={coin:"bsv",source:"annual-sqlite",path:"",json:{txid:id,vin:[],vout:[]}};
  const context=vm.createContext({
    normalizeCoinName:x=>x,cleanTxid:x=>x,extractTxid:tx=>tx.txid||"",
    fileProxyJson:async(path,params,timeout)=>{calls.push([path,params.coin,params.txid,timeout]);if(!response)throw Error("missing");return response;},
    loadStaticHttpTransaction:async()=>{hits.push("static");return {json:{txid:id},url:"https://archive.example/a"};},
    tryParseJsonText:()=>null
  });
  vm.runInContext(source.slice(source.indexOf("  async function loadLocalTransaction("),source.indexOf("  async function loadLocalTransactionPath(")),context);
  const hit=await context.loadLocalTransaction(id,"bsv",{proxyOnly:true,timeoutMs:2000});
  assert.equal(hit.fileProxyHit,true);assert.equal(hit.path,"");assert.deepEqual(calls[0],["/tx","bsv",id,2000]);
  response={...response,coin:"mvc"};
  await assert.rejects(context.loadLocalTransaction(id,"bsv"),/identity does not match/);
  response={...response,coin:"bsv",json:{txid:"b".repeat(64)}};
  await assert.rejects(context.loadLocalTransaction(id,"bsv"),/identity does not match/);
  response=null;
  await assert.rejects(context.loadLocalTransaction(id,"bsv",{proxyOnly:true}),/missing/);
  assert.equal(hits.length,0);
  const fallback=await context.loadLocalTransaction(id,"bsv");
  assert.equal(fallback.source,"static");assert.notEqual(fallback.fileProxyHit,true);assert.equal(hits.length,1);
});
test('FileProxy controls require confirmed current connection and redraw on transition', () => {
  const start = source.indexOf('  function fileProxyControlsAvailable()');
  const end = source.indexOf('  async function requestFileProxyJson(', start);
  let renders = 0, base = 'https://proxy.example';
  const state = {fileProxyAvailable:null};
  const context = {state, getFileProxyUrl:()=>base, requestPortalRender:()=>renders++};
  vm.createContext(context);
  vm.runInContext(source.slice(start,end), context);
  assert.equal(context.fileProxyControlsAvailable(), false);
  context.setFileProxyAvailable(true,base);
  assert.equal(context.fileProxyControlsAvailable(), true);
  assert.equal(renders,1);
  context.setFileProxyAvailable(true,base);
  assert.equal(renders,1);
  context.setFileProxyAvailable(false,base);
  assert.equal(context.fileProxyControlsAvailable(), false);
  assert.equal(renders,2);
  base = 'https://other.example';
  context.setFileProxyAvailable(true,'https://proxy.example');
  assert.equal(context.fileProxyControlsAvailable(),false);
  context.setFileProxyAvailable(true,base);
  assert.equal(context.fileProxyControlsAvailable(),true);
  assert.equal(renders,3);
});

test('expanded and collapsed records gate server controls, not JSON exports', () => {
  assert.match(source,/if \(fileProxyControlsAvailable\(\) && canonicalCoinForRow\(row\) !== "evm"\) \{\s*const cache/);
  assert.match(source,/if \(fileProxyControlsAvailable\(\) && \/\^\[0-9a-f\]/);
  assert.match(source,/view\.parts\.notes\.node\.style\.display = notesVisible \? "contents" : "none"/);
  assert.match(source,/if \(notesVisible\) appendPortalAnnotationEditor/);
  assert.match(source,/const notesVisible = proxyConnected \|\| portalAnnotationHasContent/);
  assert.match(source,/view\.editor\.hidden = !proxyConnected/);
  assert.match(source,/view\.marker\.hidden = !proxyConnected/);
  assert.doesNotMatch(source,/interactionView\.comments\(/);
  assert.match(source,/if \(row\.raw\) \{\s*const save = document\.createElement\("button"\)/);
});

test('inline record actions and notes are compact and separate from navigation', () => {
  const detail = source.slice(source.indexOf('  function appendPortalInlineDetails('), source.indexOf('  function appendPortalReadingText('));
  const controls = source.slice(source.indexOf('  function makeSelectionControls('), source.indexOf('  let selectionBusy'));
  assert.match(controls, /selectionChip\("Copy record link"/);
  assert.doesNotMatch(controls, /selectionChip\("Details"/);
  assert.ok(detail.indexOf('updatePortalDetailPart(view, "body"') < detail.indexOf('appendPortalAnnotationEditor'));
  assert.match(source, /block\.className = "portalAnnotationBlock portalTransactionNotes portalCompactNotes"/);
  assert.match(source, /block\.open = !!row\.annotationDraft/);
  assert.match(source, /makeInlineDrawer\("Transaction details", false\)/);
});
