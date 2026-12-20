import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {webcrypto,createHash} from 'node:crypto';
import test from 'node:test';
import vm from 'node:vm';

const source = path => readFile(new URL('../'+path,import.meta.url),'utf8');
async function setup() {
  const values=new Map();
  const ctx=vm.createContext({TextDecoder,TextEncoder,crypto:webcrypto,
    localStorage:{getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)}});
  for(const path of ['js/chisel.bsv.media.js','js/chisel.portal.payload.js','js/chisel.portal.html.js'])
    vm.runInContext(await source(path),ctx);
  return {api:ctx.CHISEL_PORTAL_HTML,values};
}
const marker=Buffer.from('19HxigV4QyBv3tHpQVcUEQyq1pzZVdoAut');
function push(bytes,expected=bytes.length) {
  const head=Buffer.alloc(expected<=75?1:expected<=255?2:3);
  if(head.length===1) head[0]=expected;
  else if(head.length===2){head[0]=76;head[1]=expected;}
  else {head[0]=77;head.writeUInt16LE(expected,1);}
  return Buffer.concat([head,bytes]);
}
function record(html,truncated=false) {
  const bytes=Buffer.from(html);
  return {vout:[{n:0,scriptPubKey:{hex:Buffer.concat([Buffer.from([106]),push(marker),
    push(bytes,truncated?bytes.length+512:bytes.length),...(truncated?[]:[push(Buffer.from('text/html'))])]).toString('hex'),
    isTruncated:truncated}}]};
}
const text='<!DOCTYPE html><html><!-- Page saved with SingleFile --><title>Archived &amp; immutable</title><body><p>日本語 中文</p></body></html>';

test('native B file is identified as SingleFile, exact file bytes exclude protocol and MIME pushes', async()=>{
  const {api}=await setup();
  const [file]=api.files(record(text),true);
  assert.equal(file.format,'SingleFile HTML');
  assert.equal(file.title,'Archived & immutable');
  assert.equal(file.complete,true);
  assert.equal(file.bytes,Buffer.byteLength(text));
  assert.equal(Buffer.from(file.data).toString(),text);
  assert.equal(await api.digest(file),createHash('sha256').update(text).digest('hex'));
});
test('provider-truncated B file is labeled partial and cannot be trusted',async()=>{
  const {api}=await setup();
  const [file]=api.files(record(text,true),true);
  assert.equal(file.complete,false);
  assert.equal(file.data.length,Buffer.byteLength(text));
  assert.equal(file.bytes,file.data.length+512);
  assert.equal(await api.digest(file),'');
  assert.equal(api.trustKey('bsv:tx',file,'a'.repeat(64)),'');
});
test('once remembered, only exact complete payload, output, part and chain identity auto-preview',async()=>{
  const {api}=await setup();
  const [file]=api.files(record(text),true);
  const hash=await api.digest(file), key=api.trustKey('bsv:tx',file,hash);
  assert.equal(api.trusted(key),false);
  assert.equal(api.remember(key,true),true);
  assert.equal(api.trusted(key),true);
  const [changed]=api.files(record(text.replace('中文','English')),true);
  assert.equal(api.trusted(api.trustKey('bsv:tx',changed,await api.digest(changed))),false);
  assert.equal(api.trusted(api.trustKey('mvc:tx',file,hash)),false);
  assert.equal(api.trusted(api.trustKey('bsv:tx',{...file,part:2},hash)),false);
  assert.equal(api.remember(key,false),true);
  assert.equal(api.trusted(key),false);
});
test('ordinary OP_RETURN HTML fragment is decoded, plain text is not recast as HTML',async()=>{
  const {api}=await setup();
  const raw=html=>({vout:[{n:0,scriptPubKey:{hex:Buffer.concat([Buffer.from([106]),push(Buffer.from(html))]).toString('hex')}}]});
  assert.equal(api.files(raw('<div>Example</div>'),false)[0].format,'HTML fragment');
  assert.equal(api.files(raw('Here is a <div> example'),false).length,0);
});
test('isolated viewer never installs original HTML in an active container or enables iframe allowances',async()=>{
  const runtime=await source('js/chisel.portal.html.js');
  assert.match(runtime,/createElement\("template"\)/);
  assert.match(runtime,/input\.innerHTML = text/);
  assert.match(runtime,/content\.ownerDocument/);
  assert.match(runtime,/namespaceURI !== HTML_NS/);
  assert.match(runtime,/DROP\.has\(tag\)/);
  assert.match(runtime,/ATTRS\.has\(attr\.name\)/);
  assert.match(runtime,/tag === "img" && attr\.name === "src" && IMAGE\.test/);
  assert.match(runtime,/script-src 'none'/);
  assert.match(runtime,/connect-src 'none'/);
  assert.match(runtime,/form-action 'none'/);
  assert.match(runtime,/frame\.setAttribute\("sandbox",""\)/);
  assert.match(runtime,/frame\.setAttribute\("referrerpolicy","no-referrer"\)/);
  assert.match(runtime,/frame\.srcdoc = safeDocument\(doc,file\.text\)/);
  assert.doesNotMatch(runtime,/allow-scripts|allow-same-origin|allow-top-navigation|allow-popups/);
  assert.match(runtime,/pre\.textContent = file\.text/);
});
test('viewer is mounted as independent hydrated record detail and cached in the offline shell',async()=>{
  const portal=await source('js/chisel.portal.js'), index=await source('index.html'), sw=await source('service-worker.js');
  assert.match(portal,/updatePortalDetailPart\(view, "ledgerHtml", htmlFiles/);
  assert.match(portal,/api\.loadFile\(coin,row\.txid,partial/);
  const revision=index.match(/js\/chisel\.portal\.html\.js\?rev=([^"]+)/)[1];
  assert.ok(index.indexOf('js/chisel.portal.html.js?rev=')<index.indexOf('js/chisel.portal.js?rev='));
  assert.ok(sw.includes('js/chisel.portal.html.js?rev='+revision));
});
