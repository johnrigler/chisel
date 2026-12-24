import test from 'node:test';
import assert from 'node:assert/strict';
import '../js/chisel.archive.v2.js';
const {parse,fileOf,claimedIdentity,recordLinks}=globalThis.CHISEL_ARCHIVE_V2;
const txid='a'.repeat(64);
test('root-fragment routing and canonical physical format',()=>{
  assert.deepEqual(parse(''),{});
  assert.deepEqual(parse('#evm/137'),{network:'evm/137'});
  assert.equal(fileOf(parse('#xec/999/'+txid),3),'xec/0/999/'+txid+'.tx');
  assert.equal(fileOf(parse('#xec/1000/'+txid),2),'xec/1/1000/'+txid+'.json');
  assert.equal(fileOf(parse('#evm/137/1000/'+txid),2),'evm/137/1/1000/'+txid+'.json');
  for(const p of ['#ecash/1/'+txid,'#xec//1','#xec/01','#xec/../1','#evm/0/99','#evm/01/99','#xec/1/'+txid.toUpperCase(),'#xec/9007199254740992','#xec/1/'+txid+'/extra'])assert.equal(parse(p),null,p);
  assert.equal(fileOf(parse('#xec/1/'+txid),0),null);
});

test('cold root viewer loads a real native payload from its catalog, not FileProxy',async()=>{
  const {readFileSync}=await import('node:fs');
  const {runInNewContext}=await import('node:vm');
  const {createHash,webcrypto}=await import('node:crypto');
  const hash=b=>createHash('sha256').update(b).digest();
  const script=Buffer.from('6a0643484953454c','hex');
  const raw=Buffer.concat([Buffer.from('0100000001'+'00'.repeat(32)+'ffffffff0100ffffffff01'+'00'.repeat(8),'hex'),Buffer.from([script.length]),script,Buffer.alloc(4)]);
  const id=hash(hash(raw)).reverse().toString('hex');
  const nodes={};
  const make=()=>({children:[],textContent:'',append(x){this.children.push(x);},replaceChildren(){this.children=[];}});
  for(const n of ['archive-source','archive-nav','archive-status','archive-record','archive-preview'])nodes[n]=make();
  nodes['archive-source'].textContent=JSON.stringify({rawBase:'./'});
  const requested=[];
  const context={crypto:webcrypto,Uint8Array,ArrayBuffer,DataView,TextDecoder,TextEncoder,URL,URLSearchParams,AbortController,
    location:new URL('http://localhost/#xec/1000/'+id), addEventListener(){},
    document:{getElementById:n=>nodes[n],createElement:make},
    async fetch(url){
      requested.push(url);
      if(url==='data/index/archive-v2/xec/1/1000.json')return new Response(JSON.stringify({[id]:1}));
      if(url==='http://localhost/xec/1/1000/'+id+'.tx')return new Response(raw);
      throw Error('Unexpected path: '+url);
    }};
  const read=n=>readFileSync(new URL('../js/'+n,import.meta.url),'utf8');
  for(const n of ['chisel.content-guard.js','chisel.utxo.wire.js','chisel.bsv.media.js','chisel.portal.payload.js','chisel.transform.js','chisel.archive.v2.js'])runInNewContext(read(n),context);
  for(let attempt=0;attempt<30&&!nodes['archive-record'].children.length;attempt++)await new Promise(r=>setTimeout(r,5));
  assert.match(nodes['archive-status'].textContent,/Transaction ID verified/);
  assert.match(nodes['archive-record'].children[0].children[1].textContent, new RegExp(id));
  assert.match(nodes['archive-preview'].children[0].textContent,/CHISEL/);
  assert.deepEqual(requested,['data/index/archive-v2/xec/1/1000.json','http://localhost/xec/1/1000/'+id+'.tx']);
});


test('archive JSON identity and EVM chain must match the exact route',()=>{
  const route=parse('#evm/137/1000/'+txid);
  assert.equal(claimedIdentity({tx:{hash:'0x'+txid,chainId:137}},route),true);
  assert.equal(claimedIdentity({tx:{hash:'0x'+txid,chainId:1}},route),false);
  assert.equal(claimedIdentity({txid:'b'.repeat(64)},route),false);
  assert.equal(claimedIdentity({},route),false);
  assert.deepEqual(recordLinks([{text:'https://youtu.be/3KBjOJaS_6g\n javascript:alert(1) https://user:pw@example.org/private'}]),['https://youtu.be/3KBjOJaS_6g']);
});


