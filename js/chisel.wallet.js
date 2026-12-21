/* Local mnemonic recovery and single-key conversion; no network or persistence. */
(function(root) {
  "use strict";
  const E = root.ethers, K = root.CHISEL_KEYS;
  const formats = Object.freeze({
    bitcoin:[0,0,128], mvc:[0,0,128], litecoin:[2,48,176],
    digibyte:[20,30,128], dogecoin:[3,30,158], ravencoin:[175,60,128],
    polygon:[60,null,null], ethereum:[60,null,null],
    bsv:[236,0,128], bitcoincash:[145,0,128], ecash:[899,0,128]
  });
  function format(network) {
    if (!Object.prototype.hasOwnProperty.call(formats,network)) throw new Error("Unknown address format.");
    return formats[network];
  }
  function pathFor(network,index=0,legacy=false) {
    const f=format(network);
    if (!/^(0|[1-9][0-9]*)$/.test(String(index)) || Number(index)>2147483647) throw new Error("Invalid address index.");
    return legacy ? "m/44'/0'/0'/0/0" : "m/44'/"+f[0]+"'/0'/0/"+index;
  }
  const checksum=hex=>E.sha256(E.sha256("0x"+hex)).slice(2);
  const byte=n=>n.toString(16).padStart(2,"0");
  function base58check(hex) {
    const bytes=E.getBytes("0x"+hex+checksum(hex).slice(0,8));
    let zeros=0;
    while (zeros<bytes.length && bytes[zeros]===0) zeros++;
    return "1".repeat(zeros)+E.encodeBase58(bytes);
  }
  function addressFromPublicKey(publicKey,network) {
    const f=format(network);
    return f[1]===null ? E.computeAddress(publicKey) : base58check(byte(f[1])+E.ripemd160(E.sha256(publicKey)).slice(2));
  }
  function fromPrivateKey(input,compressed,network) {
    const key=K.validate(input), f=format(network);
    const publicKey=E.SigningKey.computePublicKey("0x"+key,compressed!==false);
    const identity="chisel:v1:"+E.SigningKey.computePublicKey("0x"+key,true).slice(2);
    return {privateKey:key,compressed:compressed!==false,publicKey,identity,
      address:addressFromPublicKey(publicKey,network),
      wif:f[2]===null ? null : base58check(byte(f[2])+key+(compressed===false?"":"01"))};
  }
  function normalizeSeed(input) {
    if(typeof input!=="string"||!/^(?:0x)?[0-9a-f]{128}$/i.test(input.trim())) throw new Error("Expected a 64-byte BIP39 seed (128 hexadecimal characters).");
    return input.trim().replace(/^0x/i,"").toLowerCase();
  }
  function seedFromMnemonic(phrase,passphrase="") {
    const clean=String(phrase||"").trim().toLowerCase().replace(/\s+/g," ");
    if (![12,15,18,21,24].includes(clean.split(" ").length)) throw new Error("Expected 12, 15, 18, 21 or 24 BIP-39 words.");
    return normalizeSeed(E.Mnemonic.fromPhrase(clean,String(passphrase||"")).computeSeed());
  }
  function masterFromSeed(seed) {
    return E.HDNodeWallet.fromSeed("0x"+normalizeSeed(seed));
  }
  function deriveSeed(seed,network,options={}) {
    const path=pathFor(network,options.index,options.legacy);
    const node=masterFromSeed(seed).derivePath(path);
    return Object.assign(fromPrivateKey(node.privateKey,true,network),{path});
  }
  function derive(phrase,network,options={}) {
    const clean=String(phrase||"").trim().toLowerCase().replace(/\s+/g," ");
    return Object.assign(deriveSeed(seedFromMnemonic(clean,options.passphrase),network,options),{phrase:clean});
  }
  // Use the same stable public BTC address for the credential ID independent of the current UI path.
  function seedCredentialId(seed) {
    return "chisel-bip39-seed:"+deriveSeed(seed,"bitcoin",{index:0}).address;
  }
  // One BIP32 master per overview; export only public children and exact paths.
  function publicKeysForSeed(seed,networks,options={}) {
    const master=masterFromSeed(seed);
    const keys=new Map();
    return networks.map(network=>{
      const path=pathFor(network,options.index,options.legacy);
      if(!keys.has(path))keys.set(path,master.derivePath(path).publicKey);
      return {network,path,publicKey:keys.get(path)};
    });
  }
  function publicKeysForMnemonic(phrase,networks,options={}) {
    return publicKeysForSeed(seedFromMnemonic(phrase,options.passphrase),networks,options);
  }
  function importKey(input,network) {
    const key=K.decode(input,checksum);
    return fromPrivateKey(key.privateKeyHex,key.compressed,network);
  }
  // Bitcoin address encodings are independent of the BIP32 derivation path.
  const B32 = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";
  function polymod(values) {
    let chk=1;
    const gen=[0x3b6a57b2,0x26508e6d,0x1ea119fa,0x3d4233dd,0x2a1462b3];
    for(const value of values){
      const top=chk>>>25;
      chk=((chk&0x1ffffff)<<5)^value;
      for(let i=0;i<5;i++)if((top>>>i)&1)chk^=gen[i];
    }
    return chk;
  }
  const hrpExpand=[3,3,0,2,3]; // "bc" high bits, separator, low bits
  const hash160=hex=>E.ripemd160(E.sha256(hex));
  function bitcoinAddress(publicKey,kind) {
    const compressed=E.SigningKey.computePublicKey(publicKey,true);
    const hash=hash160(compressed);
    if(kind==="legacy")return base58check("00"+hash.slice(2));
    if(kind==="nested")return base58check("05"+hash160("0x0014"+hash.slice(2)).slice(2));
    if(kind!=="segwit")throw Error("Unsupported Bitcoin address format.");
    const data=[0]; let acc=0,bits=0;
    for(const b of E.getBytes(hash)){
      acc=(acc<<8)|b;bits+=8;
      while(bits>=5){bits-=5;data.push((acc>>>bits)&31);}
    }
    if(bits)data.push((acc<<(5-bits))&31);
    const check=polymod([...hrpExpand,...data,0,0,0,0,0,0])^1;
    return "bc1"+data.map(v=>B32[v]).join("")+Array.from({length:6},(_,i)=>B32[(check>>>(5*(5-i)))&31]).join("");
  }
  function bitcoinTarget(value) {
    const s=String(value||"").trim();
    if(/^bc1q/i.test(s)){
      if(s!==s.toLowerCase()&&s!==s.toUpperCase())throw Error("Mixed-case Bech32 address.");
      const a=s.toLowerCase(),data=Array.from(a.slice(3),c=>B32.indexOf(c));
      if(a.length!==42||data.some(v=>v<0)||polymod([...hrpExpand,...data])!==1)throw Error("Invalid native SegWit P2WPKH address.");
      return {address:a,kind:"segwit",purposes:[84,44,49]};
    }
    if(/^[13][1-9A-HJ-NP-Za-km-z]{25,34}$/.test(s)){
      const h=E.toBeHex(E.decodeBase58(s),25).slice(2);
      if(h.slice(-8)!==checksum(h.slice(0,-8)).slice(0,8))throw Error("Invalid Base58 address checksum.");
      if(h.startsWith("00")&&s[0]==="1")return {address:s,kind:"legacy",purposes:[44,84,49]};
      if(h.startsWith("05")&&s[0]==="3")return {address:s,kind:"nested",purposes:[49,84,44]};
    }
    throw Error("Use a Bitcoin mainnet P2WPKH, P2PKH or nested P2WPKH address. Taproot is not supported.");
  }
  async function findBitcoinPath(phrase,target,options={}) {
    const wanted=bitcoinTarget(target);
    const bounded=(value,fallback,max)=>{
      const n=Number(value??fallback);
      if(!Number.isSafeInteger(n)||n<0||n>max)throw Error("Search range is outside the supported bounds.");
      return n;
    };
    const accountStart=bounded(options.accountStart,0,9999),accountEnd=bounded(options.accountEnd,49,9999);
    const indexStart=bounded(options.indexStart,0,9999),indexEnd=bounded(options.indexEnd,9,9999);
    if(accountEnd<accountStart||indexEnd<indexStart)throw Error("Search range end must be at least its start.");
    const changes=options.includeChange===false?[0]:[0,1];
    const total=(accountEnd-accountStart+1)*(indexEnd-indexStart+1)*changes.length*wanted.purposes.length;
    if(total>30000)throw Error("Search at most 30,000 paths per run; split larger searches into batches.");
    const clean=String(phrase||"").trim().toLowerCase().replace(/\s+/g," ");
    const mnemonic=E.Mnemonic.fromPhrase(clean,String(options.passphrase||""));
    const master=E.HDNodeWallet.fromSeed(mnemonic.computeSeed());
    let checked=0;
    const stopped=()=>typeof options.cancelled==="function"&&options.cancelled();
    const tick=async()=>{
      if(typeof options.progress==="function")options.progress({checked,total});
      if(typeof options.yieldControl==="function")await options.yieldControl();
    };
    // Scan each account's first address before walking later address indexes.
    // Keep account branches in memory only; neither keys nor seeds are returned.
    for(const purpose of wanted.purposes){
      const family=master.derivePath("m/"+purpose+"'/0'");
      const branches=[];
      for(let account=accountStart;account<=accountEnd;account++){
        if(stopped())return {cancelled:true,checked,total};
        const parent=family.deriveChild(account+0x80000000);
        for(const change of changes)branches.push({account,change,node:parent.deriveChild(change)});
        if((account-accountStart)%16===15)await tick();
      }
      for(let index=indexStart;index<=indexEnd;index++){
        for(const branch of branches){
          if(stopped())return {cancelled:true,checked,total};
          const child=branch.node.deriveChild(index),address=bitcoinAddress(child.publicKey,wanted.kind);
          checked++;
          if(address===wanted.address)return {found:true,checked,total,address,path:"m/"+purpose+"'/0'/"+branch.account+"'/"+branch.change+"/"+index,legacyAddress:bitcoinAddress(child.publicKey,"legacy"),segwitAddress:bitcoinAddress(child.publicKey,"segwit")};
          if(checked%16===0)await tick();
        }
      }
    }
    await tick();
    return {found:false,checked,total};
  }
  root.CHISEL_WALLET=Object.freeze({pathFor,addressFromPublicKey,fromPrivateKey,derive,normalizeSeed,seedFromMnemonic,deriveSeed,seedCredentialId,publicKeysForSeed,publicKeysForMnemonic,importKey,bitcoinAddress,bitcoinTarget,findBitcoinPath});
})(typeof window!=="undefined"?window:globalThis);
