import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const window={}; vm.runInNewContext(await readFile(new URL('../js/chisel.metaid.js',import.meta.url),'utf8'),{window,URL});
const api=window.CHISEL_METAID, pin='fbf823cc99698ebda03f039b28187b5971c5840eed846907f16969d0bc62393di0';
test('SimpleBuzz retains original content and resolves native references',()=>{
 const raw={content:'5\r\n  pin://'+pin,contentType:'text/plain;utf-8',attachments:['metafile://'+pin+'.jpg'],quotePin:pin};
 const m=api.simpleBuzz(raw,'/protocols/simplebuzz');
 assert.equal(m.content,raw.content);assert.equal(m.value,raw);
 assert.equal(m.quote.href,'https://man.metaid.io/pin/'+pin);
 const a=api.reference(raw.attachments[0]);assert.equal(a.image,true);assert.equal(a.stream,'https://man.metaid.io/stream/'+pin);
 assert.equal(api.reference('javascript:alert(1)'),null);
 assert.equal(api.reference('metafile://'+pin+'.svg').image,false);
 assert.equal(api.simpleBuzz({...raw,contentType:'text/html'},'/protocols/simplebuzz'),null);
 assert.equal(api.simpleBuzz(raw,'/other'),null);
});
test('ledger text stays text; native references become anchors without fetching',()=>{
 const doc={createTextNode:text=>({text}),createElement:tag=>({tag,style:{},children:[],appendChild(x){this.children.push(x)},addEventListener(){}})};
 const box=doc.createElement('div');api.appendText(doc,box,'<img onerror=alert(1)>\n pin://'+pin);
 assert.equal(box.children[0].text,'<img onerror=alert(1)>\n ');
 assert.equal(box.children[1].tag,'a');assert.equal(box.children[1].href,'https://man.metaid.io/pin/'+pin);
 const view=api.render(doc,api.simpleBuzz({content:'5',attachments:['metafile://'+pin+'.jpg']},'/protocols/simplebuzz'));
 assert.equal(view.children[1].children[0].text,'5');
 const item=view.children[3].children[0];assert.equal(item.children[1].textContent,'Load image');
 assert.equal(item.children.some(x=>x.tag==='img'),false);
});
