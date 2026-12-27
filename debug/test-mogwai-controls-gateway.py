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
heartbeat_source=owner_root/"peer-heartbeat-v12"
venv=owner_root/"runtime-1.18.0-msie-v0"/"venv"
sys.path[:0]=[str(fp),str(fp/"tests"),str(source/"tools")]
from fileproxy.server import make_handler
from fileproxy import mogwai_webrtc as gateway
import msie
from aiortc import RTCConfiguration,RTCPeerConnection,RTCSessionDescription
from test_mogwai_webrtc import LAUNCHER
async def main():
    clients=[msie.Ed25519PrivateKey.generate() for _ in range(2)]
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
        for path in gateway.CONTROLS_BLOBS:
            put("peer-heartbeat-v12/"+path,(heartbeat_source/path).read_bytes())
        put("peer-heartbeat-v12/ready.json",(heartbeat_source/"ready.json").read_bytes())
        put("peer-heartbeat-v12/run-signed-heartbeat-peer",(heartbeat_source/"run-signed-heartbeat-peer").read_bytes(),0o700)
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
                assert args==[str(root/"peer-heartbeat-v12/run-signed-heartbeat-peer")]
                env={**kw["env"],"PYTHONPATH":str(root/"peer-heartbeat-v12/tools"),"MOGWAI_FIXED_SIGNAL":"hostname-v1"}
                source=root/"peer-heartbeat-v12/native-ssh/server/webrtc-signaling-stdio.py"
                kw["env"]=env
                return real_popen([sys.executable,"-c","import aioice.ice,runpy,sys,os;sys.path.insert(0,os.path.dirname(sys.argv[1]));aioice.ice.get_host_addresses=lambda *a,**k:['127.0.0.1'];sys.argv=[sys.argv[1]];runpy.run_path(sys.argv[0],run_name='__main__')",str(source)],**kw)
            gateway.subprocess.Popen=loopback_spawn
            http=ThreadingHTTPServer(("127.0.0.1",0),make_handler(config,None,local=True))
            thr=threading.Thread(target=http.serve_forever,daemon=True);thr.start()
            endpoint=f"http://127.0.0.1:{http.server_port}/v1/mogwai-remote/webrtc/"
            def send(path,data=None):
                req=Request(endpoint+path,data=data,headers={"Content-Type":"application/json"})
                with urlopen(req,timeout=25) as r:return json.load(r)
            async def open_client(client):
                p=RTCPeerConnection(RTCConfiguration(iceServers=[]))
                ch=p.createDataChannel("mogwai-ssh-peer-v1",protocol="mogwai-controls-v1")
                beats=[];times=[];states=asyncio.Queue();session=None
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
                        if session.receive_proof(m):ch.send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"heartbeat-live-video-open"}))
                    elif m["type"]=="cue-state":states.put_nowait(m)
                    elif m["type"]=="heartbeat-result":
                        assert m["schema"]=="mogwai-ssh-peer-v1"
                        assert type(m["value"]) is int and 0<=m["value"]<1000000
                        assert type(m["generatedAt"]) is int
                        assert m["sequence"]==len(beats)+1
                        beats.append(m);times.append(time.monotonic())
                        ch.send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"heartbeat-ack","sequence":m["sequence"]}))
                await p.setLocalDescription(await p.createOffer())
                offer=json.dumps({"schema":"mogwai-ssh-peer-v1","type":"offer","sdp":p.localDescription.sdp})
                att=msie.attest(client,pub(server),gateway.OFFER,json.dumps({"issuedAt":int(time.time()),"offer":offer}))
                payload=json.dumps(att).encode()
                try:
                    answer=await asyncio.to_thread(send,"offer",payload)
                    assert msie.verify_attestation(answer,pub(client),gateway.ANSWER)
                    body=json.loads(answer["payload"]);assert body["requestId"]==att["id"]
                    sdp=json.loads(body["answer"]);await p.setRemoteDescription(RTCSessionDescription(sdp["sdp"],"answer"))
                    return p,beats,times,payload,ch,states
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
                a,b=await asyncio.gather(open_client(clients[0]),open_client(clients[1]))
                active.extend([a,b])
                async def expect(x,paired,cue):
                    async with asyncio.timeout(7):
                        while True:
                            m=await x[5].get()
                            if m["paired"]==paired and m["cue"]==cue:
                                if not paired:assert m["mediaRole"]=="none" and m["playbackState"]=="unavailable" and m["playbackSequence"]==0
                                return
                await asyncio.gather(expect(a,True,"standby"),expect(b,True,"standby"))
                assert len(gateway.DEVICE_LEASES)==2
                started=time.monotonic()
                a[4].send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"cue-set","cue":"go"}))
                await asyncio.gather(expect(a,True,"go"),expect(b,True,"go"))
                elapsed=time.monotonic()-started
                b[4].send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"cue-set","cue":"standby"}))
                await asyncio.gather(expect(a,True,"standby"),expect(b,True,"standby"))
                async def expect_layout(x,layout,seq):
                    async with asyncio.timeout(7):
                        while True:
                            m=await x[5].get()
                            if m["paired"] and m["layout"]==layout and m["layoutSequence"]==seq:
                                assert m["cue"]=="standby"
                                return m["pairEpoch"]
                await asyncio.sleep(.3)
                started_layout=time.monotonic()
                a[4].send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"cue-layout","layout":"full"}))
                epochs=await asyncio.gather(expect_layout(a,"full",1),expect_layout(b,"full",1))
                assert epochs[0]==epochs[1]
                layout_elapsed=time.monotonic()-started_layout
                await asyncio.sleep(.3)
                b[4].send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"cue-layout","layout":"normal"}))
                await asyncio.gather(expect_layout(a,"normal",2),expect_layout(b,"normal",2))
                async def expect_media(x,predicate):
                    async with asyncio.timeout(7):
                        while True:
                            m=await x[5].get()
                            if predicate(m):return m
                def report(x,state,epoch):
                    x[4].send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"media-report","state":state,"epoch":epoch}))
                def command(x,command,epoch):
                    x[4].send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"media-command","command":command,"epoch":epoch}))
                # No host and no local player: controller selects first video.
                blank=await expect_media(b,lambda m:m["videoReady"] and m["mediaRole"]=="none")
                assert not blank["mediaReady"]
                first_started=time.monotonic()
                b[4].send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"video-request","epoch":blank["pairEpoch"][:32],"id":"ABCDEFGHIJK"}))
                host=await expect_media(a,lambda m:m["videoStatus"]=="pending" and m["mediaRole"]=="host")
                assert host["videoId"]=="ABCDEFGHIJK" and not host["mediaReady"]
                epoch=host["mediaEpoch"]
                ctl=await expect_media(b,lambda m:m["videoStatus"]=="pending")
                assert ctl["videoId"] is None and ctl["mediaRole"]=="controller"
                report(a,"ready",epoch)
                await expect_media(b,lambda m:m["mediaReady"])
                a[4].send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"video-result","epoch":epoch,"sequence":1,"status":"loaded"}))
                await expect_media(b,lambda m:m["videoStatus"]=="loaded")
                first_elapsed=time.monotonic()-first_started
                assert json.loads((root/"cue-video-open-v1.json").read_text())["id"] is None
                await asyncio.sleep(.15)
                report(a,"playing",epoch)
                await expect_media(b,lambda m:m["mediaReady"] and m["playbackState"]=="playing")
                start_media=time.monotonic()
                command(b,"pause",epoch)
                pending=await expect_media(a,lambda m:m["playbackSequence"]==1 and m["playbackCommand"]=="pause")
                assert pending["playbackState"]=="playing"
                report(a,"paused",epoch)
                await expect_media(b,lambda m:m["playbackState"]=="paused")
                media_elapsed=time.monotonic()-start_media
                await asyncio.sleep(.3)
                command(b,"play",epoch)
                pending=await expect_media(a,lambda m:m["playbackSequence"]==2 and m["playbackCommand"]=="play")
                assert pending["playbackState"]=="paused"
                report(a,"playing",epoch)
                await expect_media(b,lambda m:m["playbackState"]=="playing")
                await asyncio.sleep(.15)
                report(a,"paused",epoch)  # native local player change, not a remote command
                await expect_media(b,lambda m:m["playbackState"]=="paused")
                await expect_media(b,lambda m:m["videoReady"])
                started_video=time.monotonic()
                b[4].send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"video-request","epoch":epoch,"id":"abcdefghijk"}))
                selected=await expect_media(a,lambda m:m["videoStatus"]=="pending")
                assert selected["videoId"]=="abcdefghijk" and selected["videoSequence"]==2
                pending_video=await expect_media(b,lambda m:m["videoStatus"]=="pending")
                assert pending_video["videoId"] is None and pending_video["playbackState"]=="paused"
                report(a,"ready",epoch)
                a[4].send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"video-result","epoch":epoch,"sequence":2,"status":"loaded"}))
                await expect_media(b,lambda m:m["videoStatus"]=="loaded" and m["playbackState"]=="ready")
                video_elapsed=time.monotonic()-started_video
                private_video=json.loads((root/"cue-video-open-v1.json").read_text())
                assert private_video["id"] is None and private_video["status"]=="loaded"
                # The same authenticated channels must support both the new
                # controller and the existing video/Go/layout protocol.
                url="https://video.example.org/fixture.webm"
                b[4].send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"video-request","epoch":epoch,"id":url}))
                selected=await expect_media(a,lambda m:m["videoSequence"]==3 and m["videoStatus"]=="pending")
                assert selected["videoId"]==url
                a[4].send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"video-result","epoch":epoch,"sequence":3,"status":"loaded"}))
                await expect_media(b,lambda m:m["videoSequence"]==3 and m["videoStatus"]=="loaded")
                assert url not in (root/"cue-video-open-v1.json").read_text()
                key="7"*32
                def game(x,**message):
                    x[4].send(json.dumps(dict(schema="mogwai-ssh-peer-v1",type="lantern",pairEpoch=selected["pairEpoch"],message=dict(key=key,**message))))
                game(a,op="start",game="zork1")
                await expect_media(b,lambda m:m.get("lantern",{}).get("role")=="controller")
                game(b,op="press",sequence=1,action="move",command="nw")
                move=await expect_media(a,lambda m:m.get("lantern",{}).get("status")=="pending")
                assert move["lantern"]["input"]=={"action":"move","command":"nw"}
                game(a,op="ack",sequence=1,ok=True)
                done=await expect_media(b,lambda m:m.get("lantern",{}).get("status")=="ok")
                assert done["lantern"]["input"] is None
                assert "nw" not in (root/"cue-lantern-v1.json").read_text()
                game(a,op="stop")
                await expect_media(b,lambda m:m.get("lantern",{}).get("role")=="none")
                print(json.dumps({"stage":"paired-controls","gameTurnAcknowledged":True,"directVideoLinkDelivered":True,"ephemeral":True}))
                await rejected(clients[0],429)
                await rejected(msie.Ed25519PrivateKey.generate(),403)
                n=len(b[1]);await a[0].close();await released(clients[0])
                await expect(b,False,"standby")
                await frames(b[1],n+1)
                assert pub(clients[1]) in gateway.DEVICE_LEASES
                await b[0].close();await released(clients[1])
                assert not gateway.DEVICE_LEASES
                print(json.dumps({"stage":"voice-free-video-selection-real-http-two-independent-webrtc-peers","firstVideoWithoutHost":True,"firstVideoSeconds":round(first_elapsed,3),"videoIdOnlyToHost":True,"videoLoadedConfirmed":True,"videoIdClearedOnAck":True,"videoRoundTripSeconds":round(video_elapsed,3),"initialPlayingReflected":True,"pauseCommandNotOptimistic":True,"playCommandNotOptimistic":True,"nativePlayerStateReflected":True,"playbackSeconds":round(media_elapsed,3),"fullScreenMirrored":True,"normalViewMirrored":True,"layoutSeconds":round(layout_elapsed,3),"goMirrored":True,"standbyMirrored":True,"goSeconds":round(elapsed,3),"disconnectReset":True,"survivingPeerContinued":True,"duplicateDeviceRejected":True,"unknownDeviceRejected":True,"allLeasesReleased":True,"ownerEnrollmentChanged":False}))
            finally:
                for x in active:await x[0].close()
                http.shutdown();http.server_close()
                gateway.subprocess.Popen=real_popen
asyncio.run(main())
