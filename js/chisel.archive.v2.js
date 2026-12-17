(function (root) {
'use strict';
const coins=new Set(['bitcoin','bsv','mvc','litecoin','digibyte','dogecoin','ravencoin','xec','evm','litecoinTestnet','bsvTestnet']);
function parse(fragment){
  if(fragment===''||fragment==='#')return {};
  if(!fragment.startsWith('#'))return null;
  const parts=fragment.slice(1).split('/'),coin=parts.shift();
  if(!coins.has(coin))return null;
  let network=coin;
  if(coin==='evm'&&parts.length) {
    const chain=parts.shift();if(!/^[1-9][0-9]*$/.test(chain))return null;network+='/'+chain;
  }
  if(!parts.length)return {network};
  if(network==='evm'||parts.length>2||!(/^(0|[1-9][0-9]*)$/).test(parts[0]))return null;
  const height=Number(parts.shift());
  if(!Number.isSafeInteger(height))return null;
  if(!parts.length)return {network,height};
  const txid=parts.shift();if(!/^[0-9a-f]{64}$/.test(txid))return null;
  return {network,height,txid};
}
function fileOf(route, mask) {
  if (![1,2,3].includes(mask)) return null;
  const ext=(mask&1)?'tx':'json';
  return route.network+'/'+Math.floor(route.height/1000)+'/'+route.height+'/'+route.txid+'.'+ext;
}
root.CHISEL_ARCHIVE_V2=Object.freeze({parse,fileOf});
if(typeof document==='undefined')return;
const data=document.getElementById('archive-source');
if(!data)return;
const source=JSON.parse(data.textContent),nav=document.getElementById('archive-nav'),
      status=document.getElementById('archive-status'),out=document.getElementById('archive-record'),
      preview=document.getElementById('archive-preview');
let active=null;
function link(container,label,href){
  const a=document.createElement('a');a.textContent=label;a.href=href;
  container.append(a);return a;
}
function links(list,to){
  const ul=document.createElement('ul');
  for(const item of list){const li=document.createElement('li');link(li,String(item),to(item));ul.append(li);}
  out.append(ul);
}
async function response(url, signal) {
  const r=await fetch(url,{signal,credentials:'omit'});
  if(!r.ok||!r.body)throw Error('Archive file unavailable (HTTP '+r.status+')');
  return r.body.getReader();
}
async function bytes(url,signal) {
  const reader=await response(url,signal),limit=16*1024*1024,parts=[];let size=0;
  for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;
    if(size>limit){await reader.cancel();throw Error('Record exceeds the inline limit; use Raw transaction.');}
    parts.push(value);
  }
  const data=new Uint8Array(size);let offset=0;for(const item of parts){data.set(item,offset);offset+=item.length;}return data;
}
async function json(path,signal) {return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(await bytes(path,signal)));}
async function show(){
  active?.abort();const ctl=new AbortController();active=ctl;
  const route=parse(location.hash);
  nav.replaceChildren();out.replaceChildren();preview.replaceChildren();
  link(nav,'Archive home','#');status.textContent='Loading archive…';
  if(!route){status.textContent='Invalid archive route.';return;}
  const {network,height,txid}=route;
  if(network)link(nav,network,'#'+network);
  if(height!==undefined)link(nav,'Block '+height,'#'+network+'/'+height);
  try{
    const base='data/index/archive-v2/';
    if(!network||height===undefined){
      const index=await json(base+'networks.json',ctl.signal);if(ctl.signal.aborted)return;
      if(!network){links(Object.keys(index).sort(),n=>'#'+n);status.textContent='Ledgers';return;}
      if(network==='evm'){links(Object.keys(index).filter(n=>n.startsWith('evm/')).sort(),n=>'#'+n);}
      else{links(index[network]||[],h=>'#'+network+'/'+h);}
      status.textContent='Block directory';return;
    }
    const records=await json(base+network+'/'+Math.floor(height/1000)+'/'+height+'.json',ctl.signal);
    if(ctl.signal.aborted)return;
    if(!txid){links(Object.keys(records).sort(),id=>'#'+network+'/'+height+'/'+id);status.textContent='Archived transactions';return;}
    const path=fileOf(route,records[txid]);if(!path)throw Error('Transaction is not in the pinned block catalog.');
    const url=new URL(path,new URL(source.rawBase,location.href)).href;
    link(nav,'Raw transaction',url);
    const raw=await bytes(url,ctl.signal);if(ctl.signal.aborted)return;
    let decoded;
    if(path.endsWith('.tx')){
      decoded=await root.CHISEL_UTXO_WIRE.decodeTransaction(raw,network==='xec'?'ecash':network);
      if(decoded.txid!==txid)throw Error('Native bytes do not match the transaction ID.');
      status.textContent='Transaction ID verified. Block inclusion not independently checked.';
    }else{
      decoded=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw));
      status.textContent='Archived JSON capture; no native transaction hash check.';
    }
    if(ctl.signal.aborted)return;
    const pre=document.createElement('pre');pre.textContent=JSON.stringify(decoded,null,2);out.append(pre);
    try {
      const summary=root.CHISEL_TRANSFORM.classifyRecord(decoded,network==='xec'?'ecash':network.split('/')[0]);
      for(const msg of summary.messages||[]){const p=document.createElement('pre');p.textContent=msg.text;preview.append(p);}
    }catch(_){}
  }catch(e){if(!ctl.signal.aborted)status.textContent=e.message;}
}
root.addEventListener('hashchange',show);show();
})(typeof globalThis!=='undefined'?globalThis:window);
