import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const window={CHISEL_PORTAL_STORE:{canonicalCoinForRow:r=>r.coin}};
for(const path of ['js/chisel.bsv.media.js','js/chisel.portal.explore.js'])vm.runInNewContext(await readFile(new URL('../'+path,import.meta.url),'utf8'),{window,TextDecoder});
const api=window.CHISEL_PORTAL_EXPLORE;
const signer='1Mg2Zb2VbidHmJh9ZEXLaYKGndVEierdWt',word='1AxSECRETxBEACHxSoLUTioNSzzzRf6MZh';
const metadata=[{protocol:'AIP',fields:[{key:'signing address',value:signer}]}];
const raw={vin:[{prevout:{scriptPubKey:{addresses:[signer]}}}],vout:[{n:2,scriptPubKey:{addresses:[word,signer]}},{n:3,scriptPubKey:{address:'not an address'}}]};
test('address evidence combines roles without asserting ownership',()=>{
 const trails=api.addressTrails(raw,metadata,'bsv');
 assert.equal(trails.length,2);
 assert.equal(trails[0].roles.join('|'),'input 0 prevout|output 2|AIP signer (unverified)');
 assert.equal(trails[1].wordCandidate,true);
 assert.equal(api.addressExplorerLinks('bsv',word).length,3);
 assert.equal(api.addressExplorerLinks('bsvTestnet',word).length,0);
 assert.equal(api.addressExplorerLinks('bsv','javascript:alert(1)').length,0);
});
test('address facet is case-sensitive and limited to the current ledger',()=>{
 const row={coin:'bsv',txid:'a'.repeat(64),raw,summary:{metadata}};
 const other={coin:'bsv',txid:'b'.repeat(64),raw:{vout:[{scriptPubKey:{address:word.toLowerCase()}}]}};
 const btc={...row,coin:'bitcoin'};
 assert.equal(api.search([row,other,btc],row,{facet:{kind:'address',value:word},type:'all'}).length,1);
 assert.equal(api.matchesFacet(row,{kind:'address',value:signer}),true);
 assert.equal(api.matchesFacet({coin:'bsv',summary:{metadata}},{kind:'address',value:signer}),true);
});

test('ZERO is exact native output evidence, independent of text and ledger',()=>{
 const address='1111111111111111111114oLvT2';
 const hex='76a914'+'0'.repeat(40)+'88ac';
 for(const coin of ['bitcoin','bsv','mvc']){
   const row={coin,txid:'c'.repeat(64),raw:{vout:[{n:0,scriptPubKey:{hex}}]}};
   assert.equal(api.zeroMarkerEvidence(row),'locking script');
   assert.equal(api.matchesFacet(row,{kind:'zero',value:'zero'}),true);
   const marker=api.facts(row).addresses.find(a=>a.address===address);
   assert.equal(marker.zeroMarker,true);
   assert.equal(marker.roles[0],'output 0');
   assert.equal(api.zeroMarkerEvidence({coin,summary:{thunderword:address}}),'archive summary');
   assert.equal(api.zeroMarkerEvidence({coin,summary:{opReturnText:address}}),'');
   assert.equal(api.zeroMarkerEvidence({coin,raw:{vout:[{scriptPubKey:{hex:'6a'+hex}}]}}),'');
   assert.equal(api.zeroMarkerEvidence({coin,raw:{vout:[{scriptPubKey:{hex:'76a914'+'1'.repeat(40)+'88ac'}}]},summary:{thunderword:address}}),'');
 }
 assert.equal(api.zeroMarkerEvidence({coin:'bsvTestnet',raw:{vout:[{scriptPubKey:{hex}}]}}),'');
});
