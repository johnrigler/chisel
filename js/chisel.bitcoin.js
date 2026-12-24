/* Bitcoin mainnet legacy P2PKH writer: reuse Chisel's reviewed UTXO pipeline. */
(function(root){
  "use strict";
  const C=root.CHISEL, base=C.getCoin("bitcoin"), API=base.DEFAULT_RPC_URL;
  const DUST=546, MAX_DATA=80, FEE_RATE=3;
  async function scriptFor(address){
    const bytes=await C.base58CheckDecode(String(address));
    if(bytes.length!==21||bytes[0]!==0)throw Error("Bitcoin Send currently requires mainnet legacy P2PKH addresses.");
    return "76a914"+C.bytesToHex(bytes.slice(1))+"88ac";
  }
  // Native witness v0 destinations (BIP173); signing inputs remain legacy P2PKH.
  const BECH32="qpzry9x8gf2tvdw0s3jn54khce6mua7l", GENERATORS=[0x3b6a57b2,0x26508e6d,0x1ea119fa,0x3d4233dd,0x2a1462b3];
  function witnessV0Script(address){
    if(typeof address!=="string"||address.length>90||
       (address!==address.toLowerCase()&&address!==address.toUpperCase()))throw Error("Invalid or mixed-case SegWit address.");
    const value=address.toLowerCase();
    if(!value.startsWith("bc1")||value.length<14)throw Error("Expected a Bitcoin mainnet SegWit address.");
    const data=Array.from(value.slice(3),c=>BECH32.indexOf(c));
    if(data.some(n=>n<0)||data[0]!==0)throw Error("Only Bitcoin mainnet witness version 0 recipients are supported.");
    let check=1;
    for(const n of [3,3,0,2,3,...data]){
      const top=check>>>25;
      check=((check&0x1ffffff)<<5)^n;
      for(let i=0;i<5;i++)if((top>>>i)&1)check^=GENERATORS[i];
    }
    if(check!==1)throw Error("Invalid SegWit address checksum.");
    const bytes=[];let acc=0,bits=0;
    for(const n of data.slice(1,-6)){
      acc=(acc<<5)|n;bits+=5;
      while(bits>=8){bits-=8;bytes.push((acc>>>bits)&255);}
      acc&=(1<<bits)-1;
    }
    if(bits>=5||acc!==0||![20,32].includes(bytes.length))throw Error("Invalid witness v0 program length or padding.");
    return "00"+bytes.length.toString(16).padStart(2,"0")+C.bytesToHex(new Uint8Array(bytes));
  }
  async function outputScriptForAddress(address){
    if(typeof address!=="string")throw Error("Expected Bitcoin recipient address.");
    if(/^bc1/i.test(address))return witnessV0Script(address);
    return scriptFor(address);
  }
  const READ_APIS=[["mempool.space",API],["blockstream.info","https://blockstream.info/api"]];
  function retryHint(api){
    const seconds=root.CHISEL_NETWORK_DIAGNOSTICS?.retryAfterSeconds?.(api)||0;
    return seconds>0?"; retry in "+seconds+"s":"";
  }
  async function readFrom(api,path,text){
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
    try{
      let response;
      try{
        response=await fetch(api+path,{method:"GET",signal:controller.signal,
          credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store"});
      }catch(_){
        const hint=retryHint(api);
        throw Error(controller.signal.aborted?"timeout":hint?"provider cooldown"+hint:"network request failed");
      }
      if(!response.ok)throw Error("HTTP "+response.status+retryHint(api));
      try{return text?await response.text():await response.json();}
      catch(_){throw Error(controller.signal.aborted?"timeout":"invalid response");}
    }finally{clearTimeout(timer);}
  }
  async function readWithFallback(label,path,text,validate){
    const errors=[];
    for(const [name,api] of READ_APIS){
      try{
        const result=await validate(await readFrom(api,path,text));
        if(errors.length){
          try{root.CHISEL_DIAGNOSTICS?.record("bitcoin.read.fallback",label+" via "+name,{coin:"bitcoin"});}catch(_){}
        }
        return result;
      }catch(error){errors.push(name+": "+error.message);}
    }
    throw Error("Bitcoin "+label+" unavailable ("+errors.join(" | ")+"). Retry the read when a provider becomes available.");
  }
  // Broadcast remains single-provider and single-attempt. A lost response is
  // not permission to resend a transaction using the read fallback.
  async function broadcast(signedHex){
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
    try{
      const response=await fetch(API+"/tx",{method:"POST",body:signedHex,
        headers:{"Content-Type":"text/plain"},signal:controller.signal,
        credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store"});
      if(!response.ok)throw Error("Bitcoin provider HTTP "+response.status+". Check the transaction ID before retrying a broadcast.");
      return (await response.text()).trim().toLowerCase();
    }finally{clearTimeout(timer);}
  }
  function requiredFee(fee,values={}){
    const inputs=Math.max(1,Number(values.inputCount)||1), extra=Math.max(0,Number(values.extraRecipientCount)||0);
    const data=String(values.opReturnHex||"").length/2;
    // Conservative upper bound for compressed or uncompressed legacy inputs.
    const bytes=10+180*inputs+34+43*extra+(data?12+data:0);
    return Math.max(Number(fee)||0,Math.ceil(bytes*FEE_RATE));
  }
  async function createRaw(_client,_values,vin,vout){
    if(!Array.isArray(vin)||!vin.length||vin.length>100)throw Error("Bitcoin transaction needs 1–100 inputs.");
    const seen=new Set();
    const inputs=vin.map(input=>{
      if(!/^[0-9a-f]{64}$/i.test(input.txid)||!Number.isInteger(input.vout)||input.vout<0||input.vout>0xffffffff)throw Error("Invalid Bitcoin input.");
      const id=input.txid.toLowerCase()+":"+input.vout;
      if(seen.has(id))throw Error("Duplicate Bitcoin input.");
      seen.add(id);
      return C.reverseHex(input.txid.toLowerCase())+C.uint32LEHex(input.vout)+"00ffffffff";
    });
    const outputs=[];
    function output(value,script){outputs.push(C.uint64LEHex(value)+C.varInt(script.length/2)+script);}
    for(const key of Object.keys(vout)){
      if(key==="ipfs")throw Error("Put an IPFS CID in OP_RETURN ASCII instead.");
      if(key==="data"){
        const hex=String(vout[key]).toLowerCase();
        if(!/^(?:[0-9a-f]{2})+$/.test(hex)||hex.length/2>MAX_DATA)throw Error("Bitcoin Chisel records are limited to 80 payload bytes for conservative relay compatibility.");
        output(0,C.buildOpReturnScript(hex));continue;
      }
      const units=base.coinToUnits(vout[key]);
      if(units<DUST)throw Error("Bitcoin P2PKH output is below the 546-sat dust threshold.");
      output(units,await outputScriptForAddress(key));
    }
    if(!outputs.length)throw Error("Bitcoin transaction needs an output.");
    return "02000000"+C.varInt(inputs.length)+inputs.join("")+C.varInt(outputs.length)+outputs.join("")+"00000000";
  }
  const coin=Object.assign({},base,{
    ACCOUNT_ONLY:false,CAN_SEND:true,DEFAULT_FEE:"0.00000600",DEFAULT_BURN_AMOUNT:"0.00000600",
    HERO_TEXT:"Legacy P2PKH Bitcoin Send. Public OP_RETURN records, verified inputs, local signing and reviewed broadcast.",
    HELP_TEXT:"Inputs: mainnet legacy P2PKH (1… addresses). Recipients: legacy P2PKH or native witness v0 (bc1q…). 80-byte OP_RETURN compatibility limit. Default fee estimate: 3 sat/vB with a conservative input size; adjust before review if needed. IPFS CIDs belong in OP_RETURN ASCII, not the Ravencoin IPFS field.",
    getRequiredFeeUnits:requiredFee,
    outputScriptForAddress,
    async getAddressUtxos(_client,_values,address){
      await scriptFor(address);
      return readWithFallback("UTXO lookup","/address/"+encodeURIComponent(address)+"/utxo",false,rows=>{
        if(!Array.isArray(rows)||rows.some(row=>typeof row?.status?.confirmed!=="boolean"))throw Error("invalid UTXO response");
        return rows.filter(row=>row.status.confirmed).map(row=>{
          if(!/^[0-9a-f]{64}$/i.test(row.txid)||!Number.isSafeInteger(row.vout)||row.vout<0||row.vout>0xffffffff||!Number.isSafeInteger(row.value)||row.value<=0)throw Error("invalid UTXO");
          return {txid:row.txid.toLowerCase(),vout:row.vout,satoshis:row.value,address};
        });
      });
    },
    async getRawTransaction(_client,_values,txid){
      if(!/^[0-9a-f]{64}$/i.test(txid))throw Error("Expected a transaction ID.");
      const expected=txid.toLowerCase();
      return readWithFallback("previous transaction lookup","/tx/"+expected+"/hex",true,async raw=>{
        const hex=String(raw).trim();
        let actual;
        try{actual=await C.transactionId(hex);}catch(_){throw Error("invalid previous transaction bytes");}
        if(actual!==expected)throw Error("provider returned a different transaction");
        return hex;
      });
    },
    createRawTransaction:createRaw,
    decodeRawTransaction(_client,_values,raw){return C.parseRawTransactionDetailed(raw);},
    signRawTransaction(raw,inputs){return C.signRawTransaction(raw,inputs);},
    async sendRawTransaction(_client,_values,signedHex){
      const parsed=C.parseRawTransactionDetailed(signedHex);
      if(parsed.segwit||parsed.vin.some(input=>!input.scriptSig))throw Error("Expected signed legacy Bitcoin transaction.");
      const expected=await C.transactionId(signedHex);
      const returned=await broadcast(signedHex);
      if(returned!==expected)throw Error("Bitcoin submission response did not match "+expected+". Check this TXID before retrying.");
      return {txid:expected,result:expected,selectedProvider:"mempool.space"};
    }
  });
  C.installCoin("bitcoin",Object.freeze(coin));
})(window);
