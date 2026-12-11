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
  assert.match(source,/if \(fileProxyControlsAvailable\(\) && !row\.draftRecord[^\n]+makeNotepadButton\(row\)/);
  assert.match(source,/view\.parts\.notes\.node\.style\.display = proxyConnected \? "contents" : "none"/);
  assert.match(source,/if \(proxyConnected\) appendPortalAnnotationEditor/);
  assert.match(source,/if \(proxyConnected && interactionView\)/);
  assert.match(source,/if \(row\.raw\) \{\s*const save = document\.createElement\("button"\)/);
});
