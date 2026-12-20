(function () {
  "use strict";
  // Reader for the Chisel bundle schema (flat records and literal blocks).
  const currencies = {
  "pol": "polygon",
  "ltc": "litecoin",
  "dgb": "digibyte",
  "rvn": "ravencoin",
  "btc": "bitcoin",
  "bsv": "bsv",
  "doge": "dogecoin",
  "xec": "ecash",
  "tltc": "litecoinTestnet",
  "tbsv": "bsvTestnet"
};
function currencyForKey(key){const source=String(key).split(":")[0];if(/^evm(?:Chisel|Gomez|Jethro|PolygonThunderword)?$/i.test(source))return "pol";return Object.keys(currencies).find(coin=>currencies[coin].toLowerCase()===source.toLowerCase()||coin===source.toLowerCase())||""}

function plainTitle(text){return /^[A-Za-z][A-Za-z0-9._:/@+ -]*$/.test(text)&&!/: | $/.test(text)&&!/^(?:true|false|null|yes|no|on|off|y|n)$/i.test(text)?text:JSON.stringify(text)}

function readScalar(text){if(text.startsWith('"'))return JSON.parse(text);if(text.startsWith("'")&&text.endsWith("'"))return text.slice(1,-1).replace(/''/g,"'");return text.replace(/[ \t]+#.*$/,"").trimEnd()}

function parseBundle(text){
  const lines=String(text).replace(/\r\n?/g,"\n").split("\n");
  if(lines[lines.length-1]==="")lines.pop();
  const rows=[];let row=null,indent=0;
  for(let i=0;i<lines.length;i++){
    const line=lines[i];
    if(!line.trim()||/^\s*#/.test(line)||/^(?:---|\.\.\.)\s*$/.test(line)||line.trim()==="[]")continue;
    const start=/^( *)- ([a-z]+):[ \t]*(.+?)\s*$/.exec(line);
    if(start){const [,spaces,coin,scalar]=start;if(!Object.prototype.hasOwnProperty.call(currencies,coin))throw Error("Unknown bundle currency: "+coin);const id=readScalar(scalar);if(typeof id!=="string"||!/^[a-f0-9]{64}$/i.test(id))throw Error("Invalid transaction ID");row={coin,txid:id,time:0};rows.push(row);indent=spaces.length+2;continue}
    const field=/^( *)(time|title|yaml):[ \t]*(.*)$/.exec(line);
    if(!row||!field||field[1].length!==indent)throw Error("Unsupported bundle line "+(i+1));
    const [,spaces,name,value]=field;
    if(name==="time"){if(!/^\d+$/.test(value.trim()))throw Error("Invalid bundle time");row.time=Number(value);continue}
    const block=/^\|([1-9])?([+-])?\s*$/.exec(value);
    if(block){
      const parts=[];let width=block[1]?indent+Number(block[1]):0;
      while(i+1<lines.length){const next=lines[i+1];if(next.trim()&&next.match(/^ */)[0].length<=indent)break;if(next.trim()&&!width)width=next.match(/^ */)[0].length;if(next.trim()&&next.match(/^ */)[0].length<width)throw Error("Invalid bundle block indentation");parts.push(next);i++}
      width=width||indent+1;
      let content=parts.map(p=>p.slice(Math.min(width,p.length))).join("\n")+(parts.length?"\n":"");
      if(block[2]!=="+"){content=content.replace(/\n+$/,"");if(block[2]!=="-"&&parts.some(p=>p.trim()))content+="\n"}
      row[name]=content;
    }else{if(name==="yaml")throw Error("Expected literal YAML block");row[name]=readScalar(value)}
  }
  return rows;
}

function serializeBundle(rows){
  const result=["---"];
  if(!rows.length)return "---\n[]\n";
  rows.forEach(row=>{
    if(!Object.prototype.hasOwnProperty.call(currencies,row.coin)||!/^[a-f0-9]{64}$/i.test(row.txid))throw Error("Unsupported transaction identity");
    const txid=/^[0-9]+$/.test(row.txid)?JSON.stringify(row.txid):row.txid;
    result.push("  - "+row.coin+": "+txid,"    time: "+Math.max(0,Math.floor(Number(row.time)||0)));
    if(typeof row.yaml==="string"){
      const text=row.yaml.replace(/\r\n?/g,"\n");
      const tail=(text.match(/\n+$/)||[""])[0].length;
      const first=text.split("\n").find(line=>line.trim())||"";
      const indicator=/^[ \t]/.test(first)||/^\n/.test(text)?"6":"";
      result.push("    yaml: |"+indicator+(tail===0?"-":tail>1?"+":""));
      const lines=text.split("\n");if(tail)lines.pop();
      result.push(...lines.map(line=>"          "+line));
      if(tail<=1)result.push("");
    }else{result.push("    title: "+plainTitle(String(row.title||"Transaction")),"")}
  });
  return result.join("\n")+"\n";
}
  // IPFS is an explicit content-addressed scheme, not an arbitrary executable URL.
  // Retain the original CID/path in the ledger text. Only the destination changes.
  let ipfsGateway = "https://ipfs.io/ipfs/";
  function setIpfsGateway(value) {
    if (value === "native") { ipfsGateway = value; return true; }
    try {
      const url = new URL(String(value || "").trim());
      if (!/^https?:$/.test(url.protocol) || url.username || url.password || url.search || url.hash) return false;
      if (url.protocol === "http:" && !["localhost","127.0.0.1","[::1]"].includes(url.hostname)) return false;
      if (!/\/ipfs\/?$/.test(url.pathname)) return false;
      ipfsGateway = url.href.replace(/\/?$/, "/");
      return true;
    } catch (_) { return false; }
  }
  function ipfsHref(text) {
    if (/[\u0000-\u0020\u007f\\]/.test(text)) return "";
    const match = /^ipfs:\/\/(?:ipfs\/)?(Qm[1-9A-HJ-NP-Za-km-z]{44}|b[a-z2-7]{20,}|B[A-Z2-7]{20,}|z[1-9A-HJ-NP-Za-km-z]{20,}|k[0-9a-z]{20,})(?=\/|[?#]|$)(.*)$/i.exec(text);
    if (!match) return "";
    const cid = match[1], tail = match[2], path = tail.split(/[?#]/)[0];
    // Reject path traversal (including encoded dot segments and separators).
    if (path.split("/").some(segment => {
      try { const part = decodeURIComponent(segment); return part === "." || part === ".." || /[/\\\u0000-\u001f\u007f]/.test(part); }
      catch (_) { return true; }
    })) return "";
    if (ipfsGateway === "native") return "ipfs://" + cid + tail;
    const dest = new URL(ipfsGateway + cid + tail);
    if (!dest.href.startsWith(ipfsGateway + cid)) return "";
    return dest.href;
  }
  function safePayloadUrl(value) {
    const text = String(value || "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
    if (!text || /[\u0000-\u001f\u007f]/.test(text)) return "";
    if (/^ipfs:\/\//i.test(text)) return ipfsHref(text);
    try {
      const url = new URL(text);
      return /^(?:https?:)$/.test(url.protocol) && !url.username && !url.password ? url.href : "";
    } catch (_) { return ""; }
  }

  function transactionTextUrlRanges(value) {
    const text = String(value || ""), links = [];
    // In prose, unescaped CJK sentence punctuation separates a URL from
    // adjacent words even without whitespace. Percent-encoded punctuation
    // and ordinary Unicode path letters remain part of the link.
    const pattern = /(?:https?|ipfs):\/\/[^\s'"<>\u3001\u3002\uFF01\uFF0C\uFF1B\uFF1F]+/gi;
    let match;
    while ((match = pattern.exec(text))) {
      // A Markdown label and its destination can contain adjacent URLs.
      let url = match[0].split(/\]\(|\]\[/)[0], previous;
      do {
        previous = url;
        url = url.replace(/[.,;!?]+$/, "");
        [["(", ")"], ["[", "]"], ["{", "}"]].forEach(function (pair) {
          while (url.endsWith(pair[1]) && url.split(pair[1]).length > url.split(pair[0]).length) url = url.slice(0, -1);
        });
      } while (url !== previous);
      pattern.lastIndex = match.index + url.length;
      const href = safePayloadUrl(url);
      if (href) links.push({start: match.index, end: pattern.lastIndex, raw: url, href: href});
    }
    return links;
  }

  function appendLinkedTransactionText(container, value) {
    const text = String(value || ""), links = transactionTextUrlRanges(text);
    if (!links.length) { container.textContent = text; return; }
    let offset = 0;
    function appendText(fragment) {
      if (!fragment) return;
      container.appendChild(document.createTextNode(fragment));
    }
    links.forEach(function (link) {
      appendText(text.slice(offset, link.start));
      const anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.className = "isDirectLink portalPayloadLink";
      anchor.target = "_blank"; anchor.rel = "noopener noreferrer";
      anchor.textContent = link.raw;
      anchor.onclick = function (event) { event.stopPropagation(); };
      container.appendChild(anchor);
      offset = link.end;
    });
    appendText(text.slice(offset));
  }

  // Conservative BBCode subset for untrusted, immutable ledger text. It is
  // a presentation only: neither the source nor the wire format is rewritten.
  const bbTags = new Set(["b", "i", "u", "s", "quote", "code", "url", "img", "twt"]);
  function parseBBCode(value) {
    const source = String(value == null ? "" : value);
    if (source.length > 65536 || !/\[\/(?:b|i|u|s|quote|code|url|img|twt)\]/i.test(source)) return null;
    const nodes = [], stack = [{children: nodes}], pattern = /\[(\/?)([a-z]+)(?:=([^\[\]\r\n]*))?\]/gi;
    let cursor = 0, count = 0, match;
    while ((match = pattern.exec(source))) {
      const [token, closing, name, arg] = match, tag = name.toLowerCase();
      if (!bbTags.has(tag)) continue;
      if (++count > 512 || stack.length > 16) return null;
      const parent = stack[stack.length - 1];
      if (match.index > cursor) parent.children.push(source.slice(cursor, match.index));
      cursor = pattern.lastIndex;
      if (closing) {
        if (arg !== undefined || parent.tag !== tag) return null;
        parent.raw = source.slice(parent.start, cursor);
        stack.pop();
      } else {
        if (arg !== undefined && tag !== "url" && tag !== "quote") return null;
        const node = {tag, arg, children: [], start: match.index, raw: ""};
        parent.children.push(node);
        if (tag === "code") {
          // Everything in a code block is literal, including apparent tags.
          const end = /\[\/code\]/gi;
          end.lastIndex = cursor;
          const close = end.exec(source);
          if (!close) return null;
          node.children.push(source.slice(cursor, close.index));
          cursor = pattern.lastIndex = end.lastIndex;
          node.raw = source.slice(node.start, cursor);
        } else stack.push(node);
      }
    }
    if (!count || stack.length !== 1) return null;
    if (cursor < source.length) nodes.push(source.slice(cursor));
    return nodes;
  }

  function appendBBCode(container, nodes) {
    const formats = {b: "strong", i: "em", u: "u", s: "s", quote: "span", code: "code"};
    function literal(parent, value) { parent.appendChild(document.createTextNode(value)); }
    function plain(parent, value) {
      const span = document.createElement("span");
      appendLinkedTransactionText(span, value);
      parent.appendChild(span);
    }
    function anchor(parent, href, label) {
      const a = document.createElement("a");
      a.href = href;
      a.className = "isDirectLink portalPayloadLink";
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = label;
      a.onclick = function (event) { event.stopPropagation(); };
      parent.appendChild(a);
    }
    function draw(parent, items) {
      for (const item of items) {
        if (typeof item === "string") { plain(parent, item); continue; }
        const tag = item.tag;
        if (tag === "url" || tag === "img" || tag === "twt") {
          // No nested active links, remote scripts, frames or automatic image
          // fetches. Unsafe and unsupported forms stay literal.
          if (!item.children.every(child => typeof child === "string")) { literal(parent, item.raw); continue; }
          const content = item.children.join("");
          const arg = item.arg === undefined ? content : item.arg.replace(/^(["'])(.*)\1$/, "$2");
          if (tag === "twt") {
            const id = /^(\d{1,20})(?:\?[^\s\[\]]*)?$/.exec(content.trim());
            if (id) anchor(parent, "https://x.com/i/status/" + id[1], "X post " + id[1]);
            else literal(parent, item.raw);
          } else {
            const href = safePayloadUrl(arg);
            if (!href) literal(parent, item.raw);
            else anchor(parent, href, tag === "img" ? "Image: " + content : content || arg);
          }
          continue;
        }
        const el = document.createElement(formats[tag]);
        if (tag === "quote") {
          el.className = "portalBBQuote";
          if (item.arg !== undefined) literal(el, item.arg.replace(/^(["'])(.*)\1$/, "$2") + ": ");
        }
        if (tag === "code") literal(el, item.children.join(""));
        else draw(el, item.children);
        parent.appendChild(el);
      }
    }
    draw(container, nodes);
  }

  function appendLedgerMarkupText(container, value) {
    const nodes = parseBBCode(value);
    if (nodes) appendBBCode(container, nodes);
    else appendLinkedTransactionText(container, value);
  }

  window.CHISEL_BUNDLE = {currencyForKey, parse:parseBundle, serialize:serializeBundle, safePayloadUrl, setIpfsGateway, transactionTextUrlRanges, appendLinkedTransactionText, parseBBCode, appendBBCode, appendLedgerMarkupText};
(async function(){
            if(document.body.dataset.mode!=="portal")return;
            // This quick preview omits network metadata; scoped homes wait for
            // the shared canonical row filter rather than flashing mixed chains.
            if(new URLSearchParams(window.location?.search || "").has("ecosystem"))return;
            const list=document.getElementById("portalTransactionList");
            let rows=[];
            try {
              const saved=JSON.parse(localStorage.getItem("chisel.portal.recentDisplay.v1")||"[]");
              if(Array.isArray(saved))rows=saved.slice(0,20).filter(r=>r&&/^[a-z0-9]+:[a-f0-9]{64}$/i.test(r.key)&&r.summary).map(r=>{
                const s=r.summary;
                const yaml=[s.originalText,s.opReturnText,s.cleanText,s.title].find(t=>typeof t==="string"&&/(?:^|[\r\n])[ \t]*---(?=[ \t\r\n]|$)/.test(t));
                return {key:r.key,title:yaml||String(s.title||s.cleanText||"Transaction").slice(0,120),time:Number(s.blockTime||0)};
              });
            }catch(_){}
            if(!rows.length){
              const initial=list.firstChild;
              try {
                const response=await fetch("bundled.yaml?rev=20261129-v2959", {cache:"no-cache"});
                if(!response.ok)return;
                rows=parseBundle(await response.text()).map(r=>({key:r.coin+":"+r.txid,title:r.yaml??r.title??"Transaction",time:r.time,bundle:r}));
              }catch(_){return;}
              if(!Array.isArray(rows)||list.firstChild!==initial||document.body.dataset.mode!=="portal")return;
            }
            rows=rows.filter(r=>r&&/^[a-z0-9]+:[a-f0-9]{64}$/i.test(r.key)&&typeof r.title==="string");
            if(!rows.length)return;
            const preview=document.createElement("div");
            preview.setAttribute("data-portal-boot-preview","");
            preview.bundleRows=rows.map(r=>r.bundle||{coin:currencyForKey(r.key),txid:r.key.split(":")[1],time:r.time,...(/[\r\n]/.test(r.title)?{yaml:r.title}:{title:r.title})});
            rows.forEach(r=>{
              const line=document.createElement("div");
              line.style.cssText="padding:9px 8px;border-bottom:1px solid #384555;overflow-wrap:anywhere";
              const label=document.createElement("strong");
              const source=r.key.split(":")[0];
              label.textContent=(currencyForKey(r.key)||source).toUpperCase();
              line.appendChild(label);
              const multiline=typeof r.bundle?.yaml==="string"||/[\r\n]/.test(r.title);
              const title=document.createElement(multiline?"pre":"span");
              if(multiline){title.className="portalYamlPre";title.dataset.format="yaml";}
              if (multiline) appendLinkedTransactionText(title,r.title);
              else appendLedgerMarkupText(title,"  "+r.title);
              line.appendChild(title);
              const meta=document.createElement("div");meta.style.cssText="font-size:11px;opacity:.8";
              meta.textContent=(r.time&&Number.isFinite(r.time)&&r.time<253402300799?new Date(r.time*1000).toISOString().slice(0,16).replace("T"," ")+" · ":"")+r.key.split(":")[1].slice(0,16)+"…";
              line.appendChild(meta);preview.appendChild(line);
            });
            list.replaceChildren(preview);
            document.getElementById("portalExplorerCount").textContent=rows.length+" saved summaries · refreshing";
          })();
})();
