"""Candidate-only 2024 EVM portal reconciliation; reads supplied bytes, never writes."""
import copy
import json
import re

LEGACY=re.compile(r"transactions/evm/([1-9][0-9]*)/(0|[1-9][0-9]*)/([1-9][0-9]*)/([0-9a-f]{64})\.json")

def unique_json(raw):
    def pairs(values):
        out={}
        for k,v in values:
            if k in out: raise ValueError("duplicate JSON key")
            out[k]=v
        return out
    if not isinstance(raw,bytes) or not 0<len(raw)<=2**20:
        raise ValueError("missing/oversize capture")
    return json.loads(raw,object_pairs_hook=pairs)

def agree(value, expected):
    return type(value) in (int,str) and str(value)==str(expected)

def reconcile_2024(doc, read_legacy, read_staged):
    result=copy.deepcopy(doc)
    rows=result if isinstance(result,list) else result["transactions"]
    seen=set()
    for row in rows:
        old=row["rawPath"]
        m=LEGACY.fullmatch(old)
        if not m or row["coin"]!="evm": raise ValueError("unexpected legacy identity")
        chain,part,height,txid=m.groups()
        if (chain,txid) in seen or int(part)!=int(height)//1000 or row["txid"]!=txid:
            raise ValueError("duplicate or inconsistent identity")
        seen.add((chain,txid))
        new=old.removeprefix("transactions/")
        old_bytes=read_legacy("data/"+old)
        if old_bytes!=read_staged(new): raise ValueError("custody bytes differ")
        raw=unique_json(old_bytes)
        capture=raw["tx"]
        if (raw["coin"]!="evm" or raw["txid"]!=txid or raw["hash"] not in (txid,"0x"+txid) or capture["hash"] not in (txid,"0x"+txid) or raw["summary"]["txid"]!=txid or
                not agree(raw["chainId"],chain) or not agree(capture["blockNumber"],height) or
                not agree(raw["summary"]["blockHeight"],height)):
            raise ValueError("capture identity disagrees with exact path")
        summary=row["summary"]
        if summary["coin"]!="evm" or summary["txid"]!=txid:
            raise ValueError("portal summary identity mismatch")
        for obj in (row,summary):
            for key,expected in (("chainId",chain),("blockHeight",height)):
                if key in obj and not agree(obj[key],expected): raise ValueError("catalog identity mismatch")
                obj[key]=int(expected)
        row.update(rawPath=new,archivePathBase="root",archiveYear=2024)
    return result

