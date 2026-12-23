import {installPortalBrowserDependencies} from "./helpers/portal-browser.mjs";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const files = ["js/chisel.js", "js/chisel.thunderwords.js", "js/chisel.portal.static-data.js", "js/chisel.portal.payload.js", "js/chisel.portal.json.js",
  "js/chisel.portal.queue.js", "js/chisel.portal.view.js", "js/chisel.portal.store.js", "js/chisel.portal.confirmations.js", "js/chisel.portal.notes.js", "js/chisel.portal.note-function.js", "js/chisel.portal.record.js", "js/chisel.ecosystem.js", "js/chisel.portal.js"];
const sources = await Promise.all(files.map(async file => [file, await readFile(new URL("../" + file, import.meta.url), "utf8")]));
const txid = "ab".repeat(32), dataUrl = "https://records.example/chisel-data/transactions/litecoin/" + txid + ".json";
const raw = {txid, vin: [], vout: [{value: 0, scriptpubkey: "6a0754657374696e67"}]};
const json = (value, status = 200) => ({ok: status >= 200 && status < 300, status, json: async () => value});

// Accept only the fixed built-in QR icon, never ledger HTML.
const qrGlyph = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3.75 3.75h6.5v6.5h-6.5zM13.75 3.75h6.5v6.5h-6.5zM3.75 13.75h6.5v6.5h-6.5z\"/><path d=\"M13.75 13.75h2.5v2.5h-2.5zM18 13.75h2.25M18 18h2.25v2.25M13.75 18v2.25\"/></svg>";
class Element {
  constructor(tag, doc) { this.tagName = tag; this.nodeType = tag === "#text" ? 3 : 1; this.ownerDocument = doc; this.children = []; this.dataset = {}; this.attributes = {}; this.style = {}; this.className = ""; this.value = ""; this.ownText = ""; this.hidden = false; this.scrollTop = 0; }
  get textContent() { return this.ownText + this.children.map(child => child.textContent).join(""); }
  set textContent(value) { this.replaceChildren(); if (this.nodeType === 3) this.ownText = String(value); else if (String(value)) { const node = new Element("#text", this.ownerDocument); node.ownText = String(value); this.appendChild(node); } }
  get nodeValue() { return this.nodeType === 3 ? this.ownText : null; }
  set nodeValue(value) { this.ownText = String(value); }
  get firstChild() { return this.children[0] || null; }
  get childNodes() { return this.children; }
  set innerHTML(value) { assert.ok(value === "" || value === qrGlyph, "untrusted markup must never be inserted as HTML"); this.ownText = ""; this.replaceChildren(); }
  appendChild(child) { if (child.parentNode) child.parentNode.removeChild(child); this.children.push(child); child.parentNode = this; return child; }
  insertBefore(child, before) { if (child === before) return child; if (child.parentNode) child.parentNode.removeChild(child); const at = before ? this.children.indexOf(before) : this.children.length; assert.ok(at >= 0); this.children.splice(at, 0, child); child.parentNode = this; return child; }
  replaceChild(child, old) { this.insertBefore(child, old); this.removeChild(old); return old; }
  contains(child) { for (let node = child; node; node = node.parentNode) if (node === this) return true; return false; }
  remove() { this.parentNode?.removeChild(this); }
  removeChild(child) { this.children.splice(this.children.indexOf(child), 1); child.parentNode = null; }
  replaceChildren(...children) { this.children.forEach(child => { child.parentNode = null; }); this.children = []; this.ownText = ""; children.forEach(child => this.appendChild(child)); }
  setAttribute(key, value) { this.attributes[key] = String(value); }
  getAttribute(key) { return this.attributes[key] ?? null; }
  removeAttribute(key) { delete this.attributes[key]; }
  toggleAttribute(key, force) { if (force) this.attributes[key] = ""; else delete this.attributes[key]; }
  append(...children) { children.forEach(child => this.appendChild(child)); }
  get options() { return this.children.filter(child => child.tagName === 'option'); }
  querySelector(selector) {
    const selectors = selector.split(",").map(part => part.trim());
    assert.ok(selectors.every(part => /^(?:\.[\w-]+|[a-z][\w-]*)$/.test(part)), 'unsupported fixture selector: ' + selector);
    return descendants(this).slice(1).find(child => selectors.some(part => part.startsWith(".") ? child.classList.contains(part.slice(1)) : child.tagName.toLowerCase() === part)) || null;
  }
  addEventListener(name, fn) { this['on' + name] = fn; }
  focus() { this.ownerDocument.activeElement = this; }
  scrollIntoView() {}
  click() { this.ownerDocument.clicks.push(this); }
  closest(selector) { for (let node = this; node; node = node.parentNode) if (node.classList.contains(selector.slice(1))) return node; return null; }
  get classList() { return {contains: name => this.className.split(" ").includes(name),
    add: name => { this.className += " " + name; },
    remove: name => { this.className = this.className.split(" ").filter(value => value !== name).join(" "); },
    toggle: (name, on) => { this.classList[on ? "add" : "remove"](name); }}; }
}

function fixture(href = "https://chisel.example/ipfs/bafyApp/?mode=portal&address=LSAVED#unrelated", responder) {
  const nodes = new Map(), events = new Map(), timers = new Map(), calls = [], clipboard = [], blobs = [], storage = new Map();
  let serial = 0;
  const document = {readyState: "loading", hidden: false, clicks: [],
    addEventListener() {}, getElementById: id => nodes.get(id) || null, querySelector: selector => nodes.get(selector.slice(1)) || null, querySelectorAll: () => [],
    createElement: tag => new Element(tag, document), createTextNode(text) { const node = new Element("#text", document); node.ownText = String(text); return node; }};
  document.body = new Element("body", document); document.body.dataset.mode = "portal";
  for (const id of ["portalListView", "portalTransactionList", "portalRecordPage", "portalRecordContent", "portalRecordHeading",
    "portalRecordUrl", "portalRecordStatus", "portalRecordSource", "portalRecordCopyLink", "portalRecordBack", "portalRecordEcosystem", "portalRecordDownload", "portalStatus", "portalEvmWordSearch"]) nodes.set(id, new Element("div", document));
  nodes.get("portalRecordPage").hidden = true;
  class BrowserURL extends URL {
    static createObjectURL(blob) { blobs.push(blob); return "blob:record-download"; }
    static revokeObjectURL() {}
  }
  const context = vm.createContext({URL: BrowserURL, URLSearchParams, TextEncoder, TextDecoder, Uint8Array, AbortController, Blob, console,
    location: {href, get search() { return new URL(this.href).search; }}, document, scrollY: 450, isSecureContext: true,
    navigator: {clipboard: {writeText: async text => clipboard.push(text)}},
    addEventListener: (name, callback) => events.set(name, callback),
    removeEventListener: (name, callback) => { if (events.get(name) === callback) events.delete(name); },
    setTimeout(callback, ms) { const key = ++serial; timers.set(key, {callback, ms}); return key; }, clearTimeout: key => timers.delete(key),
    scrollTo(options) { context.scrollY = options.top; },
    localStorage: {getItem(key) { return storage.get(key) || null; }, setItem(key, value) { storage.set(key, value); }},
    fetch: async (url, options) => { calls.push(String(url)); if (responder) return responder(String(url), options); throw new Error("Unexpected network request: " + url); }});
  const entries = [{url: href, state: null}]; let position = 0;
  context.history = {get state() { return entries[position].state; },
    pushState(state, _, url) { entries.splice(++position); entries.push({state, url}); context.location.href = url; },
    replaceState(state, _, url) { entries[position] = {state, url}; context.location.href = url; },
    back() { if (position) { context.location.href = entries[--position].url; events.get("popstate")?.(); } },
    forward() { if (position + 1 < entries.length) { context.location.href = entries[++position].url; events.get("popstate")?.(); } }};
  context.window = context;
  installPortalBrowserDependencies(context);
  for (const [file, source] of sources) vm.runInContext(source, context, {filename: file});
  Object.assign(context.CHISEL_PORTAL.state.config, {backgroundHydrateTransactions: false, autoLoadTransactionNotes: false, persistMainThunderwords: false, contributePublicHydration: false});
  return {context, portal: context.CHISEL_PORTAL, record: context.CHISEL_PORTAL_RECORD, nodes, events, timers, calls, clipboard, blobs, entries, storage};
}

function addRow(f, value = raw) {
  f.context.CHISEL_PORTAL_STARTER_DATA = {transactions: [{coin: "litecoin", txid, raw: value,
    rawUrl: dataUrl, summary: {title: "A readable note", opReturnText: "Testing"}}]};
  f.portal.loadEmbeddedStaticDataset();
  return f.portal.state.portalRows[0];
}
const flush = () => new Promise(resolve => setImmediate(resolve));
const descendants = node => [node, ...node.children.flatMap(descendants)];

test("record URLs preserve the app/IPFS path, identify currency and source, and exclude unrelated state", () => {
  const f = fixture();
  const url = f.record.recordUrl({coin: "ltc", txid}, f.context.location.href, dataUrl), route = f.record.parseRoute(url);
  assert.ok(url.startsWith("https://chisel.example/ipfs/bafyApp/?mode=portal&coin=litecoin&txid="));
  assert.equal(route.coin, "litecoin"); assert.equal(route.txid, txid); assert.equal(route.dataUrl, dataUrl);
  assert.equal(new URL(url).searchParams.has("address"), false); assert.equal(new URL(url).hash, "");
  const evm = f.record.parseRoute(f.record.recordUrl({coin: "evm", sourceId: "evmGomez", txid, index: {chainId: "137"}}, url));
  assert.equal(evm.sourceId, "evmGomez"); assert.equal(evm.chainId, "137");
  assert.equal(f.record.parseRoute("https://chisel.example/?mode=portal"), null);
  for (const coin of ["unknown", "", "litecoin&senderWif=secret"]) assert.throws(() => f.record.parseRoute("https://chisel.example/?coin=" + encodeURIComponent(coin) + "&txid=" + txid));
  assert.throws(() => f.record.parseRoute("https://chisel.example/?coin=litecoin&txid=broken"));
});

