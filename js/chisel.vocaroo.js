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
  const VAULT="https://rigler.org/fileproxy/v1/media-vault";
  const DIGEST=/^[0-9a-f]{64}$/;
  async function hashBlob(blob){
    if(!blob||!blob.size||blob.size>MAX||!mp3Header(new Uint8Array(await blob.slice(0,4).arrayBuffer())))throw Error("Select a valid MP3 up to 20 MB.");
    const digest=await root.crypto.subtle.digest("SHA-256",await blob.arrayBuffer());
    return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");
  }
  async function receiptFor(id,blob,txid){
    if(!ID.test(id))throw Error("Invalid recording ID.");
    return {schema:"chisel-media-copy-v1",source:"vocaroo",sourceId:id,
      sourceUrl:"https://vocaroo.com/"+id,sha256:await hashBlob(blob),bytes:blob.size,
      mediaType:"audio/mpeg",transactionId:TX.test(txid||"")?txid.toLowerCase():null,
      verifiedAt:new Date().toISOString()};
  }
  async function vaultFetch(path,body,token,headers={}){
    if(!token||!token.trim())throw Error("Enter your FileProxy media token.");
    if(!["","/lookup","/read"].includes(path))throw Error("Invalid vault route.");
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),60000);
    try{
      const response=await root.fetch(VAULT+path,{method:"POST",body,headers:{Authorization:"Bearer "+token.trim(),...headers},
        signal:controller.signal,credentials:"omit",redirect:"error",referrerPolicy:"no-referrer",cache:"no-store"});
      if(!response.ok)throw Error("FileProxy media vault unavailable or rejected the request ("+response.status+").");
      if(path!=="/read")return await response.json();
      if(!/^audio\/(?:mpeg|mp3)(?:;|$)/i.test(response.headers.get("content-type")||""))throw Error("Saved response is not MP3.");
      if(Number(response.headers.get("content-length"))>MAX)throw Error("Saved copy exceeds limit.");
      const reader=response.body.getReader(),parts=[];let size=0;
      for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>MAX){await reader.cancel();throw Error("Saved copy exceeds limit.");}parts.push(value);}
      return new Blob(parts,{type:"audio/mpeg"});
    }finally{clearTimeout(timeout);}
  }
  async function backup(id,blob,txid,token){
    const info=await receiptFor(id,blob,txid),headers={"Content-Type":"audio/mpeg","X-Media-Id":id,"X-Media-SHA256":info.sha256};
    if(info.transactionId)headers["X-Media-Txid"]=info.transactionId;
    const result=await vaultFetch("",blob,token,headers);
    if(result.ok!==true||result.status!=="preserved"||result.receipt?.sha256!==info.sha256||
      result.receipt?.bytes!==blob.size||result.receipt?.sourceId!==id)throw Error("FileProxy did not confirm the copy.");
    return result.receipt;
  }
  async function listCopies(id,token){
    if(!ID.test(id))throw Error("Invalid recording ID.");
    const r=await vaultFetch("/lookup",JSON.stringify({id}),token,{"Content-Type":"application/json"});
    if(!r.ok||!Array.isArray(r.records))throw Error("Invalid vault response.");
    return r.records.filter(x=>x.sourceId===id&&DIGEST.test(x.sha256)&&Number.isInteger(x.bytes)&&x.bytes>0&&x.bytes<=MAX);
  }
  async function restore(digest,token){
    if(!DIGEST.test(digest))throw Error("Invalid checksum.");
    const blob=await vaultFetch("/read",JSON.stringify({sha256:digest}),token,{"Content-Type":"application/json"});
    if(await hashBlob(blob)!==digest)throw Error("Saved audio failed SHA-256 verification.");
    return blob;
  }
  function downloadNamed(blob,name){
    const url=URL.createObjectURL(blob),a=root.document.createElement("a");
    a.href=url;a.download=name;root.document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  function download(blob,id){
    downloadNamed(blob,"vocaroo-"+id+".mp3");
  }
  function card(id,txid,standalone=false){
    if(!media(id))return null;
    const d=root.document,el=(tag,label,cls)=>{const n=d.createElement(tag);if(label)n.textContent=label;if(cls)n.className=cls;return n;};
    const link=(href,label)=>{const a=el("a",label);a.href=href;return a;};
    const section=el("section","","chisel-vocaroo-card"),heading=el("h3","🎙 Vocaroo · Audio recording");
    const audio=el("audio");audio.controls=true;audio.preload="none";audio.hidden=true;
    const actions=el("div","","chisel-vocaroo-actions"),play=el("button","Listen"),save=el("button","Save original MP3"),status=el("p","","chisel-vocaroo-status");
    play.type=save.type="button";status.setAttribute("role","status");
    let local,object,receipt;
    const checksum=el("p","","chisel-vocaroo-checksum"),manifestButton=el("button","Download checksum receipt");
    manifestButton.type="button";manifestButton.disabled=true;
    async function showHash(blob){
      const verified=await receiptFor(id,blob,txid);
      receipt=verified;checksum.textContent="SHA-256: "+receipt.sha256;manifestButton.disabled=false;return verified;
    }
    manifestButton.addEventListener("click",()=>{if(receipt)downloadNamed(new Blob([JSON.stringify(receipt,null,2)+"\n"],{type:"application/json"}),"vocaroo-"+id+"-"+receipt.sha256.slice(0,12)+".json");});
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
        await showHash(blob);
        const kept=await saveLocal(id,blob);
        local=blob;
        if(audio.paused)useBlob(blob);
        play.hidden=true;download(blob,id);
        status.textContent=kept?"MP3 downloaded and retained in this browser.":"MP3 downloaded; browser retention unavailable.";
      }catch{status.textContent="Could not save the recording. Open the original Vocaroo link.";}
      finally{save.disabled=false;}
    });
    audio.addEventListener("error",()=>{status.textContent="Audio playback unavailable. Try the original link.";play.hidden=false;});
    actions.append(play,save,manifestButton);
    if(!standalone)actions.append(link(readerUrl(id,root.location.href,txid),"Open audio page"));
    const original=link("https://vocaroo.com/"+id,"Original Vocaroo");original.target="_blank";original.rel="noopener noreferrer";actions.append(original);
    if(standalone&&TX.test(txid||"")){
      const u=new URL("index.html",root.location.href);
      u.search=new URLSearchParams({mode:"portal",coin:"bitcoin",txid:txid.toLowerCase()});
      actions.append(link(u.href,"Open Bitcoin record · react or comment"));
    }
    section.append(heading,audio,actions,status,checksum);
    if(standalone){
      const box=el("section","","chisel-vocaroo-vault"),title=el("h3","Private FileProxy backup");
      const hint=el("p","Use your own saved MP3 or select a file you have permission to preserve. The Vocaroo ID is a locator; the SHA-256 identifies the bytes.");
      const token=el("input");token.type="password";token.autocomplete="off";token.placeholder="FileProxy media token";token.setAttribute("aria-label","FileProxy media token");
      const file=el("input");file.type="file";file.accept=".mp3,audio/mpeg";file.setAttribute("aria-label","Choose saved MP3");
      const upload=el("button","Back up saved MP3"),find=el("button","Find preserved copies"),get=el("button","Restore selected copy"),choice=el("select"),notice=el("p");
      upload.type=find.type=get.type="button";get.disabled=true;choice.hidden=true;notice.setAttribute("role","status");
      const controls=el("div","","chisel-vocaroo-actions");controls.append(upload,find,choice,get);
      upload.addEventListener("click",async()=>{
        upload.disabled=true;
        try{
          const blob=file.files?.[0]||local;
          if(!blob)throw Error("Save or choose your original MP3 first.");
          await showHash(blob);
          const result=await backup(id,blob,txid,token.value);
          receipt=result;checksum.textContent="SHA-256: "+result.sha256;
          notice.textContent="Verified private copy saved on rigler.org. Keep the downloaded MP3 and receipt as a separate backup.";
        }catch(e){notice.textContent=e.message||"Could not preserve audio.";}
        finally{upload.disabled=false;}
      });
      find.addEventListener("click",async()=>{
        find.disabled=true;get.disabled=true;choice.hidden=true;choice.replaceChildren();
        try{
          const records=await listCopies(id,token.value);
          if(!records.length){notice.textContent="No preserved copies found.";return;}
          for(const x of records){const option=el("option",x.sha256.slice(0,16)+"… · "+x.bytes+" bytes");option.value=x.sha256;choice.append(option);}
          choice.hidden=false;get.disabled=false;notice.textContent="Select an exact saved checksum to restore.";
        }catch(e){notice.textContent=e.message||"Could not find preserved copies.";}
        finally{find.disabled=false;}
      });
      get.addEventListener("click",async()=>{
        get.disabled=true;
        try{
          const blob=await restore(choice.value,token.value);
          await showHash(blob);local=blob;useBlob(blob);download(blob,id);
          notice.textContent="Restored copy verified against its SHA-256 and downloaded.";
        }catch(e){notice.textContent=e.message||"Could not restore saved audio.";}
        finally{get.disabled=false;}
      });
      box.append(title,hint,token,file,controls,notice);section.append(box);
    }
    retained(id).then(async blob=>{if(blob&&!local){local=blob;await showHash(blob);status.textContent="Saved audio available in this browser.";}}).catch(()=>{});
    return section;
  }
  root.CHISEL_VOCAROO=Object.freeze({recording,media,readerUrl,fromLinks,mp3Header,hashBlob,receiptFor,backup,listCopies,restore,card});
  const host=root.document?.getElementById("vocaroo-reader");
  if(host){
    const form=root.document.getElementById("vocaroo-open");
    const input=root.document.getElementById("vocaroo-id");
    const message=root.document.getElementById("vocaroo-open-status");
    function renderReader(){
      const q=new URLSearchParams(root.location.hash.slice(1)),id=q.get("id")||"",tx=q.get("tx");
      host.replaceChildren();
      if(media(id)){
        if(input)input.value=id;
        if(message)message.textContent="";
        host.append(card(id,tx,true));
      }else host.textContent="Enter a Vocaroo recording URL or ID above.";
    }
    if(form&&input)form.addEventListener("submit",event=>{
      event.preventDefault();
      const value=input.value.trim(),id=ID.test(value)?value:recording(value);
      if(!id){if(message)message.textContent="Enter a valid Vocaroo URL or recording ID.";return;}
      const q=new URLSearchParams(root.location.hash.slice(1));
      if(q.get("id")===id){if(message)message.textContent="Recording already open.";return;}
      root.location.hash=new URLSearchParams({id}).toString();
    });
    root.addEventListener("hashchange",renderReader);
    renderReader();
  }
})(typeof window==="undefined"?globalThis:window);
