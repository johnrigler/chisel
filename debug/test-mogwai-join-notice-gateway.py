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
heartbeat_source=owner_root/"peer-heartbeat-v6"
venv=owner_root/"runtime-1.18.0-msie-v0"/"venv"
sys.path[:0]=[str(fp),str(fp/"tests"),str(source/"tools")]
from fileproxy.server import make_handler
from fileproxy import mogwai_webrtc as gateway, mogwai_rendezvous as rv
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
        for path in gateway.NOTICE_BLOBS:
            put("peer-heartbeat-v6/"+path,(heartbeat_source/path).read_bytes())
        put("peer-heartbeat-v6/ready.json",(heartbeat_source/"ready.json").read_bytes())
        put("peer-heartbeat-v6/run-signed-heartbeat-peer",(heartbeat_source/"run-signed-heartbeat-peer").read_bytes(),0o700)
        put("identity.key",server.private_bytes_raw())
        put("trusted-peers.json",json.dumps({f"test-device-{i}":pin(k) for i,k in enumerate(clients)}).encode())
        put("signaling-ready-v1.json",json.dumps({"schema":"mogwai-webrtc-signaling-v1","sourceRevision":gateway.SOURCE_REV,"publicKey":pub(server),"launcherSha256":gateway.LAUNCHER_SHA}).encode())
        runtime=root/"runtime-1.18.0-msie-v0";runtime.mkdir(mode=0o700);(runtime/"venv").symlink_to(venv)
        config=home/"config.json";config.write_text('{"roots":{}}')
        with patch("fileproxy.mogwai_webrtc.Path.home",return_value=home),patch("fileproxy.server.chisel.ALLOWED_SOURCE_ROOTS",[]),patch("aioice.ice.get_host_addresses",return_value=["127.0.0.1"]),patch.object(rv,"RENDEZVOUS",rv.Rendezvous()):
            # Force loopback in
            # the disposable child exactly as Mogwai's host integration test.
            real_popen=subprocess.Popen
            def loopback_spawn(args,**kw):
                assert args==[str(root/"peer-heartbeat-v6/run-signed-heartbeat-peer")]
                env={**kw["env"],"PYTHONPATH":str(root/"peer-heartbeat-v6/tools"),"MOGWAI_FIXED_SIGNAL":"hostname-v1"}
                source=root/"peer-heartbeat-v6/native-ssh/server/webrtc-signaling-stdio.py"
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
                        if session.receive_proof(m):ch.send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"heartbeat-live-diagnostic-notice"}))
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
                        assert set(m)=={"schema","type","sequence","value","generatedAt","pendingJoinUntil"}
                        assert m["pendingJoinUntil"] is None or (type(m["pendingJoinUntil"]) is int and m["generatedAt"]<m["pendingJoinUntil"]<=m["generatedAt"]+8)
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
                a,b=await asyncio.gather(open_client(clients[0]),open_client(clients[1]))
                active.extend([a,b])
                await asyncio.gather(frames(a[1],2),frames(b[1],2))
                assert a[1][-1]["pendingJoinUntil"] is None and b[1][-1]["pendingJoinUntil"] is None
                assert a[6]==b[6]==[True,False,True]
                import secrets
                joins=[secrets.token_hex(32),secrets.token_hex(32)]
                def envelope(i,op,join=None):
                    return msie.attest(clients[i],pub(server),rv.REQUEST,json.dumps({"op":op,"at":int(time.time()),"join":join or joins[i]}))
                async def request(i,op,join=None):
                    att=envelope(i,op,join)
                    signed=await asyncio.to_thread(send,"rendezvous",json.dumps(att).encode())
                    assert msie.verify_attestation(signed,pub(clients[i]),rv.REPLY)
                    return json.loads(signed["payload"])
                async def next_pair():
                    n=[len(a[1]),len(b[1])]
                    await asyncio.gather(frames(a[1],n[0]+1),frames(b[1],n[1]+1))
                assert (await request(0,"join"))["state"]=="waiting"
                await next_pair()
                assert a[1][-1]["pendingJoinUntil"] is None and b[1][-1]["pendingJoinUntil"] is not None
                path=root/"rendezvous-notice-v1.json"
                assert path.stat().st_mode&0o777==0o600
                data=json.loads(path.read_text())
                assert set(data)=={"schema","slot","expiresAt"} and data["schema"]=="mogwai-rendezvous-notice-v1"
                old=joins[0];joins[0]=secrets.token_hex(32)
                assert (await request(0,"join"))["state"]=="waiting"
                try:
                    await request(0,"leave",old)
                    raise AssertionError("stale leave accepted")
                except HTTPError as exc:assert exc.code==403
                await next_pair()
                assert a[1][-1]["pendingJoinUntil"] is None and b[1][-1]["pendingJoinUntil"] is not None
                assert (await request(1,"join"))["state"]=="paired"
                await next_pair()
                assert all(x[1][-1]["pendingJoinUntil"] is None for x in [a,b])
                await request(1,"leave")
                assert (await request(0,"poll"))["state"]=="waiting"
                await next_pair()
                assert b[1][-1]["pendingJoinUntil"] is not None
                # No new Join poll: notice expires independently of the random feed.
                await asyncio.sleep(9)
                await next_pair()
                assert all(x[1][-1]["pendingJoinUntil"] is None for x in [a,b])
                await request(0,"leave")
                for x in [a,b]:
                    assert x[0].connectionState=="connected"
                    await x[0].close()
                await asyncio.gather(released(clients[0]),released(clients[1]))
                assert not gateway.DEVICE_LEASES
                print(json.dumps({"stage":"peer-request-notices-on-two-authenticated-heartbeats","verified":True,"recipientOnly":True,"staleLeaveDenied":True,"clearOnPair":True,"expiryClears":True,"diagnosticsStillActive":True,"randomFeedContinued":True,"ownerEnrollmentChanged":False}))
            finally:
                for x in active:await x[0].close()
                http.shutdown();http.server_close()
                gateway.subprocess.Popen=real_popen
asyncio.run(main())