test("compact Base58 links round-trip full hashes and fit an 80-byte Pages payload", () => {
  const f = fixture();
  for (const hex of ["00".repeat(32), "ff".repeat(32), "00".repeat(3) + "ab".repeat(29), txid]) {
    const url = f.record.compactRecordUrl({coin: "ltc", txid: hex}, "https://johnrigler.github.io/chisel/?mode=portal");
    assert.ok(Buffer.byteLength(url) <= 80);
    assert.equal(f.record.parseRoute(url).txid, hex);
    assert.equal(f.record.parseRoute(url).coin, "");
    assert.equal(f.record.parseRoute(f.record.compactRecordUrl({coin: "ltc", txid: hex}, url, true)).coin, "litecoin");
  }
  assert.throws(() => f.record.decodeTxid("z".repeat(44)));
  assert.throws(() => f.record.decodeTxid("1".repeat(33)));
  assert.throws(() => f.record.decodeTxid("0".repeat(43)));
  assert.ok(f.record.compactRecordUrl({coin:"ltc",txid}, f.context.location.href).startsWith("https://chisel.example/ipfs/bafyApp/#"));
});

test("unqualified fragment displays every matching record rather than selecting one currency", async () => {
  const f = fixture();
  const rows = [{coin:"litecoin",txid,summary:{title:"LTC match"}}, {coin:"bsv",txid,summary:{title:"BSV match"}}];
  f.context.location.href = f.record.compactRecordUrl(rows[0], f.context.location.href);
  const view = f.record.createController({document:f.context.document,state:{portalPage:1},
    lookup:async()=>rows, sourceUrl:()=>"", status:()=>{}});
  await view.bind();
  assert.match(f.nodes.get("portalRecordContent").textContent, /LTC match/);
  assert.match(f.nodes.get("portalRecordContent").textContent, /BSV match/);
  assert.equal(f.nodes.get("portalRecordContent").children.length, 2);
  view.back();
  assert.equal(f.nodes.get("portalRecordPage").hidden, true);
  assert.equal(new URL(f.context.location.href).hash, "");
});

test("shared links exclude API credentials, private hosts and token-bearing source URLs", () => {
  const f = fixture();
  for (const source of ["javascript:alert(1)", "https://user:secret@example.com/a.json", "https://example.com/a.json?token=secret",
    "http://127.0.0.1:7799/tx", "http://192.168.1.2/data/a.json", "http://localhost/data/a.json"]) {
    assert.equal(new URL(f.record.recordUrl({coin: "litecoin", txid}, f.context.location.href, source)).searchParams.has("data"), false);
  }
});

test("open and Back preserve the existing list nodes, page, filter, expansion and scroll with no network reads", async () => {
  const f = fixture(), row = addRow(f), list = f.nodes.get("portalTransactionList");
  const existing = new Element("article", f.context.document); list.appendChild(existing); list.scrollTop = 225;
  f.portal.state.portalPage = 4; f.portal.state.expandedRowKeys[row.key] = true;
  f.nodes.get("portalEvmWordSearch").value = "keep this filter";
  await f.portal.openRecord(row.key);
  assert.equal(f.nodes.get("portalListView").hidden, true); assert.equal(f.nodes.get("portalRecordPage").hidden, false);
  assert.match(f.nodes.get("portalRecordContent").textContent, /Testing/);
  assert.equal(f.record.parseRoute(f.context.location.href), null, 'ordinary record opening preserves the list URL');
  assert.ok(f.context.history.state.chiselTransientRecord);
  f.nodes.get("portalRecordCopyLink").onclick(); await flush();
  assert.equal(f.record.parseRoute(f.clipboard[0]).dataUrl, dataUrl);
  assert.equal(f.record.parseRoute(f.clipboard[0]).coin, "litecoin");
  assert.equal(f.record.parseRoute(f.clipboard[0]).txid, txid);
  f.nodes.get("portalRecordBack").onclick();
  assert.equal(f.nodes.get("portalListView").hidden, false); assert.equal(f.nodes.get("portalRecordPage").hidden, true);
  assert.equal(list.children[0], existing); assert.equal(list.scrollTop, 225); assert.equal(f.context.scrollY, 450);
  assert.equal(f.portal.state.portalPage, 4); assert.equal(f.portal.state.expandedRowKeys[row.key], true);
  assert.equal(f.nodes.get("portalEvmWordSearch").value, "keep this filter"); assert.equal(f.calls.length, 0);
  f.context.history.forward(); await flush();
  assert.equal(f.nodes.get("portalRecordPage").hidden, false); assert.equal(f.calls.length, 0);
});

test("a fresh record URL reads its direct JSON source without an index, Python or ledger request", async () => {
  const href = "https://chisel.example/?mode=portal&coin=litecoin&txid=" + txid + "&data=" + encodeURIComponent(dataUrl);
  const f = fixture(href, url => { assert.equal(url, dataUrl); return json(raw); });
  await f.portal.loadRecordFromUrl();
  assert.equal(f.portal.state.portalRows.length, 1); assert.equal(f.portal.state.portalRows[0].raw.txid, txid);
  assert.equal(f.nodes.get("portalRecordSource").href, dataUrl);
  assert.match(f.nodes.get("portalRecordContent").textContent, /Testing/);
  assert.deepEqual(f.calls, [dataUrl]);
  f.nodes.get("portalRecordBack").onclick();
  assert.equal(f.nodes.get("portalListView").hidden, false); assert.equal(new URL(f.context.location.href).searchParams.has("txid"), false);
});

test("a FileProxy record read shows a hit even when the annual index does not return a local path", async () => {
  const href = "https://chisel.example/?mode=portal&coin=litecoin&txid=" + txid;
  const f = fixture(href,url=>{
    const request = new URL(url);
    assert.match(request.pathname,/\/tx$/);
    assert.equal(request.searchParams.get("txid"),txid);
    assert.equal(request.searchParams.get("coin"),"litecoin");
    return json({ok:true,coin:"litecoin",json:raw,source:"annual-sqlite",path:""});
  });
  await f.portal.loadRecordFromUrl();
  const row=f.portal.state.portalRows[0];
  assert.equal(row.rawReadSource,"fileproxy");
  assert.equal(f.nodes.get("portalRecordStatus").textContent,"Read: FileProxy hit");
  assert.match(f.nodes.get("portalRecordContent").textContent,/Testing/);
  assert.equal(f.calls.length,1);
});

test("returning while a record is loading prevents a late completion from reopening the page", async () => {
  let release;
  const f = fixture(undefined, url => { assert.equal(url, dataUrl); return new Promise(resolve => { release = resolve; }); });
  const row = addRow(f, null), pending = f.portal.openRecord(row.key);
  await flush();
  f.nodes.get("portalRecordBack").onclick();
  release(json(raw)); await pending;
  assert.equal(f.nodes.get("portalRecordPage").hidden, true); assert.equal(f.nodes.get("portalListView").hidden, false);
  assert.equal(f.portal.state.portalRows.length, 1);
});

test("opening a record already loading in the background shares its pending read", async () => {
  let release;
  const f = fixture(undefined, url => { assert.equal(url, dataUrl); return new Promise(resolve => { release = resolve; }); });
  const row = addRow(f, null);
  row.localPath = "data/transactions/litecoin/" + txid + ".json";
  f.portal.state.config.backgroundHydrateTransactions = true;
  const background = f.portal.hydrateLocalRowsInBackground([row]);
  await flush();
  const opened = f.portal.openRecord(row.key);
  await flush();
  assert.equal(f.calls.length, 1);
  release(json(raw)); await Promise.all([opened, background]);
  assert.match(f.nodes.get("portalRecordStatus").textContent, /Read: public file.*FileProxy: persistence not checked/);
  assert.match(f.nodes.get("portalRecordContent").textContent, /Testing/);
  assert.equal(f.calls.length, 1);
});

function addQueuedRows(f, count = 8) {
  f.context.CHISEL_PORTAL_STARTER_DATA = {transactions: Array.from({length: count}, (_, i) => {
    const id = (i + 1).toString(16).padStart(64, "0");
    return {coin: "litecoin", txid: id, localPath: "data/transactions/litecoin/" + id + ".json",
      rawUrl: "https://records.example/" + id + ".json", summary: {title: "Queued record " + i}};
  })};
  f.portal.loadEmbeddedStaticDataset();
  Object.assign(f.portal.state.config, {backgroundHydrateTransactions: true, autoHydrateLocalTransactions: true,
    autoSaveFetchedTransactions: false, cacheFetchedTransactionsWithFileProxy: false});
  return f.portal.state.portalRows.slice();
}

