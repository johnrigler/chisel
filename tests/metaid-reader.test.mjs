import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const window={}; vm.runInNewContext(await readFile(new URL('../js/chisel.metaid.js',import.meta.url),'utf8'),{window,URL,TextDecoder,AbortController,AbortSignal});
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

test('opening a Buzz loads its valid raster attachment once, then offers a thumbnail from decoded pixels',async()=>{
 const make=tag=>({tag,style:{},children:[],events:{},appendChild(x){this.children.push(x)},addEventListener(k,fn){this.events[k]=fn;},remove(){this.removed=true;}});
 const doc={createElement:make,createTextNode:text=>({text})};
 const invalid='fe'.repeat(32)+'i0',second='ab'.repeat(32)+'i0';
 const guarded=[],loaded=[],ready=[];
 const model=api.simpleBuzz({content:'Buzz!',attachments:['metafile://'+pin+'.jpg','metafile://'+invalid+'.png','metafile://'+second+'.svg','https://example.com/unknown.jpg']},'/protocols/simplebuzz');
 const view=api.render(doc,model,{autoLoadImages:true,allowImage:async ref=>{guarded.push(ref.pin);if(ref.pin===invalid)throw Error('blocked');},loadImage:(img,ref)=>{loaded.push(ref.pin);img.src='https://archive.example/image.jpg';return true;},imageReady:(img,ref)=>ready.push(ref.pin)});
 await new Promise(resolve=>setImmediate(resolve));
 assert.deepEqual(guarded,[pin,invalid]);assert.deepEqual(loaded,[pin]);
 const items=view.children[3].children,img=items[0].children.find(x=>x.tag==='img');
 assert.equal(img.src,'https://archive.example/image.jpg');assert.equal(img.hidden,true);
 img.naturalWidth=400;img.naturalHeight=300;img.events.load();
 assert.equal(img.hidden,false);assert.equal(items[0].children[1].hidden,true);assert.deepEqual(ready,[pin]);
 assert.equal(items[1].children.some(x=>x.tag==='img'),false);
 assert.equal(items[1].children[1].textContent,'Image unavailable');
 assert.equal(items[2].children.some(x=>x.tag==='img'),false);assert.equal(items[3].children.some(x=>x.tag==='img'),false);
});

