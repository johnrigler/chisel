import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

const ctx={};vm.runInNewContext(await readFile(new URL('../js/chisel.address-fingerprint.js',import.meta.url),'utf8'),ctx);
const api=ctx.CHISEL_ADDRESS_FINGERPRINT;

test('stable sixty-four unique Han symbols and named color buckets',()=>{
  assert.equal(api.glyphs.length,64);assert.equal(new Set(api.glyphs).size,64);assert.equal(api.colors.length,8);
  const a=api.fingerprint('bitcoin','1BoatSLRHtKNngkdXEeobR76b53LETtpyT');
  assert.deepEqual(JSON.parse(JSON.stringify(a)),{coin:'bitcoin',address:'1BoatSLRHtKNngkdXEeobR76b53LETtpyT',version:1,suffix:'ETtpyT',glyph:'鱼',color:'gray'});
  const p='0x306fD3e7b169Aa4ee19412323e1a5995B8c1a1f4';
  const b=api.fingerprint('polygon',p);assert.equal(b.glyph,'田');assert.equal(b.color,'purple');
  assert.equal(b.address,p.toLowerCase());assert.deepEqual(api.fingerprint('evm',p.toLowerCase(),137),b);
  assert.notEqual(api.fingerprint('ethereum',p).coin,b.coin);
});
test('short suffix can intentionally collide but full-address color is additional context',()=>{
 const suffix='26SAMH',a='1'+'A'.repeat(27)+suffix,b='1'+'B'.repeat(27)+suffix;
 const x=api.fingerprint('bitcoin',a),y=api.fingerprint('bitcoin',b);
 assert.equal(x.suffix,y.suffix);assert.equal(x.glyph,y.glyph);assert.notEqual(x.address,y.address);
 const colors=new Set(Array.from('ABCDEFGHJKLMNPQRSTUVWXYZ',v=>api.fingerprint('bitcoin','1'+v.repeat(27)+suffix).color));
 assert.ok(colors.size>1);
 assert.equal(api.fingerprint('bitcoin',a+'x'.repeat(18)),null); // not a public address, e.g. WIF shape
 assert.equal(api.fingerprint('bitcoin','a'.repeat(64)),null);
 assert.equal(api.fingerprint('bitcoin','javascript:alert(1)'),null);
 const e='ecash:qp36z7k8mqqqzqtgwsr9ape4uulswdcpxs8a8und5q';
 assert.deepEqual(api.fingerprint('ecash',e),api.fingerprint('xec',e.toUpperCase()));
 assert.deepEqual(api.fingerprint('ecash',e.slice(6)),api.fingerprint('ecash',e));
});
test('address fingerprint renders the full public address QR, accessible suffix and color',()=>{
 const make=tag=>({tag,children:[],dataset:{},setAttribute(k,v){this[k]=v;},append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x}});
 const doc={createElement:make},host=make('div');host.ownerDocument=doc;let qr='';
 function QRCode(node,options){qr=options.text;} QRCode.CorrectLevel={M:1};ctx.QRCode=QRCode;
 const address='1BoatSLRHtKNngkdXEeobR76b53LETtpyT';
 api.render(host,'bitcoin',address);
 assert.equal(qr,address);assert.equal(host.hidden,false);
 assert.equal(host.children[0].children[0]['aria-label'],'Character 鱼, gray');
 assert.equal(host.children[1].children[2].textContent,address);
 api.render(host,'bitcoin','a'.repeat(52));assert.equal(host.hidden,true);assert.equal(host.children.length,0);
});
