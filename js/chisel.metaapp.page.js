(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const api = window.CHISEL_METAID;
  const input = new URL(location.href).searchParams.get("ref") || "";
  $("ref").value = input;
  const app = api.metaAppReference(input);
  if (!app) {
    $("status").textContent = input ? "Invalid MetaApp reference (expected a 64-hex PIN ending in i0)." : "Enter a MetaApp reference.";
    return;
  }
  $("details").hidden = false;
  $("pin").textContent = app.uri;
  $("status").textContent = "Reference recognized. No network lookup or application execution yet.";
  function link(label, href) {
    const a = document.createElement("a");
    a.textContent = label; a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
    $("links").appendChild(a);
  }
  link("Open Agent Browser", app.href);
  link("MAN PIN", app.man);
  $("load").addEventListener("click", async () => {
    $("load").disabled = true;
    $("status").textContent = "Loading indexed metadata from MAN…";
    try {
      const response = await fetch(app.api, {credentials:"omit", cache:"no-store", signal:AbortSignal.timeout(15000)});
      if (!response.ok) throw Error("HTTP " + response.status);
      const value = await response.json();
      const model = api.metaAppRecord(value, app.pin);
      $("raw").textContent = JSON.stringify(value, null, 2);
      $("raw").hidden = false;
      if (!model) { $("status").textContent = "MAN did not return the requested MetaApp protocol record."; return; }
      $("status").textContent = "Indexed MetaApp metadata loaded. " + (model.coin ? "Reported ledger: "+model.coin : "Ledger not identified; no transaction route inferred.");
      if (model.coin && !$("links").querySelector("[data-ledger]")) {
        const route = new URL("index.html", location.href);
        route.searchParams.set("mode","portal"); route.searchParams.set("coin",model.coin); route.searchParams.set("txid",app.txid);
        link("Inspect transaction in Chisel",route.href);
        $("links").lastElementChild.dataset.ledger = model.coin;
      }
    } catch (error) { $("status").textContent = "MAN lookup unavailable: " + error.message + ". The native reference links remain available."; }
    finally { $("load").disabled = false; }
  });
})();