test("a visible date lookup and record expansion share one transaction request", async () => {
  let release;
  const f = fixture("https://chisel.example/?mode=portal&content=all", () => new Promise(resolve => { release = resolve; }));
  const row = addQueuedRows(f, 1)[0];
  // Paint the list, then run its scheduled visible date/amount readers.
  const paint = Array.from(f.timers).find(([, timer]) => timer.ms === 0);
  assert.ok(paint); f.timers.delete(paint[0]); paint[1].callback();
  const readers = Array.from(f.timers).filter(([, timer]) => timer.ms === 0);
  for (const [id, timer] of readers) { f.timers.delete(id); timer.callback(); }
  await flush(); assert.equal(f.portal.state.pendingDateLookup[row.key], true);
  assert.equal(f.calls.length, 1);
  const opened = f.portal.openRecord(row.key); await flush(); assert.equal(f.calls.length, 1);
  release(json({...raw, txid: row.txid, status: {confirmed: true, block_time: 1788662610, block_height: 3172893}}));
  await opened; await flush();
  assert.equal(f.calls.length, 1); assert.equal(row.blockTime, 1788662610);
  assert.equal(f.portal.state.pendingDateLookup[row.key], undefined);
  assert.equal(f.portal.state.pendingHydration[row.key], undefined);
});

test("opening a queued record uses reserved capacity and shares the background transaction read", async () => {
  const releases = new Map();
  const f = fixture(undefined, url => new Promise(resolve => { releases.set(url, resolve); }));
  const rows = addQueuedRows(f), backgrounds = rows.map(row => f.portal.hydrateLocalRowsInBackground([row]));
  await flush(); assert.equal(f.calls.length, 5);
  const wanted = rows[7], url = wanted.staticRawUrl;
  assert.equal(f.calls.includes(url), false);
  const opened = f.portal.openRecord(wanted.key); await flush();
  assert.equal(f.calls.length, 6); assert.equal(f.calls.at(-1), url);
  releases.get(url)(json({...raw, txid: wanted.txid})); await opened;
  assert.equal(wanted.raw.txid, wanted.txid);
  for (const [url, release] of releases) release(json({...raw, txid: url.match(/([0-9a-f]{64})\.json$/)[1]}));
  await flush();
  for (const [url, release] of releases) release(json({...raw, txid: url.match(/([0-9a-f]{64})\.json$/)[1]}));
  await Promise.all(backgrounds);
  assert.equal(new Set(f.calls).size, rows.length); assert.equal(f.calls.length, rows.length);
});

test("reset drops queued reads and old completions cannot detach the new read for the same transaction", async () => {
  const releases = new Map();
  const f = fixture(undefined, url => new Promise(resolve => {
    if (!releases.has(url)) releases.set(url, []); releases.get(url).push(resolve);
  }));
  const oldRows = addQueuedRows(f), backgrounds = oldRows.map(row => f.portal.hydrateLocalRowsInBackground([row]));
  await flush(); assert.equal(f.calls.length, 5);
  const notes = f.portal.loadPortalAnnotation(oldRows[0], {force: true});
  f.portal.clearPortalStream("reset queue test"); await notes; await Promise.all(backgrounds);
  const fresh = addQueuedRows(f).find(row => row.txid === oldRows[0].txid), url = fresh.staticRawUrl;
  const opening = f.portal.openRecord(fresh.key); await flush();
  assert.equal(releases.get(url).length, 2); assert.equal(f.calls.length, 6);
  releases.get(url)[0](json({...raw, txid: fresh.txid})); await flush();
  assert.equal(fresh.raw, null);
  const reopened = f.portal.openRecord(fresh.key); await flush();
  assert.equal(releases.get(url).length, 2, "old cleanup cannot make a duplicate fetch necessary");
  releases.get(url)[1](json({...raw, txid: fresh.txid})); await Promise.all([opening, reopened]);
  assert.equal(fresh.raw.txid, fresh.txid); assert.equal(f.calls.length, 6, "obsolete queued transactions and notes never start");
  for (const [url, callbacks] of releases) for (const release of callbacks) release(json({...raw, txid: url.match(/([0-9a-f]{64})\.json$/)[1]}));
  await flush(); assert.equal(f.portal.state.portalRows.find(row => row.key === fresh.key), fresh);
});

test("JSON download contains the public transaction and lossless payloads without identity or receipt state", async () => {
  const f = fixture(), screenshot = JSON.parse(await readFile(new URL("fixtures/portal-binary-opreturn.json", import.meta.url), "utf8"));
  const row = addRow(f, {...screenshot, txid});
  row.publication = {ledgerState: "awaiting-ledger", summary: {}, secret: "exclude-publication-state"};
  row.senderWif = "exclude-key";
  await f.portal.openRecord(row.key);
  f.nodes.get("portalRecordDownload").onclick();
  const saved = JSON.parse(await f.blobs[0].text());
  assert.equal(saved.schema, "chisel-record-v1"); assert.equal(saved.raw.txid, txid);
  assert.equal(saved.opReturn[0].kind, "binary"); assert.equal(saved.opReturn[0].bytes, 80);
  assert.equal(Buffer.from(saved.opReturn[0].base64, "base64").toString("hex"), saved.opReturn[0].hex);
  assert.equal(saved.summary.opReturnText, "");
  assert.doesNotMatch(JSON.stringify(saved), /exclude-key|exclude-publication-state|ledgerState/);
  assert.match(f.context.document.clicks[0].download, /^chisel-litecoin-[a-f0-9]{64}\.json$/);
  assert.equal(f.nodes.get("portalRecordPage").classList.contains("isAwaitingLedger"), true);
});

test("FileProxy notes round-trip across browsers and export without rewriting transaction data", async () => {
  let saved = null;
  const responder = (url, options) => {
    if (url.endsWith("/save")) {
      const body = JSON.parse(options.body);
      assert.equal(body.path, "data/annotations/litecoin/" + txid + ".json");
      saved = JSON.parse(body.text);
      return json({ok: true, path: body.path});
    }
    return saved && url.includes("/fileproxy/raw?") ? json(saved) : json({}, 404);
  };
  const first = fixture(undefined, responder), row = addRow(first), before = JSON.stringify(row.raw);
  await first.portal.loadPortalAnnotation(row, {force: true});
  await first.portal.savePortalAnnotationToFileProxy(row, {note: "The trapezoid analysis", metadata: {title: "Trapezoid"}});
  assert.equal(saved.coin, "litecoin"); assert.equal(saved.txid, txid);
  assert.equal(first.portal.displayTitleForRow(row), "Trapezoid"); assert.equal(JSON.stringify(row.raw), before);
  const second = fixture(undefined, responder), copy = addRow(second);
  await second.portal.loadPortalAnnotation(copy, {force: true});
  assert.equal(second.portal.state.fileProxyAvailable, true, "successful shared note read establishes connectivity");
  await second.portal.openRecord(copy.key);
  assert.match(second.nodes.get("portalRecordContent").textContent, /The trapezoid analysis/);
  second.nodes.get("portalRecordDownload").onclick();
  const packet = JSON.parse(await second.blobs[0].text());
  assert.equal(packet.notes.note, "The trapezoid analysis"); assert.equal(packet.notes.metadata.title, "Trapezoid");
});

test("note controls require confirmed FileProxy connectivity", async () => {
  const f = fixture(), row = addRow(f);
  const content = f.nodes.get("portalRecordContent");
  await f.portal.openRecord(row.key);
  assert.equal(descendants(content).filter(node => node.tagName === "textarea").length, 0);
  f.portal.state.fileProxyAvailable = true;
  paint(f);
  assert.equal(descendants(content).filter(node => node.tagName === "textarea").length, 2);
});

test("published translations open in disconnected records and keep editing controls hidden", async () => {
  const f = fixture(), row = addRow(f);
  const note = JSON.parse(await readFile(new URL("../data-bundled/annotations/mvc/d185721103574860a8f6995eeb0b55c56b099d06f86c50f6e2e6d9ca7d2ce362.json", import.meta.url), "utf8"));
  await f.portal.openRecord(row.key);
  assert.ok(!byClass(f.nodes.get("portalRecordContent"), "portalTranslation"));
  f.portal.setPortalAnnotation(row, note);
  paint(f);
  const content = f.nodes.get("portalRecordContent"), block = byClass(content, "portalAnnotationBlock");
  const translation = byClass(content, "portalTranslation");
  assert.equal(translation.children[0].textContent, "English translation");
  assert.match(translation.children[1].textContent, /Reporting context/);
  assert.ok(byClass(block, "portalAnnotationText").hidden, "Notes does not duplicate a visible translation");
  assert.ok(!block.open, "ordinary Notes stays separate");
  const marker = byClass(content, "portalNotepadMark");
  const editor = block.children.find(node => node.tagName === "details" && descendants(node).some(child => child.tagName === "textarea"));
  assert.ok(marker.hidden && editor.hidden, "no disconnected write controls");
});

test("ordinary HTTP notes load when Python is unavailable and newer browser notes survive older mirrors", async () => {
  let document;
  const f = fixture(undefined, url => {
    if (url.includes("/fileproxy/")) throw new TypeError("Python unavailable");
    if (url.includes("/data-bundled/annotations/")) return json(document);
    return json({}, 404);
  });
  const row = addRow(f);
  f.portal.state.config.autoLoadTransactionNotes = true;
  document = f.context.CHISEL_PORTAL_NOTES.documentFor(row, {note: "Published HTTP context", metadata: {title: "Trapezoid"}, updatedAt: 10});
  await f.portal.loadPortalAnnotation(row);
  assert.equal(f.portal.getPortalAnnotation(row).note, "Published HTTP context");
  const calls = f.calls.length; await f.portal.loadPortalAnnotation(row); assert.equal(f.calls.length, calls);
  f.portal.setPortalAnnotation(row, {note: "A newer browser edit"});
  await f.portal.loadPortalAnnotation(row, {force: true});
  assert.equal(f.portal.getPortalAnnotation(row).note, "A newer browser edit");
});