test('withdrawn record does not fetch raw archive bytes', async()=>{
  const {readFileSync}=await import('node:fs');
  const {runInNewContext}=await import('node:vm');
  const make=()=>({children:[],textContent:'',append(x){this.children.push(x);},replaceChildren(){this.children=[];}});
  const nodes=Object.fromEntries(['archive-source','archive-nav','archive-status','archive-record','archive-preview'].map(n=>[n,make()]));
  nodes['archive-source'].textContent=JSON.stringify({rawBase:'./'});
  const calls=[];
  const context={Uint8Array,TextDecoder,URL,URLSearchParams,AbortController,location:new URL('https://example.test/#bsv/1000/'+txid),addEventListener(){},
    document:{getElementById:n=>nodes[n],createElement:make},
    CHISEL_CONTENT_GUARD:{requireAvailable:async()=>{throw Error('Content unavailable.');}},
    async fetch(url){calls.push(url);return new Response(JSON.stringify({[txid]:1}));}};
  runInNewContext(readFileSync(new URL('../js/chisel.archive.v2.js',import.meta.url),'utf8'),context);
  for(let i=0;i<20&&!nodes['archive-status'].textContent.includes('unavailable');i++)await new Promise(r=>setTimeout(r,5));
  assert.equal(nodes['archive-status'].textContent,'Content unavailable.');
  assert.deepEqual(calls,['data/index/archive-v2/bsv/1/1000.json']);
});

test('block cards prioritize categorized records and reject stale metadata',()=>{
  const {blockCards}=globalThis.CHISEL_ARCHIVE_V2;
  const b='b'.repeat(64),c='c'.repeat(64),rev='d'.repeat(40);
  const catalog={revision:rev,records:{[txid]:{kind:'text',title:'Memory',text:'你好'},[b]:{kind:'image'}}};
  const rows=blockCards([txid,b,c],catalog,rev);
  assert.deepEqual(rows.map(x=>x.kind),['image','text','generic']);
  assert.equal(rows[1].text,'你好');
  assert.equal(blockCards([txid],catalog,'e'.repeat(40))[0].kind,'generic');
});

test('block page renders adjacent metadata, excludes withdrawn, and reloads on a new revision',async()=>{
  const {readFileSync}=await import('node:fs');
  const {runInNewContext}=await import('node:vm');
  const make=()=>({children:[],textContent:'',attrs:{},append(x){this.children.push(x);},replaceChildren(){this.children=[];},setAttribute(k,v){this.attrs[k]=v;}});
  const nodes=Object.fromEntries(['archive-source','archive-nav','archive-status','archive-record','archive-preview'].map(n=>[n,make()]));
  const b='b'.repeat(64),c='c'.repeat(64),rev='d'.repeat(40);
  nodes['archive-source'].textContent=JSON.stringify({rawBase:'https://raw.githubusercontent.com/johnrigler/chisel_2026/'+rev+'/',revision:rev});
  const calls=[],events={};let reloads=0;
  const location={hash:'#bsv/1000',href:'https://example.test/#bsv/1000',reload(){reloads++;}};
  const context={Uint8Array,TextDecoder,URL,URLSearchParams,AbortController,location,
    addEventListener(n,f){events[n]=f;},setInterval(){},
    document:{visibilityState:'visible',getElementById:n=>nodes[n],createElement:make,addEventListener(n,f){events[n]=f;}},
    CHISEL_CONTENT_GUARD:{available:async(id)=>id!==c},
    async fetch(url){calls.push(url);
      if(url.endsWith('revision.json'))return new Response(JSON.stringify({revision:'e'.repeat(40)}));
      if(url.endsWith('.summary.json'))return new Response(JSON.stringify({revision:rev,records:{[txid]:{kind:'text',title:'Memory',text:'<script>safe text</script>'},[c]:{kind:'image'}}}));
      return new Response(JSON.stringify({[txid]:1,[b]:1,[c]:1}));
    }};
  runInNewContext(readFileSync(new URL('../js/chisel.archive.v2.js',import.meta.url),'utf8'),context);
  for(let i=0;i<30&&!nodes['archive-record'].children.length;i++)await new Promise(r=>setTimeout(r,5));
  assert.match(nodes['archive-preview'].children[0].textContent,/2 archived · 1 categorized · 1 generic/);
  const card=nodes['archive-record'].children[0].children[0];
  assert.equal(card.children[2].textContent,'<script>safe text</script>');
  assert.equal(nodes['archive-record'].children[1].children[1].children.length,1);
  assert.deepEqual(calls,['data/index/archive-v2/bsv/1/1000.json','data/index/archive-v2/bsv/1/1000.summary.json']);
  await events.visibilitychange();
  assert.equal(reloads,1);
});
