// Real BSV image regression. Node is used only as an offline test/maintenance
// runner; serialization and decoding are the shared vanilla browser library.
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {webcrypto,createHash} from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.crypto ??= webcrypto;
const {encodeTransaction,decodeTransaction}=require('../js/chisel.utxo.wire.js');
const id='82630acc3c5d284ba07520a6dad3d749be32c67acee2ea308c438614c509837c';
const relative='data/transactions/bsv/2026/82/'+id;
const [root,...args]=process.argv.slice(2);
if(!root||args.some((v,i)=>v!=='--preserve'&&v!=='--hex'&&args[i-1]!=='--hex')||args.includes('--hex')&&!args[args.indexOf('--hex')+1])throw Error('Usage: node tools/test_bsv_when_moon.mjs ../chisel_2026 [--hex raw.hex] [--preserve]');
const source=resolve(root,relative+'.json'), destination=resolve(root,relative+'.tx');
const original=JSON.parse(await readFile(source,'utf8'));
assert.equal(original.txid,id);
assert.equal(original.blockheight,976662);
assert.equal(original.size,247767);
assert.equal(original.vout[1].scriptPubKey.isTruncated,true);
await assert.rejects(encodeTransaction(original,'bsv'),/truncated/i);
let bytes, existing=false;
try{bytes=await readFile(destination);existing=true;}catch(e){if(e.code!=='ENOENT')throw e;}
if(!existing){
  let text;
  if(args.includes('--hex'))text=await readFile(args[args.indexOf('--hex')+1],'utf8');
  else{
    const url='https://api.whatsonchain.com/v1/bsv/main/tx/'+id+'/hex';
    const response=await fetch(url,{signal:AbortSignal.timeout(60000)});
    if(!response.ok)throw Error('Raw transaction HTTP '+response.status+'; retry or provide --hex');
    text=await response.text();
  }
  let h=text.trim();if(h.startsWith('"'))h=JSON.parse(h);
  if(typeof h!=='string'||h.length!==original.size*2||!/^[a-f0-9]+$/i.test(h))throw Error('Raw transaction is not complete canonical hex');
  bytes=Buffer.from(h,'hex');
}
const decoded=await decodeTransaction(Uint8Array.from(bytes),'bsv');
assert.equal(decoded.txid,id);
assert.equal(decoded.size,original.size);
assert.equal(decoded.version,original.version);
assert.equal(decoded.locktime,original.locktime);
assert.equal(decoded.vin.length,original.vin.length);
assert.equal(decoded.vout.length,original.vout.length);
for(const [i,v] of decoded.vout.entries()){
  const archived=original.vout[i].scriptPubKey, full=v.scriptPubKey.hex;
  if(archived.isTruncated)assert.ok(full.startsWith(archived.hex),'Archived prefix must match full output');
  else assert.equal(full,archived.hex);
}
assert.deepEqual(Buffer.from(await encodeTransaction(decoded,'bsv')),bytes);
// Extract the PNG from script push boundaries, never from a magic-byte scan.
function pushes(script){
  const result=[];let i=0;
  assert.equal(script[i++],0);assert.equal(script[i++],0x6a);
  while(i<script.length){
    const op=script[i++];let n;
    if(op<=75)n=op;
    else if(op===76){n=script.readUInt8(i);i+=1;}
    else if(op===77){n=script.readUInt16LE(i);i+=2;}
    else if(op===78){n=script.readUInt32LE(i);i+=4;}
    else throw Error('Unexpected opcode in image script');
    if(n>script.length-i)throw Error('Truncated push');
    result.push(script.subarray(i,i+n));i+=n;
  }
  return result;
}
const pngSignature=Buffer.from('89504e470d0a1a0a','hex');
const images=pushes(Buffer.from(decoded.vout[1].scriptPubKey.hex,'hex')).filter(b=>b.subarray(0,8).equals(pngSignature));
assert.equal(images.length,1);
const png=images[0];
assert.equal(png.length,247193);
assert.equal(png.toString('ascii',12,16),'IHDR');
assert.equal(png.readUInt32BE(16),500);assert.equal(png.readUInt32BE(20),414);
// Validate chunk boundaries and CRC, including the final IEND.
function crc32(b){let c=0xffffffff;for(const x of b){c^=x;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
let offset=8,ended=false;
while(offset<png.length){
  if(png.length-offset<12)throw Error('Truncated PNG chunk');
  const size=png.readUInt32BE(offset),end=offset+12+size;
  if(end>png.length)throw Error('PNG chunk exceeds payload');
  const type=png.toString('ascii',offset+4,offset+8);
  assert.equal(crc32(png.subarray(offset+4,end-4)),png.readUInt32BE(end-4),'PNG CRC '+type);
  offset=end;
  if(type==='IEND'){assert.equal(size,0);ended=true;break;}
}
assert.ok(ended&&offset===png.length,'Complete PNG required');
console.log('Verified BSV TXID:',id);
console.log('Complete transaction:',bytes.length,'bytes; PNG:',png.length,'bytes, 500x414');
console.log('PNG SHA-256:',createHash('sha256').update(png).digest('hex'));
if(args.includes('--preserve')&&!existing){await writeFile(destination,bytes,{flag:'wx'});console.log('Preserved:',destination);}
else if(existing)console.log('Existing binary custody verified:',destination);
else console.log('Verification only; no files changed.');
