(function(root) {
  "use strict";
  const TOKEN = /^[0-9a-f]{64}$/, XECX = "c67bf5c2b6d91cfb46a5c1772582eff80d88686887be10aa63b0945479cf4ed4";
  const FIRMA = "0387947fd575db4fb19a3e322f635dec37fd192b5941625b66bc4b2c3008cbf0";
  const SNAPSHOT = "https://raw.githubusercontent.com/johnrigler/chisel_2026/main/ledger-registry/ecash-marketplace.json";
  const DAY = 86400000, ranges = [7,14,30,90,365], fmt = new Intl.NumberFormat(undefined,{maximumFractionDigits:2});
  const utcDay = value => new Date(value).toISOString().slice(0,10);
  const safeList = value => Array.isArray(value) ? value : [];
  const label = value => typeof value === "string" ? value.trim().slice(0,160) : "";
  const atom = value => Number.isSafeInteger(value) && value >= 0;
  function indexAssets(profile, snapshot) {
    if (profile?.id !== "ecash-mainnet" || snapshot?.schema !== "chisel-ecash-marketplace-v1" ||
        snapshot.ledgerId !== profile.id || !Number.isFinite(Date.parse(snapshot.observedAt))) throw Error("Unexpected marketplace snapshot");
    const assets = new Map();
    function get(token) {
      if (token !== "native" && !TOKEN.test(token || "")) return null;
      if (!assets.has(token)) assets.set(token,{id:token,protocol:"unknown",kind:"unknown",name:"",ticker:"",special:"",agora:false,drops:0});
      return assets.get(token);
    }
    function describe(a,data) {
      if (!a || !data || typeof data !== "object") return;
      for (const key of ["name","ticker","special","kind","protocol"]) {
        const value = label(data[key]);
        if (value && value !== "unknown") a[key] = value;
      }
      if (atom(data.decimals) && data.decimals <= 9) a.decimals = data.decimals;
    }
    for (const item of safeList(profile.assets)) {
      const token = item.kind === "native" && item.tokenId === null ? "native" : item.tokenId;
      const a = get(token); if(a){describe(a,item);a.registered=true;}
    }
    for (const item of safeList(snapshot.agora?.groups)) {
      const a=get(item.tokenId);if(!a)continue;
      a.agora=true;
      if (["NFT group","fungible"].includes(item.kind)) a.kind=item.kind;
      if (item.metadata?.tokenId===item.tokenId) describe(a,item.metadata);
    }
    for(const item of safeList(snapshot.drop?.tokens)) {
      const a=get(item.tokenId);if(!a)continue;
      if(atom(item.sampledEvents))a.drops=item.sampledEvents;
      if(TOKEN.test(item.exampleTxid||""))a.exampleTxid=item.exampleTxid;
      if(item.metadata?.tokenId===item.tokenId)describe(a,item.metadata);
    }
    return Array.from(assets.values());
  }
  function series(rounds, days, end, measure) {
    if (!ranges.includes(days) || !Number.isFinite(Date.parse(end))) throw Error("Invalid calendar range");
    const map=new Map(),seen=new Set();
    for(const r of safeList(rounds)) {
      if(!TOKEN.test(r.txid||"")||seen.has(r.txid)||!/^\d{4}-\d{2}-\d{2}$/.test(r.day||"")||
          !Number.isFinite(Date.parse(r.day))||!atom(r.distributedSats)||!atom(r.paymentOutputs))continue;
      seen.add(r.txid);
      const value=measure==="rate"?(atom(r.eligibleTokenSats)&&r.eligibleTokenSats>0?100000*r.distributedSats/r.eligibleTokenSats:null):
        measure==="outputs"?r.paymentOutputs:r.distributedSats/100;
      if(value===null)continue;
      const point=map.get(r.day)||{value:0,rounds:0};
      point.value+=value;point.rounds++;map.set(r.day,point);
    }
    const last=Date.parse(end);
    return Array.from({length:days},(_,i)=>{
      const date=utcDay(last-(days-1-i)*DAY),data=map.get(date);
      return {date,value:data?data.value:null,rounds:data?data.rounds:0};
    });
  }
  // The annual curated index is the source of readable archived messages.
  // Never treat all LOKAD matches, including normal airdrops, as messages.
  function indexMessages(selection) {
    if(selection?.schema!=="chisel-curated-portal-selection-v1")throw Error("Unexpected annual message selection");
    const seen=new Set(), rows=[];
    for(const item of safeList(selection.transactions)){
      const m=item?.summary, rt=m?.recordType, id=item?.txid, h=m?.blockHeight, year=item?.archiveYear;
      if(item?.coin!=="ecash"||rt?.id!=="xec-drop-message"||!TOKEN.test(id||"")||
         m.txid!==id||!TOKEN.test(rt.tokenId||"")||!atom(h)||h<1||!atom(year)||year<2009||year>9999||
         !atom(m.blockTime)||m.blockTime<1||m.blockTime>253402300799||
         typeof m.opReturnText!=="string"||!m.opReturnText.trim()||m.opReturnText.length>4096||
         item.archivePathBase!=="root"||seen.has(id))continue;
      const stem="xec/"+Math.floor(h/1000)+"/"+h+"/"+id;
      if(item.rawPath!==stem+".tx"&&item.rawPath!==stem+".json")continue;
      seen.add(id);
      rows.push({txid:id,tokenId:rt.tokenId,block:h,year,day:utcDay(m.blockTime*1000),time:m.blockTime,
        title:label(m.title)||"Message-bearing airdrop",message:m.opReturnText,rawPath:item.rawPath});
    }
    return rows.sort((a,b)=>b.time-a.time||a.txid.localeCompare(b.txid));
  }
  function indexMarkerSnapshot(value) {
    if(value?.schema!=="chisel-xec-marker-index-v1"||!Number.isFinite(Date.parse(value.observedAt))||
       !["ok","partial"].includes(value.status))throw Error("Unexpected marker survey snapshot");
    const names={"drop":"64726f70","cashtab-message":"00746162","ecash-chat":"63686174","token-trollbox":"54424f58"};
    const markers=[],candidates=[],targets=[],seen=new Set();
    for(const [kind,markerHex] of Object.entries(names)){
      const m=value.markers?.[kind];
      if(!m||m.markerHex!==markerHex||!atom(m.reportedConfirmedTransactions))continue;
      markers.push({kind,markerHex,total:m.reportedConfirmedTransactions,
        sample:atom(m.transactionsRead)?m.transactionsRead:0,
        messages:atom(m.matches?.[kind==="drop"?"message-airdrop":"readable-message"])?m.matches[kind==="drop"?"message-airdrop":"readable-message"]:0,
        unrecognized:(atom(m.matches?.["other-marker-shape"])?m.matches["other-marker-shape"]:0)+(atom(m.matches?.["index-hit-without-decoded-marker"])?m.matches["index-hit-without-decoded-marker"]:0),
        status:label(m.status)});
      if(kind!=="drop")continue;
      for(const [id,count] of Object.entries(m.messageAirdropTargetTokens||{})){if(TOKEN.test(id)&&atom(count))targets.push({id,count});}
      for(const c of safeList(m.publicAirdropCandidates).slice(0,30)){
        if(!TOKEN.test(c?.txid||"")||!TOKEN.test(c.targetTokenId||"")||seen.has(c.txid)||
           !atom(c.height)||c.height<1||!atom(c.messageBytes)||c.messageBytes<1||
           !/^\d{4}-\d{2}-\d{2}$/.test(c.day||"")||!Number.isFinite(Date.parse(c.day)))continue;
        seen.add(c.txid);candidates.push({txid:c.txid,tokenId:c.targetTokenId,block:c.height,day:c.day,messageBytes:c.messageBytes});
      }
    }
    return {observedAt:value.observedAt,markers,candidates:candidates.sort((a,b)=>b.block-a.block||a.txid.localeCompare(b.txid)),targets:targets.sort((a,b)=>b.count-a.count||a.id.localeCompare(b.id))};
  }
  function messagesFor(rows,token,query) {
    const q=String(query||"").trim().toLowerCase();
    return rows.filter(m=>(!token||token===m.tokenId)&&(!q||
      [m.title||"",m.message||"",m.tokenId,m.txid,m.day].join(" ").toLowerCase().includes(q)));
  }
  // Public address codecs only. Never pull a key out of the active identity.
  const cashAlphabet="qpzry9x8gf2tvdw0s3jn54khce6mua7l";
  const cashGenerators=[0x98f2bc8e61n,0x79b76d99e2n,0xf33e5fb3c4n,0xae2eabe2a8n,0x1e4f43e470n];
  function cashPolymod(data) {
    let checksum=1n;
    for(const n of [..."ecash"].map(c=>c.charCodeAt(0)&31).concat([0],data)){
      const top=checksum>>35n;
      checksum=((checksum&0x07ffffffffn)<<5n)^BigInt(n);
      for(let i=0;i<5;i++)if((top>>BigInt(i))&1n)checksum^=cashGenerators[i];
    }
    return checksum;
  }
  function normalizeEcashAddress(value) {
    const input=String(value||"").trim();
    if(input!==input.toLowerCase()&&input!==input.toUpperCase())throw Error("Use a valid eCash mainnet address.");
    const address=input.toLowerCase();
    if(!/^ecash:[qp][qpzry9x8gf2tvdw0s3jn54khce6mua7l]{41}$/.test(address))throw Error("Use a full ecash: mainnet address.");
    const data=[...address.slice(6)].map(c=>cashAlphabet.indexOf(c));
    if((data[1]>>2)!==0||(data[33]&3)!==0)throw Error("Unsupported eCash address type or size.");
    if(cashPolymod(data)!==1n)throw Error("Invalid eCash address checksum.");
    return address;
  }
  async function linkedEcashAddress(currency,value) {
    if(["ecash","xec"].includes(currency))return normalizeEcashAddress(value);
    if(!["bitcoin","bsv","bitcoincash"].includes(currency) || !/^1[1-9A-HJ-NP-Za-km-z]{25,34}$/.test(value))
      throw Error("Load a legacy Bitcoin mainnet P2PKH address (1…) or an eCash CashAddr.");
    const bytes=await root.CHISEL.base58CheckDecode(value);
    if(bytes.length!==21||bytes[0]!==0)throw Error("Use a legacy Bitcoin mainnet P2PKH address.");
    const data=[];let pending=0,bits=0;
    for(const byte of bytes){
      pending=(pending<<8)|byte;bits+=8;
      while(bits>=5){bits-=5;data.push((pending>>bits)&31);}
      pending&=(1<<bits)-1;
    }
    if(bits)data.push(pending<<(5-bits));
    const checksum=cashPolymod(data.concat(Array(8).fill(0)))^1n;
    for(let i=7;i>=0;i--)data.push(Number((checksum>>BigInt(i*5))&31n));
    return normalizeEcashAddress("ecash:"+data.map(n=>cashAlphabet[n]).join(""));
  }
  function paymentDraft(address,amount) {
    const recipient=normalizeEcashAddress(address), entered=String(amount||"").trim();
    if(!/^(0|[1-9]\d{0,13})(\.\d{1,2})?$/.test(entered))throw Error("Enter an XEC amount with no more than two decimal places.");
    const [whole,fraction=""]=entered.split(".");
    const sats=BigInt(whole)*100n+BigInt(fraction.padEnd(2,"0"));
    if(sats<546n||sats>2100000000000000n)throw Error("The payment must be at least 5.46 XEC and within the native money range.");
    const normalizedAmount=(sats/100n).toString()+"."+(sats%100n).toString().padStart(2,"0");
    const uri=recipient+"?amount="+normalizedAmount;
    return Object.freeze({recipient,amount:normalizedAmount,uri,cashtabUrl:"https://cashtab.com/#/send?bip21="+encodeURIComponent(uri)});
  }
  function messageDraft(address,amount,message) {
    const payment=paymentDraft(address,amount);
    const {recipient,amount:normalizedAmount}=payment;
    if(typeof message!=="string"||!message.trim())throw Error("Enter a public message.");
    const bytes=new TextEncoder().encode(message);
    if(bytes.length>215)throw Error("Message exceeds 215 UTF-8 bytes.");
    if(new TextDecoder("utf-8",{fatal:true}).decode(bytes)!==message)throw Error("Message contains invalid Unicode.");
    const hex=b=>b.toString(16).padStart(2,"0");
    // Classic OP_RETURN: 04 <NUL-tab LOKAD> <UTF-8 push>. BIP21 omits 6a.
    const push=bytes.length<=75?hex(bytes.length):"4c"+hex(bytes.length);
    const opReturnRaw="0400746162"+push+Array.from(bytes,hex).join("");
    if(opReturnRaw.length/2>222)throw Error("Native OP_RETURN exceeds 223 bytes including opcode.");
    const uri=payment.uri+"&op_return_raw="+opReturnRaw;
    const encoded=encodeURIComponent(uri);
    return Object.freeze({recipient,amount:normalizedAmount,messageBytes:bytes.length,opReturnRaw,scriptHex:"6a"+opReturnRaw,uri,
      cashtabUrl:"https://cashtab.com/#/send?bip21="+encoded,walletUrl:"https://pay.e.cash/?bip21="+encoded});
  }
  function ecosystemServices(profile) {
    const rows=[],seen=new Set();
    for(const service of safeList(profile?.ecosystem?.services)){
      if(!service||typeof service.id!=="string"||!service.id||seen.has(service.id)||typeof service.name!=="string"||!service.name.trim())continue;
      let u;
      try{u=new URL(service.url);if(u.protocol!=="https:"||u.username||u.password)continue;}catch{continue;}
      seen.add(service.id);rows.push({id:service.id,name:label(service.name),category:label(service.category),description:label(service.description),url:u.href});
    }
    return rows;
  }
  function iconUrl(id) { return TOKEN.test(id||"") ? "https://icons.etokens.cash/128/"+id+".png" : ""; }
  function explorer(txid) { return TOKEN.test(txid||"") ? "https://explorer.e.cash/tx/"+txid : ""; }
  function safeSnapshotUrl() {
    const configured=root.CHISEL_PORTAL?.state?.config?.marketplaceSnapshot;
    const url=new URL(typeof configured==="string"&&configured?configured:SNAPSHOT,root.location.href);
    if(!["http:","https:"].includes(url.protocol)||url.username||url.password)throw Error("Invalid marketplace snapshot URL");
    return url.href;
  }
  let cached=null, pending=null;
  async function read(url) {
    const abort=new AbortController(), timer=root.setTimeout(()=>abort.abort(),15000);
    try {
      const result=await root.fetch(url,{credentials:"omit",referrerPolicy:"no-referrer",signal:abort.signal});
      if(!result.ok)throw Error("Snapshot HTTP "+result.status);
      const text=await result.text();if(text.length>2000000)throw Error("Snapshot too large");
      return JSON.parse(text);
    } finally {root.clearTimeout(timer);}
  }
  function load() {
    if(cached)return Promise.resolve(cached);
    if(pending)return pending;
    pending=(async()=>{
      const url=safeSnapshotUrl(),snapshot=await read(url);
      // Only the adjacent, known public registry profile is loaded.
      const profile=await read(new URL("ecash-mainnet.json",url).href);
      cached={snapshot,profile,assets:indexAssets(profile,snapshot)};
      return cached;
    })().finally(()=>{pending=null;});
    return pending;
  }
  let messagesCached=null,messagesPending=null;
  function loadMessages() {
    if(messagesCached)return Promise.resolve(messagesCached);
    if(messagesPending)return messagesPending;
    const url=safeSnapshotUrl();
    messagesPending=Promise.allSettled([
      read(new URL("../data/index/selected/ecash.json",url).href).then(indexMessages),
      read(new URL("ecash-message-index.json",url).href).then(indexMarkerSnapshot)
    ]).then(([selected,survey])=>{
      messagesCached={selected:selected.status==="fulfilled"?selected.value:[],
        selectionAvailable:selected.status==="fulfilled",survey:survey.status==="fulfilled"?survey.value:null};
      return messagesCached;
    }).finally(()=>{messagesPending=null;});
    return messagesPending;
  }
  root.CHISEL_ASSET_MARKET={indexAssets,series,iconUrl,indexMessages,indexMarkerSnapshot,messagesFor,ecosystemServices,normalizeEcashAddress,linkedEcashAddress,paymentDraft,messageDraft,load,loadMessages,get dataset(){return cached;}};
  if(!root.document)return;
  const doc=root.document, $=id=>doc.getElementById(id);
  const make=(tag,value,cls)=>{const node=doc.createElement(tag);if(value!==undefined&&value!==null)node.textContent=value;if(cls)node.className=cls;return node;};
  function add(parent,...children){parent.append(...children);return parent;}
  function button(title,action,cls){const n=make("button",title,cls);n.type="button";n.addEventListener("click",action);return n;}
  function link(title,url){const a=make("a",title);if(url){a.href=url;a.target="_blank";a.rel="noopener noreferrer";}return a;}
  function tag(title){return make("span",title,"market-tag");}
  function select(items,value,change){const s=make("select");for(const [id,text] of items){const o=make("option",text);o.value=String(id);s.append(o);}s.value=String(value);s.addEventListener("change",()=>change(s.value));return s;}
  function control(title,input){return add(make("label"),make("span",title),input);}
  function icon(asset){
    const wrap=make("div",null,"market-icon");
    wrap.append(make("span",asset.ticker?.slice(0,3).toUpperCase()||(asset.id==="native"?"XEC":asset.id.slice(0,3).toUpperCase())));
    const url=iconUrl(asset.id);
    if(url){const img=make("img");img.alt="";img.loading="lazy";img.referrerPolicy="no-referrer";img.hidden=true;
      img.addEventListener("load",()=>{img.hidden=false;});img.addEventListener("error",()=>{img.hidden=true;});img.src=url;wrap.append(img);}
    return wrap;
  }
  const state={view:"ecosystem",asset:null,query:"",filter:"all",days:14,measure:"total",distribution:XECX,messageToken:"",messageQuery:"",draft:{address:"",amount:"5.46",message:""}};
  let dialog,panel,focusBefore,resize=null,request=0;
  function saveRoute(open){
    const u=new URL(root.location.href);
    if(open){u.searchParams.set("app","marketplace");u.searchParams.set("marketView",state.view);
      if(state.asset)u.searchParams.set("asset",state.asset);else u.searchParams.delete("asset");
      if(state.view==="messages"&&TOKEN.test(state.messageToken))u.searchParams.set("messageToken",state.messageToken);else u.searchParams.delete("messageToken");
    }else for(const key of ["app","marketView","asset","messageToken"])u.searchParams.delete(key);
    root.history.replaceState(root.history.state,"",u.href);
  }
  function title(main,sub,extra){return add(make("div",null,"market-title"),add(make("div"),make("h1",main),make("p",sub,"market-muted")),...(extra?[extra]:[]));}
  function stats(items){const box=make("div",null,"market-statgrid");for(const [name,value] of items)box.append(add(make("div",null,"market-stat"),make("span",name,"market-muted"),make("strong",value)));return box;}
  function tags(a){const box=make("div",null,"market-tags");box.append(tag(a.kind==="unknown"?"Type unindexed":a.kind));if(a.agora)box.append(tag("Agora sample"));if(a.drops)box.append(tag("Drop sample"));return box;}
  function showAsset(a){state.asset=a.id;state.view="gallery";draw();saveRoute(true);}
  function showView(view){state.view=view;state.asset=null;if(!cached&&view!=="send")open();else draw();saveRoute(true);}
  function filterAssets(assets){
    const q=state.query.toLowerCase();
    return assets.filter(a=>(state.filter==="all"||state.filter==="agora"&&a.agora||state.filter==="drop"&&a.drops||a.kind===state.filter)&&
      (!q||[a.id,a.name,a.ticker,a.protocol,a.kind].join(" ").toLowerCase().includes(q)));
  }
  function createGallery(data){
    const named=data.assets.filter(a=>a.name).length;
    panel.append(title("Explore eCash assets",named+" named assets · "+data.assets.length+" unique identities in this bounded snapshot"));
    const search=make("input");search.type="search";search.placeholder="Search name, ticker or token ID";search.setAttribute("aria-label","Search assets");search.value=state.query;
    const filter=select([["all","All assets"],["agora","Agora groups"],["fungible","Fungible"],["NFT group","NFT groups"],["drop","Drop discovery"],["native","Native"]],state.filter,v=>{state.filter=v;populate();});
    filter.setAttribute("aria-label","Asset category");
    const count=make("p",null,"market-muted"), grid=make("div",null,"market-grid");
    function populate(){
      const rows=filterAssets(data.assets);count.textContent=rows.length+" matching assets";
      grid.replaceChildren();
      for(const a of rows){const card=button("",()=>showAsset(a),"market-card");
        add(card,icon(a),make("span",a.name||"Unresolved token","market-name"),
          make("span",a.ticker||a.id.slice(0,12)+"…","market-muted"),tags(a));grid.append(card);}
      if(!rows.length)grid.append(make("p","No matching assets."));
    }
    search.addEventListener("input",()=>{state.query=search.value;populate();});
    panel.append(add(make("div",null,"market-tools"),search,filter),count,grid,
      make("p","Icons: optional off-chain eTokens service; a letter tile is a placeholder. Groups indicate sampled Agora discovery, not validated prices or live offers.","market-muted"));
    populate();
  }
  function eventRow(titleText,sub,txid){
    const el=add(make("div",null,"market-event"),add(make("div"),make("strong",titleText),make("p",sub,"market-muted")));
    if(explorer(txid))el.append(link("View transaction",explorer(txid)));return el;
  }
  function assetDetail(data,a){
    panel.append(button("← All assets",()=>showView("gallery")));
    const top=add(make("div",null,"market-details"),icon(a),add(make("div"),
      make("h1",a.name||"Unresolved token"),make("p",(a.ticker||"Ticker unindexed")+" · "+a.protocol+" · "+a.kind),tags(a),
      make("p",a.special||"No reviewed description available.","market-muted")));
    const box=add(make("section",null,"market-panel"),top,make("h3","Ledger identity"),make("p",a.id==="native"?"ecash-mainnet / native":a.id,"market-id"));
    if(a.id!=="native")box.append(link("View token genesis transaction",explorer(a.id)));
    panel.append(box,stats([["Decimals",a.decimals===undefined?"Unindexed":a.decimals],["Agora discovery",a.agora?"Sampled":"Not observed"],["Drop sample",a.drops||"Not observed"]]));
    const activity=add(make("section",null,"market-panel"),make("h2","Observed interactions"));
    if(a.id===XECX){activity.append(button("Open distributions",()=>{state.distribution=XECX;showView("distributions");}));for(const r of safeList(data.snapshot.xecx.rounds))activity.append(eventRow(r.day+" · XECX tagged payout",fmt.format(r.distributedSats/100)+" XEC observed",r.txid));}
    if(a.exampleTxid)activity.append(eventRow("Classic drop example",a.drops+" occurrences in sample · event date not indexed",a.exampleTxid));
    if(a.agora)activity.append(make("p","This token appeared in a sampled Agora group. Individual offers, prices and fills have not been validated.","market-muted"));
    if(!a.exampleTxid&&a.id!==XECX&&!a.agora)activity.append(make("p","No interactions indexed in this snapshot.","market-muted"));
    if(a.id!=="native")activity.append(button("Messages to this token community",()=>{state.messageToken=a.id;showView("messages");}));
    panel.append(activity);
  }
  const units={total:"XEC distributed",rate:"XEC per 100,000 eligible XECX",outputs:"Payment outputs"};
  function plot(host,points,measure){
    host.replaceChildren();
    const w=Math.max(290,Math.floor(host.clientWidth||700)),h=280,left=w<400?52:68,right=12,top=16,bottom=57;
    const innerW=w-left-right,innerH=h-top-bottom, values=points.filter(p=>p.value!==null).map(p=>p.value);
    const max=Math.max(1,...values)*1.08, step=innerW/Math.max(1,points.length-1),x=i=>left+i*step,y=v=>top+innerH*(1-v/max);
    const svg=doc.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 "+w+" "+h);svg.setAttribute("role","img");svg.setAttribute("aria-label",units[measure]+" by UTC day; unobserved dates are gaps");
    function shape(type,attrs,txt){const n=doc.createElementNS("http://www.w3.org/2000/svg",type);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(txt!==undefined)n.textContent=txt;svg.append(n);return n;}
    const compact=new Intl.NumberFormat(undefined,{notation:"compact",maximumFractionDigits:1});
    for(let i=0;i<=4;i++){const val=max*i/4,yy=y(val);shape("line",{x1:left,x2:w-right,y1:yy,y2:yy,stroke:"#d4dfd5"});shape("text",{x:left-7,y:yy+4,"font-size":11,"text-anchor":"end",fill:"#526c65"},compact.format(val));}
    let last=null;
    points.forEach((p,i)=>{
      if(p.value===null){last=null;return;}const xx=x(i), yy=y(p.value);
      if(last)shape("line",{x1:last.x,x2:xx,y1:last.y,y2:yy,stroke:"#0e6457","stroke-width":2.5,"stroke-linecap":"round"});
      shape("circle",{cx:xx,cy:yy,r:3.5,stroke:"#0e6457","stroke-width":1.5,fill:p.date===utcDay(Date.now())?"#fffdf8":"#0e6457"});
      last={x:xx,y:yy};
    });
    if(!values.length)shape("text",{x:left+innerW/2,y:top+innerH/2,"font-size":13,"text-anchor":"middle",fill:"#526c65"},"No observed rounds in this range");
    const every=Math.max(1,Math.ceil(points.length/(innerW/29)));
    const spans=[];let begin=0;
    points.forEach((p,i)=>{
      if(i%every===0)shape("text",{x:x(i),y:h-33,"font-size":10,"text-anchor":"middle",fill:"#526c65"},p.date.slice(8).replace(/^0/,""));
      if(i===points.length-1||p.date.slice(0,7)!==points[i+1].date.slice(0,7)){spans.push({begin,end:i,date:p.date});begin=i+1;}
    });
    const labelStride=Math.max(1,Math.ceil(64*spans.length/innerW));
    for(const [i,span] of spans.entries()){
      const a=x(span.begin),b=x(span.end), mid=(a+b)/2;
      shape("line",{x1:a,x2:b,y1:h-24,y2:h-24,stroke:"#d4dfd5"});
      if(i%labelStride===0){shape("text",{x:mid,y:h-8,"font-size":11,"text-anchor":"middle",fill:"#526c65"},new Date(span.date+"T00:00:00Z").toLocaleString(undefined,{month:"short",year:"numeric",timeZone:"UTC"}));}
    }
    host.append(svg);
  }
  function distributions(data){
    const chart=make("div",null,"market-chart"), summary=make("p",null,"market-muted"), table=make("div",null,"market-table-scroll");
    const range=select(ranges.map(n=>[n,n===365?"Last year":"Last "+n+" days"]),state.days,v=>{state.days=Number(v);update();});
    const asset=select([[XECX,"XECX"],[FIRMA,"FIRMA"]],state.distribution,v=>{state.distribution=v;update();});
    const metric=select([["total","Total distributed"],["rate","Per 100,000 XECX"],["outputs","Payment outputs"]],state.measure,v=>{state.measure=v;update();});
    const controls=add(make("div",null,"market-controls"),control("Asset",asset),control("Measure",metric),control("Range",range));
    panel.append(title("Distributions","Observed on-chain payouts · UTC days",controls));
    const box=add(make("section",null,"market-panel"),summary,chart,
      make("p","Sampled rounds only; even observed days may be incomplete. Gaps are unknown, not zero. A hollow dot denotes the current UTC day. The normalized XECX rate is a comparison basis, not proof of eligibility or future returns.","market-muted"));
    const details=make("details");details.append(make("summary","Show daily values"),table);box.append(details);panel.append(box);
    panel.append(make("p","Personal payouts are not in this public snapshot. No watch address is sent or stored. FIRMA has drop-discovery evidence but no validated payout rounds in this dataset.","market-muted"));
    let points;
    function update(){
      const rounds=state.distribution===XECX?data.snapshot.xecx.rounds:[];
      points=series(rounds,state.days,utcDay(Date.now()),state.measure);
      const known=points.filter(p=>p.value!==null);
      summary.textContent=units[state.measure]+" · "+known.length+" of "+points.length+" days observed · snapshot "+data.snapshot.observedAt.slice(0,10)+" UTC";
      plot(chart,points,state.measure);
      const t=make("table"),head=make("tr");for(const x of ["UTC day",units[state.measure],"Rounds"])head.append(make("th",x));t.append(add(make("thead"),head));
      const body=make("tbody");for(const p of points){const tr=make("tr");tr.append(make("td",p.date),make("td",p.value===null?"Unknown":fmt.format(p.value)),make("td",p.value===null?"—":p.rounds));body.append(tr);}t.append(body);table.replaceChildren(t);
    }
    update();if(typeof ResizeObserver==="function"){resize=new ResizeObserver(()=>plot(chart,points,state.measure));resize.observe(chart);}
  }
  function openArchivedMessage(m){
    const row=safeList(root.CHISEL_PORTAL?.state?.portalRows).find(x=>x.txid===m.txid&&["ecash","xec"].includes(x.coin));
    if(row&&root.CHISEL_PORTAL?.openRecord){close();root.CHISEL_PORTAL.openRecord(row);return;}
    const u=new URL(root.location.href);u.search="";u.hash="";
    for(const [key,value] of Object.entries({mode:"portal",ecosystem:"ecash",coin:"ecash",txid:m.txid,block:String(m.block),year:String(m.year)}))u.searchParams.set(key,value);
    // rawPath was checked against the exact V2 block/txid contract in indexMessages.
    u.searchParams.set("data",new URL("../"+m.rawPath,safeSnapshotUrl()).href);
    root.location.href=u.href;
  }
  let balanceRead;
  function xecBalance(address, refresh) {
    if(!refresh && balanceRead?.address===address && Date.now()-balanceRead.started<30000)return balanceRead.promise;
    let timeout;
    const result=Promise.race([
      import("./chisel.ecash.js?rev=20261221-xec-balance-v21087").then(mod =>
        mod.nativeAddressBalance(mod.chronikClient(),address).then(value => ({
          total:mod.formatXec(value.confirmedSats+value.pendingSats+value.excludedSats),
          confirmed:mod.formatXec(value.confirmedSats),
          pending:mod.formatXec(value.pendingSats),
          excluded:mod.formatXec(value.excludedSats)
        }))),
      new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error("Balance check timed out.")),10000);})
    ]).finally(()=>clearTimeout(timeout));
    const reading={address,started:Date.now(),promise:result};
    balanceRead=reading;
    result.catch(()=>{if(balanceRead===reading)balanceRead=null;});
    return result;
  }
  function accountControls(section, visible) {
    const card=$("portalPersonalAccount"), source=$("portalPersonalAccountAddress");
    const output=make("code",null,"market-id"), status=make("p","", "market-muted");
    output.hidden=true;status.setAttribute("role","status");
    const explorer=link("eCash address history");explorer.hidden=true;
    const refresh=button("Refresh XEC balance",()=>sync(true));refresh.hidden=true;
    section.append(output,status,add(make("div",null,"actions"),explorer,refresh));
    let last=null, generation=0;
    async function sync(force=false) {
      const on=visible();
      if(section.hidden!==!on)section.hidden=!on;
      const active=card?.hidden===false?(card.dataset.currency||""):"";
      const value=active?source?.textContent.trim():"";
      const id=on?active+"|"+value:"";
      if(!force&&id===last)return;
      last=id;const ticket=++generation;
      output.hidden=explorer.hidden=refresh.hidden=true;
      output.textContent="";explorer.removeAttribute("href");
      if(!on)return;
      if(!value){status.textContent="Load your Chisel identity under Account to check its XEC balance.";return;}
      let address;
      try{address=await linkedEcashAddress(active,value);}
      catch(error){if(ticket===generation)status.textContent=error.message;return;}
      if(ticket!==generation)return;
      output.textContent=address;output.hidden=false;
      explorer.href="https://explorer.e.cash/address/"+encodeURIComponent(address);explorer.hidden=false;
      status.textContent="Checking eCash balance…";
      try{
        const funds=await xecBalance(address,force);
        if(ticket!==generation)return;
        status.textContent=funds.total+" XEC total · "+funds.confirmed+" confirmed regular XEC"+
          (funds.pending==="0.00"?"":" · "+funds.pending+" unconfirmed")+
          (funds.excluded==="0.00"?"":" · "+funds.excluded+" in token or coinbase outputs");
      }catch(_){if(ticket===generation)status.textContent="XEC balance unavailable. Try refreshing.";}
      finally{if(ticket===generation)refresh.hidden=false;}
    }
    return sync;
  }
  let syncMarketAccount;
  function marketAccount(){
    const section=add(make("section",null,"market-panel"),make("h2","Your XEC address"));
    panel.append(section);
    syncMarketAccount=accountControls(section,()=>dialog.open&&section.isConnected);
    syncMarketAccount();
  }
  function sendView(){
    panel.append(title("Send XEC","Prepare a payment and review it in your own wallet."));
    marketAccount();
    const address=make("input"), amount=make("input");
    address.type="text";address.placeholder="ecash:…";address.autocomplete="off";address.spellcheck=false;
    amount.type="text";amount.placeholder="5.46";amount.inputMode="decimal";amount.autocomplete="off";
    const preview=make("p","Enter the recipient and amount.","market-muted");preview.setAttribute("role","status");
    const review=link("Review in Cashtab");review.hidden=true;review.referrerPolicy="no-referrer";
    panel.append(add(make("section",null,"market-panel"),
      add(make("div",null,"market-compose-fields"),control("Recipient eCash address",address),control("Amount in XEC",amount)),
      preview,review,
      make("p","Chisel does not choose the sending account, sign, or broadcast. In Cashtab, check the source, recipient, amount, and network fee before approving.","market-muted")));
    function update(){
      review.hidden=true;review.removeAttribute("href");
      if(!address.value.trim()||!amount.value.trim()){preview.textContent="Enter the recipient and amount.";return;}
      try{
        const draft=paymentDraft(address.value,amount.value);
        preview.textContent=draft.amount+" XEC to "+draft.recipient+" · network fee additional";
        review.href=draft.cashtabUrl;review.hidden=false;
      }catch(error){preview.textContent=error.message;}
    }
    for(const input of [address,amount])input.addEventListener("input",update);
  }
  function ecosystemView(data){
    panel.append(title("eCash","Explore the ledger, its applications and public communications"));
    const shortcut=add(make("div",null,"market-ecosystem-nav"),
      button("Tokens & marketplace",()=>showView("gallery")),
      button("Messages",()=>{state.messageToken="";showView("messages");}),
      button("Compose a message",()=>showView("compose")),
      button("Send XEC",()=>showView("send")),
      button("Distributions",()=>showView("distributions")),
      button("Interactions",()=>showView("interactions")));
    panel.append(shortcut);
    marketAccount();
    const services=ecosystemServices(data.profile);
    const apps=add(make("section",null,"market-panel"),make("h2","Ecosystem applications"));
    if(!services.length)apps.append(make("p","The dated ledger profile has no service directory yet.","market-muted"));
    for(const service of services){
      const body=add(make("div"),make("h3",service.name),make("p",service.description||service.category,"market-muted"));
      apps.append(add(make("article",null,"market-ecosystem-service"),body,
        add(make("div",null,"market-ecosystem-service-actions"),tag(service.category||"Application"),link("Open website",service.url))));
    }
    panel.append(apps);
  }
  function composeView(){
    panel.append(title("Compose an eCash message","Cashtab-compatible public message · LOKAD 00746162"),
      button("← Messages",()=>showView("messages")));
    const address=make("input");address.type="text";address.placeholder="ecash:…";address.value=state.draft.address;address.autocomplete="off";address.spellcheck=false;
    const amount=make("input");amount.type="text";amount.inputMode="decimal";amount.value=state.draft.amount;
    const message=make("textarea");message.rows=5;message.placeholder="Public on-chain message";message.value=state.draft.message;
    const count=make("p",null,"market-muted"),preview=make("section",null,"market-preview"),actions=make("div",null,"market-message-actions");
    const fields=add(make("div",null,"market-compose-fields"),control("Recipient eCash address",address),control("XEC attached (network fee additional)",amount),
      add(make("label"),make("span","Message"),message),count);
    const form=add(make("section",null,"market-panel"),fields,preview,actions);
    panel.append(form,make("p","Chisel builds the native bytes and payment request only. Open a wallet to review the recipient, amount, message and fee before signing. If broadcast, the text is public and permanent. This is a direct Cashtab-format message, not an eCashChat conversation or token-holder airdrop.","market-muted"));
    function update(){
      state.draft={address:address.value,amount:amount.value,message:message.value};
      count.textContent=new TextEncoder().encode(message.value).length+" / 215 UTF-8 bytes";
      preview.replaceChildren();actions.replaceChildren();
      try{
        const draft=messageDraft(address.value,amount.value,message.value);
        preview.append(make("h3","Review payment and native bytes"),
          make("p",draft.amount+" XEC to "+draft.recipient,"market-id"));
        const details=make("details");details.append(make("summary","Native OP_RETURN and payment URI"),
          make("p",draft.scriptHex,"market-id"));
        const uri=make("textarea");uri.value=draft.uri;uri.readOnly=true;uri.rows=3;uri.setAttribute("aria-label","Unsigned eCash payment URI");
        details.append(uri);preview.append(details);
        actions.append(link("Review in Cashtab",draft.cashtabUrl),link("Open compatible wallet",draft.walletUrl));
      }catch(error){
        preview.append(make("p",error.message,"market-muted"));
      }
    }
    for(const field of [address,amount,message])field.addEventListener("input",update);
    update();
  }
  function messagesView(data){
    panel.append(title("Messages","Public ledger communications · select a token community",button("Compose message",()=>showView("compose"))));
    if(!messagesCached){
      panel.append(make("p","Loading archived messages…","market-muted"));
      loadMessages().then(()=>{if(dialog?.open&&state.view==="messages"&&!state.asset)draw();})
        .catch(()=>{if(dialog?.open&&state.view==="messages"){panel.append(make("p","Could not load the message index."));}});
      return;
    }
    const v=messagesCached, selected=v.selected;
    const indexed=v.survey?.markers.find(m=>m.kind==="drop");
    const historic=atom(data.snapshot.drop?.reportedHistoryTransactions)?data.snapshot.drop.reportedHistoryTransactions:null;
    const indexCount=indexed?indexed.total:historic;
    const when=v.survey?.observedAt||data.snapshot.drop?.observedAt||data.snapshot.observedAt;
    panel.append(stats([["Archived messages",v.selectionAvailable?selected.length:"Unavailable"],
      [indexed?"Confirmed drop marker hits":"Earlier reported drop hits",indexCount===null?"Unknown":fmt.format(indexCount)],
      [v.survey?"Sampled message target tokens":"Archived target tokens",v.survey?v.survey.targets.length:new Set(selected.map(m=>m.tokenId)).size]]));
    panel.append(make("p","Marker count as of "+String(when).slice(0,10)+" UTC; many drops are ordinary payments with no message. The selected archive is not a complete network history.","market-muted"));
    if(v.survey){
      const labels={"drop":"Message-bearing airdrop","cashtab-message":"Cashtab message","ecash-chat":"eCashChat","token-trollbox":"Token trollbox"};
      const survey=add(make("section",null,"market-panel"),make("h2","Protocol discovery"));
      for(const m of v.survey.markers){
        survey.append(add(make("div",null,"market-event"),add(make("div"),make("strong",labels[m.kind]),
          make("p",m.markerHex+" · "+fmt.format(m.total)+" confirmed index hits","market-muted")),
          make("span",m.messages+" readable payloads / "+m.sample+" sampled transactions"+(m.unrecognized?" · "+m.unrecognized+" not decoded":""),"market-muted")));
      }
      if(v.survey.targets.length){
        const list=add(make("div",null,"market-message-targets"),make("h3","Message-bearing airdrops by target token"));
        for(const t of v.survey.targets){
          const a=data.assets.find(x=>x.id===t.id);
          list.append(button((a?.ticker||a?.name||t.id.slice(0,12)+"…")+" · "+t.count,()=>{state.messageToken=t.id;draw();saveRoute(true);}));
        }
        survey.append(list);
      }
      panel.append(survey);
    }
    const candidates=safeList(v.survey?.candidates).filter(m=>!selected.some(a=>a.txid===m.txid));
    const tokens=new Set([...selected,...candidates].map(m=>m.tokenId));
    for(const t of safeList(v.survey?.targets))tokens.add(t.id);
    if(state.messageToken)tokens.add(state.messageToken);
    const tokenName=id=>{const a=data.assets.find(a=>a.id===id);return a?.ticker||a?.name||id.slice(0,12)+"…";};
    const tokenFilter=select([["","All token communities"],...[...tokens].map(id=>[id,tokenName(id)])],state.messageToken,
      val=>{state.messageToken=val;saveRoute(true);populate();});
    tokenFilter.setAttribute("aria-label","Target token community");
    const search=make("input");search.type="search";search.placeholder="Search messages or transaction IDs";search.value=state.messageQuery;
    search.setAttribute("aria-label","Search messages");
    search.addEventListener("input",()=>{state.messageQuery=search.value;populate();});
    const results=make("div"), discovered=make("div");
    panel.append(add(make("div",null,"market-tools"),search,tokenFilter),results,discovered);
    function populate(){
      results.replaceChildren();discovered.replaceChildren();
      const rows=messagesFor(selected,state.messageToken,state.messageQuery);
      results.append(make("h2","Archived messages · "+rows.length));
      if(!v.selectionAvailable)results.append(make("p","Annual selected-message index unavailable. Retry to reload.", "market-muted"),
        button("Retry",()=>{messagesCached=null;draw();}));
      else if(!rows.length)results.append(make("p","No archived messages match these filters.","market-muted"));
      for(const m of rows){
        const a=data.assets.find(a=>a.id===m.tokenId);
        const heading=add(make("div",null,"market-message-head"),tag(tokenName(m.tokenId)),make("span",m.day+" UTC","market-muted"));
        const actions=add(make("div",null,"market-message-actions"),button("Open record",()=>openArchivedMessage(m)),link("Explorer",explorer(m.txid)));
        if(a)actions.append(button("Token",()=>showAsset(a)));
        results.append(add(make("article",null,"market-panel"),heading,make("h3",m.title),make("p",m.message,"market-message-body"),actions));
      }
      if(!v.survey){discovered.append(make("p","A fresh marker survey has not been published to the dated eCash registry.","market-muted"));return;}
      const newRows=messagesFor(candidates,state.messageToken,state.messageQuery);
      discovered.append(make("h2","Discovered, not archived · "+newRows.length));
      for(const c of newRows)discovered.append(eventRow(tokenName(c.tokenId)+" · "+c.day,c.messageBytes+" UTF-8 bytes · block "+c.block,c.txid));
      if(!newRows.length)discovered.append(make("p","No unarchived sample candidates match these filters.","market-muted"));
    }
    populate();
  }
  function interactionView(data){
    panel.append(title("Interactions","Distinct ledger evidence, linked to first-class assets"));
    const dated=add(make("section",null,"market-panel"),make("h2","Dated XECX rounds"));
    for(const r of [...safeList(data.snapshot.xecx.rounds)].sort((a,b)=>b.day.localeCompare(a.day)))dated.append(eventRow(r.day+" · XECX payout",fmt.format(r.distributedSats/100)+" XEC · "+r.paymentOutputs+" outputs",r.txid));
    const drops=add(make("section",null,"market-panel"),make("h2","Drop discovery · event dates unindexed"),
      make("p","One public example per token in the bounded sample. These are not verified yield events.","market-muted"));
    for(const a of data.assets.filter(a=>a.exampleTxid).sort((a,b)=>b.drops-a.drops)){
      const item=eventRow(a.name||a.id.slice(0,12)+"…",a.drops+" sampled occurrence(s)",a.exampleTxid);item.append(button("Asset",()=>showAsset(a)));drops.append(item);
    }
    const voices=add(make("section",null,"market-panel"),make("h2","Public messages"),
      button("Browse messages",()=>{state.messageToken="";showView("messages");}));
    panel.append(dated,drops,voices);
  }
  function draw(){
    if(!dialog?.open||(!cached&&state.view!=="send"))return;
    if(resize){resize.disconnect();resize=null;}
    for(const b of $("marketTabs").querySelectorAll("button"))b.setAttribute("aria-pressed",String(b.dataset.view===state.view||(state.view==="compose"&&b.dataset.view==="messages")));
    panel.replaceChildren();
    syncMarketAccount=null;
    if(state.view==="send"){sendView();return;}
    if(state.asset){const a=cached.assets.find(a=>a.id===state.asset);if(a){assetDetail(cached,a);return;}state.asset=null;}
    if(state.view==="ecosystem")ecosystemView(cached);else if(state.view==="compose")composeView();else if(state.view==="distributions")distributions(cached);else if(state.view==="interactions")interactionView(cached);else if(state.view==="messages")messagesView(cached);else createGallery(cached);
  }
  async function open(){
    if(!dialog)return;
    if(!dialog.open){focusBefore=doc.activeElement;dialog.showModal();saveRoute(true);}
    if(cached || state.view==="send"){draw();return;}
    const ticket=++request;panel.replaceChildren(make("p","Loading published eCash data…"));
    try{await load();if(dialog.open&&ticket===request)draw();}
    catch(error){if(dialog.open&&ticket===request)panel.replaceChildren(make("h1","Marketplace unavailable"),make("p",error.message||"Could not load the public snapshot."),button("Retry",open));}
  }
  function close(){
    if(dialog?.open)dialog.close();
    syncMarketAccount?.();
    request++;if(resize){resize.disconnect();resize=null;}saveRoute(false);
    if(focusBefore?.focus)focusBefore.focus();
  }
  function bind(){
    dialog=$("chiselMarketplace");if(!dialog)return;panel=$("marketContent");
    for(const [view,name] of [["ecosystem","Ecosystem"],["gallery","Tokens"],["distributions","Distributions"],["interactions","Interactions"],["messages","Messages"],["send","Send XEC"]]){
      const b=button(name,()=>showView(view));b.dataset.view=view;$("marketTabs").append(b);
    }
    $("marketClose").addEventListener("click",close);
    dialog.addEventListener("cancel",e=>{e.preventDefault();close();});
    for(const trigger of doc.querySelectorAll("[data-open-marketplace]"))trigger.addEventListener("click",()=>{
      const menu=$("appMenu");if(menu)menu.open=false;
      const view=trigger.dataset.marketView;
      if(["ecosystem","gallery","distributions","interactions","messages","send"].includes(view)){
        state.view=view;state.asset=null;state.messageToken="";
      }
      open();
    });
    if(new URL(root.location.href).searchParams.get("ecosystem")==="ecash") $("marketClose").textContent="Return to eCash records";
    const inline=$("portalXecAccount");
    const syncInline=inline&&accountControls(inline,()=>{
      if(doc.body.dataset.mode!=="portal")return false;
      const scope=root.CHISEL_ECOSYSTEM?.active();
      if(scope)return scope.id==="ecash";
      const checked=doc.querySelectorAll(".portalSourceFilterGrid input:checked");
      return checked.length===1&&checked[0].id==="portalFilterEcash";
    });
    const sync=()=>{syncInline?.();syncMarketAccount?.();};
    const account=$("portalPersonalAccount");
    if(account)new MutationObserver(sync).observe(account,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["hidden","data-currency"]});
    doc.addEventListener("change",e=>{if(e.target.closest?.(".portalSourceFilterGrid"))sync();});
    doc.addEventListener("click",e=>{if(e.target.closest?.(".portalSourceFilterActions"))setTimeout(sync,0);});
    root.addEventListener("chisel:mode",sync);sync();
    const query=new URL(root.location.href).searchParams;
    if(query.get("app")==="marketplace"){
      if(["ecosystem","gallery","distributions","interactions","messages","compose","send"].includes(query.get("marketView")))state.view=query.get("marketView");
      if(TOKEN.test(query.get("messageToken")||""))state.messageToken=query.get("messageToken");
      if(query.get("asset")==="native"||TOKEN.test(query.get("asset")||""))state.asset=query.get("asset");
      open();
    }
    root.CHISEL_ASSET_MARKET.open=open;root.CHISEL_ASSET_MARKET.close=close;
  }
  if(doc.readyState==="loading")doc.addEventListener("DOMContentLoaded",bind);else bind();
})(typeof window!=="undefined"?window:globalThis);
