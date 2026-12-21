import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import vm from 'node:vm';
import test from 'node:test';
const require=createRequire(import.meta.url);
const ethers=require('../vendor/ethers-6.6.0.umd.min.js');
const sources=await Promise.all(['js/chisel.sign.js','js/chisel.wallet.js','js/chisel.identity.accounts.js'].map(p=>readFile(new URL('../'+p,import.meta.url),'utf8')));
const phrase='abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';
const scalar='0'.repeat(63)+'1';
function fixture(fetch=()=>{throw Error('unexpected request');}){
  const context=vm.createContext({ethers,fetch,setTimeout,clearTimeout,AbortController});
  for(const s of sources)vm.runInContext(s,context);
  return {W:context.CHISEL_WALLET,A:context.CHISEL_IDENTITY_ACCOUNTS};
}
test('same index uses exact Ian Coleman-style paths and only returns public data',()=>{
  const {W,A}=fixture();
  const paths={bitcoin:0,litecoin:2,digibyte:20,dogecoin:3,ravencoin:175,bsv:236,bitcoincash:145,ecash:899,mvc:0,polygon:60,ethereum:60};
  for(const index of [0,1,2]){
    const children=W.publicKeysForMnemonic(phrase,A.networks.map(n=>n.id),{index});
    const rows=A.rowsForPublicKeys(children);
    for(const child of children){
      assert.equal(child.path,"m/44'/"+paths[child.network]+"'/0'/0/"+index);
      assert.equal(child.publicKey,W.derive(phrase,child.network,{index}).publicKey);
      assert.deepEqual(Object.keys(child).sort(),['network','path','publicKey']);
    }
    for(const row of rows){
      const child=children.find(x=>x.network===row.id);
      assert.equal(row.path,child.path);
      assert.equal(row.address,row.id==='ecash'?A.cashAddress(child.publicKey):W.addressFromPublicKey(child.publicKey,row.id));
    }
    const byId=id=>rows.find(r=>r.id===id);
    assert.notEqual(byId('digibyte').address,byId('dogecoin').address);
    assert.equal(byId('polygon').address,byId('ethereum').address);
    assert.equal(byId('bitcoin').address,byId('mvc').address);
    assert.doesNotMatch(JSON.stringify(rows),/privateKey|publicKey|abandon|passphrase/);
  }
});
test('single imported scalar retains one identity and separate public addresses on each ledger',()=>{
  const {W,A}=fixture(), d=W.fromPrivateKey(scalar,true,'digibyte');
  const rows=A.rowsForKey(d.publicKey,undefined,true), byId=id=>rows.find(r=>r.id===id);
  assert.equal(byId('bitcoin').address,'1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH');
  assert.equal(byId('ecash').address,'ecash:qp63uahgrxged4z5jswyt5dn5v3lzsem6cacy2kzvq');
  assert.equal(byId('digibyte').address,byId('dogecoin').address);
  assert.notEqual(byId('digibyte').id,byId('dogecoin').id);
  assert.equal(byId('bitcoin').address,byId('bsv').address);
  assert.equal(byId('bitcoin').address,byId('bitcoincash').address);
  assert.equal(byId('polygon').address,byId('ethereum').address);
  assert.ok(rows.every(r=>r.path.includes('no path')));
  assert.notEqual(A.rowsForKey(d.publicKey,undefined,false)[0].address,rows[0].address);
  assert.throws(()=>A.rowsForKey('0x'+scalar),/public key/);
  const fixed=W.derive(phrase,'digibyte',{legacy:true});
  assert.ok(A.rowsForKey(fixed.publicKey,fixed.path,true).every(r=>r.path==="m/44'/0'/0'/0/0"));
});
test('identical DGB and DOGE address queries different providers, exact units, no secrets',async()=>{
  const calls=[], {W,A}=fixture(async(url,options)=>{
    calls.push({url,options});
    const address=decodeURIComponent(url.split('/').at(-1)==='balance'?url.split('/').at(-2):url.split('/').at(-1));
    const data=url.includes('digiexplorer')?{address,chain_stats:{funded_txo_sum:400000000,spent_txo_sum:100000000},mempool_stats:{funded_txo_sum:0,spent_txo_sum:100000000}}:{address,balance:500000000,unconfirmed_balance:100000000,final_balance:600000000};
    return {ok:true,json:async()=>data};
  });
  const key=W.fromPrivateKey(scalar,true,'digibyte'),address=key.address;
  assert.equal((await A.readBalance('digibyte',address)).total,'2.00000000');
  assert.equal((await A.readBalance('dogecoin',address)).total,'6.00000000');
  assert.equal(calls.length,2);
  assert.ok(calls.every(c=>c.url.includes(address)&&c.options.credentials==='omit'&&c.options.referrerPolicy==='no-referrer'&&!c.options.body));
  assert.ok(!JSON.stringify(calls).includes(scalar));
  await assert.rejects(A.readBalance('dogecoin',scalar));
  assert.equal(calls.length,2);
});
test('failure and malformed balances are errors; valid empty balance is zero',async()=>{
  let result={ok:false,status:503};
  const {W,A}=fixture(async()=>result);
  const address=W.fromPrivateKey(scalar,true,'bitcoin').address;
  await assert.rejects(A.readBalance('bitcoin',address),/503/);
  result={ok:true,json:async()=>({address,chain_stats:{funded_txo_sum:0,spent_txo_sum:0}})};
  await assert.rejects(A.readBalance('bitcoin',address));
  result={ok:true,json:async()=>({address,chain_stats:{funded_txo_sum:0,spent_txo_sum:0},mempool_stats:{funded_txo_sum:0,spent_txo_sum:0}})};
  assert.equal((await A.readBalance('bitcoin',address)).total,'0.00000000');
  await assert.rejects(A.readBalance('mvc',address),/No balance reader/);
});
test('EVM chains are independently verified and native balances retain full integer precision',async()=>{
  const calls=[];
  const {W,A}=fixture(async(url,options)=>{
    const body=JSON.parse(options.body);calls.push({url,body});
    return {ok:true,json:async()=>({id:1,result:body.method==='eth_chainId'?(url.includes('polygon')?'0x89':'0x1'):'0x1000000000000001'})};
  });
  const addr=W.fromPrivateKey(scalar,true,'polygon').address;
  const p=await A.readBalance('polygon',addr),e=await A.readBalance('ethereum',addr);
  assert.equal(p.confirmed,'1.152921504606846977');
  assert.equal(e.confirmed,p.confirmed);
  assert.equal(calls.length,4);
  assert.ok(calls.every(c=>['eth_chainId','eth_getBalance'].includes(c.body.method)));
  assert.ok(!JSON.stringify(calls).includes(scalar));
});

