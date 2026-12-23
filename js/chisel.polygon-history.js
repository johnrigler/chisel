/* Public Polygon mainnet reads only; no wallet connections or transaction writes. */
(function(root){
  "use strict";
  const INDEX="https://polygon.blockscout.com/api/v2";
  const RPC=["https://polygon-bor-rpc.publicnode.com","https://polygon.drpc.org"];
  const ETHERSCAN="https://api.etherscan.io/v2/api", KEY="chisel.evm2.etherscanApiKey";
  const ANCHORS="chisel.polygon.historyAnchors.v1", PAGE_CAP=5, PAGE_SIZE=50;
  const MARKER="0x"+"1".repeat(40);
  const address=v=>typeof v==="string"&&/^0x[0-9a-f]{40}$/i.test(v.trim())?v.trim().toLowerCase():"";
  const hash=v=>typeof v==="string"&&/^(?:0x)?[0-9a-f]{64}$/i.test(v)?"0x"+v.replace(/^0x/i,"").toLowerCase():"";
  function historyUrl(addr,base,reference){
    if(!address(addr))return "";
    const url=new URL("polygon.html",base),q=new URLSearchParams({address:address(addr)});
    if(hash(reference))q.set("fromTx",hash(reference));
    url.hash=q;return url.href;
  }
  function senderUrl(row,base){
    const packet=row?.raw,tx=packet?.tx??packet;
    if(!tx)return "";
    const chainHints=[tx.chainId,packet.chainId,row.index?.chainId,row.summary?.chainId].filter(v=>v!=null&&v!=="");
    if(!chainHints.length||chainHints.some(v=>Number(v)!==137))return "";
    const id=hash(tx.hash??tx.txid??packet.hash??packet.txid);
    if(!id||id!==hash(row.txid))return "";
    return historyUrl(address(tx.from),base,id);
  }
  function portalUrl(id,base){
    if(!hash(id))return "";
    const u=new URL("index.html",base);
    u.search=new URLSearchParams({mode:"portal",coin:"evm",chain:"137",txid:hash(id).slice(2)});
    return u.href;
  }
  function units(v){
    if(typeof v!=="string"||!/^(?:0x[0-9a-f]{1,64}|[0-9]{1,78})$/i.test(v))return "Unavailable";
    try{
      const amount=BigInt(v);if(amount>=(1n<<256n))return "Unavailable";
      const digits=String(amount).padStart(19,"0");
      const decimal=digits.slice(-18).replace(/0+$/,"");
      return digits.slice(0,-18)+(decimal?"."+decimal:"")+" POL";
    }catch{return "Unavailable";}
  }
  function cursor(value){
    if(!value||typeof value!=="object"||Array.isArray(value))return "";
    const q=new URLSearchParams();
    for(const k of ["block_number","index","items_count"]){
      const n=value[k];
      if((typeof n!=="number"&&typeof n!=="string")||!/^\d{1,12}$/.test(String(n))||!Number.isSafeInteger(Number(n)))return "";
      q.set(k,String(Number(n)));
    }
    return Number(q.get("block_number"))>0?q.toString():"";
  }
  function normalize(tx,account,reference){
    const id=hash(tx?.hash),from=address(tx?.from?.hash??tx?.from),to=address(tx?.to?.hash??tx?.to);
    if(!id||!from||(!reference&&from!==account&&to!==account))return null;
    if(reference&&(id!==reference||from!==account||(tx.chainId!=null&&Number(tx.chainId)!==137)))return null;
    const bh=Number(tx.block_number??tx.blockNumber);
    const block=Number.isSafeInteger(bh)&&bh>0?bh:null;
    const method=typeof tx.method==="string"&&/^[a-zA-Z0-9_ .():-]{1,80}$/.test(tx.method)?tx.method:"";
    const status=tx.status==="error"||tx.isError==="1"?"Reverted":tx.status==="ok"||tx.isError==="0"?"Confirmed":block?"Included":"Pending";
    const input=tx.raw_input??tx.input;
    const payload=typeof input!=="string"?null:input==="0x"?false:/^0x(?:[0-9a-f]{2})+$/i.test(input)?true:null;
    const secs=/^[0-9]{1,10}$/.test(String(tx.timeStamp??""))?Number(tx.timeStamp):0;
    const timestamp=typeof tx.timestamp==="string"?Date.parse(tx.timestamp):secs*1000;
    const when=Number.isFinite(timestamp)&&timestamp>0?new Date(timestamp).toISOString().slice(0,16).replace("T"," ")+" UTC":"";
    return {id,from,to,block,method,status,amount:units(tx.value),when,payload,
      direction:from===account?(to===account?"Self":"Sent"):"Received"};
  }
  function summarize(rows){
    const counts={total:0,sent:0,received:0,self:0,thunderwords:0,withCalldata:0,reverted:0};
    const peers=new Map(), seen=new Set(), methods=new Map();
    for(const r of rows){
      if(!r||!hash(r.id)||seen.has(r.id))continue;
      seen.add(r.id);counts.total++;
      if(r.direction==="Sent")counts.sent++;
      if(r.direction==="Received")counts.received++;
      if(r.direction==="Self")counts.self++;
      if(r.to===MARKER&&r.direction==="Sent")counts.thunderwords++;
      if(r.payload===true)counts.withCalldata++;
      if(r.status==="Reverted")counts.reverted++;
      const peer=r.direction==="Sent"?r.to:r.direction==="Received"?r.from:"";
      if(peer)peers.set(peer,(peers.get(peer)||0)+1);
      if(r.method)methods.set(r.method,(methods.get(r.method)||0)+1);
    }
    const sorted=m=>[...m.entries()].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,3);
    return {...counts,peers:sorted(peers),methods:sorted(methods)};
  }
  function markAnchor(storage,account,reference){
    if(!address(account)||!hash(reference))return;
    try{
      const list=readAnchors(storage).filter(([a])=>a!==account);
      storage?.setItem(ANCHORS,JSON.stringify([[account,reference],...list].slice(0,32)));
    }catch{}
  }
  function readAnchors(storage){
    try{
      const list=JSON.parse(storage?.getItem(ANCHORS)||"[]");
      return Array.isArray(list)?list.slice(0,32).filter(p=>Array.isArray(p)&&address(p[0])===p[0]&&hash(p[1])===p[1]):[];
    }catch{return [];}
  }
  root.CHISEL_POLYGON_HISTORY=Object.freeze({address,hash,historyUrl,senderUrl,portalUrl,units,cursor,normalize,summarize});
  const d=root.document;
  if(!d||!d.getElementById("polygon-history"))return;
  const $=id=>d.getElementById(id), refs={form:$("polygon-find"),query:$("polygon-query"),status:$("polygon-status"),
    summary:$("polygon-summary"),account:$("polygon-account"),balance:$("polygon-balance"),scan:$("polygon-scan"),
    linked:$("polygon-linked"),records:$("polygon-records"),list:$("polygon-list"),empty:$("polygon-empty")};
  const el=(tag,text,cls)=>{const n=d.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
  const link=(href,text,external=false)=>{const a=el("a",text);a.href=href;if(external){a.target="_blank";a.rel="noopener noreferrer";}return a;};
  let current,more="",rows=new Map(),pages=0,lastCursor="",linkedId="",indexState="unavailable",source="";
  let storage;try{storage=root.localStorage;}catch{}
  const activity=$("polygon-activity");
  const exportButton=$("polygon-download");
  const holdingsHost=$("polygon-holdings");
  const holdings=root.CHISEL_EVM_HOLDINGS?.mount(holdingsHost,137,{manual:false});
  function paint(){
    const summary=summarize(rows.values());
    activity.replaceChildren();
    if(summary.total){
      activity.append(el("p",summary.total+" distinct records shown · "+summary.sent+" sent · "+summary.received+" received · "+summary.self+" self"));
      const flags=[];
      if(summary.thunderwords)flags.push(summary.thunderwords+" sent to the Chisel Thunderword");
      if(summary.withCalldata)flags.push(summary.withCalldata+" with calldata");
      if(summary.reverted)flags.push(summary.reverted+" reverted");
      if(flags.length)activity.append(el("p",flags.join(" · "),"meta"));
      if(summary.methods.length)activity.append(el("p","Top reported methods: "+summary.methods.map(([k,n])=>k+" ("+n+")").join(", "),"meta"));
      if(summary.peers.length){
        const peers=el("p","Frequent counterparties: ","meta");
        for(const [i,[peer,n]] of summary.peers.entries()){
          if(i)peers.append(d.createTextNode(" · "));
          peers.append(link(historyUrl(peer,root.location.href),peer.slice(0,8)+"…"+peer.slice(-5)+" ("+n+")"));
        }
        activity.append(peers);
      }
    }
    exportButton.hidden=!summary.total;
  }
  async function read(url,signal,options={}){
    const c=new AbortController(),cancel=()=>c.abort();
    signal.addEventListener("abort",cancel,{once:true});if(signal.aborted)cancel();
    const timer=setTimeout(cancel,6800);
    try{
      const response=await root.fetch(url,{...options,signal:c.signal,credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",cache:"no-store"});
      if(!response.ok)throw Object.assign(Error("Provider returned HTTP "+response.status+"."),{status:response.status});
      const reader=response.body.getReader(),decoder=new TextDecoder();
      let size=0,body="";
      while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;
        if(size>3000000){await reader.cancel();throw Error("Response too large.");}
        body+=decoder.decode(value,{stream:true});
      }
      return JSON.parse(body+decoder.decode());
    }finally{clearTimeout(timer);signal.removeEventListener("abort",cancel);}
  }
  async function publicRead(method,params,signal){
    const allow=["eth_chainId","eth_getBalance","eth_getTransactionByHash"];
    if(!allow.includes(method))throw Error("Not a public read.");
    for(const host of RPC){
      if(signal.aborted)break;
      const query=async name=>{const envelope=await read(host,signal,{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({jsonrpc:"2.0",id:1,method:name,params:name==="eth_chainId"?[]:params})});
        if(envelope?.error||!Object.prototype.hasOwnProperty.call(envelope??{},"result"))throw Error("RPC read unavailable.");
        return envelope.result;
      };
      try{
        if(await query("eth_chainId")!=="0x89")continue;
        const value=await query(method);
        if(value!==null)return value;
      }catch(e){if(e.status===429)break;}
    }
    return null;
  }
  function render(tx,linked){
    const card=el("article",undefined,"card");card.dataset.txid=tx.id;
    const head=el("div",undefined,"tx-head");
    const title=tx.to===MARKER?"Chisel Thunderword destination":tx.method||"Polygon transaction";
    head.append(el("strong",title),el("span",tx.direction+" · "+tx.status,"pill"));card.append(head);
    card.append(el("p",[tx.amount,tx.block&&"Block "+tx.block,tx.when].filter(Boolean).join(" · "),"meta"));
    if(linked){
      const reason=tx.to===MARKER?"Linked because it sends to Chisel’s Polygon Thunderword address.":
        "Linked from this sender’s transaction.";
      card.append(el("p",reason+(tx.payload===false?" No calldata was attached.":""),"hint"));
    }
    const detail=el("details"),summary=el("summary","Transaction details");
    const from=el("p","From: "),to=el("p","To: ");
    from.append(link(historyUrl(tx.from,root.location.href,tx.id),tx.from));
    to.append(tx.to?link(historyUrl(tx.to,root.location.href),tx.to):el("span","Contract creation"));
    detail.append(summary,from,to,el("code",tx.id));card.append(detail);
    const tools=el("div",undefined,"view-actions");
    tools.append(link(portalUrl(tx.id,root.location.href),"Open Chisel record"),
      link("https://polygonscan.com/tx/"+tx.id,"PolygonScan transaction",true));
    card.append(tools);return card;
  }
  function savedKey(){
    try{const key=storage?.getItem(KEY)?.trim()||"";return /^[A-Za-z0-9_-]{1,256}$/.test(key)?key:"";}
    catch{return "";}
  }
  function historyUrlFor(account,used){
    if(source!=="etherscan")return INDEX+"/addresses/"+account+"/transactions"+(used?"?"+used:"");
    const q=new URLSearchParams({chainid:"137",module:"account",action:"txlist",address:account,
      page:String(pages+1),offset:String(PAGE_SIZE),sort:"desc",startblock:"0",endblock:"999999999",apikey:savedKey()});
    return ETHERSCAN+"?"+q;
  }
  async function page(account,used,req){
    const data=await read(historyUrlFor(account,used),req.signal);
    if(source!=="etherscan"){
      if(!Array.isArray(data?.items))throw Error("Invalid history.");
      return {items:data.items,next:cursor(data.next_page_params),hasNext:data.next_page_params!=null};
    }
    if(data?.status==="0"&&/no transactions found/i.test(String(data.result)))return {items:[],next:"",hasNext:false};
    if(data?.status!=="1"||!Array.isArray(data.result))throw Error("Configured history provider unavailable.");
    return {items:data.result,next:data.result.length===PAGE_SIZE?String(pages+2):"",hasNext:data.result.length===PAGE_SIZE};
  }
  async function history(account,req){
    refs.list.replaceChildren();refs.empty.textContent="Loading available history…";
    pages=0;more="";lastCursor="";
    let invalid=false, fetched=0;
    while(pages<PAGE_CAP){
      let data;
      try{data=await page(account,more,req);}
      catch(e){
        if(req.signal.aborted||current!==req)return;
        if(!pages&&source!=="etherscan"&&savedKey()&&e.status!==429){source="etherscan";continue;}
        indexState=pages?"partial":"unavailable";
        refs.empty.textContent=pages?"Partial history: the next page could not be loaded.":
          "Indexed history unavailable. Use PolygonScan, or configure the Polygon-supported Etherscan key in Chisel’s workbench.";
        paint();return;
      }
      if(req.signal.aborted||current!==req)return;
      pages++;
      let useful=0;
      if(data.items.length>PAGE_SIZE)invalid=true;
      for(const item of data.items.slice(0,PAGE_SIZE)){
        const record=normalize(item,account);
        if(!record){invalid=true;continue;}
        if(!rows.has(record.id))useful++;
        rows.set(record.id,record);fetched++;
        if(record.id!==linkedId&&!refs.list.querySelector('[data-txid="'+record.id+'"]'))refs.list.append(render(record,false));
      }
      if(!data.hasNext){
        indexState=invalid?"partial":"indexed-end";
        refs.empty.textContent=fetched?(invalid?"Some index rows could not be read.":"Reached the end of the provider’s top-level transaction list."):"The index returned no results.";
        paint();return;
      }
      if(!data.next||data.next===more||data.next===lastCursor||(!useful&&pages>1))break;
      lastCursor=more;more=data.next;paint();
    }
    indexState="partial";refs.empty.textContent="Partial history: stopped at the automatic history limit or a repeated cursor.";paint();
  }
  async function show(){
    current?.abort();const req=current=new AbortController();
    const q=new URLSearchParams(root.location.hash.slice(1)),account=address(q.get("address"));
    const reference=hash(q.get("fromTx"))||readAnchors(storage).find(([a])=>a===account)?.[1]||"";
    refs.status.textContent="";refs.linked.replaceChildren();refs.list.replaceChildren();
    refs.summary.hidden=!account;refs.records.hidden=!account;
    root.CHISEL_ADDRESS_FINGERPRINT?.render($("address-fingerprint"), "polygon", account, 137);
    if(holdingsHost)holdingsHost.hidden=!account;
    holdings?.setAddress(account,{force:true});
    rows=new Map();linkedId="";indexState="loading";source="blockscout";paint();
    if(!account)return;
    refs.query.value=account;refs.account.textContent=account;refs.balance.textContent="Reading balance…";
    refs.scan.href="https://polygonscan.com/address/"+account;
    refs.empty.textContent="Reading indexed transactions…";
    const jobs=[history(account,req), publicRead("eth_getBalance",[account,"latest"],req.signal).then(result=>{
      if(current===req&&!req.signal.aborted)refs.balance.textContent=units(result);
    })];
    if(reference)jobs.push(publicRead("eth_getTransactionByHash",[reference],req.signal).then(raw=>{
      if(current!==req||req.signal.aborted)return;
      const tx=normalize(raw,account,reference);
      if(!tx){refs.status.textContent="Could not verify the linked sender transaction.";return;}
      linkedId=tx.id;if(!rows.has(tx.id))rows.set(tx.id,tx);
      if(tx.to===MARKER)markAnchor(storage,account,tx.id);
      refs.linked.append(render(tx,true));
      // Avoid repeating the same hash when the index also supplies this record.
      const duplicate=refs.list.querySelector('[data-txid="'+tx.id+'"]');
      if(duplicate)duplicate.remove();
      paint();
    }));
    await Promise.all(jobs);
  }
  refs.form.onsubmit=event=>{
    event.preventDefault();
    const addr=address(refs.query.value);
    if(!addr){refs.status.textContent="Enter a 0x address with 40 hexadecimal characters.";return;}
    const url=historyUrl(addr,root.location.href);
    if(url===root.location.href)show();else root.location.href=url;
  };
  exportButton.onclick=()=>{
    const account=address(refs.account.textContent);
    if(!account||!rows.size)return;
    const packet={chainId:137,address:account,linkedTransaction:linkedId||null,coverage:indexState,source,
      checkedAt:new Date().toISOString(),summary:summarize(rows.values()),transactions:[...rows.values()]};
    const url=URL.createObjectURL(new Blob([JSON.stringify(packet,null,2)+"\n"],{type:"application/json"}));
    const a=link(url,"");a.download="polygon-profile-"+account+".json";d.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  };
  $("polygon-refresh").onclick=show;
  $("polygon-copy").onclick=async()=>{
    try{await root.navigator.clipboard.writeText(root.location.href);refs.status.textContent="Address page link copied.";}
    catch{refs.status.textContent="Copy the link from your browser’s address bar.";}
  };
  root.addEventListener("hashchange",show);
  show();
})(typeof window==="undefined"?globalThis:window);
