(function (root) {
  "use strict";
  const coins = new Set(["btc", "ltc", "doge", "bch", "bsv", "polygon"]);
  function baseUrl(value) {
    const url = new URL(value);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if ((url.protocol !== "https:" && !(local && url.protocol === "http:")) ||
        url.username || url.password || url.search || url.hash) {
      throw new Error("Use a trusted HTTPS FileProxy or direct loopback.");
    }
    return url.href.replace(/\/+$/, "");
  }
  function createClient(fetcher) {
    async function request(base, path, options) {
      const response = await fetcher(baseUrl(base) + path, {
        cache: "no-store", credentials: "omit", redirect: "error", referrerPolicy: "no-referrer",
        ...options
      });
      if (!response.ok) throw new Error("FileProxy provider request failed (HTTP " + response.status + ").");
      const data = await response.json();
      if (!data || data.ok !== true) throw new Error("Invalid FileProxy provider response.");
      return data;
    }
    return Object.freeze({
      async status(base) {
        const data = await request(base, "/v1/providers", {method: "GET"});
        if (data.protocol !== 1 || !data.providers) throw new Error("Unsupported FileProxy provider protocol.");
        return data;
      },
      async lookup(base, coin, txid, token) {
        if (!coins.has(coin) || typeof txid !== "string" ||
            !(coin === "polygon" ? /^(?:0x)?[0-9a-f]{64}$/i : /^[0-9a-f]{64}$/i).test(txid) ||
            typeof token !== "string" || !/^[A-Za-z0-9_-]{32,256}$/.test(token)) {
          throw new Error("Enter a supported network, transaction ID and dedicated provider access token.");
        }
        return request(base, "/v1/provider-tx", {
          method: "POST",
          headers: {"Content-Type": "application/json", Authorization: "Bearer " + token},
          body: JSON.stringify({coin, txid})
        });
      }
    });
  }
  root.CHISEL_PROVIDERS = Object.freeze({createClient, baseUrl});
  if (typeof document === "undefined") return;
  const el = id => document.getElementById(id);
  const check = el("providerStatusButton"), lookup = el("providerLookupButton");
  if (!check || !lookup) return;
  const client = createClient((url, options) => root.fetch(url, options));
  const out = el("providerOutput");
  const base = () => el("portalFileProxyUrl").value.trim();
  function showError(error) {
    out.textContent = /^FileProxy provider request failed \(HTTP \d+\)\.$/.test(error.message)
      ? error.message : "Provider request unavailable. Check the configured endpoint and input.";
  }
  check.addEventListener("click", async () => {
    check.disabled = true;
    try {
      const data = await client.status(base());
      out.textContent = "Blockchair: " + (data.providers.blockchair ? "configured" : "not configured") +
        "\nEtherscan: " + (data.providers.etherscan ? "configured" : "not configured") +
        "\nRemote paid lookup: " + (data.remoteEnabled ? "token required" : "disabled") +
        "\nConfiguration only; keys have not been verified.";
    } catch (error) { showError(error); }
    finally { check.disabled = false; }
  });
  lookup.addEventListener("click", async () => {
    const tokenField = el("providerAccessToken");
    const token = tokenField.value.trim();
    tokenField.value = "";
    lookup.disabled = true;
    try {
      const endpoint = baseUrl(base());
      if (!root.confirm("Use one paid provider request through " + endpoint + "?")) return;
      const data = await client.lookup(endpoint, el("providerCoin").value, el("providerTxid").value.trim(), token);
      out.textContent = JSON.stringify(data, null, 2);
    } catch (error) { showError(error); }
    finally { lookup.disabled = false; }
  });
})(typeof window !== "undefined" ? window : globalThis);
