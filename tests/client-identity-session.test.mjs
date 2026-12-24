import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';
const origin='https://johnrigler.github.io', now=1800000000000;
const key='1'.padStart(64,'0'), key2='2'.padStart(64,'0');
const files=['js/chisel.js','js/chisel.sign.js','vendor/noble-secp256k1-3.2.0.browser.js','js/chisel.secp256k1.js','js/chisel.secp256k1.noble.js','js/chisel.sign.backend.js','js/chisel.identity.js','js/chisel.identity-session.js'];
async function load(){
 const c={crypto:webcrypto,Uint8Array,TextEncoder,TextDecoder,URL,console};c.window=c;vm.createContext(c);
 for(const file of files)vm.runInContext(await readFile(new URL('../'+file,import.meta.url),'utf8'),c);
 return c.CHISEL_CLIENT_IDENTITY;
}
const store=()=>{const data=new Map();return{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};};
test('one verified public selection is readable by independent client contexts, no key or seed in storage',async()=>{
 const a=await load(), b=await load(), s=store();
 const e=await a.create({privateKeyHex:key,source:'seed',path:"m/44'/899'/0'/0/2",network:'ecash',origin,now});
 a.store(s,e);assert(!s.getItem(a.KEY).includes(key));assert.equal((await b.read(s,origin,now+10)).identity,e.identity);
 assert.equal((await b.read(s,origin,now+10)).payload.path,"m/44'/899'/0'/0/2");
 assert.equal(await b.read(s,origin,now+a.TTL),null);assert.equal(await b.read(s,'https://example.org',now),null);
 b.clear(s);assert.equal(await a.read(s,origin,now),null);
});
test('key import cannot claim derivation; switching selection replaces previous identity',async()=>{
 const a=await load(),s=store();
 await assert.rejects(a.create({privateKeyHex:key,source:'key',path:"m/44'/0'/0'/0/0",network:'bitcoin',origin,now}));
 await assert.rejects(a.create({privateKeyHex:key,source:'seed',path:"m/44'/2'/0'/0/1",network:'ecash',origin,now}));
 const first=await a.create({privateKeyHex:key,source:'key',network:'bitcoin',origin,now});
 const next=await a.create({privateKeyHex:key2,source:'key',network:'polygon',origin,now});
 a.store(s,first);a.store(s,next);assert.equal((await a.read(s,origin,now)).identity,next.identity);
 assert.notEqual(first.identity,next.identity);
});
test('tampered payload, proof, unknown secret fields and future selection are rejected',async()=>{
 const a=await load();const e=await a.create({privateKeyHex:key,source:'seed',path:"m/44'/0'/0'/0/0",network:'bitcoin',origin,now});
 for(const mutate of [x=>x.payload.network='polygon',x=>x.payload.seed=key,x=>x.proof.signature='ff'.repeat(64),x=>x.identity=x.identity.slice(0,-1)+'f',x=>x.payload.expiresAt+=1,x=>x.privateKey=key]){
   const altered=structuredClone(e);mutate(altered);assert.equal(await a.verify(altered,origin,now),false);
 }
 assert.equal(await a.verify(e,origin,now-1),false);
});

test('public shared identity badge is outside Portal-hidden Send identity panel',async()=>{
 const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
 const brand=html.match(/<div class="headerBrand">[^\n]+<\/div>/)?.[0]||'';
 assert.match(brand,/data-chisel-client-identity data-identity-hide-empty hidden class="headerSharedSelection"/);
 assert.match(html,/\.headerSharedSelection\[hidden\] \{ display:none !important; \}/);
});
