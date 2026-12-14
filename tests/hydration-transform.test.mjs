import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
require('../js/chisel.bsv.media.js');
require('../js/chisel.portal.payload.js');
require('../js/chisel.evm.decode.js');
require('../js/chisel.transform.js');
test('shared transform recognizes native OP_RETURN across archive UTXO currencies',()=>{
  const raw={txid:'a'.repeat(64),vout:[{scriptpubkey:'6a0568656c6c6f'}],vin:[]};
  for(const coin of ['bitcoin','litecoin','digibyte','ravencoin','dogecoin','ecash','mvc','bsv','litecointestnet','bsvtestnet'])
    assert.equal(globalThis.CHISEL_TRANSFORM.classifyRecord(raw,coin).text,'hello',coin);
});
test('EVM chain identity is retained and unknown calldata is not invented as a message',()=>{
  const result=globalThis.CHISEL_TRANSFORM.classifyRecord({chainId:137,tx:{hash:'0x'+'b'.repeat(64),input:'0x12345678'}},'evm');
  assert.equal(result.chainId,137);assert.equal(result.text,'');assert.equal(result.kind,'unknown');
});
