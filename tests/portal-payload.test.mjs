import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const context = vm.createContext({TextDecoder, Uint8Array});
context.window = context;
vm.runInContext(await readFile(new URL("../js/chisel.portal.payload.js", import.meta.url), "utf8"), context);
const P = context.CHISEL_PORTAL_PAYLOAD;
const screenshotTx = JSON.parse(await readFile(new URL("fixtures/portal-binary-opreturn.json", import.meta.url), "utf8"));

test("the screenshot transaction is 80 binary bytes, preserved exactly as HEX and Base64", () => {
  const output = screenshotTx.vout.find(output => output.scriptpubkey.startsWith("6a"));
  const payload = P.fromOutput(output);
  assert.equal(payload.kind, "binary"); assert.equal(payload.bytes, 80); assert.equal(payload.text, "");
  assert.equal(payload.hex, output.scriptpubkey.slice(6));
  assert.equal(Buffer.from(payload.base64, "base64").toString("hex"), payload.hex);
  assert.equal(payload.scriptHex, output.scriptpubkey);
  assert.equal(payload.label, "Binary OP_RETURN · 80 bytes");
});

test("ASCII, Unicode and Base64 text retain their literal bytes and text", () => {
  for (const text of ["Testing, testing.", "joke", "café ✓\nsecond line", "VGVzdGluZw=="]) {
    const hex = Buffer.from(text).toString("hex"), script = "6a" + (hex.length / 2).toString(16).padStart(2, "0") + hex;
    const payload = P.fromOutput({scriptPubKey: {hex: script, asm: "OP_RETURN " + hex}});
    assert.equal(payload.text, text);
    assert.equal(payload.kind, text.includes("✓") ? "utf8" : "ascii");
    assert.equal(payload.base64, Buffer.from(text).toString("base64"));
    assert.equal(P.fromOutput({scriptPubKey: {asm: "OP_RETURN " + hex}}).text, text);
  }
});

test("control bytes and invalid UTF-8 never become replacement-character text", () => {
  for (const hex of ["ff", "00", "80", "c328", "7f", "c285"]) {
    const payload = P.describe(hex);
    assert.equal(payload.kind, "binary"); assert.equal(payload.text, "");
    assert.equal(Buffer.from(payload.base64, "base64").toString("hex"), hex);
  }
});

test("push lengths, multiple pushes and truncated scripts preserve boundaries without inventing data", () => {
  assert.equal(P.fromScript("6a01410142").text, "AB");
  assert.equal(P.fromScript("6a4c024142").text, "AB");
  assert.equal(P.fromScript("6a4d02004142").text, "AB");
  assert.equal(P.fromScript("6a4e020000004142").text, "AB");
  assert.equal(P.fromScript("6a00").bytes, 0);
  for (const script of ["6a0541", "6a4c", "6a4d02", "6a4e020000", "6a76", "6a0"]) {
    const result = P.fromOutput({scriptpubkey: script});
    assert.equal(result.kind, "invalid"); assert.equal(result.text, ""); assert.equal(result.scriptHex, script);
  }
  assert.equal(P.fromOutput({scriptpubkey: "76a914"}), null);
});

test("Base64 conversion round-trips every byte value without browser or Node-specific encoders", () => {
  for (let length = 0; length <= 256; length += 1) {
    const bytes = Buffer.from(Array.from({length}, (_, i) => i));
    assert.equal(P.describe(bytes.toString("hex")).base64, bytes.toString("base64"));
  }
});

test("BSV OP_FALSE OP_RETURN keeps the original script and recognizes provider truncation", () => {
  const script = "006a4c024142";
  const payload = P.fromOutput({scriptPubKey: {hex: script}});
  assert.equal(payload.text, "AB");
  assert.equal(payload.scriptHex, script);
  assert.equal(P.fromOutput({scriptPubKey: {asm: "0 OP_RETURN 4142"}}).text, "AB");
  assert.equal(P.fromOutput({scriptPubKey: {asm: "OP_FALSE OP_RETURN 4142"}}).text, "AB");
  const truncated = P.fromOutput({scriptPubKey: {hex: script, isTruncated: true}});
  assert.equal(truncated.kind, "truncated");
  assert.equal(truncated.bytes, null);
  assert.equal(truncated.text, "");
  assert.match(truncated.label, /Truncated/);
});


