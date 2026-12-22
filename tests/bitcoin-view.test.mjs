import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
const ctx=vm.createContext({URL,TextDecoder,fetch(){throw new Error("Unexpected network");}});
for(const path of ['chisel.portal.payload','chisel.youtube-player','chisel.bitcoin-view']){
  vm.runInContext(readFileSync(new URL('../js/'+path+'.js',import.meta.url),'utf8'),ctx);
}
const V=ctx.CHISEL_BITCOIN_VIEW;
test('mainnet lookup and confirmed balance are independent from pending change',()=>{
  const address='1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH';
  assert.equal(V.target(address).key,'address');
  assert.equal(V.target('a'.repeat(64)).key,'tx');
  assert.equal(V.target('javascript:alert(1)'),null);
  assert.equal(V.target('bc1Qx'+'x'.repeat(30)),null);
  assert.equal(V.target('m'+'a'.repeat(32)),null);
  const t=V.totals({address,chain_stats:{funded_txo_sum:8999,spent_txo_sum:0,funded_txo_count:1,spent_txo_count:0},
    mempool_stats:{funded_txo_sum:8111,spent_txo_sum:8999}},address);
  assert.equal(V.btc(t.confirmed),'0.00008999 BTC');
  assert.equal(V.btc(t.pending),'−0.00000888 BTC');
  assert.equal(V.btc(null),'—');
  assert.throws(()=>V.totals({address:'different'},address));
});
test('script-only OP_RETURN extraction yields validated HTTP links and inert markup',()=>{
  const source='https://youtu.be/jNQXAC9IVRw';
  const bytes=Buffer.from(source);
  const p=V.payload({scriptpubkey:'6a'+bytes.length.toString(16).padStart(2,'0')+bytes.toString('hex')});
  assert.equal(p.text,source);
  assert.equal(p.hrefs[0],source);
  assert.equal(V.payload({scriptpubkey:'6a4c80ff'}).hrefs.length,0);
  assert.equal(V.payload({scriptpubkey:'6a02ffff'}).hrefs.length,0);
  assert.equal(V.payload({scriptpubkey_asm:'OP_RETURN deadbeef',scriptpubkey:'76'}),null);
  assert.deepEqual(Array.from(V.links('<img src=x onerror=alert(1)> https://safe.example/foo javascript:alert(1) https://user:pw@bad.example/ https://bad.example\\oops')),['https://safe.example/foo']);
});
test('address explorer does not execute payload markup or submit transactions',()=>{
  const js=readFileSync(new URL('../js/chisel.bitcoin-view.js',import.meta.url),'utf8');
  const html=readFileSync(new URL('../bitcoin.html',import.meta.url),'utf8');
  assert.doesNotMatch(js,/innerHTML|insertAdjacentHTML|eval\(/);
  assert.doesNotMatch(js,/method:\s*["']POST["']/);
  assert.match(html,/connect-src https:\/\/mempool.space https:\/\/blockstream.info https:\/\/rigler.org\/fileproxy\/youtube-metadata /);
  assert.match(js,/rel="noopener noreferrer"/);
});

test('latest YouTube link requires this address as an input and drops share tracking',()=>{
  const a='1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH', other='1BoatSLRHtKNngkdXEeobR76b53LETtpyT';
  function post(from,id,text){
    const b=Buffer.from(text);
    return {txid:id.repeat(64),vin:[{prevout:{scriptpubkey_address:from}}],vout:[
      {scriptpubkey:'6a'+(b.length<=75?'':'4c')+b.length.toString(16).padStart(2,'0')+b.toString('hex')}
    ],status:{confirmed:false}};
  }
  const incoming=post(other,'a','https://youtu.be/jNQXAC9IVRw');
  const lookalike=post(a,'b','https://www.youtube.com.redirect.invalid/watch?v=jNQXAC9IVRw');
  const redirect=post(a,'c','https://www.youtube.com/redirect?q=https://bad.example/');
  const proper=post(a,'d','https://www.youtube.com/live/jNQXAC9IVRw?si=abc');
  const feature=V.latestYoutube([incoming,lookalike,redirect,proper],a);
  assert.equal(feature.txid,'d'.repeat(64));
  assert.equal(feature.href,'https://www.youtube.com/watch?v=jNQXAC9IVRw');
  assert.equal(V.latestYoutube([incoming,lookalike,redirect],a),null);
});

test('transaction thumbnails use a fixed YouTube image host and only canonical video IDs',()=>{
  const expected='https://i.ytimg.com/vi/jNQXAC9IVRw/hqdefault.jpg';
  assert.equal(V.youtubePreview('https://youtu.be/jNQXAC9IVRw?si=tracking').thumbnail,expected);
  assert.equal(V.youtubePreview('https://www.youtube.com/watch?v=jNQXAC9IVRw').thumbnail,expected);
  for(const url of [
    'https://youtube.com.bad.example/watch?v=jNQXAC9IVRw',
    'https://name@www.youtube.com/watch?v=jNQXAC9IVRw',
    'https://www.youtube.com:4430/watch?v=jNQXAC9IVRw',
    'https://www.youtube.com/redirect?v=jNQXAC9IVRw',
    'http://youtu.be/jNQXAC9IVRw',
    'https://bad.example/a.png','javascript:alert(1)'
  ])assert.equal(V.youtubePreview(url),null,url);
  const contents=Array.from({length:14},(_,i)=>({hrefs:[i===12?'https://youtu.be/jNQXAC9IVRw':'https://bad.example/a.png']}));
  assert.equal(V.transactionPreview(contents),null);
  assert.equal(V.transactionPreview(contents.slice(1)).thumbnail,expected);
});


test('metadata is a display-only field set and FileProxy must echo the requested video',()=>{
  const id='jNQXAC9IVRw';
  const fields={title:'A video',authorName:'A channel',provider:'YouTube',videoId:id,html:'<script>ignored</script>',thumbnailUrl:'https://untrusted.example/a.png'};
  const actual=V.metadataFields(fields,id,'fileproxy');
  assert.equal(actual.title,'A video');
  assert.equal(actual.authorName,'A channel');
  assert.deepEqual(Object.keys(actual),['title','authorName']);
  assert.equal(V.metadataFields({...fields,videoId:'different'},id,'fileproxy'),null);
  assert.equal(V.metadataFields({...fields,provider:'unrelated'},id,'fileproxy'),null);
  assert.equal(V.metadataFields({title:'  Off-chain\u202e title',provider_name:'YouTube'},id,'youtube').title,'Off-chain title');
});
