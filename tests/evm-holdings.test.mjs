import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import vm from "node:vm";

const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
const source=read("js/chisel.evm.holdings.js");
const account="0x"+"a".repeat(40),contract1="0x"+"b".repeat(40),contract2="0x"+"c".repeat(40),contract3="0x"+"d".repeat(40);
const tokens=[
  {value:"66666000000000000000000",token:{address_hash:contract1,name:"Black Agnus",symbol:"FTW",type:"ERC-20",decimals:"18",exchange_rate:null}},
  {value:"38308034194839974",token:{address_hash:contract2,name:"Bridged WAVAX",symbol:"WAVAX",type:"ERC-20",decimals:"18",exchange_rate:"3.88"}},
  {value:"1",token_id:"7",token:{address_hash:contract3,name:"Visit example.com to claim",type:"ERC-1155",decimals:null,exchange_rate:"9999"}}
];
function api(fetch,navigator){
  const context=vm.createContext({fetch,navigator,AbortController,TextDecoder,setTimeout,clearTimeout,URL,URLSearchParams});
  vm.runInContext(source,context);return context.CHISEL_EVM_HOLDINGS;
}
test("exact unit conversion, no rounding and unknown quote stays unknown",()=>{
  const v=api();
  assert.equal(v.units("66666000000000000000000",18),"66666");
  assert.equal(v.units("38308034194839974",18),"0.038308034194839974");
  assert.equal(v.units("42",0),"42");
  assert.equal(v.units("1",null),null);
  assert.equal(v.units("-1",18),null);
  assert.equal(v.units("1",256),null);
  assert.equal(v.price(null),null);
  assert.equal(v.price("0"),null);
});
test("discovery keeps unpriced tokens, detects possible claim spam, excludes duplicates",()=>{
  const result=api().normalizeHoldings([...tokens,tokens[0],{token:{address_hash:"https://bad.invalid"},value:"1"}]);
  assert.equal(result.skipped,2);
  assert.equal(result.holdings.length,3);
  assert.equal(result.holdings[0].name,"Bridged WAVAX");
  assert.equal(result.holdings[0].quantity,"0.038308034194839974");
  assert.ok(result.holdings[0].usd>0.14&&result.holdings[0].usd<0.16);
  const ftw=result.holdings.find(x=>x.symbol==="FTW");assert.equal(ftw.quantity,"66666");assert.equal(ftw.usd,null);
  const nft=result.holdings.find(x=>x.type==="ERC-1155");assert.equal(nft.suspicious,true);assert.equal(nft.usd,null);assert.equal(nft.tokenId,"7");
});
test("each chain queries only its configured provider; latest native RPC supersedes indexed balance",async()=>{
  const requests=[];
  const v=api(async(url,opts)=>{
    requests.push([url,opts]);
    const payload=opts.body?JSON.parse(opts.body):null;
    if(payload)return new Response(JSON.stringify({result:payload.method==="eth_chainId"?(url.includes("polygon")?"0x89":"0x1"):"0x1"}));
    return new Response(JSON.stringify(url.endsWith("/token-balances")?tokens:{hash:account,coin_balance:"9000000000000000000",exchange_rate:"1"}));
  });
  for(const chain of [137,1]){
    requests.length=0;
    const inv=await v.inventory(chain,account,new AbortController().signal);
    assert.equal(inv.chainId,chain);assert.equal(inv.native.quantity,"0.000000000000000001");assert.equal(inv.native.source,"RPC (latest)");
    assert.ok(requests.some(([u])=>u.startsWith(chain===137?"https://polygon.blockscout.com/":"https://eth.blockscout.com/")&&u.endsWith("/token-balances")));
    assert.ok(requests.every(([,o])=>o.credentials==="omit"&&o.cache==="no-store"));
  }
});
test("failed discovery is unavailable, not an empty confirmed inventory",async()=>{
  const v=api(async(url,opts)=>{
    if(opts.body||url.endsWith("/token-balances"))throw Error("offline");
    return new Response(JSON.stringify({hash:account,coin_balance:"1000000000000000000",exchange_rate:"1"}));
  });
  const inv=await v.inventory(1,account,new AbortController().signal);
  assert.equal(inv.native.quantity,"1");assert.equal(inv.native.source,"Blockscout (indexed)");
  assert.equal(inv.tokenStatus,"unavailable");
  await assert.rejects(v.inventory(42,account,new AbortController().signal));
});
test("shared browser module is wired into both ecosystem and standalone Polygon pages",()=>{
  const html=read("index.html"),polygon=read("polygon.html"),eco=read("js/chisel.ecosystem.js"),history=read("js/chisel.polygon-history.js"),sw=read("service-worker.js");
  assert.ok(html.indexOf("js/chisel.evm.holdings.js?rev=")<html.indexOf("js/chisel.ecosystem.js?rev="));
  assert.ok(polygon.indexOf("js/chisel.evm.holdings.js?rev=")<polygon.indexOf("js/chisel.polygon-history.js?rev="));
  assert.match(eco,/scope\.coin === "evm" \? root\.CHISEL_EVM_HOLDINGS\?\.mount\(inventoryHost,scope\.chain\)/);
  assert.match(history,/holdings\?\.setAddress\(account,\{force:true\}\)/);
  assert.match(sw,/chisel\.evm\.holdings\.js\?rev=/);
  assert.doesNotMatch(source,/innerHTML|eth_send|eth_sign|requestAccounts/);
});

