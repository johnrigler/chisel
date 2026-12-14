import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';
import test from 'node:test';
import vm from 'node:vm';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
test('Bitcoin readable marker preserves one leading 1 and exact P2PKH payload',async()=>{
  const c={crypto:webcrypto,Uint8Array,TextEncoder,TextDecoder};c.window=c;vm.createContext(c);
  for(const p of ['js/chisel.js','js/chisel.sign.js','js/chisel.unspendable.js'])vm.runInContext(await read(p),c);
  const U=c.CHISEL_UNSPENDABLE,C=c.CHISEL;
  const address=await U.generate('1Bx','SPACE MVC');
  assert.match(address,/^1BxSPACExMVC/);
  const payload=await C.base58CheckDecode(address);
  assert.equal(payload.length,21);assert.equal(payload[0],0);
  assert.equal(await U.generate('1'.repeat(28),''),'1111111111111111111114oLvT2');
  // The text generator keeps its historical payload-based selection.
  // Explicit raw variants are separately ordered and tested below.
  const d=await U.generate('D'.repeat(28),'');
  assert.equal(d,'DDDDDDDDDDDDDDDDDDDDDDDDDDDDXqLcYY');
  assert.ok((await U.findChecksumSuffixes('D'.repeat(28))).includes(d));
  assert.equal((await C.base58CheckDecode(d))[0],30);
});
test('locked public identity cannot silently use another address',async()=>{
  const source=await read('js/app.js');
  const start=source.indexOf('  function assertSendAccount('),end=source.indexOf('  async function openSendForPublicAccount',start);
  const context={state:{expectedSendAccount:{currency:'bitcoin',address:'expected'}}};
  vm.createContext(context);vm.runInContext(source.slice(start,end),context);
  assert.throws(()=>context.assertSendAccount({NAME:'bitcoin'},{address:'other'}),/does not match/);
  context.assertSendAccount({NAME:'bitcoin'},{address:'expected'});
});

test('all eight fixed-width D Thunderword variants recover from any observed member',async()=>{
  const c={crypto:webcrypto,Uint8Array,TextEncoder,TextDecoder};c.window=c;vm.createContext(c);
  for(const p of ['js/chisel.js','js/chisel.sign.js','js/chisel.unspendable.js'])vm.runInContext(await read(p),c);
  const stem='D'.repeat(28), suffixes=['5SVJPi','GKiAHV','PQHA71','RY4yyu','XqLcYY','hX82ua','mLzWX2','xCzcRa'];
  const expected=suffixes.map(s=>stem+s);
  const source=await read('js/chisel.portal.js');
  const start=source.indexOf('  async function thunderwordVariants('),end=source.indexOf('  function makeThunderwordVariantBrowser(',start);
  assert.ok(start>=0 && end>start);
  vm.runInContext(source.slice(start,end),c);
  for(const line of expected){
    const family=await c.thunderwordVariants({line,kind:'free-verse'});
    assert.deepEqual(Array.from(family),expected);
    const payload=await c.CHISEL.base58CheckDecode(line);
    assert.equal(payload[0],30);
  }
  assert.deepEqual(Array.from(await c.thunderwordVariants({line:stem+'111111',kind:'free-verse'})),[]);
  assert.deepEqual(Array.from(await c.thunderwordVariants({line:expected[0],kind:'address'})),[]);
});
