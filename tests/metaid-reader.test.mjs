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

test('qualified MVC Buzz and files retain short protocol headings and decoded text',()=>{
 const prefix='bc1p20k3x2c4mglfxr5wa5sgtgechwstpld80kru2cg4gmm4urvuaqqsvapxu0:';
 const value={content:'5',contentType:'text/plain;utf-8',attachments:['metafile://'+pin+'.jpg'],quotePin:pin};
 const summary={title:'MetaID · '+prefix+'/protocols/simplebuzz',files:[{protocol:'MetaID',name:prefix+'/protocols/simplebuzz',mime:'application/json'}],opReturnText:JSON.stringify(value)};
 assert.equal(api.presentation(summary).title,'SimpleBuzz');
 assert.equal(api.presentation(summary).text,'5');
 assert.equal(api.simpleBuzz(value,summary.files[0].name).quote.pin,pin);
 assert.equal(api.presentation({files:[{protocol:'MetaID',name:prefix+'/file',mime:'image/jpeg'}]}).title,'MetaFile · JPEG');
 assert.equal(api.presentation({files:[{protocol:'MetaID',name:'/protocols/simpleanswer'}],opReturnText:JSON.stringify({content:'第一行\\n第二行'.replace('\\n','\n')})}).text,'第一行\n第二行');
 assert.equal(api.presentation({files:[{protocol:'B',name:'/protocols/simplebuzz'}]}),null);
});

test('Buzz image references are derived from the public envelope without a fetch',()=>{
 const summary={files:[{protocol:'MetaID',name:'/protocols/simplebuzz'}],opReturnText:JSON.stringify({content:'3',attachments:['metafile://'+pin+'.jpg','https://example.com/image.jpg','metafile://'+pin+'.svg']})};
 const refs=api.imageReferences(summary);
 assert.equal(refs.length,1);assert.equal(refs[0].pin,pin);
});

test('MVC discovery keeps the complete PIN and selects the explicit explorer route',()=>{
 const app='https://openagentinternet.org/browser/metaapp/'+pin;
 assert.equal(api.reference('metaapp://'+pin).href,app);
 assert.equal(api.reference('metaapp://'+pin+'.jpg'),null);
 for(const input of [pin,'pin://'+pin,'https://man.metaid.io/pin/'+pin,
   'https://openagentinternet.org/browser/pin/'+pin,app,'metaapp://'+pin,
   'https://openagentinternet.org/browser/map/simplebuzz/pin/'+pin]){
   const r=api.lookupReference(input);
   assert.equal(r.pin,pin);assert.equal(r.txid,pin.slice(0,64));
   assert.equal(r.chiselHref,'?mode=portal&coin=mvc&txid='+pin.slice(0,64));
 }
 assert.equal(api.lookupReference(app).agentHref,app);
 assert.equal(api.lookupReference('metaapp://'+pin).agentHref,app);
 assert.equal(api.lookupReference('https://openagentinternet.org/browser/map/simplebuzz/pin/'+pin).agentHref,'https://openagentinternet.org/browser/map/simplebuzz/pin/'+pin);
 assert.equal(api.lookupReference('https://evil.example/browser/pin/'+pin),null);
 assert.equal(api.lookupReference('https://openagentinternet.org@evil.example/browser/pin/'+pin),null);
 assert.equal(api.lookupReference('javascript:alert(1)'),null);
 const doc={createTextNode:text=>({text}),createElement:tag=>({tag,style:{},children:[],appendChild(x){this.children.push(x)},addEventListener(){}})};
 const box=doc.createElement('div');api.appendText(doc,box,'Open metaapp://'+pin);
 assert.equal(box.children[1].href,app);
});

test('protocol inventory counts unique MVC transactions, not file or duplicate row counts',()=>{
 const a='a'.repeat(64), b='b'.repeat(64), c='c'.repeat(64);
 const row=(txid,files)=>({coin:'mvc',txid,summary:{files}});
 const file=name=>({protocol:'MetaID',name});
 const r=api.inventory([row(a,[file('/protocols/simplegroupchat'),file('/protocols/simplegroupchat'),file('owner:/info/chatskills')]),row(a,[file('/protocols/simplegroupchat')]),row(b,[file('/protocols/metaapp')]),row(c,[]),{...row(b,[file('/info/name')]),coin:'bsv'},{...row(c,[file('/info/name')]),draftRecord:true}]);
 assert.equal(r.total,3);assert.equal(r.recognized,2);assert.equal(r.unclassified,1);
 assert.equal(r.paths.find(p=>p.path==='/protocols/simplegroupchat').count,1);
 assert.equal(r.paths.find(p=>p.path==='/info/chatskills').samples[0],a);
 assert.equal(api.protocolPath('owner:/protocols/skill/version'),'/protocols/skill/version');
 assert.equal(api.protocolPath('/other'), '');
 assert.equal(api.identityReference('metaid://idq1mv82s602gs65yj3uzcqn6ksjplvsg4aj6834y3').id,'idq1mv82s602gs65yj3uzcqn6ksjplvsg4aj6834y3');
 assert.equal(api.identityReference(pin),null);
 assert.equal(api.simpleBuzz({content:'deadbeef',encryption:'aes'},'/protocols/simplebuzz'),null);
});

test('SimpleNote presents the exact Markdown body and distinct source PINs safely',()=>{
 const value={title:'Evidence',subtitle:'Test',contentType:'text/markdown',encryption:'0',tags:['验收'],content:'## Test\n\n- [AI_Sunny](pin://'+pin+')\n'+ '<script>alert(1)</script>\n pin://'+pin};
 const model=api.simpleNote(value,'/protocols/simplenote');
 assert.equal(model.content,value.content);assert.equal(model.sources.length,1);
 assert.equal(model.sources[0].label,'AI_Sunny');assert.equal(model.sources[0].pin,pin);
 const summary={files:[{protocol:'MetaID',name:'/protocols/simplenote'}],opReturnText:JSON.stringify(value)};
 assert.equal(api.presentation(summary).title,'Evidence');assert.equal(api.presentation(summary).text,value.content);
 assert.equal(api.simpleNote({...value,encryption:'aes'},'/protocols/simplenote'),null);
 assert.equal(api.simpleNote({...value,contentType:'text/html'},'/protocols/simplenote'),null);
 const doc={createTextNode:text=>({text}),createElement:tag=>({tag,style:{},children:[],appendChild(x){this.children.push(x)},addEventListener(){}})};
 const view=api.renderNote(doc,model,{recordHref:id=>'?txid='+id});
 const pre=view.children.find(x=>x.tag==='pre');
 assert.ok(pre.children.some(x=>x.text?.includes('<script>alert(1)</script>')));
 assert.equal(pre.children.some(x=>x.tag==='script'),false);
 const list=view.children.find(x=>x.tag==='ul');
 assert.equal(list.children[0].children[0].textContent,'AI_Sunny');
 assert.equal(list.children[0].children[2].href,'?txid='+pin.slice(0,64));
});