test('normal identity form drives overview from the same recovery, index and compression without extra secret entry',async()=>{
  const html=await readFile(new URL('../identity.html',import.meta.url),'utf8');
  const script=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1],nodes=new Map(),renders=[];
  const document={getElementById(id){
    if(!nodes.has(id))nodes.set(id,{value:id==='addressNetwork'?'digibyte':id==='addressIndex'?'0':'',classList:{add(){},remove(){}},addEventListener(event,fn){this[event]=fn;},scrollIntoView(){}});
    return nodes.get(id);
  }};
  const context=vm.createContext({ethers,document,location:{search:''},URLSearchParams,CHISEL:{shortIdentity:x=>x},alert:message=>assert.fail(message)});
  for(const s of sources)vm.runInContext(s,context);
  const original=context.CHISEL_IDENTITY_ACCOUNTS;
  context.CHISEL_IDENTITY_ACCOUNTS={...original,mount:()=>({setRows:rows=>renders.push(rows),clear:()=>renders.push([])})};
  vm.runInContext(script,context);
  nodes.get('importWif').value=scalar;
  nodes.get('importWifUse').click();
  assert.equal(nodes.get('importWif').value,'');
  assert.equal(renders.at(-1).find(r=>r.id==='digibyte').address,nodes.get('publicAddress').textContent);
  nodes.get('keyCompression').value='uncompressed';nodes.get('keyCompression').change();
  assert.equal(renders.at(-1).find(r=>r.id==='digibyte').address,nodes.get('publicAddress').textContent);
  nodes.get('phrase').value=phrase;nodes.get('recoverUse').click();
  assert.equal(nodes.get('phrase').value,'');
  for(let i=0;i<3;i++){
    const row=renders.at(-1).find(r=>r.id==='digibyte');
    assert.equal(row.path,"m/44'/20'/0'/0/"+i);
    assert.equal(row.path,nodes.get('derivedPath').textContent);
    assert.equal(row.address,nodes.get('publicAddress').textContent);
    nodes.get('nextIndex').click();
  }
  nodes.get('derivationMode').value='legacy';nodes.get('derivationMode').change();
  assert.ok(renders.at(-1).every(r=>r.path==="m/44'/0'/0'/0/0"));
});

