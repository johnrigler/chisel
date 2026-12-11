import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

test('inline image error is copyable and survives rebuilding the expanded record', async () => {
  const source=await readFile(new URL('../js/chisel.portal.explore.js',import.meta.url),'utf8');
  let copied='';
  class Element {
    constructor(doc,tag){this.ownerDocument=doc;this.tagName=tag;this.children=[];this.style={};this.isConnected=true;}
    set textContent(value){this.text=value;this.children=[];}
    get textContent(){return this.text||'';}
    appendChild(child){this.children.push(child);return child;}
    append(...children){children.forEach(child=>this.appendChild(child));}
    setAttribute(){}
    removeAttribute(){}
  }
  const doc={createElement:tag=>new Element(doc,tag)};
  const file={mime:'image/jpeg',protocol:'B',bytes:84764,output:0,part:0,mimeSource:'signature',complete:false};
  const root={document:doc,CHISEL_PORTAL_STORE:{canonicalCoinForRow:()=> 'bsv'},CHISEL_BSV_MEDIA:{files:()=>[file]},
    navigator:{clipboard:{writeText:async text=>{copied=text;}}},setTimeout:()=>{}};
  vm.runInNewContext(source,{window:root,WeakMap,Map,URL,Blob,AbortSignal});
  const row={coin:'bsv',txid:'ab'.repeat(32),raw:{}};
  const explore=root.CHISEL_PORTAL_EXPLORE, first=doc.createElement('div');
  explore.appendInlineBsvMedia(first,row);
  const [,,,retry]=first.children[0].children;
  const event={preventDefault(){},stopPropagation(){}};
  // Inline onclick starts the asynchronous load; this missing-module error is synchronous.
  retry.onclick(event);
  const status=first.children[0].children[2], copy=status.children[0];
  assert.match(status.textContent,/Image recovery module is unavailable/);
  assert.equal(retry.textContent,'RETRY IMAGE');
  await copy.onclick(event);
  assert.match(copied,/84,764 bytes/);
  assert.match(copied,new RegExp(row.txid));
  const second=doc.createElement('div');explore.appendInlineBsvMedia(second,{...row,raw:{}});
  assert.equal(second.children[0].children[2].textContent,copied);
  assert.equal(second.children[0].children[3].textContent,'RETRY IMAGE');
});
