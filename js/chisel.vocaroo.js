/* A fixed-host audio reader. Ledger references are never executed as HTML. */
(function(root){
  "use strict";
  const ID=/^[a-zA-Z0-9]{8,24}$/,TX=/^[0-9a-f]{64}$/i,CACHE="chisel-retained-vocaroo-v1",MAX=20*1024*1024;
  function recording(value){
    try{
      const u=new URL(value);
      if(u.protocol!=="https:"||u.port||u.username||u.password||
          !["voca.ro","vocaroo.com","www.vocaroo.com"].includes(u.hostname))return "";
      const id=u.pathname.replace(/^\//,"").replace(/\/$/,"");
      return ID.test(id)?id:"";
    }catch{return "";}
  }
  function media(id){return ID.test(id)?"https://media.vocaroo.com/mp3/"+id:"";}
  function readerUrl(id,base,txid){
    if(!media(id))return "";
    const u=new URL("vocaroo.html",base),q=new URLSearchParams({id});
    if(TX.test(txid||""))q.set("tx",txid.toLowerCase());
    u.hash=q;return u.href;
  }
  function fromLinks(links){return [...new Set((links||[]).map(recording).filter(Boolean))].slice(0,3);}
  function mp3Header(bytes){
    return bytes.length>=4&&((bytes[0]===73&&bytes[1]===68&&bytes[2]===51)||
      (bytes[0]===255&&(bytes[1]&224)===224&&(bytes[1]&6)===2));
  }
  async function readOriginal(id){
    const url=media(id);if(!url)throw Error("Invalid recording ID.");
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
    try{
      const response=await root.fetch(url,{signal:controller.signal,credentials:"omit",referrerPolicy:"no-referrer",redirect:"error"});
      if(!response.ok||!/^audio\/(?:mpeg|mp3)(?:;|$)/i.test(response.headers.get("content-type")||""))
        throw Error("Recording unavailable.");
      if(Number(response.headers.get("content-length"))>MAX)throw Error("Recording exceeds 20 MB.");
      const reader=response.body.getReader(),parts=[];let size=0;
      for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;
        if(size>MAX){await reader.cancel();throw Error("Recording exceeds 20 MB.");}parts.push(value);}
      const blob=new Blob(parts,{type:"audio/mpeg"});
      if(!mp3Header(new Uint8Array(await blob.slice(0,4).arrayBuffer())))throw Error("Response is not MP3 audio.");
      return blob;
    }finally{clearTimeout(timeout);}
  }
  async function retained(id){
    try{
      const cache=await root.caches.open(CACHE),saved=await cache.match(media(id));
      if(!saved)return null;
      const b=await saved.blob();
      if(b.size<=MAX&&mp3Header(new Uint8Array(await b.slice(0,4).arrayBuffer())))return b;
    }catch{}
    return null;
  }
  async function saveLocal(id,blob){
    try{
      const cache=await root.caches.open(CACHE),entries=await cache.keys();
      if(entries.length>=20&&!await cache.match(media(id)))return false; // never silently evict a recording
      await cache.put(media(id),new Response(blob,{headers:{"Content-Type":"audio/mpeg"}}));
      return true;
    }catch{return false;}
  }
  function download(blob,id){
    const url=URL.createObjectURL(blob),a=root.document.createElement("a");
    a.href=url;a.download="vocaroo-"+id+".mp3";root.document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  function card(id,txid,standalone=false){
    if(!media(id))return null;
    const d=root.document,el=(tag,label,cls)=>{const n=d.createElement(tag);if(label)n.textContent=label;if(cls)n.className=cls;return n;};
    const link=(href,label)=>{const a=el("a",label);a.href=href;return a;};
    const section=el("section","","chisel-vocaroo-card"),heading=el("h3","🎙 Vocaroo · Audio recording");
    const audio=el("audio");audio.controls=true;audio.preload="none";audio.hidden=true;
    const actions=el("div","","chisel-vocaroo-actions"),play=el("button","Listen"),save=el("button","Save original MP3"),status=el("p","","chisel-vocaroo-status");
    play.type=save.type="button";status.setAttribute("role","status");
    let local,object;
    const useBlob=blob=>{
      if(object)URL.revokeObjectURL(object);
      object=URL.createObjectURL(blob);audio.src=object;audio.hidden=false;
    };
    function playAudio(){
      audio.hidden=false;
      if(local&&!object)useBlob(local);
      else if(!audio.src)audio.src=media(id);
      play.hidden=true;audio.play().catch(()=>{status.textContent="Use the audio player’s play button.";});
    }
    play.addEventListener("click",playAudio);
    save.addEventListener("click",async()=>{
      save.disabled=true;status.textContent="Saving original audio…";
      try{
        const blob=local||await readOriginal(id);
        const kept=await saveLocal(id,blob);
        local=blob;
        if(audio.paused)useBlob(blob);
        play.hidden=true;download(blob,id);
        status.textContent=kept?"MP3 downloaded and retained in this browser.":"MP3 downloaded; browser retention unavailable.";
      }catch{status.textContent="Could not save the recording. Open the original Vocaroo link.";}
      finally{save.disabled=false;}
    });
    audio.addEventListener("error",()=>{status.textContent="Audio playback unavailable. Try the original link.";play.hidden=false;});
    actions.append(play,save);
    if(!standalone)actions.append(link(readerUrl(id,root.location.href,txid),"Open audio page"));
    const original=link("https://vocaroo.com/"+id,"Original Vocaroo");original.target="_blank";original.rel="noopener noreferrer";actions.append(original);
    if(standalone&&TX.test(txid||"")){
      const u=new URL("index.html",root.location.href);
      u.search=new URLSearchParams({mode:"portal",coin:"bitcoin",txid:txid.toLowerCase()});
      actions.append(link(u.href,"Open Bitcoin record · react or comment"));
    }
    section.append(heading,audio,actions,status);
    retained(id).then(blob=>{if(blob){local=blob;status.textContent="Saved audio available in this browser.";}}).catch(()=>{});
    return section;
  }
  root.CHISEL_VOCAROO=Object.freeze({recording,media,readerUrl,fromLinks,mp3Header,card});
  const host=root.document?.getElementById("vocaroo-reader");
  if(host){
    const q=new URLSearchParams(root.location.hash.slice(1)),id=q.get("id")||"",tx=q.get("tx");
    if(media(id))host.append(card(id,tx,true));
    else host.textContent="No valid Vocaroo recording ID supplied.";
  }
})(typeof window==="undefined"?globalThis:window);
