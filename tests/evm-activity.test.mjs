import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const contract='0x'+'c'.repeat(40),signer='0x'+'a'.repeat(40),other='0x'+'b'.repeat(40),pool='0x'+'d'.repeat(40),hash='0x'+'1'.repeat(64),hash2='0x'+'2'.repeat(64);
const address=hash=>({hash,is_contract:false}),word=n=>BigInt(n).toString(16).padStart(64,'0');
const tx=(over={})=>({hash,from:address(signer),to:address(contract),status:'ok',result:'success',block_number:42,timestamp:'2026-12-19T12:00:00Z',raw_input:'0xa9059cbb'+other.slice(2).padStart(64,'0')+word(7),...over});
const event=(from,to,over={})=>({transaction_hash:hash,from:address(from),to:address(to),token:{address_hash:contract,type:'ERC-20'},total:{value:'7'},log_index:1,...over});
function api(fetch){
  const ctx=vm.createContext({fetch,URL,URLSearchParams,AbortController,setTimeout,clearTimeout,TextDecoder});
  vm.runInContext(read('js/chisel.evm.holdings.js'),ctx);
  vm.runInContext(read('js/chisel.evm.activity.js'),ctx);
  return ctx.CHISEL_EVM_ACTIVITY;
}
test('successful direct calls distinguish transfers, approval, and revocation',()=>{
  const a=api();
  assert.equal(a.directEvidence(tx(),contract).account,signer);
  assert.equal(a.directEvidence(tx(),contract).kind,'Transfer call');
  assert.equal(a.directEvidence(tx({raw_input:'0x095ea7b3'+other.slice(2).padStart(64,'0')+word(7)}),contract).kind,'Approval call');
  assert.equal(a.directEvidence(tx({raw_input:'0x095ea7b3'+other.slice(2).padStart(64,'0')+word(0)}),contract).kind,'Revoke / zero approval');
  assert.equal(a.directEvidence(tx({to:address(pool)}),contract),null);
  assert.equal(a.directEvidence(tx({status:'error'}),contract),null);
  assert.equal(a.directEvidence(tx({from:{hash:signer,is_contract:true}}),contract),null);
  assert.ok(a.directEvidence(tx({from:{hash:signer,is_contract:true,proxy_type:'eip7702'}}),contract));
});
test('transfer events require the confirmed transaction signer, never unsolicited recipients or third-party debit',()=>{
  const a=api(),routed=tx({to:address(pool)});
  assert.equal(a.transferEvidence(routed,[event(other,pool)],contract),null);
  assert.equal(a.transferEvidence(routed,[event(other,signer)],contract).kind,'Received in signed transaction');
  assert.equal(a.transferEvidence(routed,[event(signer,pool)],contract).kind,'Sent in signed transaction');
  assert.equal(a.transferEvidence(routed,[event(signer,other,{total:{value:'0'}})],contract),null);
  assert.equal(a.transferEvidence(routed,[event(other,pool,{total:{value:'0'}})],contract),null);
  assert.equal(a.transferEvidence(routed,[event(signer,other,{token:{address_hash:pool,type:'ERC-20'}})],contract),null);
  assert.equal(a.transferEvidence(tx({status:'error'}),[event(signer,other)],contract),null);
});
test('direct and event evidence count one transaction; current holder read is chain-specific',async()=>{
  const requested=[];
  const a=api(async(url,opts)=>{
    requested.push([url,opts]);
    const body=opts.body&&JSON.parse(opts.body);
    if(Array.isArray(body))return new Response(JSON.stringify(body.map(r=>({id:r.id,result:'0x'+word(123)}))));
    if(body)return new Response(JSON.stringify({id:1,result:'0x89'}));
    if(url.includes('/transactions?'))return new Response(JSON.stringify({items:[tx()],next_page_params:null}));
    if(url.endsWith('/transfers'))return new Response(JSON.stringify({items:[event(signer,other),event(other,signer,{transaction_hash:hash2,log_index:0})],next_page_params:null}));
    if(url.endsWith('/transactions/'+hash2))return new Response(JSON.stringify(tx({hash:hash2,from:address(other),to:address(pool)})));
    return new Response(JSON.stringify({address_hash:contract,type:'ERC-20',decimals:'18',name:'FTW',holders_count:'500'}));
  });
  const scan=a.createScan(137,contract);
  const result=await scan.load(new AbortController().signal);
  assert.equal(result.rows.length,2);
  const one=result.rows.find(r=>r.account===signer);
  assert.equal(one.evidence.size,1);
  assert.equal(one.evidence.get(hash).kinds.size,2);
  assert.equal(one.balance,'123');
  assert.equal(result.more,false);
  assert.ok(requested.every(([url,opts])=>url.includes('polygon')&&opts.credentials==='omit'));
});
test('wrong RPC network is not mistaken for zero balance; pagination is separate and bounded',async()=>{
  const requested=[];
  const a=api(async(url,opts)=>{
    requested.push(url);
    if(opts.body)return new Response(JSON.stringify({id:1,result:'0x89'}));
    if(url.includes('/transactions?'))return new Response(JSON.stringify({items:[tx()],next_page_params:url.includes('index=1')?null:{index:1,filter:'to'}}));
    if(url.includes('/transfers'))return new Response(JSON.stringify({items:[],next_page_params:null}));
    return new Response(JSON.stringify({address_hash:contract,type:'ERC-20'}));
  });
  const scan=a.createScan(1,contract),signal=new AbortController().signal;
  const first=await scan.load(signal);
  assert.equal(first.rows[0].balance,null);
  assert.equal(first.more,true);
  const second=await scan.load(signal);
  assert.equal(second.rows.length,1);assert.equal(second.calls,1);assert.equal(second.more,false);
  assert.ok(requested.some(url=>url.startsWith('https://eth.blockscout.com/')&&url.includes('index=1')));
  assert.ok(requested.every(url=>!url.includes('polygon')));
});
test('holdings link to internal investigation; static page uses strict read-only provider policy',()=>{
  assert.match(read('js/chisel.evm.holdings.js'),/token\.html\?chain=/);
  const html=read('token.html'),sw=read('service-worker.js');
  assert.match(html,/data-chisel-release-title="Token Investigation"/);
  assert.ok(html.indexOf('js/chisel.evm.holdings.js')<html.indexOf('js/chisel.evm.activity.js'));
  assert.match(sw,/\.\/token\.html/);
  assert.doesNotMatch(read('js/chisel.evm.activity.js'),/innerHTML|eth_send|eth_sign|requestAccounts/);
});

test('metadata stays available if activity indexes fail and invalid metadata is never cached',async()=>{
  const requested=[];
  const a=api(async(url)=>{
    requested.push(url);
    if(url.includes('/transactions?')||url.endsWith('/transfers'))throw Error('unavailable');
    return new Response(JSON.stringify({address_hash:contract,type:'ERC-20',name:'Visit example.com'}));
  });
  const scan=a.createScan(137,contract);let observed;
  await assert.rejects(scan.load(new AbortController().signal,()=>{},(meta,at)=>{observed={meta,at};}));
  assert.equal(observed.meta.name,'Visit example.com');
  assert.ok(Number.isFinite(Date.parse(observed.at)));
  const b=api(async()=>new Response(JSON.stringify({address_hash:contract,type:'ERC-721'})));
  const invalid=b.createScan(137,contract);
  for(let i=0;i<2;i++)await assert.rejects(invalid.load(new AbortController().signal,()=>{},()=>assert.fail('Invalid metadata should not render')),/Expected an ERC-20 token contract/);
});
