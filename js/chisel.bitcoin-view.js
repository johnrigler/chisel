/* Read-only Bitcoin address/transaction explorer. Ledger text is never HTML. */
(function(root){
  "use strict";
  const API=["https://mempool.space/api","https://blockstream.info/api"], TX=/^[0-9a-f]{64}$/i;
  const ADDRESS=/^(?:[13][a-km-zA-HJ-NP-Z1-9]{25,34}|bc1[ac-hj-np-z02-9]{11,87})$/i;
  const COUNTS=25, MAX_ROWS=75, MAX_BTC_SATS=2100000000000000;
  function target(value){
    const raw=String(value||"").trim();
    if(TX.test(raw))return {key:"tx",value:raw.toLowerCase()};
    if(!ADDRESS.test(raw))return null;
    if(/^bc1/i.test(raw)){
      if(raw!==raw.toLowerCase()&&raw!==raw.toUpperCase())return null;
      return {key:"address",value:raw.toLowerCase()};
    }
    if(!/^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/.test(raw))return null;
    return {key:"address",value:raw};
  }
  function sats(value,signed=false){
    return Number.isSafeInteger(value)&&(signed||value>=0)&&Math.abs(value)<=MAX_BTC_SATS?value:null;
  }
  function btc(value){
    const n=sats(value,true);
    if(n===null)return "—";
    const a=BigInt(Math.abs(n));
    return (n<0?"−":"")+(a/100000000n)+"."+String(a%100000000n).padStart(8,"0")+" BTC";
  }
  function totals(data,expected){
    if(data?.address!==expected)throw Error("The provider returned a different address.");
    const c=data.chain_stats,m=data.mempool_stats;
    const net=r=>sats(r?.funded_txo_sum)!==null&&sats(r?.spent_txo_sum)!==null?r.funded_txo_sum-r.spent_txo_sum:null;
    return {confirmed:net(c),pending:net(m),received:sats(c?.funded_txo_sum),
      utxos:Number.isSafeInteger(c?.funded_txo_count)&&Number.isSafeInteger(c?.spent_txo_count)&&c.funded_txo_count>=c.spent_txo_count&&c.spent_txo_count>=0?
        c.funded_txo_count-c.spent_txo_count:null};
  }
  function links(text){
    const found=new Set();
    for(const m of String(text||"").slice(0,4096).matchAll(/https?:\/\/[^\s<>"'`]+/giu)){
      // Treat links as extracted text, never as embedded HTML attributes.
      const raw=m[0].replace(/[\])}.,;!?]+$/u,"");
      if(raw.length>1024||/[\\\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/u.test(raw))continue;
      try{
        const url=new URL(raw);
        if(url.href.length<=1024&&!url.username&&!url.password&&["https:","http:"].includes(url.protocol))
          found.add(url.href);
      }catch{}
      if(found.size>=8)break;
    }
    return [...found];
  }
  function payload(output,decoder=root.CHISEL_PORTAL_PAYLOAD){
    const script=output?.scriptpubkey;
    if(typeof script!=="string"||script.length>20480||!/^6a/i.test(script))return null;
    let p=decoder.fromOutput({scriptpubkey:script});
    if(p?.protocol)p={...decoder.describe(p.hex),scriptHex:p.scriptHex};
    return p?{kind:p.kind,label:p.label,text:p.text.slice(0,4096),hex:p.scriptHex.slice(0,4096),
      // Only plain byte-decoded BTC text; do not reinterpret another chain's overlay.
      hrefs:p.kind==="invalid"||p.kind==="binary"?[]:links(p.text)}:null;
  }
  function youtubePreview(href){
    try{
      const url=new URL(href);
      if(url.protocol!=="https:"||url.port||url.username||url.password)return null;
      const pieces=url.pathname.split("/").filter(Boolean);
      let id="";
      if(url.hostname==="youtu.be"&&pieces.length===1)id=pieces[0];
      else if(["youtube.com","www.youtube.com","m.youtube.com"].includes(url.hostname)){
        if(url.pathname==="/watch")id=url.searchParams.get("v")||"";
        else if(pieces.length===2&&["live","shorts","embed"].includes(pieces[0]))id=pieces[1];
      }
      if(/^[A-Za-z0-9_-]{11}$/.test(id))
        return {id,href:"https://www.youtube.com/watch?v="+id,thumbnail:"https://i.ytimg.com/vi/"+id+"/hqdefault.jpg"};
    }catch{}
    return null;
  }
  function readPayloads(tx,decoder=root.CHISEL_PORTAL_PAYLOAD){
    const contents=[];
    for(const [index,output] of (Array.isArray(tx.vout)?tx.vout:[]).entries()){
      const item=payload(output,decoder);
      if(!item)continue;
      contents.push({...item,index});
      if(contents.length===13)break; // One extra item signals the display limit.
    }
    return contents;
  }
  function transactionPreview(contents){
    for(const item of contents.slice(0,12)){
      for(const href of item.hrefs){
        const preview=youtubePreview(href);
        if(preview)return preview;
      }
    }
    return null;
  }
  function latestYoutube(items,address,decoder=root.CHISEL_PORTAL_PAYLOAD){
    if(!address||!Array.isArray(items))return null;
    for(const tx of items.slice(0,MAX_ROWS)){
      if(!tx||!TX.test(tx.txid||"")||!Array.isArray(tx.vin)||
        !tx.vin.some(i=>i?.prevout?.scriptpubkey_address===address)||!Array.isArray(tx.vout))continue;
      const item=transactionPreview(readPayloads(tx,decoder));
      if(item)return {href:item.href,txid:tx.txid.toLowerCase(),confirmed:tx.status?.confirmed===true};
    }
    return null;
  }
  function metadataFields(data,id,source){
    if(!data||!/^youtube$/i.test(String(data.provider??data.provider_name??"")))return null;
    if(source==="fileproxy"&&data.videoId!==id)return null;
    const clean=(value,limit)=>typeof value==="string"?value.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g," ").replace(/\s+/g," ").trim().slice(0,limit):"";
    const title=clean(data.title,200);
    return title?{title,authorName:clean(data.authorName??data.author_name,100)}:null;
  }
  root.CHISEL_BITCOIN_VIEW=Object.freeze({target,btc,totals,links,payload,latestYoutube,youtubePreview,readPayloads,transactionPreview,metadataFields});
  if(!root.document)return;
  const d=root.document,$=id=>d.getElementById(id);
  const el=(tag,text,cls)=>{
    const node=d.createElement(tag);
    if(text!==undefined)node.textContent=text;
    if(cls)node.className=cls;
    return node;
  };
  function external(href,name){
    const a=el("a",name);a.href=href;a.target="_blank";a.rel="noopener noreferrer";a.referrerPolicy="no-referrer";return a;
  }
  const viewHref=(key,value)=>"#"+new URLSearchParams({[key]:value});
  const addressLink=value=>{
    const parsed=target(value);
    if(parsed?.key!=="address")return el("span","Unresolved script");
    const a=el("a",parsed.value);a.href=viewHref("address",parsed.value);return a;
  };
  let request, active, next, seen=new Set(), preferred=0, sources=new Set(), cards=new Map();
  const visibility=root.CHISEL_BITCOIN_VISIBILITY;
  const drawer=visibility?.mount($("hidden-bitcoin"),id=>viewHref("tx",id));
  function applyVisibility(){
    const preferences=visibility?.prefs.snapshot();
    const rows=[];
    let removed=0;
    for(const [id,{node,data,pow,direct}] of cards){
      const hidden=Boolean(preferences?.records.has(id)||preferences?.pow&&pow);
      node.hidden=hidden&&!direct;
      if(node.hidden)removed++;
      else rows.push(data);
      const button=node.querySelector(".chisel-hide-record");
      if(button)button.textContent=preferences?.records.has(id)?"Unhide":"Hide";
    }
    if(active?.key!=="address")return;
    $("transactions-title").textContent=rows.length+" "+(rows.length===1?"transaction":"transactions")+" shown"+(removed?" · "+removed+" hidden":"");
    $("latest-link").hidden=true;
    feature(rows,active.value);
  }
  visibility?.prefs.subscribe(applyVisibility);
  const status=(message,error=false)=>{$("status").textContent=message;$("status").dataset.error=String(error);};
  async function readOnce(index,path,parent){
    const timeout=new AbortController(), stop=()=>timeout.abort();
    parent.addEventListener("abort",stop,{once:true});
    if(parent.aborted)stop();
    const timer=setTimeout(stop,6000);
    try{
      const r=await fetch(API[index]+path,{signal:timeout.signal,credentials:"omit",cache:"no-store",referrerPolicy:"no-referrer",redirect:"error"});
      if(!r.ok){
        const message=r.status===429?"Bitcoin provider is rate-limiting reads. Wait, then refresh.":"Bitcoin provider returned HTTP "+r.status+".";
        throw Object.assign(Error(message),{tryOther:r.status>=500});
      }
      const reader=r.body.getReader(), decoder=new TextDecoder();
      let text="",size=0;
      for(;;){
        const {done,value}=await reader.read();
        if(done)break;
        size+=value.byteLength;
        if(size>8000000){await reader.cancel();throw Error("Provider response exceeds the view limit.");}
        text+=decoder.decode(value,{stream:true});
      }
      return JSON.parse(text+decoder.decode());
    }catch(error){
      if((timeout.signal.aborted&&!parent.aborted)||error instanceof TypeError)
        throw Object.assign(Error("Bitcoin provider could not be reached. Try Refresh."),{tryOther:true});
      throw error;
    }finally{
      clearTimeout(timer);parent.removeEventListener("abort",stop);
    }
  }
  async function read(path,signal){
    const order=[preferred,1-preferred];
    for(const index of order){
      try{
        const data=await readOnce(index,path,signal);
        if(signal.aborted)return null;
        preferred=index;
        sources.add(index?"Blockstream":"Mempool.space");
        $("sources").textContent="Data source"+(sources.size>1?"s":"")+": "+[...sources].join(", ");
        return data;
      }catch(error){
        if(signal.aborted||!error.tryOther||index===order[1])throw error;
      }
    }
  }
  // Read the Portal's canonical page-metadata cache and reuse FileProxy's
  // existing, fixed-host YouTube lookup. Nothing except the video URL is sent.
  const metadataRequests=new Map(), mediaQueue=[];
  let mediaInFlight=0;
  const maxMediaLookups=12;
  const portalMetadataKey=href=>"chisel.portal.pageMetadata.v1:"+encodeURIComponent(href);
  async function getVideoFields(preview){
    const {id,href}=preview;
    try{
      const saved=JSON.parse(root.localStorage.getItem(portalMetadataKey(href))||"null");
      if(saved?.schema==="chisel-page-metadata-v1"&&saved.url===href){
        const fields=metadataFields({...saved,provider:"YouTube"},id,"local");
        if(fields)return fields;
      }
    }catch{}
    const sources=[
      ["fileproxy","https://rigler.org/fileproxy/youtube-metadata?url="],
      ["youtube","https://www.youtube.com/oembed?format=json&url="],
      ["youtube","https://noembed.com/embed?url="]
    ];
    for(const [kind,base] of sources){
      const control=new AbortController(),timeout=setTimeout(()=>control.abort(),kind==="fileproxy"?3200:2200);
      try{
        const response=await root.fetch(base+encodeURIComponent(href),{credentials:"omit",redirect:"error",referrerPolicy:"no-referrer",signal:control.signal});
        if(!response.ok){if(response.status===429)return null;continue;}
        const reader=response.body.getReader(),decoder=new TextDecoder();
        let size=0,body="";
        for(;;){
          const {value,done}=await reader.read();
          if(done)break;
          size+=value.byteLength;
          if(size>262144){await reader.cancel();throw Error("Media metadata too large");}
          body+=decoder.decode(value,{stream:true});
        }
        const data=JSON.parse(body+decoder.decode()), fields=metadataFields(kind==="fileproxy"?data.metadata:data,id,kind);
        if(fields)return fields;
      }catch{}finally{clearTimeout(timeout);}
    }
    return null;
  }
  function runMediaQueue(){
    while(mediaInFlight<2&&mediaQueue.length){
      const {preview,resolve}=mediaQueue.shift();
      mediaInFlight++;
      getVideoFields(preview).then(resolve,()=>resolve(null)).finally(()=>{mediaInFlight--;runMediaQueue();});
    }
  }
  function enrichVisible(preview,summary,title,author){
    function go(){
      if(!summary.isConnected)return;
      if(!metadataRequests.has(preview.id)){
        if(metadataRequests.size>=maxMediaLookups)return;
        metadataRequests.set(preview.id,new Promise(resolve=>{mediaQueue.push({preview,resolve});runMediaQueue();}));
      }
      metadataRequests.get(preview.id).then(fields=>{
        if(!fields||!summary.isConnected)return;
        if(title)title.textContent=fields.title;
        author.textContent=fields.authorName?"YouTube · "+fields.authorName:"YouTube";
        author.title="Display metadata from YouTube; not part of the transaction.";
      });
    }
    if(typeof root.IntersectionObserver!=="function"){root.queueMicrotask(go);return;}
    const observer=new root.IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();go();}
    },{rootMargin:"150px"});
    observer.observe(summary);
  }
  function row(name,value){
    const box=el("div",undefined,"flow-row");
    box.append(name,el("span",btc(value),"flow-value"));return box;
  }
  function portalRecordHref(id){
    const link=new URL("index.html",root.location.href);
    link.search=new URLSearchParams({mode:"portal",coin:"bitcoin",txid:id});
    return link.href;
  }
  function saveRecord(tx,source){
    const id=String(tx.txid||"").toLowerCase();
    const candidates=tx.vout?.flatMap(o=>payload(o)?.hrefs||[])||[];
    const summary={};
    if(candidates[0])summary.primaryUrl=candidates[0];
    if(tx.status?.confirmed===true&&Number.isSafeInteger(tx.status.block_height))summary.blockHeight=tx.status.block_height;
    if(tx.status?.confirmed===true&&Number.isSafeInteger(tx.status.block_time))summary.blockTime=tx.status.block_time;
    const api=root.CHISEL_PORTAL_RECORD;
    const raw=api.exportRecord({coin:"bitcoin",txid:id,raw:tx,summary},portalRecordHref(id),source,null);
    const url=URL.createObjectURL(new Blob([JSON.stringify(raw,null,2)+"\n"],{type:"application/json"}));
    const a=el("a");a.href=url;a.download="chisel-bitcoin-"+id+".json";d.body.append(a);
    try{a.click();}finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
    status("Record saved locally. This did not publish it to a feed.");
  }
  function transaction(data,direct){
    const id=data.txid.toLowerCase(),article=el("article",undefined,"card tx-card");
    const detail=el("details"),head=el("summary",undefined,"tx-head");
    detail.open=Boolean(direct);
    const confirmed=data.status?.confirmed===true;
    const height=Number.isSafeInteger(data.status?.block_height)&&data.status.block_height>0?data.status.block_height:null;
    const time=Number.isSafeInteger(data.status?.block_time)&&data.status.block_time>0&&data.status.block_time<4102444800?
      new Date(data.status.block_time*1000).toISOString().slice(0,16).replace("T"," ")+" UTC":"";
    const contents=readPayloads(data),preview=transactionPreview(contents),pow=root.CHISEL_BITCOIN_POW?.classify(data);
    const audioIds=root.CHISEL_VOCAROO?.fromLinks(contents.flatMap(p=>p.hrefs))||[];
    const caption=el("span",undefined,"tx-caption");
    const title=pow?(pow.title||"ProofOfWork.me · "+pow.label):preview?"YouTube post":audioIds.length?"Vocaroo recording":contents.length?"OP_RETURN transaction":"Bitcoin transaction";
    const visibleTitle=el("strong",title),mediaByline=el("span","YouTube","meta tx-byline");
    caption.append(visibleTitle);
    if(pow)caption.append(el("span","ProofOfWork.me · "+pow.label,"meta"));
    if(preview)caption.append(mediaByline);
    else caption.append(el("span",time||"Bitcoin mainnet","meta"));
    head.append(caption);
    if(preview){
      const image=el("img",undefined,"tx-thumb");
      image.alt="YouTube thumbnail";image.width=112;image.height=63;
      image.loading="lazy";image.decoding="async";image.referrerPolicy="no-referrer";
      image.addEventListener("error",()=>image.remove(),{once:true});
      image.src=preview.thumbnail;
      head.append(image);
    }
    const badge=el("span",confirmed?(height?"Block "+height:"Confirmed"):"Unconfirmed","pill"+(confirmed?"":" pending"));
    const toggle=el("span",undefined,"tx-toggle");
    toggle.setAttribute("aria-hidden","true");
    head.append(badge,toggle);detail.append(head);article.append(detail);
    if(preview){
      enrichVisible(preview,head,pow ? null : visibleTitle,mediaByline);
      const actions=el("div",undefined,"tx-quick-actions");
      actions.append(external(preview.href,"Play on YouTube"));
      const share=el("button","Share record");share.type="button";
      share.onclick=async()=>{
        const url=new URL(viewHref("tx",id),root.location.href).href;
        try{
          if(typeof root.navigator.share==="function")await root.navigator.share({title:visibleTitle.textContent,url});
          else{await root.navigator.clipboard.writeText(url);status("Transaction link copied.");}
        }catch(error){if(error?.name!=="AbortError")status("Open the transaction link and copy it from the address bar.");}
      };
      actions.append(share);article.append(actions);
    }
    const body=el("div",undefined,"tx-body");
    detail.append(body);
    const flow=el("div",undefined,"flow"), inputs=el("div"),outputs=el("div");
    const vin=Array.isArray(data.vin)?data.vin:[],vout=Array.isArray(data.vout)?data.vout:[];
    inputs.append(el("h3","Inputs · "+vin.length));
    for(const input of vin.slice(0,12)){
      inputs.append(row(input?.is_coinbase?el("span","Coinbase"):addressLink(input?.prevout?.scriptpubkey_address),input?.prevout?.value));
    }
    if(vin.length>12)inputs.append(el("p","+"+(vin.length-12)+" inputs in the source explorer","meta"));
    outputs.append(el("h3","Outputs · "+vout.length));
    for(const o of vout.slice(0,12)){
      if(/^6a/i.test(o?.scriptpubkey||""))outputs.append(row(el("span","OP_RETURN"),o.value));
      else outputs.append(row(addressLink(o?.scriptpubkey_address),o?.value));
    }
    if(vout.length>12)outputs.append(el("p","+"+(vout.length-12)+" outputs in the source explorer","meta"));
    flow.append(inputs,outputs);
    const meta=el("p",undefined,"meta");
    const fee=sats(data.fee);
    if(fee!==null){
      const vbytes=Number.isSafeInteger(data.weight)&&data.weight>0&&data.weight<=4000000?Math.ceil(data.weight/4):0;
      meta.append(d.createTextNode(fee.toLocaleString("en-US")+" sats fee"+
        (vbytes?" · "+(fee/vbytes).toFixed(2)+" sat/vB":"")+" · "));
    }
    if(time)meta.append(d.createTextNode(time+" · "));
    meta.append(external("https://mempool.space/tx/"+id,"View source transaction"));
    const identifier=el("p",undefined,"tx-identifier");
    identifier.append(el("strong","Transaction ID"),el("code",id));
    body.append(identifier,meta,flow);
    for(const audioId of audioIds)body.append(root.CHISEL_VOCAROO.card(audioId,id));
    if(pow){
      const protocol=root.CHISEL_BITCOIN_POW.panel(d,pow,txid=>viewHref("tx",txid));
      body.append(protocol);
    }
    const original=pow&&contents.length?el("details",undefined,"pow-original"):body;
    if(original!==body){
      original.append(el("summary","Original OP_RETURN outputs"));
      body.append(original);
    }else if(contents.length)body.append(el("h3","Transaction content"));
    for(const p of contents.slice(0,12)){
      const box=el("div",undefined,"payload");
      box.append(el("strong","OP_RETURN · output "+p.index));
      if(p.hrefs.length){
        const list=el("div",undefined,"payload-links");
        for(const href of p.hrefs){
          const u=new URL(href);
          list.append(external(href,"Open "+u.hostname+(u.protocol==="http:"?" (HTTP)":"")));
        }
        box.append(list);
      }
      if(p.text)box.append(el("pre",p.text,"payload-text"));
      else box.append(el("p",p.label,"meta"));
      if(p.hex){
        const bytes=el("details");
        bytes.append(el("summary","Script bytes"),el("pre",p.hex,"payload-text"));
        box.append(bytes);
      }
      original.append(box);
    }
    if(contents.length>12)original.append(el("p","More OP_RETURN outputs in the source explorer.","meta"));
    const tools=el("div",undefined,"view-actions");
    const save=el("button","Save Chisel record");save.type="button";
    const source=API[preferred]+"/tx/"+id;
    save.onclick=()=>{try{saveRecord(data,source);}catch{status("Could not save the record.",true);}};
    const portal=el("a","Open in Chisel Portal");
    portal.href=portalRecordHref(id);
    const permalink=el("a","Transaction link");permalink.href=viewHref("tx",id);
    tools.append(save,portal);
    if(!direct)tools.append(permalink);
    body.append(tools);
    if(visibility){
      const controls=el("div",undefined,"tx-tools-hide");
      controls.append(visibility.rowButton(id,visibleTitle.textContent,(result,hidden)=>{
        drawer?.show(result,hidden?"Transaction hidden from Bitcoin history.":"Transaction unhidden.");
        drawer?.focus();
      }));
      article.append(controls);
    }
    return {node:article,data,pow:Boolean(pow),direct};
  }
  function feature(items,address){
    const post=latestYoutube(items,address);
    if(!post||!$("latest-link").hidden)return;
    const tx=el("a","View transaction");tx.href=viewHref("tx",post.txid);
    $("latest-links").replaceChildren(external(post.href,"Open on YouTube"),tx);
    $("latest-note").textContent=(post.confirmed?"Confirmed":"Unconfirmed")+" · Found in this address’s outgoing transactions.";
    $("latest-link").hidden=false;
  }
  function append(items,expected){
    if(!Array.isArray(items))throw Error("Unexpected transaction history.");
    for(const item of items.slice(0,MAX_ROWS)){
      if(!item||typeof item.txid!=="string"||!TX.test(item.txid))continue;
      const id=item.txid.toLowerCase();
      if(expected&&id!==expected)throw Error("The provider returned a different transaction.");
      if(!seen.has(id)&&seen.size<250){
        seen.add(id);
        const card=transaction(item,Boolean(expected));
        cards.set(id,card);$("transaction-list").append(card.node);
      }
    }
    if(expected&&!seen.has(expected))throw Error("Transaction missing from the provider response.");
    const confirmed=items.filter(x=>x?.status?.confirmed===true&&typeof x.txid==="string"&&TX.test(x.txid));
    next=confirmed.length>=COUNTS&&seen.size<250?confirmed.at(-1).txid.toLowerCase():null;
    $("older").hidden=Boolean(expected)||!next;
    $("transactions-title").textContent=expected?"Transaction":seen.size+" "+(seen.size===1?"transaction":"transactions")+" loaded";
    $("transactions").hidden=false;
    applyVisibility();
  }
  function findRoute(){
    const p=new URLSearchParams(root.location.hash.slice(1));
    for(const k of ["address","tx"]){const t=target(p.get(k));if(t?.key===k)return t;}
    return null;
  }
  async function show(older=false){
    const query=older?active:findRoute(), offset=older?next:null;
    if(older&&(!query||query.key!=="address"||!offset))return;
    request?.abort();
    const current=request=new AbortController();
    const timeout=setTimeout(()=>current.abort("timeout"),25000);
    try{
      if(!older){
        active=query;next=null;seen=new Set();cards=new Map();preferred=0;sources=new Set();$("sources").textContent="";$("transaction-list").replaceChildren();
        $("address-panel").hidden=true;$("latest-link").hidden=true;$("transactions").hidden=!query;$("older").hidden=true;
        $("transactions-title").textContent=query?.key==="tx"?"Transaction":"Transactions";
        $("view-title").textContent=query?(query.key==="tx"?"Bitcoin transaction":"Bitcoin address"):"Bitcoin Explorer";
      }
      if(!query){status("");return;}
      $("query").value=query.value;status(older?"Loading older transactions…":"Reading Bitcoin data…");
      $("refresh-view").disabled=true;$("older").disabled=true;
      if(query.key==="tx"){
        const data=await read("/tx/"+query.value,current.signal);
        if(request!==current)return;
        if(current.signal.aborted)throw Error("Lookup timed out.");
        append([data],query.value);
      }else if(older){
        const rows=await read("/address/"+query.value+"/txs/chain/"+offset,current.signal);
        if(request!==current)return;
        if(current.signal.aborted)throw Error("Lookup timed out.");
        append(rows);
      }else{
        const head=await read("/address/"+query.value,current.signal);
        if(request!==current)return;
        if(current.signal.aborted)throw Error("Lookup timed out.");
        const t=totals(head,query.value);
        $("address-value").textContent=query.value;
        const pairs=[["Confirmed balance",btc(t.confirmed)],["Pending change",btc(t.pending)],
          ["Confirmed unspent outputs",t.utxos??"—"],["Total confirmed received",btc(t.received)],
          ["Address format",query.value[0]==="1"?"Legacy P2PKH":query.value[0]==="3"?"P2SH":"Native SegWit"]];
        $("address-totals").replaceChildren(...pairs.map(([title,value])=>{
          const p=el("div");p.append(el("dt",title),el("dd",String(value)));return p;
        }));
        $("address-panel").hidden=false;
        const rows=await read("/address/"+query.value+"/txs",current.signal);
        if(request!==current)return;
        if(current.signal.aborted)throw Error("Lookup timed out.");
        append(rows);
      }
      status(older&&!next?"No more confirmed transactions on this page.":"");
    }catch(error){
      if(request===current)status(current.signal.aborted?"Bitcoin lookup timed out. Try Refresh.":
        (error instanceof TypeError?"Bitcoin provider could not be reached. Try Refresh.":error.message),true);
    }finally{
      clearTimeout(timeout);
      if(request===current){$("refresh-view").disabled=false;$("older").disabled=false;}
    }
  }
  $("lookup").onsubmit=event=>{
    event.preventDefault();
    const t=target($("query").value);
    if(!t){status("Enter a Bitcoin mainnet address or a 64-character transaction ID.",true);return;}
    const url=viewHref(t.key,t.value);
    if(root.location.hash===url)show();
    else root.location.hash=url;
  };
  $("copy-link").onclick=async()=>{
    try{await root.navigator.clipboard.writeText(root.location.href);status("View link copied.");}
    catch{status("Copy the address from the browser’s address bar.");}
  };
  $("refresh-view").onclick=()=>show();
  $("older").onclick=()=>show(true);
  root.addEventListener("hashchange",()=>show());
  show();
})(typeof window==="undefined"?globalThis:window);
