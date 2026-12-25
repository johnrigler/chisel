import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';
const files=['js/chisel.js','js/chisel.sign.js','vendor/noble-secp256k1-3.2.0.browser.js','js/chisel.secp256k1.js','js/chisel.secp256k1.noble.js','js/chisel.sign.backend.js','js/chisel.identity.js','js/chisel.mogwai-link.js'];
const c={crypto:webcrypto,Uint8Array,TextEncoder,TextDecoder,URL,console};c.window=c;vm.createContext(c);
for(const f of files)vm.runInContext(await readFile(new URL('../'+f,import.meta.url),'utf8'),c);
const L=c.CHISEL_MOGWAI_LINK, key='1'.padStart(64,'0'),device='a1'.repeat(32), now=1800000000;
const store=()=>{const m=new Map();return {setItem:(k,v)=>m.set(k,v),getItem:k=>m.get(k)??null,removeItem:k=>m.delete(k)};};
test('actual Noble signatures prove only a specific Litecoin address and device',async()=>{
 const session=store(),local=store(),request=L.begin(session,device,now),proof=await L.sign(request,key,now+1);
 assert.equal(proof.payload.address,'LVuDpNCSSj6pQ7t9Pv6d6sUkLKoqDEVUnJ');
 assert.equal(await L.verify(proof,device,now+1),true);assert.equal(await L.verify(proof,'bb'.repeat(32),now+1),false);
 assert.equal(await L.verify(proof,device,now+1+L.TTL),false);
 for(const alter of [x=>x.payload.address='L'+'a'.repeat(33),x=>x.payload.audience='msie:v0:'+'00'.repeat(32),x=>x.payload.nonce='f'.repeat(64),x=>x.proof.signature='f'.repeat(128),x=>x.payload.expiresAt++,x=>x.payload.permission='shell']){const x=structuredClone(proof);alter(x);assert.equal(await L.verify(x,device,now+1),false);}
 session.setItem(L.RESULT,JSON.stringify(proof));assert.equal((await L.take(session,local,device,now+2)).identity,proof.identity);assert.equal(await L.take(session,local,device,now+2),null);assert.equal(session.getItem(L.PENDING),null);assert(!local.getItem(L.SAVED).includes(key));
});
test('expired or mismatched local request rejected',async()=>{const s=store(),r=L.begin(s,device,now),l=store();await assert.rejects(L.sign(r,key,now+601));const e=await L.sign(r,key,now);L.begin(s,device,now+1);s.setItem(L.RESULT,JSON.stringify(e));await assert.rejects(L.take(s,l,device,now+1));assert.equal(l.getItem(L.SAVED),null);});

test('dialogue proof has a separate signed audience and separate stored link',async()=>{const s=store(),l=store(),r=L.begin(s,device,now,L.DIALOGUE),k=L.scopeKeys(L.DIALOGUE);await assert.rejects(L.sign(r,key,now));const e=await L.sign(r,key,now,L.DIALOGUE);assert.equal(await L.verify(e,device,now,L.DIALOGUE),true);assert.equal(await L.verify(e,device,now),false);s.setItem(k.result,JSON.stringify(e));assert.equal(await L.take(s,l,device,now),null);assert.equal((await L.take(s,l,device,now,L.DIALOGUE)).identity,e.identity);assert.equal(l.getItem(L.SAVED),null);assert(l.getItem(k.saved));const host=await L.sign(L.begin(s,device,now),key,now);assert.equal(await L.verify(host,device,now,L.DIALOGUE),false);});
