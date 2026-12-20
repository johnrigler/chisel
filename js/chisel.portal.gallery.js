(function (root) {
  "use strict";
  // Presentation only: the Portal owns the row store, filters, pagination,
  // canonical media renderer, hydration and FileProxy interest pipeline.
  const sizes = [[100,80],[136,108],[176,140],[240,190],[340,270],[480,360]];
  function legacyTarget(href) {
    const source = new URL(href), target = new URL("index.html", source);
    target.searchParams.set("mode","portal");
    target.searchParams.set("view","gallery");
    for (const key of ["year","sources","content","q","minBytes","pageSize","catalog"]) {
      if (source.searchParams.has(key)) target.searchParams.set(key, source.searchParams.get(key));
    }
    // Old standalone gallery links used one coin instead of Portal sources.
    const coin = source.searchParams.get("coin");
    if (!target.searchParams.has("sources") && ["bsv","mvc"].includes(coin)) target.searchParams.set("sources",coin);
    return target.href;
  }
  function swipeDirection(dx,dy) {
    const x=Math.abs(dx), y=Math.abs(dy);
    if (x>=48 && x>=1.35*y) return dx<0?"larger":"smaller";
    if (y>=48 && y>=1.35*x) return dy<0?"previous":"next";
    return "";
  }
  function bind({list,toggle,heading,smaller,larger,active=()=>true,page=()=>{}}) {
    if (!list || !toggle || !heading || !smaller || !larger) return null;
    let density=2, gesture=null, suppressClickUntil=0;
    const isGallery=()=>list.dataset.presentation==="gallery";
    function resize(delta) {
      density=Math.max(0,Math.min(sizes.length-1,density+delta));
      const [width,height]=sizes[density];
      list.style.setProperty("--gallery-width",width+"px");
      list.style.setProperty("--gallery-height",height+"px");
      smaller.disabled=density===0; larger.disabled=density===sizes.length-1;
    }
    function setView(gallery,writeUrl=true) {
      list.dataset.presentation=gallery?"gallery":"stream";
      toggle.textContent=gallery?"TRANSACTION STREAM":"IMAGE GALLERY";
      toggle.setAttribute("aria-pressed",String(gallery));
      heading.textContent=gallery?"Image gallery":"Transaction stream";
      smaller.hidden=larger.hidden=!gallery;
      if (gallery) resize(0);
      if (writeUrl) {
        const url=new URL(root.location.href);
        if (gallery) url.searchParams.set("view","gallery"); else url.searchParams.delete("view");
        if (url.href!==root.location.href) root.history.replaceState(root.history.state,"",url.href);
      }
    }
    toggle.onclick=()=>setView(!isGallery());
    smaller.onclick=()=>resize(-1); larger.onclick=()=>resize(1);
    setView(new URL(root.location.href).searchParams.get("view")==="gallery",false);
    // Vertical scrolling remains available for long shared Portal pages.
    // A vertical gallery swipe at a scroll boundary turns the shared page;
    // horizontal swipes adjust thumbnail size in the established direction.
    function scrollBoundary(dy) {
      if (list.scrollHeight<=list.clientHeight+3) return true;
      return dy<0 ? list.scrollTop+list.clientHeight>=list.scrollHeight-3 : list.scrollTop<=3;
    }
    list.addEventListener("touchstart",event=>{
      gesture=null; suppressClickUntil=0;
      if (!isGallery() || !active() || event.touches.length!==1 ||
          event.target.closest?.("button,input,select,textarea,details,[contenteditable]")) return;
      const t=event.touches[0];
      gesture={id:t.identifier,x:t.clientX,y:t.clientY,dragged:false,accepted:false,
        previous:scrollBoundary(-1),next:scrollBoundary(1)};
    },{passive:true});
    list.addEventListener("touchmove",event=>{
      if (!gesture || event.touches.length!==1 || event.touches[0].identifier!==gesture.id) {gesture=null;return;}
      const t=event.touches[0], dx=t.clientX-gesture.x, dy=t.clientY-gesture.y;
      if (Math.hypot(dx,dy)>16) gesture.dragged=true;
      const horizontal=Math.abs(dx)>16 && Math.abs(dx)>Math.abs(dy)*1.35;
      const vertical=Math.abs(dy)>16 && Math.abs(dy)>Math.abs(dx)*1.35 && (dy<0?gesture.previous:gesture.next) && scrollBoundary(dy);
      if ((horizontal||vertical) && event.cancelable) {event.preventDefault();gesture.accepted=true;}
    },{passive:false});
    list.addEventListener("touchend",event=>{
      const start=gesture;gesture=null;
      if (!start || event.touches.length || !isGallery() || !active()) return;
      const t=Array.from(event.changedTouches).find(t=>t.identifier===start.id);
      if (!t) return;
      const dx=t.clientX-start.x,dy=t.clientY-start.y;
      if (start.dragged || Math.hypot(dx,dy)>16) suppressClickUntil=Date.now()+600;
      if (!start.accepted) return;
      const action=swipeDirection(dx,dy);
      if (action==="larger") resize(1);
      else if (action==="smaller") resize(-1);
      else if (action==="previous" && start.previous && scrollBoundary(dy)) page(-1);
      else if (action==="next" && start.next && scrollBoundary(dy)) page(1);
    },{passive:true});
    list.addEventListener("touchcancel",()=>{gesture=null;},{passive:true});
    list.addEventListener("click",event=>{
      if (isGallery() && event.detail!==0 && Date.now()<suppressClickUntil) {
        event.preventDefault();event.stopImmediatePropagation();
      }
    },true);
    return Object.freeze({setView,isGallery});
  }
  root.CHISEL_PORTAL_GALLERY=Object.freeze({legacyTarget,swipeDirection,bind});
  if (typeof document!=="undefined" && document.getElementById("portalGalleryRedirect")) {
    root.location.replace(legacyTarget(root.location.href));
  }
})(typeof window!=="undefined"?window:globalThis);
