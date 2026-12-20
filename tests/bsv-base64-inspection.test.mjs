import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';

const ctx=vm.createContext({TextDecoder,TextEncoder,URL});
for(const p of ['js/chisel.bsv.media.js','js/chisel.portal.payload.js','js/chisel.transform.js'])
  vm.runInContext(await readFile(new URL('../'+p,import.meta.url),'utf8'),ctx);
const api=ctx.CHISEL_BSV_MEDIA, transform=ctx.CHISEL_TRANSFORM;
const txid='a'.repeat(64);
const jpeg=Buffer.from('ffd8ffe000104a46494600010100000100010000ffd9','hex');
const text='data:image/jpeg;base64,'+jpeg.toString('base64');
function record(str,available=str.length,n=0){
  const body=Buffer.from(str),head=Buffer.alloc(3);
  head[0]=77;head.writeUInt16LE(body.length,1);
  return {txid,vout:[{n,scriptPubKey:{hex:Buffer.concat([Buffer.from([106]),head,body.subarray(0,available)]).toString('hex'),
    isTruncated:available<body.length}}]};
}
const fetchFull=raw=>async()=>({ok:true,text:async()=>raw.vout[0].scriptPubKey.hex});

test('native data URI is decoded into exact raster bytes, not an ASCII blob',()=>{
  const [file]=api.files(record(text));
  assert.equal(file.protocol,'base64-image');
  assert.equal(file.mime,'image/jpeg');
  assert.equal(file.complete,true);
  assert.equal(file.bytes,jpeg.length);
  assert.equal(file.wireBytes,Buffer.byteLength(text));
  assert.deepEqual(Buffer.from(file.data),jpeg);
  const summary=transform.classifyRecord(record(text),'bsv');
  assert.equal(summary.kind,'image');
  assert.equal(summary.thumbnailCandidate.mime,'image/jpeg');
  assert.equal(summary.thumbnailCandidate.complete,true);
  assert.equal(summary.files[0].wireData,undefined);
  assert.equal(summary.files[0].data,undefined);
  assert.equal(summary.archiveInspection.state,'no-truncation-detected');
});
test('partial Base64 URI has valid prefix, estimated decoded bytes, and inspectable repair flag',async()=>{
  const raw=record(text,text.length-5),[partial]=api.files(raw);
  assert.equal(partial.complete,false);
  assert.equal(partial.bytesEstimated,true);
  assert.ok(partial.data.length<jpeg.length);
  assert.equal(transform.classifyRecord(raw,'bsv').archiveInspection.state,'repair-needed');
  assert.equal(transform.inspectArchive(raw).issues[0].output,0);
  const full=await api.loadFile('bsv',txid,partial,fetchFull(record(text)));
  assert.equal(full.complete,true);
  assert.deepEqual(Buffer.from(full.data),jpeg);
  assert.equal(full.bytesEstimated,false);
  assert.equal(full.bytes,jpeg.length);
});
test('recovery compares original encoded prefix and push size; different URI rejected',async()=>{
  const [partial]=api.files(record(text,text.length-5));
  const changed=record(text.replace('jpeg','JPEG'));
  await assert.rejects(api.loadFile('bsv',txid,partial,fetchFull(changed)),/wire preview/);
  await assert.rejects(api.loadFile('bsv',txid,partial,fetchFull(record(text+' '))),/wire preview/);
});
test('bare Base64 recognized; declared MIME mismatch, arbitrary text, and malformed Base64 rejected',()=>{
  assert.equal(api.files(record(jpeg.toString('base64')))[0].mime,'image/jpeg');
  for (const invalid of [text.replace('jpeg','png'),text+'!',text+'=', 'ordinary OP_RETURN text','data:image/svg+xml;base64,PHN2Zz4='])
    assert.equal(api.files(record(invalid)).length,0,invalid);
});
test('inspection flags apply independently of the decoder and record-page opening contributes them',async()=>{
  const generic=record('this is not an image',8,7);
  assert.equal(api.files(generic).length,0);
  assert.equal(transform.inspectArchive(generic).state,'repair-needed');
  assert.equal(transform.inspectArchive(generic).issues[0].output,7);
  const portal=await readFile(new URL('../js/chisel.portal.js',import.meta.url),'utf8');
  assert.match(portal,/interest:inspect\?"inspect":"open"/);
  assert.match(portal,/ARCHIVE REPAIR NEEDED/);
  assert.match(portal,/galleryNativeImage\(row,true\)/);
});
