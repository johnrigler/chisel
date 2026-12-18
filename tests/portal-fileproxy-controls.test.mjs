import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../js/chisel.portal.js', import.meta.url), 'utf8');
test('FileProxy controls require confirmed current connection and redraw on transition', () => {
  const start = source.indexOf('  function fileProxyControlsAvailable()');
  const end = source.indexOf('  async function requestFileProxyJson(', start);
  let renders = 0, base = 'https://proxy.example';
  const state = {fileProxyAvailable:null};
  const context = {state, getFileProxyUrl:()=>base, requestPortalRender:()=>renders++};
  vm.createContext(context);
  vm.runInContext(source.slice(start,end), context);
  assert.equal(context.fileProxyControlsAvailable(), false);
  context.setFileProxyAvailable(true,base);
  assert.equal(context.fileProxyControlsAvailable(), true);
  assert.equal(renders,1);
  context.setFileProxyAvailable(true,base);
  assert.equal(renders,1);
  context.setFileProxyAvailable(false,base);
  assert.equal(context.fileProxyControlsAvailable(), false);
  assert.equal(renders,2);
  base = 'https://other.example';
  context.setFileProxyAvailable(true,'https://proxy.example');
  assert.equal(context.fileProxyControlsAvailable(),false);
  context.setFileProxyAvailable(true,base);
  assert.equal(context.fileProxyControlsAvailable(),true);
  assert.equal(renders,3);
});

test('expanded and collapsed records gate server controls, not JSON exports', () => {
  assert.match(source,/if \(fileProxyControlsAvailable\(\) && canonicalCoinForRow\(row\) !== "evm"\) \{\s*const cache/);
  assert.match(source,/if \(fileProxyControlsAvailable\(\) && \/\^\[0-9a-f\]/);
  assert.match(source,/view\.parts\.notes\.node\.style\.display = notesVisible \? "contents" : "none"/);
  assert.match(source,/if \(notesVisible\) appendPortalAnnotationEditor/);
  assert.match(source,/const notesVisible = proxyConnected \|\| portalAnnotationHasContent/);
  assert.match(source,/view\.editor\.hidden = !proxyConnected/);
  assert.match(source,/view\.marker\.hidden = !proxyConnected/);
  assert.doesNotMatch(source,/interactionView\.comments\(/);
  assert.match(source,/if \(row\.raw\) \{\s*const save = document\.createElement\("button"\)/);
});

test('inline record actions and notes are compact and separate from navigation', () => {
  const detail = source.slice(source.indexOf('  function appendPortalInlineDetails('), source.indexOf('  function appendPortalReadingText('));
  const controls = source.slice(source.indexOf('  function makeSelectionControls('), source.indexOf('  let selectionBusy'));
  assert.match(controls, /selectionChip\("Copy record link"/);
  assert.doesNotMatch(controls, /selectionChip\("Details"/);
  assert.ok(detail.indexOf('updatePortalDetailPart(view, "body"') < detail.indexOf('appendPortalAnnotationEditor'));
  assert.match(source, /block\.className = "portalAnnotationBlock portalTransactionNotes portalCompactNotes"/);
  assert.match(source, /block\.open = !!row\.annotationDraft/);
  assert.match(source, /makeInlineDrawer\("Transaction details", false\)/);
});
