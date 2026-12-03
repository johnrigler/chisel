(function (root) {
  "use strict";

  // Shared interpretation, not a carrier or a DOM renderer.
  const MAX_IMAGE_BYTES = 32 * 1024 * 1024;
  const THUMBNAIL = Object.freeze({width:208,height:112,maxBytes:MAX_IMAGE_BYTES});
  const TEXT_LIMIT = 8192;
  const utf8 = new TextDecoder("utf-8",{fatal:true,ignoreBOM:true});

  function media() {
    if (!root.CHISEL_BSV_MEDIA) throw Error("Load chisel.bsv.media.js first");
    return root.CHISEL_BSV_MEDIA;
  }

  function isRaster(file) {
    return !!file && !file.encrypted &&
      /^image\/(?:jpeg|png|gif|webp|avif|bmp|x-icon)$/.test(file.mime) &&
      Number.isSafeInteger(file.bytes) && file.bytes > 0 && file.bytes <= MAX_IMAGE_BYTES;
  }

  function thumbnailFile(raw) {
    return media().files(raw).find(isRaster) || null;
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
      const text = utf8.decode(file.data.subarray(0,TEXT_LIMIT),{stream:truncated});
      // A streaming preview must not leave decoder state for the next file.
      utf8.decode();
      if (!text.trim() || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(text)) return null;
      return {output:file.output,part:file.part,kind:textKind(text,!truncated),text,complete:!truncated};
    } catch (_) {
      // Reset after invalid UTF-8, including a partial codepoint.
      try { utf8.decode(); } catch (_) {}
      return null;
    }
  }

  function summarizeBsv(raw) {
    return media().summarize(raw);
  }

  function classifyRecord(raw,coin) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw Error("Expected transaction JSON");
    const tx = raw.tx || raw;
    const txid = String(tx.txid || raw.txid || tx.hash || raw.hash || "").toLowerCase();
    if (!/^[0-9a-f]{64}$/.test(txid)) throw Error("Expected 64-character transaction ID");
    if (coin !== "bsv" && coin !== "bsvTestnet") throw Error("Transform v1 supports BSV only");
    const api = media(), files = api.files(raw), candidate = files.find(isRaster);
    const summary = summarizeBsv(raw);
    const messages = files.map(textFile).filter(Boolean);
    const covered = new Set(files.map(file=>file.output));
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
      metadata:summary.metadata,recordType:summary.recordType,
      parentInputs:summary.parentInputs,thumbnailCandidate:candidate?{
        output:candidate.output,part:candidate.part,mime:candidate.mime,bytes:candidate.bytes,complete:candidate.complete
      }:null};
  }

  root.CHISEL_TRANSFORM = Object.freeze({classifyRecord,summarizeBsv,thumbnailFile,
    thumbnailSize,isRaster,thumbnailPolicy:THUMBNAIL});
})(typeof window !== "undefined" ? window : globalThis);
