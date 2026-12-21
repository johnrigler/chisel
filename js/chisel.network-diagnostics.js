/* Browser-only, bounded diagnostics. No request bodies, headers, query values or response bodies. */
(function (root) {
  "use strict";
  if (root.CHISEL_NETWORK_DIAGNOSTICS) return;
  const diag = root.CHISEL_DIAGNOSTICS;
  const failures = [], messages = [], counters = Object.create(null), cooldowns = new Map();
  const allowedSegments = new Set(["api","v1","v2","v3","testnet","testnet4","main","mainnet","address","addresses","tx","txs","transactions","block","blocks","chain","info","hash","height","raw","fileproxy","ping","evm-local-catalog","tx-index","find-assets","open-api-mvc","rpc","utxo","utxos","balance","history","status","mempool","txindex"]);
  const ledgerHosts = new Set(["mempool.space","blockstream.info","litecoinspace.org"]);
  const levels = ["log","info","warn","error","debug"];
  const counts = Object.create(null);
  function addBounded(array, value, limit) { array.push(value); if (array.length > limit) array.shift(); }
  function describe(input, init) {
    try {
      const url = new URL(typeof input === "string" || input instanceof URL ? input : input.url, root.location.href);
      if (!/^https?:$/.test(url.protocol)) return null;
      const method = String(init?.method || input?.method || "GET").toUpperCase();
      const path = url.pathname.split("/").map(s => !s || allowedSegments.has(s) ? s : "[segment]").join("/").slice(0,240);
      return { origin:url.origin, host:url.hostname, path, method:/^[A-Z]{1,12}$/.test(method)?method:"OTHER" };
    } catch (_) { return null; }
  }
  function tally(route, kind, status, durationMs) {
    if (!route) return;
    const key = route.origin;
    if (!counters[key] && Object.keys(counters).length >= 64) return;
    const c = counters[key] || (counters[key] = {success:0,httpError:0,networkError:0,aborted:0,backoff:0});
    c[kind]++;
    if (kind !== "success" && kind !== "aborted") {
      addBounded(failures,{at:new Date().toISOString(),origin:route.origin,path:route.path,method:route.method,
        kind,status:status || null,durationMs:Math.max(0,Math.round(durationMs))},100);
    }
  }
  function cooldownKey(route) { return "chisel.network.backoff.v1:"+route.origin; }
  function sharedUntil(route) {
    try { return Number(root.localStorage.getItem(cooldownKey(route))) || 0; } catch (_) { return 0; }
  }
  function cooldownUntil(route) {
    return Math.max(cooldowns.get(route.origin)?.until || 0,sharedUntil(route));
  }
  function retryAfterSeconds(input) {
    const route=describe(input);
    return route && ledgerHosts.has(route.host) ? Math.max(0,Math.ceil((cooldownUntil(route)-Date.now())/1000)) : 0;
  }
  function pause(route, response) {
    const prior = cooldowns.get(route.origin);
    const strikes = Math.min(6,(prior?.strikes || 0)+1);
    let retry = 0;
    try {
      const header = response?.headers?.get("Retry-After");
      if (header) retry = /^\d+$/.test(header) ? Number(header)*1000 : Date.parse(header)-Date.now();
    } catch (_) {}
    const until = Date.now()+Math.max(30000*Math.pow(2,strikes-1),Number.isFinite(retry)?retry:0);
    cooldowns.set(route.origin,{strikes,until});
    try { root.localStorage.setItem(cooldownKey(route),String(Math.max(until,sharedUntil(route)))); } catch (_) {}
    // Unlike the in-memory network counters, this safe event survives a
    // reload in the Debug JSON and identifies the original cooldown cause.
    try {
      diag?.record("network.cooldown",route.host+" "+(response?"HTTP "+response.status:"network failure")+"; retry in "+retryAfterSeconds(route.origin)+"s",
        {level:"warn",method:"GET",httpStatus:response?.status});
    } catch (_) {}
  }
  const nativeFetch = root.fetch;
  if (typeof nativeFetch === "function") root.fetch = async function (input, init) {
    const route = describe(input,init);
    const limited = route && route.method === "GET" && ledgerHosts.has(route.host);
    const start = Date.now();
    if (limited && cooldownUntil(route) > start) {
      tally(route,"backoff",0,0);
      throw new Error("Ledger provider cooling down after a failed request ("+route.host+"; retry in "+retryAfterSeconds(route.origin)+"s)");
    }
    try {
      const response = await nativeFetch.apply(this,arguments);
      if (response.status >= 400) {
        tally(route,"httpError",response.status,Date.now()-start);
        if (limited && (response.status === 429 || response.status >= 500)) pause(route,response);
      } else {
        tally(route,"success",response.status,Date.now()-start);
        if (limited && response.ok) cooldowns.delete(route.origin);
      }
      return response;
    } catch (error) {
      const aborted = error?.name === "AbortError" || init?.signal?.aborted || input?.signal?.aborted;
      tally(route,aborted?"aborted":"networkError",0,Date.now()-start);
      // CORS-blocked 429/502 responses are indistinguishable from network failures.
      if (limited && !aborted) pause(route,null);
      throw error;
    }
  };
  // Console text is held in memory only, never included in automatic diagnostic JSON.
  // Arbitrary objects, errors, and non-string arguments are deliberately not serialized.
  for (const level of levels) {
    const original = root.console?.[level];
    if (typeof original !== "function") continue;
    root.console[level] = function (...args) {
      try {
        counts[level]=(counts[level]||0)+1;
        const text=args.slice(0,8).map(arg=>typeof arg==="string" ? diag.clean(arg,500) : "[non-text omitted]").join(" ");
        addBounded(messages,{at:new Date().toISOString(),level,text},500);
      } catch (_) {}
      return original.apply(this,args);
    };
  }
  function consoleText() {
    return messages.map(m=>m.at+" "+m.level.toUpperCase()+" "+m.text).join("\n");
  }
  function announce(text) {
    const el=document.getElementById("consoleExportStatus");
    if (el) el.textContent=text;
  }
  function download() {
    const url=URL.createObjectURL(new Blob([consoleText()],{type:"text/plain;charset=utf-8"}));
    const a=document.createElement("a");
    a.href=url; a.download="chisel-console-"+new Date().toISOString().replace(/[:.]/g,"-")+".log";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
    announce("Console log downloaded. Review before sharing; redaction is not exhaustive.");
  }
  async function copy() {
    try { await root.navigator.clipboard.writeText(consoleText()); announce("Copied. Review before sharing; redaction is not exhaustive."); }
    catch (_) { announce("Clipboard unavailable; use Download Console Log."); }
  }
  function clear() {
    failures.length=0; messages.length=0;
    for (const k of Object.keys(counters)) delete counters[k];
    for (const k of Object.keys(counts)) delete counts[k];
  }
  // Web Locks coordinate scheduled background jobs, not user-triggered requests or sends.
  function background(name,work) {
    if (document.hidden) return Promise.resolve();
    const locks=root.navigator?.locks;
    if (!locks || typeof locks.request!=="function") return Promise.resolve().then(work);
    return locks.request("chisel.portal.background."+name,{ifAvailable:true},lock=>lock ? work() : undefined);
  }
  root.CHISEL_NETWORK_DIAGNOSTICS=Object.freeze({
    snapshot:()=>({byOrigin:JSON.parse(JSON.stringify(counters)),recentFailures:failures.slice(),consoleCounts:{...counts}}),
    clear, background, retryAfterSeconds
  });
  document.addEventListener("DOMContentLoaded",()=>{
    document.getElementById("copyConsoleLog")?.addEventListener("click",copy);
    document.getElementById("downloadConsoleLog")?.addEventListener("click",download);
    document.getElementById("clearConsoleLog")?.addEventListener("click",()=>{messages.length=0; for(const k of Object.keys(counts))delete counts[k]; announce("Console log cleared.");});
  });
})(window);
