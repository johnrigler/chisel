(function (root) {
  "use strict";
  // Portable MetaID presentation; optional reads are confined to published Chisel archives.
  const MAN = "https://man.metaid.io";
  const AGENT = "https://openagentinternet.org/browser/";
  const PIN = /^[0-9a-f]{64}i[0-9]+$/i;
  function reference(value, kind) {
    if (typeof value !== "string") return null;
    const match = /^(?:(pin|metafile|metaapp):\/\/)?([0-9a-f]{64}i[0-9]+)(?:\.([a-z0-9]{1,8}))?$/i.exec(value);
    if (!match || (match[3] && (match[1] || kind) !== "metafile")) return null;
    const pin = match[2].toLowerCase(), extension = (match[3] || "").toLowerCase();
    return {pin, label:value, href:(match[1] || kind || "").toLowerCase() === "metaapp" ? AGENT+"metaapp/"+pin : MAN+"/pin/"+pin,
      stream:MAN+"/stream/"+pin, image:/^(jpg|jpeg|png|gif|webp|avif|bmp)$/.test(extension)};
  }
  // For the MVC locking-script profile, i0 refers to the carrier output;
  // the envelope itself is in output 1. Caller must first verify native
  // transaction bytes, public archive provenance and MVC chain.
  function mvcPinText(pin, tx) {
    const id=/^([0-9a-f]{64})i0$/.exec(pin);
    if (!id || tx?.coin!=="mvc" || tx.txid!==id[1] || !Array.isArray(tx.vout)) return null;
    const carrier=tx.vout[0], data=tx.vout[1];
    const a=carrier?.scriptPubKey?.hex, b=data?.scriptPubKey?.hex;
    if (carrier?.n!==0 || data?.n!==1 || !/^[1-9][0-9]{0,19}$/.test(carrier.valueSat) ||
        data.valueSat!=="0" || !/^(?:76a914[0-9a-f]{40}88ac|a914[0-9a-f]{40}87)$/.test(a||"") ||
        typeof b!=="string" || b.length>32768 || !/^006a(?:[0-9a-f]{2})+$/.test(b)) return null;
    try {
      const bytes=Uint8Array.from(b.match(/../g),value=>parseInt(value,16));
      const display=new TextDecoder("utf-8",{fatal:true}), pushes=[];
      let cursor=2;
      while (cursor<bytes.length && pushes.length<7) {
        let length=bytes[cursor++];
        if (length===76) {
          if (cursor>=bytes.length) return null;
          length=bytes[cursor++];
        } else if (length===77) {
          if (cursor+1>=bytes.length) return null;
          length=bytes[cursor]+256*bytes[cursor+1];cursor+=2;
        } else if (length>75) return null;
        if (cursor+length>bytes.length) return null;
        pushes.push(display.decode(bytes.subarray(cursor,cursor+length)));
        cursor+=length;
      }
      if (cursor!==bytes.length || pushes.length!==7) return null;
      const [flag,op,path,encryption,version,mime,payload]=pushes;
      if (flag!=="metaid" || op!=="create" || !["/protocols/simplequestion","/protocols/simpleanswer"].includes(path) ||
          encryption!=="0" || version!=="1.0.0" || mime!=="application/json") return null;
      const object=JSON.parse(payload);
      if (!object || typeof object!=="object" || Array.isArray(object)) return null;
      const title=typeof object.title==="string" ? object.title.slice(0,300) : "";
      const content=typeof object.content==="string" ? object.content.slice(0,12000) : "";
      const answerTo=typeof object.answerTo==="string" && PIN.test(object.answerTo) ? object.answerTo.toLowerCase() : "";
      if (!title.trim() && !content.trim()) return null;
      return {pin,path,title,content,answerTo};
    } catch (_) { return null; }
  }
  const mvcTextCache = new Map();
  function mvcArchiveReader(year, {request=root.fetch.bind(root), decode, signal}={}) {
    const pending=new Map(), verifiedPins=new Map(), queue=[];
    if (!/^20[0-9]{2}$/.test(String(year)) || typeof decode!=="function") return () => Promise.resolve(null);
    const annual="https://johnrigler.github.io/chisel_"+year+"/";
    const base="https://raw.githubusercontent.com/johnrigler/chisel_"+year+"/";
    // Limit each open record to 32 preview attempts, with two active PIN reads.
    // Settled requests must not permanently occupy a concurrency slot.
    let publication, active=0, attempts=0;
    async function bounded(url,limit) {
      if (signal?.aborted) throw Error("Canceled");
      const timeout=AbortSignal.timeout(9000), opts={credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",
        signal:signal && AbortSignal.any ? AbortSignal.any([signal,timeout]) : timeout};
      const response=await request(url,opts);
      if (!response.ok || Number(response.headers.get("content-length")||0)>limit || !response.body) throw Error("Archive data unavailable");
      const reader=response.body.getReader(), chunks=[]; let size=0;
      try {
        while(true) {
          const part=await reader.read(); if(part.done)break;
          size+=part.value.length;
          if(signal?.aborted || size>limit) { await reader.cancel(); throw Error("Archive read exceeds limit"); }
          chunks.push(part.value);
        }
      } finally {reader.releaseLock();}
      const bytes=new Uint8Array(size); let pos=0;
      for(const part of chunks){bytes.set(part,pos);pos+=part.length;}
      return bytes;
    }
    const json=async(url,limit)=>JSON.parse(new TextDecoder().decode(await bounded(url,limit)));
    function pinned() {
      if(publication)return publication;
      const task=(async()=>{
        const html=new TextDecoder().decode(await bounded(annual,512*1024));
        const tag=html.match(/<script type="application\/json" id="archive-source">([^<]*)<\/script>/);
        const data=JSON.parse(tag?.[1]||"null");
        if(!/^[a-f0-9]{40}$/.test(data?.revision||"") || data.rawBase!==base+data.revision+"/") throw Error("Archive revision unavailable");
        return data;
      })();
      publication=task;
      task.catch(()=>{if(publication===task)publication=undefined;});
      return task;
    }
    async function lookup(pin) {
        const id=pin.slice(0,64), slice=id.slice(0,2), src=await pinned();
        const cacheKey=year+":"+src.revision+":"+pin;
        if(mvcTextCache.has(cacheKey))return mvcTextCache.get(cacheKey);
        const shard=await json(src.rawBase+"data/index/custody/"+slice+".json",512*1024);
        if(shard?.schema!=="chisel-custody-shard-v1" || String(shard.year)!==String(year) ||
            shard.prefix!==slice || shard.pathBase!=="root" || !Array.isArray(shard.records))return null;
        const row=shard.records.find(value=>value?.coin==="mvc" && value.txid===id && value.archivePathBase==="root");
        const paths=(Array.isArray(row?.paths)?row.paths:[]).filter(path=>typeof path==="string" && path.endsWith("/"+id+".tx"));
        if(paths.length!==1)return null;
        const path=paths[0], m=/^mvc\/([0-9]{1,7})\/([0-9]{1,9})\/[a-f0-9]{64}\.tx$/.exec(path);
        if(!m || String(Math.floor(Number(m[2])/1000))!==m[1] || String(Number(m[2]))!==m[2])return null;
        const block=await json(annual+"data/index/archive-v2/mvc/"+m[1]+"/"+m[2]+".json",256*1024);
        if(![1,3].includes(block?.[id]))return null;
        const tx=await decode(await bounded(src.rawBase+path,64*1024),"mvc");
        if(signal?.aborted)return null;
        const model=mvcPinText(pin,tx);
        if(!model)return null;
        const verified={...model,year,revision:src.revision,archivePath:path,block:Number(m[2]),record:annual+"#mvc/"+m[2]+"/"+id};
        if(mvcTextCache.size>=64)mvcTextCache.delete(mvcTextCache.keys().next().value);
        mvcTextCache.set(cacheKey,verified);return verified;
    }
    function pump() {
      while(queue.length && (signal?.aborted || active<2)) {
        const {pin,finish}=queue.shift();
        if(signal?.aborted) {pending.delete(pin);finish(null);continue;}
        active++;
        lookup(pin).catch(()=>null).then(result=>{
          active--;pending.delete(pin);
          if(signal?.aborted)result=null;
          if(result)verifiedPins.set(pin,result);
          finish(result);pump();
        });
      }
    }
    signal?.addEventListener("abort",pump,{once:true});
    return function resolve(pin) {
      if(!/^[0-9a-f]{64}i0$/.test(pin)||signal?.aborted) return Promise.resolve(null);
      if(verifiedPins.has(pin))return Promise.resolve(verifiedPins.get(pin));
      if(pending.has(pin))return pending.get(pin);
      if(attempts>=32)return Promise.resolve(null);
      attempts++;
      let finish;
      const task=new Promise(resolve=>{finish=resolve;});
      pending.set(pin,task);queue.push({pin,finish});pump();
      return task;
    };
  }
  function inlinePin(doc, ref, resolve, label) {
    const details=doc.createElement("details"), summary=doc.createElement("summary"), body=doc.createElement("div");
    summary.textContent=label || ref.label;
    const status=doc.createElement("p");
    status.textContent="Checking the public archive…";status.setAttribute("role","status");
    body.appendChild(status);body.appendChild(link(doc,"Open exact PIN in MetaID",ref.href));
    details.appendChild(summary);details.appendChild(body);
    resolve(ref.pin).then(model=>{
      if(!model){status.textContent="No verified inline preview available in this archive.";return;}
      status.textContent=model.path.endsWith("simplequestion")?"Archived MVC question":"Archived MVC answer";
      if(model.title){const title=doc.createElement("strong");title.textContent=model.title;body.appendChild(title);}
      if(model.content){const text=doc.createElement("p");text.textContent=model.content;body.appendChild(text);}
      body.appendChild(link(doc,"Open verified Chisel archive record",model.record));
    });
    return details;
  }
  // Resolve identifiers locally. The network is supplied by the MVC UI,
  // not inferred from the PIN. No external fetch or app execution occurs.
  function lookupReference(value) {
    const text = String(value || "").trim();
    let ref = reference(text), agentHref = "";
    if (ref && ref.href.startsWith(AGENT)) agentHref = ref.href;
    if (!ref) {
      try {
        const url = new URL(text);
        if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
        let match;
        if (url.hostname === "man.metaid.io") {
          match = /^\/(?:pin|stream)\/([0-9a-f]{64}i[0-9]+)\/?$/i.exec(url.pathname);
        } else if (url.hostname === "openagentinternet.org") {
          match = /^\/browser\/(pin|metaapp|map\/simplebuzz\/pin)\/([0-9a-f]{64}i[0-9]+)\/?$/i.exec(url.pathname);
          if (match) {
            agentHref = AGENT + match[1].toLowerCase() + "/" + match[2].toLowerCase();
            match = [match[0],match[2]];
          }
        }
        if (match) ref = reference(match[1]);
      } catch (_) {}
    }
    if (!ref || !PIN.test(ref.pin)) return null;
    const pin = ref.pin, txid = pin.slice(0,64);
    return {pin,txid,agentHref:agentHref || AGENT+"pin/"+pin,
      manHref:MAN+"/pin/"+pin,mvcScanHref:"https://www.mvcscan.com/tx/"+txid,
      chiselHref:"?mode=portal&coin=mvc&txid="+txid};
  }
  function bindDiscovery(doc) {
    const form=doc.getElementById("portalMvcLookup"), input=doc.getElementById("portalMvcReference");
    const status=doc.getElementById("portalMvcLookupStatus"), links=doc.getElementById("portalMvcLookupLinks");
    if (!form || !input || !status || !links) return;
    function clear() { status.textContent=""; links.textContent=""; }
    input.addEventListener("input",clear);
    form.addEventListener("submit",event=>{
      event.preventDefault(); clear();
      const identity=identityReference(input.value);
      if (identity) {
        status.textContent="Identity URI (syntax only): "+identity.uri+" · copy into Agent Browser. Not a transaction ID.";
        return;
      }
      const result=lookupReference(input.value);
      if (!result) {status.textContent="Enter a complete PIN or supported HTTPS explorer link.";return;}
      status.textContent="PIN: "+result.pin+" · MVC assumed";
      [["Chisel transaction",result.chiselHref],["MAN PIN",result.manHref],
        ["Agent Browser",result.agentHref],["MVCScan",result.mvcScanHref]].forEach(([label,href],i)=>{
        if (i) links.appendChild(doc.createTextNode(" · "));
        links.appendChild(link(doc,label,href));
      });
    });
  }
  // Identity URIs are distinct from PINs and transaction hashes.
  // Syntax recognition alone does not validate a Global MetaID checksum.
  function identityReference(value) {
    const match = /^(?:metaid:\/\/)?(idq1[023456789acdefghjklmnpqrstuvwxyz]{6,90})$/i.exec(String(value||"").trim());
    if (!match) return null;
    const id=match[1].toLowerCase();
    return {id,uri:"metaid://"+id};
  }
  // Count unique selected transactions per exact observed protocol path.
  // Catalog-derived, not a protocol registry or a full-chain census.
  function inventory(rows) {
    const seen = new Map(), groups = new Map();
    for (const row of Array.isArray(rows)?rows:[]) {
      if (!row || row.draftRecord || row.coin !== "mvc" || !/^[0-9a-f]{64}$/i.test(String(row.txid||""))) continue;
      const txid=row.txid.toLowerCase(), summary=row.summary||{};
      if (!seen.has(txid)) seen.set(txid,new Set());
      const known=seen.get(txid);
      for (const file of Array.isArray(summary.files)?summary.files:[]) {
        if (!file || file.protocol !== "MetaID") continue;
        const source=String(file.path||file.name||"");
        const path=protocolPath(source)||"(unclassified MetaID path)";
        if (known.has(path)) continue;
        known.add(path);
        if (!groups.has(path)) groups.set(path,{path,count:0,samples:[]});
        const g=groups.get(path);g.count++;
        if (g.samples.length<3) g.samples.push(txid);
      }
    }
    const recognized=Array.from(seen.values()).filter(set=>set.size>0).length;
    return {total:seen.size,recognized,unclassified:seen.size-recognized,
      paths:Array.from(groups.values()).sort((a,b)=>b.count-a.count||a.path.localeCompare(b.path))};
  }
  function renderInventory(doc,target,model,recordHref) {
    target.textContent="";
    const table=doc.createElement("table");
    const header=doc.createElement("tr");
    for(const label of ["Observed path","Transactions","Examples"]) {
      const th=doc.createElement("th");th.textContent=label;header.appendChild(th);
    }
    table.appendChild(header);
    for(const group of model.paths) {
      const tr=doc.createElement("tr");
      const path=doc.createElement("td");path.textContent=group.path;tr.appendChild(path);
      const count=doc.createElement("td");count.textContent=String(group.count);tr.appendChild(count);
      const examples=doc.createElement("td");
      group.samples.forEach((txid,i)=>{
        if(i) examples.appendChild(doc.createTextNode(" · "));
        examples.appendChild(link(doc,txid.slice(0,12)+"…",recordHref(txid)));
      });
      tr.appendChild(examples);table.appendChild(tr);
    }
    target.appendChild(table);
  }
  // Qualified paths preserve the owner in source metadata, not in the short heading.
  function protocolPath(value) {
    const match = /(?:^|:)\/(protocols\/[a-z0-9][a-z0-9_-]*(?:\/[a-z0-9][a-z0-9_-]*)*|info\/[a-z0-9][a-z0-9_-]*(?:\/[a-z0-9][a-z0-9_-]*)*|file|protocols)$/i.exec(String(value || ""));
    return match ? "/" + match[1].toLowerCase() : "";
  }
  function presentation(summary) {
    summary = summary || {};
    const file = (Array.isArray(summary.files) ? summary.files : []).find(f => f && f.protocol === "MetaID" && protocolPath(f.name || f.path));
    if (!file) return null;
    const path = protocolPath(file.name || file.path);
    const name = path.split("/").pop();
    const labels = {simplebuzz:"SimpleBuzz", simpleanswer:"SimpleAnswer", paylike:"PayLike", paycomment:"PayComment", metaapp:"MetaApp", simplegroupchat:"SimpleGroupChat", simplenote:"SimpleNote"};
    const mime = String(file.mime || "");
    let title = name === "file" ? (/^image\//i.test(mime) ? "MetaFile · " + mime.split("/")[1].toUpperCase() : "MetaFile" + (mime ? " · " + mime : "")) : (labels[name] || name);
    let text = "";
    const saved = typeof summary.opReturnText === "string" ? summary.opReturnText : "";
    if (name === "simplenote") {
      try {
        const note = simpleNote(JSON.parse(saved),path);
        if (note) { title = note.title || title; text = note.content; }
      } catch (_) {}
    }
    if (name === "simplebuzz" || name === "simpleanswer") {
      try {
        const value = JSON.parse(saved);
        if (value && (!value.encryption || value.encryption === "0" || value.encryption === "none") && typeof value.content === "string" && (!value.contentType || /^text\/plain(?:\s*;|$)/i.test(value.contentType))) text = value.content;
      } catch (_) {}
    }
    return {title, path, text, file};
  }
  function imageReferences(summary) {
    const model = presentation(summary);
    if (!model || model.path !== "/protocols/simplebuzz") return [];
    try {
      const buzz = simpleBuzz(JSON.parse(summary.opReturnText), model.path);
      return buzz ? buzz.attachments.map(value => reference(value,"metafile")).filter(ref => ref && ref.image) : [];
    } catch (_) { return []; }
  }
  function simpleBuzz(value, path) {
    if (protocolPath(path) !== "/protocols/simplebuzz" || !value || typeof value !== "object" ||
        Array.isArray(value) || typeof value.content !== "string" || (value.encryption && !["0","none"].includes(value.encryption))) return null;
    const mime = typeof value.contentType === "string" ? value.contentType : "";
    if (mime && !/^text\/plain(?:\s*;|$)/i.test(mime)) return null;
    return {content:value.content, contentType:mime,
      attachments:Array.isArray(value.attachments)?value.attachments.slice(0,64):[],
      quote:reference(value.quotePin,"pin"), value};
  }
  // Plain and Markdown notes are data, not executable HTML. Keep their
  // exact decoded body as text and make explicit source PINs navigable.
  function simpleNote(value,path) {
    if (protocolPath(path)!=="/protocols/simplenote" || !value || typeof value!=="object" ||
        Array.isArray(value) || typeof value.content!=="string" ||
        (value.encryption && !["0","none"].includes(value.encryption))) return null;
    const mime=typeof value.contentType==="string"?value.contentType:"";
    if (!/^text\/(?:plain|markdown)(?:\s*;|$)/i.test(mime)) return null;
    const sources=[],seen=new Set();
    const pattern=/\[([^\]\r\n]+)\]\((pin:\/\/[0-9a-f]{64}i[0-9]+)\)/gi;
    for(const match of value.content.matchAll(pattern)){
      const ref=reference(match[2]);
      if(ref&&!seen.has(ref.pin)){seen.add(ref.pin);sources.push({label:match[1],...ref,label:match[1]});}
    }
    for(const match of value.content.matchAll(/\bpin:\/\/[0-9a-f]{64}i[0-9]+\b/gi)){
      const ref=reference(match[0]);
      if(ref&&!seen.has(ref.pin)){seen.add(ref.pin);sources.push(ref);}
    }
    return {title:typeof value.title==="string"?value.title:"",
      subtitle:typeof value.subtitle==="string"?value.subtitle:"",
      content:value.content,contentType:mime,
      tags:Array.isArray(value.tags)?value.tags.filter(t=>typeof t==="string").slice(0,64):[],
      sources,value};
  }
  function renderNote(doc,model,options) {
    if(!model)return null;
    options=options||{};
    const section=doc.createElement("section");section.className="chiselMetaIdReader";
    Object.assign(section.style,{border:"1px solid currentColor",borderRadius:"8px",padding:"12px",margin:"8px 0",minWidth:"0"});
    const label=doc.createElement("strong");label.textContent="MetaID · SimpleNote"+(options.version?" · "+options.version:"");section.appendChild(label);
    const heading=doc.createElement("h3");heading.textContent=model.title||"Untitled note";section.appendChild(heading);
    if(model.subtitle){const sub=doc.createElement("p");sub.textContent=model.subtitle;section.appendChild(sub);}
    if(model.tags.length){const tags=doc.createElement("p");tags.textContent=model.tags.join(" · ");section.appendChild(tags);}
    const body=doc.createElement("pre");Object.assign(body.style,{whiteSpace:"pre-wrap",overflowWrap:"anywhere",font:"inherit",margin:"10px 0"});
    appendText(doc,body,model.content);section.appendChild(body);
    if(model.sources.length){
      const title=doc.createElement("strong");title.textContent="Referenced PINs ("+model.sources.length+")";section.appendChild(title);
      const list=doc.createElement("ul");
      for(const ref of model.sources){
        const item=doc.createElement("li");item.appendChild(link(doc,ref.label,ref.href));
        if(typeof options.recordHref==="function"){
          const local=options.recordHref(ref.pin.slice(0,64));
          if(local){item.appendChild(doc.createTextNode(" · "));item.appendChild(link(doc,"Chisel",local));}
        }
        list.appendChild(item);
      }
      section.appendChild(list);
    }
    return section;
  }
  function link(doc, label, href) {
    const a=doc.createElement("a");
    a.textContent=label; a.href=href; a.target="_blank"; a.rel="noopener noreferrer";
    a.style.overflowWrap="anywhere";
    a.addEventListener("click",event=>event.stopPropagation());
    return a;
  }
  function appendText(doc, target, value, resolve) {
    const pattern=/(?:pin|metafile|metaapp):\/\/[0-9a-f]{64}i[0-9]+(?:\.[a-z0-9]{1,8})?(?![a-z0-9_.-])|https?:\/\/[^\s<>"']+/gi;
    let start=0;
    for (const match of value.matchAll(pattern)) {
      target.appendChild(doc.createTextNode(value.slice(start,match.index)));
      const ref=reference(match[0]);
      if (resolve && ref && /^pin:\/\//i.test(match[0]) && /^[a-f0-9]{64}i0$/.test(ref.pin)) {
        target.appendChild(inlinePin(doc,ref,resolve));
        start=match.index+match[0].length;
        continue;
      }
      let href=ref && ref.href;
      if (!href && /^https?:\/\//i.test(match[0])) {
        try { const url=new URL(match[0]); if (!url.username && !url.password) href=url.href; } catch (_) {}
      }
      target.appendChild(href?link(doc,match[0],href):doc.createTextNode(match[0]));
      start=match.index+match[0].length;
    }
    target.appendChild(doc.createTextNode(value.slice(start)));
  }
  function render(doc, model, options) {
    if (!model) return null;
    options=options||{};
    const section=doc.createElement("section");
    section.className="chiselMetaIdReader";
    Object.assign(section.style,{border:"1px solid currentColor",borderRadius:"8px",padding:"12px",margin:"8px 0",minWidth:"0"});
    const heading=doc.createElement("strong"); heading.textContent="MetaID · SimpleBuzz"; section.appendChild(heading);
    const content=doc.createElement(options.resolvePin?"div":/[\r\n]/.test(model.content)?"pre":"p");
    Object.assign(content.style,{whiteSpace:"pre-wrap",overflowWrap:"anywhere",font:"inherit",margin:"10px 0"});
    appendText(doc,content,model.content,options.resolvePin); section.appendChild(content);
    if (model.attachments.length) {
      const title=doc.createElement("strong"); title.textContent="Attachments"; section.appendChild(title);
      const list=doc.createElement("ul");
      let autoImages=0;
      for (const value of model.attachments) {
        const item=doc.createElement("li"), ref=reference(value,"metafile");
        if (!ref) { item.textContent=typeof value==="string"?value:"Unrecognized attachment format (see source)"; list.appendChild(item); continue; }
        item.appendChild(link(doc,ref.label,ref.href));
        if (typeof options.recordHref==="function") {
          const local=options.recordHref(ref.pin.slice(0,64));
          if (local) { item.appendChild(doc.createTextNode(" · ")); item.appendChild(link(doc,"Chisel",local)); }
        }
        // Opening the individual Buzz is the interaction. Feed cards never
        // walk remote attachments; only recognized raster references in this
        // opened reader load automatically (bounded to eight per record).
        if (ref.image) {
          const button=doc.createElement("button"); button.type="button"; button.textContent="Load image";
          button.style.marginLeft="6px";
          async function start() {
            if (button.disabled) return;
            button.disabled=true;button.textContent="Loading image…";
            try {
              if (typeof options.allowImage === "function") await options.allowImage(ref);
              else if (root.CHISEL_CONTENT_GUARD) await root.CHISEL_CONTENT_GUARD.requireAvailable(ref.pin);
              if (button.isConnected===false) return;
            } catch (_) {button.textContent="Image unavailable";return;}
            const img=doc.createElement("img"); img.alt="MetaID attachment"; img.referrerPolicy="no-referrer";
            img.hidden=true;
            Object.assign(img.style,{display:"none",width:"auto",height:"auto",aspectRatio:"auto",maxWidth:"100%",maxHeight:"75vh",objectFit:"contain",background:"transparent"});
            img.addEventListener("load",()=>{
              if (!img.naturalWidth || !img.naturalHeight) return;
              img.hidden=false;img.style.display="block";button.hidden=true;
              if (typeof options.imageReady === "function") options.imageReady(img,ref);
            });
            img.addEventListener("error",()=>{
              // The archive asset resolver may advance to another canonical
              // source in its own onerror handler. Wait until that handler ran.
              const failed=img.src;
              Promise.resolve().then(()=>{
                if (img.src!==failed) return;
                img.remove();button.hidden=false;button.disabled=false;button.textContent="Retry image";
              });
            });
            item.appendChild(img);
            if (typeof options.loadImage !== "function" || !options.loadImage(img,ref)) img.src=ref.stream;
          }
          button.addEventListener("click",event=>{event.stopPropagation();start();});
          item.appendChild(button);
          if (options.autoLoadImages===true && autoImages++<8) Promise.resolve().then(start);
        }
        list.appendChild(item);
      }
      section.appendChild(list);
    }
    if (model.quote) {
      const p=doc.createElement(options.resolvePin?"div":"p");
      if (options.resolvePin && /^[a-f0-9]{64}i0$/.test(model.quote.pin)) p.appendChild(inlinePin(doc,model.quote,options.resolvePin,"Quoted PIN: "+model.quote.pin));
      else {p.appendChild(doc.createTextNode("Quoted PIN: "));p.appendChild(link(doc,model.quote.pin,model.quote.href));}
      if (typeof options.recordHref==="function") {
        const local=options.recordHref(model.quote.pin.slice(0,64));
        if (local) {p.appendChild(doc.createTextNode(" · "));p.appendChild(link(doc,"Chisel",local));}
      }
      section.appendChild(p);
    }
    const metadata=doc.createElement("details"), title=doc.createElement("summary");
    title.textContent="Protocol details"; metadata.appendChild(title);
    const fields=[["Path","/protocols/simplebuzz"],["Operation",options.operation],["PIN",options.pin],["Content type",model.contentType]];
    if (typeof options.metaId==="string" && /^[0-9a-f]{64}$/i.test(options.metaId)) fields.push(["MetaID",options.metaId]);
    for (const [name,value] of fields) {
      if (!value) continue;
      const p=doc.createElement("p"); p.appendChild(doc.createTextNode(name+": "));
      if (name==="MetaID") p.appendChild(link(doc,value,MAN+"/search/"+value));
      else if (name==="PIN" && reference(value)) p.appendChild(link(doc,value,reference(value).href));
      else p.appendChild(doc.createTextNode(value));
      metadata.appendChild(p);
    }
    section.appendChild(metadata);
    return section;
  }
  root.CHISEL_METAID=Object.freeze({reference,mvcPinText,mvcArchiveReader,lookupReference,identityReference,inventory,renderInventory,protocolPath,presentation,imageReferences,simpleBuzz,simpleNote,renderNote,appendText,render});
  if (typeof document !== "undefined") bindDiscovery(document);
})(typeof window!=="undefined"?window:globalThis);
