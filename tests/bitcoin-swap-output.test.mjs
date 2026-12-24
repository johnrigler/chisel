import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {webcrypto} from 'node:crypto';
import vm from 'node:vm';
const ctx={URL,crypto:webcrypto,Uint8Array,TextEncoder,TextDecoder,console,setTimeout,clearTimeout,
  fetch(){throw Error('Offline fixture must never call a provider.');}};
ctx.window=ctx;vm.createContext(ctx);
for(const p of ['js/chisel.js','js/chisel.sign.js','js/chisel.networks.js','js/chisel.safety.js','js/chisel.bitcoin.js'])vm.runInContext(readFileSync(new URL('../'+p,import.meta.url),'utf8'),ctx);
const C=ctx.CHISEL,btc=C.getCoin('bitcoin');
const valid='bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4';
const script='0014751e76e8199196d454941c45d1b3a323f1433bd6';
const own='76a914751e76e8199196d454941c45d1b3a323f1433bd688ac';
test('BIP173 fixture uses exact native witness script; malformed or foreign addresses reject',async()=>{
  assert.equal(await btc.outputScriptForAddress(valid),script);
  assert.equal(await btc.outputScriptForAddress(valid.toUpperCase()),script);
  assert.equal(await btc.outputScriptForAddress('bc1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3qccfmv3'),'00201863143c14c5166804bd19203356da136c985678cd4d27a1b8c6329604903262');
  for(const address of [valid.slice(0,-1)+'x','bc1Q'+valid.slice(4),'tb1'+valid.slice(3),'bc1p'+valid.slice(4),'bc1qtest'])
    await assert.rejects(()=>btc.outputScriptForAddress(address));
});
test('unsigned legacy-input sweep fixture has a native witness output and exact memo bytes',async()=>{
  // Synthetic previous transaction; no live UTXO, wallet key, signature, quote or vault.
  const previous='0100000001'+'12'.repeat(32)+'0000000000ffffffff01'+C.uint64LEHex(15000)+'19'+own+'00000000';
  const txid=await C.transactionId(previous),vin=[{txid,vout:0}];
  const memo=C.bytesToHex(new TextEncoder().encode('offline swap fixture -- not executable'));
  const vout={[valid]:'0.00014000',data:memo},raw=await btc.createRawTransaction(null,{},vin,vout);
  const decoded=C.parseRawTransactionDetailed(raw);
  assert.equal(decoded.segwit,false);
  assert.equal(decoded.voutCount,2);
  assert.equal(decoded.vout[0].scriptPubKey,script);
  assert.equal(decoded.vout[0].valueSats,14000);
  assert.equal(decoded.vout[1].scriptPubKey,C.buildOpReturnScript(memo));
  const opts={coin:btc,loadRaw:async()=>previous,expectedScript:own,vin,vout,expectedFee:1000,feeLimit:10000};
  const reviewed=await C.transactionSafety.audit(raw,opts);
  assert.equal(reviewed.feeUnits,1000);
  assert.equal(reviewed.outputs[0].address,valid);
  assert.equal(reviewed.inputUnits,15000);
  await assert.rejects(()=>C.transactionSafety.audit(raw.replace(script,'0014'+'11'.repeat(20)),opts),/outputs differ/);
  await assert.rejects(()=>C.transactionSafety.audit(raw,{...opts,expectedFee:999}),/fee differs/);
  await assert.rejects(()=>btc.getAddressUtxos(null,{},valid),/P2PKH|base58/i);
});

test('exact spend permits zero change only by explicit Bitcoin selection; no dust is burned',async()=>{
  const previous='0100000001'+'12'.repeat(32)+'0000000000ffffffff01'+C.uint64LEHex(15000)+'19'+own+'00000000';
  const txid=await C.transactionId(previous),utxo={txid,vout:0,satoshis:15000};
  const opts={loadRaw:async()=>previous,expectedScript:own,recipientUnits:14000,feeForInputs:()=>1000,limitForFee:()=>10000};
  await assert.rejects(()=>C.transactionSafety.selectInputs([utxo],opts),/non-dust change/);
  const selected=await C.transactionSafety.selectInputs([utxo],{...opts,allowExactSweep:true});
  assert.equal(selected.totalUnits-selected.feeUnits-opts.recipientUnits,0);
  await assert.rejects(()=>C.transactionSafety.selectInputs([utxo],{...opts,recipientUnits:13999,allowExactSweep:true}),/non-dust change/);
  const source=readFileSync(new URL('../js/app.js',import.meta.url),'utf8');
  const start=source.indexOf('function buildSendBackVout('),end=source.indexOf('//\n  // DOM setters',start);
  const sandbox={getCoin:()=>btc};vm.createContext(sandbox);vm.runInContext(source.slice(start,end),sandbox);
  const outputs=sandbox.buildSendBackVout('change',0,'deadbeef','',[{address:valid,amountUnits:14000}]);
  assert.deepEqual(Object.keys(outputs),[valid,'data']);assert.equal(outputs[valid],0.00014);
  const normal=sandbox.buildSendBackVout('change',547,'','',[{address:valid,amountUnits:14000}]);
  assert.equal(normal.change,0.00000547);
});