test("a concurrently edited shared note is detected before writing and the draft remains intact", async () => {
  let document;
  const f = fixture(undefined, url => { assert.ok(url.includes("/fileproxy/raw?")); return json(document); });
  const row = addRow(f), N = f.context.CHISEL_PORTAL_NOTES;
  document = N.documentFor(row, {note: "Original shared note", updatedAt: 10});
  await f.portal.loadPortalAnnotation(row, {force: true});
  row.annotationDraft = {note: "Unsent work", metadataText: "", dirty: true};
  document = N.documentFor(row, {note: "Someone else's newer edit", updatedAt: 20});
  await assert.rejects(f.portal.savePortalAnnotationToFileProxy(row, {note: "Unsent work"}), /shared note changed/);
  assert.equal(row.annotationDraft.note, "Unsent work");
  assert.equal(f.portal.getPortalAnnotation(row).note, "Original shared note");
  assert.equal(f.calls.some(url => url.endsWith("/save")), false);
});

test("a failed FileProxy save preserves both the previous note and the unsent draft", async () => {
  let document;
  const f = fixture(undefined, url => url.endsWith("/save") ? json({ok: false, error: "disk full"}, 500) : json(document));
  const row = addRow(f);
  document = f.context.CHISEL_PORTAL_NOTES.documentFor(row, {note: "Saved note", updatedAt: 10});
  await f.portal.loadPortalAnnotation(row, {force: true});
  row.annotationDraft = {note: "Unsent work", metadataText: "", dirty: true};
  await assert.rejects(f.portal.savePortalAnnotationToFileProxy(row, {note: "Unsent work"}), /disk full/);
  assert.equal(f.portal.getPortalAnnotation(row).note, "Saved note"); assert.equal(row.annotationDraft.note, "Unsent work");
});

test("the two-field editor retains an active draft during background rendering and rejects invalid metadata", async () => {
  const f = fixture(), row = addRow(f);
  f.portal.state.fileProxyAvailable = true; // simulate a confirmed connection for editor tests
  f.portal.setPortalAnnotation(row, {category: "old category", note: "Original note", fix: "A follow-up"});
  await f.portal.openRecord(row.key);
  const content = f.nodes.get("portalRecordContent"), controls = descendants(content);
  const fields = controls.filter(node => node.tagName === "textarea");
  assert.equal(fields.length, 2); assert.match(fields[0].value, /old category/); assert.match(fields[0].value, /A follow-up/);
  fields[0].value = "Keep my typing"; fields[0].oninput(); fields[0].focus();
  f.portal.setPortalAnnotation(row, {note: "A background update"});
  for (const [key, timer] of [...f.timers]) if (timer.ms === 0) { f.timers.delete(key); timer.callback(); }
  assert.ok(descendants(content).includes(fields[0])); assert.equal(fields[0].value, "Keep my typing");
  assert.match(byClass(content, "portalAnnotationText").textContent, /A background update/);
  fields[1].value = "invalid JSON"; fields[1].oninput();
  const save = descendants(content).find(node => node.textContent === "SAVE IN BROWSER");
  save.onclick({preventDefault() {}, stopPropagation() {}});
  assert.equal(f.portal.getPortalAnnotation(row).note, "A background update");
  assert.equal(row.annotationDraft.note, "Keep my typing"); assert.equal(row.annotationDraft.metadataText, "invalid JSON");
});

function paint(f) {
  const handle = f.portal.state.portalRenderHandle, timer = f.timers.get(handle);
  assert.ok(timer, "a Portal render was requested");
  f.timers.delete(handle); timer.callback();
}
function streamFixture(count = 2) {
  const f = fixture();
  f.portal.state.fileProxyAvailable = true; // tests exercise connected note editors
  Object.assign(f.portal.state.config, {autoFetchVisibleTransactionDates: false, autoFetchVisibleTransactionAmounts: false, portalPageSize: 2});
  f.context.CHISEL_PORTAL_STARTER_DATA = {transactions: Array.from({length: count}, (_, i) => ({coin: "litecoin", txid: (i + 1).toString(16).padStart(64, "0"),
    raw: {...raw, txid: (i + 1).toString(16).padStart(64, "0")}, summary: {title: "Record " + i, blockTime: 1700000000 - i * 100}}))};
  f.portal.loadEmbeddedStaticDataset(); paint(f);
  return f;
}
function refreshStream(f) {
  f.portal.state.staticDatasetLoaded = false;
  f.portal.loadEmbeddedStaticDataset(); paint(f);
}
const byClass = (node, name) => descendants(node).find(child => child.classList.contains(name));

function carriedText(text, n = 0) {
  const bytes = Buffer.from(text), size = bytes.length;
  const prefix = size < 76 ? Buffer.from([size]) : size <= 255 ? Buffer.from([76, size]) : Buffer.from([77, size & 255, size >> 8]);
  return {n, value: 0, scriptpubkey: "006a" + prefix.toString("hex") + bytes.toString("hex")};
}

function contentWithExistingQr(f, row) {
  // These cases inspect payload rendering; use an already-mounted QR control.
  const qr = new Element("button", f.context.document);
  qr.dataset.transactionId = "litecoin:" + row.txid;
  f.nodes.set("portalRecordToolbar", {querySelector() { return qr; }});
  const content = new Element("div", f.context.document);
  f.portal.appendPortalInlineDetails(content, row, {recordPage: true});
  return content;
}

test("media JSON has a compact feed entry and a sourced format card instead of dumping presentation fields", async () => {
  const f = fixture(), value = {p: "synthetic-media-v1", title: "Example image", image: "data:image/png;base64,AAAA", style: {maskImage: "radial-gradient(black, transparent)"}};
  const row = addRow(f, {...raw, vout: [carriedText(JSON.stringify(value)), carriedText("A separate readable note", 1)]});
  row.summary = {title: JSON.stringify(value)};
  const feed = f.portal.renderStreamItem(null, row).textContent;
  assert.match(feed, /Image & presentation record/); assert.match(feed, /declares synthetic-media-v1/);
  assert.match(feed, /A separate readable note/); assert.doesNotMatch(feed, /radial-gradient|base64|maskImage/);
  const content = contentWithExistingQr(f, row);
  const card = byClass(content, "portalJsonPayload");
  assert.match(card.textContent, new RegExp(txid + ":0"));
  assert.match(card.textContent, /Declared format: synthetic-media-v1 \(from the payload\)/);
  assert.match(card.textContent, /Fields: p, title, image, style/);
  const details = descendants(card).find(node => node.tagName === "details" && descendants(node).some(child => child.tagName === "pre"));
  assert.ok(!details.open); assert.match(details.textContent, /radial-gradient/);
  const guide = descendants(card).find(node => node.tagName === "a");
  assert.equal(guide.href, "https://johnrigler.github.io/commons/reading/formats/ledger-media.html#json-records");
  const source = descendants(card).find(node => node.tagName === "pre");
  assert.deepEqual(JSON.parse(source.textContent), value);
});

test("HTML presentation gets an inert source entry and does not become record-page prose or executable markup", async () => {
  const f = fixture(), html = '<html><style>body {opacity:0}</style><img src="https://images.example/a.png" onerror="alert(1)"><script>alert(2)</script></html>';
  const row = addRow(f, {...raw, vout: [carriedText(html)]}); row.summary = {title: html};
  const feed = f.portal.renderStreamItem(null, row).textContent;
  assert.match(feed, /HTML presentation record/); assert.doesNotMatch(feed, /opacity|onerror|alert/);
  const content = contentWithExistingQr(f, row);
  const card = byClass(content, "portalJsonPayload");
  assert.equal(card.dataset.payloadKind, "html");
  assert.equal(descendants(card).find(node => node.tagName === "pre").textContent, html);
  assert.equal(descendants(card).filter(node => ["script", "style", "iframe", "img"].includes(node.tagName)).length, 0);
  assert.ok(!byClass(content, "portalRecordText"));
});

test("cached structured summaries are compact before hydration and plain UTF-8 prose remains unchanged", () => {
  const f = fixture(), row = addRow(f, null);
  row.summary.opReturnText = '{"schema":"example","css":"body { color: red; }"}';
  let feed = f.portal.renderStreamItem(null, row).textContent;
  assert.match(feed, /Presentation metadata/); assert.doesNotMatch(feed, /color: red/);
  row.summary = {title: "A note", opReturnText: "Ordinary prose with <svg> as a literal example. Καλημέρα."};
  feed = f.portal.renderStreamItem(null, row).textContent;
  assert.match(feed, /Ordinary prose with <svg> as a literal example. Καλημέρα./);
});

test("BSV_SECTION_1 is named from its observed shape and its format tag filters the loaded catalog", () => {
  const f = fixture(), section = {p: "BSV_SECTION_1", s: "example", t: 1700000000000, f: [{title: "Example item"}]};
  const row = addRow(f, {...raw, vout: [carriedText(JSON.stringify(section))]});
  const item = f.portal.renderStreamItem(null, row), tag = byClass(item, "portalFormatTag");
  assert.match(tag.textContent, /BSV section feed · BSV_SECTION_1/);
  assert.equal(f.context.CHISEL_PORTAL_JSON.describe({p: "BSV_SECTION_1", f: "not an array"}), null);
  tag.onclick({preventDefault() {}, stopPropagation() {}});
  assert.equal(f.nodes.get("portalEvmWordSearch").value, "format:BSV_SECTION_1");
  assert.equal(f.portal.state.portalPage, 1);
  paint(f);
  assert.equal(f.nodes.get("portalTransactionList").children.length, 1);
});

