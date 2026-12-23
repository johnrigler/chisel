// Visual fingerprint v1: an intentionally lossy, versioned display aid.
// This is not address validation, a signature, or a cryptographic identifier.
(function(root) {
  "use strict";
  const glyphs = Object.freeze(Array.from("山水火木金土日月风雨云雪天地人心口手足目耳石田禾竹米贝鱼鸟马牛羊犬虎龙虫川江河海泉林森花草叶果茶舟车门户衣食书画文玉星光明春夏秋"));
  const colors = Object.freeze(["red", "orange", "yellow", "green", "blue", "purple", "brown", "gray"]);
  const aliases = {btc:"bitcoin", bsv:"bitcoinsv", bch:"bitcoincash", xec:"ecash", eth:"ethereum", pol:"polygon", matic:"polygon", ltc:"litecoin", doge:"dogecoin", dgb:"digibyte", rvn:"ravencoin"};
  function canonical(coin, raw, chainId) {
    coin = String(coin || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    coin = aliases[coin] || coin;
    let address = String(raw || "").trim();
    if (!coin || /[^a-zA-Z0-9:]/.test(address) || address.length < 14 || address.length > 130) return null;
    if (/^0x[0-9a-f]{40}$/i.test(address)) {
      address = address.toLowerCase();
      if (chainId != null && /^\d+$/.test(String(chainId))) coin = "evm:" + String(chainId).replace(/^0+(?=\d)/, "");
      else if (coin === "polygon") coin = "evm:137";
      else if (coin === "ethereum") coin = "evm:1";
    } else if (/^(?:bc1|tb1|ltc1|tltc1|dgb1|tdgb1|rvn1)[02-9ac-hj-np-z]{11,}/i.test(address)) {
      if (address !== address.toLowerCase() && address !== address.toUpperCase()) return null;
      address = address.toLowerCase();
    } else if (/^(?:ecash|etoken|bitcoincash|bchtest|bchreg):[qp][02-9ac-hj-np-z]{30,}$/i.test(address) ||
        (["ecash","bitcoincash"].includes(coin) && /^[qp][02-9ac-hj-np-z]{30,}$/i.test(address))) {
      if (address !== address.toLowerCase() && address !== address.toUpperCase()) return null;
      address = address.toLowerCase();
      if (!address.includes(":")) address = coin + ":" + address;
    } else if (!/^[1-9A-HJ-NP-Za-km-z]{26,40}$/.test(address)) {
      return null;
    }
    return {coin, address};
  }
  // Portable FNV-1a over ASCII (addresses and namespaces only).
  function hash(text) {
    let n = 2166136261;
    for (let i = 0; i < text.length; i++) n = Math.imul(n ^ text.charCodeAt(i), 16777619);
    n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);return (n^(n>>>16))>>>0;
  }
  function fingerprint(coin, raw, chainId) {
    const value = canonical(coin, raw, chainId);
    if (!value) return null;
    const suffix = value.address.slice(-6);
    return {...value, version:1, suffix, glyph:glyphs[hash("glyph-v1:" + suffix) % glyphs.length],
      color:colors[hash("color-v1:" + value.coin + ":" + value.address) % colors.length]};
  }
  function render(host, coin, raw, chainId) {
    if (!host) return;
    const value = fingerprint(coin, raw, chainId);
    const key=value ? value.coin+":"+value.address : "";
    if (host.dataset.fingerprint===key && host.hidden===!value) return;
    host.replaceChildren();
    host.dataset.fingerprint=key;
    host.hidden = !value;
    if (!value) return;
    const doc = host.ownerDocument;
    function el(tag, cls, content) {
      const item = doc.createElement(tag);
      if (cls) item.className = cls;
      if (content != null) item.textContent = content;
      return item;
    }
    const visuals = el("div", "addressFingerprintVisuals");
    const badge = el("span", "addressFingerprintGlyph addressFingerprint-" + value.color, value.glyph);
    badge.setAttribute("role", "img");
    badge.setAttribute("aria-label", "Character " + value.glyph + ", " + value.color);
    const qr = el("div", "addressFingerprintQr");
    qr.setAttribute("aria-label", "QR encoding full public address");
    if (typeof root.QRCode === "function") {
      try {
        new root.QRCode(qr, {text:value.address, width:112, height:112, colorDark:"#000000", colorLight:"#ffffff", correctLevel:root.QRCode.CorrectLevel.M});
      } catch (_) { qr.textContent = "QR unavailable"; }
    } else { qr.textContent = "QR unavailable"; }
    visuals.append(badge, qr);
    const meta = el("div", "addressFingerprintMeta");
    meta.append(el("strong", "", "Visual fingerprint v1"),
      el("span", "", value.color + " · suffix " + value.suffix + " · " + value.coin),
      el("code", "", value.address),
      el("small", "", "Short visual code: collisions are possible. Match the full address or QR."));
    host.append(visuals, meta);
  }
  root.CHISEL_ADDRESS_FINGERPRINT = Object.freeze({canonical, fingerprint, render, glyphs, colors});
})(typeof window !== "undefined" ? window : globalThis);
