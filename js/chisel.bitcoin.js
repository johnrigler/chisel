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
  async function request(path,body){
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
    try{
      const response=await fetch(API+path,{method:body===undefined?"GET":"POST",body,
        ...(body===undefined?{}:{headers:{"Content-Type":"text/plain"}}),
        signal:controller.signal,credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store"});
      if(!response.ok)throw Error("Bitcoin provider HTTP "+response.status+". Check the transaction ID before retrying a broadcast.");
      return body===undefined?await response.json():(await response.text()).trim().toLowerCase();
    }finally{clearTimeout(timer);}
  }
  function requiredFee(fee,values={}){
    const inputs=Math.max(1,Number(values.inputCount)||1), extra=Math.max(0,Number(values.extraRecipientCount)||0);
    const data=String(values.opReturnHex||"").length/2;
    // Conservative upper bound for compressed or uncompressed legacy inputs.
    const bytes=10+180*inputs+34*(1+extra)+(data?12+data:0);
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
      output(units,await scriptFor(key));
    }
    if(!outputs.length)throw Error("Bitcoin transaction needs an output.");
    return "02000000"+C.varInt(inputs.length)+inputs.join("")+C.varInt(outputs.length)+outputs.join("")+"00000000";
  }
  const coin=Object.assign({},base,{
    ACCOUNT_ONLY:false,CAN_SEND:true,DEFAULT_FEE:"0.00000600",DEFAULT_BURN_AMOUNT:"0.00000600",
    HERO_TEXT:"Legacy P2PKH Bitcoin Send. Public OP_RETURN records, verified inputs, local signing and reviewed broadcast.",
    HELP_TEXT:"Mainnet legacy P2PKH only (1… addresses). 80-byte OP_RETURN compatibility limit. Default fee estimate: 3 sat/vB with a conservative input size; adjust before review if needed. IPFS CIDs belong in OP_RETURN ASCII, not the Ravencoin IPFS field.",
    getRequiredFeeUnits:requiredFee,
    async getAddressUtxos(_client,_values,address){
      await scriptFor(address);
      const rows=await request("/address/"+encodeURIComponent(address)+"/utxo");
      if(!Array.isArray(rows))throw Error("Invalid Bitcoin UTXO response.");
      return rows.filter(row=>row?.status?.confirmed===true).map(row=>{
        if(!/^[0-9a-f]{64}$/i.test(row.txid)||!Number.isSafeInteger(row.vout)||row.vout<0||row.vout>0xffffffff||!Number.isSafeInteger(row.value)||row.value<=0)throw Error("Invalid Bitcoin UTXO.");
        return {txid:row.txid.toLowerCase(),vout:row.vout,satoshis:row.value,address};
      });
    },
    createRawTransaction:createRaw,
    decodeRawTransaction(_client,_values,raw){return C.parseRawTransactionDetailed(raw);},
    signRawTransaction(raw,inputs){return C.signRawTransaction(raw,inputs);},
    async sendRawTransaction(_client,_values,signedHex){
      const parsed=C.parseRawTransactionDetailed(signedHex);
      if(parsed.segwit||parsed.vin.some(input=>!input.scriptSig))throw Error("Expected signed legacy Bitcoin transaction.");
      const expected=await C.transactionId(signedHex);
      const returned=await request("/tx",signedHex);
      if(returned!==expected)throw Error("Bitcoin submission response did not match "+expected+". Check this TXID before retrying.");
      return {txid:expected,result:expected,selectedProvider:"mempool.space"};
    }
  });
  C.installCoin("bitcoin",Object.freeze(coin));
})(window);