test("an unrelated history update preserves mounted rows, an open editor, caret, payload control and disclosure", async () => {
  const f = streamFixture(), list = f.nodes.get("portalTransactionList"), row = f.portal.state.portalRows[0];
  const item = list.children[0], toggle = byClass(item, "portalExpandButton");
  await toggle.onclick({preventDefault() {}, stopPropagation() {}}); paint(f);
  const details = byClass(item, "portalInlineDetails"), fields = descendants(details).filter(node => node.tagName === "textarea");
  const editor = fields[0].closest(".portalAnnotationBlock").children.find(node => node.tagName === "details" && descendants(node).includes(fields[0]));
  editor.open = true; fields[0].value = "Typing through a ledger refresh"; fields[0].oninput(); fields[0].focus(); fields[0].selectionStart = 8; fields[0].selectionEnd = 12;
  const payload = descendants(details).find(node => node.tagName === "select"); payload.value = "hex"; payload.onchange();
  const drawer = byClass(details, "portalInlineDrawer"); drawer.open = true;
  const neighbor = list.children[1]; f.portal.setPortalAnnotation(f.portal.state.portalRows[1], {metadata: {title: "Updated neighbor"}});
  refreshStream(f);
  assert.equal(list.children[0], item); assert.equal(list.children[1], neighbor);
  assert.equal(byClass(item, "portalExpandButton"), toggle); assert.equal(byClass(item, "portalInlineDetails"), details);
  assert.equal(f.context.document.activeElement, fields[0]); assert.equal(fields[0].value, "Typing through a ledger refresh");
  assert.equal(fields[0].selectionStart, 8); assert.equal(fields[0].selectionEnd, 12); assert.equal(editor.open, true);
  assert.ok(descendants(details).includes(payload)); assert.equal(payload.value, "hex"); assert.equal(drawer.open, true);
  assert.match(neighbor.textContent, /Updated neighbor/); assert.equal(row.annotationDraft.dirty, true);
});

test("unverified saved rows are navy; ledger-observed rows become black without replacing the row", () => {
  const f = streamFixture(), list = f.nodes.get("portalTransactionList");
  const row = f.portal.state.portalRows[0], item = list.children[0];
  assert.equal(row.ledgerObserved, undefined);
  assert.equal(item.classList.contains("isAwaitingLedger"), true);
  assert.equal(item.dataset.ledgerState, "awaiting-ledger");
  assert.match(item.getAttribute("aria-label"), /block status unknown|not yet confirmed/i);
  row.ledgerObserved = true; // the store/ledger adapter tests cover who may establish this flag
  refreshStream(f);
  assert.equal(list.children[0], item);
  assert.equal(item.classList.contains("isAwaitingLedger"), false);
  assert.equal(item.classList.contains("isLedgerSeen"), true);
  assert.equal(item.dataset.ledgerState, "seen");
});

test("direct record pages use the same navy-to-black ledger display rule", async () => {
  const f = fixture(), row = addRow(f), page = f.nodes.get("portalRecordPage");
  await f.portal.openRecord(row.key);
  assert.equal(page.classList.contains("isAwaitingLedger"), true);
  row.ledgerObserved = true;
  await f.portal.openRecord(row.key);
  assert.equal(page.classList.contains("isAwaitingLedger"), false);
});

test("a changed transaction updates its own date, ledger state and amounts without replacing its editor", async () => {
  const f = streamFixture(), list = f.nodes.get("portalTransactionList"), row = f.portal.state.portalRows[0], item = list.children[0];
  row.publication = {ledgerState: "awaiting", submittedAt: 1700000001, summary: {}, metadata: {}}; refreshStream(f);
  await byClass(item, "portalExpandButton").onclick({preventDefault() {}, stopPropagation() {}}); paint(f);
  const note = descendants(item).find(node => node.tagName === "textarea"); note.value = "Unsent note"; note.oninput(); note.focus();
  const beforeTime = byClass(item, "portalStreamTime").textContent;
  row.publication.ledgerState = "seen";
  const incoming = f.context.CHISEL_PORTAL_STARTER_DATA.transactions[0];
  incoming.summary.blockTime += 3600;
  incoming.raw = {...incoming.raw, vin: [{prevout: {value: 100000, scriptpubkey_address: "LSource"}}],
    vout: [...raw.vout, {value: 99000, scriptpubkey_address: row.index.address}]};
  refreshStream(f);
  assert.equal(list.children[0], item); assert.ok(item.classList.contains("isLedgerSeen")); assert.equal(item.dataset.ledgerState, "seen");
  assert.notEqual(byClass(item, "portalStreamTime").textContent, beforeTime);
  assert.match(byClass(item, "portalStreamFinance").textContent, /\+0\.00099000 LTC/);
  assert.equal(descendants(item).find(node => node.tagName === "textarea"), note);
  assert.equal(note.value, "Unsent note"); assert.equal(f.context.document.activeElement, note);
});

test("shared note updates retain the dirty editor and its live save handler while refreshing displayed text", async () => {
  const f = streamFixture(), row = f.portal.state.portalRows[0], item = f.nodes.get("portalTransactionList").children[0];
  await byClass(item, "portalExpandButton").onclick({preventDefault() {}, stopPropagation() {}}); paint(f);
  const fields = descendants(item).filter(node => node.tagName === "textarea"), save = descendants(item).find(node => node.textContent === "SAVE IN BROWSER");
  fields[0].value = "My draft"; fields[0].oninput(); fields[1].value = '{"title":"My metadata"}'; fields[1].oninput(); fields[0].focus();
  f.portal.setPortalAnnotation(row, {note: "New shared text"}); refreshStream(f);
  assert.match(byClass(item, "portalAnnotationText").textContent, /New shared text/);
  assert.equal(descendants(item).find(node => node.textContent === "SAVE IN BROWSER"), save);
  save.onclick({preventDefault() {}, stopPropagation() {}}); paint(f);
  assert.equal(f.portal.getPortalAnnotation(row).note, "My draft"); assert.equal(f.portal.getPortalAnnotation(row).metadata.title, "My metadata");
  assert.equal(row.annotationDraft, null); assert.equal(fields[0].value, "My draft");
});

test("a running note function keeps its iframe, canvas and pending execution across its own record updates", async () => {
  const f = streamFixture(), row = f.portal.state.portalRows[0], item = f.nodes.get("portalTransactionList").children[0];
  f.portal.setPortalAnnotation(row, {note: "Drawing", metadata: {runtime: "canvas", canonicalJavaScript: "function draw(canvas){return canvas;}", entry: "draw"}});
  await byClass(item, "portalExpandButton").onclick({preventDefault() {}, stopPropagation() {}}); paint(f);
  const runtime = byClass(item, "portalNoteFunction"), frame = descendants(runtime).find(node => node.tagName === "iframe"), canvas = byClass(runtime, "portalNoteFunctionCanvas");
  const run = descendants(runtime).find(node => node.textContent === "RUN FUNCTION"); run.onclick();
  const timeout = Array.from(f.timers).find(([, timer]) => timer.ms === 6000)?.[0]; assert.ok(timeout); assert.equal(run.disabled, true);
  f.portal.setPortalAnnotation(row, {...f.portal.getPortalAnnotation(row), note: "A changed note, same function"});
  f.context.CHISEL_PORTAL_STARTER_DATA.transactions[0].summary.title = "New title"; refreshStream(f);
  assert.equal(byClass(item, "portalNoteFunction"), runtime); assert.ok(descendants(runtime).includes(frame)); assert.ok(descendants(runtime).includes(canvas));
  assert.equal(run.disabled, true); assert.equal(f.timers.has(timeout), true); assert.match(runtime.textContent, /Running function/);
  await byClass(item, "portalExpandButton").onclick({preventDefault() {}, stopPropagation() {}}); paint(f);
  assert.equal(f.timers.has(timeout), false); assert.equal(frame.parentNode, null); assert.equal(f.events.has("message"), false);
});

test("a changed function disposes its old runtime but keeps the open editor and row", async () => {
  const f = streamFixture(), row = f.portal.state.portalRows[0], item = f.nodes.get("portalTransactionList").children[0];
  f.portal.setPortalAnnotation(row, {metadata: {canonicalJavaScript: "function draw(canvas){return canvas;}", entry: "draw"}});
  await byClass(item, "portalExpandButton").onclick({preventDefault() {}, stopPropagation() {}}); paint(f);
  const runtime = byClass(item, "portalNoteFunction"), frame = descendants(runtime).find(node => node.tagName === "iframe"), note = descendants(item).find(node => node.tagName === "textarea");
  descendants(runtime).find(node => node.textContent === "RUN FUNCTION").onclick();
  f.portal.setPortalAnnotation(row, {metadata: {canonicalJavaScript: "function draw(canvas){canvas.width=200;}", entry: "draw"}}); refreshStream(f);
  assert.notEqual(byClass(item, "portalNoteFunction"), runtime); assert.equal(frame.parentNode, null);
  assert.equal(descendants(item).find(node => node.tagName === "textarea"), note); assert.equal(f.nodes.get("portalTransactionList").children[0], item);
  assert.equal(Array.from(f.timers.values()).some(timer => timer.ms === 6000), false);
});

