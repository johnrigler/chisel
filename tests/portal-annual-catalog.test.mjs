import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';

const source = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
const start = source.indexOf('  const LOCAL_CATALOG_PAGE_SIZE =');
const end = source.indexOf('  function getEvmProfileById', start);
const id = n => n.toString(16).padStart(64, '0');
function harness(replies) {
  const calls=[], inserted=[], timers=[], status=[], button={};
  const state={portalLoadGeneration:1, portalRowKeys:{}, localTransactions:[]};
  const context={
    state, getFileProxyUrl:()=> 'https://proxy.example', configBool:()=>true,
    fileProxyJson:async(path, params)=>{calls.push([path,params]);return replies.shift();},
    safeArray:x=>Array.isArray(x)?x:[], $:()=>button,
    beginPortalBatch:()=>{},endPortalBatch:()=>{},requestPortalRender:()=>{},
    coinForLocalIndexRow:r=>r.coin, getCoinIndexByCoinName:coin=>({coin}),
    normalizeCoinName:x=>x, makeBasicSummary:(txid,r)=>({txid,blockTime:r.blockTime}),
    TXID_RE:/^[0-9a-f]{64}$/i, rowKey:r=>r.coin+':'+r.txid,
    upsertPortalRow:r=>{inserted.push(r);state.portalRowKeys[r.coin+':'+r.txid]=r;return r;},
    window:{setTimeout:fn=>timers.push(fn)},setStatus:x=>status.push(x),setText:()=>{},pretty:JSON.stringify
  };
  vm.createContext(context);vm.runInContext(source.slice(start,end),context);
  return {context,calls,inserted,timers,state,button,status};
}
test('annual discovery requests bounded UTXO metadata, preserves rich rows and follows cursor only on request',async()=>{
  const annual=(rows,cursor)=>({catalogSource:'annual-sqlite',transactions:rows,hasMore:!!cursor,nextCursor:cursor});
  const row=(n,coin='bsv')=>({txid:id(n),coin,blockTime:123,archiveRoot:'chisel_2026',archivePath:'data/transactions/'+coin+'/'+id(n)+'.json',path:''});
  const h=harness([annual([row(1),row(2),row(3,'evm')],'next'),annual([row(4)],null)]);
  h.state.portalRowKeys['bsv:'+id(1)]={summary:{title:'preserved'}};
  await Promise.all([h.context.listLocalTransactions(),h.context.listLocalTransactions()]);
  assert.equal(h.calls.length,1);
  assert.equal(h.calls[0][0],'/tx-index');
  assert.equal(h.calls[0][1].source,'annual');
  assert.equal(h.calls[0][1].limit,100);
  assert.equal(h.calls[0][1].network,'utxo');
  assert.equal(h.inserted.length,1);
  assert.equal(h.inserted[0].archiveCatalogOnly,true);
  assert.equal(h.inserted[0].archiveRoot,'chisel_2026');
  assert.equal(h.inserted[0].raw,null);
  assert.equal(h.timers.length,0);
  assert.equal(h.state.portalRowKeys['bsv:'+id(1)].summary.title,'preserved');
  assert.equal(h.button.textContent,'LOAD MORE UTXO DATA');
  await h.context.listLocalTransactions({more:true});
  assert.equal(h.calls[1][1].cursor,'next');
  assert.equal(h.inserted.length,2);
  assert.equal(h.button.textContent,'LOAD UTXO DATA');
});
test('older FileProxy response is capped locally',async()=>{
  const h=harness([{transactions:Array.from({length:150},(_,i)=>({coin:'bsv',txid:id(i+1)}))}]);
  await h.context.listLocalTransactions();
  assert.equal(h.inserted.length,100);
  assert.equal(h.state.localTransactions.length,100);
});
