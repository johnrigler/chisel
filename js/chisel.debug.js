/* Local diagnostics: sanitized errors and endpoint routes, never request bodies or key material. */
(function () {
  "use strict";
  const MAX=1000, MAX_CHARS=1000000, KEY="chisel.debug.events.v1";
  let events=[];
  try { const saved=JSON.parse(sessionStorage.getItem(KEY)||"[]"); if(Array.isArray(saved)) events=saved.slice(-MAX); } catch (_) {}
  const sensitive=/\b(?:(?:0x)?[0-9a-fA-F]{64,}|[1-9A-HJ-NP-Za-km-z]{51,}|(?:[1-9A-HJ-NP-Za-km-z]{26,35})|(?:0x[0-9a-fA-F]{40})|(?:(?:bc|tb|bcrt|ltc|tltc|dgb)1[ac-hj-np-z02-9]{11,87}))\b/g;
  function redact(value) {
    return String(value).replace(/\b(?:Bearer|Basic)\s+[A-Za-z0-9+\/_=.:-]+/gi,"[credentials]")
      .replace(/["']?\b(?:wif|sender[ _-]?wif|private[ _-]?key|seed|mnemonic|authorization|password|api[ _-]?key|token|secret)\b["']?\s*[:=]\s*(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^\r\n,;}]+)/gi,"[secret]")
      .replace(sensitive,"[redacted]");
  }
  function endpoint(value) {
    if (!value) return null;
    try {
      const url=new URL(String(value),location.href);
      if (!/^https?:$/.test(url.protocol)) return null;
      return {origin:url.origin,hostname:url.hostname,port:url.port || (url.protocol === "https:" ? "443" : "80"),
        protocol:url.protocol,path:redact(url.pathname).slice(0,240)};
    } catch (_) { return null; }
  }
  function clean(value, limit=2000) {
    const text=String(value == null ? "" : value)
      .replace(/https?:\/\/[^\s"'<>]+/gi,function (raw) {
        const info=endpoint(raw);
        return info ? info.origin+info.path : "[url]";
      }).replace(/file:\/\/[^\s"'<>]+/gi,raw=>"[file]/"+raw.split("/").pop().split(/[?#]/)[0]);
    return redact(text).slice(0,limit);
  }
  // Re-sanitize retained events as well as newly captured messages.
  function sanitizeRetained(value) {
    if (typeof value === "string") return clean(value, 6000);
    if (Array.isArray(value)) return value.map(sanitizeRetained);
    if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,sanitizeRetained(item)]));
    return value;
  }
  events = events.map(sanitizeRetained);
  function errorInfo(value) {
    return {name:clean(value && value.name || "Error",120),stack:clean(value && value.stack || "",6000),
      cause:clean(value && value.cause && (value.cause.message || value.cause) || "")};
  }
  function save() {
    try {
      let json=JSON.stringify(events);
      while (events.length && json.length>MAX_CHARS) { events.shift(); json=JSON.stringify(events); }
      sessionStorage.setItem(KEY,json);
    } catch (_) {}
  }
  // Portal telemetry is intentionally restricted to fixed event names and numbers.
  // Request metrics may include a sanitized route and fixed caller label. Never query values, bodies or signing data.
  const metricFields = Object.freeze({
    "portal.render":["page","pages","size","loaded","filtered","shown","firstBlock","lastBlock","durationMs"],
    "portal.request":["status","durationMs","failed"],
    "portal.data":["catalog","bytes","readMs","parseMs"],
    "portal.cache":["offline"],
    "portal.thumbnail":["hit","generated","unavailable","failed"]
  });
  let saveTimer = null, panelTimer = null;
  function scheduleSave() {
    if (saveTimer !== null) return;
    saveTimer = setTimeout(function () { saveTimer = null; save(); }, 500);
  }
  function refreshPanel() {
    if (panelTimer !== null) return;
    panelTimer = setTimeout(function () {
      panelTimer = null;
      const panel = document.getElementById("portalDiagnosticTrace");
      if (!panel || !panel.open) return;
      const rows = events.filter(e => Object.prototype.hasOwnProperty.call(metricFields,e.type));
      const errors = events.filter(e => e.level === "error").length;
      const warnings = events.filter(e => e.level === "warn").length;
      const data = rows.filter(e => e.type === "portal.data").map(e => e.metrics || {});
      const sum = (items, key) => items.reduce((n, item) => n + (item[key] || 0), 0);
      const catalogs = data.filter(e => e.catalog === 1), records = data.filter(e => e.catalog === 0);
      panel.querySelector("pre").textContent = events.length + " events · " + errors + " errors · " + warnings + " warnings\n" +
        "Downloaded decoded JSON (trace window): catalogs " + sum(catalogs,"bytes").toLocaleString() + " B / " + catalogs.length + " reads; transactions " + sum(records,"bytes").toLocaleString() + " B / " + records.length + " reads\n" +
        "JSON read time (sum, may overlap): " + sum(data,"readMs") + " ms; parse " + sum(data,"parseMs") + " ms\n" +
        rows.slice(-30).map(e => e.at.slice(11,19) + " " + e.type + " " + e.detail).join("\n");
    }, 250);
  }

  // Explicit opt-in. Only fixed categories and counts leave the browser.
  const REPORT_KEY = "chisel.diagnostics.share.v1";
  const REPORT_CODES = new Set(["javascript.error","javascript.rejection","javascript.load","resource.load","portal.request","fileproxy.request","portal.config","portal.native","portal.status","other"]);
  const REPORT_PROVIDERS = {"rigler.org":"fileproxy","api.microvisionchain.com":"mvc","api.whatsonchain.com":"bsv","mempool.space":"mempool","blockstream.info":"blockstream","litecoinspace.org":"litecoin","api.etherscan.io":"etherscan","api.blockchair.com":"blockchair"};
  let reportEnabled=false, reportBase="", reportBusy=false, reportCounts=new Map();
  function reportDestination() {
    const portal=window.CHISEL_PORTAL?.state;
    const value=document.getElementById("portalFileProxyUrl")?.value || portal?.config?.fileProxyUrl || "https://rigler.org/fileproxy";
    try {
      const url=new URL(value,location.href);
      if(url.username||url.password||url.search||url.hash||!/^https?:$/.test(url.protocol))return "";
      return url.href.replace(/\/+$/,"");
    }catch(_){return "";}
  }
  function reportQueue(entry) {
    if(!reportEnabled || !(entry.level==="error" || entry.metrics?.failed))return;
    if(entry.endpoint?.path?.endsWith("/v1/chisel-diagnostics"))return;
    const base=reportDestination(); if(!base)return;
    if(base!==reportBase){reportCounts.clear();reportBase=base;}
    const code=REPORT_CODES.has(entry.type)?entry.type:"other";
    const provider=Object.prototype.hasOwnProperty.call(REPORT_PROVIDERS,entry.endpoint?.hostname)?REPORT_PROVIDERS[entry.endpoint.hostname]:"other";
    const n=entry.httpStatus ?? entry.metrics?.status ?? 0;
    const status=Number.isInteger(n)&&n>=400&&n<=599?n:0;
    const key=[code,provider,status].join("|");
    if(!reportCounts.has(key)&&reportCounts.size>=64)return;
    reportCounts.set(key,Math.min(100,(reportCounts.get(key)||0)+1));
  }
  function reportStatus(message) {
    const node=document.getElementById("chiselErrorReportStatus");
    if(node)node.textContent=message;
  }
  async function flushReports() {
    const base=reportDestination(), portal=window.CHISEL_PORTAL?.state;
    if(base!==reportBase){reportCounts.clear();reportBase=base;}
    if(!reportEnabled||reportBusy||!base||portal?.fileProxyAvailable!==true||!reportCounts.size)return;
    const release=window.CHISEL_RELEASE?.version;
    if(!/^\d{1,3}\.\d{1,3}\.\d{1,4}$/.test(release||""))return;
    const batch=Array.from(reportCounts).slice(0,32);
    batch.forEach(([key])=>reportCounts.delete(key));
    reportBusy=true;
    const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),5000);
    try {
      const events=batch.map(([key,count])=>{const [code,provider,status]=key.split("|");return {code,provider,status:Number(status),count};});
      const response=await fetch(base+"/v1/chisel-diagnostics",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"omit",cache:"no-store",signal:controller.signal,body:JSON.stringify({release,events})});
      if(!response.ok)throw Error("Diagnostic journal unavailable");
      reportStatus("Error counts delivered to FileProxy.");
    }catch(_){
      if(reportEnabled&&reportBase===base)batch.forEach(([key,count])=>{if(reportCounts.has(key)||reportCounts.size<64)reportCounts.set(key,Math.min(100,(reportCounts.get(key)||0)+count));});
      if(reportEnabled)reportStatus("Error journal unavailable; retrying while this tab is open.");
    }finally{clearTimeout(timer);reportBusy=false;}
  }
  function metric(type, values, context) {
    try {
      if (!Object.prototype.hasOwnProperty.call(metricFields,type)) return;
      const metrics = {};
      for (const field of metricFields[type]) {
        const value = values && values[field];
        if (typeof value === "number" && Number.isFinite(value) && value >= 0) metrics[field] = Math.round(value);
      }
      const detail = Object.entries(metrics).map(([key,value]) => key+"="+value).join(" ");
      const level = metrics.failed ? "warn" : "info";
      const entry = {at:new Date().toISOString(),type,detail,level,metrics};
      if (type === "portal.request" && context && (metrics.failed || metrics.status >= 400)) {
        if (context.endpoint) entry.endpoint = endpoint(context.endpoint);
        if (context.method) entry.method = clean(context.method,12);
        if (context.caller) entry.caller = clean(context.caller,60);
      }
      events.push(entry); if (events.length > MAX) events.shift();
      reportQueue(entry); scheduleSave(); refreshPanel();
    } catch (_) { /* Diagnostics must not interrupt portal operations. */ }
  }
  window.addEventListener("pagehide", save);
  function record(type, detail, context) {
    const entry={at:new Date().toISOString(),type:clean(type),detail:clean(detail)};
    const info=context || {};
    if (info.level) entry.level=clean(info.level,20);
    if (info.method) entry.method=clean(info.method,12);
    if (info.endpoint) entry.endpoint=endpoint(info.endpoint);
    if (info.coin) entry.coin=clean(info.coin,40);
    if (info.resourceTag) entry.resourceTag=clean(info.resourceTag,20);
    if (Number.isFinite(info.httpStatus)) entry.httpStatus=info.httpStatus;
    if (Number.isFinite(info.durationMs)) entry.durationMs=Math.max(0,Math.round(info.durationMs));
    if (info.error) entry.error=errorInfo(info.error);
    events.push(entry); if(events.length>MAX) events.shift();
    reportQueue(entry); scheduleSave(); refreshPanel();
    return entry;
  }
  function recordError(type, error, context) {
    return record(type,error && error.message || String(error),Object.assign({},context,{level:"error",error:error}));
  }
  function overflow() {
    const w=document.documentElement.clientWidth;
    const found=[];
    document.querySelectorAll("body *").forEach(function(el) {
      if(found.length>=35) return;
      if(el.closest("script,style,svg,dialog:not([open])")) return;
      const r=el.getBoundingClientRect(), cs=getComputedStyle(el);
      if(cs.display==="none" || cs.visibility==="hidden" || !r.width || !r.height) return;
      if(r.right>w+2 || r.left < -2) {
        const id=el.id?"#"+el.id:"";
        const cls=typeof el.className==="string"?el.className.trim().split(/\s+/).slice(0,2).join("."):"";
        found.push({element:el.tagName.toLowerCase()+id+(cls?"."+cls:""),left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width)});
      }
    });
    return {viewportWidth:w,documentWidth:document.documentElement.scrollWidth,offenders:found};
  }
  function scripts() {
    return Array.from(document.scripts).filter(s=>s.src).map(s=>{
      const u=new URL(s.src,location.href);
      const entry=performance.getEntriesByName(s.src).slice(-1)[0];
      return {file:u.pathname.split("/").pop(),rev:u.searchParams.get("rev")||null,
        loaded:!!entry,bytes:entry && typeof entry.transferSize==="number"?entry.transferSize:null};
    });
  }
  function snapshot() {
    const coin=document.getElementById("headerCurrency");
    const mode=document.body && document.body.dataset.mode || "unknown";
    const v=document.getElementById("version");
    const balance=document.getElementById("headerIdentityBalance");
    const identity=document.getElementById("headerIdentityName");
    const portal=window.CHISEL_PORTAL && window.CHISEL_PORTAL.state || {};
    const proxy=document.getElementById("portalFileProxyUrl");
    const staticSource=document.getElementById("portalStaticDataUrl");
    const staticConfig=portal.config && portal.config.staticDataSources || [];
    const configured=portal.config && portal.config.fileProxyUrl || "https://rigler.org/fileproxy";
    const status=document.getElementById("portalStatus");
    const health=document.getElementById("portalFileProxyHealth");
    return {
      schema:"chisel-debug-v4",exportedAt:new Date().toISOString(),release:window.CHISEL_RELEASE && window.CHISEL_RELEASE.version || "unknown",
      version:clean(v && v.textContent),mode:clean(mode),selectedCurrency:coin?clean(coin.value):null,
      identityLabel:identity?clean(identity.textContent).replace(/\b[A-Za-z0-9]{15,}\b/g,"[account]"):null,
      balanceState:balance ? (/\d/.test(balance.textContent)?"populated":(/unavailable/i.test(balance.textContent)?"unavailable":(/not loaded/i.test(balance.textContent)?"not-loaded":"pending"))) : "unavailable",
      fileProxy:{configured:endpoint(configured),entered:endpoint(proxy && proxy.value),
        effective:endpoint(proxy && proxy.value || configured),available:typeof portal.fileProxyAvailable === "boolean" ? portal.fileProxyAvailable : null,
        health:clean(health && health.textContent),pageProtocol:location.protocol || new URL(location.href).protocol},
      staticData:{configured:(Array.isArray(staticConfig) ? staticConfig : [staticConfig]).map(endpoint),entered:endpoint(staticSource && staticSource.value)},
      portal:{status:clean(status && status.textContent),coin:clean(portal.currentIndex && portal.currentIndex.coin),
        accountCoin:clean(portal.personalAccount && portal.personalAccount.coin),rows:Array.isArray(portal.portalRows) ? portal.portalRows.length : 0,
        publications:(portal.portalRows || []).filter(row=>row.publication).slice(0,20).map(row=>({coin:clean(row.publication.coin),
          ledgerState:clean(row.publication.ledgerState),error:clean(row.publication.error),seenAt:row.publication.seenAt || null}))},
      environment:{userAgent:navigator.userAgent,screen:{width:screen.width,height:screen.height},viewport:{width:innerWidth,height:innerHeight,devicePixelRatio:devicePixelRatio}},
      share:window.CHISEL_SHARE_DIAGNOSTICS && typeof window.CHISEL_SHARE_DIAGNOSTICS.snapshot === "function" ? window.CHISEL_SHARE_DIAGNOSTICS.snapshot() : null,
      pwa:window.CHISEL_PWA_DIAGNOSTICS && typeof window.CHISEL_PWA_DIAGNOSTICS.snapshot === "function" ? window.CHISEL_PWA_DIAGNOSTICS.snapshot() : null,
      assetManifest:scripts(),viewportMeta:document.querySelector('meta[name="viewport"]')?.content||null,
      historyNote:"events may span multiple reloads in this browser tab; use boot timestamps to separate sessions",
      layout:overflow(),events:events.slice(),
      network:window.CHISEL_NETWORK_DIAGNOSTICS?.snapshot() || null
    };
  }
  function download() {
    record("diagnostics","User exported debug JSON");
    save();
    const data=JSON.stringify(snapshot(),null,2);
    const url=URL.createObjectURL(new Blob([data],{type:"application/json"}));
    const a=document.createElement("a");
    a.href=url;a.download="chisel-debug-"+new Date().toISOString().replace(/[:.]/g,"-")+".json";
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  window.CHISEL_DIAGNOSTICS={record:record,metric:metric,error:recordError,clean:clean,endpoint:endpoint,snapshot:snapshot,download:download,clear:function(){events=[];window.CHISEL_NETWORK_DIAGNOSTICS?.clear();try{sessionStorage.removeItem(KEY)}catch(_){};try{if(window.CHISEL_SHARE_DIAGNOSTICS&&typeof window.CHISEL_SHARE_DIAGNOSTICS.clear==="function")window.CHISEL_SHARE_DIAGNOSTICS.clear()}catch(_){}}};
  window.addEventListener("error",function(e){
    const target=e.target, tag=String(target && target.tagName || "").toUpperCase();
    // Resource error events have no runtime message, filename or stack.
    // Keep the failed target instead of inventing an unknown script error.
    if (/^(SCRIPT|LINK|IMG|VIDEO|AUDIO|SOURCE|TRACK|IFRAME|OBJECT|EMBED|INPUT)$/.test(tag) && !e.message && !e.error) {
      const url=target.currentSrc || target.src || target.href || "";
      const critical=tag === "SCRIPT" || (tag === "LINK" && /\bstylesheet\b/i.test(target.rel || ""));
      record(tag === "SCRIPT" ? "javascript.load" : "resource.load",tag+" failed to load",{
        level:critical ? "error" : "warn",endpoint:url,resourceTag:tag
      });
      return;
    }
    const file=e.filename?e.filename.split("/").pop().split("?")[0]:"unknown";
    recordError("javascript.error",e.error || e.message || "Runtime error; browser provided no source details",{endpoint:e.filename});
    record("javascript.location",file+":"+(e.lineno||0)+":"+(e.colno||0));
  },true);
  window.addEventListener("unhandledrejection",function(e){recordError("javascript.rejection",e.reason || "promise rejected");});
  document.addEventListener("DOMContentLoaded",function(){
    const share=document.getElementById("chiselShareErrorCounts");
    if(share){
      try{reportEnabled=localStorage.getItem(REPORT_KEY)==="yes";}catch(_){}
      share.checked=reportEnabled;
      reportStatus(reportEnabled?"Sharing enabled; no errors sent yet.":"Sharing disabled.");
      share.addEventListener("change",()=>{reportEnabled=share.checked;if(!reportEnabled)reportCounts.clear();try{localStorage.setItem(REPORT_KEY,reportEnabled?"yes":"no");}catch(_){}reportStatus(reportEnabled?"Sharing enabled.":"Sharing disabled.");});
      setInterval(flushReports,30000);
    }
    const panel=document.getElementById("portalDiagnosticTrace");
    if(panel) panel.addEventListener("toggle",refreshPanel);
    const button=document.getElementById("downloadDebugJson");
    if(button) button.addEventListener("click",download);
    const clear=document.getElementById("clearDebugJson");
    if(clear) clear.addEventListener("click",function(){window.CHISEL_DIAGNOSTICS.clear();record("diagnostics","Log cleared");});
    const currency=document.getElementById("headerCurrency");
    if(currency) currency.addEventListener("change",function(){record("currency.change",currency.value);});
    document.querySelectorAll("[data-mode-target]").forEach(function(btn){btn.addEventListener("click",function(){record("navigation",btn.dataset.modeTarget);});});
    record("boot","Diagnostics initialized");
  });
})();
