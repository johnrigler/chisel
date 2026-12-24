/* UI preferences only: no FileProxy, archive, wallet, or ledger writes. */
(function(root){
  "use strict";
  const KEY="chisel.bitcoin-visibility.v1", TX=/^[a-f0-9]{64}$/i, LIMIT=1000;
  const idOf=value=>typeof value==="string"&&TX.test(value)?value.toLowerCase():"";
  const labelOf=value=>typeof value==="string"?value.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g," ").trim().slice(0,112):"";
  // Full structured test message, not a substring or a transaction ID.
  const isPsvTestText=value=>typeof value==="string"&&value.length<=160&&/^PSVTEST\|1\|[A-Z0-9]{1,16}\|[0-9]{1,20}\|[0-9]{1,20}$/.test(value.trim());
  function normalize(value){
    const records=new Map();
    const inputs=Array.isArray(value?.records)?value.records:[];
    for(const pair of inputs.slice(0,LIMIT)){
      if(!Array.isArray(pair))continue;
      const id=idOf(pair[0]);
      if(id)records.set(id,labelOf(pair[1]));
    }
    return {pow:value?.pow===true, psvtest:value?.psvtest!==false, records};
  }
  function create(storage){
    const read=()=>{try{return normalize(JSON.parse(storage?.getItem(KEY)||"null"));}catch{return null;}};
    let current=read()??normalize(null),pending=false;
    const listeners=new Set();
    const notify=()=>{for(const fn of listeners)fn();};
    function write(update){
      const base=pending?current:(read()??current);
      if(update(base)===false)return "limit";
      let saved=false;
      try{
        if(storage){storage.setItem(KEY,JSON.stringify({pow:base.pow,psvtest:base.psvtest,records:[...base.records]}));saved=true;}
      }catch{}
      current=base;pending=!saved;notify();
      return saved?"saved":"session";
    }
    return Object.freeze({
      setPow(value){return write(data=>{data.pow=Boolean(value);});},
      setPsvTest(value){return write(data=>{data.psvtest=Boolean(value);});},
      setRecord(value,title,hidden){
        const id=idOf(value);
        if(!id)return "invalid";
        return write(data=>{
          if(hidden){
            if(!data.records.has(id)&&data.records.size>=LIMIT)return false;
            data.records.set(id,labelOf(title));
          }else data.records.delete(id);
        });
      },
      checkedRecord(value){return current.records.has(idOf(value));},
      snapshot(){return {pow:current.pow,psvtest:current.psvtest,records:new Set(current.records.keys())};},
      entries(){return [...current.records].reverse();},
      subscribe(fn){listeners.add(fn);return ()=>listeners.delete(fn);},
      reload(){if(!pending){const saved=read();if(saved){current=saved;notify();}}}
    });
  }
  let storage;try{storage=root.localStorage;}catch{}
  const prefs=create(storage),doc=root.document;
  if(doc)root.addEventListener("storage",event=>{if(event.key===KEY||event.key===null)prefs.reload();});
  function rowButton(id,title,after){
    const button=doc.createElement("button");
    button.type="button";button.className="secondaryButton chisel-hide-record";
    const refresh=()=>{button.textContent=prefs.checkedRecord(id)?"Unhide":"Hide";};
    refresh();
    button.onclick=event=>{
      event.preventDefault();event.stopPropagation();
      const hidden=!prefs.checkedRecord(id),result=prefs.setRecord(id,title,hidden);
      refresh();after?.(result,hidden);
    };
    return button;
  }
  function mount(anchor,recordUrl){
    if(!anchor)return;
    const make=(tag,value)=>{const el=doc.createElement(tag);if(value)el.textContent=value;return el;};
    const drawer=make("details"),summary=make("summary"),body=make("div"),group=make("label");
    drawer.className="chisel-hidden-drawer";body.className="chisel-hidden-body";
    const check=make("input");check.type="checkbox";
    const list=make("ul"),hint=make("p"),message=make("p");
    message.setAttribute("role","status");
    group.append(check,doc.createTextNode(" Hide ProofOfWork.me"));
    const psvGroup=make("label"),psvCheck=make("input");psvCheck.type="checkbox";
    psvGroup.append(psvCheck,doc.createTextNode(" Hide PSVTEST (all currencies)"));
    body.append(group,psvGroup,make("p","Only changes what you see in this browser. Direct links, archives and ledgers are unchanged."),hint,list,message);
    drawer.append(summary,body);anchor.append(drawer);
    const show=(result,note)=>{
      message.textContent=result==="limit"?"Hidden list is full. Unhide one record first.":
        result==="session"?note+" Browser storage is unavailable; this lasts until you reload.":note;
    };
    check.onchange=()=>show(prefs.setPow(check.checked),check.checked?"ProofOfWork.me hidden.":"ProofOfWork.me visible.");
    psvCheck.onchange=()=>show(prefs.setPsvTest(psvCheck.checked),psvCheck.checked?"PSVTEST hidden.":"PSVTEST visible.");
    function paint(){
      const entries=prefs.entries(),snapshot=prefs.snapshot(),count=entries.length+Number(snapshot.pow)+Number(snapshot.psvtest);
      summary.textContent="Hidden records"+(count?" ("+count+")":"");
      check.checked=snapshot.pow;
      psvCheck.checked=snapshot.psvtest;
      hint.textContent=entries.length?"Individually hidden transactions":"No individually hidden transactions.";
      list.replaceChildren();
      for(const [id,title] of entries){
        const item=make("li"),link=make("a",title||"BTC "+id.slice(0,12)+"…"),button=make("button","Unhide");
        link.href=recordUrl(id);
        button.className="secondaryButton";button.type="button";
        button.onclick=()=>{show(prefs.setRecord(id,"",false),"Transaction unhidden.");(list.querySelector("button")||check).focus();};
        item.append(link,button);list.append(item);
      }
    }
    prefs.subscribe(paint);paint();
    return {show,focus(){summary.focus({preventScroll:true});}};
  }
  root.CHISEL_BITCOIN_VISIBILITY=Object.freeze({prefs,create,mount,rowButton,isPsvTestText});
})(typeof window==="undefined"?globalThis:window);
