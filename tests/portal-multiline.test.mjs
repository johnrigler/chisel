import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFile} from "node:fs/promises";

const source = await readFile(new URL("../js/chisel.portal.js", import.meta.url), "utf8");
const helpers = source.slice(source.indexOf("  function findYamlBlock("),
  source.indexOf("  function extractUrlsFromText("));
function node(tag) {
  return {tag, children: [], dataset: {}, attributes: {}, textContent:"",
    appendChild(child) { child.parentNode=this; this.children.push(child); },
    setAttribute(k,v) { this.attributes[k]=v; },
    getAttribute(k) { return this.attributes[k] || null; },
    toggleAttribute(k,force) { if(force) this.attributes[k]=""; else delete this.attributes[k]; }
  };
}
// The isolated text fixture has no HTML/image renderer or native file bytes.
const fileHelpers = source.slice(source.indexOf("  function htmlFilesForRow("),source.indexOf("  function displayTitleForRow(")) +
  source.slice(source.indexOf("  function base64NativeFileForRow("),source.indexOf("  function bsvInlineImageForRow("));
const api = vm.runInNewContext(fileHelpers + helpers + "\n({portalPayloadForRow,appendReadablePortalText})", {
  window:{}, portalRowCacheFor:()=>({}),canonicalCoinForRow:r=>r.coin,
  metaIdPresentation:()=>null, // This fixture exercises non-MVC literal text.
  document:{createElement:node},
  appendLinkedTransactionText:(n,v)=>{n.textContent=v;},
  rawDecodedForRow:row=>row.raw?.decoded || {},
  extractOutputs:raw=>raw?.outputs || [],
  opReturnTextForRow:row=>row.summary?.cleanText || ""
});
const bash = "function example() {\r\n    printf '%s\\n' \"$1\"\r\n\r\n    return 0  \r\n}\r\n";
for(const coin of ["evm","litecoin","digibyte","bsv","ravencoin"]) {
  test(coin+" multiline bytes use a literal pre and are not classified as YAML",()=>{
    const raw=coin==="evm"?{decoded:{message:bash}}:{outputs:[{opReturnText:bash}]};
    const row={coin,raw,summary:{cleanText:bash.replace(/\s+/g," ")}};
    const p=api.portalPayloadForRow(row);
    assert.equal(p.text,bash);assert.equal(p.yaml,false);assert.equal(p.preformatted,true);
    const target=node("div");
    api.appendReadablePortalText(target,p.text,p.yaml);
    const pre=target.children[0].children[0];
    assert.equal(pre.tag,"pre");assert.equal(pre.dataset.format,"text");assert.equal(pre.textContent,bash);
  });
}
test("multiline disclosure does not replace or truncate the stored pre",()=>{
  const text=Array.from({length:15},(_,i)=>"  line "+i+"\n").join("");
  const target=node("div");api.appendReadablePortalText(target,text,false);
  const [pre,button]=target.children[0].children;
  assert.equal(pre.textContent,text);assert.equal(button.textContent,"[more]");
  const e={currentTarget:button,preventDefault(){},stopPropagation(){}};
  button.onclick(e);assert.equal(pre.textContent,text);assert.equal(button.textContent,"[less]");
  button.onclick(e);assert.equal(pre.textContent,text);assert.equal(button.textContent,"[more]");
});
