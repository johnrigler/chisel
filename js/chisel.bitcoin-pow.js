/* Read-only Bitcoin application protocol reader. Never resolves registry state. */
(function(root){
  "use strict";
  const TX=/^[a-f0-9]{64}$/i, MAX_SCRIPT=200000, MAX_OUT=512, DISPLAY_MAX=6000;
  const MARKERS=Object.freeze({pwm1:"Public mail",pwb1:"Boost",pwid1:"ID registry",pwdns1:"DNS registry"});
  const ID_ACTIONS={r:"Registration",r2:"Registration",u:"Address update",t:"Transfer",
    list5:"Sale listing",seal5:"Sale seal",buy5:"Purchase",delist5:"Delisting"};
  const DNS_ACTIONS={r1:"Registration",u1:"Resolver update",t1:"Transfer",
    sub1:"Subdomain update",page1:"Page reference",subpage1:"Subdomain page reference",
    list5:"Sale listing",seal5:"Sale seal",buy5:"Purchase",delist5:"Delisting"};
  const has=(obj,key)=>Object.prototype.hasOwnProperty.call(obj,key);
  const text=(value,max=DISPLAY_MAX)=>typeof value==="string"?
    value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/gu,"\ufffd").slice(0,max):"";
  function b64text(value){
    if(typeof value!=="string"||value.length>90000||!/^[A-Za-z0-9_-]+$/.test(value)||value.length%4===1)return "";
    try{
      const bytes=Uint8Array.from(root.atob(value.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
      return new TextDecoder("utf-8",{fatal:true}).decode(bytes);
    }catch{return "";}
  }
  function target(value){return typeof value==="string"&&TX.test(value)?value.toLowerCase():"";}
  function classify(raw, decoder=root.CHISEL_PORTAL_PAYLOAD){
    if(!decoder)return null;
    const wrapper=raw?.tx??raw;
    const outputs=wrapper?.vout??wrapper?.outputs;
    if(!Array.isArray(outputs))return null;
    const events=[], mail=[], markers=new Set();
    let subject="", reply="", attachments=0, bytes=0, clipped=outputs.length>MAX_OUT;
    for(const [i,vout] of outputs.slice(0,MAX_OUT).entries()){
      const script=vout?.scriptpubkey??vout?.scriptPubKey?.hex??vout?.script;
      if(typeof script!=="string"||!/^6a/i.test(script))continue;
      // Cheap exact push prefix check before the decoder allocates large strings.
      if(!/^6a(?:(?:4c[0-9a-f]{2})|(?:4d[0-9a-f]{4})|(?:4e[0-9a-f]{8})|(?:[0-4][0-9a-f]))(?:7077(?:6d|62)313a|70776964313a|7077646e73313a)/i.test(script))continue;
      if(script.length>MAX_SCRIPT||bytes+script.length>MAX_SCRIPT){clipped=true;continue;}
      bytes+=script.length;
      const p=decoder.fromOutput({scriptpubkey:script});
      if(!p||!["ascii","utf8"].includes(p.kind))continue;
      const match=/^(pwm1|pwb1|pwid1|pwdns1):([a-z0-9]{1,12}):([\s\S]*)$/.exec(p.text);
      if(!match)continue;
      const [,prefix,op,body]=match;
      markers.add(prefix);
      const n=Number.isSafeInteger(vout.n)&&vout.n>=0?vout.n:i;
      if(prefix==="pwm1"){
        if(op==="m")mail.push(body);
        else if(op==="s"&&!subject)subject=text(b64text(body),180);
        else if(op==="r"&&!reply)reply=target(body);
        else if(op==="a")attachments++;
      }else if(prefix==="pwb1"&&(op==="post"||op==="reply")){
        const first=body.indexOf(":");
        const parent=op==="reply"?target(body.slice(0,first)):"";
        if(op==="reply"&&(!parent||first<0))continue;
        try{
          const doc=JSON.parse(b64text(op==="reply"?body.slice(first+1):body));
          const content=text(doc?.text);
          if(doc?.v!==1||!content.trim())continue;
          events.push({prefix,label:op==="post"?"Boost post":"Boost reply",text:content,reference:parent||target(doc.quoteTxid),
            referenceLabel:parent?"Reply to":"Quotes",output:n});
        }catch{}
      }else if(prefix==="pwb1"&&["like","reboost","hide"].includes(op)&&target(body)){
        events.push({prefix,label:({like:"Boost like",reboost:"Reboost",hide:"Boost hide"})[op],reference:target(body),referenceLabel:"References",output:n});
      }else if(prefix==="pwb1"&&op==="tip"){
        const pieces=body.split(":");
        const reference=target(pieces[0]);
        if(pieces.length!==2||!reference||!/^[1-9][0-9]{0,15}$/.test(pieces[1]))continue;
        // This is a payload amount, not evidence of payment or a verified token transfer.
        events.push({prefix,label:"Boost tip",reference,referenceLabel:"Tip references",declaredAmount:pieces[1],output:n});
      }else if(prefix==="pwid1"||prefix==="pwdns1"){
        const ops=prefix==="pwid1"?ID_ACTIONS:DNS_ACTIONS;
        if(!has(ops,op)||!body)continue;
        const pieces=body.split(":",2);
        // Registry events are only claims here. Never derive a current owner or resolver.
        const claimedName=prefix==="pwid1"&&op==="r2"?text(b64text(pieces[0]),100):"";
        events.push({prefix,label:MARKERS[prefix]+" · "+ops[op],subject:claimedName,output:n});
      }
      if(events.length>=24){clipped=true;break;}
    }
    if(!markers.size)return null;
    const body=text(mail.join(""));
    if(mail.join("").length>DISPLAY_MAX)clipped=true;
    const boost=events.find(event=>event.prefix==="pwb1"&&event.text);
    const duplicate=Boolean(body&&boost&&body.trim()===boost.text.trim());
    if(body||subject||reply||attachments)events.push({prefix:"pwm1",label:"Public mail",subject,
      text:duplicate?"":body,reference:reply,referenceLabel:"Reply to",attachments,duplicate});
    const primary=boost??events[0];
    return {markers:[...markers],events,clipped,label:primary?.label??"Protocol marker",protocol:"ProofOfWork.me",
      title:(primary?.subject||primary?.text||"").split(/\r?\n/,1)[0].trim().slice(0,96)};
  }
  function hint(candidates){
    return Array.isArray(candidates)?[...new Set(candidates.filter(prefix=>has(MARKERS,prefix)).map(prefix=>MARKERS[prefix]))]:[];
  }
  function panel(doc,record,recordUrl){
    if(!record)return null;
    const el=(tag,value,cls)=>{const node=doc.createElement(tag);if(value)node.textContent=value;if(cls)node.className=cls;return node;};
    const block=el("section","","portalInterpretedRecord pow-protocol");
    block.setAttribute("aria-label","ProofOfWork.me interpretation");
    block.append(el("h3","ProofOfWork.me"));
    if(!record.events.length)block.append(el("p","Recognized protocol marker; this subtype is not decoded here."));
    for(const entry of record.events){
      const card=el("div","","pow-event");
      card.append(el("strong",entry.label));
      if(entry.subject)card.append(el("p",entry.subject));
      if(entry.declaredAmount)card.append(el("p","Declared tip: "+entry.declaredAmount+" satoshis (payment not verified)."));
      if(entry.text)card.append(el("pre",entry.text,"payload-text pow-text"));
      if(entry.duplicate)card.append(el("p","Public mail repeats the Boost text above."));
      if(entry.reference){
        const a=el("a",entry.referenceLabel+" "+entry.reference.slice(0,12)+"…");
        a.href=recordUrl(entry.reference);
        card.append(a);
      }
      if(entry.attachments)card.append(el("p","Contains attachment chunks. Chisel has not opened or verified them."));
      if(Number.isSafeInteger(entry.output))card.append(el("p","Bitcoin output "+entry.output,"muted meta"));
      block.append(card);
    }
    if(record.clipped)block.append(el("p","Bounded preview. Inspect raw transaction bytes for the complete record."));
    block.append(el("p","Decoded from public Bitcoin outputs. No author, registry state, payment or token claim is verified by this view.","meta muted"));
    return block;
  }
  root.CHISEL_BITCOIN_POW=Object.freeze({classify,hint,panel});
})(typeof window==="undefined"?globalThis:window);
