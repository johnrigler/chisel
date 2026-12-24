import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const ctx=vm.createContext({});
vm.runInContext(readFileSync(new URL('../js/chisel.bitcoin-visibility.js',import.meta.url),'utf8'),ctx);
const {create}=ctx.CHISEL_BITCOIN_VISIBILITY;
const id='a'.repeat(64), other='b'.repeat(64);
const storage=()=>({data:null,getItem(){return this.data;},setItem(key,value){this.data=value;}});
test('local group and individual hides are independent, persistent and reversible',()=>{
  const disk=storage(), a=create(disk);
  assert.equal(a.snapshot().pow,false);
  assert.equal(a.setPow(true),'saved');
  assert.equal(a.setRecord(id.toUpperCase(),'My record',true),'saved');
  const b=create(disk);
  assert.equal(b.snapshot().pow,true);
  assert.equal(b.checkedRecord(id),true);
  assert.equal(b.entries()[0][1],'My record');
  b.setRecord(id,'',false);
  a.reload();
  assert.equal(a.checkedRecord(id),false);
  assert.equal(a.snapshot().pow,true);
  b.setPow(false);
  a.reload();
  assert.equal(a.snapshot().pow,false);
});
test('reject non Bitcoin identities, keep hidden titles safe for display and isolate failed storage',()=>{
  const a=create({getItem(){throw Error();},setItem(){throw Error();}});
  let calls=0;a.subscribe(()=>calls++);
  assert.equal(a.setRecord('0x'+id,'Invalid',true),'invalid');
  assert.equal(a.setRecord(other,'Test\u202e text',true),'session');
  assert.equal(a.entries()[0][1],'Test  text');
  assert.equal(a.checkedRecord(other),true);
  a.reload();
  assert.equal(a.checkedRecord(other),true);
  assert.equal(calls,1);
});

test('PSVTEST pattern is exact, chain-independent, on by default and independently reversible',()=>{
  const {isPsvTestText}=ctx.CHISEL_BITCOIN_VISIBILITY;
  for(const text of [
    'PSVTEST|1|BSV|1798118551|567112046',
    'PSVTEST|1|BSV|1798118553|567112048',
    'PSVTEST|1|BSV|1798118552|567112047',
    'PSVTEST|1|BTC|1798118552|567112047',
    'PSVTEST|1|XEC|1798118552|567112047'
  ]) assert.equal(isPsvTestText(text),true);
  for(const text of ['PSVTEST','PSVTEST|1|BSV|abc|567112046',
    'PSVTEST|1|BSV|1798118551|567112046 extra',
    'A discussion of PSVTEST|1|BSV|1798118551|567112046',
    'PSVTEST|2|BSV|1798118551|567112046']) assert.equal(isPsvTestText(text),false);
  const disk=storage();
  disk.data=JSON.stringify({pow:true,records:[[id,'old']]});
  const a=create(disk);
  assert.equal(a.snapshot().psvtest,true);
  assert.equal(a.snapshot().pow,true);
  assert.equal(a.checkedRecord(id),true);
  assert.equal(a.setPsvTest(false),'saved');
  const b=create(disk);
  assert.equal(b.snapshot().psvtest,false);
  assert.equal(b.snapshot().pow,true);
  assert.equal(b.checkedRecord(id),true);
  b.setPow(false);a.reload();
  assert.equal(a.snapshot().psvtest,false);
  assert.equal(a.snapshot().pow,false);
});
