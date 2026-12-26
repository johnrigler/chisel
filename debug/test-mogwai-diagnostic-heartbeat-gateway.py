import subprocess
import asyncio,hashlib,json,os,shutil,socket,sys,tempfile,threading,time
from pathlib import Path
from unittest.mock import patch
from http.server import ThreadingHTTPServer
from urllib.request import Request,urlopen
from urllib.error import HTTPError
if len(sys.argv)!=2:raise SystemExit(2)
fp=Path(sys.argv[1]).resolve()
owner_root=Path.home()/".config"/"mogwai-webrtc-peer"
source=owner_root/"peer-signaling-v1"
heartbeat_source=owner_root/"peer-heartbeat-v5"
venv=owner_root/"runtime-1.18.0-msie-v0"/"venv"
sys.path[:0]=[str(fp),str(fp/"tests"),str(source/"tools")]
from fileproxy.server import make_handler
from fileproxy import mogwai_webrtc as gateway
import msie
from aiortc import RTCConfiguration,RTCPeerConnection,RTCSessionDescription
from test_mogwai_webrtc import LAUNCHER
async def main():
    clients=[msie.Ed25519PrivateKey.generate() for _ in range(3)]
    server=msie.Ed25519PrivateKey.generate()
    pub=lambda k:k.public_key().public_bytes_raw().hex()
    pin=lambda k:msie.fingerprint(pub(k))
    with tempfile.TemporaryDirectory() as t:
        home=Path(t);root=home/".config"/"mogwai-webrtc-peer"; root.mkdir(mode=0o700,parents=True)
        def put(name,data,mode=0o600):
            p=root/name
            for parent in reversed(p.parents):
                if root in (parent,*parent.parents):parent.mkdir(mode=0o700,exist_ok=True)
            p.write_bytes(data);p.chmod(mode)
        for p in ("tools/msie.py","native-ssh/server/webrtc-peer.py","native-ssh/server/crypto_identity.py","native-ssh/server/webrtc_signaling.py","native-ssh/server/webrtc-signaling-stdio.py"):
            put("peer-signaling-v1/"+p,(source/p).read_bytes())
        put("run-signed-hostname-peer",LAUNCHER,0o700)
        for path in gateway.DIAGNOSTICS_BLOBS:
            put("peer-heartbeat-v5/"+path,(heartbeat_source/path).read_bytes())
        put("peer-heartbeat-v5/ready.json",(heartbeat_source/"ready.json").read_bytes())
        put("peer-heartbeat-v5/run-signed-heartbeat-peer",(heartbeat_source/"run-signed-heartbeat-peer").read_bytes(),0o700)
        put("identity.key",server.private_bytes_raw())
        put("trusted-peers.json",json.dumps({f"test-device-{i}":pin(k) for i,k in enumerate(clients)}).encode())
        put("signaling-ready-v1.json",json.dumps({"schema":"mogwai-webrtc-signaling-v1","sourceRevision":gateway.SOURCE_REV,"publicKey":pub(server),"launcherSha256":gateway.LAUNCHER_SHA}).encode())
        runtime=root/"runtime-1.18.0-msie-v0";runtime.mkdir(mode=0o700);(runtime/"venv").symlink_to(venv)
        config=home/"config.json";config.write_text('{"roots":{}}')
        with patch("fileproxy.mogwai_webrtc.Path.home",return_value=home),patch("fileproxy.server.chisel.ALLOWED_SOURCE_ROOTS",[]),patch("aioice.ice.get_host_addresses",return_value=["127.0.0.1"]):
            # Force loopback in
            # the disposable child exactly as Mogwai's host integration test.
            real_popen=subprocess.Popen
            def loopback_spawn(args,**kw):
                assert args==[str(root/"peer-heartbeat-v5/run-signed-heartbeat-peer")]
                env={**kw["env"],"PYTHONPATH":str(root/"peer-heartbeat-v5/tools"),"MOGWAI_FIXED_SIGNAL":"hostname-v1"}
                source=root/"peer-heartbeat-v5/native-ssh/server/webrtc-signaling-stdio.py"
                kw["env"]=env
                return real_popen([sys.executable,"-c","import aioice.ice,runpy,sys,os;sys.path.insert(0,os.path.dirname(sys.argv[1]));aioice.ice.get_host_addresses=lambda *a,**k:['127.0.0.1'];sys.argv=[sys.argv[1]];runpy.run_path(sys.argv[0],run_name='__main__')",str(source)],**kw)
            gateway.subprocess.Popen=loopback_spawn
            http=ThreadingHTTPServer(("127.0.0.1",0),make_handler(config,None,local=True))
            thr=threading.Thread(target=http.serve_forever,daemon=True);thr.start()
            endpoint=f"http://127.0.0.1:{http.server_port}/v1/mogwai-remote/webrtc/"
            def send(path,data=None):
                req=Request(endpoint+path,data=data,headers={"Content-Type":"application/json"})
                with urlopen(req,timeout=25) as r:return json.load(r)
            async def open_client(client,paused=False):
                p=RTCPeerConnection(RTCConfiguration(iceServers=[]))
                ch=p.createDataChannel("mogwai-ssh-peer-v1")
                beats=[];times=[];session=None;hold=[paused];diag_results=[]
                @ch.on("open")
                def opened():
                    nonlocal session
                    session=msie.Session(client,"offerer",msie.sdp_fingerprint(p.localDescription.sdp),msie.sdp_fingerprint(p.remoteDescription.sdp),pin(server))
                    ch.send(json.dumps(session.identity()))
                @ch.on("message")
                def receive(raw):
                    m=json.loads(raw)
                    if m["type"]=="IDENTITY":ch.send(json.dumps(session.receive_identity(m)))
                    elif m["type"]=="CHALLENGE":ch.send(json.dumps(session.receive_challenge(m)))
                    elif m["type"]=="PROOF":
                        if session.receive_proof(m):ch.send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"heartbeat-live-diagnostic"}))
                    elif m["type"]=="diagnostic-ready":
                        event={"schema":"mogwai-ssh-peer-v1","type":"direct-diagnostic","sequence":1,
                               "attempt":pub(client)[:32],"pair":"d"*16,"role":"offerer" if paused else "answerer",
                               "event":"ice","state":"failed","counts":[1,0,0,0,1,1,0,0]}
                        ch.send(json.dumps(event))
                        ch.send(json.dumps({**event,"sequence":2,"raw":"192.0.2.1"}))
                        ch.send(json.dumps({**event,"sequence":3,"event":"stats","state":"none"}))
                    elif m["type"]=="diagnostic-result":
                        diag_results.append(m["stored"])
                    elif m["type"]=="heartbeat-result":
                        assert m["schema"]=="mogwai-ssh-peer-v1"
                        assert type(m["value"]) is int and 0<=m["value"]<1000000
                        assert type(m["generatedAt"]) is int
                        assert m["sequence"]==len(beats)+1
                        beats.append(m);times.append(time.monotonic())
                        if not hold[0]:ch.send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"heartbeat-ack","sequence":m["sequence"]}))
                await p.setLocalDescription(await p.createOffer())
                offer=json.dumps({"schema":"mogwai-ssh-peer-v1","type":"offer","sdp":p.localDescription.sdp})
                att=msie.attest(client,pub(server),gateway.OFFER,json.dumps({"issuedAt":int(time.time()),"offer":offer}))
                payload=json.dumps(att).encode()
                try:
                    answer=await asyncio.to_thread(send,"offer",payload)
                    assert msie.verify_attestation(answer,pub(client),gateway.ANSWER)
                    body=json.loads(answer["payload"]);assert body["requestId"]==att["id"]
                    sdp=json.loads(body["answer"]);await p.setRemoteDescription(RTCSessionDescription(sdp["sdp"],"answer"))
                    return p,beats,times,payload,ch,hold,diag_results
                except BaseException:
                    await p.close()
                    raise
            async def frames(beats,count):
                async with asyncio.timeout(22):
                    while len(beats)<count:await asyncio.sleep(.05)
            async def released(client):
                async with asyncio.timeout(6):
                    while pub(client) in gateway.DEVICE_LEASES:await asyncio.sleep(.05)
            async def rejected(client,expected):
                try:
                    other=await open_client(client)
                except HTTPError as exc:
                    assert exc.code==expected,exc.code
                else:
                    await other[0].close();raise AssertionError("unexpected peer accepted")
            active=[]
            try:
                identity=await asyncio.to_thread(send,"identity")
                assert identity["publicKey"]==pub(server) and msie.fingerprint(identity["publicKey"])==pin(server)
                # Launch two independent HTTP offers concurrently, not merely in series.
                a,b=await asyncio.gather(open_client(clients[0],True),open_client(clients[1]))
                active.extend([a,b])
                await asyncio.gather(frames(a[1],4),frames(b[1],4))
                # Simulate a frozen browser: the transport receives a bounded
                # backlog but does not run JS ACKs for longer than the old cutoff.
                await asyncio.sleep(5)
                assert len(a[1])==4 and len(b[1])>=5
                assert a[6]==b[6]==[True,False,True]
                diagdir=root/"direct-diagnostics-v1"
                assert diagdir.stat().st_mode&0o777==0o700
                files=list(diagdir.glob("device-*.json"));assert len(files)==2
                for file in files:
                    assert file.stat().st_mode&0o777==0o600
                    data=json.loads(file.read_text())
                    assert [x["sequence"] for x in data["events"]]==[1,3]
                    assert all(x["pair"]=="d"*16 and x["counts"]==[1,0,0,0,1,1,0,0] for x in data["events"])
                    assert "192.0.2.1" not in file.read_text()
                print(json.dumps({"stage":"authenticated-direct-diagnostics-on-both-live-server-peers","bothReportsStored":True,"rawFieldDenied":True,"privateModes":True,"serverHeartbeatContinued":True,"recordsPerDevice":2,"ownerEnrollmentChanged":False}))
                assert a[0].connectionState=="connected" and len(gateway.DEVICE_LEASES)==2
                a[5][0]=False
                for m in a[1]:
                    a[4].send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"heartbeat-ack","sequence":m["sequence"]}))
                await frames(a[1],5)
                assert a[2][4]-a[2][3]>=5
                assert max(a[2][0],b[2][0])<min(a[2][-1],b[2][-1])
                await rejected(clients[0],429)
                await rejected(clients[2],429)
                n=len(b[1])
                await a[0].close();await released(clients[0])
                assert pub(clients[1]) in gateway.DEVICE_LEASES
                await frames(b[1],n+1)
                try:await asyncio.to_thread(send,"offer",a[3]);raise AssertionError("replay accepted")
                except HTTPError as exc:assert exc.code==503
                c=await open_client(clients[2]);active.append(c)
                await asyncio.gather(frames(c[1],2),frames(b[1],n+3))
                await c[0].close();await released(clients[2])
                await b[0].close();await released(clients[1])
                assert not gateway.DEVICE_LEASES
                print(json.dumps({"stage":"diagnostic-live-peers-with-suspended-ack-resume","gracePreservedConnection":True,"outstandingReadingsCappedAtFour":True,"concurrent":True,"peerOneFrames":len(a[1]),"peerTwoFrames":len(b[1]),"thirdPeerAfterReleaseFrames":len(c[1]),"duplicateDeviceRejected":True,"thirdWhileFullRejected":True,"survivingPeerContinued":True,"replayRejected":True,"allLeasesReleased":True,"intervalSeconds":3,"ownerEnrollmentChanged":False}))
            finally:
                for x in active:await x[0].close()
                http.shutdown();http.server_close()
                gateway.subprocess.Popen=real_popen
asyncio.run(main())
