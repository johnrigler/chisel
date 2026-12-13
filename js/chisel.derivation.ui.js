/* Offline-only UI. No key persistence, external calls, or broadcast. */
(function(){
  "use strict";
  const $=id=>document.getElementById(id);
  const phrase=$("mnemonic"),pass=$("passphrase"),find=$("find"),stop=$("stop"),status=$("status"),bar=$("progress");
  let busy=false,cancel=false;
  function clearSecrets(){phrase.value="";pass.value="";}
  function sync(){
    const online=navigator.onLine!==false;
    $("offlineStatus").textContent=online?"Online: disconnect Wi-Fi/Ethernet to unlock recovery input.":"Offline: recovery input enabled.";
    phrase.disabled=pass.disabled=find.disabled=online||busy;
    stop.disabled=!busy;
    if(online){cancel=true;clearSecrets();}
  }
  window.addEventListener("online",sync);
  window.addEventListener("offline",sync);
  window.addEventListener("pagehide",()=>{cancel=true;clearSecrets();});
  stop.onclick=()=>{cancel=true;status.textContent="Stopping…";};
  $("clear").onclick=()=>{cancel=true;clearSecrets();$("target").value="";$("result").hidden=true;bar.value=0;status.textContent="Cleared.";};
  find.onclick=async()=>{
    if(busy||navigator.onLine!==false)return;
    busy=true;cancel=false;sync();$("result").hidden=true;bar.value=0;
    const words=phrase.value,secret=pass.value;clearSecrets();
    status.textContent="Deriving locally…";
    try{
      const r=await CHISEL_WALLET.findBitcoinPath(words,$("target").value,{
        passphrase:secret,accountStart:$("accountStart").value,accountEnd:$("accountEnd").value,
        indexStart:$("indexStart").value,indexEnd:$("indexEnd").value,includeChange:$("includeChange").checked,
        cancelled:()=>cancel||navigator.onLine!==false,
        progress:p=>{bar.max=p.total;bar.value=p.checked;status.textContent=p.checked+" / "+p.total+" paths checked";},
        yieldControl:()=>new Promise(resolve=>setTimeout(resolve,0))
      });
      if(cancel||r.cancelled){status.textContent="Search stopped.";return;}
      bar.max=r.total;bar.value=r.checked;
      if(r.found){
        $("path").textContent=r.path;$("matched").textContent=r.address;
        $("legacy").textContent=r.legacyAddress;$("segwit").textContent=r.segwitAddress;
        $("result").hidden=false;status.textContent="Exact match after "+r.checked+" paths.";
      }else status.textContent="No match after "+r.checked+" paths. Check the phrase/passphrase or expand the account range.";
    }catch(_){status.textContent="Search failed. Check the address checksum, recovery words, passphrase and search bounds.";}
    finally{clearSecrets();busy=false;sync();}
  };
  sync();
})();
