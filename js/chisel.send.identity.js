/* Same-tab public BIP44 selection. Seed and child secrets never travel with it. */
(function(root){
  "use strict";
  const KEY="chisel.pendingIndexedSend.v1";
  const W=root.CHISEL_WALLET, A=root.CHISEL_IDENTITY_ACCOUNTS;
  const networks=new Set(["bitcoin","litecoin","digibyte","ravencoin","bsv","polygon"]);
  function create(seed,index,network,createdAt=Date.now()){
    if(!networks.has(network))throw Error("This currency has no native Send workspace.");
    const rows=A.rowsForPublicKeys(W.publicKeysForSeed(seed,A.networks.map(n=>n.id),{index}));
    return {createdAt,network,index:Number(index),accounts:rows.filter(a=>networks.has(a.id)).map(a=>({
      currency:a.id,ticker:a.symbol,address:a.address,path:a.path
    }))};
  }
  function take(storage,now=Date.now()){
    const raw=storage.getItem(KEY);
    storage.removeItem(KEY);
    if(!raw||raw.length>4096)return null;
    try{
      const p=JSON.parse(raw);
      if(!Number.isSafeInteger(p.createdAt)||now-p.createdAt<0||now-p.createdAt>120000||
        !Number.isInteger(p.index)||!networks.has(p.network)||!Array.isArray(p.accounts)||p.accounts.length!==networks.size)return null;
      const seen=new Set(),accounts={};
      for(const a of p.accounts){
        const n=A.networks.find(n=>n.id===a.currency);
        if(!n||!networks.has(a.currency)||seen.has(a.currency)||a.ticker!==n.symbol||
          a.path!==W.pathFor(a.currency,p.index)||!A.isPublicAddress(a.currency,a.address))return null;
        seen.add(a.currency);
        accounts[a.currency]=Object.freeze({currency:a.currency,ticker:n.symbol,address:a.address,path:a.path});
      }
      return Object.freeze({network:p.network,index:p.index,accounts:Object.freeze(accounts)});
    }catch{return null;}
  }
  function unlock(credential,profile,currency){
    const expected=profile?.accounts[currency];
    if(!expected||!credential)throw Error("No matching account.");
    const seed=W.normalizeSeed(credential.password);
    if(credential.id!==W.seedCredentialId(seed))throw Error("Not a matching saved seed.");
    const child=W.deriveSeed(seed,currency,{index:profile.index});
    if(child.address!==expected.address||child.path!==expected.path)throw Error("The seed does not match the selected address.");
    return child;
  }
  root.CHISEL_INDEXED_SEND=Object.freeze({KEY,create,take,unlock,supports:n=>networks.has(n)});
})(typeof window!=="undefined"?window:globalThis);
