(function(root){
'use strict';
// Network serialization, not a new container format. No signing or server dependency.
async function decodeTransaction(raw, coin) {
  if (!['mvc','bsv','bsvTestnet'].includes(coin)) throw Error('Unsupported native transaction chain: '+coin);
  if (raw instanceof ArrayBuffer) raw = new Uint8Array(raw);
  if (!(raw instanceof Uint8Array)) throw Error('Expected transaction bytes');
  if (!globalThis.crypto?.subtle) throw Error('SHA-256 requires a secure browser context');

  let offset=0;
  const view=new DataView(raw.buffer,raw.byteOffset,raw.byteLength);
  const take=n=>{
    if(!Number.isSafeInteger(n)||n<0||n>raw.length-offset)throw Error('Truncated transaction');
    const result=raw.subarray(offset,offset+n);offset+=n;return result;
  };
  const integer=n=>{
    const start=offset;take(n);
    if(n===1)return BigInt(view.getUint8(start));
    if(n===2)return BigInt(view.getUint16(start,true));
    if(n===4)return BigInt(view.getUint32(start,true));
    return view.getBigUint64(start,true);
  };
  const compact=()=>{
    const first=Number(integer(1));
    if(first<253)return first;
    const n=integer(first===253?2:first===254?4:8);
    if(n<(first===253?253n:first===254?65536n:4294967296n)||n>BigInt(Number.MAX_SAFE_INTEGER))throw Error('Invalid CompactSize');
    return Number(n);
  };
  const hex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
  const concat=chunks=>{
    const result=new Uint8Array(chunks.reduce((n,x)=>n+x.length,0));
    let i=0;for(const chunk of chunks){result.set(chunk,i);i+=chunk.length;}return result;
  };
  const sha=async b=>new Uint8Array(await crypto.subtle.digest('SHA-256',b));
  const dsha=async b=>sha(await sha(b));
  const little=n=>{const b=new Uint8Array(4);new DataView(b.buffer).setUint32(0,n,true);return b;};
  const versionBytes=take(4),version=view.getInt32(0,true);
  const meta = coin === 'mvc' && version >= 10;
  const inputCount=compact(),vin=[],vout=[],ins=[],unlocks=[],outs=[];
  if(!inputCount||inputCount>Math.floor((raw.length-offset)/41))throw Error('Invalid input count');
  for(let i=0;i<inputCount;i++){
    const prev=take(36),script=take(compact()),sequence=take(4);
    const prevView=new DataView(prev.buffer,prev.byteOffset,36);
    const txid=hex(Uint8Array.from(prev.subarray(0,32)).reverse()),voutIndex=prevView.getUint32(32,true);
    const input={txid,vout:voutIndex,scriptSig:{hex:hex(script)},sequence:new DataView(sequence.buffer,sequence.byteOffset,4).getUint32(0,true)};
    if(/^0{64}$/.test(txid)&&voutIndex===0xffffffff)input.coinbase=hex(script);
    vin.push(input);
    if(meta){ins.push(prev,sequence);unlocks.push(await sha(script));}
  }
  const outputCount=compact();
  if(!outputCount||outputCount>Math.floor((raw.length-offset)/9))throw Error('Invalid output count');
  for(let i=0;i<outputCount;i++){
    const amount=take(8),sat=new DataView(amount.buffer,amount.byteOffset,8).getBigInt64(0,true),script=take(compact());
    if(sat<0n)throw Error('Negative output');
    const spk={hex:hex(script)};
    if(script[0]===0x6a||(script[0]===0&&script[1]===0x6a))spk.type='nulldata';
    // Decimal strings preserve full integer precision across JavaScript and JSON.
    vout.push({n:i,valueSat:sat.toString(),value:Number(sat)/100000000,scriptPubKey:spk});
    if(meta)outs.push(amount,await sha(script));
  }
  const lock=take(4);
  if(offset!==raw.length)throw Error('Trailing transaction bytes');
  const digest=meta?await dsha(concat([versionBytes,lock,little(inputCount),little(outputCount),await sha(concat(ins)),await sha(concat(unlocks)),await sha(concat(outs))])):await dsha(raw);
  return {coin,txid:hex(digest.slice().reverse()),version,size:raw.length,hex:hex(raw),vin,vout,
          locktime:new DataView(lock.buffer,lock.byteOffset,4).getUint32(0,true),txidAlgorithm:meta?'mvc-metatxid':'sha256d'};
}

root.CHISEL_UTXO_WIRE = Object.freeze({decodeTransaction});
if(typeof module!=='undefined' && module.exports)module.exports=root.CHISEL_UTXO_WIRE;
})(globalThis);
