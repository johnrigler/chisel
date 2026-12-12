(function (root) {
  "use strict";
  // Portable MetaID presentation only. No wallet, network fetch, or HTML injection.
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
  function appendText(doc, target, value) {
    const pattern=/(?:pin|metafile|metaapp):\/\/[0-9a-f]{64}i[0-9]+(?:\.[a-z0-9]{1,8})?|https?:\/\/[^\s<>"']+/gi;
    let start=0;
    for (const match of value.matchAll(pattern)) {
      target.appendChild(doc.createTextNode(value.slice(start,match.index)));
      const ref=reference(match[0]);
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
    const content=doc.createElement(/[\r\n]/.test(model.content)?"pre":"p");
    Object.assign(content.style,{whiteSpace:"pre-wrap",overflowWrap:"anywhere",font:"inherit",margin:"10px 0"});
    appendText(doc,content,model.content); section.appendChild(content);
    if (model.attachments.length) {
      const title=doc.createElement("strong"); title.textContent="Attachments"; section.appendChild(title);
      const list=doc.createElement("ul");
      for (const value of model.attachments) {
        const item=doc.createElement("li"), ref=reference(value,"metafile");
        if (!ref) { item.textContent=typeof value==="string"?value:"Unrecognized attachment format (see source)"; list.appendChild(item); continue; }
        item.appendChild(link(doc,ref.label,ref.href));
        if (typeof options.recordHref==="function") {
          const local=options.recordHref(ref.pin.slice(0,64));
          if (local) { item.appendChild(doc.createTextNode(" · ")); item.appendChild(link(doc,"Chisel",local)); }
        }
        // Explicit user interaction avoids silent external requests for arbitrary posts.
        if (ref.image) {
          const button=doc.createElement("button"); button.type="button"; button.textContent="Load image";
          button.style.marginLeft="6px";
          button.addEventListener("click",event=>{
            event.stopPropagation(); button.disabled=true;
            const img=doc.createElement("img"); img.alt="MetaID attachment"; img.referrerPolicy="no-referrer";
            Object.assign(img.style,{display:"block",width:"auto",height:"auto",aspectRatio:"auto",maxWidth:"100%",maxHeight:"75vh",objectFit:"contain",background:"transparent"});
            img.addEventListener("error",()=>{img.remove();button.disabled=false;button.textContent="Retry image";});
            item.appendChild(img);
            if (typeof options.loadImage !== "function" || !options.loadImage(img,ref)) img.src=ref.stream;
          });
          item.appendChild(button);
        }
        list.appendChild(item);
      }
      section.appendChild(list);
    }
    if (model.quote) {
      const p=doc.createElement("p"); p.appendChild(doc.createTextNode("Quoted PIN: "));
      p.appendChild(link(doc,model.quote.pin,model.quote.href));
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
  root.CHISEL_METAID=Object.freeze({reference,lookupReference,identityReference,inventory,renderInventory,protocolPath,presentation,imageReferences,simpleBuzz,simpleNote,renderNote,appendText,render});
  if (typeof document !== "undefined") bindDiscovery(document);
})(typeof window!=="undefined"?window:globalThis);
