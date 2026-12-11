import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
test('MVC is first-class in main portal and discovery',async()=>{const window={};vm.runInNewContext(await read('js/chisel.portal.store.js'),{window});const api=window.CHISEL_PORTAL_STORE;for(const coin of ['mvc','SPACE','microvisionchain'])assert.equal(api.sourceIdForRow({summary:{coin}}),'mvc');const config=JSON.parse(await read('chisel.portal.config.json'));assert.equal(config.portalFilterMvc,true);assert.ok(config.staticDiscoveryManifestPaths.includes(config.archiveManifests['2026']));const html=await read('index.html');assert.match(html,/id="portalFilterMvc"/);assert.match(html,/id="portalFocusMvcButton"/);const gallery=await read('thumbnails.html');assert.match(gallery,/target.searchParams.set\("coin",row.coin\)/);assert.match(gallery,/assets\/mvc\//);assert.match(gallery,/value="mvc"/);});
