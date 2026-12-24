import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const helper=readFileSync(new URL("../js/chisel.browser-wallets.js",import.meta.url),"utf8");
const ui=readFileSync(new URL("../js/chisel.browser-wallets.ui.js",import.meta.url),"utf8");
const A="0x"+"1".repeat(40),B="0x"+"2".repeat(40);
class Host extends EventTarget {Event=Event}
class Announcement extends Event{constructor(provider,name){super("eip6963:announceProvider");this.detail={provider,info:{name,uuid:"same",icon:"javascript:bad"}};}}
function wallet(chainId="0x1",from=A){
 const calls=[],events={};
 const p={calls,chainId,from, async request({method}){calls.push(method);if(method==="eth_requestAccounts"&&p.reject)throw Object.assign(Error("No"),{code:4001});
 if(method==="eth_requestAccounts"||method==="eth_accounts")return [method==="eth_accounts"&&p.changed?p.changed:p.from];if(method==="eth_chainId")return p.chainId;throw Error("Unexpected method: "+method);},
 on(type,f){events[type]=f;},emit(type){events[type]?.();}};
 return p;
}
function setup(providers=[]){
 const host=new Host();host.ethereum=providers.length?{providers}:undefined;
 const context=vm.createContext({window:host,document:null});
 vm.runInContext(helper,context);
 return {host,context,api:host.CHISEL_BROWSER_WALLETS,discovery:host.CHISEL_BROWSER_WALLETS.discovery};
}
test("passive multi-provider EIP6963 and legacy list; never requests account",()=>{
 const a=wallet(),b=wallet("0x89");const {host,discovery}=setup([a,b]);
 host.addEventListener("eip6963:requestProvider",()=>{host.dispatchEvent(new Announcement(a,"Wallet A"));host.dispatchEvent(new Announcement(b,"Wallet B"));});
 discovery.refresh();discovery.refresh();const items=discovery.list();
 assert.equal(items.length,2);assert.notEqual(items[0].id,items[1].id);assert.equal(items[0].name,"Wallet A");assert.equal(items[1].name,"Wallet B");
 assert.deepEqual(a.calls,[]);assert.deepEqual(b.calls,[]);
});
test("explicit connect verifies Ethereum versus Polygon, and never changes network",async()=>{
 const {api}=setup();const a=wallet();assert.equal((await api.connectPublic(a)).chainId,1);
 const b=wallet("0x89");assert.equal((await api.connectPublic(b)).chainId,137);
 assert.deepEqual(a.calls,["eth_requestAccounts","eth_chainId","eth_accounts","eth_chainId"]);
 assert.deepEqual(b.calls,a.calls);
 await assert.rejects(api.verifyConnection(a,{from:A,chainId:137}),/changed/);
});
test("reject, malformed, changed account and fallback without wallet",async()=>{
 const {api,discovery}=setup();const a=wallet();a.reject=true;
 assert.equal(discovery.refresh().length,0);await assert.rejects(api.connectPublic(null),/Choose/);
 await assert.rejects(api.connectPublic(a),e=>e.code===4001);
 await assert.rejects(api.connectPublic(wallet("0x1","invalid")),/invalid account/);
 await assert.rejects(api.connectPublic(wallet("bad")),/invalid chain/);
 const b=wallet();b.changed=B;await assert.rejects(api.connectPublic(b),/changed/);
});
class Control {
 constructor(){this.children=[];this.value="";this.textContent="";this.disabled=false;}
 replaceChildren(){this.children=[];this.value="";}
 appendChild(option){this.children.push(option);if(this.children.length===1)this.value=option.value;}
}
function mount(providers){
 const setupResult=setup(providers),{host,context}=setupResult,els=new Map();
 const document={getElementById(id){if(!els.has(id))els.set(id,new Control());return els.get(id);},createElement(){return new Control();}};
 context.document=document;host.localStorage={};host.location={origin:"https://example.invalid"};
 vm.runInContext(ui,context);return {...setupResult,el:id=>document.getElementById("browserWallet"+id)};
}
test("identity entry point displays public address, chain, then invalidates on change",async()=>{
 const a=wallet("0x1");const {el,discovery}=mount([a]);assert.equal(a.calls.length,0);
 el("Select").value=discovery.list()[0].id;el("Select").onchange();
 await el("Connect").onclick();assert.equal(el("Public").textContent,A);
 assert.match(el("Status").textContent,/Ethereum mainnet \(1\)/);
 a.emit("chainChanged");assert.equal(el("Public").textContent,"");
 assert.match(el("Status").textContent,/Connect again/);
 a.chainId="0x89";await el("Connect").onclick();assert.match(el("Status").textContent,/Polygon mainnet \(137\)/);
 a.emit("accountsChanged");assert.equal(el("Public").textContent,"");
});
test("identity entry requires selection among several injected wallets; reject and disconnect",async()=>{
 const a=wallet(),b=wallet("0x89");const {el,discovery}=mount([a,b]);
 assert.equal(el("Connect").disabled,true);assert.equal(a.calls.length,0);assert.equal(b.calls.length,0);
 el("Select").value=discovery.list()[1].id;el("Select").onchange();b.reject=true;
 await el("Connect").onclick();assert.match(el("Status").textContent,/declined/);assert.equal(el("Public").textContent,"");
 b.reject=false;await el("Connect").onclick();assert.equal(el("Public").textContent,A);
 el("Disconnect").onclick();assert.equal(el("Public").textContent,"");assert.deepEqual(a.calls,[]);
});
test("identity entry with no extension is usable without account permissions",()=>{
 const {el}=mount([]);assert.equal(el("Connect").disabled,true);assert.equal(el("Public").textContent,"");
});
