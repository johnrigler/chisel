(function(root){
'use strict';
// Network serialization, not a new container format. No signing or server dependency.
async function decodeTransaction(raw, coin) {
  if (!['mvc','bsv','bsvTestnet','ecash'].includes(coin)) throw Error('Unsupported native transaction chain: '+coin);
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


// Reconstruct legacy Bitcoin-family network bytes, without trusting display ASM.
// All exports must match the original transaction identity before being returned.
async function encodeTransaction(tx, coin) {
  if (!['mvc','bsv','bsvTestnet'].includes(coin)) throw Error('Unsupported native transaction chain: '+coin);
  if (!tx || !/^[0-9a-f]{64}$/i.test(tx.txid || '')) throw Error('Expected original TXID');
  const chunks=[];
  function exact(n) {
    if (typeof n==='number' && !Number.isSafeInteger(n)) throw Error('Inexact integer');
    if (!['string','number','bigint'].includes(typeof n) || !/^-?\d+$/.test(String(n))) throw Error('Invalid integer');
    return BigInt(n);
  }
  function integer(n,width,signed=false) {
    let x=exact(n),bits=BigInt(width*8),max=1n<<bits;
    if(x<(signed?-(max/2n):0n)||x>=(signed?max/2n:max))throw Error('Integer outside wire range');
    if(x<0n)x+=max;
    const b=new Uint8Array(width);for(let i=0;i<width;i++){b[i]=Number(x&255n);x>>=8n;}return b;
  }
  function unhex(h) {
    if(typeof h!=='string'||!/^(?:[0-9a-f]{2})*$/i.test(h))throw Error('Missing or invalid script bytes');
    const bytes=new Uint8Array(h.length/2);for(let i=0;i<bytes.length;i++)bytes[i]=parseInt(h.slice(i*2,i*2+2),16);return bytes;
  }
  function compact(n) {
    const x=exact(n);
    if(x<0n)throw Error('Negative CompactSize');
    if(x<253n)return integer(x,1);
    const width=x<=65535n?2:x<=4294967295n?4:8;
    return Uint8Array.of(width===2?253:width===4?254:255,...integer(x,width));
  }
  function script(h){const b=unhex(h);chunks.push(compact(b.length),b);}
  function sats(o){
    if(o.valueSat!==undefined&&o.valueSat!==null)return exact(o.valueSat);
    const m=/^(\d+)(?:\.(\d{1,8}))?$/.exec(String(o.value));
    if(!m)throw Error('Expected exact decimal coin value or valueSat');
    return BigInt(m[1])*100000000n+BigInt((m[2]||'').padEnd(8,'0'));
  }
  if(!Array.isArray(tx.vin)||!tx.vin.length||!Array.isArray(tx.vout)||!tx.vout.length)throw Error('Missing transaction inputs or outputs');
  if(tx.vout.some(o=>o.scriptPubKey?.isTruncated===true || o.isTruncated===true))throw Error('Archived output is truncated; recover original network bytes before serialization');
  chunks.push(integer(tx.version,4,true),compact(tx.vin.length));
  for(const input of tx.vin){
    const coinbase=typeof input.coinbase==='string' && input.coinbase.length>0 && !input.txid;
    const prev=coinbase?new Uint8Array(32):unhex(input.txid);
    if(prev.length!==32)throw Error('Invalid previous TXID');
    chunks.push(prev.reverse(),integer(coinbase?4294967295:input.vout,4));
    script(input.scriptSig?.hex ?? (coinbase?input.coinbase:undefined));
    chunks.push(integer(input.sequence,4));
  }
  chunks.push(compact(tx.vout.length));
  tx.vout.forEach((output,index)=>{
    if(output.n!==undefined&&exact(output.n)!==BigInt(index))throw Error('Unexpected output order');
    const n=sats(output);if(n<0n)throw Error('Negative output');
    chunks.push(integer(n,8,true));script(output.scriptPubKey?.hex);
  });
  chunks.push(integer(tx.locktime,4));
  const bytes=new Uint8Array(chunks.reduce((n,b)=>n+b.length,0));let at=0;
  for(const b of chunks){bytes.set(b,at);at+=b.length;}
  const decoded=await decodeTransaction(bytes,coin);
  if(decoded.txid!==tx.txid.toLowerCase())throw Error('Reconstructed TXID differs from original');
  if(tx.size!==undefined&&exact(tx.size)!==BigInt(bytes.length))throw Error('Reconstructed size differs');
  // MVC MetaTXID does not commit to every byte in the same way as a legacy
  // hash; require exact original wire bytes when the archive supplies them.
  if(tx.hex!==undefined && (typeof tx.hex!=='string'||tx.hex.toLowerCase()!==decoded.hex))throw Error('Reconstructed bytes differ from original hex');
  return bytes;
}

root.CHISEL_UTXO_WIRE = Object.freeze({decodeTransaction,encodeTransaction});
if(typeof module!=='undefined' && module.exports)module.exports=root.CHISEL_UTXO_WIRE;
})(globalThis);
