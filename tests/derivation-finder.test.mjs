import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import test from 'node:test';
import vm from 'node:vm';
const require=createRequire(import.meta.url);
const E=require('../vendor/ethers-6.6.0.umd.min.js');
const ctx=vm.createContext({ethers:E});
for(const path of ['js/chisel.sign.js','js/chisel.wallet.js'])vm.runInContext(await readFile(new URL('../'+path,import.meta.url),'utf8'),ctx);
const W=ctx.CHISEL_WALLET;
const words='abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';
test('published Bitcoin derivation vectors and alternate encodings',async()=>{
  const targets=[
    ["m/84'/0'/0'/0/0","bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu"],
    ["m/44'/0'/0'/0/0","1LqBGSKuX5yYUonjxT5qGfpUsXKYYWeabA"],
    ["m/49'/0'/0'/0/0","37VucYSaXLCAsxYyAPfbSi9eh4iEcbShgf"]
  ];
  for(const [path,address] of targets){
    const r=await W.findBitcoinPath(words,address,{accountEnd:0,indexEnd:0,includeChange:false});
    assert.equal(r.found,true);assert.equal(r.path,path);assert.equal(r.address,address);
    assert.equal(r.checked,1);assert.equal(r.privateKey,undefined);
  }
});
test('finds hardened account and change branch, including nonstandard purpose',async()=>{
  const path="m/44'/0'/2'/1/1";
  const child=E.HDNodeWallet.fromPhrase(words,'test',path);
  const target=W.bitcoinAddress(child.publicKey,'segwit');
  const r=await W.findBitcoinPath(words,target.toUpperCase(),{passphrase:'test',accountEnd:2,indexEnd:1});
  assert.equal(r.path,path);assert.equal(r.address,target);
  assert.equal(r.legacyAddress,W.addressFromPublicKey(child.publicKey,'bitcoin'));
  assert.equal((await W.findBitcoinPath(words,target,{accountEnd:0,indexEnd:0})).found,false);
});
test('rejects checksum errors and oversized ranges; supports cancellation',async()=>{
  const address='bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu';
  await assert.rejects(W.findBitcoinPath(words,address.slice(0,-1)+'q'));
  await assert.rejects(W.findBitcoinPath(words,address,{accountEnd:9999,indexEnd:9999}));
  const r=await W.findBitcoinPath(words,address,{cancelled:()=>true});
  assert.equal(r.cancelled,true);assert.equal(r.checked,0);
});
