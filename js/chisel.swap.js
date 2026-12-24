/* Read-only THORChain handoff. Never accepts a wallet address, key, memo or transaction. */
(function(root){
  "use strict";
  const PAIR="https://swap.thorchain.org/sell-BTC-buy-BCH";
  const MAX=21000000n*100000000n;
  function normalizeAmount(raw){
    if(typeof raw!=="string")throw Error("Enter a BTC amount.");
    const s=raw.trim();
    if(!s)return null;
    if(s.length>18||!/^\d{1,8}(?:\.\d{1,8})?$/.test(s))throw Error("Use a positive BTC decimal with at most eight places.");
    const [whole,fraction=""]=s.split(".");
    const sats=BigInt(whole)*100000000n+BigInt(fraction.padEnd(8,"0"));
    if(sats<=0n||sats>MAX)throw Error("Enter a positive Bitcoin amount no greater than 21 million BTC.");
    const decimals=(sats%100000000n).toString().padStart(8,"0").replace(/0+$/,"");
    return {sats,amount:(sats/100000000n).toString()+(decimals?"."+decimals:"")};
  }
  function quoteUrl(raw){
    const n=normalizeAmount(raw);
    return PAIR+(n?"?amount="+encodeURIComponent(n.amount):"");
  }
  function bind(doc){
    const amount=doc.getElementById("swapAmount"),quote=doc.getElementById("swapQuote"),status=doc.getElementById("swapSats");
    if(!amount||!quote||!status)return;
    function render(){
      try{
        const n=normalizeAmount(amount.value);
        quote.href=quoteUrl(amount.value);quote.removeAttribute("aria-disabled");
        status.textContent=n?n.sats.toString()+" satoshis, before separate Bitcoin miner fees.":"Enter an amount or continue to the quote page without one.";
      }catch(e){
        quote.removeAttribute("href");quote.setAttribute("aria-disabled","true");status.textContent=e.message;
      }
    }
    amount.addEventListener("input",render);
    quote.addEventListener("click",event=>{if(!quote.getAttribute("href"))event.preventDefault();});
    render();
    const legacy=doc.getElementById("swapLegacyAddress"),cash=doc.getElementById("swapCashAddress"),cashStatus=doc.getElementById("swapCashStatus"),copy=doc.getElementById("swapCopyCash");
    if(!legacy||!cash||!cashStatus||!copy)return;
    function convert(){
      cash.textContent="";cash.hidden=copy.hidden=true;
      if(!legacy.value.trim()){
        cashStatus.textContent="Only mainnet P2PKH addresses are accepted. Conversion is local.";return;
      }
      try{
        cash.textContent=root.CHISEL_IDENTITY_ACCOUNTS.legacyToBitcoinCash(legacy.value.trim());
        cash.hidden=copy.hidden=false;
        cashStatus.textContent="Same public-key hash, encoded for Bitcoin Cash. Verify you control the key.";
      }catch(e){cashStatus.textContent=e.message||"Invalid Bitcoin public address.";}
    }
    legacy.addEventListener("input",convert);
    copy.addEventListener("click",async()=>{
      if(cash.hidden||!cash.textContent)return;
      try{await root.navigator.clipboard.writeText(cash.textContent);cashStatus.textContent="BCH address copied. Verify the key and destination before use.";}
      catch{cashStatus.textContent="Copy unavailable. Select the displayed address.";}
    });
    convert();
  }
  root.CHISEL_SWAP=Object.freeze({normalizeAmount,quoteUrl,bind});
  if(root.document)bind(root.document);
})(typeof window==="undefined"?globalThis:window);
