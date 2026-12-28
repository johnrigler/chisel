import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import vm from "node:vm";

const window = {document:{readyState:"loading",addEventListener(){}},addEventListener(){},setTimeout(){return 1;},clearTimeout(){}};
vm.runInNewContext(readFileSync(new URL("../js/chisel.portal.static-data.js",import.meta.url),"utf8"), {window,URL,Map,Set,Number,Date});
const validate = window.CHISEL_PORTAL_STATIC_DATA.weeklyCatalogPages;
const hash = "a".repeat(64);
function page(week,coin,n,records) {
  return {week,coin,page:n,records,bytes:123,sha256:hash,path:`index/weekly/${week}/${coin}-${String(n).padStart(4,"0")}-${hash.slice(0,16)}.json`};
}
const latest = page("2026-W50","all",1,200);
const older = page("2026-W49","all",1,50);
const currency = page("2026-W50","mvc",1,200);
function manifest(pages=[currency,older,latest]) {
  return {schema:"chisel-weekly-index-v1",year:2026,records:250,defaultIndex:latest.path,pages};
}
test("weekly catalog orders all-currency pages newest first, then optional coin pages",()=>{
  assert.deepEqual(Array.from(validate(manifest(),2026),p=>p.path),[latest.path,older.path,currency.path]);
});
test("weekly catalog rejects malformed paths, counts and out-of-year manifests",()=>{
  assert.throws(()=>validate(manifest(),2025));
  assert.throws(()=>validate(manifest([{...latest,path:"../private.json"},older]),2026));
  assert.throws(()=>validate(manifest([latest,older,older]),2026));
  assert.throws(()=>validate(manifest([latest]),2026));
  assert.throws(()=>validate({...manifest(),defaultIndex:older.path},2026));
});
test("weekly catalog accepts an empty snapshot but never a false total",()=>{
  assert.equal(validate({schema:"chisel-weekly-index-v1",year:2026,records:0,defaultIndex:"index/weekly/empty.json",pages:[]},2026).length,0);
  assert.throws(()=>validate({schema:"chisel-weekly-index-v1",year:2026,records:1,defaultIndex:"index/weekly/empty.json",pages:[]},2026));
});

const initialPage = window.CHISEL_PORTAL_STATIC_DATA.weeklyCatalogInitialPage;
const bsv = page("2026-W47","bsv",1,250);
const mvc = page("2026-W52","mvc",1,1);
test("initial weekly shard follows the selected currency instead of the default all-currency page",()=>{
  const pages=validate(manifest([latest,older,bsv,mvc]),2026);
  assert.equal(initialPage(pages,["bsv"]).path,bsv.path);
  assert.equal(initialPage(pages,["mvc"]).path,mvc.path);
});
test("initial weekly shard respects selected-source order and safely falls back to all",()=>{
  const pages=validate(manifest([latest,older,bsv,mvc]),2026);
  assert.equal(initialPage(pages,["mvc","bsv"]).path,mvc.path);
  assert.equal(initialPage(pages,["unknown"]).path,latest.path);
  assert.equal(initialPage(pages,[]).path,latest.path);
});
