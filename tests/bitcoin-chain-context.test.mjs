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
  assert.equal(await U.generate('D'.repeat(28),''),'DDDDDDDDDDDDDDDDDDDDDDDDDDDD5SVJPi');
});
test('locked public identity cannot silently use another address',async()=>{
  const source=await read('js/app.js');
  const start=source.indexOf('  function assertSendAccount('),end=source.indexOf('  async function openSendForPublicAccount',start);
  const context={state:{expectedSendAccount:{currency:'bitcoin',address:'expected'}}};
  vm.createContext(context);vm.runInContext(source.slice(start,end),context);
  assert.throws(()=>context.assertSendAccount({NAME:'bitcoin'},{address:'other'}),/does not match/);
  context.assertSendAccount({NAME:'bitcoin'},{address:'expected'});
});
