import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';

const source = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
function section(first,last) {
  const start=source.indexOf(first), end=source.indexOf(last,start+first.length);
  assert.ok(start>=0 && end>start);
  return source.slice(start,end);
}
function fixture(rows) {
  const input={value:''}, counts={search:0,source:0}, enabled=new Map();
  const state={portalRows:rows};
  const context={state, portalContentOnly:true, portalMinBytes:0, portalArchiveYear:'',
    skulkerFinds:new Map(), $:id=>{assert.equal(id,'#portalEvmWordSearch');counts.search++;return input;},
    getPortalFilterValue:id=>{counts.source++;return enabled.get(id)!==false;},
    sourceIdForRow:row=>row.coin, rowTime:row=>row.time||0,
    searchableTextForRow:row=>(row.txid+' '+(row.text||'')+' '+(row.addresses||[]).join(' ')).toLowerCase(),
    portalRowHasContent:row=>!!row.text, portalRowAddresses:row=>row.addresses||[],
    exactPortalSearchId:query=>/^[0-9a-f]{64}$/.test(query)?query:'',
    isPublicMainThunderwordAddress:address=>address==='LCaseSensitive',
    canonicalMainThunderwordAddress:address=>address,
    extractBlockHeight:()=>0, portalPayloadFormatsForRow:row=>row.formats||[],
    window:{CHISEL_PORTAL_EXPLORE:{zeroMarkerEvidence:row=>row.zero===true,matchesFacet:(row,facet)=>row.app===facet.value}}};
  vm.runInNewContext(
    section('  function portalRowMatchesSearch(', '  const initialPortalFilters')+
    section('  function readPortalFilterPass(', '  function installPortalYearFilter(')+
    section('  function getFilteredPortalRows(', '  function applyPortalFilterConfig('),
    context);
  return {rows:()=>Array.from(context.getFilteredPortalRows()), context,input,counts,enabled};
}
const id=n=>n.toString(16).padStart(64,'0');
test('a 22,000-row filter pass reads the search field once and each source once',()=>{
  const rows=Array.from({length:22000},(_,i)=>({txid:id(i),coin:i%2?'bitcoin':'ecash',text:'ledger note'}));
  const f=fixture(rows);
  f.enabled.set('bitcoin',false);
  assert.equal(f.rows().length,11000);
  assert.deepEqual(f.counts,{search:1,source:2});
  f.enabled.set('bitcoin',true);
  f.input.value='ledger note';
  assert.equal(f.rows().length,22000);
  assert.deepEqual(f.counts,{search:2,source:4});
});
test('filter snapshots do not hide exact transactions or explicit address and ZERO matches',()=>{
  const pay={coin:'ecash',txid:id(1),addresses:['LCaseSensitive']};
  const zero={coin:'bitcoin',txid:id(2),zero:true};
  const note={coin:'ecash',txid:id(3),text:'human note'};
  const f=fixture([pay,zero,note]);
  assert.deepEqual(f.rows(),[note]);
  f.input.value=pay.txid; assert.deepEqual(f.rows(),[pay]);
  f.input.value='LCaseSensitive'; assert.deepEqual(f.rows(),[pay]);
  f.input.value='thunderword:zero'; assert.deepEqual(f.rows(),[zero]);
  f.input.value=''; f.context.state.mainThunderword={source:'rabbit-trail',address:'LCaseSensitive'};
  assert.deepEqual(f.rows(),[pay,note]);
  f.context.portalContentOnly=false;assert.deepEqual(f.rows(),[pay,zero,note]);
});
test('new filter passes see hydration, year, byte limits and query changes',()=>{
  const older={coin:'ecash',txid:id(1),text:'message',time:Date.UTC(2025,11,1)/1000,summary:{transactionBytes:150}};
  const newer={coin:'ecash',txid:id(2),time:Date.UTC(2026,11,1)/1000,summary:{transactionBytes:200}};
  const f=fixture([older,newer]);
  assert.deepEqual(f.rows(),[older]);
  newer.text='message recovered';
  assert.deepEqual(f.rows(),[older,newer]);
  f.context.portalArchiveYear='2026';
  f.context.portalMinBytes=180;
  assert.deepEqual(f.rows(),[newer]);
  f.input.value='older'; assert.deepEqual(f.rows(),[]);
  f.input.value='message recovered'; assert.deepEqual(f.rows(),[newer]);
});

test('ecosystem scope is independent of source toggles, content, and year filters',()=>{
  const a={coin:'ecash',txid:id(1),text:'message',time:Date.UTC(2025,11,1)/1000};
  const b={coin:'mvc',txid:id(2),text:'message',time:Date.UTC(2026,11,1)/1000};
  const f=fixture([a,b]);
  f.context.window.CHISEL_ECOSYSTEM={active:()=>({id:'ecash'}),matches:(row,scope)=>row.coin===scope.id};
  assert.deepEqual(f.rows(),[a]);
  f.context.portalContentOnly=false;
  assert.deepEqual(f.rows(),[a]);
  f.enabled.set('mvc',true);
  assert.deepEqual(f.rows(),[a]);
  f.context.portalArchiveYear='2026';
  assert.deepEqual(f.rows(),[]);
  f.context.portalArchiveYear='';
  f.context.window.CHISEL_ECOSYSTEM.active=()=>null;
  assert.deepEqual(f.rows(),[a,b]);
});
