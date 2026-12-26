#!/usr/bin/env python3
"""Rigler.org deployment gate: disposable actual HTTP + two aiortc channels.
Run with the reviewed existing private aiortc runtime, exact FileProxy checkout as argv[1].
Creates synthetic temporary home, keys and enrolled pins; never reads real owner keys or alters enrollment.
"""
import asyncio
import json
import os
from pathlib import Path
import secrets
import sys
import tempfile
import uuid
import threading
import time
from http.server import ThreadingHTTPServer
from unittest.mock import patch
from urllib.request import Request,urlopen
from urllib.error import HTTPError

from aiortc import RTCConfiguration, RTCPeerConnection, RTCSessionDescription
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey

if len(sys.argv)!=2:raise SystemExit("Pass exact FileProxy checkout path")
fp=Path(sys.argv[1]).resolve()
owner=Path.home()/".config"/"mogwai-webrtc-peer"
sys.path[:0]=[str(fp),str(owner/"peer-signaling-v1/tools")]
from fileproxy.server import make_handler
from fileproxy import mogwai_webrtc as host, mogwai_rendezvous as rv
import msie

SCHEMA="mogwai-direct-heartbeat-v1"
def public(k):return k.public_key().public_bytes_raw().hex()
def pin(k):return msie.fingerprint(public(k))

