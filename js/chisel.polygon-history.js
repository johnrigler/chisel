/* Public Polygon mainnet reads only; no wallet connections or transaction writes. */
(function(root){
  "use strict";
  const INDEX="https://polygon.blockscout.com/api/v2";
  const RPC=["https://polygon-bor-rpc.publicnode.com","https://polygon.drpc.org"];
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
    const status=tx.status==="error"?"Reverted":tx.status==="ok"?"Confirmed":block?"Included":"Pending";
    return {id,from,to,block,method,status,amount:units(tx.value),
      when:typeof tx.timestamp==="string"&&Number.isFinite(Date.parse(tx.timestamp))?new Date(tx.timestamp).toISOString().slice(0,16).replace("T"," ")+" UTC":"",
      direction:from===account?(to===account?"Self":"Sent"):"Received"};
  }
  root.CHISEL_POLYGON_HISTORY=Object.freeze({address,hash,historyUrl,senderUrl,portalUrl,units,cursor,normalize});
  const d=root.document;
  if(!d||!d.getElementById("polygon-history"))return;
  const $=id=>d.getElementById(id), refs={form:$("polygon-find"),query:$("polygon-query"),status:$("polygon-status"),
    summary:$("polygon-summary"),account:$("polygon-account"),balance:$("polygon-balance"),scan:$("polygon-scan"),
    linked:$("polygon-linked"),records:$("polygon-records"),list:$("polygon-list"),more:$("polygon-more"),empty:$("polygon-empty")};
  const el=(tag,text,cls)=>{const n=d.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
  const link=(href,text,external=false)=>{const a=el("a",text);a.href=href;if(external){a.target="_blank";a.rel="noopener noreferrer";}return a;};
  let current,more="",seen=new Set(),pages=0,lastCursor="";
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
    if(linked)card.append(el("p","This is the transaction you followed from the sender link.","hint"));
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
  async function history(account,req,older){
    if(older&&(!more||pages>=5))return;
    const used=older?more:"";
    refs.more.disabled=true;
    try{
      const data=await read(INDEX+"/addresses/"+account+"/transactions"+(used?"?"+used:""),req.signal);
      if(req.signal.aborted||current!==req)return;
      if(!Array.isArray(data?.items))throw Error("Invalid address history.");
      pages++;
      for(const item of data.items.slice(0,50)){
        const record=normalize(item,account);
        if(!record||seen.has(record.id))continue;
        seen.add(record.id);refs.list.append(render(record,false));
      }
      const next=cursor(data.next_page_params);
      more=pages<5&&next!==used&&next!==lastCursor?next:"";lastCursor=used;
      refs.more.hidden=!more;
      refs.empty.textContent=seen.size?"":"No indexed account transactions returned.";
    }catch(e){
      if(req.signal.aborted||current!==req)return;
      refs.empty.textContent=e.status===429?"History provider rate limit reached. Wait and refresh, or open PolygonScan.":
        "Indexed address history is unavailable right now. Open PolygonScan for the full address view.";
    }finally{if(!req.signal.aborted&&current===req)refs.more.disabled=false;}
  }
  async function show(){
    current?.abort();const req=current=new AbortController();
    const q=new URLSearchParams(root.location.hash.slice(1)),account=address(q.get("address")),reference=hash(q.get("fromTx"));
    refs.status.textContent="";refs.linked.replaceChildren();refs.list.replaceChildren();
    refs.summary.hidden=!account;refs.records.hidden=!account;refs.more.hidden=true;
    seen=new Set();more="";lastCursor="";pages=0;
    if(!account)return;
    refs.query.value=account;refs.account.textContent=account;refs.balance.textContent="Reading balance…";
    refs.scan.href="https://polygonscan.com/address/"+account;
    refs.empty.textContent="Reading indexed transactions…";
    refs.more.onclick=()=>history(account,req,true);
    const jobs=[history(account,req,false), publicRead("eth_getBalance",[account,"latest"],req.signal).then(result=>{
      if(current===req&&!req.signal.aborted)refs.balance.textContent=units(result);
    })];
    if(reference)jobs.push(publicRead("eth_getTransactionByHash",[reference],req.signal).then(raw=>{
      if(current!==req||req.signal.aborted)return;
      const tx=normalize(raw,account,reference);
      if(!tx){refs.status.textContent="Could not verify the linked sender transaction.";return;}
      refs.linked.append(render(tx,true));
      // Avoid repeating the same hash when the index also supplies this record.
      const duplicate=refs.list.querySelector('[data-txid="'+tx.id+'"]');
      if(duplicate)duplicate.remove();
      seen.add(tx.id);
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
  $("polygon-refresh").onclick=show;
  $("polygon-copy").onclick=async()=>{
    try{await root.navigator.clipboard.writeText(root.location.href);refs.status.textContent="Address page link copied.";}
    catch{refs.status.textContent="Copy the link from your browser’s address bar.";}
  };
  root.addEventListener("hashchange",show);
  show();
})(typeof window==="undefined"?globalThis:window);
