#!/usr/bin/env python3
"""One bounded public PeerJS ICE service availability probe; no owner media or keys."""
import asyncio,json,logging
from aioice import Connection
from aioice.turn import create_turn_endpoint

logging.disable(logging.CRITICAL)
class ProbeProtocol(asyncio.DatagramProtocol):
    def __init__(self):
        self.closed=asyncio.Event()
    def connection_lost(self,exc):
        self.closed.set()

def classify(exc):
    code=getattr(getattr(exc,"response",None),"attributes",{}).get("ERROR-CODE")
    if isinstance(code,tuple) and type(code[0]) is int:return {"status":"stun-error","code":code[0]}
    if isinstance(exc,TimeoutError):return {"status":"timeout"}
    return {"status":"unavailable","error":type(exc).__name__}

async def turn_probe(host,transport):
    result={"service":host,"transport":transport,"role":"turn"}
    t=proto=None
    try:
        t,proto=await asyncio.wait_for(create_turn_endpoint(ProbeProtocol,(host,3478),"peerjs","peerjsp",
                    lifetime=60,transport=transport),timeout=8)
        result.update(status="allocated",relay=True)
    except Exception as exc:result.update(classify(exc))
    finally:
        if t:
            t.close()
            try:await asyncio.wait_for(proto.closed.wait(),timeout=3)
            except TimeoutError:result["cleanup"]="timeout"
            else:result["cleanup"]="closed"
    return result

async def stun_probe():
    c=Connection(ice_controlling=True,stun_server=("stun.l.google.com",19302),use_ipv6=False)
    result={"service":"stun.l.google.com","transport":"udp","role":"stun"}
    try:
        await asyncio.wait_for(c.gather_candidates(),timeout=8)
        result.update(status="gathered",srflx=sum(x.type=="srflx" for x in c.local_candidates))
    except Exception as exc:result.update(classify(exc))
    finally:
        try:await asyncio.wait_for(c.close(),timeout=3)
        except Exception:pass
    return result

async def main():
    rows=await asyncio.gather(stun_probe(),*(turn_probe(h,t) for h in ("eu-0.turn.peerjs.com","us-0.turn.peerjs.com") for t in ("udp","tcp")))
    print(json.dumps({"schema":"mogwai-peerjs-ice-probe-v1","scope":"rigler-host-public-ice-service-reachability","results":rows,"devicePathVerified":False,"ownerDataRead":False,"configChanged":False},sort_keys=True))
if __name__=="__main__":asyncio.run(main())
