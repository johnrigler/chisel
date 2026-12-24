import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {createHash,webcrypto} from 'node:crypto';

const source=await readFile(new URL('../js/chisel.content-guard.js',import.meta.url),'utf8');
const python=await readFile(new URL('../tools/content_guard.py',import.meta.url),'utf8');
const policy=JSON.parse(await readFile(new URL('../content-guard-policy.json',import.meta.url),'utf8'));
const digest=(s)=>createHash('sha256').update(s).digest();
const sample='ab'.repeat(32), fp=digest(digest(policy.domain+sample)).toString('hex');

test('generated browser and Python snapshots match the central opaque v2 policy',()=>{
  assert.deepEqual(Object.keys(policy).sort(),['algorithm','domain','fingerprints','hashPrefixBytes','schema']);
  assert.equal(policy.algorithm,'sha256d');
  assert.equal(policy.hashPrefixBytes,4);
  assert.equal(policy.schema,'chisel-content-guard-v2');
  assert(policy.fingerprints.every(x=>/^[a-f0-9]{64}$/.test(x)));
  const jsList=source.match(/const fingerprints = new Set\((\[[^\]]*\])\)/)?.[1];
  const pyList=python.match(/_WITHDRAWN = frozenset\(\{([^}]+)\}\)/)?.[1];
  assert.deepEqual(JSON.parse(jsList),policy.fingerprints);
  assert.deepEqual(JSON.parse('['+pyList+']'),policy.fingerprints);
});
test('double hash blocks synthetic locator before access; encoded forms and case match',async()=>{
  const fixture=source.replace(/const fingerprints = new Set\(\[[^\]]*\]\)/,
    'const fingerprints = new Set('+JSON.stringify([fp])+')');
  const context={crypto:webcrypto,TextEncoder};
  vm.runInNewContext(fixture,context);
  const g=context.CHISEL_CONTENT_GUARD;
  assert.equal(await g.available(sample),false);
  assert.equal(await g.available('0x'+sample.toUpperCase()),false);
  assert.equal(await g.available(encodeURIComponent('https://example.invalid/'+sample+'.json')),false);
  assert.equal(await g.available('cd'.repeat(32)),true);
  await assert.rejects(g.requireAvailable(sample),/Content unavailable/);
  const noCrypto={TextEncoder}; vm.runInNewContext(fixture,noCrypto);
  assert.equal(await noCrypto.CHISEL_CONTENT_GUARD.available(sample),false);
});

test('a possible four-byte prefix match without exact hash is not restricted',async()=>{
 const samePrefix=fp.slice(0,8)+(fp.slice(8)==='0'.repeat(56)?'1':'0').repeat(56);
 const fixture=source.replace(/const fingerprints = new Set\(\[[^\]]*\]\)/,'const fingerprints = new Set('+JSON.stringify([samePrefix])+')');
 const c={crypto:webcrypto,TextEncoder};vm.runInNewContext(fixture,c);
 assert.equal(await c.CHISEL_CONTENT_GUARD.available(sample),true);
});
