import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import vm from 'node:vm';

const sources = await Promise.all(['js/chisel.bsv.media.js','js/chisel.portal.payload.js','js/chisel.transform.js']
  .map(p=>readFile(new URL('../'+p,import.meta.url),'utf8')));
const context = vm.createContext({window:{},TextDecoder,TextEncoder,URL});
for(const source of sources) vm.runInContext(source,context);
const api = context.window.CHISEL_TRANSFORM;
const id = 'a'.repeat(64);
function push(hex){const n=hex.length/2; if(n<=75)return n.toString(16).padStart(2,'0')+hex; if(n<=255)return '4c'+n.toString(16).padStart(2,'0')+hex; if(n<=65535)return '4d'+(n&255).toString(16).padStart(2,'0')+(n>>8).toString(16).padStart(2,'0')+hex; throw Error('fixture too large');}
function tx(script){return {txid:id,vout:[{n:0,scriptPubKey:{hex:script}}]};}
function str(text){return Buffer.from(text).toString('hex');}

test('shared parser uses real OP_RETURN bytes; Node and browser agree',()=>{
  const raw=tx('006a'+push(str('--- title: Hello\n  a: b')));
  const result=api.classifyRecord(raw,'bsv');
  assert.equal(result.kind,'yaml');
  assert.equal(result.text,'--- title: Hello\n  a: b');
  const run=spawnSync(process.execPath,[new URL('../tools/chisel-transform-runner.cjs',import.meta.url).pathname,'bsv'],
    {input:JSON.stringify(raw),encoding:'utf8'});
  assert.equal(run.status,0,run.stderr);
  assert.deepEqual(JSON.parse(run.stdout),JSON.parse(JSON.stringify(result)));
});
test('thumbnail candidate comes from the BSV media parser',()=>{
  const raw=tx('6a'+push('ffd8ff010203'));
  const result=api.classifyRecord(raw,'bsv');
  assert.equal(result.kind,'image');
  assert.equal(result.thumbnailCandidate.mime,'image/jpeg');
  assert.equal(result.thumbnailCandidate.output,0);
  assert.equal(result.thumbnailCandidate.complete,true);
  assert.equal(api.thumbnailFile(raw).data.length,6);
  assert.equal(api.thumbnailSize(1000,500).width,208);
  assert.equal(api.thumbnailSize(1000,500).height,104);
  assert.equal(api.thumbnailSize(0,500),null);
  assert.equal(api.isRaster({mime:'image/png',bytes:100,encrypted:true}),false);
  assert.equal(api.isRaster({mime:'image/png',bytes:33554433}),false);
});
test('Bitcom text uses actual payload rather than protocol fields',()=>{
  const raw=tx('6a'+push(str('19HxigV4QyBv3tHpQVcUEQyq1pzZVdoAut'))+
    push(str('{"message":"hello"}'))+push(str('application/json')));
  const result=api.classifyRecord(raw,'bsv');
  assert.equal(result.kind,'json');
  assert.equal(result.text,'{"message":"hello"}');
  assert.equal(result.messages.length,1);
  assert.equal(api.classifyRecord(raw,'litecoin').text,result.text);
  assert.throws(()=>api.classifyRecord(raw,'unsupported-chain'));
});