test("record-page background changes retain the running function and its existing note controls", async () => {
  const f = streamFixture(), row = f.portal.state.portalRows[0];
  f.portal.setPortalAnnotation(row, {metadata: {canonicalJavaScript: "function draw(canvas){return canvas;}", entry: "draw"}});
  await f.portal.openRecord(row);
  const content = f.nodes.get("portalRecordContent"), runtime = byClass(content, "portalNoteFunction"), note = descendants(content).find(node => node.tagName === "textarea");
  const run = descendants(runtime).find(node => node.textContent === "RUN FUNCTION"); run.onclick();
  f.portal.setPortalAnnotation(row, {...f.portal.getPortalAnnotation(row), metadata: {...f.portal.getPortalAnnotation(row).metadata, title: "Changed while running"}}); refreshStream(f);
  assert.match(content.textContent, /Changed while running/); assert.equal(byClass(content, "portalNoteFunction"), runtime);
  assert.equal(descendants(content).find(node => node.tagName === "textarea"), note); assert.equal(run.disabled, true);
  f.nodes.get("portalRecordBack").onclick(); if (f.portal.state.portalRenderScheduled) paint(f);
  assert.equal(f.nodes.get("portalListView").hidden, false);
});

test("keyed ordering preserves a focused row while inserting, sorting and removing its siblings", () => {
  const f = fixture(), doc = f.context.document, list = doc.createElement("div"), disposed = [], moves = [], originalInsert = list.insertBefore;
  list.insertBefore = function (node, before) { if (node.parentNode === list) moves.push(node.dataset.key); return originalInsert.call(this, node, before); };
  const renderer = f.context.CHISEL_PORTAL_VIEW.createList({key: row => row.key,
    create(row) { const node = doc.createElement("article"); node.dataset.key = row.key; return node; }, update() {}, dispose: node => disposed.push(node.dataset.key)});
  const [a, b, c, d] = ["a", "b", "c", "d"].map(key => ({key}));
  renderer.render(list, [a, b, c]); const focused = list.children[1]; focused.focus();
  renderer.render(list, [c, d, b, a]);
  assert.deepEqual(list.children.map(node => node.dataset.key), ["c", "d", "b", "a"]); assert.equal(list.children[2], focused);
  assert.equal(moves.includes("b"), false); assert.equal(doc.activeElement, focused);
  renderer.render(list, [d, b]); assert.equal(list.children[1], focused); assert.deepEqual(disposed.sort(), ["a", "c"]);
  renderer.render(list, [{key: "b"}]); assert.notEqual(list.children[0], focused); assert.deepEqual(disposed.sort(), ["a", "b", "c", "d"]);
});

test("keyed rendering keeps the visible scroll anchor after a new transaction is inserted above it", () => {
  const f = fixture(), doc = f.context.document, list = doc.createElement("div"); list.getBoundingClientRect = () => ({top: 0, bottom: 100});
  const renderer = f.context.CHISEL_PORTAL_VIEW.createList({key: row => row.key, create(row) {
    const node = doc.createElement("article"); node.dataset.key = row.key;
    node.getBoundingClientRect = () => { const top = list.children.indexOf(node) * 40 - list.scrollTop; return {top, bottom: top + 40}; };
    return node;
  }, update() {}});
  const [a, b, c, d] = ["a", "b", "c", "d"].map(key => ({key}));
  renderer.render(list, [a, b, c]); list.scrollTop = 45; const visible = list.children[1], top = visible.getBoundingClientRect().top;
  renderer.render(list, [d, a, b, c]);
  assert.equal(visible.getBoundingClientRect().top, top); assert.equal(list.scrollTop, 85);
});

test("same-source thumbnails and the expanded media image remain mounted when the record text changes", async () => {
  const f = streamFixture(), row = f.portal.state.portalRows[0], item = f.nodes.get("portalTransactionList").children[0];
  const media = {title: "Video", url: "https://youtu.be/jNQXAC9IVRw", thumbnailUrl: "https://images.example/video.png"};
  f.portal.setPortalAnnotation(row, {metadata: {media}}); refreshStream(f);
  await byClass(item, "portalExpandButton").onclick({preventDefault() {}, stopPropagation() {}}); paint(f);
  const thumb = byClass(item, "portalStreamThumbImage"), hero = byClass(item, "portalEvmMediaThumb"); assert.ok(thumb); assert.ok(hero);
  f.portal.setPortalAnnotation(row, {note: "More context", metadata: {title: "Updated title", media}}); refreshStream(f);
  assert.equal(byClass(item, "portalStreamThumbImage"), thumb); assert.equal(byClass(item, "portalEvmMediaThumb"), hero);
  assert.match(item.textContent, /Updated title/);
});

test("pagination reuses focused page controls and disposes only the rows leaving the visible page", async () => {
  const f = streamFixture(4), list = f.nodes.get("portalTransactionList"), doc = f.context.document;
  const controls = doc.createElement("div"); f.nodes.set("portalPageControls", controls); refreshStream(f);
  const next = descendants(controls).find(node => node.getAttribute("aria-label") === "Next page"); next.focus(); refreshStream(f);
  assert.equal(descendants(controls).find(node => node.getAttribute("aria-label") === "Next page"), next); assert.equal(doc.activeElement, next);
  const old = list.children[0], row = f.portal.state.portalRows[0];
  f.portal.setPortalAnnotation(row, {metadata: {canonicalJavaScript: "function draw(canvas){return canvas;}", entry: "draw"}});
  await byClass(old, "portalExpandButton").onclick({preventDefault() {}, stopPropagation() {}}); paint(f);
  const frame = descendants(old).find(node => node.tagName === "iframe"); assert.ok(frame);
  next.onclick();
  assert.equal(f.portal.state.portalPage, 2); assert.equal(list.children.includes(old), false); assert.equal(frame.parentNode, null);
  assert.deepEqual(list.children.map(node => node.dataset.key), Array.from(f.portal.state.portalRows.slice(2, 4), row => row.key));
  assert.equal(Object.keys(f.portal.state.expandedRowKeys).length, 0);
});

test("resetting a stream with the same transaction ID creates a fresh view and disposes the old function", async () => {
  const f = streamFixture(), row = f.portal.state.portalRows[0], list = f.nodes.get("portalTransactionList"), old = list.children[0];
  f.portal.setPortalAnnotation(row, {metadata: {canonicalJavaScript: "function draw(canvas){return canvas;}", entry: "draw"}});
  await byClass(old, "portalExpandButton").onclick({preventDefault() {}, stopPropagation() {}}); paint(f);
  const frame = descendants(old).find(node => node.tagName === "iframe");
  f.portal.clearPortalStream(); f.portal.loadEmbeddedStaticDataset(); paint(f);
  assert.notEqual(f.portal.state.portalRows[0], row); assert.notEqual(list.children[0], old);
  assert.equal(frame.parentNode, null); assert.equal(byClass(list.children[0], "portalInlineDetails"), undefined);
});

test("a static image that reached its fallback source is retained when its logical source list is unchanged", () => {
  const f = fixture(), doc = f.context.document, mounted = doc.createElement("div"), next = doc.createElement("div");
  const image = doc.createElement("img"), incoming = doc.createElement("img");
  image.dataset.portalImageSource = incoming.dataset.portalImageSource = "https://first.example/image.png|https://fallback.example/image.png";
  image.src = "https://fallback.example/image.png"; incoming.src = "https://first.example/image.png";
  image.setAttribute("src", image.src); incoming.setAttribute("src", incoming.src);
  mounted.appendChild(image); next.appendChild(incoming);
  f.context.CHISEL_PORTAL_VIEW.patchChildren(mounted, next);
  assert.equal(mounted.firstChild, image); assert.equal(image.src, "https://fallback.example/image.png");
  assert.equal(image.getAttribute("src"), "https://fallback.example/image.png");
});

function bsvPaginationFixture(count, responder) {
  // These synthetic transactions intentionally have no payload. Test pagination in All tx mode.
  const f = fixture('https://chisel.example/?mode=portal&content=all', responder), doc = f.context.document;
  const controls = doc.createElement('div');
  f.nodes.set('portalPageControls', controls);
  f.nodes.set('portalExplorerCount', doc.createElement('span'));
  Object.assign(f.portal.state.config, {autoFetchVisibleTransactionDates: false, autoFetchVisibleTransactionAmounts: false, portalPageSize: 20});
  f.portal.state.portalSourceFilters.litecoin = false;
  f.context.CHISEL_PORTAL_STARTER_DATA = {transactions: [
    ...Array.from({length: count}, (_, i) => ({coin: 'bsv', txid: (i + 1).toString(16).padStart(64, '0'), summary: {title: 'BSV record ' + i, blockTime: 1700000000 - i * 100}})),
    {coin: 'litecoin', txid: 'ff'.repeat(32), summary: {title: 'Other chain', blockTime: 1800000000}}
  ]};
  f.portal.loadEmbeddedStaticDataset(); paint(f);
  const navigate = label => {
    const button = descendants(controls).find(node => node.getAttribute('aria-label') === label);
    assert.ok(button); assert.equal(button.disabled, false);
    button.onclick();
  };
  return {...f, controls, navigate};
}

test('twelve BSV transactions are labelled as one page with disabled navigation', () => {
  const f = bsvPaginationFixture(12);
  assert.equal(f.nodes.get('portalExplorerCount').textContent, '12 BSV transactions · Page 1 of 1');
  assert.match(f.controls.textContent, /Page 1 of 1 · Records 1–12 of 12/);
  for (const label of ['First page', 'Previous page', 'Next page', 'Last page']) {
    assert.equal(descendants(f.controls).find(node => node.getAttribute('aria-label') === label).disabled, true);
  }
  assert.equal(f.nodes.get('portalTransactionList').children.length, 12);
});

