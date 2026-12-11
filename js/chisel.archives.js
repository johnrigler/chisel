'use strict';
document.querySelectorAll('[data-year]').forEach(async row=>{
  const year=row.dataset.year;
  try {
    const response=await fetch('../chisel_'+year+'/summary.json',{cache:'no-cache'});
    if(!response.ok) throw Error('HTTP '+response.status);
    const summary=await response.json();
    if(summary.schema!=='chisel-directory-summary-v1'||summary.repository!=='johnrigler/chisel_'+year) throw Error('Unexpected summary');
    const coins=Object.keys(summary.currencies||{}).map(s=>s.toUpperCase()).join(' · ');
    row.textContent=(coins||'No currencies indexed')+' | '+Number(summary.preservedRecords||0).toLocaleString()+' preserved transaction files | '+Number(summary.blockInventories||0).toLocaleString()+' block inventories';
  }catch(e){row.textContent='Roll-up not published yet; archive link remains available.';}
});
