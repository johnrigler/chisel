import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {webcrypto,createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const ctx=vm.createContext({URL,URLSearchParams,Blob,Response,crypto:webcrypto,AbortController,setTimeout,clearTimeout});
vm.runInContext(readFileSync(new URL('../js/chisel.vocaroo.js',import.meta.url),'utf8'),ctx);
const a=ctx.CHISEL_VOCAROO,id='1bBXSoSaOpv8';
test('recognize only exact public HTTPS recording URLs and canonical media endpoint',()=>{
  assert.equal(a.recording('https://voca.ro/'+id),id);
  assert.equal(a.recording('https://vocaroo.com/'+id+'?a=b'),id);
  for(const u of ['https://voca.ro.bad.test/'+id,'https://bad.test/?vocaroo.com/'+id,'https://evil@vocaroo.com/'+id,'http://voca.ro/'+id,'https://vocaroo.com:4431/'+id,'https://vocaroo.com/a/'+id]) assert.equal(a.recording(u),'');
  assert.equal(a.media(id),'https://media.vocaroo.com/mp3/'+id);
  assert.deepEqual(Array.from(a.fromLinks(['https://voca.ro/'+id,'https://vocaroo.com/'+id])),[id]);
  assert.equal(a.media('../x'),'');
});
test('a reader URL preserves an optional Bitcoin reference without executing it',()=>{
  const url=new URL(a.readerUrl(id,'https://johnrigler.github.io/chisel/index.html','a'.repeat(64)));
  assert.equal(url.pathname,'/chisel/vocaroo.html');
  assert.equal(new URLSearchParams(url.hash.slice(1)).get('tx'),'a'.repeat(64));
});
test('MP3 header check rejects text and HTML responses',()=>{
  assert.equal(a.mp3Header([73,68,51,0]),true);
  assert.equal(a.mp3Header([255,251,144,0]),true);
  assert.equal(a.mp3Header([60,104,116,109]),false);
});

const bytes=Buffer.from('ID3synthetic fixture header, not audio');
const expected=createHash('sha256').update(bytes).digest('hex');
const blob=new Blob([bytes],{type:'audio/mpeg'});
test('checksum identifies exact supplied bytes rather than Vocaroo ID',async()=>{
  assert.equal(await a.hashBlob(blob),expected);
  const r=await a.receiptFor(id,blob,'a'.repeat(64));
  assert.equal(r.sha256,expected);assert.equal(r.sourceId,id);assert.equal(r.bytes,bytes.length);
  const other=await a.receiptFor('DifferentID12',blob,null);
  assert.equal(other.sha256,r.sha256);assert.notEqual(other.sourceId,r.sourceId);
  await assert.rejects(()=>a.hashBlob(new Blob(['not mp3'])));
});
test('private upload requires token and validates server receipt',async()=>{
  const calls=[];
  ctx.fetch=async(url,options)=>{
    calls.push([url,options]);
    return Response.json({ok:true,status:'preserved',receipt:{sha256:expected,bytes:bytes.length,sourceId:id}});
  };
  await assert.rejects(()=>a.backup(id,blob,null,''),/token/);assert.equal(calls.length,0);
  const r=await a.backup(id,blob,'a'.repeat(64),'fixture-token');
  assert.equal(r.sha256,expected);
  const [url,o]=calls[0];assert.equal(url,'https://rigler.org/fileproxy/v1/media-vault');
  assert.equal(o.headers['X-Media-SHA256'],expected);
  assert.equal(o.headers.Authorization,'Bearer fixture-token');
  assert.equal(o.redirect,'error');assert.equal(o.credentials,'omit');assert.equal(o.cache,'no-store');
  ctx.fetch=async()=>Response.json({ok:true,status:'preserved',receipt:{sha256:'0'.repeat(64),bytes:bytes.length,sourceId:id}});
  await assert.rejects(()=>a.backup(id,blob,null,'fixture-token'),/did not confirm/);
});
test('restore verifies bytes and refuses changed content',async()=>{
  ctx.fetch=async(url,options)=>{
    assert.equal(url,'https://rigler.org/fileproxy/v1/media-vault/read');
    assert.equal(JSON.parse(options.body).sha256,expected);
    return new Response(blob,{headers:{'Content-Type':'audio/mpeg'}});
  };
  assert.equal(await a.hashBlob(await a.restore(expected,'fixture-token')),expected);
  ctx.fetch=async()=>new Response(new Blob(['ID3different bytes']),{headers:{'Content-Type':'audio/mpeg'}});
  await assert.rejects(()=>a.restore(expected,'fixture-token'),/SHA-256/);
});
