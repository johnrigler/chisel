(function (root) {
  "use strict";
  // Presentation only: the Portal owns the row store, filters, incremental
  // loading, canonical media renderer and FileProxy interest pipeline.
  const sizes = [[84,64],[112,84],[150,112],[220,168],[320,240],[480,360]];
  const GAP=12, CAPTION=22;
  function galleryLayout(width,height,density) {
    const [minWidth,preferredHeight]=sizes[density];
    const columns=Math.max(1,Math.floor((width+GAP)/(minWidth+GAP)));
    const imageHeight=Math.max(48,Math.min(preferredHeight,Math.floor(height-CAPTION)));
    const rows=Math.max(1,Math.floor((height+GAP)/(imageHeight+CAPTION+GAP)));
    return {columns,imageHeight,pageSize:Math.min(200,columns*rows)};
  }
  function swipeDirection(dx,dy) {
    const x=Math.abs(dx), y=Math.abs(dy);
    if (x>=48 && x>=1.35*y) return dx<0?"larger":"smaller";
    return "";
  }
  function bind({list,toggle,heading,smaller,larger,controls=[],previous=[],next=[],active=()=>true,page=()=>{},onChange=()=>{},onLayout=()=>{},onViewport=()=>{},onMore=()=>false}) {
    if (!list || !toggle || !heading || !smaller || !larger) return null;
    let density=2, gesture=null, suppressClickUntil=0, layout=null, viewportQueued=false, moreQueued=false;
    function refreshViewport(allowMore=false) {
      if (!isGallery() || !active()) return;
      onViewport();
      if (allowMore && list.scrollHeight-list.scrollTop-list.clientHeight<=Math.max(80,list.clientHeight/2)) onMore();
    }
    function queueViewport(allowMore=true) {
      moreQueued=moreQueued||allowMore;
      if (viewportQueued) return;
      viewportQueued=true;
      (root.requestAnimationFrame || (callback=>root.setTimeout(callback,16)))(()=>{
        viewportQueued=false;const append=moreQueued;moreQueued=false;refreshViewport(append);
      });
    }
    function navigate(delta) {
      if (!isGallery() || !active()) return;
      const appended=delta>0 && list.scrollHeight-list.scrollTop-list.clientHeight<=list.clientHeight && onMore();
      const move=()=>{
        if (typeof list.scrollBy==="function") list.scrollBy({top:delta*Math.max(80,list.clientHeight-40),behavior:"smooth"});
        else page(delta);
        queueViewport(false);
      };
      if (appended && root.requestAnimationFrame) root.requestAnimationFrame(move); else move();
    }
    const isGallery=()=>list.dataset.presentation==="gallery";
    function resize(delta) {
      density=Math.max(0,Math.min(sizes.length-1,density+delta));
      smaller.disabled=density===0; larger.disabled=density===sizes.length-1;
      // Calculate the viewport capacity for incremental loading; density changes
      // do not discard the images already loaded.
      if (!list.clientWidth) return;
      const width=Math.max(1,list.clientWidth-16);
      const height=Math.max(90,Math.floor((root.innerHeight||700)*0.76)-96);
      const current=galleryLayout(width,height,density);
      if (layout && Object.keys(current).every(key=>current[key]===layout[key])) return;
      layout=current;
      list.style.setProperty("--gallery-columns",String(layout.columns));
      list.style.setProperty("--gallery-height",layout.imageHeight+"px");
      onLayout(layout.pageSize);
    }
    function setView(gallery,writeUrl=true) {
      const changed=gallery!==isGallery();
      list.dataset.presentation=gallery?"gallery":"stream";
      toggle.textContent=gallery?"TRANSACTION STREAM":"IMAGE GALLERY";
      toggle.setAttribute("aria-pressed",String(gallery));
      heading.textContent=gallery?"Image gallery":"Transaction stream";
      smaller.hidden=larger.hidden=!gallery;
      for (const control of controls) if (control) control.hidden=!gallery;
      if (writeUrl) {
        const url=new URL(root.location.href);
        if (gallery) url.searchParams.set("view","gallery"); else url.searchParams.delete("view");
        if (url.href!==root.location.href) root.history.replaceState(root.history.state,"",url.href);
      }
      if (changed) onChange(gallery);
      if (gallery) resize(0);
    }
    toggle.onclick=()=>setView(!isGallery());
    smaller.onclick=()=>resize(-1); larger.onclick=()=>resize(1);
    for (const button of previous) if (button) button.onclick=()=>navigate(-1);
    for (const button of next) if (button) button.onclick=()=>navigate(1);
    const refresh=()=>{if (isGallery() && active()) {resize(0);queueViewport(false);}};
    list.addEventListener("scroll",()=>queueViewport(true),{passive:true});
    root.addEventListener?.("resize",refresh);
    // Width can change when the Portal opens from another mode, or the
    // record view closes. Ignore height-only observer notifications.
    if (typeof root.ResizeObserver==="function") {
      let width=0;
      new root.ResizeObserver(()=>{if(list.clientWidth!==width){width=list.clientWidth;refresh();}}).observe(list);
    }
    function key(event) {
      if (!isGallery() || !active() || event.target!==list) return false;
      const actions={ArrowUp:()=>navigate(-1),ArrowDown:()=>navigate(1),ArrowLeft:()=>resize(1),ArrowRight:()=>resize(-1)};
      if (!actions[event.key]) return false;
      event.preventDefault();actions[event.key]();return true;
    }
    setView(new URL(root.location.href).searchParams.get("view")==="gallery",false);
    // Vertical scrolling and pinch are native. Horizontal swipes resize tiles.
    list.addEventListener("touchstart",event=>{
      gesture=null; suppressClickUntil=0;
      if (!isGallery() || !active() || event.touches.length!==1 ||
          event.target.closest?.("button,input,select,textarea,details,[contenteditable]")) return;
      const t=event.touches[0];
      gesture={id:t.identifier,x:t.clientX,y:t.clientY,dragged:false,accepted:false};
    },{passive:true});
    list.addEventListener("touchmove",event=>{
      if (!gesture || event.touches.length!==1 || event.touches[0].identifier!==gesture.id) {gesture=null;return;}
      const t=event.touches[0], dx=t.clientX-gesture.x, dy=t.clientY-gesture.y;
      if (Math.hypot(dx,dy)>16) gesture.dragged=true;
      const horizontal=Math.abs(dx)>16 && Math.abs(dx)>Math.abs(dy)*1.35;
      if (horizontal && event.cancelable) {event.preventDefault();gesture.accepted=true;}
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
    },{passive:true});
    list.addEventListener("touchcancel",()=>{gesture=null;},{passive:true});
    list.addEventListener("click",event=>{
      if (isGallery() && event.detail!==0 && Date.now()<suppressClickUntil) {
        event.preventDefault();event.stopImmediatePropagation();
      }
    },true);
    return Object.freeze({setView,isGallery,key,refresh,refreshViewport,queueViewport});
  }
  root.CHISEL_PORTAL_GALLERY=Object.freeze({galleryLayout,swipeDirection,bind});
})(typeof window!=="undefined"?window:globalThis);
