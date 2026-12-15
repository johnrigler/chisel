import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFile} from "node:fs/promises";
const source = await readFile(new URL("../js/chisel.portal.js",import.meta.url),"utf8");
const start=source.indexOf("  const portalSelection = new Map();");
const end=source.indexOf("  const attemptedYamlHydration",start);
function fixture(){
  const ctx=vm.createContext({canonicalCoinForRow:r=>r.coin,tickerForCoin:c=>c,portalPayloadForRow:r=>({text:r.text||""}),displayTitleForRow:r=>r.title||"",
    rowTime:()=>0,recordDataUrl:()=>"",window:{location:{href:"https://example.invalid/"},CHISEL_PORTAL_RECORD:{recordUrl:r=>"https://example.invalid/?txid="+r.txid}},
    $:()=>null,requestPortalRender:()=>{},setStatus:()=>{}});
  vm.runInContext(source.slice(start,end)+"\nthis.count=()=>portalSelection.size;this.snapshots=()=>Array.from(portalSelection.values());",ctx);
  return ctx;
}
test("selection survives unrelated page changes, deduplicates and separates networks",()=>{
  const c=fixture(),txid="a".repeat(64),r={coin:"bitcoin",txid,key:"btc:"+txid,text:"hello",raw:{privateKey:"not copied"}};
  c.togglePortalSelection(r);
  c.togglePortalSelection({coin:"mvc",txid,key:"mvc:"+txid});
  c.togglePortalSelection({coin:"evm",txid,index:{chainId:137}});
  c.togglePortalSelection({coin:"evm",txid,index:{chainId:1}});
  assert.equal(c.count(),4);
  assert.equal(c.snapshots()[0].snapshot.text,"hello");
  assert.ok(!JSON.stringify(c.snapshots()).includes("privateKey"));
  c.togglePortalSelection({...r,key:"alternate"});
  assert.equal(c.count(),3);
  c.togglePortalSelection({coin:"evm",txid});
  c.togglePortalSelection({coin:"bitcoin",txid,draftRecord:true});
  assert.equal(c.count(),3);
  c.clearPortalSelection(); assert.equal(c.count(),0);
});
test("bounded selection and truncated previews",()=>{
  const c=fixture();
  for(let i=0;i<41;i++)c.togglePortalSelection({coin:"bitcoin",txid:i.toString(16).padStart(64,"0"),text:"x".repeat(17000)});
  assert.equal(c.count(),40);
  assert.equal(c.snapshots()[0].snapshot.text.length,16000);
  assert.equal(c.snapshots()[0].snapshot.textTruncated,true);
});
