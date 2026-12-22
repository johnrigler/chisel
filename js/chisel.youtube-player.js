/* Playback only. Build the iframe from a validated public video ID; never embed
 * raw ledger HTML. The browser contacts YouTube only after a Play here click. */
(function(root){
  "use strict";
  const VIDEO=/^[A-Za-z0-9_-]{11}$/;
  function seconds(value){
    const s=String(value||"");
    let n=0;
    if(/^\d{1,10}$/.test(s))n=Number(s);
    else if(/^(?:\d{1,6}h)?(?:\d{1,6}m)?(?:\d{1,6}s)?$/.test(s)){
      for(const m of s.matchAll(/(\d+)([hms])/g))n+=Number(m[1])*({h:3600,m:60,s:1}[m[2]]);
    }
    return Number.isSafeInteger(n)&&n>=0&&n<=2147483647?n:0;
  }
  function parse(href){
    try{
      const url=new URL(href);
      if(url.protocol!=="https:"||url.username||url.password||url.port)return null;
      const p=url.pathname.split("/").filter(Boolean);
      let id="";
      if(["youtu.be","www.youtu.be"].includes(url.hostname)&&p.length===1)id=p[0];
      else if(["youtube.com","www.youtube.com","m.youtube.com","music.youtube.com","youtube-nocookie.com","www.youtube-nocookie.com"].includes(url.hostname)){
        if(url.pathname==="/watch"&&!url.hostname.endsWith("nocookie.com"))id=url.searchParams.get("v")||"";
        else if(p.length===2&&["live","shorts","embed"].includes(p[0]))id=p[1];
      }
      if(!VIDEO.test(id))return null;
      const start=seconds(url.searchParams.get("start")||url.searchParams.get("t"));
      return {id,start,href:"https://www.youtube.com/watch?v="+id+(start?"&t="+start+"s":""),thumbnail:"https://i.ytimg.com/vi/"+id+"/hqdefault.jpg"};
    }catch{return null;}
  }
  function fromLinks(hrefs){
    const found=new Map();
    for(const href of Array.isArray(hrefs)?hrefs:[]){
      const video=parse(href); if(!video)continue;
      const key=video.id+":"+video.start;
      if(!found.has(key))found.set(key,video);
      if(found.size>=12)break;
    }
    return Array.from(found.values());
  }
  function embedURL(href){
    const v=parse(href);return v?"https://www.youtube-nocookie.com/embed/"+v.id+"?autoplay=1&playsinline=1"+(v.start?"&start="+v.start:""):"";
  }
  let active=null;
  function card(href,doc=root.document){
    const video=parse(href);
    if(!video||!doc)return null;
    const box=doc.createElement("div");box.className="chiselYouTubePlayer";
    const controls=doc.createElement("div");controls.className="chiselYouTubeControls";
    const play=doc.createElement("button");play.type="button";play.className="secondaryButton";play.textContent="▶ Play here";play.setAttribute("aria-expanded","false");
    const fallback=doc.createElement("a");fallback.href=video.href;fallback.target="_blank";fallback.rel="noopener noreferrer";fallback.textContent="Open on YouTube";
    controls.append(play,fallback);box.append(controls);
    const host=doc.createElement("div");host.className="chiselYouTubeFrame";host.hidden=true;
    const hint=doc.createElement("p");hint.className="chiselYouTubeHint";hint.hidden=true;hint.textContent="If the video cannot play here, open it on YouTube.";
    box.append(host,hint);
    function close(){
      host.replaceChildren();host.hidden=true;hint.hidden=true;
      play.textContent="▶ Play here";play.setAttribute("aria-expanded","false");
      if(active===close)active=null;
    }
    play.onclick=function(){
      if(!host.hidden){close();return;}
      if(active)active();
      const frame=doc.createElement("iframe");
      frame.title="YouTube video "+video.id;
      // An origin-only referrer is required by the embedded player. Never
      // pass the ledger URL, account, transaction hash, or tracking query.
      frame.referrerPolicy="origin";frame.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";frame.allowFullscreen=true;
      frame.src=embedURL(video.href);host.append(frame);host.hidden=false;hint.hidden=false;
      play.textContent="Close player";play.setAttribute("aria-expanded","true");active=close;
    };
    return box;
  }
  root.CHISEL_YOUTUBE_PLAYER=Object.freeze({parse,fromLinks,embedURL,card});
})(typeof window!=="undefined"?window:globalThis);
