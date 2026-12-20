(function (root) {
  "use strict";
  // Presentation only: the Portal owns the row store, filters, pagination,
  // canonical media renderer, hydration and FileProxy interest pipeline.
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
    if (y>=48 && y>=1.35*x) return dy<0?"previous":"next";
    return "";
  }
  function bind({list,toggle,heading,smaller,larger,controls=[],previous=[],next=[],active=()=>true,page=()=>{},onChange=()=>{},onLayout=()=>{}}) {
    if (!list || !toggle || !heading || !smaller || !larger) return null;
    let density=2, gesture=null, suppressClickUntil=0, layout=null;
    const isGallery=()=>list.dataset.presentation==="gallery";
    function resize(delta) {
      density=Math.max(0,Math.min(sizes.length-1,density+delta));
      smaller.disabled=density===0; larger.disabled=density===sizes.length-1;
      // Reserve room for the page controls on both ends. A viewport-sized
      // page, not a scrolling wall of full-size images, is the gallery unit.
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
    for (const button of previous) if (button) button.onclick=()=>page(-1);
    for (const button of next) if (button) button.onclick=()=>page(1);
    const refresh=()=>{if (isGallery() && active()) resize(0);};
    root.addEventListener?.("resize",refresh);
    // Width can change when the Portal opens from another mode, or the
    // record view closes. Ignore height-only observer notifications.
    if (typeof root.ResizeObserver==="function") {
      let width=0;
      new root.ResizeObserver(()=>{if(list.clientWidth!==width){width=list.clientWidth;refresh();}}).observe(list);
    }
    function key(event) {
      if (!isGallery() || !active() || event.target!==list) return false;
      const actions={ArrowUp:()=>page(-1),ArrowDown:()=>page(1),ArrowLeft:()=>resize(1),ArrowRight:()=>resize(-1)};
      if (!actions[event.key]) return false;
      event.preventDefault();actions[event.key]();return true;
    }
    setView(new URL(root.location.href).searchParams.get("view")==="gallery",false);
    // Restore the original gallery gestures: one swipe to turn a page,
    // left for larger images and right for smaller images. Pinch stays native.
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
      const vertical=Math.abs(dy)>16 && Math.abs(dy)>Math.abs(dx)*1.35;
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
      else if (action==="previous") page(-1);
      else if (action==="next") page(1);
    },{passive:true});
    list.addEventListener("touchcancel",()=>{gesture=null;},{passive:true});
    list.addEventListener("click",event=>{
      if (isGallery() && event.detail!==0 && Date.now()<suppressClickUntil) {
        event.preventDefault();event.stopImmediatePropagation();
      }
    },true);
    return Object.freeze({setView,isGallery,key,refresh});
  }
  root.CHISEL_PORTAL_GALLERY=Object.freeze({galleryLayout,swipeDirection,bind});
})(typeof window!=="undefined"?window:globalThis);
