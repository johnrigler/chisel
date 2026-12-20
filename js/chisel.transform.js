(function (root) {
  "use strict";

  // Shared interpretation, not a carrier or a DOM renderer.
  const MAX_IMAGE_BYTES = 32 * 1024 * 1024;
  const THUMBNAIL = Object.freeze({width:208,height:112,maxBytes:MAX_IMAGE_BYTES});
  const TEXT_LIMIT = 8192;

  function media() {
    if (!root.CHISEL_BSV_MEDIA) throw Error("Load js/chisel.bsv.media.js first");
    return root.CHISEL_BSV_MEDIA;
  }

  function isRaster(file) {
    return !!file && !file.encrypted &&
      /^image\/(?:jpeg|png|gif|webp|avif|bmp|x-icon)$/.test(file.mime) &&
      Number.isSafeInteger(file.bytes) && file.bytes > 0 && file.bytes <= MAX_IMAGE_BYTES;
  }

  // MetaID v1 public envelopes: marker, operation, path, encryption,
  // version, MIME/encoding, payload. Do not guess encrypted content.
  function mvcFiles(raw) {
    const tx = raw.tx || raw, outputs = tx.vout || tx.outputs || [];
    const utf8 = new TextDecoder("utf-8",{fatal:true});
    return outputs.flatMap((output,i)=>{
      const script = output.scriptPubKey || output.script || {};
      const parts = media().pushes(typeof script === "string" ? script : script.hex);
      if (parts.length !== 7 || !parts.slice(0,6).every(p=>p.complete && p.bytes<=1024)) return [];
      let fields;
      try { fields = parts.slice(0,6).map(p=>utf8.decode(p.data)); } catch (_) { return []; }
      const [marker,operation,metaPath,encryption,version,declared] = fields;
      if (marker.toLowerCase() !== "metaid" || !/^(create|modify|revoke)$/.test(operation) || encryption !== "0" || !["1.0", "1.0.0", "1.0.1"].includes(version)) return [];
      const mime = declared.split(";")[0].toLowerCase();
      const body = parts[6];
      if (body.bytes > MAX_IMAGE_BYTES || !body.complete) return [];
      if (/^image\//.test(mime) && media().sniff(body.data) !== mime) return [];
      if (!/^(?:image\/(?:jpeg|png|gif|webp)|text\/[a-z0-9.+-]+|application\/(?:json|yaml|x-yaml))$/.test(mime)) return [];
      return [{protocol:"MetaID",protocolLabel:"MetaID",name:metaPath,operation,
        output:output.n == null ? i : output.n,part:6,mime,version,bytes:body.bytes,
        availableBytes:body.data.length,complete:true,data:body.data}];
    });
  }

  // A protocol marker reserves its output even if the version or encryption
  // is unsupported: never reinterpret that envelope as plaintext or a file.
  function metaIdOutputs(raw) {
    const tx = raw.tx || raw, outputs = tx.vout || tx.outputs || [];
    return new Set(outputs.flatMap((output,i)=>{
      const script = output.scriptPubKey || output.script || {};
      const first = media().pushes(typeof script === "string" ? script : script.hex)[0];
      if (!first || !first.complete || first.bytes !== 6) return [];
      return new TextDecoder().decode(first.data).toLowerCase() === "metaid" ? [output.n == null ? i : output.n] : [];
    }));
  }

  function filesForRecord(raw,coin) {
    const meta = mvcFiles(raw);
    const reserved = metaIdOutputs(raw);
    return meta.concat(media().files(raw).filter(file => !reserved.has(file.output)));
  }

  function thumbnailFile(raw,coin) {
    return filesForRecord(raw,coin).find(isRaster) || null;
  }

  function thumbnailSize(width,height) {
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return null;
    const scale = Math.min(1,THUMBNAIL.width/width,THUMBNAIL.height/height);
    return {width:Math.max(1,Math.round(width*scale)),height:Math.max(1,Math.round(height*scale))};
  }

  function textKind(text,complete) {
    if (!complete) return "text-preview";
    if (text.startsWith("--- ")) return "yaml";
    if (/^\s*[\[{]/.test(text)) {
      try { JSON.parse(text); return "json"; } catch (_) {}
    }
    return "text";
  }

  function textFile(file) {
    if (file.encrypted || !/^(?:text\/|application\/(?:json|yaml|x-yaml)(?:$|;))/.test(file.mime) ||
        !file.data || !file.data.length) return null;
    try {
      const truncated = file.data.length > TEXT_LIMIT || !file.complete;
      // A fresh decoder preserves a valid prefix when the preview ends
      // inside a multibyte character, without leaking state across files.
      const text = new TextDecoder("utf-8",{fatal:true,ignoreBOM:true})
        .decode(file.data.subarray(0,TEXT_LIMIT),{stream:truncated});
      if (!text.trim() || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(text)) return null;
      return {output:file.output,part:file.part,kind:textKind(text,!truncated),text,complete:!truncated};
    } catch (_) {
      return null;
    }
  }

  function summarizeBsv(raw) {
    return media().summarize(raw);
  }

  // An explicit provider truncation flag is evidence that the archived
  // representation is incomplete, not evidence that the ledger is corrupt.
  // Keep the defect independent of the decoded content or renderer.
  function inspectArchive(raw) {
    const tx = raw && (raw.tx || raw), outputs = tx && (tx.vout || tx.outputs);
    const issues = [];
    if (Array.isArray(outputs)) outputs.forEach((output,index)=>{
      const script = output && (output.scriptPubKey || output.script);
      if (!script || script.isTruncated !== true) return;
      const hex = typeof script.hex === "string" ? script.hex : "";
      issues.push({output:output.n==null?index:output.n,reason:"truncated-output-script",
        availableScriptBytes:Math.floor(hex.length/2)});
    });
    return {state:issues.length?"repair-needed":"no-truncation-detected",
      issueCount:issues.length,issues:issues.slice(0,32)};
  }

  function classifyRecord(raw,coin) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw Error("Expected transaction JSON");
    const tx = raw.tx || raw;
    const txid = String(tx.txid || raw.txid || tx.hash || raw.hash || "").toLowerCase().replace(/^0x/,"");
    if (!/^[0-9a-f]{64}$/.test(txid)) throw Error("Expected 64-character transaction ID");
    if (coin === "evm") {
      const chainId = Number(raw.chainId || tx.chainId);
      if (!Number.isSafeInteger(chainId) || chainId <= 0) throw Error("Missing EVM chain ID");
      if (!root.CHISEL_EVM_DECODE) throw Error("Load shared EVM decoder first");
      const input = tx.input || tx.data || "";
      if (typeof input !== "string" || input.length > 2 * 1024 * 1024) throw Error("Unsupported EVM input");
      const decoded = root.CHISEL_EVM_DECODE.decode(input);
      const readable = decoded && [decoded.message, decoded.text, decoded.body, decoded.artifact].find(t =>
        typeof t === "string" && t.trim() && !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(t));
      const text = readable ? readable.slice(0,TEXT_LIMIT) : "";
      return {schema:"chisel-transform-v1",coin,chainId,txid,kind:text?"text":"unknown",
        mime:text?"text/plain":"",title:text.split(/\r?\n/)[0].slice(0,120),text,
        messages:text?[{kind:"text",text,complete:readable.length<=TEXT_LIMIT}]:[],
        files:[],metadata:[],parentInputs:[],thumbnailCandidate:null,
        protocol:decoded?decoded.kind:""};
    }
    if (!["bsv","bsvTestnet","bsvtestnet","mvc","bitcoin","litecoin","digibyte","ravencoin","dogecoin","ecash","litecointestnet","litecoinTestnet"].includes(coin)) throw Error("Unsupported transform ledger");
    const api = media(), files = filesForRecord(raw,coin), candidate = files.find(isRaster);
    const meta = files.find(file=>file.protocol==="MetaID");
    const summary = summarizeBsv(raw);
    summary.files = files.map(({data,...file})=>file);
    if (meta) summary.recordType = {id:"metaid-v1",name:"MetaID · "+meta.name};
    const messages = files.map(textFile).filter(Boolean);
    const covered = new Set([...files.map(file=>file.output), ...metaIdOutputs(raw)]);
    const outputs = tx.vout || tx.outputs || [];
    // Unrecognized OP_RETURN: use the existing shared payload decoder.
    // Never interpret a recognized binary/encrypted payload as free text.
    if (Array.isArray(outputs) && root.CHISEL_PORTAL_PAYLOAD) {
      outputs.forEach((output,i)=>{
        if (!output) return;
        const n = output.n == null ? i : output.n;
        if (covered.has(n)) return;
        const script = output.scriptPubKey || {};
        const hex = typeof output.script==="string"?output.script:output.scriptpubkey||script.hex||"";
        const asm = output.scriptpubkey_asm || script.asm || "";
        if (String(hex).length > 65536 || String(asm).length > 65536) return;
        const part = root.CHISEL_PORTAL_PAYLOAD.fromOutput(output);
        if (!part || !/^(ascii|utf8)$/.test(part.kind) || !part.text.trim()) return;
        const complete = part.text.length <= TEXT_LIMIT;
        messages.push({output:n,part:null,kind:textKind(part.text,complete),text:part.text.slice(0,TEXT_LIMIT),complete});
      });
    }
    const first = messages[0];
    const kind = candidate ? "image" : files.some(f=>f.encrypted) ? "encrypted" :
      first ? first.kind : files.length ? "file" : "unknown";
    const title = summary.recordType && summary.recordType.name ||
      (first && first.text.split(/\r?\n/).find(line=>line.trim()) || "").slice(0,120) ||
      (files[0] && (files[0].name || files[0].protocolLabel || files[0].mime)) || "";
    return {schema:"chisel-transform-v1",coin,txid,kind,
      mime:candidate?candidate.mime:files[0]?files[0].mime:first?"text/plain":"",
      title,text:first?first.text:"",messages,files:summary.files,
      metadata:summary.metadata,recordType:summary.recordType,archiveInspection:inspectArchive(raw),
      parentInputs:summary.parentInputs,thumbnailCandidate:candidate?{
        output:candidate.output,part:candidate.part,mime:candidate.mime,bytes:candidate.bytes,complete:candidate.complete
      }:null};
  }

  root.CHISEL_TRANSFORM = Object.freeze({classifyRecord,summarizeBsv,filesForRecord,thumbnailFile,
    thumbnailSize,isRaster,inspectArchive,thumbnailPolicy:THUMBNAIL});
})(typeof window !== "undefined" ? window : globalThis);
