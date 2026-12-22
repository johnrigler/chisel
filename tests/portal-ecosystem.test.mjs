import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const read = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');
const context = vm.createContext({URL,URLSearchParams,location:{href:'https://example.org/ipfs/bafy/chisel/?ecosystem=ecash'}});
context.window=context;
vm.runInContext(read('js/chisel.portal.store.js'),context);
vm.runInContext(read('js/chisel.ecosystem.js'),context);
const api=context.CHISEL_ECOSYSTEM;
const rows=[
  {coin:'xec'}, {coin:'ecash'}, {coin:'space'}, {coin:'mvc'}, {coin:'bsv'}, {coin:'bsvTestnet'},
  {coin:'evm',index:{chainId:137}}, {coin:'evm',raw:{chainId:'0x89'}},
  {coin:'evm',summary:{chainId:'1'}}, {coin:'evm',raw:{tx:{chainId:'0x1'}}},
  {coin:'evm',summary:{chainId:'137'},raw:{chainId:'1'}}, {coin:'evm'},
  {coin:'evm',index:{chainId:11155111}}, {coin:'btc'}
];
test('mainnet homes isolate aliases and distinguish Ethereum from Polygon and testnets',()=>{
  assert.deepEqual(rows.map(r=>api.forRow(r)?.id||null),[
    'ecash','ecash','mvc','mvc','bsv',null,'polygon','polygon','ethereum','ethereum',null,null,null,'bitcoin'
  ]);
  for(const scope of api.profiles){
    const result=rows.filter(row=>api.matches(row,scope));
    assert.ok(result.every(r=>api.forRow(r).id===scope.id));
  }
  assert.equal(rows.filter(r=>api.matches(r,null)).length,rows.length);
});
test('ecosystem home links strip record, wallet/share, source filters and stale fragments, preserving static host paths',()=>{
  const base='https://example.org/ipfs/bafy/chisel/index.html?mode=portal&coin=mvc&txid=abcd&sources=bsv&q=hello&share_text=example#record';
  assert.equal(api.homeForRow({coin:'space'},base),'https://example.org/ipfs/bafy/chisel/index.html?ecosystem=mvc');
  assert.equal(api.homeUrl('',base),'https://example.org/ipfs/bafy/chisel/index.html');
  assert.equal(api.homeForRow({coin:'evm'},base),'');
  assert.equal(api.fromUrl(api.homeUrl('polygon',base)).chain,137);
  assert.equal(api.fromUrl(api.homeUrl('ethereum',base)).chain,1);
  assert.equal(api.fromUrl(base),null);
  assert.equal(api.fromUrl('https://host/index.html?ecosystem=constructor'),null);
});
test('record toolbar shows the correct chain home, then clears when no record is selected',()=>{
  const link={removeAttribute(k){delete this[k]}};
  context.document={getElementById:id=>id==='portalRecordEcosystem'?link:null};
  api.updateRecordLink({coin:'evm',summary:{chainId:1}});
  assert.equal(link.hidden,false);
  assert.equal(link.textContent,'Ethereum home');
  assert.equal(link.href,'https://example.org/ipfs/bafy/chisel/?ecosystem=ethereum');
  api.updateRecordLink(null);
  assert.equal(link.hidden,true);
  assert.equal(link.href,undefined);
  delete context.document;
});
test('both Portal presentations share the scoped filter and exact lookup cannot silently fall through to BSV',()=>{
  const source=read('js/chisel.portal.js');
  assert.match(source,/ecosystemAllows: ecosystem \? row => window\.CHISEL_ECOSYSTEM\.matches\(row, ecosystem\)/);
  assert.match(source,/if \(filter\.ecosystemAllows && !filter\.ecosystemAllows\(row\)\) return false/);
  assert.match(source,/const rows=Array\.isArray\(filteredRows\)\?filteredRows:getFilteredPortalRows\(\)/);
  assert.match(source,/if \(ecosystem && ecosystem\.id !== "bsv"\) \{[\s\S]{0,190}return;/);
  assert.match(source,/homeForRow\(row, window\.location\.href\)/);
  assert.match(source,/updateRecordLink\(row\)/);
  const html=read('index.html');
  assert.match(html,/id="portalEcosystemSelect"/);
  assert.match(html,/id="portalEcosystemHome"[^>]*hidden/);
  assert.match(html,/id="portalRecordEcosystem"[^>]*hidden/);
  assert.ok(html.indexOf('js/chisel.ecosystem.js?rev=') < html.indexOf('js/chisel.portal.js?rev='));
  const sw=read('service-worker.js');
  assert.match(sw,/chisel\.ecosystem\.js\?rev=/);
});

test('Zcash and eCash are independent homes; Zcash has no configured identity adapter',()=>{
  const z=api.profile('zcash'), x=api.profile('ecash');
  assert.equal(z.planned,true);
  assert.equal(api.forRow({coin:'ZEC'}).id,'zcash');
  assert.equal(api.forRow({coin:'XEC'}).id,'ecash');
  assert.equal(api.matches({coin:'xec'},z),false);
  assert.equal(api.matches({coin:'zec'},x),false);
  assert.equal(api.loadedAccountForScope(z,{currency:'zcash',ticker:'ZEC',address:'example'}),null);
});

test('dedicated account display accepts only a matching loaded public account',()=>{
  const dgb={currency:'digibyte',ticker:'DGB',address:'D-explicitly-loaded'};
  const ltc={currency:'litecoin',ticker:'LTC',address:'L-explicitly-loaded'};
  const polygon={currency:'evm',ticker:'POL',address:'0x-example'};
  assert.equal(api.loadedAccountForScope(null,dgb),null);
  assert.equal(api.loadedAccountForScope(api.profile('digibyte'),dgb),dgb);
  assert.equal(api.loadedAccountForScope(api.profile('digibyte'),ltc),null);
  assert.equal(api.loadedAccountForScope(api.profile('litecoin'),dgb),null);
  assert.equal(api.loadedAccountForScope(api.profile('polygon'),polygon),polygon);
  assert.equal(api.loadedAccountForScope(api.profile('ethereum'),polygon),null);
  assert.equal(api.loadedAccountForScope(api.profile('bitcoin'),{currency:'bsv',ticker:'BSV',address:'shared'}),null);
});

test('multi-currency shell hides wallet and isolated panels; filtering XEC alone is not an ecosystem home',()=>{
  const html=read('index.html'), market=read('js/chisel.marketplace.js'), portal=read('js/chisel.portal.js');
  assert.match(html,/id="portalHeaderScope"[^>]*>Multi-currency/);
  assert.match(html,/body\[data-mode="portal"\] #headerIdentity,\s*body\[data-mode="portal"\] #headerAddressQrButton\s*\{\s*display:none !important/);
  assert.match(html,/body:not\(\[data-ecosystem="mvc"\]\) #portalMvcDiscovery/);
  assert.match(html,/body:not\(\[data-ecosystem="bsv"\]\) #portalCustodianPanel/);
  assert.match(html,/id="portalDgbTools"[^>]*hidden/);
  assert.match(html,/id="portalZcashUnavailable"[^>]*hidden/);
  assert.doesNotMatch(html,/id="portalXecAccount"|<h2>Your XEC address<\/h2>/);
  assert.doesNotMatch(market,/portalXecAccount|syncInline/);
  assert.match(html,/id="portalEcosystemEcashTools"[^>]*hidden[\s\S]*?data-market-view="send">Send XEC<\/button>[\s\S]*?<\/div>/);
  assert.match(read('js/chisel.ecosystem.js'),/getElementById\("portalEcosystemEcashTools"\)\.hidden = scope\.id !== "ecash"/);
  assert.match(market,/function marketAccount\(\)\{[\s\S]*?make\("h2","Your XEC address"\)/);
  assert.match(market,/function sendView\(\)\{[\s\S]*?marketAccount\(\)/);
  assert.doesNotMatch(market,/checked\.length===1&&checked\[0\]\.id==="portalFilterEcash"/);
  assert.doesNotMatch(portal,/loadPersonalAccountStream\(state\.personalAccount,\s*\{filterResults:false/);
});

test('Bitcoin history link uses only a loaded Bitcoin mainnet account',()=>{
  const base='https://example.org/chisel/index.html?mode=send&source=old#draft';
  const address='1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH';
  assert.equal(api.bitcoinHistoryUrl({currency:'bitcoin',ticker:'BTC',address},base),
    'https://example.org/chisel/bitcoin.html#address='+address);
  assert.equal(api.bitcoinHistoryUrl({currency:'bsv',ticker:'BSV',address},base),'');
  assert.equal(api.bitcoinHistoryUrl({currency:'bitcoinTestnet4',ticker:'tBTC4',address},base),'');
  assert.equal(api.bitcoinHistoryUrl({currency:'bitcoin',ticker:'BTC',address:'javascript:alert(1)'},base),'');
});
