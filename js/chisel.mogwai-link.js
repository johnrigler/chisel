/* Typed, local-only Chisel/Mogwai identity link. Never a transaction or access grant. */
(function(root){
  "use strict";
  const TYPE="mogwai-webrtc-identity-link-v1", PENDING="mogwai.cryptoLink.pending.v1", RESULT="mogwai.cryptoLink.result.v1", SAVED="mogwai.cryptoLink.v1";
  const ORIGIN="https://johnrigler.github.io", RETURN=ORIGIN+"/mogwai/app/tools/media-notes/#headless-peer", SIGN=ORIGIN+"/chisel/identity.html?mogwaiLink=1";
  const AUDIENCE="msie:v0:c4cf26a72309ea4f732336111415522ea79eaf072990722f1a3afb3d677980a2", TTL=7*24*60*60, REQUEST_TTL=600;
  const epoch=()=>Math.floor(Date.now()/1000), hex32=v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);
  const exact=(v,keys)=>!!v&&typeof v==="object"&&!Array.isArray(v)&&Object.keys(v).sort().join(",")===keys.slice().sort().join(",");
  const read=(store,key)=>{try{const s=store.getItem(key);return s&&s.length<=4096?JSON.parse(s):null;}catch{return null;}};
  function validRequest(p,now=epoch()){
    return exact(p,["devicePublicKey","audience","nonce","requestedAt"])&&hex32(p.devicePublicKey)&&p.audience===AUDIENCE&&hex32(p.nonce)&&Number.isSafeInteger(p.requestedAt)&&p.requestedAt<=now&&now-p.requestedAt<=REQUEST_TTL;
  }
  function begin(store,devicePublicKey,now=epoch()){
    const nonce=Array.from(root.crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,"0")).join("");
    const request={devicePublicKey,audience:AUDIENCE,nonce,requestedAt:now};
    if(!validRequest(request,now))throw Error("Invalid device link request");
    store.removeItem(RESULT);store.setItem(PENDING,JSON.stringify(request));return request;
  }
  function validEnvelope(e,devicePublicKey,now=epoch()){
    const p=e?.payload;
    return exact(e,["format","type","identity","payload","proof"])&&e.format==="chisel-signed-v1"&&e.type===TYPE&&/^chisel:v1:0[23][a-f0-9]{64}$/.test(e.identity)&&
      exact(e.proof,["algorithm","digest","signature"])&&e.proof.algorithm==="secp256k1-sha256"&&hex32(e.proof.digest)&&/^[a-f0-9]{128}$/.test(e.proof.signature)&&
      exact(p,["devicePublicKey","audience","nonce","network","address","issuedAt","expiresAt"])&&p.devicePublicKey===devicePublicKey&&hex32(p.devicePublicKey)&&p.audience===AUDIENCE&&hex32(p.nonce)&&p.network==="litecoin-mainnet-p2pkh"&&/^L[1-9A-HJ-NP-Za-km-z]{25,34}$/.test(p.address)&&Number.isSafeInteger(p.issuedAt)&&Number.isSafeInteger(p.expiresAt)&&p.issuedAt<=now&&now<p.expiresAt&&p.expiresAt-p.issuedAt===TTL;
  }
  async function address(identity){
    const C=root.CHISEL;if(!/^chisel:v1:0[23][a-f0-9]{64}$/.test(identity))throw Error("Invalid crypto identity");
    const pub=C.hexToUint8Array(identity.slice(10));const hash=C.ripemd160Bytes(C.hexToUint8Array(await C.sha256Hex(C.bytesToHex(pub))));
    return C.base58CheckEncode(C.concatBytes(new Uint8Array([48]),new Uint8Array(hash)));
  }
  async function verify(e,devicePublicKey,now=epoch()){
    try{return validEnvelope(e,devicePublicKey,now)&&await root.CHISEL.verifyArtifact(e)===true&&await address(e.identity)===e.payload.address;}catch{return false;}
  }
  async function sign(request,privateKeyHex,now=epoch()){
    if(!validRequest(request,now))throw Error("Device link request expired. Return to Mogwai.");
    const C=root.CHISEL, identity=C.identityFromPrivateKey(privateKeyHex);
    const p={devicePublicKey:request.devicePublicKey,audience:request.audience,nonce:request.nonce,network:"litecoin-mainnet-p2pkh",address:await address(identity),issuedAt:now,expiresAt:now+TTL};
    const e=await C.signArtifact({privateKeyHex,type:TYPE,payload:p});if(!await verify(e,request.devicePublicKey,now))throw Error("Identity signature failed verification");return e;
  }
  async function take(session,storage,devicePublicKey,now=epoch()){
    const e=read(session,RESULT), request=read(session,PENDING);if(!e)return null;
    session.removeItem(RESULT);session.removeItem(PENDING);
    if(!validRequest(request,now)||request.devicePublicKey!==devicePublicKey||e?.payload?.nonce!==request.nonce||e.payload.issuedAt<request.requestedAt||!await verify(e,devicePublicKey,now))throw Error("Device link did not match the active request");
    storage.setItem(SAVED,JSON.stringify(e));return e;
  }
  root.CHISEL_MOGWAI_LINK=Object.freeze({TYPE,PENDING,RESULT,SAVED,ORIGIN,RETURN,SIGN,AUDIENCE,TTL,REQUEST_TTL,epoch,read,validRequest,validEnvelope,begin,verify,sign,take,address});
})(globalThis);
