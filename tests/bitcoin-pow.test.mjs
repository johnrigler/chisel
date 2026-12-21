import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const load=filename=>readFileSync(new URL('../'+filename,import.meta.url),'utf8');
const ctx=vm.createContext({atob,TextDecoder});
for(const script of ['js/chisel.portal.payload.js','js/chisel.bitcoin-pow.js'])vm.runInContext(load(script),ctx);
const pow=ctx.CHISEL_BITCOIN_POW;
const ref='a'.repeat(64);
const encode=s=>Buffer.from(s).toString('base64url');
function push(s){
  const b=Buffer.from(s),prefix=b.length<=75?Buffer.from([b.length]):Buffer.from([76,b.length]);
  return {scriptpubkey:'6a'+Buffer.concat([prefix,b]).toString('hex')};
}
const classify=(...parts)=>pow.classify({vout:parts});
test('Boost post and matching public Mail copy share one reading body',()=>{
  const message='Hello from Bitcoin\n\nhttps://example.test/';
  const r=classify(push('pwb1:post:'+encode(JSON.stringify({v:1,text:message}))),push('pwm1:m:'+message));
  assert.equal(r.label,'Boost post');
  assert.equal(r.title,'Hello from Bitcoin');
  assert.equal(r.events[0].text,message);
  assert.equal(r.events[1].duplicate,true);
  assert.equal(r.events[1].text,'');
  assert.equal(classify(push('pwm1:m:Other note')).events[0].duplicate,false);
});
test('public mail subject, ordered chunks and exact parent reference',()=>{
  const r=classify(push('pwm1:s:'+encode('A subject')),push('pwm1:r:'+ref),push('pwm1:m:one\n'),push('pwm1:m:two'));
  assert.equal(r.title,'A subject');
  assert.equal(r.events[0].text,'one\ntwo');
  assert.equal(r.events[0].reference,ref);
  assert.equal(classify(push('pwm1:r:https://example.test')).events.length,0);
});
test('paid reaction references and registry events do not imply ownership',()=>{
  const r=classify(push('pwb1:like:'+ref),push('pwid1:r2:'+encode('Alice')+':owner:receiver'),push('pwdns1:page1:some-name:opaque'));
  assert.equal(r.events[0].label,'Boost like');
  assert.equal(r.events[0].reference,ref);
  assert.equal(r.events[1].subject,'Alice');
  assert.equal(r.events[2].label,'DNS registry · Page reference');
  assert.equal(r.events[1].owner,undefined);
});
test('substring, OP_RETURN asm, malformed script, non-data and unsupported JSON are not interpreted',()=>{
  assert.equal(classify(push('hello pwm1:m:word')),null);
  assert.equal(classify({scriptpubkey_asm:'OP_RETURN 70776d313a6d3a',scriptpubkey:'76'}),null);
  assert.equal(classify({scriptpubkey:'6a4caa70776d313a6d3a'}),null);
  assert.equal(classify(push('pwm1:m:ok')).events[0].text,'ok');
  assert.equal(classify(push('pwb1:post:'+encode('{"v":2,"text":"no"}'))).events.length,0);
  assert.equal(classify(push('pwb1:reply:broken:'+encode('{"v":1,"text":"no"}'))).events.length,0);
  assert.deepEqual(Array.from(pow.hint(['pwm1','pwb1','constructor','pwm1'])),['Public mail','Boost']);
  assert.doesNotMatch(load('js/chisel.bitcoin-pow.js'),/innerHTML|insertAdjacentHTML|fetch\(/);
});
test('both views load the shared Bitcoin module before their controllers',()=>{
  for(const [path,consumer] of [['index.html','chisel.portal.js'],['bitcoin.html','chisel.bitcoin-view.js']]){
    const src=load(path);
    assert.ok(src.indexOf('chisel.bitcoin-pow.js?')>0&&src.indexOf('chisel.bitcoin-pow.js?')<src.indexOf(consumer+'?'));
  }
});

test('legacy Boost tips expose only a positive integer declared amount and a transaction reference',()=>{
  const tip=classify(push('pwb1:tip:'+ref+':546'),push('pwm1:m:Tip memo'));
  assert.equal(tip.label,'Boost tip');
  assert.equal(tip.events[0].declaredAmount,'546');
  assert.equal(tip.events[0].reference,ref);
  for(const amount of ['0','0.1','-1','546:token','abc'])assert.equal(classify(push('pwb1:tip:'+ref+':'+amount)).events.length,0);
});