test('filtered BSV navigation advances and returns across refreshed page buttons', () => {
  const f = bsvPaginationFixture(41), list = f.nodes.get('portalTransactionList');
  assert.match(f.controls.textContent, /Page 1 of 3/);
  const first = list.children[0].dataset.key;
  f.navigate('Next page');
  assert.equal(f.portal.state.portalPage, 2);
  assert.match(f.nodes.get('portalExplorerCount').textContent, /41 BSV transactions · Page 2 of 3 · showing 21–40/);
  assert.notEqual(list.children[0].dataset.key, first);
  assert.ok(list.children.every(node => node.dataset.key.startsWith('bsv:')));
  refreshStream(f);
  assert.equal(f.portal.state.portalPage, 2);
  f.navigate('Next page');
  assert.equal(f.portal.state.portalPage, 3); assert.equal(list.children.length, 1);
  assert.equal(descendants(f.controls).find(node => node.getAttribute('aria-label') === 'Next page').disabled, true);
  f.navigate('Previous page');
  assert.equal(f.portal.state.portalPage, 2); assert.equal(list.children.length, 20);
  f.navigate('Previous page');
  assert.equal(f.portal.state.portalPage, 1); assert.equal(list.children[0].dataset.key, first);
});

test('an unrelated EVM catalog refresh preserves the current BSV page', async () => {
  const f = bsvPaginationFixture(41, () => json({ok: true, transactions: []}));
  Object.assign(f.portal.state.config, {includeEvmGomez: true, includeEvmJethro: false, includeEvmPolygonThunderword: false});
  f.navigate('Next page');
  await f.portal.loadSelectedEvmCatalogs({reset: false}); paint(f);
  assert.equal(f.portal.state.portalPage, 2);
  assert.match(f.controls.textContent, /Page 2 of 3/);
  assert.ok(f.nodes.get('portalTransactionList').children.every(node => node.dataset.key.startsWith('bsv:')));
});

test("Chisel and Thunderword qualified URLs and Facebook shares retain their source and chain", () => {
  const f = fixture();
  const url = "https://johnrigler.github.io/chisel/";
  for (const sourceId of ["evmChisel","evmPolygonThunderword"]) {
    const row = {coin:"evm",sourceId,txid,index:{chainId:"137"}};
    const route = f.record.parseRoute(f.record.recordUrl(row,url));
    assert.equal(route.sourceId,sourceId);
    assert.equal(route.chainId,"137");
    const share = new URL(f.record.facebookShareUrl(row,"https://rigler.org/fileproxy"));
    assert.equal(share.searchParams.get("source"),sourceId);
    assert.equal(share.searchParams.get("chain"),"137");
  }
});

test("raw BSV JSON downloads locally without FileProxy or any network request", async () => {
  const f = fixture(undefined, () => { throw Error("offline"); });
  const raw = {txid,vin:[],vout:[{value:0,scriptpubkey:"6a0454657374"}],provider:{partial:true}};
  const row = {coin:"bsv",txid,raw,summary:{title:"Test"},privateKey:"not part of the export"};
  const filename = f.portal.downloadRawTransactionJson(row);
  assert.equal(filename,"chisel-bsv-"+txid+"-raw.json");
  assert.equal(f.context.document.clicks[0].download,filename);
  assert.deepEqual(JSON.parse(await f.blobs[0].text()),raw);
  assert.equal(f.calls.length,0);
});

test("shared media renderer omits empty thumbnails and removes failed images without losing URLs", () => {
  const f = fixture(), doc = f.context.document;
  const source = sources.find(([file]) => file === "js/chisel.portal.js")[1];
  const code = source.slice(source.indexOf("  function appendPortalEvmMediaCards("), source.indexOf("  function appendPortalEvmDecodedBlock("));
  const url = "https://example.org/reference";
  const card = {kind: "link", url, title: "Reference"};
  const render = vm.runInNewContext(code + "\nappendPortalEvmMediaCards", {
    document: doc, collectEvmMediaCards: () => [card],
    portalPayloadForRow: row => ({text: row.yaml || "", preformatted: !!row.yaml}),
    payloadContainsUrl: (text, url) => f.context.CHISEL_BUNDLE.transactionTextUrlRanges(text).some(link => link.href === url),
    mediaCardPresentation: value => ({...value, thumbnailUrl: value.thumbnailUrl || "", saved: value.saved || null}),
    makeRecordLink: href => {const a = doc.createElement("a"); a.href = href; a.textContent = href; return a;}
  });
  for (const thumbnail of ["", "https://example.org/preview.png"]) {
    card.thumbnailUrl = thumbnail;
    const target = doc.createElement("div");
    render(target, {draftRecord: true});
    const media = descendants(target).find(node => node.classList.contains("portalEvmMediaCard"));
    const images = descendants(media).filter(node => node.classList.contains("portalEvmMediaThumb"));
    assert.equal(images.length, thumbnail ? 1 : 0);
    if (thumbnail) images[0].onerror();
    assert.equal(descendants(media).filter(node => node.classList.contains("portalEvmMediaThumb")).length, 0);
    assert.equal(descendants(media).find(node => node.tagName === "a").href, url);
    assert.match(media.textContent, /Reference/);
  }
  const yaml = "--- register hashtag x.com\n  - " + url;
  card.title = yaml.replace(/\s+/g, " ");
  card.text = card.title;
  card.thumbnailUrl = "";
  const target = doc.createElement("div");
  assert.equal(render(target, {draftRecord: true, yaml}), null);
  assert.equal(target.children.length, 0);
  card.thumbnailUrl = "https://example.org/image.png";
  render(target, {draftRecord: true, yaml});
  assert.ok(descendants(target).some(node => node.tagName === "img"));
  assert.ok(!target.textContent.includes(card.title));
  card.thumbnailUrl = "";
  card.saved = {title: "Independent metadata", description: "Real description"};
  target.replaceChildren();
  render(target, {draftRecord: true, yaml});
  assert.match(target.textContent, /Independent metadata/);
  assert.match(target.textContent, /Real description/);
  assert.ok(!target.textContent.includes(card.title));
});

test("MVC records support qualified links with exact public raw archive paths",()=>{
 const f=fixture(), source="https://raw.githubusercontent.com/johnrigler/chisel_2026/main/data/transactions/mvc/202173/ab/"+txid+".json";
 const url=f.record.recordUrl({coin:"mvc",txid},f.context.location.href,source);
 const route=f.record.parseRoute(url);
 assert.equal(route.coin,"mvc");assert.equal(route.txid,txid);assert.equal(route.dataUrl,source);
 assert.equal(f.record.parseRoute(f.record.compactRecordUrl({coin:"mvc",txid},url,true)).coin,"mvc");
});

test("qualified Base58 and hex carry the same archive identity", () => {
  const f = fixture(), id = "ab".repeat(32);
  const source = "https://raw.githubusercontent.com/johnrigler/chisel_2026/main/data/transactions/mvc/2026-W50/202173/"+id+".json";
  const row = {coin:"mvc",txid:id,summary:{blockHeight:202173},staticRawUrl:source};
  const full = f.record.parseRoute(f.record.recordUrl(row,f.context.location.href,source));
  const short = f.record.parseRoute(f.record.compactRecordUrl(row,f.context.location.href,true,source));
  for (const key of ["coin","txid","dataUrl","blockHeight","archiveYear"]) assert.equal(full[key],short[key]);
  assert.equal(short.blockHeight,202173); assert.equal(short.archiveYear,2026);
  assert.equal(f.record.decodeBlock(f.record.encodeBlock(202173)),202173);
  assert.equal(f.record.decodeBlock("11"),null);
  assert.deepEqual(Array.from(f.record.archiveYears({mvc:[[2025,1,100],[2026,100,null]]},"mvc",100)),[2025,2026]);
  const archive = new URL(f.record.archivePageUrl(row,source));
  assert.equal(archive.pathname,"/chisel_2026/json.html");
  assert.equal(archive.searchParams.get("path"),"data/transactions/mvc/2026-W50/202173/"+id+".json");
  assert.match(f.record.archiveDirectoryUrl(row,source),/2026-W50\/202173\/index\.html$/);
});

test("MVC live records route to the expected native annual archive before capture", () => {
  const f = fixture(), id = "d5441f89e3dda5bb1b3518b0af01f578ad490a9b892d169d7c560b707a9a39a7";
  const row = {coin:"mvc",txid:id,blockHeight:203248,archiveYear:2026};
  const path = "transactions/mvc/203/203248/"+id+".tx";
  const planned = new URL(f.record.archivePageUrl(row,"https://api.microvisionchain.com/open-api-mvc/tx/"+id+"/raw"));
  assert.equal(planned.pathname,"/chisel_2026/wire.html");
  assert.equal(planned.searchParams.get("path"),"data/"+path);
  assert.equal(f.record.archiveInfo(row,"").pending,true);
  const source = f.record.archiveDataUrl(2026,path,id,"mvc");
  assert.equal(f.record.archiveInfo(row,source).pending,false);
  assert.equal(f.record.archivePageUrl(row,source),planned.href);
  assert.match(f.record.archiveDirectoryUrl(row,source),/203\/203248\/index\.html$/);
  assert.equal(f.record.parseRoute(f.record.recordUrl(row,f.context.location.href,source)).dataUrl,source);
});

