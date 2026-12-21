import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
const context = {window:{},URL,TextEncoder,TextDecoder};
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

const {indexMessages,indexMarkerSnapshot,messagesFor}=context.window.CHISEL_ASSET_MARKET;
const row={txid:A,coin:"ecash",archiveYear:2026,archivePathBase:"root",rawPath:"xec/962/962823/"+A+".tx",
  summary:{txid:A,blockHeight:962823,blockTime:1787027675,title:"Community notice",opReturnText:"Hello\nCommunity",
    recordType:{id:"xec-drop-message",tokenId:B}}};
const selection=transactions=>({schema:"chisel-curated-portal-selection-v1",transactions});
test("message index uses native V2 archive paths, exact asset IDs, multiline text and deduplication",()=>{
  const result=indexMessages(selection([row,row,{...row,rawPath:"../../unsafe"},
    {...row,txid:C}, {...row,summary:{...row.summary,recordType:{id:"ordinary-drop",tokenId:B}}}]));
  assert.equal(result.length,1);assert.equal(result[0].message,"Hello\nCommunity");
  assert.equal(result[0].tokenId,B);assert.equal(result[0].day,"2026-08-18");
  assert.equal(messagesFor(result,B,"community").length,1);
  assert.equal(messagesFor(result,C,"").length,0);
  assert.equal(messagesFor(result,"","unknown").length,0);
});
test("marker survey separates count, sampled payloads and safe unarchived candidate references",()=>{
  const data={schema:"chisel-xec-marker-index-v1",status:"ok",observedAt:"2026-12-18T05:00:00Z",
    markers:{drop:{markerHex:"64726f70",reportedConfirmedTransactions:1900,transactionsRead:150,matches:{"message-airdrop":8},
      status:"bounded",publicAirdropCandidates:[{txid:A,targetTokenId:B,height:962823,day:"2026-08-18",messageBytes:50},
        {txid:"../bad",targetTokenId:B,height:1,day:"2026-08-18",messageBytes:10}]},
      "cashtab-message":{markerHex:"00746162",reportedConfirmedTransactions:100,transactionsRead:50,matches:{"readable-message":20}}}};
  const survey=indexMarkerSnapshot(data);
  assert.equal(survey.markers[0].total,1900);assert.equal(survey.markers[0].messages,8);
  assert.equal(survey.markers[1].kind,"cashtab-message");assert.equal(survey.candidates.length,1);
  assert.equal(survey.candidates[0].tokenId,B);assert.equal(survey.candidates[0].messageBytes,50);
});
test("messages tab and source fetch are part of the existing app, not the Portal feed",()=>{
  const source=readFileSync(new URL('../js/chisel.marketplace.js',import.meta.url),'utf8');
  assert.match(source,/\["messages","Messages"\]/);
  assert.match(source,/\.\.\/data\/index\/selected\/ecash\.json/);
  assert.match(source,/ecash-message-index\.json/);
  assert.match(source,/messageToken/);
});

