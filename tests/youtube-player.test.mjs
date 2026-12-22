import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const source=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const context=vm.createContext({URL});
vm.runInContext(source('js/chisel.youtube-player.js'),context);
const api=context.CHISEL_YOUTUBE_PLAYER;
const id='3KBjOJaS_6g';
test('strict media references preserve case and time, discard tracking parameters',()=>{
  assert.equal(api.parse('https://youtu.be/'+id+'?si=tracking&t=1m30s').href,'https://www.youtube.com/watch?v='+id+'&t=90s');
  assert.equal(api.embedURL('https://youtu.be/'+id+'?si=tracking&t=90'),'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&start=90');
  for(const url of ['https://evil.example/?v='+id,'https://www.youtube.com.example/watch?v='+id,'https://www.youtube.com/redirect?v='+id,'https://username@www.youtube.com/watch?v='+id,'javascript:alert(1)','https://youtu.be/'+id+'/extra'])assert.equal(api.parse(url),null);
  assert.equal(api.fromLinks(['https://youtu.be/'+id,'https://www.youtube.com/watch?v='+id+'&si=a','https://youtu.be/'+id+'?t=30']).length,2);
});
test('no player before click; only one player remains and fallback is always usable',()=>{
  const made=[];
  const doc={createElement(tag){const el={tag,children:[],hidden:false,attributes:{},
    append(...nodes){this.children.push(...nodes)},replaceChildren(...nodes){this.children=nodes},
    setAttribute(k,v){this.attributes[k]=v}};made.push(el);return el;}};
  const first=api.card('https://youtu.be/'+id,doc),second=api.card('https://youtu.be/jNQXAC9IVRw',doc);
  const p1=first.children[0].children[0],p2=second.children[0].children[0],host=first.children[1];
  assert.equal(made.filter(n=>n.tag==='iframe').length,0);
  assert.equal(first.children[0].children[1].href,'https://www.youtube.com/watch?v='+id);
  p1.onclick();
  assert.equal(host.hidden,false);assert.equal(host.children[0].referrerPolicy,'origin');
  assert.match(host.children[0].src,/^https:\/\/www\.youtube-nocookie\.com\/embed\//);
  p2.onclick();assert.equal(host.children.length,0);assert.equal(host.hidden,true);
  const host2=second.children[1];assert.equal(host2.children.length,1);
  p2.onclick();assert.equal(host2.children.length,0);assert.equal(host2.hidden,true);
});
test('both readers load the common player before the consumer; SW caches static assets only',()=>{
  for(const [path,consumer] of [['index.html','chisel.portal.js'],['bitcoin.html','chisel.bitcoin-view.js']]){
    const s=source(path);assert.ok(s.indexOf('js/chisel.youtube-player.js?rev=')>0);
    assert.ok(s.indexOf('js/chisel.youtube-player.js?rev=')<s.indexOf('js/'+consumer+'?rev='));
  }
  assert.match(source('bitcoin.html'),/frame-src https:\/\/www.youtube-nocookie.com;/);
  assert.match(source('service-worker.js'),/js\/chisel.youtube-player.js\?rev=/);
  assert.match(source('js/chisel.portal.js'),/updatePortalDetailPart\(view, "youtube",\s*JSON.stringify\(youtubeRefs\)/);
  assert.doesNotMatch(source('js/chisel.youtube-player.js'),/innerHTML|insertAdjacentHTML|eval\(/);
});
