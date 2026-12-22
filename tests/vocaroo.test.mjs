import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const ctx=vm.createContext({URL,URLSearchParams});
vm.runInContext(readFileSync(new URL('../js/chisel.vocaroo.js',import.meta.url),'utf8'),ctx);
const a=ctx.CHISEL_VOCAROO,id='1bBXSoSaOpv8';
test('recognize only exact public HTTPS recording URLs and canonical media endpoint',()=>{
  assert.equal(a.recording('https://voca.ro/'+id),id);
  assert.equal(a.recording('https://vocaroo.com/'+id+'?a=b'),id);
  for(const u of ['https://voca.ro.bad.test/'+id,'https://bad.test/?vocaroo.com/'+id,'https://evil@vocaroo.com/'+id,'http://voca.ro/'+id,'https://vocaroo.com:4431/'+id,'https://vocaroo.com/a/'+id]) assert.equal(a.recording(u),'');
  assert.equal(a.media(id),'https://media.vocaroo.com/mp3/'+id);
  assert.deepEqual(Array.from(a.fromLinks(['https://voca.ro/'+id,'https://vocaroo.com/'+id])),[id]);
  assert.equal(a.media('../x'),'');
});
test('a reader URL preserves an optional Bitcoin reference without executing it',()=>{
  const url=new URL(a.readerUrl(id,'https://johnrigler.github.io/chisel/index.html','a'.repeat(64)));
  assert.equal(url.pathname,'/chisel/vocaroo.html');
  assert.equal(new URLSearchParams(url.hash.slice(1)).get('tx'),'a'.repeat(64));
});
test('MP3 header check rejects text and HTML responses',()=>{
  assert.equal(a.mp3Header([73,68,51,0]),true);
  assert.equal(a.mp3Header([255,251,144,0]),true);
  assert.equal(a.mp3Header([60,104,116,109]),false);
});
