/* Local screenshot diagnostics. No network requests and no error/transaction inputs. */
(function (root) {
  "use strict";
  const networkKeys = new Map([
    ["btc","BTC"],["bitcoin","BTC"],["ltc","LTC"],["litecoin","LTC"],
    ["doge","DOGE"],["dogecoin","DOGE"],["dgb","DGB"],["digibyte","DGB"],
    ["rvn","RVN"],["ravencoin","RVN"],["bsv","BSV"],["mvc","MVC"],
    ["xec","XEC"],["ecash","XEC"],["polygon","POL"]
  ]);
  function encode(network, release, at, id) {
    const code = networkKeys.get(network) || "UNKNOWN";
    const version = typeof release === "string" && /^\d{1,3}\.\d{1,3}\.\d{1,4}$/.test(release) ? release : "-";
    if (!/^[a-f0-9]{8}$/.test(id) || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(at)) return "";
    return ["CHISEL-SEND-1", id, at, version, code, "send"].join(" ");
  }
  function update(failed, network) {
    const panel = root.document.getElementById("sendFailureDiagnostic");
    if (!panel) return;
    const target = root.document.getElementById("sendFailureQr");
    const copy = root.document.getElementById("sendFailureCopy");
    const code = root.document.getElementById("sendFailureCode");
    const status = root.document.getElementById("sendFailureCopyStatus");
    if (!target || !copy || !code || !status) return;
    panel.hidden = true;
    target.hidden = true;
    target.replaceChildren();
    code.textContent = "";
    status.textContent = "";
    copy.onclick = null;
    if (!failed || !root.crypto?.getRandomValues) return;
    const id = Array.from(root.crypto.getRandomValues(new Uint8Array(4)), n => n.toString(16).padStart(2,"0")).join("");
    const payload = encode(network, root.CHISEL_RELEASE?.version, new Date().toISOString(), id);
    if (!payload) return;
    code.textContent = id;
    // This same local reference can be found in a manually shared Debug JSON.
    root.CHISEL_DIAGNOSTICS?.record("send.reference",payload);
    copy.hidden = !root.navigator.clipboard?.writeText;
    copy.onclick = async () => {
      try { await root.navigator.clipboard.writeText(payload); status.textContent = "Copied."; }
      catch (_) { status.textContent = "Could not copy. The reference code is still visible."; }
    };
    if (root.QRCode) {
      try {
        new root.QRCode(target, { text:payload, width:144, height:144,
          colorDark:"#000000", colorLight:"#ffffff", correctLevel:root.QRCode.CorrectLevel.M });
        target.hidden = false;
      } catch (_) { target.replaceChildren(); }
    }
    panel.hidden = false;
  }
  root.CHISEL_SEND_DIAGNOSTIC = {encode, update};
})(typeof window === "undefined" ? globalThis : window);