test('partial UTF-8 text keeps its valid prefix and does not affect the next file',()=>{
  const mock = context.window.CHISEL_BSV_MEDIA;
  const original = mock.files;
  try {
    const first = {output:0,part:1,mime:'text/plain',bytes:9,complete:false,
      data:new Uint8Array([72,105,32,0xe2,0x82])};
    const second = {output:1,part:1,mime:'text/plain',bytes:2,complete:true,
      data:new Uint8Array([79,75])};
    mock.files=()=>[first,second];
    const result=api.classifyRecord({txid:id,vout:[]},'bsv');
    assert.equal(result.messages[0].text,'Hi ');
    assert.equal(result.messages[0].complete,false);
    assert.equal(result.messages[1].text,'OK');
  } finally {mock.files=original;}
});

 test('MVC MetaID public payload uses shared decoder and Node parity',()=>{
  const fields=['metaid','create','/info/avatar','0','1.0','image/png;binary'];
  const raw=tx('006a'+fields.map(s=>push(str(s))).join('')+push('89504e470d0a1a0a00000000'));
  const result=api.classifyRecord(raw,'mvc');
  assert.equal(result.kind,'image');assert.equal(result.files[0].name,'/info/avatar');
  assert.equal(api.thumbnailFile(raw,'mvc').data.length,12);
  const run=spawnSync(process.execPath,[new URL('../tools/chisel-transform-runner.cjs',import.meta.url).pathname,'mvc'],{input:JSON.stringify(raw),encoding:'utf8'});
  assert.equal(run.status,0,run.stderr);assert.deepEqual(JSON.parse(run.stdout),JSON.parse(JSON.stringify(result)));
  const textRaw=tx('006a'+['metaid','create','/protocols/test','0','1.0','text/plain','hello'].map(s=>push(str(s))).join(''));
  assert.equal(api.classifyRecord(textRaw,'mvc').text,'hello');
  const encrypted=tx('006a'+['metaid','create','/protocols/test','1','1.0','text/plain','secret'].map(s=>push(str(s))).join(''));
  assert.equal(api.classifyRecord(encrypted,'mvc').text,'');
});

test('MVC MetaID 1.0.0 recognizes JSON and JPEG without accepting unknown or encrypted versions',()=>{
  function envelope(version,encryption,mime,payload,path){
    return tx('006a'+['metaid','create',path,encryption,version,mime].map(s=>push(str(s))).join('')+push(payload));
  }
  const json='{"content":"5"}';
  for(const version of ['1.0','1.0.0']){
    const post=envelope(version,'0','application/json',str(json),'/protocols/simplebuzz');
    const parsed=api.classifyRecord(post,'mvc');
    assert.equal(parsed.kind,'json');
    assert.equal(parsed.text,json);
    const jpeg=envelope(version,'0','image/jpeg;binary','ffd8ff010203','/file');
    assert.equal(api.classifyRecord(jpeg,'mvc').kind,'image');
    assert.equal(api.thumbnailFile(jpeg,'mvc').data.length,6);
  }
  assert.equal(api.classifyRecord(envelope('2.0','0','application/json',str(json),'/protocols/simplebuzz'),'mvc').kind,'unknown');
  assert.equal(api.classifyRecord(envelope('1.0.0','1','application/json',str(json),'/protocols/simplebuzz'),'mvc').kind,'unknown');
});

test('observed MVC SimpleNote 1.0.1 envelope preserves native JSON and version',()=>{
 const value={title:'批读',contentType:'text/markdown',content:'## Evidence\n\nTest',encryption:'0'};
 const raw=tx('006a'+['metaid','create','/protocols/simplenote','0','1.0.1','application/json',JSON.stringify(value)].map(s=>push(str(s))).join(''));
 const result=api.classifyRecord(raw,'mvc');
 assert.equal(result.files[0].name,'/protocols/simplenote');
 assert.equal(result.files[0].version,'1.0.1');
 assert.equal(result.text,JSON.stringify(value));
 assert.equal(result.kind,'json');
});

 test('Bitcom B and MetaID recognition is independent of ledger',()=>{
  const raw=tx('006a'+push(str('19HxigV4QyBv3tHpQVcUEQyq1pzZVdoAut'))+push(str('hello from Bitcom'))+push(str('text/plain')));
  for(const coin of ['mvc','bsv']){
    const result=api.classifyRecord(raw,coin);
    assert.equal(result.text,'hello from Bitcom');
    assert.equal(result.files[0].protocol,'B');
    const meta=tx('006a'+['metaid','create','/test','0','1.0','text/plain','hello'].map(s=>push(str(s))).join(''));
    assert.equal(api.classifyRecord(meta,coin).text,'hello');
    const encrypted=tx('006a'+['metaid','create','/test','1','1.0','text/plain','secret'].map(s=>push(str(s))).join(''));
    assert.equal(api.classifyRecord(encrypted,coin).text,'');
  }
});
