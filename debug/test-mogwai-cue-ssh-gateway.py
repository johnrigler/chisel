#!/usr/bin/env python3
"""Disposable signed request -> real fixed SSH -> real PeerJS text/ack."""
import asyncio,json,secrets,sys,time
from pathlib import Path
from unittest.mock import patch
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
fp=Path(sys.argv[1]);root=Path.home()/".config/mogwai-webrtc-peer";cli=root/"cue-cli-v1"
sys.path[0:0]=[str(fp),str(cli),str(cli/"overlay")]
from fileproxy.core import load_config
from fileproxy.server import chisel
from fileproxy import mogwai_cue_probe as cue
from python_peer import PeerJSClient
from cue_probe import PROBE,ACK
async def main():
    config=load_config();roots=chisel.ALLOWED_SOURCE_ROOTS
    stage_root,_=cue.msie.stage(config,roots)
    if stage_root!=root or not cue.available(config,roots):raise ValueError("private cue stage unavailable")
    msie=cue.msie.verifier(root)
    device=Ed25519PrivateKey.generate();server=Ed25519PrivateKey.generate()
    server_pub=server.public_key().public_bytes_raw().hex()
    client_pub=device.public_key().public_bytes_raw().hex()
    target=secrets.token_hex(16)
    receiver=PeerJSClient(target)
    async def reply(conn,text):
        if text==PROBE:await conn.send(ACK)
    receiver.on_message=reply
    try:
        await receiver.start()
        raw=json.dumps(msie.attest(device,server_pub,cue.CONTEXT,json.dumps({"issuedAt":int(time.time()),"sessionId":target},separators=(",",":")))).encode()
        # Disposable identity authorization exists only within this test
        # process. Actual owner enrollments and private keys are untouched.
        with patch.object(cue.msie,"stage",return_value=(root,server_pub)),patch.object(cue,"enrolled_owner_pins",return_value=[msie.fingerprint(client_pub)]):
            result=await asyncio.wait_for(asyncio.to_thread(cue.probe,config,raw,roots),55)
            if result!={"schema":"mogwai.cue.probe.result.v1","phase":"acknowledgment","transport":"ssh","signaling":True,"channelOpen":True,"textSent":True,"ackReceived":True}:raise ValueError("SSH probe failed")
            try:await asyncio.to_thread(cue.probe,config,raw,roots)
            except cue.msie.Denied:pass
            else:raise ValueError("replay allowed")
        print(json.dumps({"schema":"mogwai-cue-ssh-integration-v1","signed":True,"ssh":True,"channelOpen":True,"textAcknowledged":True,"replayRejected":True,"ownerEnrollmentChanged":False}))
    finally:
        await receiver.close()
try:asyncio.run(main())
except Exception as exc:
    print(json.dumps({"schema":"mogwai-cue-ssh-integration-v1","ok":False,"error":type(exc).__name__}))
    sys.exit(1)