test("archive link is gated by deployed viewer revision and reachable native files", async () => {
  const f=fixture(), id="d5441f89e3dda5bb1b3518b0af01f578ad490a9b892d169d7c560b707a9a39a7";
  const row={coin:"mvc",txid:id,blockHeight:203248,archiveYear:2026};
  const candidate=f.record.archivePageUrl(row,""), revision="a".repeat(40);
  const seen=[];
  const request=async (url,opts)=>{
    seen.push(url);
    return {ok:!(opts.method === "HEAD" && url.endsWith(".tx")),text:async()=>'<script>const RAW_BASE = "https://raw.githubusercontent.com/johnrigler/chisel_2026/'+revision+'/";</script>'};
  };
  assert.equal(f.record.verifiedArchivePageUrl(row,""),"");
  assert.equal(await f.record.verifyArchivePage(row,"",request),"");
  assert.ok(seen.some(url=>url.includes(revision+"/data/transactions/mvc/203/203248/")));
  row.archiveVerifiedUrl=await f.record.verifyArchivePage(row,"",async(url)=>({ok:true,text:async()=>'<script>const RAW_BASE = "https://raw.githubusercontent.com/johnrigler/chisel_2026/'+revision+'/";</script>'}));
  assert.equal(f.record.verifiedArchivePageUrl(row,""),candidate);
});

test("MVC capture sends identity and height without requiring browser block time",async()=>{
  const source=await readFile(new URL("../js/chisel.portal.js",import.meta.url),"utf8");
  const capture=source.slice(source.indexOf("  function contributeMvcCapture("),source.indexOf("  function portalRecordUrl("));
  assert.match(capture,/body:JSON\.stringify\(\{txid,block:height\}\)/);
  assert.doesNotMatch(capture,/liveBlockInventory\(/);
  assert.match(capture,/recordPortalError\("fileproxy\.mvcCapture"/);
});

test("v2 archive links use published positional route and exact pinned root custody", async () => {
  const f=fixture(), id="a".repeat(64), revision="b".repeat(40);
  const path="xec/1/1000/"+id+".tx";
  const row={coin:"ecash",txid:id,blockHeight:1000,archiveYear:2026,archivePathBase:"root",archivePath:path};
  const annual="https://johnrigler.github.io/chisel_2026/",raw="https://raw.githubusercontent.com/johnrigler/chisel_2026/"+revision+"/";
  const target=annual+"#xec/1000/"+id;
  assert.equal(f.record.archivePageUrl(row,""),target);
  assert.equal(f.record.archiveDirectoryUrl(row,""),annual+"#xec/1000");
  assert.equal(f.record.archivePageUrl({...row,archivePath:path.replace("/1/","/0/")},""),"");
  const seen=[];
  const request=async (url,opts)=>{
    seen.push([url,opts.method]);
    if(url===target)return {ok:true,text:async()=>'<script type="application/json" id="archive-source">'+JSON.stringify({revision,rawBase:raw})+'</script>'};
    if(url===annual+"archive-layout.json")return {ok:true,json:async()=>({schema:"chisel-archive-layout-v2",pathBase:"root"})};
    if(url===annual+"data/index/archive-v2/xec/1/1000.json")return {ok:true,json:async()=>({[id]:1})};
    return {ok:opts.method==="HEAD"&&(url===raw+path||url===raw+path.replace(/\.tx$/,".meta.json"))};
  };
  assert.equal(await f.record.verifyArchivePage(row,"",request),target);
  assert.equal(seen.some(([url])=>url.includes("data/transactions")),false);
  assert.equal(await f.record.verifyArchivePage(row,"",async(url,opts)=>
    url===annual+"archive-layout.json" ? {ok:false} : request(url,opts)),"");
});

test("direct root MVC URL and FileProxy custody coordinates resolve without a legacy wrapper", () => {
  const f=fixture(), id="a".repeat(64), path="mvc/203/203803/"+id+".tx";
  const raw="https://raw.githubusercontent.com/johnrigler/chisel_2026/main/"+path;
  const row={coin:"mvc",txid:id,blockHeight:203803,staticRawUrl:raw};
  assert.equal(f.record.archiveDataUrl(2026,path,id,"mvc"),raw);
  assert.equal(f.record.archiveDataUrl(2026,path,id,"bsv"),"");
  assert.equal(f.record.archiveDataUrl(2026,path.replace("/203/","/204/"),id,"mvc"),"");
  assert.equal(f.record.archiveLocation(raw).root,true);
  assert.equal(f.record.archivePageUrl(row,raw),"https://johnrigler.github.io/chisel_2026/#mvc/203803/"+id);
  assert.equal(f.record.archivePageUrl({...row,blockHeight:203804},raw),"");
  assert.equal(f.record.archivePageUrl({...row,txid:"b".repeat(64)},raw),"");
  assert.equal(f.record.archiveLocation(raw.replace("raw.githubusercontent.com","other.invalid")),null);
});

test("opening an already loaded record sends interest and confirms the stored record without changing its original read source", async () => {
  const calls=[];
  const f=fixture(undefined,(url,options)=>{
    const path=new URL(url).pathname;
    if(path.endsWith("/v1/hydration-candidate")){
      calls.push(JSON.parse(options.body));return json({ok:true,status:"queued"},202);
    }
    if(path.endsWith("/tx")) return json({ok:true,coin:"litecoin",json:raw,source:"annual-sqlite"});
    throw Error("Unexpected request: "+url);
  });
  f.portal.state.config.contributePublicHydration=true;
  const row=addRow(f);
  row.rawReadSource="static";
  await f.portal.openRecord(row.key);
  await flush();
  assert.equal(calls.length,1);
  assert.deepEqual(calls[0],{coin:"litecoin",txid,interest:"open"});
  assert.equal(row.rawReadSource,"static");
  assert.equal(row.fileProxyInterestState,"accepted");
  assert.equal(row.fileProxySaveState,"verified");
  assert.match(f.record.storageStatus(row,true),/available \(exact lookup confirmed\).*enrichment accepted/);
});

test("MVC home renders only MVC rows, network badge links to that home, and Back preserves scope", async () => {
  const f = fixture("https://chisel.example/?ecosystem=mvc&content=all");
  const mvcId="aa".repeat(32), bsvId="bb".repeat(32);
  f.context.CHISEL_PORTAL_STARTER_DATA={transactions:[
    {coin:"mvc",txid:mvcId,raw:{...raw,txid:mvcId},summary:{title:"MVC note",opReturnText:"Testing"}},
    {coin:"bsv",txid:bsvId,raw:{...raw,txid:bsvId},summary:{title:"BSV note",opReturnText:"Testing"}}
  ]};
  f.portal.loadEmbeddedStaticDataset();paint(f);
  const list=f.nodes.get("portalTransactionList");
  const chips=descendants(list).filter(node=>node.className==="portalStreamCoin");
  assert.equal(chips.length,1);
  assert.equal(chips[0].tagName,"a");
  assert.equal(chips[0].textContent,"SPACE");
  assert.equal(chips[0].href,"https://chisel.example/?ecosystem=mvc");
  let stopped=false;chips[0].onclick({stopPropagation(){stopped=true}});assert.ok(stopped);
  const row=f.portal.state.portalRows.find(r=>r.txid===mvcId);
  await f.portal.openRecord(row);
  const home=f.nodes.get("portalRecordEcosystem");
  assert.equal(home.hidden,false);assert.equal(home.href,chips[0].href);
  assert.equal(home.textContent,"MVC home");
  f.nodes.get("portalRecordBack").onclick();
  assert.equal(f.nodes.get("portalListView").hidden,false);
  assert.equal(new URL(f.context.location.href).searchParams.get("ecosystem"),"mvc");
});

test("confirmation metadata updates the existing record and preserves immutable raw bytes", async () => {
  const f=streamFixture(),row=f.portal.state.portalRows[0],list=f.nodes.get("portalTransactionList"),item=list.children[0];
  const rawBytes=row.raw;
  row.confirmationStatus={state:"mempool",confirmations:0,checkedAt:1};
  refreshStream(f);
  assert.match(item.textContent,/0 confirmations/);
  row.confirmationStatus={state:"included",blockHeight:1234,confirmations:2,checkedAt:2};
  refreshStream(f);
  assert.equal(list.children[0],item);
  assert.match(item.textContent,/Block 1,234.*2 confirmations/);
  assert.equal(f.record.blockHeight(row),1234);
  assert.equal(row.raw,rawBytes);
  row.confirmationStatus={state:"mempool",confirmations:0,checkedAt:3};
  assert.equal(f.record.blockHeight(row),null);
});


test("exact V2 archives are directly browsable while deployment verification remains separate", () => {
  const f=fixture(), id="c".repeat(64);
  const path="evm/137/1/1000/"+id+".json", raw="https://raw.githubusercontent.com/johnrigler/chisel_2026/main/"+path;
  const row={coin:"evm",txid:"0x"+id,index:{chainId:137},archiveYear:2026,archivePathBase:"root",staticRawUrl:raw};
  const target="https://johnrigler.github.io/chisel_2026/#evm/137/1000/"+id;
  assert.equal(f.record.archiveBrowseUrl(row,raw),target);
  assert.equal(f.record.verifiedArchivePageUrl(row,raw),"");
  assert.equal(f.record.archiveBrowseUrl({...row,index:{chainId:1}},raw),"");
  assert.equal(f.record.archiveBrowseUrl({...row,blockHeight:1001},raw),"");
  assert.equal(f.record.archiveBrowseUrl({...row,draftRecord:true},raw),"");
  assert.equal(f.record.archiveBrowseUrl({coin:"mvc",txid:id,blockHeight:1000,archiveYear:2026},""),"");
});