test('auto-loading uses the known MetaID raster stream if archive image is absent and supports retry',async()=>{
 const make=tag=>({tag,style:{},children:[],events:{},appendChild(x){this.children.push(x)},addEventListener(k,fn){this.events[k]=fn;},remove(){this.removed=true;}});
 const view=api.render({createElement:make,createTextNode:text=>({text})},api.simpleBuzz({content:'x',attachments:['metafile://'+pin+'.png']},'/protocols/simplebuzz'),{autoLoadImages:true,allowImage:async()=>{},loadImage:()=>false});
 await new Promise(resolve=>setImmediate(resolve));
 const item=view.children[3].children[0],button=item.children[1],img=item.children[2];
 assert.equal(img.src,'https://man.metaid.io/stream/'+pin);
 assert.equal(img.referrerPolicy,'no-referrer');img.events.error();await new Promise(resolve=>setImmediate(resolve));
 assert.equal(img.removed,true);assert.equal(button.disabled,false);assert.equal(button.textContent,'Retry image');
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

test('MVC textual PINs map the i0 carrier to the exact vout1 envelope',()=>{
 const first='3da11cb0cf52f00b10365ef242508bc99e55f5635c3cf11217982e6aa8234b0ai0';
 const second='65350644686f7d803c620745f06127e46eadc776871518eab3636496c1e1d8a5i0';
 const push=text=>{
   const b=Buffer.from(text);
   const head=b.length<76 ? [b.length] : b.length<256 ? [76,b.length] : [77,b.length%256,b.length>>8];
   return Buffer.concat([Buffer.from(head),b]);
 };
 const tx=(id,path,payload,options={})=>({coin:'mvc',txid:id.slice(0,64),vout:[
   {n:0,valueSat:'1',scriptPubKey:{hex:'76a914'+'11'.repeat(20)+'88ac'}},
   {n:1,valueSat:'0',scriptPubKey:{hex:Buffer.concat([Buffer.from([0,106]),
     ...['metaid','create',path,options.encryption??'0','1.0.0',options.mime||'application/json',JSON.stringify(payload)].map(push)]).toString('hex')}}
 ]});
 const q=tx(first,'/protocols/simplequestion',{title:'Question',content:'<img src="https://host.invalid/x">'});
 const a=tx(second,'/protocols/simpleanswer',{content:'Response',answerTo:first});
 const result=api.mvcPinText(first,q);
 assert.equal(result.content,'<img src="https://host.invalid/x">','returned only as text, not decoded HTML');
 assert.equal(api.mvcPinText(second,a).answerTo,first);
 assert.equal(api.mvcPinText(second,q),null);
 assert.equal(api.mvcPinText(first.replace(/i0$/,'i1'),q),null);
 assert.equal(api.mvcPinText(first,{...q,coin:'bsv'}),null);
 assert.equal(api.mvcPinText(first,{...q,vout:[q.vout[1],q.vout[0]]}),null);
 assert.equal(api.mvcPinText(first,tx(first,'/protocols/simplequestion',{content:'x'},{encryption:'1'})),null);
 assert.equal(api.mvcPinText(first,tx(first,'/protocols/simplequestion',{content:'x'},{mime:'text/html'})),null);
 assert.equal(api.mvcPinText(first,{...q,vout:[{...q.vout[0],valueSat:'0'},q.vout[1]]}),null);
});

test("MVC archive reader uses a deployed pin, bounded canonical custody and the native decoder", async()=>{
 const year=2026, revision="1".repeat(40), id="a".repeat(64), pin=id+"i0";
 const annual="https://johnrigler.github.io/chisel_2026/";
 const raw="https://raw.githubusercontent.com/johnrigler/chisel_2026/"+revision+"/";
 const path="mvc/203/203497/"+id+".tx", shard=raw+"data/index/custody/aa.json", index=annual+"data/index/archive-v2/mvc/203/203497.json";
 const payload=Buffer.from(JSON.stringify({title:"Question",content:"Native record"}));
 const fields=["metaid","create","/protocols/simplequestion","0","1.0.0","application/json"].map(x=>Buffer.from(x)).concat(payload);
 const script=Buffer.concat([Buffer.from("006a","hex"),...fields.map(x=>Buffer.concat([Buffer.from([x.length]),x]))]).toString("hex");
 const native={txid:id,coin:"mvc",vout:[{n:0,valueSat:"1",scriptPubKey:{hex:"76a914"+"aa".repeat(20)+"88ac"}},
  {n:1,valueSat:"0",scriptPubKey:{hex:script}}]};
 const visited=[], stop=new AbortController();
 const request=async (url,opts)=>{
  visited.push(url); assert.equal(opts.redirect,"error"); assert.equal(opts.credentials,"omit");
  if(url===annual)return new Response('<script type="application/json" id="archive-source">'+JSON.stringify({revision,rawBase:raw})+'</script>');
  if(url===shard)return Response.json({schema:"chisel-custody-shard-v1",year,prefix:"aa",pathBase:"root",records:[{coin:"mvc",txid:id,paths:[path],archivePathBase:"root"}]});
  if(url===index)return Response.json({[id]:1});
  if(url===raw+path)return new Response(Uint8Array.of(4,7));
  throw Error("unexpected network call");
 };
 const resolve=api.mvcArchiveReader(year,{request,signal:stop.signal,decode:async (bytes,coin)=>{
  assert.deepEqual([...bytes],[4,7]);assert.equal(coin,"mvc");return native;
 }});
 assert.equal(await resolve(id+"i1"),null);
 assert.equal(visited.length,0);
 const same=resolve(pin); assert.equal(resolve(pin),same);
 const item=await same;
 assert.equal(item.content,"Native record");assert.equal(item.record,annual+"#mvc/203497/"+id);
 assert.equal(item.path,"/protocols/simplequestion");assert.equal(item.archivePath,path);
 assert.deepEqual(visited,[annual,shard,index,raw+path]);
 stop.abort();assert.equal(await resolve(pin),null);
 const wrong=api.mvcArchiveReader(year,{request:async(url,options)=>{
  if(url===annual)return new Response('<script type="application/json" id="archive-source">'+JSON.stringify({revision,rawBase:"https://foreign.invalid/"})+'</script>');
  return request(url,options);
 },decode:()=>{throw Error("foreign decode");}});
 assert.equal(await wrong(pin),null);
});

test("MVC PIN previews drain a bounded two-reader queue instead of abandoning the third PIN",async()=>{
 const year=2026, revision="2".repeat(40), annual="https://johnrigler.github.io/chisel_2026/";
 const raw="https://raw.githubusercontent.com/johnrigler/chisel_2026/"+revision+"/";
 const publication='<script type="application/json" id="archive-source">'+JSON.stringify({revision,rawBase:raw})+'</script>';
 const pins=["aa","bb","cc","dd","ee"].map(prefix=>prefix.repeat(32)+"i0");
 let active=0,maxActive=0,publications=0;
 const visited=[];
 const resolve=api.mvcArchiveReader(year,{request:async url=>{
  if(url===annual){publications++;return new Response(publication);}
  const prefix=url.match(/custody\/([a-f0-9]{2})\.json$/)?.[1];
  assert.ok(prefix);visited.push(prefix);
  active++;maxActive=Math.max(maxActive,active);
  await new Promise(resolve=>setImmediate(resolve));
  active--;
  return Response.json({schema:"chisel-custody-shard-v1",year,prefix,pathBase:"root",records:[]});
 },decode:()=>{throw Error("missing PIN must not be decoded");}});
 const requests=pins.map(resolve);
 assert.equal(resolve(pins[2]),requests[2],"queued PINs share the in-flight promise");
 assert.deepEqual(await Promise.all(requests),pins.map(()=>null));
 assert.deepEqual(visited,["aa","bb","cc","dd","ee"]);
 assert.equal(maxActive,2);assert.equal(publications,1);
 await resolve("ff".repeat(32)+"i0");
 assert.equal(visited.at(-1),"ff","settled work releases its slot");
 for(let i=0;i<40;i++)await resolve(i.toString(16).padStart(64,"0")+"i0");
 assert.equal(visited.length,32,"a record cannot cause unbounded prefetch");
});

test("MVC PIN previews can retry a failed publication lookup and cancel queued work",async()=>{
 const year=2026, revision="3".repeat(40), annual="https://johnrigler.github.io/chisel_2026/";
 const raw="https://raw.githubusercontent.com/johnrigler/chisel_2026/"+revision+"/";
 const publication='<script type="application/json" id="archive-source">'+JSON.stringify({revision,rawBase:raw})+'</script>';
 const id="ab".repeat(32)+"i0";
 let calls=0,shards=0;
 const retry=api.mvcArchiveReader(year,{request:async url=>{
  if(url===annual){if(++calls===1)throw Error("temporary failure");return new Response(publication);}
  shards++;return Response.json({schema:"chisel-custody-shard-v1",year,prefix:"ab",pathBase:"root",records:[]});
 },decode:()=>{throw Error("unexpected decode");}});
 assert.equal(await retry(id),null);
 assert.equal(await retry(id),null);
 assert.equal(calls,2);assert.equal(shards,1,"a failed publication promise must not poison later lookups");
 const stop=new AbortController();let release,started=0;
 const canceled=api.mvcArchiveReader(year,{signal:stop.signal,request:async url=>{
  if(url===annual)return new Promise(resolve=>{release=()=>resolve(new Response(publication));started++;});
  throw Error("no shard should be fetched after cancellation");
 },decode:()=>{throw Error("unexpected decode");}});
 const tasks=[id,"cd".repeat(32)+"i0","ef".repeat(32)+"i0"].map(canceled);
 stop.abort();assert.equal(await tasks[2],null);assert.equal(started,1);
 release();assert.deepEqual(await Promise.all(tasks),[null,null,null]);
});

test('archived PINs expand in place while keeping the explicit original link and plaintext', async()=>{
 const doc={createTextNode:text=>({text}),createElement:tag=>({tag,style:{},children:[],
   appendChild(x){this.children.push(x)},setAttribute(){},addEventListener(){}})};
 const record='https://johnrigler.github.io/chisel_2026/#mvc/203497/'+pin.slice(0,64),seen=[];
 const view=api.render(doc,api.simpleBuzz({content:'Before pin://'+pin+' after.'},'/protocols/simplebuzz'),{
   resolvePin:async k=>{seen.push(k);return {title:'Question',content:'<img src=evil>',record,path:'/protocols/simplequestion'};}
 });
 await Promise.resolve();
 const box=view.children[1],details=box.children[1],body=details.children[1];
 assert.equal(box.tag,'div');assert.equal(box.children[0].text,'Before ');
 assert.equal(details.tag,'details');assert.equal(details.open,undefined);
 assert.equal(body.children[0].textContent,'Archived MVC question');
 assert.equal(body.children[1].href,'https://man.metaid.io/pin/'+pin);
 assert.equal(body.children[3].textContent,'<img src=evil>');
 assert.equal(body.children[4].href,record);
 assert.deepEqual(seen,[pin]);
});
