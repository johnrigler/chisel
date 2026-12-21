import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
const source=readFileSync(new URL('../js/chisel.debug-share.js',import.meta.url),'utf8');
function api(){
  const ctx=vm.createContext({URL,fetch(){assert.fail("unexpected transport");}});
  vm.runInContext(source,ctx);
  return ctx.CHISEL_DEBUG_SHARE;
}
test('FileProxy manual diagnostics use only allowlisted count fields',()=>{
  const item={origin:'https://mempool.space',status:429,kind:'httpError',path:'/do-not-share',wif:'fixture-private',method:'GET'};
  const body=api().counts({release:'2.10.94',events:[{raw:'never'}],network:{recentFailures:[
    item,{...item,path:'/other-path'}, {...item,kind:'backoff'}, {...item,origin:'https://private.example',kind:'networkError',status:null}
  ]}});
  assert.deepEqual(JSON.parse(JSON.stringify(body)),{release:'2.10.94',events:[
    {code:'other',provider:'mempool',status:429,count:2},{code:'other',provider:'other',status:0,count:1}
  ]});
  assert.equal(api().counts({release:'2.10.94',network:{recentFailures:[{kind:'backoff'}]}}),null);
});
test('configured FileProxy accepts HTTPS or HTTP loopback without credentials',()=>{
  const {serviceBase}=api();
  assert.equal(serviceBase('https://rigler.org/fileproxy/'),'https://rigler.org/fileproxy');
  assert.equal(serviceBase('http://127.0.0.1:1234/'),'http://127.0.0.1:1234');
  for(const u of ['http://example.com','https://a:b@example.com','https://example.com/?secret=1','https://example.com/#x','javascript:void(0)'])assert.equal(serviceBase(u),'');
});
