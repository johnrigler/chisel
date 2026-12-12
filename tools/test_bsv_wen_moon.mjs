// Real BSV image regression. Fetch complete wire bytes, never trust truncated JSON.
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {createHash,webcrypto} from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.crypto ??= webcrypto;
const {decodeTransaction,encodeTransaction}=require('../js/chisel.utxo.wire.js');
const id='82630acc3c5d284ba07520a6dad3d749be32c67acee2ea308c438614c509837c';
const [archive,mode]=process.argv.slice(2);
if(!archive || (mode!==undefined&&mode!=='--write'))throw Error('Usage: node tools/test_bsv_wen_moon.mjs ../chisel_2026 [--write]');
const originalPath=join(archive,'data/transactions/bsv/2026/82',id+'.json');
const dest=join(archive,'data/transactions/bsv/976662/82',id+'.tx');
const original=JSON.parse(await readFile(originalPath,'utf8'));
assert.equal(original.txid,id);
assert.equal(original.blockheight,976662);
assert.equal(original.vout[1].scriptPubKey.isTruncated,true);
let raw;
try { raw=await readFile(dest); }
catch(err){
  if(err.code!=='ENOENT')throw err;
  const response=await fetch('https://api.whatsonchain.com/v1/bsv/main/tx/'+id+'/hex',{signal:AbortSignal.timeout(60000)});
  if(!response.ok)throw Error('Raw transaction API HTTP '+response.status);
  const hex=(await response.text()).trim();
  assert.match(hex,/^(?:[0-9a-f]{2})+$/i);
  raw=Buffer.from(hex,'hex');
}
assert.equal(raw.length,247767);
const tx=await decodeTransaction(Uint8Array.from(raw),'bsv');
assert.equal(tx.txid,id);
assert.equal(tx.version,1);
assert.equal(tx.vout.length,3);
for(const [i,out] of original.vout.entries()){
  const archived=out.scriptPubKey.hex.toLowerCase(),full=tx.vout[i].scriptPubKey.hex;
  if(out.scriptPubKey.isTruncated)assert.ok(full.startsWith(archived));
  else assert.equal(full,archived);
}
assert.deepEqual(await encodeTransaction(tx,'bsv'),Uint8Array.from(raw));
const script=Buffer.from(tx.vout[1].scriptPubKey.hex,'hex');
assert.equal(script.subarray(0,2).toString('hex'),'006a');
let pos=2;const pushes=[];
while(pos<script.length){
  const op=script[pos++];let length;
  if(op<=75)length=op;
  else if(op===76){assert.ok(pos+1<=script.length);length=script[pos++];}
  else if(op===77){assert.ok(pos+2<=script.length);length=script.readUInt16LE(pos);pos+=2;}
  else if(op===78){assert.ok(pos+4<=script.length);length=script.readUInt32LE(pos);pos+=4;}
  else continue;
  assert.ok(pos+length<=script.length,'Truncated push');pushes.push(script.subarray(pos,pos+length));pos+=length;
}
const png=pushes.find(b=>b.subarray(0,8).toString('hex')==='89504e470d0a1a0a');
assert.ok(png,'PNG push missing');
assert.equal(png.readUInt32BE(16),500);assert.equal(png.readUInt32BE(20),414);
assert.equal(png.subarray(-8,-4).toString(),'IEND');
console.log('Verified TXID:',id);
console.log('Native bytes:',raw.length,'PNG bytes:',png.length);
console.log('PNG SHA-256:',createHash('sha256').update(png).digest('hex'));
if(mode==='--write'){
  await mkdir(dirname(dest),{recursive:true});
  try {await writeFile(dest,raw,{flag:'wx'});console.log('Preserved:',dest);}
  catch(err){if(err.code!=='EEXIST')throw err;assert.deepEqual(await readFile(dest),raw);console.log('Already preserved:',dest);}
}
