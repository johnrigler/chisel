/* Read-only public account overview. No secret inputs, storage, automatic requests or signing. */
(function(root){
  "use strict";
  const E=root.ethers,W=root.CHISEL_WALLET;
  const networks=Object.freeze([
    {id:"bitcoin",name:"Bitcoin",symbol:"BTC",prefix:0,decimals:8},
    {id:"litecoin",name:"Litecoin",symbol:"LTC",prefix:48,decimals:8},
    {id:"digibyte",name:"DigiByte",symbol:"DGB",prefix:30,decimals:8},
    {id:"dogecoin",name:"Dogecoin",symbol:"DOGE",prefix:30,decimals:8},
    {id:"ravencoin",name:"Ravencoin",symbol:"RVN",prefix:60,decimals:8},
    {id:"bsv",name:"Bitcoin SV",symbol:"BSV",prefix:0,decimals:8},
    {id:"bitcoincash",name:"Bitcoin Cash",symbol:"BCH",prefix:0,decimals:8},
    {id:"ecash",name:"eCash",symbol:"XEC",prefix:0,decimals:2},
    {id:"mvc",name:"MicroVisionChain",symbol:"SPACE",prefix:0,decimals:8,note:"Bitcoin-compatible Chisel path; balance reader not configured"},
    {id:"polygon",name:"Polygon",symbol:"POL",prefix:null,decimals:18,note:"Ethereum-compatible path"},
    {id:"ethereum",name:"Ethereum",symbol:"ETH",prefix:null,decimals:18}
  ].map(Object.freeze));
  const alphabet="qpzry9x8gf2tvdw0s3jn54khce6mua7l",gen=[0x98f2bc8e61n,0x79b76d99e2n,0xf33e5fb3c4n,0xae2eabe2a8n,0x1e4f43e470n];
  function cashPolymod(data,prefix="ecash"){
    let c=1n;
    for(const v of [...prefix].map(x=>x.charCodeAt(0)&31).concat(0,data)){
      const top=c>>35n;c=((c&0x07ffffffffn)<<5n)^BigInt(v);
      for(let i=0;i<5;i++)if((top>>BigInt(i))&1n)c^=gen[i];
    }
    return c;
  }
  function cashAddressFromHash(hash,prefix="ecash"){
    if(!["ecash","bitcoincash"].includes(prefix)||!/^0x[0-9a-f]{40}$/i.test(hash))throw Error("Expected a 20-byte public-key hash.");
    const data=[];let acc=0,bits=0;
    for(const b of E.getBytes("0x00"+hash.slice(2))){
      acc=(acc<<8)|b;bits+=8;
      while(bits>=5){bits-=5;data.push((acc>>>bits)&31);}
      acc&=(1<<bits)-1;
    }
    if(bits)data.push(acc<<(5-bits));
    const checksum=cashPolymod(data.concat(Array(8).fill(0)),prefix)^1n;
    for(let i=7;i>=0;i--)data.push(Number((checksum>>BigInt(i*5))&31n));
    return prefix+":"+data.map(v=>alphabet[v]).join("");
  }
  function cashAddress(publicKey){
    publicKeyOnly(publicKey);
    return cashAddressFromHash(E.ripemd160(E.sha256(publicKey)));
  }
  function legacyToBitcoinCash(address){
    // Public Base58Check mainnet P2PKH only. Never reinterpret P2SH, SegWit or keys.
    if(typeof address!=="string"||!/^1[1-9A-HJ-NP-Za-km-z]{24,34}$/.test(address))throw Error("Enter a legacy Bitcoin mainnet P2PKH public address.");
    const hex=E.toBeHex(E.decodeBase58(address),25);
    const bytes=E.getBytes(hex);
    const leading=bytes.findIndex(b=>b!==0);
    if(bytes[0]!==0||leading<1||"1".repeat(leading)+E.encodeBase58(bytes)!==address||
       hex.slice(-8)!==E.sha256(E.sha256("0x"+hex.slice(2,-8))).slice(2,10))throw Error("Invalid legacy address checksum.");
    return cashAddressFromHash("0x"+hex.slice(4,-8),"bitcoincash");
  }
  function publicKeyOnly(value){
    if(!/^0x(?:0[23][a-f0-9]{64}|04[a-f0-9]{128})$/i.test(value))throw Error("Expected a public key.");
    return value;
  }
  function rowsForPublicKeys(keys){
    return networks.map(n=>{
      const item=keys.find(k=>k.network===n.id);
      if(!item)throw Error("Missing public child for "+n.id);
      const key=publicKeyOnly(item.publicKey);
      return {id:n.id,name:n.name,symbol:n.symbol,path:item.path||"Imported single key · no path",
        address:n.id==="ecash"?cashAddress(key):W.addressFromPublicKey(key,n.id),
        note:n.note||"",available:n.id!=="mvc"};
    });
  }
  function rowsForKey(publicKey,path,compressed){
    const key=E.SigningKey.computePublicKey(publicKeyOnly(publicKey),compressed!==false);
    return rowsForPublicKeys(networks.map(n=>({network:n.id,publicKey:key,path})));
  }
  function validateAddress(n,address){
    if(n.prefix===null){if(!/^0x[0-9a-f]{40}$/i.test(address)||!E.isAddress(address))throw Error("Invalid public EVM address");return;}
    if(n.id==="ecash"){
      if(!/^ecash:q[qpzry9x8gf2tvdw0s3jn54khce6mua7l]{41}$/.test(address)||cashPolymod([...address.slice(6)].map(c=>alphabet.indexOf(c)))!==1n)throw Error("Invalid public CashAddr");
      return;
    }
    if(!/^[1-9A-HJ-NP-Za-km-z]{25,35}$/.test(address))throw Error("Invalid public P2PKH address");
    const hex=E.toBeHex(E.decodeBase58(address),25).slice(2),payload=hex.slice(0,-8);
    if(payload.slice(0,2)!==n.prefix.toString(16).padStart(2,"0")||hex.slice(-8)!==E.sha256(E.sha256("0x"+payload)).slice(2,10))throw Error("Invalid public address checksum");
  }
  function isPublicAddress(id,address){
    const n=networks.find(n=>n.id===id);
    if(!n||typeof address!=="string")return false;
    try { validateAddress(n,address); return true; } catch { return false; }
  }
  const int=(v,signed=false)=>{
    if(typeof v==="number"&&Number.isSafeInteger(v))v=BigInt(v);
    if(typeof v!=="bigint"||(!signed&&v<0n))throw Error("Invalid provider balance");
    return v;
  };
  const amount=(v,d)=>{
    const sign=v<0n?"-":"",a=v<0n?-v:v,scale=10n**BigInt(d);
    return sign+(a/scale)+"."+(a%scale).toString().padStart(d,"0");
  };
  async function json(url,body){
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
    try{
      const options={signal:controller.signal,credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store"};
      if(body){options.method="POST";options.headers={"Content-Type":"application/json"};options.body=JSON.stringify(body);}
      const response=await fetch(url,options);if(!response.ok)throw Error("HTTP "+response.status);
      return await response.json();
    }finally{clearTimeout(timer);}
  }
  async function rpc(url,method,params){
    const r=await json(url,{jsonrpc:"2.0",id:1,method,params});
    if(r?.error||r?.id!==1||!Object.prototype.hasOwnProperty.call(r,"result"))throw Error("Invalid RPC response");
    return r.result;
  }
  function esploraBalance(data,address){
    if(data?.address!==address)throw Error("Provider returned a different address");
    const net=s=>int(s.funded_txo_sum)-int(s.spent_txo_sum);
    return {confirmed:int(net(data.chain_stats)),pending:net(data.mempool_stats)};
  }
  async function readBalance(id,address){
    const n=networks.find(x=>x.id===id);
    if(!n||id==="mvc")throw Error("No balance reader configured");
    validateAddress(n,address);
    const a=encodeURIComponent(address);
    let confirmed,pending=null,provider,note="";
    if(id==="bitcoin"||id==="digibyte"){
      const base=id==="bitcoin"?"https://mempool.space":"https://digiexplorer.info";
      ({confirmed,pending}=esploraBalance(await json(base+"/api/address/"+a),address));provider=id==="bitcoin"?"mempool.space":"DigiExplorer";
    }else if(id==="litecoin"||id==="dogecoin"){
      const response=await json("https://api.blockcypher.com/v1/"+(id==="litecoin"?"ltc":"doge")+"/main/addrs/"+a+"/balance");
      if(response?.address!==address||response.error)throw Error("Unexpected address response");
      confirmed=int(response.balance);pending=int(response.unconfirmed_balance,true);provider="BlockCypher";
      if(int(response.final_balance)!==confirmed+pending)throw Error("Inconsistent balance");
    }else if(id==="bsv"){
      const data=await root.CHISEL.readBsvAddressBalance(address,"mainnet");
      confirmed=int(data.confirmedSats);pending=data.unconfirmedSats===null?null:int(data.unconfirmedSats,true);provider=data.provider;
    }else if(id==="bitcoincash"){
      const data=await json("https://bch.fullstack.cash/v6/fulcrum/balance/"+a);
      if(!data||data.success===false||data.error)throw Error("Provider reported an error");
      const b=data.balance||data.result||data;
      confirmed=int(b.confirmed);pending=int(b.unconfirmed,true);provider="Fulcrum";
    }else if(id==="ecash"){
      const sdk=await import("./chisel.ecash.js?rev=20261221-xec-balance-v21087");
      const b=await sdk.nativeAddressBalance(sdk.chronikClient(),address);
      confirmed=int(b.confirmedSats);pending=int(b.pendingSats);provider="Chronik";
      note="Excludes "+amount(int(b.excludedSats),2)+" XEC in token or coinbase outputs";
    }else if(id==="ravencoin"){
      // Existing Chisel public address-index RPC. No wallet RPC methods.
      const response=await json("https://rigler.org:8769/",{jsonrpc:"1.0",id:"chisel",method:"getaddressutxos",params:[address]});
      if(response?.error||response?.id!=="chisel")throw Error("Invalid RPC response");
      const data=response.result;
      if(!Array.isArray(data))throw Error("Invalid UTXO response");
      const seen=new Set();confirmed=0n;
      for(const u of data){
        if(u.address!==address||!/^[a-f0-9]{64}$/i.test(u.txid)||!Number.isSafeInteger(u.outputIndex)||u.outputIndex<0)throw Error("Invalid UTXO");
        const key=u.txid+":"+u.outputIndex;if(seen.has(key))throw Error("Duplicate UTXO");
        seen.add(key);confirmed+=int(u.satoshis);
      }
      provider="rigler.org address index";note="Indexed UTXOs only; pending not checked";
    }else{
      provider=id==="polygon"?"Polygon dRPC":"Ethereum dRPC";
      const url=id==="polygon"?"https://polygon.drpc.org":"https://eth.drpc.org/";
      const chain=await rpc(url,"eth_chainId",[]);
      if(chain!==(id==="polygon"?"0x89":"0x1"))throw Error("Wrong EVM chain");
      const balance=await rpc(url,"eth_getBalance",[address,"latest"]);
      if(!/^0x(?:0|[1-9a-f][0-9a-f]*)$/i.test(balance))throw Error("Invalid EVM balance");
      confirmed=int(BigInt(balance));note="Latest block (not pending)";
    }
    const total=pending===null?null:int(confirmed+pending);
    return {confirmed:amount(confirmed,n.decimals),pending:pending===null?null:amount(pending,n.decimals),total:total===null?null:amount(total,n.decimals),provider,note};
  }
  function mount(panel,container,button,status,select){
    let rows=[],generation=0,signature="";
    let selected="";
    function syncSelection(){
      if(!select)return;
      selected=select.value;
      for(let i=0;i<rows.length;i++)container.children[i].hidden=rows[i].id!==selected;
      button.disabled=!rows.find(r=>r.id===selected)?.available;
    }
    if(select)select.addEventListener("change",()=>{generation++;status.textContent="";syncSelection();});
    function setRows(newRows){
      const next=JSON.stringify(newRows);
      if(next===signature)return;
      signature=next;generation++;rows=newRows;
      container.textContent="";status.textContent="";button.disabled=!rows.some(r=>r.available);
      if(select){
        select.replaceChildren();
        for(const row of rows){
          const option=document.createElement("option");
          option.value=row.id;option.textContent=row.name+" · "+row.symbol;select.append(option);
        }
        if(rows.some(row=>row.id===selected))select.value=selected;
      }
      const make=(tag,text,cls)=>{const el=document.createElement(tag);el.textContent=text;if(cls)el.className=cls;return el;};
      for(const row of rows){
        const line=make("div","","asset-row"),head=make("div","","asset-heading");
        head.append(make("strong",row.name+" · "+row.symbol),make("span",row.available?"Not checked":"Not available","asset-balance"));
        line.append(head,make("code",row.address),make("p",row.path,"muted asset-path"),make("p","","muted asset-provider"));
        if(row.note)line.append(make("p",row.note,"muted asset-path"));
        container.append(line);
      }
      syncSelection();
      panel.classList.toggle("hidden",!rows.length);
    }
    button.addEventListener("click",async()=>{
      const token=++generation;button.disabled=true;
      const entries=rows.map((row,i)=>({row,el:container.children[i].querySelector(".asset-balance"),detail:container.children[i].querySelector(".asset-provider")})).filter(x=>x.row.available&&(!select||x.row.id===selected));
      status.textContent="Checking public addresses…";
      let complete=0,failed=0;
      // Bound concurrent reads; never use old results after switching the index or key.
      async function worker(){
        while(entries.length&&token===generation){
          const {row,el,detail}=entries.shift();el.textContent="Checking…";detail.textContent="";
          try{
            let timer;
            const b=await Promise.race([readBalance(row.id,row.address),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error("Timeout")),22000);})]).finally(()=>clearTimeout(timer));
            if(token!==generation)return;
            el.textContent=(b.total??b.confirmed)+" "+row.symbol+(b.total===null&&row.id!=="polygon"&&row.id!=="ethereum"?" confirmed":"");
            detail.textContent=[b.provider,b.pending===null?"Pending not checked":"Pending: "+b.pending,b.note].filter(Boolean).join(" · ");
          }catch{if(token!==generation)return;failed++;el.textContent="Unavailable";}
          complete++;
          status.textContent=complete+" checked"+(failed?" · "+failed+" unavailable":"");
        }
      }
      await Promise.all(Array.from({length:4},worker));
      if(token===generation){ if(select)syncSelection(); else button.disabled=false; }
    });
    return {setRows,clear:()=>setRows([])};
  }
  root.CHISEL_IDENTITY_ACCOUNTS=Object.freeze({networks,cashAddress,legacyToBitcoinCash,rowsForPublicKeys,rowsForKey,readBalance,isPublicAddress,mount});
})(typeof window!=="undefined"?window:globalThis);
