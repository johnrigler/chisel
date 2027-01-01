import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";

const source = readFileSync(new URL("../js/chisel.gallery-status.js", import.meta.url), "utf8");

function run(statusData, pressed = "true", search = "") {
  const listeners = {};
  const status = {hidden: true, textContent: ""};
  let currentPressed = pressed;
  const toggle = {
    getAttribute: () => currentPressed,
    addEventListener: (name, fn) => { listeners[name] = fn; }
  };
  const document = {
    hidden: false,
    getElementById: id => id === "portalGalleryStatus" ? status : id === "portalGalleryToggle" ? toggle : null,
    addEventListener: (name, fn) => { listeners["document:" + name] = fn; }
  };
  const context = {
    document,
    URLSearchParams,
    window: {setTimeout: fn => fn(), location: {search}},
    fetch: async () => ({ok: true, json: async () => statusData})
  };
  vm.runInNewContext(source, context);
  return {status, listeners, setPressed: value => { currentPressed = value; }};
}

test("renders update time, image counts and both indexed heights", async () => {
  const data = {
    schema: "chisel-gallery-status-v1",
    lastSuccessfulUpdate: "2027-01-01T16:10:46.896Z",
    imageCount: 348,
    imageCounts: {records: 348, uniqueAssets: 320, byChain: {bsv: 15, mvc: 333}},
    thumbnailCounts: {records: 22, uniqueAssets: 20},
    chains: {bsv: {indexedHeight: 976681}, mvc: {indexedHeight: 202308}}
  };
  const {status} = run(data);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(status.hidden, false);
  assert.ok(status.textContent.includes("348 image records"));
  assert.ok(status.textContent.includes("320 unique assets"));
  assert.ok(status.textContent.includes("22 thumbnails (20 unique)"));
  assert.ok(status.textContent.includes("BSV 15 images / height 976,681"));
  assert.ok(status.textContent.includes("MVC 333 images / height 202,308"));
});

test("manual gallery toggle overrides an initial gallery URL", async () => {
  const {status, listeners, setPressed} = run({schema: "chisel-gallery-status-v1"}, "true", "?mode=portal&view=gallery");
  await new Promise(resolve => setImmediate(resolve));
  setPressed("false");
  listeners.click();
  assert.equal(status.hidden, true);
});

test("keeps status hidden outside gallery mode", async () => {
  const {status} = run({schema: "chisel-gallery-status-v1"}, "false");
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(status.hidden, true);
});

test("shows status for an initially selected gallery URL", async () => {
  const {status} = run({schema: "chisel-gallery-status-v1"}, "false", "?mode=portal&view=gallery");
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(status.hidden, false);
});