test("metadata separates observed URL text, promotion terms, and provider reputation",()=>{
  const v=api(),meta=v.analyzeMetadata({name:"! AETH [WWW.3ETH.EU] Visit To claim Reward",symbol:"AETH"});
  assert.deepEqual([...meta.urls],["WWW.3ETH.EU"]);
  assert.deepEqual([...meta.terms],["visit","claim","reward"]);
  assert.equal(meta.hasUrl,true);assert.equal(meta.reputationFlag,false);
  assert.equal(meta.suspicious,true);
  const neutral=v.analyzeMetadata({name:"Black Agnus",symbol:"FTW"});
  assert.equal(neutral.suspicious,false);
  const flagged=v.analyzeMetadata({name:"Coin",symbol:"C",reputation:"spam"});
  assert.equal(flagged.hasUrl,false);assert.equal(flagged.reputationFlag,true);
  assert.deepEqual([...flagged.reasons],["Provider reputation flag"]);
  const long=v.analyzeMetadata({name:"A".repeat(17000)+"www.example.com"});
  assert.ok(long.scanLimited);assert.equal(long.fields.name.length,17015);
});
test("metadata panel uses text only and explicit clipboard copy of exact evidence",async()=>{
  let copied=null;const v=api(undefined,{clipboard:{writeText:async t=>{copied=t;}}});
  const raw='  <img src="https://example.com"> \u202e\n Claim  ';
  const meta=v.analyzeMetadata({name:raw,symbol:"coin"});
  class El{
    constructor(tag){this.tag=tag;this.children=[];this.textContent="";this.events={};this.attributes={};}
    append(...nodes){this.children.push(...nodes);}
    setAttribute(k,value){this.attributes[k]=value;}
    addEventListener(k,fn){this.events[k]=fn;}
  }
  const panel=v.metadataPanel({createElement:tag=>new El(tag)},meta,{chainId:137,contract:contract1,source:"Blockscout",checkedAt:"2026-12-22T07:00:00Z"});
  const flatten=n=>[n,...n.children.flatMap(flatten)],nodes=flatten(panel);
  assert.ok(nodes.every(n=>!["a","img","iframe","script"].includes(n.tag)&&!n.href&&!n.src));
  assert.ok(nodes.some(n=>n.textContent.includes("\\u202e")));
  assert.equal(copied,null);
  await nodes.find(n=>n.tag==="button").events.click();
  const data=JSON.parse(copied);assert.equal(data.fields.name,raw);assert.equal(data.contract,contract1);assert.equal(data.chainId,137);
  assert.ok(data.hiddenCharacters);assert.ok(nodes.some(n=>n.textContent==="Copied metadata and analysis."));
});
