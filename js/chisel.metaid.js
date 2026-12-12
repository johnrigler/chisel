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
  // Qualified paths preserve the owner in source metadata, not in the short heading.
  function protocolPath(value) {
    const match = /(?:^|:)\/(protocols\/[a-z0-9][a-z0-9_-]*|file)$/i.exec(String(value || ""));
    return match ? "/" + match[1].toLowerCase() : "";
  }
  function presentation(summary) {
    summary = summary || {};
    const file = (Array.isArray(summary.files) ? summary.files : []).find(f => f && f.protocol === "MetaID" && protocolPath(f.name || f.path));
    if (!file) return null;
    const path = protocolPath(file.name || file.path);
    const name = path.split("/").pop();
    const labels = {simplebuzz:"SimpleBuzz", simpleanswer:"SimpleAnswer", paylike:"PayLike", paycomment:"PayComment", metaapp:"MetaApp"};
    const mime = String(file.mime || "");
    const title = name === "file" ? (/^image\//i.test(mime) ? "MetaFile · " + mime.split("/")[1].toUpperCase() : "MetaFile" + (mime ? " · " + mime : "")) : (labels[name] || name);
    let text = "";
    const saved = typeof summary.opReturnText === "string" ? summary.opReturnText : "";
    if (name === "simplebuzz" || name === "simpleanswer") {
      try {
        const value = JSON.parse(saved);
        if (value && typeof value.content === "string" && (!value.contentType || /^text\/plain(?:\s*;|$)/i.test(value.contentType))) text = value.content;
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
        Array.isArray(value) || typeof value.content !== "string") return null;
    const mime = typeof value.contentType === "string" ? value.contentType : "";
    if (mime && !/^text\/plain(?:\s*;|$)/i.test(mime)) return null;
    return {content:value.content, contentType:mime,
      attachments:Array.isArray(value.attachments)?value.attachments.slice(0,64):[],
      quote:reference(value.quotePin,"pin"), value};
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
  root.CHISEL_METAID=Object.freeze({reference,lookupReference,protocolPath,presentation,imageReferences,simpleBuzz,appendText,render});
  if (typeof document !== "undefined") bindDiscovery(document);
})(typeof window!=="undefined"?window:globalThis);
