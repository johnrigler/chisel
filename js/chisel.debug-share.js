/* Explicit diagnostic delivery: device sharing or allowlisted anonymous FileProxy counts. */
(function(root){
  "use strict";
  const providers=Object.freeze({
    "mempool.space":"mempool","litecoinspace.org":"litecoin","blockstream.info":"blockstream",
    "api.whatsonchain.com":"bsv","api.microvisionchain.com":"mvc","api.etherscan.io":"etherscan",
    "api.blockchair.com":"blockchair","rigler.org":"fileproxy"
  });
  function counts(snapshot){
    if(!/^\d{1,3}\.\d{1,3}\.\d{1,4}$/.test(snapshot?.release||""))return null;
    const rows=new Map();
    const failures=snapshot.network?.recentFailures;
    if(!Array.isArray(failures))return null;
    for(const entry of failures.slice(-32)){
      if(!entry||!["networkError","httpError"].includes(entry.kind))continue;
      let host;
      try{host=new URL(entry.origin).hostname;}catch{continue;}
      const provider=Object.hasOwn(providers,host)?providers[host]:"other";
      const status=Number.isInteger(entry.status)&&entry.status>=400&&entry.status<=599?entry.status:0;
      const key=provider+"|"+status;
      if(!rows.has(key))rows.set(key,{code:"other",provider,status,count:0});
      rows.get(key).count++;
    }
    return rows.size?{release:snapshot.release,events:[...rows.values()]}:null;
  }
  function serviceBase(value){
    try{
      const u=new URL(value), loopback=["127.0.0.1","localhost","[::1]"].includes(u.hostname);
      if((u.protocol!=="https:"&&!(loopback&&u.protocol==="http:"))||u.username||u.password||u.search||u.hash)return "";
      return u.href.replace(/\/+$/,"");
    }catch{return "";}
  }
  root.CHISEL_DEBUG_SHARE=Object.freeze({counts,serviceBase});
  const d=root.document;
  if(!d)return;
  d.addEventListener("DOMContentLoaded",()=>{
    const $=id=>d.getElementById(id), share=$("shareDebugJson"), proxy=$("sendFileProxyDebugCounts"),
      status=$("debugDeliveryStatus"), menu=$("appMenu"), health=$("portalFileProxyHealth");
    if(!share||!proxy||!status)return;
    const name=()=>"chisel-debug-"+new Date().toISOString().replace(/[:.]/g,"-")+".json";
    const options={credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store",redirect:"error"};
    let checked="", request=0, busy=false, sent="";
    function base(){
      const p=root.CHISEL_PORTAL?.state;
      if(p?.fileProxyAvailable!==true||root.navigator.onLine===false)return "";
      return serviceBase(p.config?.fileProxyUrl||"https://rigler.org/fileproxy");
    }
    async function fetchBounded(url,init={}){
      const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),3500);
      try{return await root.fetch(url,{...options,...init,signal:controller.signal});}
      finally{clearTimeout(timer);}
    }
    async function ping(destination){
      const response=await fetchBounded(destination+"/ping");
      return response.ok&&(await response.json())?.ok===true;
    }
    async function sync(){
      const candidate=base(), current=++request;
      checked="";proxy.hidden=true;
      if(!candidate||(menu&&!menu.open))return;
      try{
        if(await ping(candidate)&&current===request&&base()===candidate&&(!menu||menu.open)){
          checked=candidate;
          proxy.hidden=false;
          proxy.textContent="Send counts to "+new URL(checked).hostname;
          proxy.title="Send anonymous error counts to "+new URL(checked).hostname+
            ". These counts may be published. This never uploads the debug file.";
        }
      }catch{}
    }
    try{
      const test=new root.File(["{}"],"chisel-debug.json",{type:"application/json"});
      share.hidden=typeof root.navigator.share!=="function"||!root.navigator.canShare?.({files:[test]});
    }catch{share.hidden=true;}
    share.addEventListener("click",async()=>{
      try{
        const file=new root.File([JSON.stringify(root.CHISEL_DIAGNOSTICS.snapshot(),null,2)],name(),{type:"application/json"});
        if(!root.navigator.canShare?.({files:[file]}))throw Error("No file sharing");
        await root.navigator.share({files:[file]});
        status.textContent="Shared through the device picker. Chisel cannot verify which chat received it.";
      }catch(e){
        status.textContent=e?.name==="AbortError"?"Share canceled. Nothing was sent by Chisel.":
          "File sharing is unavailable. Download Debug JSON and attach it in your chosen chat.";
      }
    });
    proxy.addEventListener("click",async()=>{
      const destination=checked,snapshot=root.CHISEL_DIAGNOSTICS?.snapshot(),body=counts(snapshot);
      if(busy||!destination||base()!==destination)return;
      if(!body){status.textContent="No recent provider failures to report.";return;}
      const fingerprint=destination+"|"+JSON.stringify(body)+"|"+(snapshot.network.recentFailures.at(-1)?.at||"");
      if(fingerprint===sent){status.textContent="These counts were already sent from this tab.";return;}
      busy=true;proxy.disabled=true;
      try{
        if(!await ping(destination)||base()!==destination){checked="";proxy.hidden=true;throw Error("Not connected");}
        const r=await fetchBounded(destination+"/v1/chisel-diagnostics",{
          method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)
        });
        if(!r.ok||(await r.json())?.ok!==true)throw Error("Not accepted");
        sent=fingerprint;
        status.textContent="FileProxy accepted anonymous counts. The full JSON stayed on this device.";
      }catch{
        status.textContent="FileProxy did not confirm receipt. Download or share the file from this tab instead.";
      }finally{busy=false;proxy.disabled=false;}
    });
    menu?.addEventListener("toggle",sync);
    if(health&&root.MutationObserver)new root.MutationObserver(sync).observe(health,{subtree:true,childList:true,characterData:true});
    root.addEventListener("online",sync);
    root.addEventListener("offline",sync);
    sync();
  },{once:true});
})(typeof window==="undefined"?globalThis:window);
