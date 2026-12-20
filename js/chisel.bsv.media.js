(function (root) {
  "use strict";
  const PROTOCOL = "19HxigV4QyBv3tHpQVcUEQyq1pzZVdoAut";
  const KREP_MAGIC = [0x42, 0x42, 0x10, 0x33];
  const decoder = new TextDecoder();
  function protocolLabel(protocol) { return protocol === "B" ? "Bitcom B" : protocol === "base64-image" ? "Base64 image" : protocol; }
  function isBitcomB(output) {
    const script=output && (output.scriptPubKey || output.script) || {};
    const parts=pushes(typeof script==="string"?script:script.hex);
    return parts.some((part,index)=>part.complete && part.data.length===34 &&
      decoder.decode(part.data)===PROTOCOL && (index===0 ||
      (parts[index-1].complete && parts[index-1].data.length===1 && parts[index-1].data[0]===124)));
  }
  function pushes(hex) {
    const bytes = scriptBytes(hex);
    let pos = bytes[0] === 0 && bytes[1] === 106 ? 2 : bytes[0] === 106 ? 1 : -1;
    if (pos < 0) return [];
    const result = [];
    while (pos < bytes.length) {
      const op = bytes[pos++];
      let length = op;
      if (op >= 76 && op <= 78) {
        const count = 1 << (op - 76);
        if (pos + count > bytes.length) break;
        length = 0;
        for (let i = 0; i < count; i += 1) length += bytes[pos++] * Math.pow(256, i);
      } else if (op > 75) break;
      const data = bytes.slice(pos, Math.min(pos + length, bytes.length));
      result.push({data: data, bytes: length, complete: data.length === length});
      pos += length;
    }
    return result;
  }
  function krepRecord(raw) {
    const tx = raw && (raw.tx || raw), outputs = tx && (tx.vout || tx.outputs);
    if (!Array.isArray(outputs)) return null;
    for (let i = 0; i < outputs.length; i += 1) {
      const output = outputs[i], script = output && (output.scriptPubKey || output.script) || {};
      const parts = pushes(typeof script === "string" ? script : script.hex);
      const marker = parts[0], version = parts[1], key = parts[2], payload = parts[3];
      if (!marker || !marker.complete || decoder.decode(marker.data) !== "KREP" ||
          !version || !version.complete || version.data.length !== 1 || version.data[0] !== 1 ||
          !key || !key.complete || key.data.length !== 33 || (key.data[0] !== 2 && key.data[0] !== 3) ||
          !payload || payload.data.length < 70) continue;
      const data = payload.data;
      if (!KREP_MAGIC.every((value, index) => data[index] === value) ||
          !key.data.every((value, index) => data[index + 4] === value) ||
          !key.data.every((value, index) => data[index + 37] === value)) continue;
      return {
        id: "krep-v1",
        name: "KREP v1 · large binary payload",
        protocol: "KREP",
        version: 1,
        output: output.n == null ? i : output.n,
        publicKey: Array.from(key.data, byte => byte.toString(16).padStart(2, "0")).join(""),
        payloadBytes: payload.bytes,
        availablePayloadBytes: data.length,
        complete: payload.complete && !script.isTruncated
      };
    }
    return null;
  }
  function sniff(data) {
    const starts = function (signature) { return signature.every(function (v, i) { return data[i] === v; }); };
    if (starts([255, 216, 255])) return "image/jpeg";
    if (starts([137, 80, 78, 71, 13, 10, 26, 10])) return "image/png";
    if (/^GIF8[79]a/.test(decoder.decode(data.slice(0, 6)))) return "image/gif";
    if (decoder.decode(data.slice(0, 4)) === "RIFF" && decoder.decode(data.slice(8, 12)) === "WEBP") return "image/webp";
    return "";
  }
  // Ogg stream fragments can begin inside a page. Require consecutive, structurally
  // consistent page headers before classifying a non-header prefix as Ogg.
  function oggInfo(data) {
    const page = i => {
      if (i+27>data.length || data[i]!==79 || data[i+1]!==103 || data[i+2]!==103 || data[i+3]!==83 || data[i+4]!==0 || data[i+5]>7) return null;
      const count=data[i+26]; if(i+27+count>data.length)return null;
      const view=new DataView(data.buffer,data.byteOffset+i,27);
      let end=i+27+count; for(let j=0;j<count;j++)end+=data[i+27+j];
      return {start:i,end,serial:view.getUint32(14,true),sequence:view.getUint32(18,true),bos:!!(data[i+5]&2)};
    };
    const first=page(0);
    if(first)return {fragment:!first.bos,sequence:first.sequence};
    for(let i=1;i+27<=data.length;i++){
      const a=page(i);if(!a)continue;
      const b=page(a.end);
      if(b&&b.serial===a.serial&&b.sequence===((a.sequence+1)>>>0))return {fragment:true,sequence:a.sequence};
    }
    return null;
  }
  function bField(parts,index,start,limit) {
    for(let j=start;j<=index;j++) if(!parts[j]||!parts[j].complete||decoder.decode(parts[j].data)==="|") return "";
    return decoder.decode(parts[index].data).slice(0,limit);
  }
  function bFiles(output, index) {
    const script = output && (output.scriptPubKey || output.script) || {};
    const parts = pushes(typeof script === "string" ? script : script.hex), files = [];
    parts.forEach(function (part, i) {
      if (!part.complete || part.data.length !== 34 || decoder.decode(part.data) !== PROTOCOL || !parts[i + 1] || (i>0 && !(parts[i-1].complete && parts[i-1].data.length===1 && parts[i-1].data[0]===124))) return;
      const payload = parts[i + 1], declared = parts[i + 2] && parts[i + 2].complete ? decoder.decode(parts[i + 2].data).trim().toLowerCase() : "";
      const validDeclared = /^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+(?:\s*;.*)?$/.test(declared);
      const ogg=oggInfo(payload.data), signature=sniff(payload.data) || (ogg ? "application/ogg" : "");
      let textLike=false;
      if (!validDeclared && !signature && payload.data.length) {
        try {
          const sample=new TextDecoder("utf-8",{fatal:true}).decode(payload.data.subarray(0,8192),{stream:payload.data.length>8192||!payload.complete});
          textLike=!!sample.trim()&&!/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(sample);
        } catch (_) {}
      }
      const mime=validDeclared ? declared.split(";")[0].trim() : signature || (textLike?"text/plain":"application/octet-stream");
      files.push({protocol: "B", protocolLabel: "Bitcom B", protocolAddress: PROTOCOL, output: output.n == null ? index : output.n, part: i + 1,
        mime: mime, mimeSource: validDeclared ? "declared" : signature ? "signature" : textLike ? "inferred" : "unknown", bytes: payload.bytes,
        availableBytes: payload.data.length, complete: payload.complete && !script.isTruncated, containerFragment: !!(ogg && ogg.fragment), containerSequence: ogg ? ogg.sequence : null,
        encoding: bField(parts,i+3,i+2,40),
        name: bField(parts,i+4,i+2,200),
        data: payload.data});
    });
    return files;
  }

  // The byte parser is shared by B://, MAP and ordinal envelope readers.
  function scriptBytes(hex) {
    const prefix = /^[a-f0-9]*/i.exec(String(hex || ""))[0];
    const result = new Uint8Array(Math.floor(prefix.length / 2));
    for (let i = 0; i < result.length; i++) result[i] = parseInt(prefix.slice(i*2,i*2+2),16);
    return result;
  }
  function token(bytes, pos) {
    if (pos >= bytes.length) return null;
    const op = bytes[pos++]; let length = op;
    if (op >= 76 && op <= 78) {
      const count = 1 << (op-76);
      if (pos+count > bytes.length) return null;
      length = 0;
      for (let i=0;i<count;i++) length += bytes[pos++] * 256**i;
    } else if (op > 75) return {op:op,next:pos,complete:true};
    const data = bytes.subarray(pos,Math.min(pos+length,bytes.length));
    return {op:op,data:data,bytes:length,complete:data.length===length,next:pos+length};
  }
  function glbMetadata(data, declaredBytes) {
    if (data.length < 20 || decoder.decode(data.subarray(0,4)) !== "glTF") return null;
    const view = new DataView(data.buffer,data.byteOffset,data.byteLength);
    const version = view.getUint32(4,true), length = view.getUint32(8,true), jsonLength = view.getUint32(12,true);
    if (version !== 2 || length !== declaredBytes || jsonLength > length-20 ||
        jsonLength % 4 || view.getUint32(16,true) !== 0x4e4f534a ||
        jsonLength > 1024*1024 || 20+jsonLength > data.length) return null;
    try {
      const json = JSON.parse(decoder.decode(data.subarray(20,20+jsonLength)));
      if (!json || typeof json !== "object") return null;
      const extras = json.asset && json.asset.extras || {};
      const short = v => typeof v === "string" ? v.slice(0,200) : "";
      const traits = Array.isArray(extras.attributes) ? extras.attributes.slice(0,100).filter(a=>a && typeof a.trait_type==="string").map(a=>({trait:short(a.trait_type),value:typeof a.value==="number"?a.value:short(a.value)})) : [];
      return {format:"GLB",version:version,declaredBytes:length,name:short(extras.name),collection:short(extras.collection),
        meshCount:Array.isArray(json.meshes)?json.meshes.length:0,
        requiredExtensions:Array.isArray(json.extensionsRequired)?json.extensionsRequired.slice(0,40).map(short):[],
        traits:traits};
    } catch (_) { return null; }
  }
  function ordinalFiles(output,index) {
    const script = output && (output.scriptPubKey || output.script) || {};
    const bytes = scriptBytes(typeof script === "string" ? script : script.hex);
    // First supported forms: envelope at script start or after standard P2PKH.
    const p2pkh = bytes[0]===0x76 && bytes[1]===0xa9 && bytes[2]===20 && bytes[23]===0x88 && bytes[24]===0xac;
    let p = p2pkh?25:0;
    if (bytes[p++]!==0 || bytes[p++]!==0x63) return [];
    const marker = token(bytes,p);
    if (!marker || !marker.complete || !marker.data || decoder.decode(marker.data)!=="ord") return [];
    p=marker.next;
    let mime="", body=null;
    for (let i=0;i<64;i++) {
      const field=token(bytes,p);
      if (!field || !field.complete) return [];
      p=field.next;
      if (field.op===0) { body=token(bytes,p); break; }
      const value=token(bytes,p);
      if (!value || !value.complete || !value.data) return [];
      p=value.next;
      if (field.op===0x51 || field.data && field.data.length===1 && field.data[0]===1)
        mime=decoder.decode(value.data).trim().toLowerCase();
    }
    if (!body || !body.data || !/^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+$/.test(mime)) return [];
    const closed=body.complete && bytes[body.next]===0x68;
    // A provider-truncated push is a preview, not a valid complete inscription.
    if (!closed && !script.isTruncated && body.complete) return [];
    if (!closed && !script.isTruncated && !body.complete) return [];
    const meta=mime==="model/gltf-binary"?glbMetadata(body.data,body.bytes):null;
    return [{protocol:"1Sat Ordinals",output:output.n==null?index:output.n,part:0,mime:mime,mimeSource:"declared",
      bytes:body.bytes,availableBytes:body.data.length,complete:closed,data:body.data,
      name:meta?meta.name:"",encoding:"",metadata:meta}];
  }
  // Accept MAP and AIP at the beginning or immediately after an actual pipe push.
  // Skip the B content push even if the entire content happens to be a pipe.
  function sections(output) {
    const script=output && (output.scriptPubKey||output.script)||{};
    const parts=pushes(typeof script==="string"?script:script.hex), result=[[]];
    parts.forEach(part=>{
      const section=result[result.length-1];
      const bContent=section.length===1&&section[0].complete&&decoder.decode(section[0].data)===PROTOCOL;
      if(!bContent&&part.complete&&part.data.length===1&&part.data[0]===124) result.push([]);
      else section.push(part);
    });
    return result;
  }
  function mapMetadata(output,index) {
    const results=[];
    sections(output).forEach(parts=>{
      if(parts.length<2||!parts[0].complete||!parts[1].complete||
        decoder.decode(parts[0].data)!=="1PuQa7K62MiKCtssSLKy1kh56WWU7MtUR5"||decoder.decode(parts[1].data)!=="SET") return;
      const fields=[];
      for(let i=2;i+1<parts.length;i+=2){
        if(!parts[i].complete||!parts[i+1].complete) break;
        fields.push({key:decoder.decode(parts[i].data).slice(0,200),value:decoder.decode(parts[i+1].data).slice(0,1000)});
      }
      results.push({protocol:"MAP",output:output.n==null?index:output.n,action:"SET",fields});
    });
    return results;
  }
  function aipMetadata(output,index) {
    return sections(output).filter(parts=>parts.length>=4&&parts.slice(0,4).every(p=>p.complete)&&decoder.decode(parts[0].data)==="15PciHG22SNLQJXMoSUaWVi7WSqc7hCfva")
      .map(parts=>({protocol:"AIP",output:output.n==null?index:output.n,action:"asserted signature",fields:[
        {key:"algorithm",value:decoder.decode(parts[1].data).slice(0,80)},
        {key:"signing address",value:decoder.decode(parts[2].data).slice(0,120)},
        {key:"verification",value:"not verified"}
      ]}));
  }
  function twetchPost(raw) {
    const tx=raw&&(raw.tx||raw), outputs=tx&&(tx.vout||tx.outputs);
    if(!Array.isArray(outputs)) return null;
    const record=outputs.flatMap(mapMetadata).find(m=>m.fields.some(f=>f.key==="app"&&f.value.toLowerCase()==="twetch"));
    if(!record) return null;
    const action=(record.fields.find(f=>f.key==="type")||{}).value||"record";
    const all=outputs.flatMap(bFiles);
    const text=all.find(f=>f.output===record.output&&f.complete&&/^text\//.test(f.mime)&&f.bytes<=65536);
    const signer=outputs.flatMap(aipMetadata).find(a=>a.output===record.output);
    return {name:"Twetch · "+action.slice(0,80),action:action,output:record.output,
      text:text?decoder.decode(text.data):"",imageCount:all.filter(f=>/^image\//.test(f.mime)).length,
      signer:signer?(signer.fields.find(f=>f.key==="signing address")||{}).value||"":"",signatureVerified:false};
  }
  const ENCRYPTED_WRAPPER="BSVWRAPPER_MERKLE_E";
  function base64Bytes(value) {
    if (typeof value!=="string" || !value.length || !/^[A-Za-z0-9+/]+={0,2}$/.test(value) || value.length%4) return null;
    return value.length/4*3-(value.endsWith("==")?2:value.endsWith("=")?1:0);
  }
  function encryptedWrapperFiles(output,index) {
    const script=output && (output.scriptPubKey || output.script) || {};
    const parts=pushes(typeof script==="string"?script:script.hex);
    if (!parts[0] || !parts[0].complete || decoder.decode(parts[0].data)!==ENCRYPTED_WRAPPER || !parts[1]) return [];
    const body=parts[1];
    let protocol="", componentBytes=[], hasOwnerWrap=false;
    if (body.complete) {
      try {
        const json=JSON.parse(decoder.decode(body.data));
        if (json && typeof json.protocol==="string" && /^[a-zA-Z0-9._-]{1,100}$/.test(json.protocol)) protocol=json.protocol;
        if (json && typeof json.encrypted==="string") {
          const sizes=json.encrypted.split(":").map(base64Bytes);
          if (sizes.length===3 && sizes.every(n=>n!==null)) componentBytes=sizes;
        }
        hasOwnerWrap=!!(json && typeof json.wrap_owner==="string" && json.wrap_owner.length);
      } catch (_) {}
    }
    return [{protocol:ENCRYPTED_WRAPPER,output:output.n==null?index:output.n,part:1,
      mime:"application/json",mimeSource:"wrapper",bytes:body.bytes,availableBytes:body.data.length,
      complete:body.complete,data:body.data,name:protocol==="indelible.claude-code"?"Indelible · Claude Code":protocol.startsWith("indelible.")?"Indelible · "+protocol.slice(10):"Encrypted BSV envelope",
      encrypted:true,metadata:{application:protocol,componentBytes:componentBytes,ciphertextBytes:componentBytes.length===3?componentBytes[2]:null,hasOwnerWrap:hasOwnerWrap,validEnvelope:!!protocol && componentBytes.length===3 && hasOwnerWrap}}];
  }
  function indelibleDriftFiles(output,index) {
    const script=output && (output.scriptPubKey || output.script) || {};
    const parts=pushes(typeof script==="string"?script:script.hex);
    if(!parts[0]||!parts[0].complete||decoder.decode(parts[0].data)!=="INDELIBLE_DRIFT"||!parts[1])return [];
    const body=parts[1];
    if(!body.complete)return [];
    let segment;
    try { segment=JSON.parse(decoder.decode(body.data)); } catch (_) { return []; }
    if(!segment||segment.v!==1||segment.kind!=="segment"||!Number.isInteger(segment.seq)||segment.seq<0||
      !Number.isInteger(segment.n)||segment.n<1||segment.seq>=segment.n||!Array.isArray(segment.events)||!segment.events.length||segment.events.length>100)return [];
    const events=[];
    for(const item of segment.events){
      let event;
      try { event=typeof item==="string"?JSON.parse(item):item; } catch (_) { return []; }
      if(!event||event.v!==1||typeof event.from!=="string"||!/^0[23][0-9a-f]{64}$/i.test(event.from)||
        typeof event.wrap!=="string"||typeof event.ct!=="string"||typeof event.sig!=="string"||!/^(?:[0-9a-f]{2})+$/i.test(event.sig))return [];
      const wrap=event.wrap.split(":");
      const wrapBytes=wrap.map(value=>/^(?:[0-9a-f]{2})+$/i.test(value)?value.length/2:null);
      const components=event.ct.split(":").map(base64Bytes);
      if(wrap.length!==4||wrapBytes.some(value=>value===null)||components.length!==3||components.some(value=>value===null))return [];
      events.push({sender:event.from.toLowerCase(),wrapBytes:wrapBytes,componentBytes:components,signatureBytes:event.sig.length/2});
    }
    const eventSenders=Array.from(new Set(events.map(event=>event.sender)));
    const componentBytes=events.length===1?events[0].componentBytes:null;
    const encryptedBytes=events.reduce((sum,event)=>sum+event.componentBytes.reduce((part,n)=>part+n,0),0);
    return [{protocol:"INDELIBLE_DRIFT",output:output.n==null?index:output.n,part:1,
      mime:"application/json",mimeSource:"protocol marker",bytes:body.bytes,availableBytes:body.data.length,
      complete:body.complete&&!script.isTruncated,data:body.data,name:"Indelible Drift · encrypted segment",encrypted:true,
      metadata:{application:"indelible.drift",version:1,segmentSequence:segment.seq,segmentCount:segment.n,
        eventCount:events.length,eventSenders:eventSenders,eventDetails:events,componentBytes:componentBytes,
        encryptedBytes:encryptedBytes,signatureVerified:false,structureValid:true}}];
  }
  function encryptedFiles(output,index) {
    return encryptedWrapperFiles(output,index).concat(indelibleDriftFiles(output,index));
  }
  function encryptedLabel(file) {
    const meta=file.metadata||{};
    if(meta.application==="indelible.drift")return ["Indelible Drift",Number.isInteger(meta.segmentSequence)?"segment "+(meta.segmentSequence+1)+" of "+meta.segmentCount:"",
      meta.eventCount+" event"+(meta.eventCount===1?"":"s"),Number.isFinite(meta.encryptedBytes)?meta.encryptedBytes.toLocaleString()+" encoded encrypted bytes":"",
      file.complete?"":"partial preview"].filter(Boolean).join(" · ");
    return ["Encrypted artifact",Number.isFinite(meta.ciphertextBytes)?meta.ciphertextBytes.toLocaleString()+" bytes ciphertext":file.complete?"Envelope format unverified":"Partial envelope"].join(" · ");
  }
  const registry=Object.freeze([
    {id:"encrypted-wrapper",files:encryptedWrapperFiles},
    {id:"indelible-drift",files:indelibleDriftFiles},
    {id:"B",files:bFiles},
    {id:"1sat",files:ordinalFiles},
    {id:"map",metadata:mapMetadata},
    {id:"aip",metadata:aipMetadata}
  ].map(Object.freeze));
  // Historical OP_RETURN images can be ASCII data URIs or standalone
  // Base64 strings rather than native JPEG/PNG/GIF/WebP bytes. Identify
  // only strict raster signatures, preserving the original push identity.
  const MAX_RASTER = 32 * 1024 * 1024;
  const B64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  function decodeBase64Raster(text) {
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(text) || text.length % 4 === 1 ||
        (text.includes("=") && text.length % 4 !== 0)) return null;
    const unpadded = text.replace(/=+$/, "");
    const tail = unpadded.length % 4;
    if (tail === 1 || (tail === 2 && (B64_ALPHABET.indexOf(unpadded.at(-1)) & 15)) ||
        (tail === 3 && (B64_ALPHABET.indexOf(unpadded.at(-1)) & 3))) return null;
    const out = new Uint8Array(Math.floor(unpadded.length * 6 / 8));
    let acc = 0, bits = 0, offset = 0;
    for (let i=0;i<unpadded.length;i++) {
      acc = (acc << 6) | B64_ALPHABET.indexOf(unpadded[i]); bits += 6;
      if (bits >= 8) { bits -= 8; out[offset++] = (acc >>> bits) & 255; }
    }
    return out;
  }
  function encodedRaster(part,output,index,partIndex,scriptTruncated) {
    if (!part.data.length || part.bytes > Math.ceil(MAX_RASTER * 4 / 3) + 128) return null;
    const prefix = decoder.decode(part.data.subarray(0,128));
    // Cheap signature hints prevent arbitrary text/binary pushes being
    // decoded or scanned across the entire feed.
    const header = /^data:(image\/(?:jpeg|png|gif|webp));base64,/i.exec(prefix);
    if (!header && !/^(?:\/9j\/|iVBORw0KGgo|R0lGOD[dl]h|UklGR)/.test(prefix)) return null;
    const headerLength = header ? header[0].length : 0;
    const complete = part.complete && !scriptTruncated;
    const body = decoder.decode(part.data.subarray(headerLength)).replace(/[\t\r\n ]/g,"");
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(body)) return null;
    // Only complete Base64 quartets can be decoded from a truncated push.
    // A complete push may legitimately be unpadded.
    const usable = complete ? body : body.slice(0,body.length - body.length % 4);
    const data = decodeBase64Raster(usable);
    if (!data || !data.length || data.length > MAX_RASTER) return null;
    const mime = sniff(data);
    if (!mime || (header && header[1].toLowerCase() !== mime)) return null;
    // Padding/whitespace in the missing suffix are unknown until recovery.
    const bytes = complete ? data.length : Math.floor((part.bytes-headerLength)*3/4);
    if (bytes < data.length || bytes > MAX_RASTER) return null;
    const file = {protocol:"base64-image",protocolLabel:"Base64 image",output:output.n==null?index:output.n,
      part:partIndex,mime,mimeSource:"signature",encoding:"base64",bytes,bytesEstimated:!complete,
      availableBytes:data.length,complete,data,wireBytes:part.bytes,wireAvailableBytes:part.data.length};
    // Native push bytes are needed for exact recovery-prefix checking, but
    // are never duplicated into JSON summaries or serialized catalogs.
    Object.defineProperty(file,"wireData",{value:part.data});
    return file;
  }
  function fromOutput(output,index) {
    const recognized = registry.flatMap(entry=>entry.files?entry.files(output,index):[]);
    if (recognized.length) return recognized;
    // A standalone OP_RETURN push can be an image even without a protocol marker.
    const script = output && (output.scriptPubKey || output.script) || {};
    return pushes(typeof script === "string" ? script : script.hex).flatMap(function (part, i) {
      const mime = sniff(part.data);
      if (mime && part.bytes <= MAX_RASTER) return [{
        protocol: "raw-image", protocolLabel: "Standalone image", output: output.n == null ? index : output.n,
        part: i, mime: mime, mimeSource: "signature", bytes: part.bytes,
        availableBytes: part.data.length, complete: part.complete, data: part.data
      }];
      const encoded = encodedRaster(part,output,index,i,!!script.isTruncated);
      return encoded ? [encoded] : [];
    });
  }
  function metadata(raw) {
    const tx=raw && (raw.tx || raw), outputs=tx && (tx.vout || tx.outputs);
    return Array.isArray(outputs)?outputs.flatMap((output,index)=>registry.flatMap(entry=>entry.metadata?entry.metadata(output,index):[])):[];
  }

  function files(raw) {
    const tx = raw && (raw.tx || raw), outputs = tx && (tx.vout || tx.outputs);
    return Array.isArray(outputs) ? outputs.flatMap(fromOutput) : [];
  }
  function parentInputs(raw) {
    const tx=raw && (raw.tx || raw), inputs=tx && (tx.vin || tx.inputs);
    return Array.isArray(inputs) ? inputs.filter(i=>i && typeof i.txid==="string" && /^[a-f0-9]{64}$/i.test(i.txid) && Number.isInteger(i.vout) && i.vout>=0 && i.vout<=0xffffffff).map(i=>({txid:i.txid.toLowerCase(),vout:i.vout})) : [];
  }
  function summarize(raw) {
    return {files: files(raw).map(function (file) {
      const value = Object.assign({}, file); delete value.data; return value;
    }), metadata: metadata(raw), parentInputs: parentInputs(raw), recordType: classify(raw)};
  }
  function classify(raw) {
    const krep=krepRecord(raw);
    if(krep)return krep;
    const tx=raw&&(raw.tx||raw),outputs=tx&&(tx.vout||tx.outputs);
    if(!Array.isArray(outputs))return null;
    for(let i=0;i<outputs.length;i++){
      const file=indelibleDriftFiles(outputs[i],i)[0];
      if(!file)continue;
      const meta=file.metadata||{};
      return {id:"indelible-drift-v1",name:file.name,protocol:file.protocol,version:1,output:file.output,
        segmentSequence:meta.segmentSequence,segmentCount:meta.segmentCount,eventCount:meta.eventCount,
        eventSenders:meta.eventSenders,componentBytes:meta.componentBytes,encryptedBytes:meta.encryptedBytes,
        signatureVerified:false,complete:file.complete};
    }
    const treechat=treechatPost(raw);
    if(treechat)return {id:"treechat-post",name:treechat.title?"Treechat · "+treechat.title:"Treechat post",
      protocol:"MAP+B",output:treechat.output,postId:treechat.postId,sourceUrl:treechat.sourceUrl,
      captureTitle:treechat.captureTitle,payloadBytes:treechat.payloadBytes,warningCode:treechat.warningCode,
      complete:treechat.complete};
    return null;
  }
  function treechatPost(raw) {
    const postId=metadata(raw).filter(record=>record.protocol==="MAP")
      .flatMap(record=>record.fields||[]).find(field=>field&&field.key==="treechat_post_id"&&
        typeof field.value==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(field.value));
    if(!postId)return null;
    const file=files(raw).find(item=>item.protocol==="B"&&/^text\//i.test(item.mime));
    let text="",captureTitle="",sourceUrl="",warningCode="";
    if(file&&file.data&&file.data.length){
      text=decoder.decode(file.data);
      const header=/^Title:\s*([^\r\n]+)\s*\r?\n\s*\r?\nURL Source:\s*(https?:\/\/[^\s\r\n]+)/i.exec(text);
      if(header){
        captureTitle=header[1].trim();
        try { const parsed=new URL(header[2]); if(parsed.protocol==="https:"||parsed.protocol==="http:")sourceUrl=parsed.href; } catch (_) {}
      }
      const warning=/^Warning:\s*Target URL returned error\s+(\d{3})\b/im.exec(text);
      if(warning)warningCode=warning[1];
    }
    return {postId:postId.value.toLowerCase(),url:"https://app.treechat.com/quest/post-"+postId.value.toLowerCase(),
      title:captureTitle,captureTitle:captureTitle,sourceUrl:sourceUrl,warningCode:warningCode,
      output:file?file.output:null,payloadBytes:file?file.bytes:0,complete:file?file.complete:false,text:text,
      mime:file?file.mime:"",fileName:file?file.name:""};
  }
  // External sites are optional protocol-specific navigation targets.
  // The outpoint identifies this inscription output, not verified current ownership.
  function externalLinks(coin, txid, file, metadataRecords) {
    if (coin !== "bsv" || typeof txid !== "string" || !/^[0-9a-f]{64}$/i.test(txid) ||
        !file || file.protocol !== "1Sat Ordinals" || !Number.isInteger(file.output) ||
        file.output < 0 || file.output > 0xffffffff) return [];
    const outpoint = txid.toLowerCase() + "_" + file.output;
    const links = [{label:"View on 1Sat Market",url:"https://1sat.market/outpoint/" + outpoint + "/timeline"}];
    const records = Array.isArray(metadataRecords) ? metadataRecords : [];
    if (records.some(record => record && record.protocol === "MAP" && Array.isArray(record.fields) &&
        record.fields.some(field => field && field.key === "app" && /^(?:zoide|zoidenft)$/i.test(field.value)) &&
        record.fields.some(field => field && field.key === "type" && field.value === "ordinal_mint"))) {
      links.push({label:"View on Zoide",url:"https://zoide.io/market/inscription/" + outpoint});
    }
    return links;
  }
  async function loadFile(coin, txid, file, fetcher, signal) {
    if (!/^(?:bsv|bsvTestnet)$/.test(coin) || !/^[0-9a-f]{64}$/i.test(txid) || !Number.isSafeInteger(file.output) || file.output < 0) throw new Error("Invalid BSV file identity.");
    const url = "https://api.whatsonchain.com/v1/bsv/" + (coin === "bsvTestnet" ? "test" : "main") + "/tx/" + txid + "/out/" + file.output + "/hex";
    const response = await fetcher(url, {signal: signal});
    if (!response.ok) throw new Error("BSV provider HTTP " + response.status);
    let hex = (await response.text()).trim();
    if (hex[0] === '"') hex = JSON.parse(hex);
    if (typeof hex !== "string" || !hex.length || hex.length % 2 || !/^[0-9a-f]+$/i.test(hex)) throw new Error("Provider returned an incomplete output script.");
    const result = fromOutput({n: file.output, scriptPubKey: {hex: hex}}, file.output).find(function (entry) { return entry.part === file.part && entry.protocol === file.protocol; });
    if (!result || !result.complete || result.mime !== file.mime && (file.mimeSource === "declared" || file.protocol === "base64-image"))
      throw new Error("Provider file does not match the saved record.");
    if (file.protocol === "base64-image") {
      if (result.wireBytes !== file.wireBytes || (file.wireData && !file.wireData.every((byte,i)=>result.wireData[i]===byte)))
        throw new Error("Provider Base64 push differs from the saved wire preview.");
    } else if (result.bytes !== file.bytes) throw new Error("Provider file does not match the saved record.");
    if (file.data && !file.data.every(function (byte, i) { return result.data[i] === byte; })) throw new Error("Provider file differs from the saved preview.");
    return result;
  }
  // Small, independently checked public records, loaded only when requested.
  const archivedTransactions=Object.freeze({"7a90cec7e748b65a9b938ed21cba9f2dbac483e5c6c41f6a9235115e9ce1426d":"data/related/bsv/7a90cec7e748b65a9b938ed21cba9f2dbac483e5c6c41f6a9235115e9ce1426d.json"});
  function archivePath(coin,txid) { return coin==="bsv" && Object.prototype.hasOwnProperty.call(archivedTransactions,txid) ? archivedTransactions[txid] : ""; }
  root.CHISEL_BSV_MEDIA = {protocolLabel:protocolLabel,isBitcomB:isBitcomB,twetchPost:twetchPost,treechatPost:treechatPost,encryptedFiles:encryptedFiles,encryptedLabel:encryptedLabel,archivePath:archivePath,pushes: pushes, sniff: sniff, fromOutput: fromOutput, files: files, summarize: summarize, classify: classify, loadFile: loadFile, registry: registry, metadata: metadata, glbMetadata: glbMetadata, externalLinks: externalLinks, parentInputs: parentInputs};
})(typeof window !== "undefined" ? window : globalThis);