test("eCash drop separates the token ID from the readable invitation without losing bytes", () => {
  const script = "6a0464726f7020c67bf5c2b6d91cfb46a5c1772582eff80d88686887be10aa63b0945479cf4ed44caf48692c2049276d20616c69746179696e2e20506c6561736520676976652061207374617220746f207468652070726f6a6563742049276d20776f726b696e67206f6e3a2068747470733a2f2f6475622e73682f7a79376730386defbc8c616e64207265706c7920746f2074686973206d657373616765207769746820796f75722047697448756220757365726e616d652c20616e642049276c6c2073656e6420796f75203130302c30303020584543";
  const payload = P.fromScript(script);
  assert.equal(payload.protocol, "drop");
  assert.equal(payload.tokenId, "c67bf5c2b6d91cfb46a5c1772582eff80d88686887be10aa63b0945479cf4ed4");
  assert.equal(payload.text, "Hi, I'm alitayin. Please give a star to the project I'm working on: https://dub.sh/zy7g08m，and reply to this message with your GitHub username, and I'll send you 100,000 XEC");
  assert.equal(payload.kind, "utf8");
  assert.equal(payload.messageHex, Buffer.from(payload.text).toString("hex"));
  assert.equal(payload.messageBytes, Buffer.byteLength(payload.text));
  assert.equal(payload.hex, "64726f70" + payload.tokenId + payload.messageHex);
  assert.equal(Buffer.from(payload.base64, "base64").toString("hex"), payload.hex);
  assert.equal(payload.scriptHex, script);
  const markerOnly = P.fromScript("6a0464726f7020" + payload.tokenId);
  assert.equal(markerOnly.protocol, undefined);
  assert.equal(markerOnly.text, "");
  assert.equal(P.fromScript("6a0464726f7020" + payload.tokenId + "01ff").kind, "binary");
});


test("archived eCashChat post renders only the third push, with full native bytes intact", () => {
  // Confirmed transaction cdaacabb1bee24e53c704dae2429088826d6a583f60dce97f441c34d05c14d31.
  const script = "6a046368617404706f73740d68656c6c6f20667269656e6473";
  const message = "hello friends";
  const payload = P.fromScript(script);
  assert.equal(payload.protocol, "ecash-chat");
  assert.equal(payload.action, "post");
  assert.equal(payload.text, message);
  assert.equal(payload.messageHex, Buffer.from(message).toString("hex"));
  assert.equal(payload.messageBytes, Buffer.byteLength(message));
  assert.equal(payload.hex, "63686174706f7374" + payload.messageHex);
  assert.equal(payload.scriptHex, script);
  assert.equal(Buffer.from(payload.base64, "base64").toString("hex"), payload.hex);
  // Summary hydration, expanded reading text and record export all consume
  // this shared output decoder instead of concatenating the protocol pushes.
  assert.equal(P.fromOutput({scriptpubkey: script}).text, message);
  assert.equal(P.fromOutput({scriptPubKey: {hex:script}}).text, message);
});

test("eCashChat post preserves multiline UTF-8; unknown actions and literal prose are not stripped", () => {
  const text = "café ✓\nhello friends\n";
  const hex = Buffer.from(text).toString("hex");
  const push = (hex.length / 2).toString(16).padStart(2, "0") + hex;
  assert.equal(P.fromScript("6a046368617404706f7374" + push).text, text);
  assert.equal(P.fromScript("6a046368617404706f7374" + push).kind, "utf8");
  const literal = "chat post hello friends", literalHex = Buffer.from(literal).toString("hex");
  assert.equal(P.fromScript("6a" + (literalHex.length / 2).toString(16).padStart(2,"0") + literalHex).text, literal);
  const unknown = P.fromScript("6a0463686174047265706c" + push);
  assert.equal(unknown.protocol, undefined);
  const extra = P.fromScript("6a046368617404706f7374" + push + "0141");
  assert.equal(extra.protocol, undefined);
  assert.equal(P.fromScript("6a046368617404706f737401ff").kind, "binary");
  assert.equal(P.fromScript("006a046368617404706f7374" + push).protocol, undefined);
});


test("eCashChat documented two-push message has no protocol label in its body", () => {
  const script="6a04636861740d68656c6c6f20667269656e6473";
  const payload=P.fromScript(script);
  assert.equal(payload.protocol,"ecash-chat");
  assert.equal(payload.action,"message");
  assert.equal(payload.text,"hello friends");
  assert.equal(payload.scriptHex,script);
  assert.equal(payload.hex,"63686174"+payload.messageHex);
  assert.equal(Buffer.from(payload.base64,"base64").toString("hex"),payload.hex);
  assert.equal(P.fromScript("6a046368617401ff").kind,"binary");
});
