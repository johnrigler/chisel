import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
const ctx=vm.createContext({URL,URLSearchParams});
const file=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
vm.runInContext(file('js/chisel.polygon-history.js'),ctx);
const V=ctx.CHISEL_POLYGON_HISTORY, account='0x'+'a'.repeat(40), to='0x'+'1'.repeat(40), hash='0x'+'f'.repeat(64);
const base='https://johnrigler.github.io/chisel/index.html?mode=portal';
test('sender href requires verified row chain context and exact raw transaction identity',()=>{
  const record={txid:hash.slice(2),index:{chainId:"137"},raw:{tx:{hash,from:account,to}}};
  const url=new URL(V.senderUrl(record,base)), args=new URLSearchParams(url.hash.slice(1));
  assert.equal(url.pathname,'/chisel/polygon.html');assert.equal(args.get('address'),account);assert.equal(args.get('fromTx'),hash);
  assert.equal(V.senderUrl({...record,index:{chainId:"1"}},base),'');
  assert.equal(V.senderUrl({...record,index:{}},base),'');
  assert.equal(V.senderUrl({...record,raw:{tx:{...record.raw.tx,chainId:"0x1"}}},base),'');
  assert.equal(V.senderUrl({...record,txid:'b'.repeat(64)},base),'');
  assert.equal(V.historyUrl('javascript:alert(1)',base),'');
  assert.equal(new URL(V.portalUrl(hash,base)).searchParams.get('chain'),'137');
});
test('only history involving the selected account is shown; anchor must be outgoing',()=>{
  const row={hash,from:{hash:account},to:{hash:to},value:'546',block_number:1,status:'ok'};
  assert.equal(V.normalize(row,account).direction,'Sent');
  assert.equal(V.normalize(row,to).direction,'Received');
  assert.equal(V.normalize(row,to,hash),null);
  assert.equal(V.normalize(row,account,hash).status,'Confirmed');
  assert.equal(V.normalize({...row,chainId:'0x1'},account,hash),null);
  assert.equal(V.normalize(row,'0x'+'b'.repeat(40)),null);
});
test('amounts and narrow cursor fields are validated without rounding or origin changes',()=>{
  assert.equal(V.units('1'),'0.000000000000000001 POL');
  assert.equal(V.units('0x0'),'0 POL');
  assert.equal(V.units('10000000000000000001'),'10.000000000000000001 POL');
  assert.equal(V.units('-1'),'Unavailable');
  assert.equal(V.cursor({block_number:92,index:0,items_count:50,url:'https://untrusted.test/'}),'block_number=92&index=0&items_count=50');
  assert.equal(V.cursor({block_number:'92&url=bad',index:0,items_count:50}),'');
});
