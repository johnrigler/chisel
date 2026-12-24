import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const helper=readFileSync(new URL("../js/chisel.browser-wallets.js",import.meta.url),"utf8");
const ui=readFileSync(new URL("../js/chisel.browser-wallets.ui.js",import.meta.url),"utf8");
const session=readFileSync(new URL("../js/chisel.identity-session.js",import.meta.url),"utf8");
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
function mount(providers, prior="", {referrer="", legacy=false, mogwai=false}={}){
 const setupResult=setup(providers),{host,context}=setupResult,els=new Map();
 const docListeners=new Map(),document={referrer,getElementById(id){if(!els.has(id))els.set(id,new Control());return els.get(id);},createElement(){return new Control();},
 addEventListener(type,fn){docListeners.set(type,fn);}};
 context.document=document;host.document=document;host.localStorage={};context.URL=URL;context.URLSearchParams=URLSearchParams;
 host.crypto={getRandomValues(array){array.fill(7);return array;}};
 const store=new Map(), sessionStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
 host.sessionStorage=sessionStorage;
 let here="https://example.invalid/chisel/identity.html#browserWallet", returned=[];
 host.location={origin:"https://example.invalid",get href(){return here;},replace(url){returned.push(url);here=url;},assign(url){here=url;}};
 vm.runInContext(session,context);
 if(prior&&!legacy){
   here=prior;
   const link={href:"https://example.invalid/chisel/identity.html#browserWallet"};
   docListeners.get("click")({button:0,target:{closest:()=>link},preventDefault(){}});
 }
 if(mogwai){here="https://johnrigler.github.io/chisel/identity.html?mogwaiSession=1#browserWallet";host.location.origin="https://johnrigler.github.io";}
 if(legacy){here="https://example.invalid/chisel/identity.html?return=https%3A%2F%2Fexternal.invalid%2F#browserWallet";}

 vm.runInContext(ui,context);return {...setupResult,returned,store,sessionStorage,el:id=>document.getElementById("browserWallet"+id)};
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

test("ordinary identity link retains exact query/hash and successful wallet connect returns once",async()=>{
 const a=wallet("0x89"),prior="https://example.invalid/chisel/?mode=portal&coin=evm&chain=137&title=a%20b#tx=abc";
 const m=mount([a],prior);assert.match(m.host.location.href,/identity\.html\?resume=/);
 assert.ok(!m.host.location.href.includes("title"));
 assert.equal(m.returned.length,0);
 m.el("Select").value=m.discovery.list()[0].id;m.el("Select").onchange();
 a.reject=true;await m.el("Connect").onclick();assert.equal(m.returned.length,0);assert.match(m.el("Status").textContent,/declined/);
 a.reject=false;await m.el("Connect").onclick();assert.deepEqual(m.returned,[prior]);assert.equal(m.store.size,0);
});
test("return validation blocks external, sibling, recursive, secret, expired and replay paths",()=>{
 const m=mount([]), resume=m.host.CHISEL_CLIENT_IDENTITY.resume,id="https://example.invalid/chisel/identity.html#browserWallet";
 for(const url of ["https://evil.invalid/chisel/","https://example.invalid/mogwai/app/","https://example.invalid/chisel/identity.html","https://example.invalid/chisel/?privateKey=not-retained","https://example.invalid/chisel/../other/index.html","https://name:pw@example.invalid/chisel/"])assert.equal(resume.begin(m.sessionStorage,url,id,0),"");
 const prior="https://example.invalid/chisel/?ecosystem=ethereum&from=mogwai#tx";
 const next=resume.begin(m.sessionStorage,prior,id,100);assert.equal(resume.peek(m.sessionStorage,next,100),prior);
 assert.equal(resume.peek(m.sessionStorage,next,100+resume.TTL+1),"");
 assert.equal(resume.take(m.sessionStorage,next,101),prior);assert.equal(resume.take(m.sessionStorage,next,102),"");
});
test("legacy external callback and direct entry cannot auto-return on public wallet connection",async()=>{
 for(const legacy of [false,true]){
 const a=wallet(),m=mount([a],"",{legacy,referrer:"https://evil.invalid/"});
 m.el("Select").value=m.discovery.list()[0].id;m.el("Select").onchange();await m.el("Connect").onclick();
 assert.equal(m.returned.length,0);assert.equal(m.el("Public").textContent,A);
 }
});

test("direct Mogwai request offers only fixed explicit home return after public connection",async()=>{
 const a=wallet(),m=mount([a],"",{mogwai:true});
 m.el("Select").value=m.discovery.list()[0].id;m.el("Select").onchange();await m.el("Connect").onclick();
 assert.equal(m.returned.length,0);assert.equal(m.el("Public").textContent,A);
 assert.equal(m.el("Continue").href,"https://johnrigler.github.io/mogwai/app/");
 assert.equal(m.el("Continue").textContent,"RETURN TO MOGWAI HOME");
 assert.match(m.el("ReturnNotice").textContent,/does not select a signed Chisel identity/);
});
