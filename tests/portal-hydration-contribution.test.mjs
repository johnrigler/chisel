import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const source = await readFile(new URL('../js/chisel.portal.js',import.meta.url),'utf8');
test('public hydration submits only network-qualified identities, once per session',async()=>{
  const calls=[];
  const ctx=vm.createContext({canonicalCoinForRow:r=>r.coin,configBool:()=>true,TXID_RE:/^[0-9a-f]{64}$/,
    getFileProxyUrl:()=> 'https://example.invalid',AbortController,
    window:{setTimeout:()=>1,clearTimeout:()=>{}},
    fetch:async(url,options)=>{calls.push({url,...options});}});
  vm.runInContext(source.slice(source.indexOf('  const hydrationHints ='),source.indexOf('  function hydratePortalRow(key, opts)')),ctx);
  const txid='a'.repeat(64);
  for(const coin of ['bitcoin','litecoin','digibyte','ravencoin','dogecoin','ecash','bsv','mvc','litecoinTestnet','bsvTestnet','evm']){
    const row={coin,txid,raw:{chainId:137,secret:'not transmitted'},staticRawPath:'public.json'};
    ctx.contributeHydrationHint(row);ctx.contributeHydrationHint(row);
  }
  ctx.contributeHydrationHint({coin:'evm',txid,raw:{chainId:1},archiveRoot:'public'});
  ctx.contributeHydrationHint({coin:'bitcoin',txid:'b'.repeat(64),raw:{}});
  assert.equal(calls.length,12);
  assert.deepEqual(JSON.parse(calls[0].body),{coin:'bitcoin',txid});
  assert.deepEqual(JSON.parse(calls.at(-1).body),{coin:'evm',txid,chainId:1});
  assert.ok(calls.every(x=>x.credentials==='omit' && x.referrerPolicy==='no-referrer' && !x.body.includes('secret')));
});
