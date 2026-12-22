/* Live inclusion is mutable metadata, separate from immutable transaction bytes. */
(function(root){
  "use strict";
  const TX=/^[0-9a-f]{64}$/i;
  const ESPLORA={
    bitcoin:["https://mempool.space/api","https://blockstream.info/api"],
    bitcoinTestnet4:["https://mempool.space/testnet4/api","https://blockstream.info/testnet4/api"],
    litecoin:["https://litecoinspace.org/api"],
    litecoinTestnet:["https://litecoinspace.org/testnet/api"],
    digibyte:["https://digiexplorer.info/api"]
  };
  const num=v=>v!==null&&v!==undefined&&v!==""&&typeof v!=="boolean"&&Number.isSafeInteger(Number(v))&&Number(v)>=0?Number(v):null;
  const positive=v=>{const n=num(v);return n>0?n:null;};
  const hexId=v=>String(v||"").replace(/^0x/i,"").toLowerCase();
  const first=(...values)=>values.find(v=>v!==null&&v!==undefined);
  const depth=coin=>coin==="polygon"?64:6;
  function network(row,coin){
    if(coin!=="evm")return coin==="bitcointestnet4"?"bitcoinTestnet4":coin;
    const chain=first(row.raw?.chainId,row.raw?.tx?.chainId,row.index?.chainId,row.summary?.chainId);
    return Number(chain)===137?"polygon":"";
  }
  function evidence(row){
    const raw=row.raw||{}, tx=raw.tx||raw.raw||raw, s=tx.status||{}, b=tx.block||raw.block||{}, summary=row.summary||{};
    const receipt=raw.receipt||{};
    const height=positive(first(s.block_height,s.blockHeight,b.height,receipt.blockNumber,tx.blockHeight,tx.block_height,tx.blockNumber,summary.blockHeight,row.blockHeight));
    const count=num(first(tx.confirmations,summary.confirmationCount));
    // Only explicit negative inclusion evidence means unconfirmed. A missing
    // block field is not necessarily mempool membership (e.g. raw bytes).
    const pending=s.confirmed===false||tx.confirmed===false||row.confirmed===false||count===0||
      (summary.confirmationState==="mempool"&&!height);
    if(pending&&(!height||s.confirmed===false||tx.confirmed===false||summary.confirmationState==="mempool"&&summary.confirmationCheckedAt))return {state:"mempool",confirmations:0,checkedAt:summary.confirmationCheckedAt||0};
    if(height||count>0||s.confirmed===true||row.confirmed===true||tx.confirmed===true)
      return {state:"included",blockHeight:height,confirmations:count>0?count:null,
        blockTime:positive(first(s.block_time,b.timestamp,summary.blockTime,tx.blockTime,tx.blocktime)),
        checkedAt:summary.confirmationCheckedAt||0};
    if(row.publication)return {state:row.publication.ledgerState==="seen"?"seen":"submitted"};
    return {state:"unknown"};
  }
  const current=row=>row.confirmationStatus||evidence(row);
  function label(row){
    if(!row||row.draftRecord)return "";
    const s=current(row);
    let message="";
    if(s.state==="submitted")message="Broadcast accepted · awaiting network";
    else if(s.state==="seen")message="Seen by network · block status unknown";
    else if(s.state==="mempool")message="Unconfirmed · 0 confirmations"+(s.checkedAt?" at last check":" (reported)");
    else if(s.state==="included"){
      const bits=[s.blockHeight?"Block "+s.blockHeight.toLocaleString("en-US"):"In block"];
      if(s.confirmations!=null)bits.push(s.confirmations+" confirmation"+(s.confirmations===1?"":"s")+(s.checkedAt?" at last check":" (reported)"));
      else bits.push("confirmation count not checked");
      if(s.executionFailed)bits.push("execution reverted");
      message=bits.join(" · ");
    }else if(row.raw||row.publication||row.confirmationStatus)message="Block status unknown";
    if(s.error) message=(message||"Block status unknown")+" · live check unavailable";
    if(s.notFound)message=(message||"Block status unknown")+" · not found by provider";
    return message;
  }
  const countAt=(tip,height)=>tip!=null&&height!=null&&tip>=height?tip-height+1:null;
  function included(height,count,blockTime,extra={}){
    return Object.assign({state:"included",blockHeight:height,confirmations:count,blockTime},extra);
  }
  function createReaders(deps){
    const tips=new Map();
    const now=deps.now||Date.now;
    const request=deps.request||asyncRequest;
    async function tip(key,read){
      const old=tips.get(key);
      if(old&&now()-old.at<60000)return old.promise;
      const entry={at:now(),promise:Promise.resolve().then(read).then(v=>{
        const n=num(v);if(n===null)throw Error("Invalid chain tip");return n;
      }).catch(()=>{tips.delete(key);return null;})};
      tips.set(key,entry);
      return entry.promise;
    }
    async function esplora(coin,id){
      let missing=false;
      for(const base of ESPLORA[coin]){
        try{
          const s=await request(base+"/tx/"+id+"/status");
          if(!s||typeof s.confirmed!=="boolean")throw Error("Invalid confirmation response");
          if(!s.confirmed)return {state:"mempool",confirmations:0,provider:new URL(base).hostname};
          const height=positive(s.block_height);
          if(!height||!TX.test(s.block_hash||""))throw Error("Invalid inclusion metadata");
          const head=await tip(base,()=>request(base+"/blocks/tip/height",true));
          return included(height,countAt(head,height),positive(s.block_time),{blockHash:s.block_hash,provider:new URL(base).hostname});
        }catch(e){if(e?.status===404)missing=true;}
      }
      if(missing)return {notFound:true};
      throw Error("Confirmation providers unavailable");
    }
    async function polygon(id){
      const rpc=deps.polygon;
      if(!rpc)throw Error("Polygon reader unavailable");
      if(Number(await rpc("eth_chainId",[]))!==137)throw Error("Wrong Polygon chain");
      const hash="0x"+id,receipt=await rpc("eth_getTransactionReceipt",[hash]);
      if(receipt==null){
        const tx=await rpc("eth_getTransactionByHash",[hash]);
        if(tx==null)return {notFound:true};
        if(hexId(tx.hash)!==id)throw Error("Wrong Polygon transaction");
        if(tx.blockNumber!=null)throw Error("Polygon receipt not available");
        return {state:"mempool",confirmations:0,provider:"Polygon RPC"};
      }
      if(hexId(receipt.transactionHash)!==id||!TX.test(hexId(receipt.blockHash))||!["0x0","0x1"].includes(receipt.status))
        throw Error("Invalid Polygon receipt");
      const height=positive(receipt.blockNumber);
      if(!height)throw Error("Invalid Polygon block");
      const head=await tip("polygon",()=>rpc("eth_blockNumber",[]));
      return included(height,countAt(head,height),null,{blockHash:hexId(receipt.blockHash),executionFailed:receipt.status==="0x0",provider:"Polygon RPC"});
    }
    async function ecash(id){
      if(!deps.chronik)throw Error("Chronik reader unavailable");
      const client=await deps.chronik(),tx=await client.tx(id);
      if(hexId(tx?.txid)!==id)throw Error("Wrong Chronik transaction");
      if(!tx.block)return {state:"mempool",confirmations:0,provider:"Chronik"};
      const height=positive(tx.block.height);
      if(!height||!TX.test(hexId(tx.block.hash)))throw Error("Invalid Chronik block");
      const head=await tip("ecash",async()=> (await client.blockchainInfo()).tipHeight);
      return included(height,countAt(head,height),positive(tx.block.timestamp),{blockHash:hexId(tx.block.hash),provider:"Chronik"});
    }
    async function legacy(coin,id,row){
      const tx=await deps.legacy(coin,id,row);
      if(hexId(tx?.txid||tx?.hash)!==id)throw Error("Wrong ledger transaction");
      const count=num(tx.confirmations);
      if(count===0||tx.status?.confirmed===false||tx.confirmed===false)return {state:"mempool",confirmations:0,provider:coin==="ravencoin"?"Ravencoin RPC":"WhatsOnChain"};
      const height=positive(first(tx.status?.block_height,tx.blockHeight,tx.blockheight,tx.block_height,tx.height));
      if(!height&&!(count>0))throw Error("No live inclusion metadata");
      return included(height,count>0?count:null,positive(first(tx.status?.block_time,tx.blocktime,tx.blockTime,tx.time)),{provider:coin==="ravencoin"?"Ravencoin RPC":"WhatsOnChain"});
    }
    function supports(coin){return !!ESPLORA[coin]||coin==="polygon"&&!!deps.polygon||coin==="ecash"&&!!deps.chronik||
      ["bsv","bsvTestnet","ravencoin"].includes(coin)&&!!deps.legacy;}
    async function read(coin,id,row){
      if(!TX.test(id))throw Error("Invalid transaction ID");
      if(ESPLORA[coin])return esplora(coin,id);
      if(coin==="polygon")return polygon(id);
      if(coin==="ecash")return ecash(id);
      if(supports(coin))return legacy(coin,id,row);
      throw Error("No confirmation reader");
    }
    return {read,supports};
  }
  async function asyncRequest(url,text){
    const controller=new AbortController(),timer=root.setTimeout(()=>controller.abort(),10000);
    try{
      const response=await root.fetch(url,{cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer",signal:controller.signal});
      if(!response.ok){const e=Error("Provider HTTP "+response.status);e.status=response.status;throw e;}
      return text?await response.text():await response.json();
    }finally{root.clearTimeout(timer);}
  }
  function createMonitor(deps){
    const attempts=new Map(),inflight=new Map();
    const now=deps.now||Date.now;
    let busy=false;
    function eligible(row,coin){
      const s=current(row);
      if(s.state==="unknown"&&(row.archiveRoot||row.archivePath||row.staticRawPath)&&!row.publication)return false;
      if(s.state==="included"){
        if(s.confirmations>=depth(coin))return false;
        // Old archive or cached records with no known count do not need
        // transaction requests merely to count thousands of confirmations.
        if(s.confirmations==null&&!row.confirmationStatus&&!row.publication&&!row.recentPolygon&&
            (!s.blockTime||now()/1000-s.blockTime>86400))return false;
      }
      return row.publication||row.recentPolygon||row.raw||row.cachedSummaryReady||row.discoverySource==="live-search";
    }
    async function poll(rows){
      if(busy)return;
      busy=true;
      try{
        const seen=new Set(),candidates=[];
        for(const row of rows){
          const coin=network(row,deps.coin(row)),id=hexId(row.txid),key=coin+":"+id;
          if(!coin||!TX.test(id)||!deps.readers.supports(coin)||seen.has(key)||!eligible(row,coin))continue;
          seen.add(key);
          const a=attempts.get(key),s=current(row);
          const delay=a?.failed?60000:s.state==="included"?60000:30000;
          if(!a||now()-a.at>=delay)candidates.push({row,coin,id,key,at:a?.at||0});
        }
        // Oldest attempted first, retaining caller's priority for new rows.
        candidates.sort((a,b)=>a.at-b.at);
        for(const item of candidates.slice(0,3)){
          const {row,coin,id,key}=item;
          if(inflight.has(key))continue;
          const previous=current(row);
          attempts.set(key,{at:now(),failed:false});
          let timer;
          try{
            const work=Promise.resolve().then(()=>deps.readers.read(coin,id,row)).finally(()=>inflight.delete(key));
            inflight.set(key,work);
            const limit=new Promise((_,reject)=>{timer=root.setTimeout(()=>reject(Error("Confirmation read timed out")),25000);});
            const result=await Promise.race([work,limit]);
            if(result.notFound){
              row.confirmationStatus=Object.assign({},previous,{notFound:true,error:false});
              attempts.get(key).failed=true;
            }else{
              row.confirmationStatus=Object.assign({},result,{checkedAt:now()});
            }
            deps.update(row,previous,row.confirmationStatus);
          }catch(_){
            attempts.get(key).failed=true;
            row.confirmationStatus=Object.assign({},previous,{error:true});
            deps.update(row,previous,row.confirmationStatus);
          }finally{root.clearTimeout(timer);}
        }
        if(attempts.size>256){for(const key of attempts.keys()){if(!inflight.has(key))attempts.delete(key);if(attempts.size<=192)break;}}
      }finally{busy=false;}
    }
    return {poll,eligible};
  }
  root.CHISEL_PORTAL_CONFIRMATIONS=Object.freeze({evidence,current,label,network,createReaders,createMonitor,depth,countAt});
})(typeof window==="object"?window:globalThis);
