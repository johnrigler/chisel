/* Selected public identity across same-origin clients. This is NOT a wallet,
   bearer credential, or permission to sign, publish, or spend. */
(function(root){
  "use strict";
  const KEY="chisel.selectedIdentity.v1", TYPE="chisel-client-identity", TTL=8*60*60*1000;
  const coins=Object.freeze({bitcoin:0,mvc:0,litecoin:2,digibyte:20,dogecoin:3,ravencoin:175,polygon:60,ethereum:60,bsv:236,bitcoincash:145,ecash:899});
  const isIdentity=v=>typeof v==="string"&&/^chisel:v1:0[23][0-9a-f]{64}$/.test(v);
  const fields=(v,names)=>v&&typeof v==="object"&&!Array.isArray(v)&&Object.keys(v).sort().join(",")===names;
  function pathOK(network,source,path){
    if(source==="key")return path==="";
    if(source!=="seed"||typeof path!=="string")return false;
    if(path==="m/44'/0'/0'/0/0")return true;
    const m=/^m\/44'\/(\d+)'\/0'\/0\/(0|[1-9]\d*)$/.exec(path);
    return !!m&&m[1]===String(coins[network])&&Number(m[2])<=2147483647;
  }
  function validPayload(p,origin,now){
    return fields(p,"expiresAt,issuedAt,network,nonce,origin,path,source") &&
      typeof p.network==="string"&&Object.hasOwn(coins,p.network)&&pathOK(p.network,p.source,p.path)&&
      typeof origin==="string"&&p.origin===origin&&/^https?:\/\/[^/]+$/.test(origin)&&
      typeof p.nonce==="string"&&/^[0-9a-f]{32}$/.test(p.nonce)&&
      Number.isSafeInteger(p.issuedAt)&&Number.isSafeInteger(p.expiresAt)&&
      p.expiresAt-p.issuedAt===TTL&&p.issuedAt<=now&&now<p.expiresAt;
  }
  function validEnvelope(e,origin,now){
    return fields(e,"format,identity,payload,proof,type")&&e.format==="chisel-signed-v1"&&e.type===TYPE&&isIdentity(e.identity)&&
      fields(e.proof,"algorithm,digest,signature")&&e.proof.algorithm==="secp256k1-sha256"&&
      typeof e.proof.digest==="string"&&typeof e.proof.signature==="string"&&
      /^[0-9a-f]{64}$/.test(e.proof.digest)&&/^[0-9a-f]{128}$/.test(e.proof.signature)&&validPayload(e.payload,origin,now);
  }
  async function create({privateKeyHex,network,source,path="",origin,now=Date.now()}){
    const nonce=Array.from(root.crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,"0")).join("");
    const payload={network,source,path,origin,issuedAt:now,expiresAt:now+TTL,nonce};
    if(!validPayload(payload,origin,now))throw Error("Invalid selected identity.");
    const proof=await root.CHISEL.signArtifact({privateKeyHex,type:TYPE,payload});
    if(!await verify(proof,origin,now))throw Error("Identity selection could not be verified.");
    return proof;
  }
  async function verify(e,origin,now=Date.now()){
    if(!validEnvelope(e,origin,now))return false;
    try{return await root.CHISEL.verifyArtifact(e)===true;}catch{return false;}
  }
  function changed(){if(typeof root.Event==="function")root.dispatchEvent?.(new root.Event("chisel-client-identity-changed"));}
  function store(storage,envelope){storage.setItem(KEY,JSON.stringify(envelope));changed();}
  function clear(storage){storage.removeItem(KEY);changed();}
  function raw(storage){try{const value=storage.getItem(KEY);return value&&value.length<=4096?JSON.parse(value):null;}catch{return null;}}
  // Chisel pages already contain the signer. A lightweight client loads its
  // shared verifier only if a session exists, from the same Chisel release.
  const src=root.document?.currentScript?.src;
  const base=src?new URL("../",src):null;
  let loading;
  async function ensureVerifier(){
    if(typeof root.CHISEL?.verifyArtifact==="function")return;
    if(!base||base.origin!==root.location?.origin)throw Error("Shared verifier unavailable.");
    if(!loading)loading=(async()=>{
      for(const path of ["js/chisel.js","js/chisel.sign.js","vendor/noble-secp256k1-3.2.0.browser.js","js/chisel.secp256k1.js","js/chisel.secp256k1.noble.js","js/chisel.sign.backend.js","js/chisel.identity.js"]){
        await new Promise((resolve,reject)=>{
          const script=root.document.createElement("script");script.src=new URL(path,base).href;
          script.onload=resolve;script.onerror=()=>reject(Error("Shared verifier unavailable."));
          root.document.head.append(script);
        });
      }
      if(typeof root.CHISEL?.verifyArtifact!=="function")throw Error("Shared verifier unavailable.");
    })().catch(e=>{loading=null;throw e;});
    return loading;
  }
  async function read(storage,origin,now=Date.now()){
    const e=raw(storage);
    if(!validEnvelope(e,origin,now))return null;
    try{await ensureVerifier();return await verify(e,origin,now)?e:null;}catch{return null;}
  }
  function label(e){return e?e.payload.network.toUpperCase()+" · "+e.identity.slice(10,18)+"…"+e.identity.slice(-8):"No shared identity selected";}
  function mount(container){
    const output=container.querySelector("[data-identity-display]"), signout=container.querySelector("[data-identity-clear]");
    let generation=0,timer;
    async function refresh(){
      const current=++generation;clearTimeout(timer);
      let e=null;try{e=await read(root.localStorage,root.location.origin);}catch{}
      if(current!==generation)return;
      output.textContent=label(e);output.title=e?.identity||"";
      if(container.hasAttribute("data-identity-hide-empty"))container.hidden=!e;
      if(signout)signout.hidden=!e;
      if(e)timer=setTimeout(refresh,Math.max(0,e.payload.expiresAt-Date.now()+1));
    }
    signout?.addEventListener("click",()=>{try{clear(root.localStorage);}catch{}refresh();});
    root.addEventListener("storage",e=>{if(e.key===KEY||e.key===null)refresh();});
    root.addEventListener("chisel-client-identity-changed",refresh);
    root.addEventListener("pageshow",refresh);refresh();
  }
  root.CHISEL_CLIENT_IDENTITY=Object.freeze({KEY,TYPE,TTL,create,verify,store,clear,read,label,mount,isIdentity});
  if(root.document)root.document.addEventListener("DOMContentLoaded",()=>root.document.querySelectorAll("[data-chisel-client-identity]").forEach(mount));
})(typeof window==="undefined"?globalThis:window);
