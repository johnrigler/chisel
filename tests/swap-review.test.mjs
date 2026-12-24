import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const ctx=vm.createContext({});
vm.runInContext(readFileSync(new URL('../js/chisel.swap.js',import.meta.url),'utf8'),ctx);
const a=ctx.CHISEL_SWAP;
test('exact BTC decimal conversion, no floating point rounding',()=>{
  assert.equal(a.normalizeAmount('0.0001').sats,10000n);
  assert.equal(a.normalizeAmount('0.00000001').sats,1n);
  assert.equal(a.normalizeAmount('0001.23000000').amount,'1.23');
  assert.equal(a.normalizeAmount('21000000').sats,2100000000000000n);
  assert.equal(a.normalizeAmount(''),null);
});
test('invalid and injected amounts fail closed',()=>{
  for(const v of ['-0.01','0','1e-4','0.000000001','21000000.00000001','1&destination=wrong','1#x','https://bad.test','NaN','3.','0x10'])assert.throws(()=>a.quoteUrl(v));
});
test('only native fixed-pair official URL, only optional BTC amount',()=>{
  assert.equal(a.quoteUrl(''),'https://swap.thorchain.org/sell-BTC-buy-BCH');
  assert.equal(a.quoteUrl('0.00010000'),'https://swap.thorchain.org/sell-BTC-buy-BCH?amount=0.0001');
  const u=new URL(a.quoteUrl('0.00000001'));
  assert.deepEqual([...u.searchParams.keys()],['amount']);
});
test('input change prevents malformed link, then restores valid handoff',()=>{
  const element=()=>({value:'',attrs:{},addEventListener(name,f){this[name]=f},removeAttribute(name){delete this.attrs[name];if(name==='href')delete this.href},setAttribute(name,v){this.attrs[name]=v},getAttribute(name){return this[name]??this.attrs[name]},textContent:''});
  const amount=element(),quote=element(),status=element();
  a.bind({getElementById:id=>({swapAmount:amount,swapQuote:quote,swapSats:status})[id]});
  amount.value='1e-4';amount.input();assert.equal(quote.attrs['aria-disabled'],'true');
  assert.equal(quote.href,undefined);let prevented=false;quote.click({preventDefault(){prevented=true}});assert.ok(prevented);
  amount.value='0.0001';amount.input();assert.match(quote.href,/amount=0\.0001$/);assert.match(status.textContent,/10000 satoshis/);
});

test('CashAddr conversion matches published mainnet P2PKH vector and rejects other address types',async()=>{
  const {createRequire}=await import('node:module');
  const require=createRequire(import.meta.url);
  const ethers=require('../vendor/ethers-6.6.0.umd.min.js');
  const c=vm.createContext({ethers});
  vm.runInContext(readFileSync(new URL('../js/chisel.identity.accounts.js',import.meta.url),'utf8'),c);
  const convert=c.CHISEL_IDENTITY_ACCOUNTS.legacyToBitcoinCash;
  assert.equal(convert('1BpEi6DfDAUFd7GtittLSdBeYJvcoaVggu'),'bitcoincash:qpm2qsznhks23z7629mms6s4cwef74vcwvy22gdx6a');
  assert.throws(()=>convert('1BpEi6DfDAUFd7GtittLSdBeYJvcoaVggv'),/checksum/);
  assert.throws(()=>convert('3CWFddi6m4ndiGyKqzYvsFYagqDLPVMTzC'),/P2PKH/);
  assert.throws(()=>convert('bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh'),/P2PKH/);
  assert.throws(()=>convert('11BpEi6DfDAUFd7GtittLSdBeYJvcoaVggu'),/checksum/);
});