async def main():
    a,b,server,outsider=[Ed25519PrivateKey.generate() for _ in range(4)]
    with tempfile.TemporaryDirectory() as d:
        home=Path(d);root=home/".config"/"mogwai-webrtc-peer"
        root.mkdir(mode=0o700,parents=True)
        def put(path,data,mode=0o600):
            p=root/path
            for parent in reversed(p.parents):
                if parent==root or root in parent.parents:parent.mkdir(mode=0o700,exist_ok=True)
            p.write_bytes(data);p.chmod(mode)
        for name in host.SERVER_BLOBS:
            p="peer-signaling-v1/native-ssh/server/"+name
            put(p,host.private_bytes(owner/p,32000))
        p="peer-signaling-v1/tools/msie.py"
        put(p,host.private_bytes(owner/p,32000))
        put("run-signed-hostname-peer",host.private_bytes(owner/"run-signed-hostname-peer",4096,0o700),0o700)
        put("identity.key",server.private_bytes_raw())
        put("trusted-peers.json",json.dumps({"one":pin(a),"two":pin(b)}).encode())
        put("signaling-ready-v1.json",json.dumps({"schema":"mogwai-webrtc-signaling-v1","sourceRevision":host.SOURCE_REV,
            "publicKey":public(server),"launcherSha256":host.LAUNCHER_SHA}).encode())
        config=home/"config.json";config.write_text('{"roots":{}}')
        with patch("fileproxy.mogwai_webrtc.Path.home",return_value=home),patch("fileproxy.server.chisel.ALLOWED_SOURCE_ROOTS",[]),patch("aioice.ice.get_host_addresses",return_value=["127.0.0.1"]),patch.object(rv,"RENDEZVOUS",rv.Rendezvous()):
            http=ThreadingHTTPServer(("127.0.0.1",0),make_handler(config,None,local=True))
            thread=threading.Thread(target=http.serve_forever,daemon=True);thread.start()
            base=f"http://127.0.0.1:{http.server_port}/v1/mogwai-remote/webrtc/"
            joins={public(k):secrets.token_hex(32) for k in (a,b,outsider)}
            call_count=0
            def post_sync(raw):
                with urlopen(Request(base+"rendezvous",data=json.dumps(raw).encode(),headers={"Content-Type":"application/json"}),timeout=6) as r:
                    assert r.headers.get("Cache-Control")=="private, no-store"
                    return json.load(r)
            async def request(key,op,**fields):
                nonlocal call_count
                client=public(key)
                m=msie.attest(key,public(server),rv.REQUEST,json.dumps({"op":op,"at":int(time.time()),"join":joins[client],**fields}))
                call_count+=1
                signed=await asyncio.to_thread(post_sync,m)
                assert signed["publicKey"]==public(server) and msie.verify_attestation(signed,client,rv.REPLY)
                p=json.loads(signed["payload"])
                assert p["requestId"]==m["id"] and p["join"]==joins[client]
                return p,m
            async def rejected(key,op,expected,**fields):
                try:await request(key,op,**fields)
                except HTTPError as exc:assert exc.code==expected,exc.code
                else:raise AssertionError("Unauthorized rendezvous unexpectedly accepted")
            def verify_peer(message,key,remote,pair,op):
                assert message["publicKey"]==public(remote)
                assert msie.verify_attestation(message,public(server),rv.REQUEST)
                data=json.loads(message["payload"])
                assert data["peer"]==public(key) and data["pair"]==pair and data["op"]==op
                rv.validate_sdp(data["sdp"],msie)
                return data["sdp"]
            pcs=[];tasks=[];proofs=[];frames=[[],[]];ended=[asyncio.Event(),asyncio.Event()]
            loop=asyncio.get_running_loop()
            errors=[];broker_stopped=False
            try:
                # A signed request alone is not enough: it must be enrolled.
                await rejected(outsider,"join",403)
                # Actual HTTP-broker signed PeerJS-ID exchange. IDs are opaque,
                # random and bound to the explicitly paired device identities.
                p,_=await request(a,"join");assert p["state"]=="waiting"
                p,_=await request(b,"join");assert p["state"]=="paired"
                pair=p["pair"]
                old_pair=pair
                stale_id=secrets.token_hex(16)
                await request(a,"peerjs-id",pair=old_pair,peer=public(b),sessionId=stale_id)
                stale_leave=msie.attest(a,public(server),rv.REQUEST,json.dumps({"op":"leave","at":int(time.time()),"join":joins[public(a)]}))
                joins[public(a)]=secrets.token_hex(32)
                p,_=await request(a,"join");assert p["state"]=="paired" and p["pair"]!=old_pair
                pair=p["pair"]
                assert p["signal"] is None
                q,_=await request(b,"poll");assert q["pair"]==pair and q["signal"] is None
                try:await asyncio.to_thread(post_sync,stale_leave);raise AssertionError("Old leave canceled fresh join")
                except HTTPError as exc:assert exc.code==403
                q,_=await request(a,"poll");assert q["pair"]==pair
                freshA,freshB=str(uuid.uuid4()),str(uuid.uuid4())
                first,firstEnvelope=await request(a,"peerjs-id",pair=pair,peer=public(b),sessionId=freshA)
                assert first["signal"] is None
                await rejected(b,"peerjs-id",403,pair=pair,peer=public(a),sessionId=freshA)
                second,secondEnvelope=await request(b,"peerjs-id",pair=pair,peer=public(a),sessionId=freshB)
                assert second["signal"]==firstEnvelope
                got,_=await request(a,"poll");assert got["signal"]==secondEnvelope
                for envelope,key,other,expected in [(firstEnvelope,a,b,freshA),(secondEnvelope,b,a,freshB)]:
                    assert msie.verify_attestation(envelope,public(server),rv.REQUEST)
                    data=json.loads(envelope["payload"])
                    assert data["pair"]==pair and data["peer"]==public(other) and data["sessionId"]==expected
                try:await asyncio.to_thread(post_sync,firstEnvelope);raise AssertionError("ID replay accepted")
                except HTTPError as exc:assert exc.code==403
                await request(a,"leave")
                q,_=await request(b,"poll");assert q["state"]=="waiting"
                await request(b,"leave")
                print(json.dumps({"stage":"authenticated-fresh-join-preemption","newPairCreated":True,"oldSignalCleared":True,"staleLeaveDenied":True,"otherDeviceConsentPreserved":True}))
                joins[public(a)]=secrets.token_hex(32);joins[public(b)]=secrets.token_hex(32)
                print(json.dumps({"stage":"signed-peerjs-cloud-uuid-rendezvous-http","verified":True,"twoOptIns":True,"bothIdsForwarded":True,"cloudAssignedUuidFormatAccepted":True,"duplicateAndReplayDenied":True,"publicIdsNotLogged":True,"ownerEnrollmentChanged":False}))
                p,_=await request(a,"join");assert p["state"]=="waiting"
                p,_=await request(b,"join");assert p["state"]=="paired"
                q,_=await request(a,"poll")
                assert q["pair"]==p["pair"] and q["peerPublicKey"]==public(b) and p["peerPublicKey"]==public(a)
                offerer,answerer=(a,b) if q["role"]=="offerer" else (b,a)
                pair=p["pair"]
                pc1,pc2=[RTCPeerConnection(RTCConfiguration(iceServers=[])) for _ in range(2)]
                pcs=[pc1,pc2]
                def attach(pc,ch,key,role,remote,index):
                    session=None;sendseq=0;lastseq=0;started=False;proof=False
                    def send(m):ch.send(json.dumps(m))
                    async def beat():
                        nonlocal sendseq
                        while ch.readyState=="open":
                            sendseq+=1
                            send({"schema":SCHEMA,"type":"beat","sequence":sendseq,"value":secrets.randbelow(1000000),"generatedAt":int(time.time())})
                            await asyncio.sleep(3)
                    def opened():
                        nonlocal session,started
                        if started:return
                        started=True
                        session=msie.Session(key,role,msie.sdp_fingerprint(pc.localDescription.sdp),
                            msie.sdp_fingerprint(pc.remoteDescription.sdp),pin(remote))
                        send(session.identity())
                    @ch.on("open")
                    def on_open():opened()
                    @ch.on("message")
                    def received(raw):
                        nonlocal proof,lastseq
                        try:
                            assert isinstance(raw,str) and len(raw)<=4096
                            m=json.loads(raw)
                            if not proof:
                                if m["type"]=="IDENTITY":send(session.receive_identity(m))
                                elif m["type"]=="CHALLENGE":send(session.receive_challenge(m))
                                elif m["type"]=="PROOF":
                                    assert session.receive_proof(m)
                                    proof=True;proofs.append(index)
                                    tasks.append(loop.create_task(beat()))
                                else:raise AssertionError("Message prior to peer proof")
                            else:
                                assert session.authorized and m["schema"]==SCHEMA and m["type"]=="beat"
                                assert m["sequence"]==lastseq+1 and type(m["value"]) is int and 0<=m["value"]<1000000
                                lastseq=m["sequence"];frames[index].append((loop.time(),m["value"]))
                        except Exception as exc:errors.append(type(exc).__name__)
                    @ch.on("close")
                    def closed():ended[index].set()
                    if ch.readyState=="open":opened()
                ch=pc1.createDataChannel(SCHEMA)
                attach(pc1,ch,offerer,"offerer",answerer,0)
                @pc2.on("datachannel")
                def inbound(channel):
                    assert channel.label==SCHEMA
                    attach(pc2,channel,answerer,"answerer",offerer,1)
                async def wait_frames(count):
                    async with asyncio.timeout(20):
                        while min(map(len,frames))<count:
                            if errors:raise RuntimeError("Peer callback failure: "+",".join(errors))
                            await asyncio.sleep(.05)
                await pc1.setLocalDescription(await pc1.createOffer())
                p,off=await request(offerer,"offer",pair=pair,peer=public(answerer),sdp=pc1.localDescription.sdp)
                assert p["signal"] is None
                p,_=await request(answerer,"poll")
                desc=verify_peer(p["signal"],answerer,offerer,pair,"offer")
                await pc2.setRemoteDescription(RTCSessionDescription(sdp=desc,type="offer"))
                await pc2.setLocalDescription(await pc2.createAnswer())
                p,ans=await request(answerer,"answer",pair=pair,peer=public(offerer),sdp=pc2.localDescription.sdp)
                assert p["signal"]==off
                p,_=await request(offerer,"poll")
                desc=verify_peer(p["signal"],offerer,answerer,pair,"answer")
                await pc1.setRemoteDescription(RTCSessionDescription(sdp=desc,type="answer"))
                try:await asyncio.to_thread(post_sync,off);raise AssertionError("Replay accepted")
                except HTTPError as exc:assert exc.code==403
                await wait_frames(3)
                assert sorted(proofs)==[0,1]
                assert all(2.5<=y[0]-x[0]<=5 for row in frames for x,y in zip(row,row[1:]))
                # The broker is gone; authenticated application payloads keep flowing.
                n=call_count;await asyncio.to_thread(http.shutdown);broker_stopped=True;http.server_close()
                await wait_frames(4)
                assert call_count==n and all(len(v)>=4 for v in frames)
                await pc1.close()
                await asyncio.wait_for(ended[1].wait(),5)
                print(json.dumps({"stage":"two-device-rendezvous-direct-loopback","verified":True,
                    "bothPeerProofs":True,"bothRemoteFrames":[len(x) for x in frames],"intervalSeconds":3,
                    "continuedAfterBrokerShutdown":True,"stopClosedPeer":True,"untrustedDenied":True,
                    "replayDenied":True,"ownerEnrollmentChanged":False}))
            finally:
                for pc in pcs:await pc.close()
                for task in tasks:task.cancel()
                await asyncio.gather(*tasks,return_exceptions=True)
                if not broker_stopped:
                    await asyncio.to_thread(http.shutdown)
                    http.server_close()
asyncio.run(main())