const {normalizeEcashAddress,messageDraft,ecosystemServices}=context.window.CHISEL_ASSET_MARKET;
// Addresses from upstream BIP21 eCash additions examples.
const ADDRESS="ecash:qq9h6d0a5q65fgywv4ry64x04ep906mdku8f0gxfgx";
const P2SH="ecash:prfhcnyqnl5cgrnmlfmms675w93ld7mvvqd0y8lz07";
test("message draft encodes real Cashtab LOKAD push and BIP21 omits OP_RETURN opcode",()=>{
  const d=messageDraft(ADDRESS,"5.46","hi");
  assert.equal(d.opReturnRaw,"0400746162026869");
  assert.equal(d.scriptHex,"6a0400746162026869");
  assert.equal(d.messageBytes,2);assert.equal(d.recipient,ADDRESS);
  assert.equal(d.uri,ADDRESS+"?amount=5.46&op_return_raw="+d.opReturnRaw);
  assert.equal(decodeURIComponent(d.cashtabUrl.split("bip21=")[1]),d.uri);
  assert.equal(new URL(d.walletUrl).searchParams.get("bip21"),d.uri);
});
test("CashAddr validates checksum, standard P2SH and rejects cross-chain or malformed recipient",()=>{
  assert.equal(normalizeEcashAddress(P2SH),P2SH);
  assert.equal(normalizeEcashAddress(ADDRESS.toUpperCase()),ADDRESS);
  assert.throws(()=>normalizeEcashAddress(ADDRESS.slice(0,-1)+"q"));
  assert.throws(()=>normalizeEcashAddress(ADDRESS.replace("ecash:","bitcoincash:")));
  assert.throws(()=>normalizeEcashAddress(ADDRESS+"?amount=5.46"));
  assert.throws(()=>normalizeEcashAddress("ECASH:"+ADDRESS.slice(6)));
});
test("message byte boundaries, UTF-8 and exact monetary validation",()=>{
  const d=messageDraft(ADDRESS,"10","é".repeat(107)+"!");
  assert.equal(d.messageBytes,215);assert.equal(d.opReturnRaw.slice(0,14),"04007461624cd7");
  assert.equal(d.scriptHex.length/2,223);assert.equal(d.amount,"10.00");
  assert.equal(messageDraft(ADDRESS,"5.46","x".repeat(75)).opReturnRaw.slice(0,12),"04007461624b");
  assert.equal(messageDraft(ADDRESS,"5.46","x".repeat(76)).opReturnRaw.slice(0,14),"04007461624c4c");
  for(const amount of ["5.45","5.461","1e3","-10","21000000000000.01"])assert.throws(()=>messageDraft(ADDRESS,amount,"hello"));
  assert.throws(()=>messageDraft(ADDRESS,"5.46","é".repeat(108)));
  assert.throws(()=>messageDraft(ADDRESS,"5.46",""));
  assert.throws(()=>messageDraft(ADDRESS,"5.46","\ud800"));
});
test("ecosystem directory uses only HTTPS destinations and exact service identities",()=>{
  const r=ecosystemServices({ecosystem:{services:[
    {id:"a",name:"Chat",url:"https://ecashchat.com/",category:"Social"},
    {id:"a",name:"Duplicate",url:"https://ecashlive.net/"},
    {id:"b",name:"Bad",url:"javascript:alert(1)"},
    {id:"c",name:"Bad",url:"https://user:pass@ecashlive.net/"}]}});
  assert.equal(r.length,1);assert.equal(r[0].url,"https://ecashchat.com/");
});
test("eCash ecosystem is default and Messages provides wallet-review draft route",()=>{
  const source=readFileSync(new URL('../js/chisel.marketplace.js',import.meta.url),'utf8');
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.match(source,/const state=\{view:"ecosystem"/);
  assert.match(source,/button\("Compose message",\(\)=>showView\("compose"\)\)/);
  assert.match(html,/id="portalEcosystemEcashTools"[^>]*>/);
  assert.match(html,/data-open-marketplace data-market-view="messages">Messages<\/button>/);
  assert.match(source,/Review in Cashtab/);
  assert.doesNotMatch(source,/broadcastTx\(/);
});

test("compatible BTC script is carried into a checksum-valid eCash address, not a cross-chain balance",async()=>{
  const {linkedEcashAddress}=context.window.CHISEL_ASSET_MARKET;
  const btc="1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH";
  const cash="ecash:qp63uahgrxged4z5jswyt5dn5v3lzsem6cacy2kzvq";
  context.window.CHISEL={base58CheckDecode:async value=>{
    assert.equal(value,btc);return Buffer.from("00751e76e8199196d454941c45d1b3a323f1433bd6","hex");
  }};
  assert.equal(await linkedEcashAddress("bitcoin",btc),cash);
  assert.equal(await linkedEcashAddress("ecash",cash),cash);
  await assert.rejects(linkedEcashAddress("bitcoinTestnet4",btc),/legacy Bitcoin/);
  await assert.rejects(linkedEcashAddress("bitcoin","bc1qexample"),/legacy Bitcoin/);
  await assert.rejects(linkedEcashAddress("bitcoin","3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy"),/legacy Bitcoin/);
  context.window.CHISEL.base58CheckDecode=async()=>{throw Error("Invalid Base58Check checksum");};
  await assert.rejects(linkedEcashAddress("bitcoin",btc),/checksum/);
});

test("Send XEC builds a payment-only wallet draft without a message or rounding",()=>{
  const {paymentDraft}=context.window.CHISEL_ASSET_MARKET;
  const d=paymentDraft(ADDRESS,"17.1");
  assert.equal(d.amount,"17.10");
  assert.equal(d.uri,ADDRESS+"?amount=17.10");
  assert.equal(decodeURIComponent(new URL(d.cashtabUrl).hash.split("bip21=")[1]),d.uri);
  assert.throws(()=>paymentDraft(ADDRESS,"5.459"));
  assert.throws(()=>paymentDraft(ADDRESS,"5.45"));
  assert.throws(()=>paymentDraft("bitcoincash:"+ADDRESS.split(":")[1],"17"));
});
