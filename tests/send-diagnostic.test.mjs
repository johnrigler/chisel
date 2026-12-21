import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import vm from "node:vm";
const read = name => readFileSync(new URL("../"+name,import.meta.url),"utf8");
const source = read("js/chisel.send-diagnostic.js");
test("Send diagnostic QR is metadata-only, encodes locally and clears on success", async () => {
  const ids = ["sendFailureDiagnostic","sendFailureQr","sendFailureCopy","sendFailureCode","sendFailureCopyStatus"];
  const nodes = Object.fromEntries(ids.map(id => [id,{replaceChildren() {}}]));
  let qr, copied;
  const sandbox = {
    document:{getElementById:id=>nodes[id]}, CHISEL_RELEASE:{version:"2.10.94"},
    crypto:{getRandomValues(bytes){bytes.set([1,2,3,4]);return bytes;}},
    navigator:{clipboard:{async writeText(value){copied=value;}}},
    QRCode:class {static CorrectLevel={M:0};constructor(_,config){qr=config;}},
    fetch(){assert.fail("automatic transmission");}
  };
  vm.runInNewContext(source,sandbox);
  const api = sandbox.CHISEL_SEND_DIAGNOSTIC;
  api.update(true,"bitcoin","extra-secret");
  assert.match(qr.text,/^CHISEL-SEND-1 01020304 \S+ 2\.10\.94 BTC send$/);
  assert.equal(nodes.sendFailureDiagnostic.hidden,false);
  assert.equal(nodes.sendFailureCode.textContent,"01020304");
  assert.equal(copied,undefined);
  await nodes.sendFailureCopy.onclick();
  assert.equal(copied,qr.text);
  assert.match(api.encode("https://private.invalid","address-secret","2026-12-21T19:50:00.000Z","abcdef12"),/ - UNKNOWN send$/);
  assert.equal(api.encode("btc","2.10.94","2026-12-21T19:50:00.000Z","raw-address"),"");
  api.update(false,"bitcoin");
  assert.equal(nodes.sendFailureDiagnostic.hidden,true);
  assert.equal(nodes.sendFailureCopy.onclick,null);
  assert.match(read("js/app.js"), /CHISEL_SEND_DIAGNOSTIC\?\.update\(state.isError, elems.currency\?\.value\)/);
  assert.match(read("index.html"), /id="status">Idle<\/div>\s*<div id="sendFailureDiagnostic"/);
});
