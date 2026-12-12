/* Local mnemonic recovery and single-key conversion; no network or persistence. */
(function(root) {
  "use strict";
  const E = root.ethers, K = root.CHISEL_KEYS;
  const formats = Object.freeze({
    bitcoin:[0,0,128], mvc:[0,0,128], litecoin:[2,48,176],
    digibyte:[20,30,128], dogecoin:[3,30,158], ravencoin:[175,60,128],
    polygon:[60,null,null]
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
  function derive(phrase,network,options={}) {
    const clean=String(phrase||"").trim().toLowerCase().replace(/\s+/g," ");
    if (![12,15,18,21,24].includes(clean.split(" ").length)) throw new Error("Expected 12, 15, 18, 21 or 24 BIP-39 words.");
    const path=pathFor(network,options.index,options.legacy);
    const node=E.HDNodeWallet.fromPhrase(clean,String(options.passphrase||""),path);
    return Object.assign(fromPrivateKey(node.privateKey,true,network),{phrase:clean,path});
  }
  function importKey(input,network) {
    const key=K.decode(input,checksum);
    return fromPrivateKey(key.privateKeyHex,key.compressed,network);
  }
  root.CHISEL_WALLET=Object.freeze({pathFor,addressFromPublicKey,fromPrivateKey,derive,importKey});
})(typeof window!=="undefined"?window:globalThis);
