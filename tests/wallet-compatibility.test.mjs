import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import test from 'node:test';
import vm from 'node:vm';
const require=createRequire(import.meta.url);
const ctx=vm.createContext({ethers:require('../vendor/ethers-6.6.0.umd.min.js')});
for(const path of ['js/chisel.sign.js','js/chisel.wallet.js']) vm.runInContext(await readFile(new URL('../'+path,import.meta.url),'utf8'),ctx);
const W=ctx.CHISEL_WALLET;
const f=JSON.parse(await readFile(new URL('fixtures/iancoleman-bip44.json',import.meta.url),'utf8'));
for(const r of f.records) test('Ian Coleman '+r.path,()=>{
  const d=W.derive(f.mnemonic,r.network,{index:r.index});
  assert.equal(d.path,r.path);assert.equal(d.address,r.address);
  assert.equal(d.publicKey.slice(2),r.publicKey);assert.equal(d.wif,r.wif);
  assert.equal(W.importKey(r.wif,r.network).privateKey,d.privateKey);
});
test('WIF conversion preserves scalar and compression across networks',()=>{
  for(const r of f.records){
    const original=W.importKey(r.wif,r.network);
    for(const network of ['bitcoin','mvc','litecoin','digibyte','ravencoin','dogecoin','polygon']){
      const converted=W.importKey(r.wif,network);
      assert.equal(converted.privateKey,original.privateKey);
      assert.equal(converted.publicKey,original.publicKey);
      if(converted.wif)assert.equal(W.importKey(converted.wif,r.network).wif,r.wif);
    }
    assert.equal(W.importKey(r.wif,'mvc').address,W.importKey(r.wif,'bitcoin').address);
  }
  assert.notEqual(W.derive(f.mnemonic,'digibyte').privateKey,W.derive(f.mnemonic,'bitcoin').privateKey);
  assert.equal(W.derive(f.mnemonic,'mvc').address,f.records[0].address);
});
test('fixed path compatibility, uncompressed keys and bad checksum',()=>{
  const btc=W.derive(f.mnemonic,'bitcoin');
  assert.equal(W.derive(f.mnemonic,'digibyte',{legacy:true}).privateKey,btc.privateKey);
  const old=W.fromPrivateKey(btc.privateKey,false,'digibyte');
  assert.equal(W.importKey(old.wif,'litecoin').compressed,false);
  assert.equal(W.importKey(W.importKey(old.wif,'litecoin').wif,'digibyte').wif,old.wif);
  assert.throws(()=>W.importKey(old.wif.slice(0,-1)+(old.wif.endsWith('1')?'2':'1'),'bitcoin'));
  assert.throws(()=>W.derive(f.mnemonic,'bitcoin',{index:-1}));
  assert.notEqual(W.derive(f.mnemonic,'bitcoin',{passphrase:'test'}).privateKey,btc.privateKey);
});
