import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const source = await readFile(new URL('../js/chisel.portal.js',import.meta.url),'utf8');
const inspection=source.slice(source.indexOf('  function archiveInspectionForRow('),source.indexOf('  function bsvInlineImageForRow('));
const hydration=inspection+source.slice(source.indexOf('  const hydrationHints ='),source.indexOf('  function hydratePortalRow(key, opts)'));
const transform=await readFile(new URL('../js/chisel.transform.js',import.meta.url),'utf8');
test('public hydration submits only network-qualified identities, once per session',async()=>{
  const calls=[];
  const ctx=vm.createContext({canonicalCoinForRow:r=>r.coin,configBool:()=>true,TXID_RE:/^[0-9a-f]{64}$/,
    getFileProxyUrl:()=> 'https://example.invalid',AbortController,
    window:{setTimeout:()=>1,clearTimeout:()=>{}},
    fetch:async(url,options)=>{calls.push({url,...options});return {ok:true};}});
  vm.runInContext(hydration,ctx);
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

test('failed hydration hints can retry on a later browse, with cooldown and an attempt cap',async()=>{
  let now=0,calls=0,accept=false;
  const ctx=vm.createContext({canonicalCoinForRow:r=>r.coin,configBool:()=>true,TXID_RE:/^[0-9a-f]{64}$/,
    getFileProxyUrl:()=> 'https://example.invalid',AbortController,Date:{now:()=>now},
    window:{setTimeout:()=>1,clearTimeout:()=>{}},
    fetch:async()=>{calls++;if(!accept)throw Error('offline');return {ok:true};}});
  vm.runInContext(hydration,ctx);
  const row={coin:'mvc',txid:'a'.repeat(64),raw:{},archiveRoot:'public'};
  const flush=()=>new Promise(resolve=>setImmediate(resolve));
  ctx.contributeHydrationHint(row);ctx.contributeHydrationHint(row);await flush();
  now=59999;ctx.contributeHydrationHint(row);assert.equal(calls,1);
  now=60000;ctx.contributeHydrationHint(row);await flush();assert.equal(calls,2);
  accept=true;now=120000;ctx.contributeHydrationHint(row);await flush();assert.equal(calls,3);
  now=999999;ctx.contributeHydrationHint(row);assert.equal(calls,3,"accepted identity is not resubmitted");
  const failed={...row,txid:'b'.repeat(64)};accept=false;
  for(let i=0;i<4;i++){now+=60000;ctx.contributeHydrationHint(failed);await flush();}
  assert.equal(calls,6,"failed identity cannot exceed three total attempts");
});

test('visible summaries are queued and explicit opens upgrade the same identity, without uploading record data',async()=>{
  const calls=[], rows = [{coin:'mvc',txid:'a'.repeat(64),secret:'private'},
    {coin:'evm',txid:'b'.repeat(64),summary:{chainId:137}},
    {coin:'bsv',txid:'c'.repeat(64),draftRecord:{},raw:{secret:'draft'}}];
  const ctx=vm.createContext({canonicalCoinForRow:r=>r.coin,configBool:()=>true,TXID_RE:/^[0-9a-f]{64}$/,
    getFileProxyUrl:()=> 'https://example.invalid',AbortController,
    state:{portalRowKeys:{}},recordView:null,requestPortalRender(){},
    document:{body:{dataset:{mode:'portal'}}},window:{setTimeout:()=>1,clearTimeout:()=>{}},
    fetch:async(url,options)=>{calls.push(JSON.parse(options.body));return {ok:true,json:async()=>({status:'queued'})};}});
  vm.runInContext(hydration,ctx);
  ctx.scheduleVisibleHydrationHints(rows);
  await new Promise(resolve=>setImmediate(resolve));
  assert.deepEqual(calls,[{coin:'mvc',txid:rows[0].txid},{coin:'evm',txid:rows[1].txid,chainId:137}]);
  await ctx.contributeHydrationHint(rows[0],'open');
  await ctx.contributeHydrationHint(rows[0],'open');
  assert.deepEqual(calls[2],{coin:'mvc',txid:rows[0].txid,interest:'open'});
  assert.equal(calls.length,3);
  assert.equal(rows[0].fileProxyInterestState,'accepted');
  assert.equal(rows[0].fileProxySaveState,undefined,'queue receipt is not a cache save');
});

test('explicit interest falls back to the legacy FileProxy identity API when necessary',async()=>{
  const calls=[], row={coin:'bsv',txid:'c'.repeat(64)};
  const ctx=vm.createContext({canonicalCoinForRow:r=>r.coin,configBool:()=>true,TXID_RE:/^[0-9a-f]{64}$/,
    getFileProxyUrl:()=> 'https://example.invalid',AbortController,state:{portalRowKeys:{}},
    recordView:null,requestPortalRender(){},window:{setTimeout:()=>1,clearTimeout:()=>{}},
    fetch:async(url,options)=>{const data=JSON.parse(options.body);calls.push(data);return data.interest?{ok:false,status:400}:{ok:true,json:async()=>({status:'known'})};}});
  vm.runInContext(hydration,ctx);
  await ctx.contributeHydrationHint(row,'open');
  assert.deepEqual(calls,[{coin:'bsv',txid:row.txid,interest:'open'},{coin:'bsv',txid:row.txid}]);
  assert.equal(row.fileProxyInterestState,'accepted');
});

test('opening a truncated archive submits a distinct identity-only inspection hint and falls back to open on older FileProxy',async()=>{
  const calls=[], txid='d'.repeat(64), row={coin:'bsv',txid,raw:{vout:[{n:0,scriptPubKey:{isTruncated:true,hex:'6a'}}],secret:'never uploaded'}};
  const ctx=vm.createContext({canonicalCoinForRow:r=>r.coin,configBool:()=>true,TXID_RE:/^[0-9a-f]{64}$/,
    portalRowCacheFor:()=>({}),getFileProxyUrl:()=> 'https://example.invalid',AbortController,
    state:{portalRowKeys:{}},recordView:null,requestPortalRender(){},window:{setTimeout:()=>1,clearTimeout:()=>{}},
    fetch:async(url,options)=>{const body=JSON.parse(options.body);calls.push(body);return body.interest==='inspect'?{ok:false,status:400}:{ok:true,json:async()=>({status:'queued'})};}});
  vm.runInContext(transform,ctx);
  vm.runInContext(hydration,ctx);
  await ctx.contributeHydrationHint({coin:'bsv',txid},'open');
  await ctx.contributeHydrationHint(row,'open');
  await ctx.contributeHydrationHint(row,'open');
  assert.deepEqual(calls,[{coin:'bsv',txid,interest:'open'},{coin:'bsv',txid,interest:'inspect'},{coin:'bsv',txid,interest:'open'}]);
  assert.equal(row.fileProxyInterestState,'legacy hint accepted; repair unconfirmed');
});
