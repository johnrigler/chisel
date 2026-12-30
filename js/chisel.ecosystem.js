(function (root) {
  "use strict";

  // Navigation and chain identity, not a second record store.
  const profiles = [
    {id:"ecash", name:"eCash", ticker:"XEC", coin:"ecash", about:"Browse eCash public messages, token activity and native transaction records. The eCash applications viewer adds the existing token, distribution and communications catalog.", links:[
      ["Explorer","https://explorer.e.cash/"], ["Cashtab","https://cashtab.com/"], ["eCash Chat","https://ecashchat.com/"]]},
    {id:"mvc", name:"MVC", ticker:"SPACE", coin:"mvc", about:"Browse native MVC transactions and MetaID records, including Buzz, comments, likes, images and application PINs. Use the MetaID discovery panel to inspect protocol inventory and resolve PIN references.", links:[
      ["MVCScan","https://www.mvcscan.com/"], ["MetaID / MAN","https://man.metaid.io/"], ["Agent Browser","https://openagentinternet.org/browser/"]]},
    {id:"bsv", name:"Bitcoin SV", ticker:"BSV", coin:"bsv", about:"Browse archived BSV content and applications such as Twetch and Treechat. Native OP_RETURN, images, files and application records use the same Chisel record reader.", links:[
      ["WhatsOnChain","https://whatsonchain.com/"], ["Twetch","https://twetch.com/"]]},
    {id:"polygon", name:"Polygon", ticker:"POL", coin:"evm", chain:137, about:"Explore Polygon mainnet calldata, contracts, Gomez, Jethro, Chisel and Thunderwords. The Polygon workbench remains available for contract inspection and wallet-reviewed writes.", links:[
      ["Chisel address explorer","polygon.html"],["PolygonScan","https://polygonscan.com/"]]},
    {id:"ethereum", name:"Ethereum", ticker:"ETH", coin:"evm", chain:1, about:"Explore loaded Ethereum mainnet records. Only records identified as chain ID 1 appear here; Chisel's current Polygon catalogs are not Ethereum indexes. Coverage may be empty. The Ethereum identity can also connect a browser wallet; applications request their own wallet permission.", links:[
      ["Etherscan","https://etherscan.io/"],["Ethereum browser-wallet identity","identity.html#browserWallet"],["Orthoverse (official game)","https://orthoverse.land/play/"]]},
    {id:"bitcoin", name:"Bitcoin", ticker:"BTC", coin:"bitcoin", about:"Browse Bitcoin mainnet content, OP_RETURN records and Thunderwords.", links:[["Chisel address explorer","bitcoin.html"],["Mempool.space","https://mempool.space/"]]},
    {id:"litecoin", name:"Litecoin", ticker:"LTC", coin:"litecoin", about:"Browse Litecoin public content and Thunderwords.", links:[["Explorer","https://blockchair.com/litecoin"]]},
    {id:"digibyte", name:"DigiByte", ticker:"DGB", coin:"digibyte", about:"Browse DigiByte public records and Chisel's address-based Thunderwords.", links:[]},
    {id:"ravencoin", name:"Ravencoin", ticker:"RVN", coin:"ravencoin", about:"Browse Ravencoin public records and Chisel's address-based Thunderwords.", links:[]},
    {id:"dogecoin", name:"Dogecoin", ticker:"DOGE", coin:"dogecoin", about:"Browse Dogecoin public content and Thunderwords.", links:[]},
    {id:"zcash", name:"Zcash", ticker:"ZEC", coin:"zcash", about:"Dedicated Zcash home, separate from eCash (XEC).", links:[], planned:true}
  ];
  const byId = new Map(profiles.map(p => [p.id, p]));
  const profile = id => byId.get(id) || null;
  function fromUrl(value) {
    try { return profile(new URL(value).searchParams.get("ecosystem")); }
    catch (_) { return null; }
  }
  function active() { return fromUrl(root.location?.href); }
  function evmChain(row) {
    // Do not mistake a missing chain or conflicting metadata for Polygon.
    const values = [row.chainId, row.raw?.chainId, row.raw?.tx?.chainId, row.index?.chainId, row.summary?.chainId]
      .filter(v => v !== undefined && v !== null && String(v).trim() !== "").map(v => Number(v));
    return values.length && values.every(n => Number.isSafeInteger(n) && n > 0 && n === values[0]) ? values[0] : null;
  }
  function forRow(row) {
    if (!row || !root.CHISEL_PORTAL_STORE) return null;
    const rawCoin = root.CHISEL_PORTAL_STORE.canonicalCoinForRow(row);
    const coin = rawCoin === "zec" ? "zcash" : rawCoin;
    const chain = coin === "evm" ? evmChain(row) : null;
    return profiles.find(p => p.coin === coin && (coin !== "evm" || p.chain === chain)) || null;
  }
  function matches(row, scope) {
    return !scope || forRow(row)?.id === scope.id;
  }
  function homeUrl(id, base) {
    const url = new URL(base);
    // A home link is not a transaction link or a shared signing request.
    url.search = ""; url.hash = "";
    if (profile(id)) url.searchParams.set("ecosystem", id);
    return url.href;
  }
  function homeForRow(row, base) {
    const p = forRow(row);
    return p ? homeUrl(p.id, base) : "";
  }
  function updateRecordLink(row) {
    const link = root.document?.getElementById("portalRecordEcosystem");
    if (!link) return;
    const p = forRow(row);
    link.hidden = !p;
    if (p) {
      link.href = homeUrl(p.id, root.location.href);
      link.textContent = p.name + " home";
    } else link.removeAttribute("href");
  }
  // The active Send network and generated addresses are not evidence of the
  // public identity explicitly loaded for this ecosystem.
  function loadedAccountForScope(scope, account) {
    if (!scope || scope.planned || !account || !account.address) return null;
    const currency = String(account.currency || "").toLowerCase();
    const ticker = String(account.ticker || "").toUpperCase();
    if (scope.coin === "evm") {
      const network = currency === "polygon" || (currency === "evm" && ticker === "POL") ? "polygon"
        : currency === "ethereum" || (currency === "evm" && ticker === "ETH") ? "ethereum" : "";
      return network === scope.id ? account : null;
    }
    return currency === scope.coin && ticker === scope.ticker ? account : null;
  }
  function bitcoinHistoryUrl(account,base) {
    if(!loadedAccountForScope(profile("bitcoin"),account))return "";
    const value=String(account.address).trim();
    const legacy=/^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/;
    const segwit=/^bc1[ac-hj-np-z02-9]{11,87}$/i;
    if(!legacy.test(value)&&(!segwit.test(value)||(value!==value.toLowerCase()&&value!==value.toUpperCase())))return "";
    const url=new URL("bitcoin.html",base);
    url.hash=new URLSearchParams({address:segwit.test(value)?value.toLowerCase():value});
    return url.href;
  }
  function bindBitcoinHistory(doc,scope){
    const header=doc.getElementById("headerBitcoinHistory"), local=doc.getElementById("portalScopeBitcoinHistory");
    if(!header||!local)return;
    const card=doc.getElementById("portalPersonalAccount");
    const update=()=>{
      const shown=card&&!card.hidden?{currency:card.dataset.currency,
        ticker:doc.getElementById("portalPersonalAccountCoin")?.textContent.trim(),
        address:doc.getElementById("portalPersonalAccountAddress")?.textContent.trim()}:null;
      const sending=doc.body.dataset.mode==="send"?root.CHISEL_SEND_IDENTITY?.():null;
      const href=[sending,shown,root.CHISEL_ACTIVE_ACCOUNT].map(a=>bitcoinHistoryUrl(a,root.location.href)).find(Boolean);
      for(const link of [header,local]){
        const visible=href&&(link===header||scope?.id==="bitcoin");
        link.hidden=!visible;
        if(visible)link.href=href;
        else link.removeAttribute("href");
      }
    };
    if(card)new root.MutationObserver(update).observe(card,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["hidden","data-currency"]});
    root.addEventListener("chisel:active-account",update);
    root.addEventListener("chisel:mode",update);
    update();
  }
  const currencySwipeBound = new WeakSet();
  function stepHeaderCurrency(select, direction) {
    if (!select || ![-1, 1].includes(direction)) return false;
    const options = Array.from(select.options || []);
    const current = Number(select.selectedIndex);
    if (!options.length || !Number.isInteger(current) || current < 0 || current >= options.length) return false;
    for (let offset = 1; offset <= options.length; offset++) {
      const index = (current + direction * offset + options.length * 2) % options.length;
      const option = options[index];
      if (option.disabled || option.hidden || option.parentElement?.disabled) continue;
      if (index === current) return false;
      select.selectedIndex = index;
      select.dispatchEvent(new root.Event("change", {bubbles:true}));
      return true;
    }
    return false;
  }
  function bindHeaderCurrencySwipe(doc) {
    const select = doc?.getElementById("headerCurrency");
    if (!select || currencySwipeBound.has(select)) return;
    currencySwipeBound.add(select);
    let gesture = null;
    select.addEventListener("touchstart", event => {
      if (event.touches?.length !== 1) { gesture = null; return; }
      const touch = event.touches[0];
      gesture = {id:touch.identifier, x:touch.clientX, y:touch.clientY, horizontal:false};
    }, {passive:true});
    select.addEventListener("touchmove", event => {
      if (!gesture) return;
      if (event.touches?.length !== 1 || event.touches[0].identifier !== gesture.id) { gesture = null; return; }
      const touch = event.touches[0], dx = touch.clientX - gesture.x, dy = touch.clientY - gesture.y;
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        gesture.horizontal = true;
        if (event.cancelable) event.preventDefault();
      } else if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx) * 1.25) {
        gesture = null;
      }
    }, {passive:false});
    select.addEventListener("touchend", event => {
      const start = gesture;
      gesture = null;
      if (!start || event.touches?.length) return;
      const touch = Array.from(event.changedTouches || []).find(item => item.identifier === start.id);
      if (!touch) return;
      const dx = touch.clientX - start.x, dy = touch.clientY - start.y;
      if (!start.horizontal || Math.abs(dx) < 55 || Math.abs(dx) <= Math.abs(dy) * 1.25) return;
      if (event.cancelable) event.preventDefault();
      stepHeaderCurrency(select, dx < 0 ? -1 : 1);
    }, {passive:false});
    select.addEventListener("touchcancel", () => { gesture = null; }, {passive:true});
  }
  const api = {profiles, profile, fromUrl, active, forRow, matches, homeUrl, homeForRow, updateRecordLink, loadedAccountForScope, bitcoinHistoryUrl, stepHeaderCurrency, bindHeaderCurrencySwipe};
  root.CHISEL_ECOSYSTEM = Object.freeze(api);

  function bind() {
    const doc = root.document, scope = active();
    bindHeaderCurrencySwipe(doc);
    for (const id of ["portalEcosystemSelect", "toolsEcosystemSelect"]) {
      const select = doc.getElementById(id);
      if (!select) continue;
      for (const p of profiles) {
        const opt = doc.createElement("option");
        opt.value = p.id; opt.textContent = p.name + " (" + p.ticker + ")";
        select.append(opt);
      }
      select.value = id === "portalEcosystemSelect" ? scope?.id || "" : "";
      select.addEventListener("change", () => {
        if (id === "toolsEcosystemSelect" && !profile(select.value)) return;
        root.location.assign(homeUrl(select.value, root.location.href));
      });
      // Horizontal swipes follow the existing profile order.
      // Left selects the previous currency; right selects the next.
      let swipeStart = null;
      select.addEventListener("touchstart", event => {
        const touch = event.changedTouches && event.changedTouches[0];
        if (touch) swipeStart = {x:touch.clientX,y:touch.clientY};
      }, {passive:true});
      select.addEventListener("touchend", event => {
        const touch = event.changedTouches && event.changedTouches[0];
        if (!touch || !swipeStart) return;
        const dx = touch.clientX - swipeStart.x, dy = touch.clientY - swipeStart.y;
        swipeStart = null;
        if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
        const current = profiles.findIndex(p => p.id === select.value);
        if (current < 0) return;
        const direction = dx < 0 ? -1 : 1;
        const next = (current + direction + profiles.length) % profiles.length;
        select.value = profiles[next].id;
        select.dispatchEvent(new Event("change", {bubbles:true}));
      }, {passive:true});
    }
    const header = doc.getElementById("portalHeaderScope");
    if (header) header.textContent = scope ? scope.name + " · " + scope.ticker : "Multi-currency";
    bindBitcoinHistory(doc,scope);
    const panel = doc.getElementById("portalEcosystemHome");
    if (!panel || !scope) return;
    doc.body.dataset.ecosystem = scope.id;
    panel.hidden = false;
    doc.getElementById("portalEcosystemTitle").textContent = scope.name + " (" + scope.ticker + ")";
    doc.getElementById("portalEcosystemAbout").textContent = scope.about;
    doc.getElementById("portalAllEcosystems").href = homeUrl("", root.location.href);
    const links = doc.getElementById("portalEcosystemLinks");
    for (const [label, url] of scope.links) {
      const a = doc.createElement("a");
      a.textContent = label + " ↗"; a.href = url;
      if(url==="identity.html#browserWallet"){a.textContent=label;a.setAttribute("data-chisel-identity-resume","");}
      else {a.target="_blank";a.rel="noopener noreferrer";}
      links.append(a);
    }
    doc.getElementById("portalEcosystemEcashTools").hidden = scope.id !== "ecash";
    doc.getElementById("portalEcosystemPolygonTools").hidden = scope.id !== "polygon";
    const dgb = doc.getElementById("portalDgbTools");
    if (dgb) dgb.hidden = scope.id !== "digibyte";
    const planned = doc.getElementById("portalZcashUnavailable");
    if (planned) planned.hidden = !scope.planned;
    const builder = doc.getElementById("portalAddressBuilder");
    if (builder && scope.id === "digibyte") {
      // Move the existing tool, retaining its single implementation and IDs.
      dgb?.append(builder);
      const lookup = doc.getElementById("portalAddressLookup");
      if (lookup) dgb?.append(lookup);
      builder.open = true;
      doc.getElementById("portalDgbAddressBuilder")?.addEventListener("click", () => {
        builder.open = true;
        builder.scrollIntoView({block:"nearest"});
        doc.getElementById("portalMacPhrase")?.focus();
      });
    }
    const inventoryHost = doc.getElementById("portalScopeEvmHoldings");
    const inventory = scope.coin === "evm" ? root.CHISEL_EVM_HOLDINGS?.mount(inventoryHost,scope.chain) : null;
    let lastInventoryIdentity = "";
    const accountPanel = doc.getElementById("portalScopeAccount");
    const card = doc.getElementById("portalPersonalAccount");
    if (accountPanel && card && scope.id !== "ecash" && !scope.planned) {
      const output = doc.getElementById("portalScopeAccountAddress");
      const status = doc.getElementById("portalScopeAccountStatus");
      const title = doc.getElementById("portalScopeAccountTitle");
      title.textContent = scope.name + " public identity";
      accountPanel.hidden = false;
      const syncAccount = () => {
        const loaded = !card.hidden && loadedAccountForScope(scope, {
          currency:card.dataset.currency,
          ticker:doc.getElementById("portalPersonalAccountCoin")?.textContent.trim(),
          address:doc.getElementById("portalPersonalAccountAddress")?.textContent.trim()
        });
        output.textContent = loaded ? loaded.address : "";
        output.hidden = !loaded;
        root.CHISEL_ADDRESS_FINGERPRINT?.render(doc.getElementById("portalScopeAccountFingerprint"),scope.coin,loaded?.address,scope.chain);
        status.textContent = loaded ? "Loaded public account" : "No matching " + scope.ticker + " public account loaded.";
        const inventoryIdentity = loaded ? root.CHISEL_EVM_HOLDINGS?.address(loaded.address) || "" : "";
        if (inventory && inventoryIdentity !== lastInventoryIdentity) {
          lastInventoryIdentity = inventoryIdentity;
          inventory.setAddress(inventoryIdentity);
        }
      };
      new root.MutationObserver(syncAccount).observe(card, {subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["hidden","data-currency"]});
      doc.getElementById("portalScopeAccountMenu")?.addEventListener("click", () => {
        const menu = doc.getElementById("appMenu");
        if (menu) menu.open = true;
      });
      syncAccount();
    }
    const filterTitle = doc.getElementById("portalSourceFilterTitle");
    if (filterTitle) filterTitle.textContent = scope.name + " sources";
    const sources = scope.coin === "evm" ? ["evmGomez", "evmJethro", "evmChisel", "evmPolygonThunderword", "other"] : scope.planned ? ["other"] : [scope.coin, "other"];
    for (const input of doc.querySelectorAll(".portalSourceFilterGrid input")) {
      const id = input.id.slice("portalFilter".length);
      input.closest("label").hidden = !sources.includes(id.charAt(0).toLowerCase() + id.slice(1));
    }
    const quick = {portalFocusBsvButton:"bsv", portalFocusMvcButton:"mvc", portalFocusGomezButton:"polygon", portalFocusJethroButton:"polygon"};
    for (const [id, network] of Object.entries(quick)) {
      const button = doc.getElementById(id);
      if (button) button.hidden = network !== scope.id;
    }
    const discovery = doc.getElementById("portalMvcDiscovery");
    if (scope.id === "mvc" && discovery) discovery.open = true;
  }
  if (root.document) {
    if (root.document.readyState === "loading") root.document.addEventListener("DOMContentLoaded", bind);
    else bind();
  }
})(typeof window !== "undefined" ? window : globalThis);
