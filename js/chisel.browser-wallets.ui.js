/* The extension exposes an EVM account, not the private-key-derived Chisel identity. */
(function(root) {
  "use strict";
  const $ = id => document.getElementById(id);
  const select=$("browserWalletSelect"), refresh=$("browserWalletRefresh"), connect=$("browserWalletConnect"),
    disconnect=$("browserWalletDisconnect"), status=$("browserWalletStatus"), result=$("browserWalletPublic"),
    compared=$("browserWalletChiselComparison");
  const api=root.CHISEL_BROWSER_WALLETS, discovery=api?.discovery;
  const resume=root.CHISEL_CLIENT_IDENTITY?.resume;
  const prior=$("identityBack"), next=$("browserWalletContinue"), notice=$("browserWalletReturnNotice");
  let target="";
  try{target=resume?.peek(root.sessionStorage,root.location.href)||"";}catch{}
  // Older links may have opened a separate tab. A validated referrer is a
  // manual fallback only, never an automatic navigation or exact hash claim.
  let previous="";
  try{if(!target&&!new URL(root.location.href).searchParams.has("resume"))previous=resume?.safeTarget(document.referrer,root.location.href)||"";}catch{}
  let mogwaiHome=false;
  try{const entry=new URL(root.location.href);mogwaiHome=entry.origin==="https://johnrigler.github.io"&&entry.pathname==="/chisel/identity.html"&&entry.searchParams.get("mogwaiSession")==="1"&&!entry.searchParams.has("return")&&!entry.searchParams.has("signDigest")&&!entry.searchParams.has("resume");}catch{}
  if(target||previous){
    for(const link of [prior,next])if(link){link.href=target||previous;link.textContent="BACK TO PREVIOUS CHISEL PAGE";if(target)link.onclick=event=>{event.preventDefault();if(!resume.go()){link.href="index.html";link.textContent="CONTINUE TO CHISEL";link.onclick=null;}};}
    if(notice){notice.hidden=false;notice.textContent=target?"Successful connection returns you to the page you opened Identity from.":"Use Back to return to the previous Chisel page.";}
  }else if(mogwaiHome){
    if(next){next.href="https://johnrigler.github.io/mogwai/app/";next.textContent="RETURN TO MOGWAI HOME";}
    if(notice){notice.hidden=false;notice.textContent="Return to Mogwai whenever ready. Connecting this wallet does not select a signed Chisel identity.";}
  }
  if(!select || !discovery) return;
  let connection=null, generation=0, busy=false;
  function selected(){return discovery.list().find(item=>item.id===select.value);}
  function controls(){connect.disabled=busy||!selected();disconnect.disabled=!connection&&!busy;select.disabled=busy;refresh.disabled=busy;}
  function invalidate(message){
    generation++;connection=null;busy=false;result.textContent="";compared.textContent="";
    status.textContent=message;controls();
  }
  function renderWallets(){
    const previous=select.value, items=discovery.list();
    select.replaceChildren();
    const blank=document.createElement("option");
    blank.value="";blank.textContent=items.length?"Select a browser wallet":"No browser wallet detected";
    select.appendChild(blank);
    for(const item of items){const option=document.createElement("option");option.value=item.id;option.textContent=item.name;select.appendChild(option);}
    if(items.some(item=>item.id===previous))select.value=previous;
    controls();
  }
  async function compare(){
    const current=connection;
    if(!current)return;
    let existing=null;
    try{existing=await root.CHISEL_CLIENT_IDENTITY?.read(root.localStorage,root.location.origin);}catch(_){}
    if(current!==connection)return;
    if(!existing){compared.textContent="No signed Chisel identity selected. Wallet connection does not create or replace one.";return;}
    if(!["polygon","ethereum"].includes(existing.payload.network)){
      compared.textContent="The signed Chisel identity uses another currency. Its key is not assumed to be this EVM wallet.";
      return;
    }
    try{
      const evm=root.ethers.computeAddress("0x"+existing.identity.slice("chisel:v1:".length));
      compared.textContent=evm.toLowerCase()===current.from.toLowerCase()
        ?"The public address matches the selected signed Chisel identity. The extension controls its own signer."
        :"The public wallet address differs from the selected signed Chisel identity. Neither was changed.";
    }catch(_){compared.textContent="Could not compare the public address with the signed Chisel identity.";}
  }
  refresh.onclick=()=>{discovery.refresh();renderWallets();};
  select.onchange=()=>invalidate("Wallet selection changed. Connect explicitly to see its public account.");
  disconnect.onclick=()=>invalidate("Disconnected in this Chisel page. Manage site permissions inside your wallet extension.");
  connect.onclick=async()=>{
    const item=selected();if(!item||busy)return;
    invalidate("Waiting for your wallet to approve account access…");
    const token=generation;busy=true;controls();
    try{
      const connected=await api.connectPublic(item.provider);
      if(token!==generation||selected()?.provider!==item.provider)return;
      connection={...connected,provider:item.provider};
      const network=connected.chainId===1?"Ethereum mainnet":connected.chainId===137?"Polygon mainnet":"Other EVM network";
      status.textContent=item.name+" connected · "+network+" ("+connected.chainId+").";
      result.textContent=connected.from;
      if(target&&resume.go())return;
      compare();
    }catch(error){
      if(token===generation)status.textContent=error?.code===4001?"Wallet connection declined. Nothing changed.":"Wallet connection unavailable. No account was selected.";
    }finally{if(token===generation){busy=false;controls();}}
  };
  discovery.subscribe(renderWallets);
  discovery.onChange((item,type)=>{
    if(connection?.provider===item.provider)invalidate("Wallet "+(type==="chainChanged"?"network":type==="accountsChanged"?"account":"connection")+" changed. Connect again.");
  });
  root.addEventListener("chisel-client-identity-changed",compare);
  root.addEventListener("storage",e=>{if(e.key===root.CHISEL_CLIENT_IDENTITY?.KEY||e.key===null)compare();});
  renderWallets();discovery.refresh();renderWallets();
})(window);