test('BIP39 seed is the exact 512-bit standard value, with optional passphrase, and restores the same paths',async()=>{
  const {W,A}=fixture();
  const {pbkdf2Sync}=await import('node:crypto');
  for(const passphrase of ['', 'TREZOR']){
    const seed=W.seedFromMnemonic(phrase,passphrase);
    assert.equal(seed,pbkdf2Sync(phrase,'mnemonic'+passphrase,2048,64,'sha512').toString('hex'));
    assert.equal(seed.length,128);
    for(const index of [0,1,2]){
      const pubKeys=W.publicKeysForSeed(seed,A.networks.map(n=>n.id),{index});
      assert.equal(JSON.stringify(pubKeys),JSON.stringify(W.publicKeysForMnemonic(phrase,A.networks.map(n=>n.id),{index,passphrase})));
      for(const network of ['bitcoin','digibyte','litecoin','polygon']){
        const fromSeed=W.deriveSeed('0x'+seed.toUpperCase(),network,{index});
        const fromWords=W.derive(phrase,network,{index,passphrase});
        assert.equal(fromSeed.address,fromWords.address);
        assert.equal(fromSeed.wif,fromWords.wif);
        assert.equal(fromSeed.privateKey,fromWords.privateKey);
      }
    }
    assert.equal(W.seedCredentialId(seed),'chisel-bip39-seed:'+W.deriveSeed(seed,'bitcoin',{index:0}).address);
    assert.ok(!JSON.stringify(W.publicKeysForSeed(seed,['bitcoin','digibyte'])).includes(seed));
  }
  for(const invalid of [scalar,'z'.repeat(128),'0x'+scalar,'',phrase]){
    assert.throws(()=>W.normalizeSeed(invalid),/64-byte BIP39 seed/);
  }
});
test('identity explicitly saves a distinct seed credential and restores it only after validating its stable identifier',async()=>{
  const html=await readFile(new URL('../identity.html',import.meta.url),'utf8');
  const script=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1],nodes=new Map(),renders=[],saved=[];
  let selected=null,requests=0;
  const document={getElementById(id){
    if(!nodes.has(id))nodes.set(id,{value:id==='addressNetwork'?'digibyte':id==='addressIndex'?'0':'',classList:{add(){},remove(){}},addEventListener(event,fn){this[event]=fn;},scrollIntoView(){}});
    return nodes.get(id);
  }};
  class PasswordCredential{constructor(data){Object.assign(this,data);}}
  const navigator={credentials:{store:async cred=>{saved.push(cred);return cred;},get:async options=>{assert.equal(options.mediation,'required');assert.equal(options.password,true);requests++;return selected;}}};
  const context=vm.createContext({ethers,document,navigator,PasswordCredential,location:{search:''},URLSearchParams,CHISEL:{shortIdentity:x=>x},alert:message=>assert.fail(message)});
  for(const s of sources)vm.runInContext(s,context);
  const W=context.CHISEL_WALLET,original=context.CHISEL_IDENTITY_ACCOUNTS;
  context.CHISEL_IDENTITY_ACCOUNTS={...original,mount:()=>({setRows:rows=>renders.push(rows),clear:()=>renders.push([])})};
  vm.runInContext(script,context);
  assert.equal(saved.length,0);assert.equal(requests,0);
  nodes.get('phrase').value=phrase;nodes.get('passphrase').value='TREZOR';nodes.get('recoverUse').click();
  const seed=W.seedFromMnemonic(phrase,'TREZOR');
  const expected=nodes.get('publicAddress').textContent;
  assert.equal(nodes.get('phrase').value,'');assert.equal(nodes.get('passphrase').value,'');assert.equal(nodes.get('seedExport').value,'');
  assert.equal(saved.length,0);assert.equal(requests,0);
  nodes.get('showSeed').checked=true;nodes.get('showSeed').change();assert.equal(nodes.get('seedExport').value,seed);
  nodes.get('showSeed').checked=false;nodes.get('showSeed').change();assert.equal(nodes.get('seedExport').value,'');
  nodes.get('nextIndex').click();await nodes.get('saveSeed').click();
  assert.equal(saved.length,1);
  assert.equal(saved[0].password,seed);
  assert.equal(saved[0].id,W.seedCredentialId(seed));
  assert.equal(nodes.get('seedCredentialName').textContent,saved[0].id);
  assert.ok(!JSON.stringify(renders).includes(seed));
  nodes.get('clearIdentity').click();assert.equal(nodes.get('seedExport').value,'');assert.equal(nodes.get('convertedWif').value,'');
  await nodes.get('saveSeed').click();assert.equal(saved.length,1);
  nodes.get('addressIndex').value='0';
  selected={id:saved[0].id,password:scalar};await nodes.get('restoreSeed').click();
  assert.match(nodes.get('seedImportStatus').textContent,/No matching/);assert.equal(nodes.get('publicAddress').textContent,'');
  selected={id:'another identity',password:seed};await nodes.get('restoreSeed').click();assert.equal(nodes.get('publicAddress').textContent,'');
  selected=saved[0];await nodes.get('restoreSeed').click();
  assert.equal(nodes.get('publicAddress').textContent,expected);
  assert.match(nodes.get('seedStatus').textContent,/Restored/);
  assert.equal(requests,3);
  nodes.get('clearIdentity').click();
  nodes.get('importSeed').value=seed;nodes.get('importSeedUse').click();
  assert.equal(nodes.get('publicAddress').textContent,expected);
  assert.equal(nodes.get('importSeed').value,'');
  assert.equal(saved.length,1);
});

