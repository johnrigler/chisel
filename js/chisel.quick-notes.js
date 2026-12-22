(function (root) {
  "use strict";

  // R1 uses McDougall symbols, packed as STANDARD Base64 sextets (not ASCII
  // Base64 text). '/' separates currency groups; trailing 'z' pads a quartet.
  const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const TAGS = Object.freeze({mvc:"MVC", bitcoin:"BTC", bitcoinTestnet4:"BTCT", litecoin:"LTC",
    litecoinTestnet:"LTCT", digibyte:"DGB", ravencoin:"RVN", bsv:"BSV", bsvTestnet:"BSVT",
    dogecoin:"DoGE", ecash:"XEC"});

  function integer(value) {
    if (!Number.isSafeInteger(value) || value < 0) throw new Error("Invalid quick-note coordinate.");
    return value;
  }
  function hex(value) { return integer(value).toString(16).toUpperCase().replace(/0/g, "c"); }
  function unhex(value) {
    if (!/^(?:c|[1-9A-F][1-9A-Fc]*)$/.test(value)) throw new Error("Invalid McDougall integer.");
    return integer(Number.parseInt(value.replace(/c/g, "0"), 16));
  }
  function tag(item) {
    if (item.coin === "evm") {
      const chainId = integer(Number(item.chainId));
      if (!chainId || !/^\d{1,15}$/.test(String(item.chainId))) throw new Error("Invalid EVM chain.");
      return "EVM" + hex(chainId);
    }
    if (!Object.hasOwn(TAGS, item.coin)) throw new Error("Unsupported quick-note currency.");
    return TAGS[item.coin];
  }
  function currency(value) {
    if (value.startsWith("EVM")) {
      const chainId = unhex(value.slice(3));
      if (!chainId) throw new Error("Invalid EVM chain.");
      return {coin:"evm", chainId:String(chainId)};
    }
    const coin = Object.keys(TAGS).find(key => TAGS[key] === value);
    if (!coin) throw new Error("Unsupported quick-note currency.");
    return {coin:coin, chainId:""};
  }
  function reaction(code) {
    if (code !== "1" && code !== "2") throw new Error("Unsupported quick-note reaction.");
    return code;
  }

  function expression(items) {
    if (!Array.isArray(items) || !items.length) throw new Error("No positioned quick notes.");
    const sorted = items.map(item => ({tag:tag(item), block:integer(item.block), position:integer(item.position), code:reaction(item.code)}));
    sorted.sort((a,b) => a.tag < b.tag ? -1 : a.tag > b.tag ? 1 : a.block-b.block || a.position-b.position);
    let out = "R1x", last = null;
    for (const item of sorted) {
      const pair = hex(item.position) + "v" + item.code;
      if (!last || item.tag !== last.tag) out += (last ? "/" : "") + item.tag + "w" + hex(item.block) + "v" + pair;
      else if (item.block !== last.block) out += "x" + hex(item.block-last.block) + "v" + pair;
      else {
        if (item.position === last.position) throw new Error("Duplicate quick-note position.");
        out += "y" + hex(item.position-last.position) + "v" + item.code;
      }
      last = item;
    }
    return out;
  }

  function parse(value) {
    if (typeof value !== "string" || !value.startsWith("R1x")) throw new Error("Unsupported quick-note format.");
    const notes = [];
    for (const group of value.slice(3).split("/")) {
      const fields = group.split("w");
      if (fields.length !== 2) throw new Error("Invalid quick-note group.");
      const chain = currency(fields[0]);
      let block = 0;
      for (const [i, segment] of fields[1].split("x").entries()) {
        const entries = segment.split("y"), first = entries.shift().split("v");
        if (first.length !== 3) throw new Error("Invalid quick-note block.");
        const height = unhex(first[0]);
        if (i && !height) throw new Error("Invalid block delta.");
        block = integer(block+height);
        let position = unhex(first[1]);
        notes.push({...chain, block, position, code:reaction(first[2])});
        for (const entry of entries) {
          const pair = entry.split("v");
          if (pair.length !== 2) throw new Error("Invalid quick-note position.");
          const delta = unhex(pair[0]);
          if (!delta) throw new Error("Invalid position delta.");
          position = integer(position+delta);
          notes.push({...chain, block, position, code:reaction(pair[1])});
        }
      }
    }
    if (expression(notes) !== value) throw new Error("Noncanonical quick-note record.");
    return notes;
  }

  function pack(items) {
    const text = expression(items), padded = text + "z".repeat((4-text.length%4)%4);
    const bytes = new Uint8Array(padded.length/4*3);
    for (let i=0,j=0; i<padded.length; i+=4,j+=3) {
      const a=ALPHABET.indexOf(padded[i]), b=ALPHABET.indexOf(padded[i+1]),
        c=ALPHABET.indexOf(padded[i+2]), d=ALPHABET.indexOf(padded[i+3]);
      bytes[j]=(a<<2)|(b>>4); bytes[j+1]=(b<<4)|(c>>2); bytes[j+2]=(c<<6)|d;
    }
    return bytes;
  }
  function unpack(bytes) {
    if (!(bytes instanceof Uint8Array) || !bytes.length || bytes.length%3) throw new Error("Invalid quick-note byte length.");
    let padded = "";
    for (let i=0; i<bytes.length; i+=3) {
      const a=bytes[i], b=bytes[i+1], c=bytes[i+2];
      padded += ALPHABET[a>>2] + ALPHABET[((a&3)<<4)|(b>>4)] + ALPHABET[((b&15)<<2)|(c>>6)] + ALPHABET[c&63];
    }
    const raw = padded.replace(/z{1,3}$/, "");
    const items = parse(raw);
    if (raw+"z".repeat((4-raw.length%4)%4) !== padded) throw new Error("Invalid quick-note padding.");
    return items;
  }

  // Only an acknowledged, validly signed note from the requested identity
  // enters a proposed weekly public record. Never infer position from an
  // archive file's sort order. The caller supplies a verified ledger resolver.
  async function prepare(entries, options) {
    const api = root.CHISEL_INTERACTIONS;
    const {identity, from, to, resolve} = options;
    const start = Date.parse(from), end = Date.parse(to);
    if (!api || !/^chisel:v1:0[23][0-9a-f]{64}$/.test(identity) || !Number.isFinite(start) || !Number.isFinite(end) ||
      end <= start || typeof resolve !== "function") throw new Error("Invalid weekly quick-note request.");
    const latest = new Map(), unresolved = [], invalid = [];
    for (const entry of entries) {
      const doc = entry && entry.document, payload = doc && doc.payload, code = api.quickNoteCode(payload);
      if (!code || doc.identity !== identity || !Number.isSafeInteger(entry.seq) || entry.seq <= 0) continue;
      const at = Date.parse(payload.at);
      if (at < start || at >= end) continue;
      const result = await api.verifyDocument(doc);
      if (result.status !== "verified" || result.identity !== identity) { invalid.push(payload.id); continue; }
      const subject = payload.subject;
      const key = tag(subject) + ":" + subject.txid;
      const old = latest.get(key);
      if (!old || old.seq < entry.seq) latest.set(key, {seq:entry.seq, subject, code, id:payload.id});
    }
    const located = [];
    for (const note of latest.values()) {
      try {
        const loc = await resolve(note.subject);
        if (!loc || loc.verified !== true || loc.txid !== note.subject.txid ||
          !/^[0-9a-f]{64}$/.test(loc.blockHash) || !Number.isSafeInteger(loc.block) || loc.block < 0 ||
          !Number.isSafeInteger(loc.position) || loc.position < 0) throw new Error("No verified block position.");
        located.push({...note.subject, block:loc.block, position:loc.position, code:note.code, blockHash:loc.blockHash, eventId:note.id});
      } catch (_) { unresolved.push({subject:note.subject, eventId:note.id}); }
    }
    return {identity, from, to, located, unresolved, invalid,
      // A missing or invalid note is visible to the operator, not omitted from a
      // supposedly complete weekly inscription.
      bytes: located.length && !unresolved.length && !invalid.length ? pack(located) : null};
  }
  root.CHISEL_QUICK_NOTES = Object.freeze({ALPHABET, expression, parse, pack, unpack, prepare});
})(window);
