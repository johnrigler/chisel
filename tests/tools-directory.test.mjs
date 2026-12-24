import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
const read = p => readFileSync(new URL("../" + p, import.meta.url), "utf8");
test("Tools exposes standalone readers and a single currency dropdown", () => {
  const html = read("index.html");
  const tools = html.split('<section class="modePanel" data-mode-panel="tools">')[1].split("</main>")[0];
  for (const file of ["vocaroo.html","swap.html","bitcoin.html","polygon.html","token.html","archives.html","archive-performance.html","scan.html","certledger.html"]) {
    assert.ok(tools.includes('href="' + file + '"'),file);
    assert.ok(read(file).length > 0);
  }
  assert.match(tools, /id="toolsEcosystemSelect"/);
  assert.match(read("vocaroo.html"), /id="vocaroo-open"/);
  assert.match(read("vocaroo.html"), /href="index.html\?mode=tools"/);
});
test("Tools uses the same currency registry and clears old transaction context", () => {
  const selects = {};
  for (const id of ["portalEcosystemSelect","toolsEcosystemSelect"]) selects[id] = {
    items:[], value:"", append(o){this.items.push(o);}, addEventListener(name,cb){this[name]=cb;}
  };
  let destination = "";
  const root = {location:{href:"https://example.org/chisel/?mode=tools&txid=bad#private",assign(u){destination=u;}},
    document:{readyState:"complete",getElementById(id){return selects[id] || null;},createElement(){return {};}}};
  vm.runInNewContext(read("js/chisel.ecosystem.js"),{window:root,URL});
  assert.deepEqual(selects.portalEcosystemSelect.items.map(x=>x.value),selects.toolsEcosystemSelect.items.map(x=>x.value));
  assert.equal(selects.toolsEcosystemSelect.items.length,root.CHISEL_ECOSYSTEM.profiles.length);
  selects.toolsEcosystemSelect.value="";selects.toolsEcosystemSelect.change();assert.equal(destination,"");
  selects.toolsEcosystemSelect.value="ravencoin";selects.toolsEcosystemSelect.change();
  assert.equal(destination,"https://example.org/chisel/?ecosystem=ravencoin");
});
test("Vocaroo landing form accepts exact recording URL or ID without playback", () => {
  const host={textContent:"",replaceChildren(){this.textContent="";}};
  const form={addEventListener(name,fn){this[name]=fn;}},input={value:""},message={textContent:""};
  const elements={"vocaroo-reader":host,"vocaroo-open":form,"vocaroo-id":input,"vocaroo-open-status":message};
  const root={document:{getElementById(id){return elements[id];}},location:{hash:""},addEventListener(){}};
  vm.runInNewContext(read("js/chisel.vocaroo.js"),{window:root,URL,URLSearchParams});
  assert.match(host.textContent,/Enter a Vocaroo/);
  input.value="https://example.com/1bBXSoSaOpv8";form.submit({preventDefault(){}});
  assert.match(message.textContent,/valid Vocaroo/);assert.equal(root.location.hash,"");
  input.value="https://voca.ro/1bBXSoSaOpv8";form.submit({preventDefault(){}});
  assert.equal(root.location.hash,"id=1bBXSoSaOpv8");
  input.value="abcdefgh";form.submit({preventDefault(){}});
  assert.equal(root.location.hash,"id=abcdefgh");
});
