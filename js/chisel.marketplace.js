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
  root.CHISEL_ASSET_MARKET={indexAssets,series,iconUrl,load,get dataset(){return cached;}};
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
  const state={view:"gallery",asset:null,query:"",filter:"all",days:14,measure:"total",distribution:XECX};
  let dialog,panel,focusBefore,resize=null,request=0;
  function saveRoute(open){
    const u=new URL(root.location.href);
    if(open){u.searchParams.set("app","marketplace");u.searchParams.set("marketView",state.view);
      if(state.asset)u.searchParams.set("asset",state.asset);else u.searchParams.delete("asset");
    }else for(const key of ["app","marketView","asset"])u.searchParams.delete(key);
    root.history.replaceState(root.history.state,"",u.href);
  }
  function title(main,sub,extra){return add(make("div",null,"market-title"),add(make("div"),make("h1",main),make("p",sub,"market-muted")),...(extra?[extra]:[]));}
  function stats(items){const box=make("div",null,"market-statgrid");for(const [name,value] of items)box.append(add(make("div",null,"market-stat"),make("span",name,"market-muted"),make("strong",value)));return box;}
  function tags(a){const box=make("div",null,"market-tags");box.append(tag(a.kind==="unknown"?"Type unindexed":a.kind));if(a.agora)box.append(tag("Agora sample"));if(a.drops)box.append(tag("Drop sample"));return box;}
  function showAsset(a){state.asset=a.id;state.view="gallery";draw();saveRoute(true);}
  function showView(view){state.view=view;state.asset=null;draw();saveRoute(true);}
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
  function interactionView(data){
    panel.append(title("Interactions","Distinct ledger evidence, linked to first-class assets"));
    const dated=add(make("section",null,"market-panel"),make("h2","Dated XECX rounds"));
    for(const r of [...safeList(data.snapshot.xecx.rounds)].sort((a,b)=>b.day.localeCompare(a.day)))dated.append(eventRow(r.day+" · XECX payout",fmt.format(r.distributedSats/100)+" XEC · "+r.paymentOutputs+" outputs",r.txid));
    const drops=add(make("section",null,"market-panel"),make("h2","Drop discovery · event dates unindexed"),
      make("p","One public example per token in the bounded sample. These are not verified yield events.","market-muted"));
    for(const a of data.assets.filter(a=>a.exampleTxid).sort((a,b)=>b.drops-a.drops)){
      const item=eventRow(a.name||a.id.slice(0,12)+"…",a.drops+" sampled occurrence(s)",a.exampleTxid);item.append(button("Asset",()=>showAsset(a)));drops.append(item);
    }
    const voices=add(make("section",null,"market-panel"),make("h2","Selected public voices"));
    for(const v of safeList(data.profile.voices?.records)){
      const item=eventRow(v.title||"Public message",v.date+" · archived Chisel selection",v.txid);
      const open=button("Open in Chisel",()=>{
        const row=safeList(root.CHISEL_PORTAL?.state?.portalRows).find(x=>x.txid===v.txid&&x.coin==="ecash");
        if(row&&root.CHISEL_PORTAL?.openRecord){close();root.CHISEL_PORTAL.openRecord(row);}
        else if(TOKEN.test(v.txid||"")&&Number.isSafeInteger(v.block)){
          const url=new URL(root.location.href);url.search="";url.hash="";url.searchParams.set("mode","portal");url.searchParams.set("coin","ecash");url.searchParams.set("txid",v.txid);url.searchParams.set("block",String(v.block));url.searchParams.set("year",String(data.profile.origin?.year||2026));if(typeof v.archivePath==="string"&&/^data\/transactions\/ecash\/\d+\/\d+\/[0-9a-f]{64}\.json$/.test(v.archivePath))url.searchParams.set("data","https://raw.githubusercontent.com/johnrigler/chisel_2026/main/"+v.archivePath);root.location.href=url.href;
        }
      });item.append(open);voices.append(item);
    }
    panel.append(dated,drops,voices);
  }
  function draw(){
    if(!dialog?.open||!cached)return;
    if(resize){resize.disconnect();resize=null;}
    for(const b of $("marketTabs").querySelectorAll("button"))b.setAttribute("aria-pressed",String(b.dataset.view===state.view));
    panel.replaceChildren();
    if(state.asset){const a=cached.assets.find(a=>a.id===state.asset);if(a){assetDetail(cached,a);return;}state.asset=null;}
    if(state.view==="distributions")distributions(cached);else if(state.view==="interactions")interactionView(cached);else createGallery(cached);
  }
  async function open(){
    if(!dialog)return;
    if(!dialog.open){focusBefore=doc.activeElement;dialog.showModal();saveRoute(true);}
    if(cached){draw();return;}
    const ticket=++request;panel.replaceChildren(make("p","Loading published eCash data…"));
    try{await load();if(dialog.open&&ticket===request)draw();}
    catch(error){if(dialog.open&&ticket===request)panel.replaceChildren(make("h1","Marketplace unavailable"),make("p",error.message||"Could not load the public snapshot."),button("Retry",open));}
  }
  function close(){
    if(dialog?.open)dialog.close();
    request++;if(resize){resize.disconnect();resize=null;}saveRoute(false);
    if(focusBefore?.focus)focusBefore.focus();
  }
  function bind(){
    dialog=$("chiselMarketplace");if(!dialog)return;panel=$("marketContent");
    for(const [view,name] of [["gallery","Gallery"],["distributions","Distributions"],["interactions","Interactions"]]){
      const b=button(name,()=>showView(view));b.dataset.view=view;$("marketTabs").append(b);
    }
    $("marketClose").addEventListener("click",close);
    dialog.addEventListener("cancel",e=>{e.preventDefault();close();});
    for(const trigger of doc.querySelectorAll("[data-open-marketplace]"))trigger.addEventListener("click",()=>{const menu=$("appMenu");if(menu)menu.open=false;open();});
    const query=new URL(root.location.href).searchParams;
    if(query.get("app")==="marketplace"){
      if(["gallery","distributions","interactions"].includes(query.get("marketView")))state.view=query.get("marketView");
      if(query.get("asset")==="native"||TOKEN.test(query.get("asset")||""))state.asset=query.get("asset");
      open();
    }
    root.CHISEL_ASSET_MARKET.open=open;root.CHISEL_ASSET_MARKET.close=close;
  }
  if(doc.readyState==="loading")doc.addEventListener("DOMContentLoaded",bind);else bind();
})(typeof window!=="undefined"?window:globalThis);
