/* Read-only, chain-specific public holdings. Indexed discovery is not proof of liquidity. */
(function (root) {
  "use strict";
  const chains = Object.freeze({
    137: {name:"Polygon", symbol:"POL", explorer:"https://polygon.blockscout.com", rpc:"https://polygon-bor-rpc.publicnode.com", hex:"0x89"},
    1: {name:"Ethereum", symbol:"ETH", explorer:"https://eth.blockscout.com", rpc:"https://ethereum-rpc.publicnode.com", hex:"0x1"}
  });
  const address = v => typeof v === "string" && /^0x[0-9a-f]{40}$/i.test(v.trim()) ? v.trim().toLowerCase() : "";
  function uint(v) {
    if (typeof v !== "string" || !/^(?:[0-9]{1,78}|0x[0-9a-f]{1,64})$/i.test(v)) return null;
    try { const n = BigInt(v); return n < (1n<<256n) ? n : null; } catch { return null; }
  }
  function units(value, decimals) {
    const n=uint(value);
    if(n===null || !/^\d{1,3}$/.test(String(decimals)) || Number(decimals)>255) return null;
    const d=Number(decimals), digits=n.toString().padStart(d+1,"0");
    if(!d) return digits;
    const tail=digits.slice(-d).replace(/0+$/,"");
    return digits.slice(0,-d)+(tail?"."+tail:"");
  }
  function price(value) {
    if(typeof value !== "string" && typeof value !== "number")return null;
    if(!/^\d+(?:\.\d+)?(?:e[-+]?\d+)?$/i.test(String(value)))return null;
    const n=Number(value);return Number.isFinite(n)&&n>0?n:null;
  }
  function estimate(quantity,rate) {
    if(quantity===null||rate===null)return null;
    const n=Number(quantity)*rate;return Number.isFinite(n)?n:null;
  }
  const clean = v => typeof v==="string" ? v.replace(/[\u0000-\u001f\u007f-\u009f\u061c\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g," ").trim().slice(0,180) : "";
  // Metadata is untrusted text, never an external navigation target. Keep exact
  // strings separately from bounded, escaped display and heuristic recognition.
  const metadataLimit=16384, metadataDisplayLimit=2048;
  const rawText=v=>typeof v==="string"?v:null;
  const invisible=/[\u0000-\u001f\u007f-\u009f\u061c\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/;
  const displayText=v=>JSON.stringify(v).replace(/[\u007f-\u009f\u061c\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g,c=>"\\u"+c.charCodeAt(0).toString(16).padStart(4,"0"));
  function analyzeMetadata(token){
    const fields={name:rawText(token?.name),symbol:rawText(token?.symbol),reputation:rawText(token?.reputation)};
    const source=[fields.name,fields.symbol].map(v=>(v??"").slice(0,metadataLimit)).join("\n");
    const urls=[...new Set((source.match(/(?:https?:\/\/|www\.)[^\s<>"'()[\]{}\\]+|(?<![a-z0-9-])(?:[a-z0-9-]+\.)+(?:com|net|org|io|xyz|site|app|vip|pw|us|cc|lol|lat|art|eu|bar|co|finance)\b(?:\/[^\s<>"'()[\]{}\\]*)?/gi)||[]).map(v=>v.replace(/[.,;!?]+$/,"")))].filter(Boolean);
    const terms=[...new Set((source.match(/\b(?:claim|airdrop|giveaway|voucher|reward|verify|visit|bonus)\b/gi)||[]).map(v=>v.toLowerCase()))];
    const hasUrl=urls.length>0||/https?:|www\./i.test(source);
    const reputationFlag=/^(?:scam|spam|malicious)$/i.test((fields.reputation??"").trim());
    const hiddenCharacters=[fields.name,fields.symbol].some(v=>invisible.test(v??""));
    const scanLimited=[fields.name,fields.symbol].some(v=>(v?.length??0)>metadataLimit);
    const reasons=[];
    if(hasUrl)reasons.push("URL-like text");
    if(terms.length)reasons.push("Claim / promotion terms");
    if(hiddenCharacters)reasons.push("Control or invisible characters");
    if(reputationFlag)reasons.push("Provider reputation flag");
    if(scanLimited)reasons.push("Metadata exceeds analysis limit");
    return {fields,urls,terms,hasUrl,reputationFlag,hiddenCharacters,scanLimited,reasons,suspicious:reasons.length>0};
  }
  function metadataPanel(doc,analysis,context){
    const make=(tag,value,cls)=>{const el=doc.createElement(tag);if(value!=null)el.textContent=value;if(cls)el.className=cls;return el;};
    const box=make("div",null,"evm-token-metadata"),{fields,urls,terms,reasons}=analysis;
    box.append(make("p",reasons.length?reasons.join(" · "):"No matching heuristic indicators.","evm-meta-indicators"));
    box.append(make("p","These are observations, not proof of fraud or legitimacy. External destinations are not opened or fetched.","evm-meta-note"));
    const field=(label,raw)=>{
      const display=typeof raw==="string"&&raw.length>metadataDisplayLimit?displayText(raw.slice(0,metadataDisplayLimit))+" … (display shortened; copy for complete text)":displayText(raw);
      const line=make("div",null,"evm-meta-field");line.append(make("small",label),make("pre",display));box.append(line);
    };
    field("Name as observed",fields.name);field("Symbol as observed",fields.symbol);
    field("Provider reputation (not independently verified)",fields.reputation);
    if(urls.length){
      box.append(make("small","URL-like strings (untrusted; not clickable)"));
      const list=make("ul",null,"evm-meta-urls");
      for(const url of urls.slice(0,30))list.append(make("li",displayText(url.slice(0,metadataDisplayLimit))+(url.length>metadataDisplayLimit?" …":"")));
      box.append(list);
      if(urls.length>30)box.append(make("p","Showing 30 of "+urls.length+" candidates; copy for the entire extracted list.","evm-meta-note"));
    }
    if(terms.length)box.append(make("p","Matched terms: "+terms.join(", "),"evm-meta-note"));
    if(analysis.scanLimited)box.append(make("p","Only the first "+metadataLimit+" characters of each field were analyzed. The original strings are retained in the copy.","evm-meta-note"));
    box.append(make("small",context.source+" · "+context.checkedAt+" · indexed, mutable metadata"));
    const copy=make("button","Copy metadata record"),status=make("small","");
    copy.type="button";status.setAttribute("role","status");
    copy.addEventListener("click",async()=>{
      try{
        if(!root.navigator?.clipboard)throw Error("Clipboard unavailable");
        await root.navigator.clipboard.writeText(JSON.stringify({chainId:Number(context.chainId),contract:context.contract,source:context.source,checkedAt:context.checkedAt,...analysis},null,2).replace(/[\u007f-\u009f\u061c\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g,c=>"\\u"+c.charCodeAt(0).toString(16).padStart(4,"0")));
        status.textContent="Copied metadata and analysis.";
      }catch{status.textContent="Clipboard unavailable; select and copy the displayed text.";}
    });
    box.append(copy,status);return box;
  }
  function normalizeHoldings(items) {
    if(!Array.isArray(items))throw Error("Unexpected inventory response.");
    const holdings=[],seen=new Set();let skipped=0;
    for(const item of items){
      const token=item?.token,contract=address(token?.address_hash),raw=uint(item?.value),type=clean(token?.type);
      if(!contract||raw===null||!type){skipped++;continue;}
      if(raw===0n)continue;
      const fungible=type==="ERC-20", tokenId=item.token_id==null?"":uint(String(item.token_id))?.toString();
      if(tokenId===undefined){skipped++;continue;}
      const id=contract+":"+tokenId;
      if(seen.has(id)){skipped++;continue;}seen.add(id);
      const quantity=fungible?units(item.value,token.decimals):raw.toString(), rate=fungible?price(token.exchange_rate):null;
      const name=clean(token.name)||"Unnamed token",symbol=clean(token.symbol);
      const metadata=analyzeMetadata(token),suspicious=metadata.suspicious;
      holdings.push({contract,type,name,symbol,tokenId,quantity,raw:raw.toString(),rate,usd:suspicious?null:estimate(quantity,rate),suspicious,metadata});
    }
    holdings.sort((a,b)=>Number(a.suspicious)-Number(b.suspicious)||(b.usd??-1)-(a.usd??-1)||a.name.localeCompare(b.name));
    return {holdings,skipped};
  }
  async function read(url, signal, options={}) {
    const controller=new AbortController(), stop=()=>controller.abort();
    signal.addEventListener("abort",stop,{once:true});if(signal.aborted)stop();
    const timer=setTimeout(stop,10000);
    try{
      const response=await root.fetch(url,{...options,signal:controller.signal,credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store",redirect:"error"});
      if(!response.ok)throw Error("Public provider unavailable (HTTP "+response.status+").");
      const reader=response.body.getReader(),decoder=new TextDecoder();let size=0,body="";
      while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>6000000){await reader.cancel();throw Error("Inventory response exceeds safety limit.");}body+=decoder.decode(value,{stream:true});}
      return JSON.parse(body+decoder.decode());
    }finally{clearTimeout(timer);signal.removeEventListener("abort",stop);}
  }
  async function nativeRpc(chain,account,signal) {
    const query=async(method,params)=>{
      const data=await read(chain.rpc,signal,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method,params})});
      if(data?.error||typeof data?.result!=="string")throw Error("RPC unavailable.");
      return data.result;
    };
    if(await query("eth_chainId",[])!==chain.hex)throw Error("Wrong RPC network.");
    const value=units(await query("eth_getBalance",[account,"latest"]),18);
    if(value===null)throw Error("Invalid native balance.");
    return value;
  }
  async function inventory(chainId,account,signal) {
    const chain=chains[chainId],a=address(account);if(!chain||!a)throw Error("Unsupported chain or invalid address.");
    const base=chain.explorer+"/api/v2/addresses/"+a;
    const [native,index,tokens]=await Promise.allSettled([nativeRpc(chain,a,signal),read(base,signal),read(base+"/token-balances",signal).then(normalizeHoldings)]);
    const info=index.status==="fulfilled"&&address(index.value?.hash)===a?index.value:null;
    const rate=price(info?.exchange_rate);
    const quantity=native.status==="fulfilled"?native.value:units(info?.coin_balance,18);
    return {chainId:Number(chainId),address:a,checkedAt:new Date().toISOString(),native:{quantity,rate,usd:estimate(quantity,rate),source:native.status==="fulfilled"?"RPC (latest)":quantity!==null?"Blockscout (indexed)":"Unavailable"},
      holdings:tokens.status==="fulfilled"?tokens.value.holdings:[],skipped:tokens.status==="fulfilled"?tokens.value.skipped:0,tokenStatus:tokens.status==="fulfilled"?"indexed":"unavailable"};
  }
  const usd=n=>n===null?"Unpriced":n>0&&n<.01?"< $0.01":n.toLocaleString("en-US",{style:"currency",currency:"USD"});
  function mount(host,chainId,{manual=true}={}) {
    const chain=chains[chainId];if(!host||!chain)return null;
    const doc=host.ownerDocument,make=(tag,content,cls)=>{const el=doc.createElement(tag);if(content!=null)el.textContent=content;if(cls)el.className=cls;return el;};
    host.hidden=false;host.classList.add("evm-holdings");host.replaceChildren();
    const title=make("h3",chain.name+" wallet holdings"),status=make("p","","evm-holdings-status"),output=make("div");
    status.setAttribute("role","status");status.setAttribute("aria-live","polite");
    const form=make("form",null,"evm-holdings-controls"),field=make("input"),submit=make("button","Look up"),refresh=make("button","Refresh");
    field.type="text";field.placeholder="0x…";field.maxLength=42;field.autocomplete="off";field.spellcheck=false;field.setAttribute("aria-label","Public EVM address");
    submit.type="submit";refresh.type="button";refresh.hidden=true;form.append(field,submit,refresh);
    const note=make("p","Read-only public RPC and Blockscout. Token quantities are indexed; prices are estimates, not swap quotes.","evm-holdings-note");
    const investigate=make("a","Investigate an ERC-20 token");investigate.href="token.html?chain="+chainId;
    host.append(title,form,investigate,note,status,output);if(!manual) {field.hidden=true;submit.hidden=true;}
    let running=null,selected="";
    function row(item,checkedAt) {
      const div=make("div",null,"evm-holdings-row"),left=make("div"),right=make("div",null,"evm-holdings-quantity"),a=make("a",item.name+(item.symbol?" ("+item.symbol+")":""));
      a.href=item.type==="ERC-20"?"token.html?chain="+chainId+"&token="+item.contract:chain.explorer+"/token/"+item.contract;if(item.type!=="ERC-20"){a.target="_blank";a.rel="noopener noreferrer";}left.append(a,make("small",item.type+" · "+item.contract+(item.tokenId?" · #"+item.tokenId:"")));
      right.append(make("strong",item.quantity===null?item.raw+" raw units":item.quantity),make("small",item.suspicious?"Metadata flagged":usd(item.usd)));
      div.append(left,right);
      if(item.suspicious){
        const details=make("details",null,"evm-meta-row");details.append(make("summary","Analyze metadata"),metadataPanel(doc,item.metadata,{chainId,contract:item.contract,source:"Blockscout token balances",checkedAt}));div.append(details);
      }
      return div;
    }
    function render(data) {
      const native=data.native, valid=data.holdings.filter(x=>!x.suspicious&&x.type==="ERC-20"),other=data.holdings.filter(x=>!x.suspicious&&x.type!=="ERC-20"),flagged=data.holdings.filter(x=>x.suspicious);
      const known=[native.usd,...valid.map(x=>x.usd)].filter(x=>x!==null),total=known.reduce((sum,n)=>sum+n,0);
      const summary=make("div",null,"evm-holdings-summary");
      summary.append(make("div","Known estimated value: "+(known.length&&Number.isFinite(total)?usd(total):"Unavailable")),make("strong",(native.quantity??"Unavailable")+" "+chain.symbol),make("small",native.source+" · "+usd(native.usd)));
      output.replaceChildren(summary);
      if(data.tokenStatus==="unavailable") {output.append(make("p","Token discovery unavailable. This is not an empty wallet.","evm-holdings-note"));return;}
      output.append(make("p",data.holdings.length+" indexed holdings"+(data.skipped?" · "+data.skipped+" unreadable or duplicate rows":"")+". Unpriced and flagged assets are not included in the estimate.","evm-holdings-note"));
      const section=(label,items,collapse=false)=>{
        if(!items.length)return;
        const box=make(collapse?"details":"section",null,"evm-holdings-group");
        box.append(make(collapse?"summary":"h4",label+" ("+items.length+")"));
        for(const item of items)box.append(row(item,data.checkedAt));output.append(box);
      };
      section("ERC-20 tokens",valid);section("Other token holdings",other,true);section("Flagged metadata / possible spam",flagged,true);
      if(!data.holdings.length&&!data.skipped)output.append(make("p","No nonzero indexed token holdings found."));
    }
    async function setAddress(value,{force=false}={}) {
      const account=address(value);
      if(!force&&account===selected)return;
      running?.abort();selected=account;field.value=account;output.replaceChildren();refresh.hidden=!account;
      if(!account){status.textContent="Enter or load a public EVM address.";return;}
      const request=running=new AbortController();
      status.textContent="Reading "+chain.name+" holdings…";
      try {
        const data=await inventory(chainId,account,request.signal);
        if(request!==running||request.signal.aborted)return;
        render(data);status.textContent="Checked "+new Date(data.checkedAt).toLocaleString();
      } catch {
        if(request===running&&!request.signal.aborted)status.textContent="Holdings could not be read. Refresh to retry.";
      }
    }
    form.addEventListener("submit",event=>{event.preventDefault();if(!address(field.value)){status.textContent="Enter a 0x address with 40 hexadecimal characters.";return;}setAddress(field.value,{force:true});});
    refresh.addEventListener("click",()=>setAddress(selected,{force:true}));
    status.textContent=manual?"Enter or load a public EVM address.":"Select an address above.";
    return {setAddress};
  }
  root.CHISEL_EVM_HOLDINGS=Object.freeze({chains,address,units,price,estimate,normalizeHoldings,analyzeMetadata,metadataPanel,inventory,mount,read});
})(typeof window==="undefined"?globalThis:window);
