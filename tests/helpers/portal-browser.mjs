import vm from "node:vm";
import {readFileSync} from "node:fs";
import {performance} from "node:perf_hooks";

const bundle = readFileSync(new URL("../../js/chisel.bundle.js", import.meta.url), "utf8");

// Load the real production bundle before Portal. Suppress only optional
// cached-page startup; each test owns its DOM, network and signing mocks.
export function installPortalBrowserDependencies(context) {
  if (!vm.isContext(context)) vm.createContext(context);
  if (!context.window) context.window = context;
  if (!context.URL) context.URL = URL;
  if (!context.performance) context.performance = performance;
  const doc = context.document;
  if (!doc) throw new Error("Portal fixture requires an explicit document");
  const previousBody = doc.body;
  const hadBody = Object.hasOwn(doc, "body");
  doc.body = {dataset: {mode: "test"}};
  try {
    vm.runInContext(bundle, context, {filename: "js/chisel.bundle.js"});
  } finally {
    if (hadBody) doc.body = previousBody;
    else delete doc.body;
  }
  if (typeof context.window.CHISEL_BUNDLE?.transactionTextUrlRanges !== "function") {
    throw new Error("Production Chisel bundle failed to initialize");
  }
  return context;
}
