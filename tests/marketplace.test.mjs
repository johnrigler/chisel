import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
const context = {window:{}};
vm.runInNewContext(readFileSync(new URL('../js/chisel.marketplace.js',import.meta.url),'utf8'),context);
const {indexAssets,series,iconUrl}=context.window.CHISEL_ASSET_MARKET;
const A='a'.repeat(64), B='b'.repeat(64), C='c'.repeat(64);
const profile={id:'ecash-mainnet',assets:[{kind:'native',tokenId:null,name:'eCash'},{tokenId:A,name:'Token A',kind:'fungible',protocol:'ALP'}]};
const snapshot={schema:'chisel-ecash-marketplace-v1',ledgerId:'ecash-mainnet',observedAt:'2026-12-16T04:19:00Z',
  agora:{groups:[{tokenId:A,kind:'fungible'},{tokenId:B,kind:'NFT group'}]},
  drop:{tokens:[{tokenId:A,sampledEvents:3,exampleTxid:C},{tokenId:C,sampledEvents:1,metadata:{tokenId:B,name:'Misattributed'}}]}};
test('stable asset IDs merge registry, group and drop observations',()=>{
  const rows=indexAssets(profile,snapshot);
  assert.equal(rows.length,4);
  const a=rows.find(x=>x.id===A);
  assert.equal(a.name,'Token A');assert.equal(a.agora,true);assert.equal(a.drops,3);assert.equal(a.exampleTxid,C);
  assert.equal(rows.find(x=>x.id===C).name,'');
  assert.equal(rows.find(x=>x.id==='native').name,'eCash');
  assert.throws(()=>indexAssets(profile,{...snapshot,ledgerId:'other'}));
});
const rounds=[{txid:A,day:'2026-12-14',distributedSats:20000,eligibleTokenSats:1000000,paymentOutputs:3},
 {txid:B,day:'2026-12-14',distributedSats:30000,eligibleTokenSats:1000000,paymentOutputs:4},
 {txid:C,day:'2026-12-16',distributedSats:0,eligibleTokenSats:1000000,paymentOutputs:0}];
test('rolling UTC calendar never substitutes zero for unobserved days',()=>{
  const data=series([...rounds,rounds[0]],7,'2026-12-16','total');
  assert.equal(data[0].date,'2026-12-10');assert.equal(data[4].value,500);assert.equal(data[4].rounds,2);
  assert.equal(data[5].value,null);assert.equal(data[6].value,0);
  assert.equal(series(rounds,365,'2026-12-16','total').length,365);
});
test('normalized rate uses reported eligible quantity and deduplicates rounds',()=>{
  assert.equal(series(rounds,7,'2026-12-16','rate')[4].value,5000);
  assert.equal(series(rounds,7,'2026-12-16','outputs')[4].value,7);
  assert.equal(series([{...rounds[0],eligibleTokenSats:0}],7,'2026-12-16','rate')[4].value,null);
});
test('icon URL accepts only exact token IDs',()=>{
  assert.match(iconUrl(A),/^https:\/\/icons\.etokens\.cash\/128\/[a-f0-9]{64}\.png$/);
  assert.equal(iconUrl('../foo'),'');assert.equal(iconUrl('native'),'');
});
test('marketplace loaded as an independent in-document app',()=>{
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.match(html,/<dialog id="chiselMarketplace"/);
  assert.match(html,/data-open-marketplace/);
  assert.match(html,/js\/chisel\.marketplace\.js\?rev=/);
});
