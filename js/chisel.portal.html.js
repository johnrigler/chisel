(function (root) {
  "use strict";

  const MAX_BYTES = 8 * 1024 * 1024;
  const DOCUMENT_START = /^\s*(?:<!doctype\s+html\b|<html(?:\s|>))/i;
  const FRAGMENT_START = /^\s*<(?:article|section|div|main|header|footer|p|h[1-6]|style|table)(?:\s|>)/i;
  const MIME_HTML = /^(?:text\/html|application\/xhtml\+xml)$/i;
  const CSP = "default-src 'none'; script-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:; media-src 'none'; connect-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'";
  const HTML_NS = "http://www.w3.org/1999/xhtml";
  const TAGS = new Set("a abbr address article aside b bdi bdo blockquote br caption cite code col colgroup dd del details dfn div dl dt em figcaption figure footer h1 h2 h3 h4 h5 h6 header hgroup hr i img ins kbd li main mark nav ol p picture pre q rp rt ruby s samp section small span strong style sub summary sup table tbody td tfoot th thead time tr u ul var wbr".split(" "));
  const DROP = new Set("script noscript template iframe frame frameset object embed applet svg math head title base meta link form input select textarea button canvas video audio source track portal".split(" "));
  const ATTRS = new Set("id class style title lang dir role alt width height colspan rowspan scope start reversed value datetime open".split(" "));
  const IMAGE = /^data:image\/(?:png|jpeg|gif|webp|avif|bmp|x-icon|vnd\.microsoft\.icon);base64,[a-z0-9+/=\s]+$/i;

  function decode(bytes, partial) {
    try { return new TextDecoder("utf-8", {fatal:true}).decode(bytes, {stream:!!partial}); }
    catch (_) { return ""; }
  }
  function titleFor(text) {
    const match = /<title(?:\s[^>]*)?>([^<]{1,1000})<\/title\s*>/i.exec(text.slice(0, 65536));
    return match ? match[1].replace(/&(?:amp|lt|gt|quot|apos|#39);/gi, value => ({
      "&amp;":"&","&lt;":"<","&gt;":">","&quot;":'"',"&apos;":"'","&#39;":"'"
    })[value.toLowerCase()] || value).replace(/\s+/g, " ").trim().slice(0, 240) : "";
  }
  function artifact(file) {
    if (!file || !file.data || !file.data.length || file.bytes > MAX_BYTES || file.data.length > MAX_BYTES) return null;
    const complete = !!file.complete && file.data.length === file.bytes;
    const text = decode(file.data, !complete);
    if (!text || !(MIME_HTML.test(file.mime || "") || DOCUMENT_START.test(text) || FRAGMENT_START.test(text))) return null;
    const singleFile = /Page saved with SingleFile/i.test(text.slice(0, 8192));
    return Object.assign({}, file, {text, complete, title:titleFor(text),
      format:singleFile ? "SingleFile HTML" : DOCUMENT_START.test(text) ? "HTML document" : "HTML fragment"});
  }

  function files(raw, bsv) {
    if (!raw) return [];
    const results = [];
    const tx = raw.tx || raw, outputs = tx.vout || tx.outputs;
    if (!Array.isArray(outputs)) return results;
    // Avoid decoding ordinary payments and large image outputs on every feed row.
    const candidate = output => {
      const script = output.scriptPubKey || {};
      const hex = String(output.script || output.scriptpubkey || script.hex || "");
      if (!hex || hex.length > MAX_BYTES * 2 + 65536) return false;
      if (!/^(?:00)?6a/i.test(hex) && !bsv) return false;
      // HTML marker in the beginning of a native data push, or declared HTML MIME.
      return /3c/i.test(hex.slice(0,4096)) ||
        /746578742f68746d6c|6170706c69636174696f6e2f7868746d6c2b786d6c/i.test(hex);
    };
    const possible = outputs.filter(candidate);
    if (!possible.length) return results;
    const bFiles = bsv && root.CHISEL_BSV_MEDIA ? possible.flatMap(output =>
      root.CHISEL_BSV_MEDIA.fromOutput(output, outputs.indexOf(output))) : [];
    for (const file of bFiles) {
      if (file.encrypted || !/^(?:text\/|application\/xhtml\+xml$)/i.test(file.mime || "")) continue;
      const view = artifact(file);
      if (view) results.push(view);
    }
    if (!root.CHISEL_PORTAL_PAYLOAD) return results;
    possible.forEach(output => {
      const index = outputs.indexOf(output);
      const n = typeof output.n === "number" ? output.n : index;
      // Never use generic concatenated pushes for a recognized file protocol.
      if (bFiles.some(file => file.output === n) || results.some(file => file.output === n)) return;
      const script = output.scriptPubKey || {};
      if (script.isTruncated) return;
      const hex = String(output.script || output.scriptpubkey || script.hex || "");
      if (!/^(?:00)?6a/i.test(hex) || hex.length > MAX_BYTES * 2 + 32) return;
      const payload = root.CHISEL_PORTAL_PAYLOAD.fromOutput(output);
      if (!payload || !payload.hex || !payload.text ||
          !(DOCUMENT_START.test(payload.text) || FRAGMENT_START.test(payload.text))) return;
      const view = artifact({protocol:"OP_RETURN",output:n,part:0,mime:"text/html",bytes:payload.bytes,
        complete:true,data:Uint8Array.from(payload.hex.match(/../g), x => parseInt(x,16))});
      if (view) results.push(view);
    });
    return results;
  }

  // Parse into a template's inert document. Only reconstructed, allowlisted
  // nodes are serialized; the original markup never enters an active document.
  function safeDocument(doc, text) {
    const input = doc.createElement("template");
    input.innerHTML = text;
    const output = doc.createElement("template"), inert = output.content.ownerDocument;
    let count = 0;
    function copy(source, target, depth) {
      if (++count > 100000 || depth > 100) return;
      if (source.nodeType === 3) { target.appendChild(inert.createTextNode(source.data)); return; }
      if (source.nodeType !== 1 || source.namespaceURI !== HTML_NS) return;
      const tag = source.localName;
      if (DROP.has(tag)) return;
      if (!TAGS.has(tag)) {
        Array.from(source.childNodes).forEach(child => copy(child,target,depth+1)); return;
      }
      const dest = inert.createElement(tag);
      for (const attr of Array.from(source.attributes)) {
        if (attr.namespaceURI) continue;
        if (ATTRS.has(attr.name) || /^aria-[a-z-]+$/.test(attr.name)) dest.setAttribute(attr.name,attr.value);
        else if (tag === "img" && attr.name === "src" && IMAGE.test(attr.value)) dest.setAttribute("src",attr.value);
      }
      if (tag === "style") {
        // Do not permit raw-text serialization to introduce a closing tag.
        if (!/<\/style/i.test(source.textContent)) dest.textContent = source.textContent;
      } else Array.from(source.childNodes).forEach(child => copy(child,dest,depth+1));
      target.appendChild(dest);
    }
    Array.from(input.content.childNodes).forEach(child => copy(child,output.content,0));
    return '<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' +
      CSP + '"><meta name="referrer" content="no-referrer"><style>html{overflow-wrap:anywhere}body{margin:12px}img{max-width:100%;height:auto}</style></head><body>' +
      output.innerHTML + '</body></html>';
  }

  async function digest(file) {
    if (!file.complete || file.data.length !== file.bytes || !root.crypto || !root.crypto.subtle) return "";
    const hash = new Uint8Array(await root.crypto.subtle.digest("SHA-256",file.data));
    return Array.from(hash, x => x.toString(16).padStart(2,"0")).join("");
  }
  function trustKey(identity,file,hash) {
    if (!identity || !/^[a-f0-9]{64}$/.test(hash) || !file.complete) return "";
    return "chisel.html.preview.v1:" + encodeURIComponent(identity) + ":" + file.output + ":" + file.part + ":" + hash;
  }
  function trusted(key) {
    try { return !!key && root.localStorage.getItem(key) === "1"; } catch (_) { return false; }
  }
  function remember(key,value) {
    try {
      if (!key) return false;
      if (value) root.localStorage.setItem(key,"1"); else root.localStorage.removeItem(key);
      return true;
    } catch (_) { return false; }
  }

  function render(doc, initial, options) {
    let file = initial, key = "", hash = "", frame = null, current = 0;
    const section = doc.createElement("section");
    section.className = "portalInterpretedRecord portalLedgerHtml";
    const title = doc.createElement("h4"), meta = doc.createElement("p"), status = doc.createElement("p");
    meta.className = status.className = "muted"; status.setAttribute("role","status");
    const actions = doc.createElement("div"); actions.className = "actions";
    const button = (label, handler) => {
      const b = doc.createElement("button"); b.type = "button"; b.className = "secondaryButton";
      b.textContent = label; b.onclick = e => { e.preventDefault(); e.stopPropagation(); handler(); }; return b;
    };
    const toggle = button("VIEW HTML", () => frame ? close() : open());
    const trust = button("REMEMBER EXACT HTML", () => {
      if (!key) return;
      if (!remember(key,!trusted(key))) { status.textContent = "Could not save local preference."; return; }
      syncTrust(); if (trusted(key) && !frame) open();
    });
    const retrieve = button("RETRIEVE FULL HTML", async () => {
      retrieve.disabled = true;
      status.textContent = "Retrieving complete payload…";
      try {
        const full = artifact(await options.loadFull(file));
        if (!full || !full.complete) throw Error("Complete HTML unavailable.");
        close(); file = full; update(); await setTrust(); open();
      } catch (error) { status.textContent = error.message || String(error); }
      finally { retrieve.disabled = false; }
    });
    const download = button("DOWNLOAD ORIGINAL BYTES", () => {
      if (!file.complete) return;
      const url = root.URL.createObjectURL(new Blob([file.data],{type:"application/octet-stream"}));
      const link = doc.createElement("a");
      link.href = url; link.download = "ledger-html-" + file.output + "-" + file.part + ".html.txt";
      doc.body.appendChild(link);
      try { link.click(); } finally { link.remove(); root.setTimeout(() => root.URL.revokeObjectURL(url), 60000); }
    });
    const source = doc.createElement("details"), caption = doc.createElement("summary");
    caption.textContent = "View original HTML source"; source.appendChild(caption);
    source.addEventListener("toggle", () => {
      if (source.open && !source.querySelector("pre")) {
        const pre = doc.createElement("pre"); pre.className = "json"; pre.textContent = file.text; source.appendChild(pre);
      }
    });
    const viewport = doc.createElement("div");
    const warning = doc.createElement("p"); warning.className = "muted";
    warning.textContent = "Isolated, read-only rendering. Scripts, external network requests, forms and navigation are disabled.";
    actions.append(toggle,retrieve,trust,download); section.append(title,meta,actions,status,warning,viewport,source);
    function close() {
      if (frame) frame.remove(); frame = null; toggle.textContent = "VIEW HTML";
    }
    function open() {
      if (frame) return;
      try {
        frame = doc.createElement("iframe");
        frame.setAttribute("sandbox",""); frame.setAttribute("referrerpolicy","no-referrer");
        frame.title = "Read-only archived HTML";
        frame.style.cssText = "display:block;width:100%;height:70vh;min-height:280px;border:1px solid #64748b;border-radius:6px;background:white";
        frame.srcdoc = safeDocument(doc,file.text);
        viewport.appendChild(frame); toggle.textContent = "HIDE HTML";
      } catch (_) { close(); status.textContent = "HTML preview unavailable. Original source remains readable."; }
    }
    function syncTrust() {
      trust.hidden = !key;
      trust.textContent = trusted(key) ? "FORGET HTML TRUST" : "REMEMBER EXACT HTML";
      status.textContent = !file.complete ? "Partial archive; full bytes required to remember trust." :
        hash ? (trusted(key) ? "Trusted for automatic read-only preview on this browser." : "SHA-256 " + hash) :
        "Complete HTML; persistent trust unavailable.";
      status.title = hash ? "SHA-256 " + hash : "";
    }
    async function setTrust() {
      const serial = ++current; key = ""; hash = ""; syncTrust();
      try {
        const value = await digest(file);
        if (serial !== current) return;
        hash = value; key = trustKey(options.identity,file,hash); syncTrust();
        if (trusted(key)) open();
      } catch (_) { if (serial === current) syncTrust(); }
    }
    function update() {
      title.textContent = file.title || file.format;
      meta.textContent = file.format + " · output " + file.output + " · " +
        file.data.length.toLocaleString() + " / " + file.bytes.toLocaleString() + " bytes" + (file.complete ? " · complete" : " · partial");
      retrieve.hidden = file.complete || !options.loadFull;
      download.hidden = !file.complete;
      const pre = source.querySelector("pre"); if (pre) pre.textContent = file.text;
    }
    update(); setTrust(); return section;
  }

  root.CHISEL_PORTAL_HTML = Object.freeze({artifact, files, safeDocument, digest, trustKey, trusted, remember, render});
})(typeof window !== "undefined" ? window : globalThis);
