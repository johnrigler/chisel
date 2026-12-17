import test from 'node:test';
import assert from 'node:assert/strict';
import '../js/chisel.archive.v2.js';
const {parse,fileOf}=globalThis.CHISEL_ARCHIVE_V2;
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
  const context={crypto:webcrypto,Uint8Array,ArrayBuffer,DataView,TextDecoder,URL,AbortController,
    location:new URL('http://localhost/#xec/1000/'+id), addEventListener(){},
    document:{getElementById:n=>nodes[n],createElement:make},
    async fetch(url){
      requested.push(url);
      if(url==='data/index/archive-v2/xec/1/1000.json')return new Response(JSON.stringify({[id]:1}));
      if(url==='http://localhost/xec/1/1000/'+id+'.tx')return new Response(raw);
      throw Error('Unexpected path: '+url);
    }};
  const read=n=>readFileSync(new URL('../js/'+n,import.meta.url),'utf8');
  for(const n of ['chisel.utxo.wire.js','chisel.bsv.media.js','chisel.portal.payload.js','chisel.transform.js','chisel.archive.v2.js'])runInNewContext(read(n),context);
  for(let attempt=0;attempt<30&&!nodes['archive-record'].children.length;attempt++)await new Promise(r=>setTimeout(r,5));
  assert.match(nodes['archive-status'].textContent,/Transaction ID verified/);
  assert.match(nodes['archive-record'].children[0].textContent, new RegExp(id));
  assert.deepEqual(requested,['data/index/archive-v2/xec/1/1000.json','http://localhost/xec/1/1000/'+id+'.tx']);
});
