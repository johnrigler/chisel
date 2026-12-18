(function (root) {
  "use strict";
  const TXID = /^[0-9a-f]{64}$/;
  const COINS = ["bsv", "mvc"];
  const RASTER = /^image\/(?:jpeg|png|gif|webp|avif|bmp|x-icon)$/i;
  const MAX_RAW = 64 * 1024 * 1024;
  const safePath = path => typeof path === "string" &&
    /^[a-zA-Z0-9_./-]+$/.test(path) && path.split("/").every(part => part && part !== "." && part !== "..");
  function rawUrl(path, coin, id, base) {
    return safePath(path) && path.startsWith("transactions/" + coin + "/") &&
      [".json", ".tx"].some(ext => path.endsWith("/" + id + ext)) ? new URL(path, base).href : "";
  }
  function assetUrl(path, coin, base) {
    return safePath(path) && path.startsWith("assets/" + coin + "/") &&
      /\.(?:jpg|jpeg|png|gif|webp|avif|bmp|ico)$/i.test(path) ? new URL(path, base).href : "";
  }
  function imageCandidate(file) {
    return file && !file.encrypted && file.complete === true && RASTER.test(file.mime || "") &&
      Number.isSafeInteger(file.bytes) && file.bytes > 0 && file.bytes <= 32 * 1024 * 1024;
  }
  function catalogRows(records, selected, base) {
    const rows = [], unknown = {bsv:0,mvc:0};
    for (const item of records) {
      const s = item.summary || {}, coin = String(item.coin || s.coin || "").toLowerCase();
      const id = String(item.txid || "");
      if (!COINS.includes(coin) || (selected !== "all" && coin !== selected) || !TXID.test(id)) continue;
      const url = rawUrl(item.rawPath, coin, id, base);
      const asset = assetUrl(s.imageAssetPath, coin, base);
      const files = Array.isArray(s.files) ? s.files : null;
      const decode = Boolean(url && files && files.some(imageCandidate));
      if (!asset && !files) unknown[coin]++;
      if (asset || decode) rows.push({id, coin, urls:asset ? [asset] : [], rawUrl:url, decode,
        block:Number.isSafeInteger(s.blockHeight) ? s.blockHeight : null,
        stamp:Number(s.blockTime) || 0});
    }
    return {rows, unknown};
  }
  function mergeRows(catalog, inventories, manifest, proxy, year, selected) {
    const map = new Map();
    const add = row => {
      const key = row.coin + ":" + row.id;
      const old = map.get(key);
      if (!old) map.set(key,row);
      else {
        old.urls = [...new Set([...old.urls, ...row.urls])];
        old.rawUrl ||= row.rawUrl;
        old.decode ||= row.decode;
        old.stamp ||= row.stamp;
        old.block ??= row.block;
      }
    };
    for (const row of catalog) add({...row, urls:[...row.urls]});
    if (selected !== "mvc") {
      for (const [inventory,live] of inventories) {
        if (!inventory || inventory.schema !== "chisel-bsv-thumbnails-v1" ||
            String(inventory.year) !== year || !Array.isArray(inventory.txids)) continue;
        for (const id of inventory.txids) {
          if (!TXID.test(id)) continue;
          const url = live ? proxy + "/v1/bsv-thumbnail?year=" + year + "&txid=" + id :
            new URL("thumbnails/bsv/" + id.slice(0,2) + "/" + id + ".png",manifest).href;
          add({id,coin:"bsv",urls:[url],rawUrl:rawUrl(inventory.rawPaths?.[id],"bsv",id,manifest),decode:false,block:null,stamp:0});
        }
      }
    }
    return [...map.values()].sort((a,b)=>b.stamp-a.stamp || a.coin.localeCompare(b.coin) ||
      (b.block ?? -1)-(a.block ?? -1) || a.id.localeCompare(b.id));
  }
  async function readJson(url, timeout=15000, parent) {
    const controller=new AbortController();
    const abort=()=>controller.abort();
    if (parent?.aborted) abort();
    else parent?.addEventListener("abort",abort,{once:true});
    const timer=root.setTimeout(abort,timeout);
    try {
      const response = await root.fetch(url,{credentials:"omit",cache:"no-store",signal:controller.signal});
      if (!response.ok) throw Error("HTTP " + response.status);
      return await response.json();
    } finally {
      root.clearTimeout(timer);
      parent?.removeEventListener("abort",abort);
    }
  }
  async function readCatalog(manifest, selected, signal) {
    const meta = await readJson(manifest,15000,signal);
    if (!safePath(meta.defaultIndex)) throw Error("Invalid archive index");
    const index = await readJson(new URL(meta.defaultIndex,manifest),30000,signal);
    const records = Array.isArray(index) ? index : index.transactions;
    if (!Array.isArray(records)) throw Error("Invalid archive catalog");
    return {...catalogRows(records,selected,manifest), count:records.length};
  }
  async function decodePreview(row, signal) {
    const timeout = AbortSignal.timeout(20000);
    const response = await root.fetch(row.rawUrl,{credentials:"omit",cache:"no-cache",signal:AbortSignal.any ? AbortSignal.any([signal,timeout]) : signal});
    if (!response.ok) throw Error("HTTP " + response.status);
    if (Number(response.headers.get("content-length")) > MAX_RAW) throw Error("Record exceeds preview budget");
    const body = await response.arrayBuffer();
    if (body.byteLength > MAX_RAW) throw Error("Record exceeds preview budget");
    const raw = new URL(row.rawUrl).pathname.endsWith(".tx") ?
      await root.CHISEL_UTXO_WIRE.decodeTransaction(new Uint8Array(body),row.coin) :
      JSON.parse(new TextDecoder().decode(body));
    const id = String(raw.txid || raw.tx?.txid || "").toLowerCase();
    if (id !== row.id || (raw.coin && raw.coin !== row.coin)) throw Error("Archive identity mismatch");
    const file = root.CHISEL_TRANSFORM.thumbnailFile(raw,row.coin);
    if (!imageCandidate(file) || file.data.length !== file.bytes) throw Error("Complete image unavailable");
    return new Blob([file.data],{type:file.mime});
  }
  function recordUrl(row, base, year) {
    const target = new URL("index.html",base);
    target.searchParams.set("mode","portal");
    target.searchParams.set("coin",row.coin);
    target.searchParams.set("txid",row.id);
    target.searchParams.set("year",year);
    if (row.block !== null) target.searchParams.set("block",String(row.block));
    if (row.rawUrl) target.searchParams.set("data",row.rawUrl);
    return target.href;
  }
  // CSS pixels. Card heights include the single-line caption and its gap.
  const DENSITIES = [[84,64],[112,84],[150,112],[220,168],[320,240],[480,360]];
  const GRID_GAP=12, CAPTION_HEIGHT=22;
  function galleryLayout(width,height,density) {
    const [minWidth,preferredHeight]=DENSITIES[density];
    const columns=Math.max(1,Math.floor((width+GRID_GAP)/(minWidth+GRID_GAP)));
    const imageHeight=Math.max(48,Math.min(preferredHeight,Math.floor(height-CAPTION_HEIGHT)));
    const rowCount=Math.max(1,Math.floor((height+GRID_GAP)/(imageHeight+CAPTION_HEIGHT+GRID_GAP)));
    return {columns,imageHeight,pageSize:columns*rowCount};
  }
  function swipeDirection(dx,dy) {
    const x=Math.abs(dx), y=Math.abs(dy);
    if (x>=48 && x>=1.35*y) return dx<0?"larger":"smaller";
    if (y>=48 && y>=1.35*x) return dy<0?"previous":"next";
    return "";
  }
  root.CHISEL_GALLERY = Object.freeze({catalogRows,mergeRows,readCatalog,decodePreview,recordUrl,galleryLayout,swipeDirection});
  if (typeof document === "undefined") return;
  const $ = id => document.getElementById(id), gallery=$("gallery");
  let config={}, rows=[], page=0, viewGeneration=0, renderYear="", catalogController=null;
  let density=2, layout=null, pageSize=48;
  function updateLayout() {
    const rect=gallery.getBoundingClientRect();
    // Reserve the controls above the grid and the bottom body margin.
    const height=root.innerHeight-(rect.top+root.scrollY)-16;
    const next=galleryLayout(rect.width,height,density);
    if (layout && Object.keys(next).every(key=>next[key]===layout[key])) return false;
    // Keep the first previously displayed record somewhere on the new page.
    page=Math.floor(page*pageSize/next.pageSize);
    pageSize=next.pageSize;
    layout=next;
    gallery.style.setProperty("--gallery-columns",String(layout.columns));
    gallery.style.setProperty("--gallery-image-height",layout.imageHeight+"px");
    return true;
  }
  let observer=null, viewController=null, objectUrls=[], pending=[], active=0;
  function resetView() {
    viewGeneration++;
    observer?.disconnect();
    viewController?.abort();
    viewController = new AbortController();
    for (const url of objectUrls) URL.revokeObjectURL(url);
    objectUrls=[]; pending=[];
  }
  function pump() {
    while (active<4 && pending.length) {
      const {row,img,label,token,signal} = pending.shift();
      if (token!==viewGeneration || signal.aborted) continue;
      active++;
      decodePreview(row,signal).then(blob=>{
        if (token!==viewGeneration || signal.aborted) return;
        const url=URL.createObjectURL(blob);
        objectUrls.push(url); img.src=url;
        img.onerror=()=>{label.title="Preview could not be displayed";img.alt="Preview unavailable";};
      }).catch(()=>{
        if (token===viewGeneration && !signal.aborted) {img.alt="Preview unavailable";label.title="Archived image could not be decoded";}
      }).finally(()=>{active--;pump();});
    }
  }
  function render() {
    updateLayout();
    resetView();
    const token=viewGeneration, signal=viewController.signal;
    const count=Math.ceil(rows.length/pageSize);
    page=Math.max(0,Math.min(page,Math.max(0,count-1)));
    $("gallery").replaceChildren();
    const queue = new Map();
    observer = typeof IntersectionObserver==="function" ? new IntersectionObserver(entries=>{
      for (const entry of entries) {
        if (token!==viewGeneration || !entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const work=queue.get(entry.target);
        queue.delete(entry.target);
        if (work && token===viewGeneration) {pending.push(work);pump();}
      }
    },{rootMargin:"160px"}) : null;
    for (const row of rows.slice(page*pageSize,(page+1)*pageSize)) {
      const link=document.createElement("a"), img=document.createElement("img"), label=document.createElement("small");
      link.href=recordUrl(row,location.href,renderYear);
      img.loading="lazy";img.draggable=false;link.draggable=false;img.alt=row.coin.toUpperCase()+" preview "+row.id.slice(0,12);
      label.textContent=row.coin.toUpperCase()+" · "+(row.block===null?"":row.block+" · ")+row.id;
      label.title=label.textContent;
      let fallback=0, queued=false;
      const next = () => {
        if (token!==viewGeneration) return;
        if (fallback<row.urls.length) {img.src=row.urls[fallback++];return;}
        if (row.decode && !queued) {
          queued=true;
          const work={row,img,label,token,signal};
          if (observer) {queue.set(img,work);observer.observe(img);}
          else {pending.push(work);pump();}
        } else {img.alt="Preview unavailable";}
      };
      img.onerror=next;
      link.append(img,label);$("gallery").append(link);next();
    }
    $("page").textContent=count?"Page "+(page+1)+" of "+count+" · "+pageSize+"/page":"No pages";
    $("prev").disabled=page===0;$("next").disabled=page+1>=count;
    $("smaller").disabled=density===0;$("larger").disabled=density===DENSITIES.length-1;
  }
  function setCatalogBusy(value) {
    gallery.setAttribute("aria-busy",String(value));
    if (value) for (const id of ["prev","next","smaller","larger"]) $(id).disabled=true;
  }
  async function load() {
    catalogController?.abort();
    const controller=new AbortController();
    catalogController=controller;
    const signal=controller.signal,year=$("year").value;
    const manifest=new URL(config.archiveManifests[year],location.href),coin=$("coin").value;
    $("status").textContent="Please wait: loading "+year+" gallery…";
    setCatalogBusy(true);
    const proxy=String(config.fileProxyUrl||"").replace(/\/$/,"");
    const optional=(url,timeout)=>readJson(url,timeout,signal).catch(()=>null);
    const [catalog,published,live]=await Promise.all([
      readCatalog(manifest,coin,signal).catch(()=>null),
      coin!=="mvc"?optional(new URL("thumbnails/bsv/index.json",manifest),5000):null,
      coin!=="mvc"&&proxy?optional(proxy+"/v1/bsv-thumbnails?year="+year,5000):null
    ]);
    if (catalogController!==controller || signal.aborted) return;
    catalogController=null;
    setCatalogBusy(false);
    if (!catalog && !published && !live) {
      $("status").textContent="Gallery unavailable for "+year+"."+ (rows.length?" The previous selection is still shown.":" Try refreshing.");
      if (rows.length) {
        $("prev").disabled=page===0;$("next").disabled=page+1>=Math.ceil(rows.length/pageSize);
        $("smaller").disabled=density===0;$("larger").disabled=density===DENSITIES.length-1;
      }
      return;
    }
    renderYear=year;page=0;
    rows=mergeRows(catalog?.rows||[],[[published,false],[live,true]],manifest,proxy,year,coin);
    const parts=[rows.length+" image records"];
    for (const c of COINS) if (coin==="all"||coin===c) parts.push(c.toUpperCase()+" "+rows.filter(row=>row.coin===c).length);
    if (!catalog) parts.push("Annual catalog unavailable");
    else {
      parts.push(catalog.count.toLocaleString()+" catalog records");
      const unseen=Object.values(catalog.unknown).reduce((a,b)=>a+b,0);
      if (unseen) parts.push(unseen.toLocaleString()+" records without media classification");
    }
    $("status").textContent=parts.join(" · ");
    render();
  }
  function turnPage(delta) {
    if (catalogController) return;
    const target=page+delta;
    if (target<0 || target>=Math.ceil(rows.length/pageSize)) return;
    page=target;
    render();
  }
  function changeDensity(delta) {
    if (catalogController) return;
    const target=density+delta;
    if (target<0 || target>=DENSITIES.length) return;
    density=target;
    render();
  }
  $("prev").onclick=()=>turnPage(-1);$("next").onclick=()=>turnPage(1);
  $("smaller").onclick=()=>changeDensity(-1);$("larger").onclick=()=>changeDensity(1);
  root.addEventListener("resize",()=>{if(!catalogController && updateLayout()) render();});
  let gesture=null, suppressClickUntil=0;
  gallery.addEventListener("pointerdown",event=>{
    suppressClickUntil=0;
    if (event.pointerType!=="touch" || !event.isPrimary) {gesture=null;return;}
    gesture={id:event.pointerId,x:event.clientX,y:event.clientY,token:viewGeneration,dragged:false};
  });
  gallery.addEventListener("pointermove",event=>{
    if (gesture?.id!==event.pointerId) return;
    if (Math.hypot(event.clientX-gesture.x,event.clientY-gesture.y)>=16) gesture.dragged=true;
  });
  gallery.addEventListener("pointercancel",()=>{gesture=null;});
  gallery.addEventListener("pointerup",event=>{
    if (gesture?.id!==event.pointerId) return;
    const start=gesture;gesture=null;
    const dx=event.clientX-start.x,dy=event.clientY-start.y;
    if (start.dragged || Math.hypot(dx,dy)>=16) suppressClickUntil=Date.now()+600;
    if (start.token!==viewGeneration) return;
    switch(swipeDirection(dx,dy)) {
      case "previous": turnPage(-1);break;
      case "next": turnPage(1);break;
      case "smaller": changeDensity(-1);break;
      case "larger": changeDensity(1);break;
    }
  });
  // A touch swipe must never activate the record under the finger, even at a limit.
  // The next pointerdown clears the guard, and keyboard-triggered clicks bypass it.
  gallery.addEventListener("click",event=>{
    if (event.detail!==0 && Date.now()<suppressClickUntil) {
      event.preventDefault();event.stopImmediatePropagation();
    }
  },true);
  $("year").onchange=load;$("coin").onchange=load;$("refresh").onclick=load;
  root.addEventListener("pagehide",event=>{if (!event.persisted) { catalogController?.abort(); resetView(); }});
  readJson("chisel.portal.config.json").then(doc=>{
    config=doc;
    const years=Object.keys(doc.archiveManifests||{}).filter(y=>/^\d{4}$/.test(y)).sort();
    for (const year of years) {const opt=document.createElement("option");opt.value=year;opt.textContent=year;$("year").append(opt);}
    if (!years.length) throw Error("No configured annual archives");
    const requested=new URLSearchParams(location.search).get("year");
    $("year").value=years.includes(requested)?requested:years.includes("2026")?"2026":years[years.length-1];
    return load();
  }).catch(error=>{$("status").textContent=error.message;});
})(typeof window!=="undefined"?window:globalThis);
