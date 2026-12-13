/* Public-only local Thunderword registry editor. */
(function(root){
  "use strict";
  const $=id=>document.getElementById(id),select=$("thunderRegistryCurrency"),list=$("thunderRegistryList"),api=root.CHISEL_THUNDERWORDS;
  if(!select||!list||!api)return;
  const status=$("thunderRegistryStatus");
  function render(){
    list.textContent="";
    for(const entry of api.listSendIndexes(select.value)){
      const label=document.createElement("span");label.textContent=entry.label+(entry.group==="custom"?" (local, spendability unknown)":"");
      const value=document.createElement("code");value.textContent=entry.address;value.style.overflowWrap="anywhere";
      list.append(label,value);
    }
    if(!list.children.length){const p=document.createElement("span");p.textContent="No validated index marker for this network yet.";list.append(p);}
  }
  const coins=new Map(root.CHISEL.getCoins().map(coin=>[coin.NAME,coin.DISPLAY_NAME]));
  for(const entry of api.listIndexes())if(!coins.has(entry.coin))coins.set(entry.coin,entry.ticker||entry.coin);
  for(const [id,label] of coins){const option=document.createElement("option");option.value=id;option.textContent=label;select.append(option);}
  select.value=document.getElementById("currency")?.value||"bitcoin";
  select.onchange=render;
  root.addEventListener("chisel:mode",event=>{
    if(event.detail?.mode==="tools"){select.value=document.body.dataset.sendNetwork==="polygon"?"polygon":document.getElementById("currency").value;render();}
  });
  $("thunderRegistryAdd").onclick=async()=>{
    const button=$("thunderRegistryAdd");button.disabled=true;
    try{
      await api.addCustomIndex(select.value,$("thunderRegistryAddress").value,$("thunderRegistryLabel").value);
      $("thunderRegistryAddress").value="";$("thunderRegistryLabel").value="";
      status.textContent="Public index available in this browser. No transaction created.";
      render();root.dispatchEvent(new Event("chisel:thunderwords-changed"));
    }catch(_){status.textContent="Could not add index. Check the public address checksum, network and browser storage.";}
    finally{button.disabled=false;}
  };
  api.prepareIndexes().then(render).catch(()=>{status.textContent="Some indexes could not be prepared.";});
  render();
})(window);
