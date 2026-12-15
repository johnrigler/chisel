"""Shared native UTXO wire verification and selection for MVC and BSV."""
import hashlib
import re

def hashid(s):
    if not isinstance(s,str) or not re.fullmatch(r"[0-9a-f]{64}",s):
        raise ValueError("Invalid hash")
    return s

def sha(b): return hashlib.sha256(b).digest()
def dsha(b): return sha(sha(b))

class Reader:
    def __init__(self,b): self.b,self.i=b,0
    def take(self,n):
        if n<0 or self.i+n>len(self.b): raise ValueError("Truncated transaction")
        a=self.b[self.i:self.i+n]
        self.i+=n
        return a
    def num(self,n): return int.from_bytes(self.take(n),"little")
    def compact(self):
        n=self.num(1)
        if n<253: return n
        v=self.num({253:2,254:4,255:8}[n])
        if v<{253:253,254:65536,255:4294967296}[n]:
            raise ValueError("Noncanonical CompactSize")
        return v
    def script(self): return self.take(self.compact())

def pushes(s):
    r=Reader(s)
    while r.i<len(s):
        op=r.num(1)
        try:
            if op<=75: yield r.take(op)
            elif op in (76,77,78): yield r.take(r.num(1<<(op-76)))
        except ValueError: return

def decode(raw, coin):
    # Transaction version alone cannot identify the chain's TXID algorithm.
    if coin not in ("mvc", "bsv"):
        raise ValueError("Unsupported wire ledger")
    r=Reader(raw)
    version=int.from_bytes(r.take(4),"little",signed=True)
    vin,vout=[],[]
    ins,unlocks,outs=bytearray(),bytearray(),bytearray()
    for _ in range(r.compact()):
        prev=r.take(36)
        script=r.script()
        seq=r.take(4)
        ins.extend(prev+seq)
        unlocks.extend(sha(script))
        v={"txid":prev[:32][::-1].hex(),"vout":int.from_bytes(prev[32:],"little"),
           "scriptSig":{"hex":script.hex()},"sequence":int.from_bytes(seq,"little")}
        if prev==b"\0"*32+b"\xff"*4: v["coinbase"]=script.hex()
        vin.append(v)
    for i in range(r.compact()):
        amount=r.take(8)
        script=r.script()
        outs.extend(amount+sha(script))
        spk={"hex":script.hex()}
        offset=2 if script.startswith(b"\x00\x6a") else 1 if script.startswith(b"\x6a") else 0
        if offset:
            spk.update(type="nulldata",asm="OP_RETURN "+" ".join(p.hex() for p in pushes(script[offset:])))
        sat=int.from_bytes(amount,"little",signed=True)
        if sat<0: raise ValueError("Negative output")
        vout.append({"n":i,"valueSat":sat,"value":sat/100000000,"scriptPubKey":spk})
    lock=r.take(4)
    if r.i!=len(raw) or not vin or not vout: raise ValueError("Invalid transaction boundaries")
    # MVC consensus reference: mvc-labs/microvisionchain src/hash.h TxSerializeHash.
    if coin == "mvc" and version>=10:
        root=raw[:4]+lock+len(vin).to_bytes(4,"little")+len(vout).to_bytes(4,"little")
        digest,algorithm=dsha(root+sha(ins)+sha(unlocks)+sha(outs)),"mvc-metatxid"
    else:
        digest,algorithm=dsha(raw),"sha256d"
    return {"coin":coin,"txid":digest[::-1].hex(),"version":version,"size":len(raw),
            "hex":raw.hex(),"vin":vin,"vout":vout,"locktime":int.from_bytes(lock,"little"),
            "txidAlgorithm":algorithm}

def reasons(tx,minimum):
    # Ordinary coinbase transactions are noise; unusually large ones are evidence.
    if any("coinbase" in v for v in tx["vin"]):
        return ["large-coinbase"] if tx["size"] >= 1024 * 1024 else []
    result=[]
    if tx["size"]>=minimum: result.append("transaction-size")
    scripts=[bytes.fromhex(v["scriptPubKey"]["hex"]) for v in tx["vout"]]
    if any(s.startswith((b"\x6a",b"\x00\x6a")) for s in scripts): result.append("data-output")
    scripts += [bytes.fromhex(v["scriptSig"]["hex"]) for v in tx["vin"]]
    if any(p.lower() in (b"metaid",b"metaid.io",b"ord",b"mvc",b"19hxigv4qybv3thpqvcueqyq1pzzvdoaut") for s in scripts for p in pushes(s)):
        result.append("protocol-marker-candidate")
    return result

def merkle(ids):
    layer=[bytes.fromhex(x)[::-1] for x in ids]
    if not layer: raise ValueError("Empty Merkle tree")
    while len(layer)>1:
        if len(layer)%2: layer.append(layer[-1])
        layer=[dsha(layer[i]+layer[i+1]) for i in range(0,len(layer),2)]
    return layer[0][::-1].hex()

