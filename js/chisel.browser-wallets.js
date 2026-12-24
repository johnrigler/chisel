/* EIP-6963 discovery, EIP-1193 legacy fallback. No keys, signing or storage. */
(function (root) {
  "use strict";
  const isProvider = p => p && typeof p.request === "function";
  function address(value) {
    if (typeof value !== "string" || !/^0x[0-9a-f]{40}$/i.test(value)) throw Error("Wallet returned an invalid account.");
    return value;
  }
  function chain(value) {
    if (typeof value !== "string" || !/^0x[0-9a-f]+$/i.test(value)) throw Error("Wallet returned an invalid chain ID.");
    const number = Number(BigInt(value));
    if (!Number.isSafeInteger(number) || number <= 0) throw Error("Wallet returned an unsupported chain ID.");
    return number;
  }
  function account(accounts) {
    if (!Array.isArray(accounts) || !accounts.length) throw Error("No wallet account is connected.");
    return address(accounts[0]);
  }
  function label(p) {
    if (p.isBackpack || p.isBackpackWallet) return "Backpack";
    if (p.isMetaMask) return "MetaMask";
    return "Injected EVM wallet";
  }
  function name(value, p) {
    return typeof value === "string" && value.trim() ? value.trim().replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,"").slice(0,80) || label(p) : label(p);
  }
  function createDiscovery(host) {
    const providers = [], listeners = new Set(), changes = new Set();
    const list = () => providers.slice();
    function notify() { for (const f of listeners) f(list()); }
    function add(provider, labelValue, announced = false) {
      if (!isProvider(provider)) return;
      const old = providers.find(item => item.provider === provider);
      if (old) {
        if (announced && !old.announced) {
          old.name = name(labelValue,provider);
          old.announced = true;
          notify();
        }
        return;
      }
      // Do not trust a claimed UUID or render any wallet-controlled icon.
      const item = {provider, name:name(labelValue,provider), id:"browser-wallet-"+(providers.length+1), announced};
      providers.push(item);
      if (typeof provider.on === "function") {
        for (const type of ["accountsChanged","chainChanged","disconnect"]) {
          try { provider.on(type, () => { for (const f of changes) f(item,type); }); }
          catch (_) { /* EIP-1193 events optional for legacy providers; re-read before review. */ }
        }
      }
      notify();
    }
    host.addEventListener("eip6963:announceProvider", event => {
      const detail = event.detail || {};
      add(detail.provider,detail.info && detail.info.name,true);
    });
    function refresh() {
      // Subscribe before asking wallets to announce, then inspect legacy globals.
      host.dispatchEvent(new host.Event("eip6963:requestProvider"));
      const injected = host.ethereum;
      if (injected && Array.isArray(injected.providers) && injected.providers.some(isProvider)) {
        injected.providers.forEach(p=>add(p));
      } else add(injected);
      if (host.backpack && host.backpack.ethereum) add(host.backpack.ethereum,"Backpack");
      return list();
    }
    return Object.freeze({list,refresh,subscribe(f){listeners.add(f);return()=>listeners.delete(f);},
      onChange(f){changes.add(f);return()=>changes.delete(f);}});
  }
  // Re-read account + chain following an explicit connection, never re-request permission here.
  async function verifyConnection(provider, expected) {
    if (!isProvider(provider)) throw Error("Choose a browser wallet first.");
    const from = account(await provider.request({method:"eth_accounts"}));
    const chainId = chain(await provider.request({method:"eth_chainId"}));
    if (from.toLowerCase()!==address(expected.from).toLowerCase() || chainId!==expected.chainId) {
      throw Error("Wallet account or network changed. Connect again.");
    }
    return Object.freeze({from,chainId});
  }
  // Must be invoked only by the user's explicit Connect action.
  async function connectPublic(provider) {
    if (!isProvider(provider)) throw Error("Choose a browser wallet first.");
    const from = account(await provider.request({method:"eth_requestAccounts"}));
    const chainId = chain(await provider.request({method:"eth_chainId"}));
    return verifyConnection(provider,{from,chainId});
  }
  root.CHISEL_BROWSER_WALLETS = Object.freeze({createDiscovery,verifyConnection,connectPublic,
    discovery:typeof root.addEventListener==="function" && typeof root.Event==="function" ? createDiscovery(root) : null});
})(typeof window === "undefined" ? globalThis : window);