test('Send consumes indexed public accounts once and unlocks only the matching child',async()=>{
  const ctx=vm.createContext({ethers});
  for(const source of sources)vm.runInContext(source,ctx);
  vm.runInContext(await readFile(new URL('../js/chisel.send.identity.js',import.meta.url),'utf8'),ctx);
  const I=ctx.CHISEL_INDEXED_SEND,W=ctx.CHISEL_WALLET;
  const seed=W.seedFromMnemonic(phrase),wrongSeed=W.seedFromMnemonic(phrase,'test only');
  const profile=I.create(seed,2,'bitcoin',100000);
  const payload=JSON.stringify(profile);
  assert.ok(!payload.includes(seed));
  assert.doesNotMatch(payload,/privateKey|wif|publicKey|mnemonic/);
  function storage(value){
    return {getItem:()=>value,removeItem:()=>{value=null;}};
  }
  const pending=storage(payload);
  const taken=I.take(pending,100001);
  assert.equal(I.take(pending,100001),null);
  assert.equal(I.take(storage(payload),220001),null);
  assert.equal(taken.accounts.bitcoin.path,"m/44'/0'/0'/0/2");
  assert.equal(taken.accounts.digibyte.path,"m/44'/20'/0'/0/2");
  assert.equal(taken.accounts.digibyte.address,W.deriveSeed(seed,'digibyte',{index:2}).address);
  const sameScalar=W.fromPrivateKey(W.deriveSeed(seed,'bitcoin',{index:2}).privateKey,true,'digibyte');
  assert.notEqual(taken.accounts.digibyte.address,sameScalar.address);
  assert.equal(I.unlock({id:W.seedCredentialId(seed),password:seed},taken,'digibyte').address,taken.accounts.digibyte.address);
  assert.throws(()=>I.unlock({id:W.seedCredentialId(wrongSeed),password:wrongSeed},taken,'digibyte'));
  assert.throws(()=>I.unlock({id:W.seedCredentialId(seed),password:seed},taken,'bitcoinTestnet4'));
  const changed=JSON.parse(payload);changed.accounts[0].path="m/44'/0'/0'/0/3";
  assert.equal(I.take(storage(JSON.stringify(changed)),100001),null);
});
