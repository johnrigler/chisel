/* Read-only ERC-20 investigation: transaction origin, not Transfer.from, is the evidence. */
(function(root){
  "use strict";
  const holdings=root.CHISEL_EVM_HOLDINGS;
  const {chains,address,units,read}=holdings;
  const zero="0x"+"0".repeat(40), hash=v=>typeof v==="string"&&/^0x[0-9a-f]{64}$/i.test(v)?v.toLowerCase():"";
  const text=v=>typeof v==="string"?v.replace(/[\u0000-\u001f\u007f-\u009f\u061c\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g," ").trim().slice(0,160):"";
  const party=v=>address(v?.hash), wallet=v=>Boolean(party(v)&&party(v)!==zero&&(v.is_contract===false||v.proxy_type==="eip7702"));
  const time=v=>typeof v==="string"&&Number.isFinite(Date.parse(v))?v:"";
  function successful(tx){return tx?.status==="ok"&&tx.result==="success"&&Number.isSafeInteger(tx.block_number)&&tx.block_number>0&&wallet(tx.from)&&hash(tx.hash);}
  function directEvidence(tx,contract){
    if(!successful(tx)||party(tx.to)!==contract)return null;
    const input=typeof tx.raw_input==="string"?tx.raw_input.toLowerCase():"";
    if(!/^0x[0-9a-f]+$/.test(input)||input.length<138)return null;
    const selector=input.slice(0,10), amount=BigInt("0x"+input.slice(74,138));
    let kind;
    if(selector==="0xa9059cbb")kind=amount===0n?"Zero transfer call":"Transfer call";
    else if(selector==="0x095ea7b3")kind=amount===0n?"Revoke / zero approval":"Approval call";
    else if(selector==="0x39509351")kind="Increase allowance call";
    else if(selector==="0xa457c2d7")kind="Decrease allowance call";
    // transferFrom may move someone else's tokens; do not attribute it to the event owner.
    else if(selector==="0x23b872dd"&&input.length>=202)kind="Delegated transfer call";
    else return null;
    return {account:party(tx.from),hash:hash(tx.hash),kind,at:time(tx.timestamp),block:tx.block_number};
  }
  function transferEvidence(tx,events,contract){
    if(!successful(tx))return null;
    const signer=party(tx.from);
    let sent=false,received=false;
    for(const e of events){
      if(hash(e.transaction_hash)!==hash(tx.hash)||address(e.token?.address_hash)!==contract||
         (e.token_type||e.token?.type)!=="ERC-20"||!/^\d{1,78}$/.test(e.total?.value||"")||BigInt(e.total.value)===0n)continue;
      if(party(e.from)===signer)sent=true;
      if(party(e.to)===signer)received=true;
    }
    if(!sent&&!received)return null;
    return {account:signer,hash:hash(tx.hash),kind:sent&&received?"Sent and received":sent?"Sent in signed transaction":"Received in signed transaction",at:time(tx.timestamp),block:tx.block_number};
  }
  function mergeEvidence(rows,items){
    for(const e of items){
      if(!e)continue;
      let entry=rows.get(e.account);
      if(!entry){entry={account:e.account,evidence:new Map(),balance:null};rows.set(e.account,entry);}
      let proof=entry.evidence.get(e.hash);
      if(!proof)entry.evidence.set(e.hash,{...e,kinds:new Set([e.kind])});
      else proof.kinds.add(e.kind);
    }
  }
  const sortedEvidence=row=>Array.from(row.evidence.values()).sort((a,b)=>b.block-a.block||b.at.localeCompare(a.at));
  const sortRows=rows=>Array.from(rows.values()).sort((a,b)=>sortedEvidence(b)[0].block-sortedEvidence(a)[0].block||b.evidence.size-a.evidence.size||a.account.localeCompare(b.account));
  function paging(base,cursor){
    const url=new URL(base);
    if(cursor&&typeof cursor==="object")for(const [key,value] of Object.entries(cursor)){
      if(/^[a-z_]{1,40}$/.test(key)&&["string","number"].includes(typeof value)&&String(value).length<=256)url.searchParams.set(key,String(value));
    }
    return url.href;
  }
  async function page(base,cursor,signal){
    const data=await read(paging(base,cursor),signal);
    if(!Array.isArray(data?.items)||!("next_page_params" in data))throw Error("Unexpected index response.");
    return data;
  }
  async function pool(items,fn,signal,limit=3){
    let i=0;await Promise.all(Array.from({length:Math.min(limit,items.length)},async()=>{
      while(!signal.aborted&&i<items.length){const item=items[i++];await fn(item);}
    }));
  }
  async function balances(chain,contract,rows,signal){
    const rpc=body=>read(chain.rpc,signal,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
    try{
      const network=await rpc({jsonrpc:"2.0",id:1,method:"eth_chainId",params:[]});
      if(network?.result!==chain.hex)return;
    }catch{return;}
    const toCheck=Array.from(rows.values()).filter(x=>x.balance===null);
    // One bounded batch per 20 public balances. Unknown is never treated as zero.
    for(let offset=0;offset<toCheck.length&&!signal.aborted;offset+=20){
      const part=toCheck.slice(offset,offset+20);
      try{
        const reply=await rpc(part.map((r,i)=>({jsonrpc:"2.0",id:i+1,method:"eth_call",params:[{to:contract,data:"0x70a08231"+r.account.slice(2).padStart(64,"0")},"latest"]})));
        if(!Array.isArray(reply))continue;
        for(const result of reply){
          if(!Number.isSafeInteger(result.id)||result.id<1||result.id>part.length||result.error||!/^0x[0-9a-f]{64}$/i.test(result.result||""))continue;
          part[result.id-1].balance=BigInt(result.result).toString();
        }
      }catch{/* show unresolved; no blind zero */}
    }
  }
  function createScan(chainId,contract){
    const chain=chains[chainId];contract=address(contract);
    if(!chain||!contract||contract===zero)throw Error("Invalid token selection.");
    const tokenBase=chain.explorer+"/api/v2/tokens/"+contract;
    const directBase=chain.explorer+"/api/v2/addresses/"+contract+"/transactions?filter=to";
    const rows=new Map(),txCache=new Map(),seenEvents=new Set(),seenCalls=new Set();
    let directCursor=null,transferCursor=null,directDone=false,transferDone=false,meta=null,rounds=0,oldestCall="",oldestTransfer="";
    async function load(signal,onProgress=()=>{},onMetadata=()=>{}){
      if(!meta){
        const token=await read(tokenBase,signal);
        if(address(token.address_hash)!==contract||token.type!=="ERC-20")throw Error("Expected an ERC-20 token contract.");
        if(signal.aborted)throw Error("Cancelled.");
        meta=token;onMetadata(meta,new Date().toISOString());
      }
      if(signal.aborted)throw Error("Cancelled.");
      if(rounds>=10||directDone&&transferDone)return snapshot();
      const [calls,transfers]=await Promise.allSettled([
        directDone?null:page(directBase,directCursor,signal),
        transferDone?null:page(tokenBase+"/transfers",transferCursor,signal)
      ]);
      if(signal.aborted)throw Error("Cancelled.");
      let gaps=[];
      if(calls.status==="fulfilled"&&calls.value){
        const data=calls.value;
        for(const tx of data.items){
          const h=hash(tx.hash);if(!h)continue;
          seenCalls.add(h);txCache.set(h,tx);mergeEvidence(rows,[directEvidence(tx,contract)]);
          if(time(tx.timestamp)&&(!oldestCall||tx.timestamp<oldestCall))oldestCall=tx.timestamp;
        }
        directCursor=data.next_page_params;directDone=!directCursor;
      }else if(calls.status==="rejected")gaps.push("Direct calls unavailable.");
      if(transfers.status==="fulfilled"&&transfers.value){
        const data=transfers.value,grouped=new Map();
        for(const e of data.items){
          const h=hash(e.transaction_hash);if(!h||address(e.token?.address_hash)!==contract)continue;
          seenEvents.add(h+":"+e.log_index);
          if(time(e.timestamp)&&(!oldestTransfer||e.timestamp<oldestTransfer))oldestTransfer=e.timestamp;
          if(!grouped.has(h))grouped.set(h,[]);
          grouped.get(h).push(e);
        }
        const needed=[...grouped.keys()].filter(h=>!txCache.has(h)&&grouped.get(h).some(e=>wallet(e.from)||wallet(e.to)));
        let failed=0;
        // Direct calls already provide transaction origin. Only look up remaining candidate transactions.
        await pool(needed,async h=>{
          try{const tx=await read(chain.explorer+"/api/v2/transactions/"+h,signal);if(hash(tx.hash)!==h)throw Error("Wrong transaction.");txCache.set(h,tx);}
          catch{failed++;}
        },signal);
        for(const [h,events] of grouped)mergeEvidence(rows,[transferEvidence(txCache.get(h),events,contract)]);
        if(failed)gaps.push(failed+" candidate transaction origins unavailable.");
        transferCursor=data.next_page_params;transferDone=!transferCursor;
      }else if(transfers.status==="rejected")gaps.push("Transfer events unavailable.");
      if(signal.aborted)throw Error("Cancelled.");
      if(calls.status==="rejected"&&transfers.status==="rejected")throw Error("Both activity indexes unavailable; retry.");
      rounds++;onProgress(snapshot(gaps));await balances(chain,contract,rows,signal);
      return snapshot(gaps);
    }
    function snapshot(gaps=[]){return {meta,rows:sortRows(rows),rounds,calls:seenCalls.size,transfers:seenEvents.size,oldestCall,oldestTransfer,more:rounds<10&&!(directDone&&transferDone),gaps};}
    return {load,snapshot};
  }
  function mount(doc){
    const form=doc.getElementById("token-search"),chainSelect=doc.getElementById("token-chain"),field=doc.getElementById("token-contract"),title=doc.getElementById("token-title"),status=doc.getElementById("token-status"),output=doc.getElementById("token-results"),older=doc.getElementById("token-older"),refresh=doc.getElementById("token-refresh"),back=doc.getElementById("token-back"),explorer=doc.getElementById("token-explorer"),transfersLink=doc.getElementById("token-transfer-history"),metadata=doc.getElementById("token-metadata");
    const make=(tag,value,cls)=>{const n=doc.createElement(tag);if(value!=null)n.textContent=value;if(cls)n.className=cls;return n;};
    let scan=null,controller=null,contract="",chainId=137;
    function link(label,url){const a=make("a",label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;}
    function render(result,checking=false){
      const {meta,rows}=result,chain=chains[chainId],symbol=text(meta.symbol)||"tokens";
      title.textContent=(text(meta.name)||"ERC-20 token")+" ("+symbol+") · Active Holders";
      const active=rows.filter(r=>r.balance!==null&&r.balance!=="0"),former=rows.filter(r=>r.balance==="0"),unknown=rows.filter(r=>r.balance===null);
      output.replaceChildren();
      const counts=make("div",null,"token-counts");
      for(const [label,n] of [["Active current holders",active.length],["Active, zero balance",former.length],["Balance unconfirmed",unknown.length]]){
        const box=make("div");box.append(make("strong",String(n)),make("small",label));counts.append(box);
      }
      output.append(counts);
      const covered=date=>date?new Date(date).toLocaleDateString():"—";
      output.append(make("p","Indexed holders: "+(/^\d+$/.test(meta.holders_count||"")?Number(meta.holders_count).toLocaleString():"unknown")+" · Read "+result.calls+" direct calls and "+result.transfers+" transfer events. Oldest calls: "+covered(result.oldestCall)+"; oldest transfers: "+covered(result.oldestTransfer)+".","hint"));
      if(result.gaps.length)output.append(make("p",result.gaps.join(" ")+" Results are partial.","hint"));
      function section(label,items,collapse){
        const box=make(collapse?"details":"section",null,"token-group");
        box.append(make(collapse?"summary":"h2",label+" ("+items.length+")"));
        if(!items.length)box.append(make("p",checking?"Checking token balances…":"None verified in the loaded sample.","hint"));
        for(const item of items){
          const ev=sortedEvidence(item),first=ev[0],row=make("article",null,"token-wallet");
          const left=make("div"),right=make("div",null,"token-balance");
          left.append(link(item.account,chain.explorer+"/address/"+item.account),make("small",ev.length+" signed transaction"+(ev.length===1?"":"s")+" · "+(first.at?new Date(first.at).toLocaleString():"block "+first.block)));
          const evidence=make("details");evidence.append(make("summary","Transaction evidence"));
          for(const proof of ev){const line=make("div");line.append(link([...proof.kinds].join(" / "),chain.explorer+"/tx/"+proof.hash),make("small",proof.at?new Date(proof.at).toLocaleString():"block "+proof.block));evidence.append(line);}
          left.append(evidence);
          right.append(make("strong",item.balance===null?"Unconfirmed":(units(item.balance,meta.decimals)??item.balance+" raw")+" "+symbol));
          if(item.balance!==null)right.append(make("small","Balance at lookup"));
          row.append(left,right);box.append(row);
        }
        output.append(box);
      }
      section("Active current holders",active,false);
      section("Signed activity — balance unconfirmed",unknown,false);
      section("Signed activity — zero balance",former,true);
      older.hidden=!result.more;
      status.textContent=checking?"Checking current ERC-20 balances with public RPC…":"Loaded sample "+result.rounds+" / 10. "+(result.more?"Scan older activity for more results.":"End of this bounded investigation.");
    }
    async function next(){
      if(!scan||controller)return;
      const target=scan,request=controller=new AbortController();
      older.disabled=true;refresh.disabled=true;status.textContent="Reading token transactions…";
      try{const result=await target.load(request.signal,r=>{if(target===scan&&!request.signal.aborted)render(r,true);},(token,checkedAt)=>{if(target!==scan||request.signal.aborted)return;metadata.replaceChildren(make("h2","Token metadata"),holdings.metadataPanel(doc,holdings.analyzeMetadata(token),{chainId,contract,source:"Blockscout token contract",checkedAt}));metadata.hidden=false;});if(target===scan&&!request.signal.aborted)render(result);}
      catch(error){if(target===scan&&!request.signal.aborted){status.textContent="Could not complete the lookup: "+(error.message==="Expected an ERC-20 token contract."?error.message:"provider unavailable. Retry.");older.hidden=false;}}
      finally{if(controller===request){controller=null;older.disabled=false;refresh.disabled=false;}}
    }
    function start(){
      const a=address(field.value),id=Number(chainSelect.value);
      if(!a||a===zero||!chains[id]){status.textContent="Enter a valid ERC-20 contract address.";return;}
      controller?.abort();controller=null;contract=a;chainId=id;field.value=a;scan=createScan(id,a);
      const route=new URL(root.location.href);route.searchParams.set("chain",String(id));route.searchParams.set("token",a);root.history.replaceState(null,"",route.href);
      back.href="index.html?ecosystem="+(id===137?"polygon":"ethereum");
      explorer.href=chains[id].explorer+"/token/"+a;explorer.hidden=false;transfersLink.href=explorer.href+"?tab=token_transfers";transfersLink.hidden=false;metadata.replaceChildren();metadata.hidden=true;
      title.textContent=chains[id].name+" · Active Holders";output.replaceChildren();older.hidden=true;refresh.hidden=false;next();
    }
    form.addEventListener("submit",e=>{e.preventDefault();start();});
    older.addEventListener("click",next);refresh.addEventListener("click",start);
    const params=new URLSearchParams(root.location.search);chainSelect.value=params.get("chain")==="1"?"1":"137";
    field.value=address(params.get("token"));back.href="index.html?ecosystem="+(chainSelect.value==="1"?"ethereum":"polygon");
    if(field.value)start();
  }
  root.CHISEL_EVM_ACTIVITY=Object.freeze({directEvidence,transferEvidence,mergeEvidence,sortRows,createScan});
  if(typeof document!=="undefined")mount(document);
})(typeof window==="undefined"?globalThis:window);
