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
function jsonIdentityStatus(decoded,route){
  if(!decoded||typeof decoded!=='object'||Array.isArray(decoded))return 'missing';
  const tx=decoded.tx||decoded, summary=decoded.summary||{};
  const claims=[decoded.txid,tx.txid,summary.txid].filter(Boolean);
  if(!claims.length)claims.push(...[decoded.hash,tx.hash].filter(Boolean));
  if(claims.some(v=>String(v).toLowerCase().replace(/^0x/,'')!==route.txid))return 'mismatch';
  if(route.network.startsWith('evm/')){
    const chain=Number(route.network.split('/')[1]);
    if([decoded.chainId,tx.chainId,summary.chainId].some(v=>v!=null&&Number(v)!==chain))return 'mismatch';
  }
  return claims.length?'present':'missing';
}
function claimedIdentity(decoded,route){return jsonIdentityStatus(decoded,route)==='present';}
function recordLinks(messages){
  const urls=new Set();
  for(const message of messages||[]){
    for(const match of String(message.text||'').matchAll(/https?:\/\/[^\s<>"']+/g)){
      try{
        const u=new URL(match[0]);
        if(['http:','https:'].includes(u.protocol)&&!u.username&&!u.password)urls.add(u.href);
      }catch(_){}
      if(urls.size>=20)return [...urls];
    }
  }
  return [...urls];
}
const blockKinds=['image','text','json','yaml','code','file','encrypted'];
function blockCards(ids, catalog, revision){
  const rows=catalog?.revision===revision&&catalog.records&&typeof catalog.records==='object'?catalog.records:{};
  return ids.map(id=>{
    const r=rows[id];
    const kind=blockKinds.includes(r?.kind)?r.kind:'generic';
    return {id,kind,title:kind==='generic'?'Archived transaction':String(r.title||r.label||(kind==='image'?'View archived image':kind[0].toUpperCase()+kind.slice(1)+' record')).slice(0,120),
      text:kind==='generic'?'':typeof r.text==='string'?r.text.slice(0,240):'',
      bytes:kind!=='generic'&&Number.isSafeInteger(r.bytes)&&r.bytes>=0?r.bytes:null};
  }).sort((a,b)=>(blockKinds.includes(a.kind)?blockKinds.indexOf(a.kind):99)-(blockKinds.includes(b.kind)?blockKinds.indexOf(b.kind):99)||a.id.localeCompare(b.id));
}
root.CHISEL_ARCHIVE_V2=Object.freeze({parse,fileOf,claimedIdentity,recordLinks,blockCards});
if(typeof document==='undefined')return;
const data=document.getElementById('archive-source');
if(!data)return;
const source=JSON.parse(data.textContent),nav=document.getElementById('archive-nav'),
      status=document.getElementById('archive-status'),out=document.getElementById('archive-record'),
      preview=document.getElementById('archive-preview');
let active=null, imageURL=null;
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
  active?.abort();if(imageURL){URL.revokeObjectURL(imageURL);imageURL=null;}
  const ctl=new AbortController();active=ctl;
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
    if(!txid){
      const ids=Object.keys(records).sort(), visible=[];
      for(const id of ids){if(await root.CHISEL_CONTENT_GUARD.available(id))visible.push(id);if(ctl.signal.aborted)return;}
      const summaryPath=base+network+'/'+Math.floor(height/1000)+'/'+height+'.summary.json';
      let catalog=null;
      try{catalog=await json(summaryPath,ctl.signal);}catch(_){}
      if(ctl.signal.aborted)return;
      const rows=blockCards(visible,catalog,source.revision);
      const haveCatalog=catalog?.revision===source.revision;
      const described=rows.filter(r=>r.kind!=='generic').length;
      const counts=new Map();for(const r of rows)counts.set(r.kind,(counts.get(r.kind)||0)+1);
      const tally=document.createElement('p');tally.className='archive-block-counts';
      tally.textContent=rows.length+' archived · '+described+' categorized · '+(rows.length-described)+' generic'+
        (described?' | '+blockKinds.filter(k=>counts.has(k)).map(k=>counts.get(k)+' '+k).join(' · '):'');
      preview.append(tally);
      const grid=document.createElement('section');grid.className='archive-block-cards';
      for(const row of rows.filter(r=>r.kind!=='generic')){
        const card=document.createElement('article');card.className='archive-block-card';card.setAttribute('data-kind',row.kind);
        const label=document.createElement('small');label.textContent=row.kind.toUpperCase()+(row.bytes!==null?' · '+row.bytes.toLocaleString()+' bytes':'');card.append(label);
        link(card,row.title,'#'+network+'/'+height+'/'+row.id);
        if(row.text){const p=document.createElement('p');p.textContent=row.text;card.append(p);}
        const id=document.createElement('small');id.textContent=row.id.slice(0,12)+'…';card.append(id);
        grid.append(card);
      }
      out.append(grid);
      const generic=rows.filter(r=>r.kind==='generic');
      if(generic.length){
        const details=document.createElement('details'), heading=document.createElement('summary');
        heading.textContent='Other archived transactions ('+generic.length+')';details.append(heading);details.open=described===0;
        const ul=document.createElement('ul');for(const r of generic){const li=document.createElement('li');link(li,r.id,'#'+network+'/'+height+'/'+r.id);ul.append(li);}
        details.append(ul);out.append(details);
      }
      status.textContent=haveCatalog?'Archived block · revision '+String(source.revision).slice(0,8):'Archived block · descriptions not available for this revision';
      return;
    }
    await root.CHISEL_CONTENT_GUARD.requireAvailable(txid);if(ctl.signal.aborted)return;
    const path=fileOf(route,records[txid]);if(!path)throw Error('Transaction is not in the pinned block catalog.');
    const url=new URL(path,new URL(source.rawBase,location.href)).href;
    link(nav,'Raw transaction',url);
    const raw=await bytes(url,ctl.signal);if(ctl.signal.aborted)return;
    let decoded, identityPresent=true;
    if(path.endsWith('.tx')){
      decoded=await root.CHISEL_UTXO_WIRE.decodeTransaction(raw,network==='xec'?'ecash':network);
      if(decoded.txid!==txid)throw Error('Native bytes do not match the transaction ID.');
      status.textContent='Transaction ID verified. Block inclusion not independently checked.';
    }else{
      decoded=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw));
      const checked=jsonIdentityStatus(decoded,route);
      if(checked==='mismatch')throw Error('Archived JSON identity does not match record path.');
      identityPresent=checked==='present';
      status.textContent=identityPresent?'Archived JSON capture; no native transaction hash check.':'Archived JSON has no explicit transaction ID; original bytes available, interpretation unverified.';
    }
    if(ctl.signal.aborted)return;
    // Render the archived bytes with the same Chisel interpretation and
    // media components as Portal; never substitute live transaction data.
    const coin=network==='xec'?'ecash':network.split('/')[0];
    const full=new URL('https://johnrigler.github.io/chisel/');
    const archiveBase=new URL(source.rawBase,location.href);
    const year=archiveBase.hostname==='raw.githubusercontent.com'&&archiveBase.protocol==='https:'&&!archiveBase.username&&!archiveBase.password&&
      /^\/johnrigler\/chisel_(20[0-9]{2})\/[a-f0-9]{40}\/$/.exec(archiveBase.pathname)?.[1];
    if(year){
      full.search=new URLSearchParams({mode:'portal',coin,txid,block:String(height),data:url,year,...(coin==='evm'?{chain:network.split('/')[1]}:{})});
      const fullLink=link(nav,'Open full Chisel tools',full.href);fullLink.target='_blank';fullLink.rel='noopener noreferrer';
    }
    const title=document.createElement('h2');title.textContent=network.toUpperCase()+' archived record';preview.append(title);
    const details=document.createElement('details'), expand=document.createElement('summary');
    expand.textContent='View decoded transaction JSON';details.append(expand);
    const pre=document.createElement('pre');pre.textContent=JSON.stringify(decoded,null,2);details.append(pre);out.append(details);
    if(!identityPresent)return;
    try {
      // The chain is a property of the exact V2 path when missing in a stored
      // provider response. Do not change the original displayed JSON.
      const interpret=coin==='evm'&&!decoded.chainId&&!decoded.tx?.chainId?{...decoded,chainId:Number(network.split('/')[1])}:decoded;
      const summary=root.CHISEL_TRANSFORM.classifyRecord(interpret,coin);
      if(summary.title)title.textContent=summary.title;
      const card=document.createElement('div');card.className='archive-rich-card';
      const body=document.createElement('section');body.className='archive-rich-body';
      const line=document.createElement('p');line.textContent=[summary.recordType?.name,summary.kind,'Block '+height].filter(Boolean).join(' · ');body.append(line);
      const file=root.CHISEL_TRANSFORM.thumbnailFile(interpret,coin);
      if(file?.complete&&file.data?.length===file.bytes&&/^image\/(?:png|jpeg|gif|webp)$/.test(file.mime||'')&&typeof URL.createObjectURL==='function'){
        const figure=document.createElement('figure');figure.className='archive-rich-image';
        const img=document.createElement('img');imageURL=URL.createObjectURL(new Blob([file.data],{type:file.mime}));img.src=imageURL;img.alt=file.name||'Archived image';figure.append(img);card.append(figure);
      }
      for(const msg of summary.messages||[]){const p=document.createElement('pre');p.className='archive-message';p.textContent=msg.text;body.append(p);}
      const hrefs=recordLinks(summary.messages);
      for(const href of hrefs){const a=link(body,href,href);a.target='_blank';a.rel='noopener noreferrer';}
      if(root.CHISEL_YOUTUBE_PLAYER)for(const v of root.CHISEL_YOUTUBE_PLAYER.fromLinks(hrefs)){const media=root.CHISEL_YOUTUBE_PLAYER.card(v.href,document);if(media)body.append(media);}
      if(root.CHISEL_VOCAROO)for(const id of root.CHISEL_VOCAROO.fromLinks(hrefs)){const media=root.CHISEL_VOCAROO.card(id,'',true);if(media)body.append(media);}
      if(root.CHISEL_PORTAL_HTML)for(const file of root.CHISEL_PORTAL_HTML.files(interpret,coin==='bsv'||coin==='mvc')){
        body.append(root.CHISEL_PORTAL_HTML.render(document,file,{identity:network+':'+txid}));
      }
      for(const file of (summary.files||[]).slice(0,32)){
        const p=document.createElement('p');p.textContent=[file.protocolLabel||file.protocol,file.name,file.mime,Number.isFinite(file.bytes)?file.bytes.toLocaleString()+' bytes':'',file.complete===false?'partial':''].filter(Boolean).join(' · ');body.append(p);
      }
      card.append(body);preview.append(card);
    }catch(e){const p=document.createElement('p');p.textContent='Shared interpretation unavailable. The archived JSON remains readable.';preview.append(p);}
  }catch(e){if(!ctl.signal.aborted)status.textContent=e.message;}
}
root.addEventListener('hashchange',show);
let revisionCheck=false;
async function checkRevision(){
  const route=parse(location.hash);
  if(revisionCheck||!route?.network||route.height===undefined||route.txid||document.visibilityState==='hidden'||!source.revision||source.rawBase==='./')return;
  revisionCheck=true;
  try{
    const response=await fetch('data/index/archive-v2/revision.json',{cache:'no-store',credentials:'omit'});
    if(!response.ok)return;
    const next=await response.json();
    if(/^[0-9a-f]{40}$/.test(next.revision)&&next.revision!==source.revision)location.reload();
  }catch(_){}finally{revisionCheck=false;}
}
if(typeof document.addEventListener==='function'){
  document.addEventListener('visibilitychange',checkRevision);
  root.addEventListener('focus',checkRevision);root.addEventListener('pageshow',checkRevision);
  if(typeof root.setInterval==='function')root.setInterval(checkRevision,60000);
}
show();
})(typeof globalThis!=='undefined'?globalThis:window);
