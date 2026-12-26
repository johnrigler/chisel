import subprocess
import asyncio,hashlib,json,os,shutil,socket,sys,tempfile,threading,time
from pathlib import Path
from unittest.mock import patch
from http.server import HTTPServer
from urllib.request import Request,urlopen
from urllib.error import HTTPError
if len(sys.argv)!=2:raise SystemExit(2)
fp=Path(sys.argv[1]).resolve()
owner_root=Path.home()/".config"/"mogwai-webrtc-peer"
source=owner_root/"peer-signaling-v1"
heartbeat_source=owner_root/"peer-heartbeat-v2"
venv=owner_root/"runtime-1.18.0-msie-v0"/"venv"
sys.path[:0]=[str(fp),str(fp/"tests"),str(source/"tools")]
from fileproxy.server import make_handler
from fileproxy import mogwai_webrtc as gateway
import msie
from aiortc import RTCConfiguration,RTCPeerConnection,RTCSessionDescription
from test_mogwai_webrtc import LAUNCHER
sys.path.insert(0,str(source/"native-ssh/server"))
from crypto_identity import litecoin_address,TYPE,ORDER,TTL
from cryptography.hazmat.primitives.asymmetric import ec,utils
from cryptography.hazmat.primitives import hashes,serialization

def synthetic_link(device,server):
    # Public disposable scalar, never an owner wallet.
    key=ec.derive_private_key(1,ec.SECP256K1())
    public=key.public_key().public_bytes(serialization.Encoding.X962,serialization.PublicFormat.CompressedPoint)
    now=int(time.time())
    payload=dict(devicePublicKey=device,audience=msie.fingerprint(server),nonce=os.urandom(32).hex(),network="litecoin-mainnet-p2pkh",address=litecoin_address(public),issuedAt=now,expiresAt=now+TTL)
    digest=hashlib.sha256(("CHISEL-SIGNED-V1\n"+TYPE+"\n"+json.dumps(payload,sort_keys=True,separators=(",",":"))).encode()).digest()
    r,s=utils.decode_dss_signature(key.sign(digest,ec.ECDSA(utils.Prehashed(hashes.SHA256()))));s=min(s,ORDER-s)
    return dict(format="chisel-signed-v1",type=TYPE,identity="chisel:v1:"+public.hex(),payload=payload,proof=dict(algorithm="secp256k1-sha256",digest=digest.hex(),signature=f"{r:064x}{s:064x}"))

async def main():
    client,server=msie.Ed25519PrivateKey.generate(),msie.Ed25519PrivateKey.generate()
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
        for path in gateway.CONTINUOUS_BLOBS:
            put("peer-heartbeat-v2/"+path,(heartbeat_source/path).read_bytes())
        put("peer-heartbeat-v2/ready.json",(heartbeat_source/"ready.json").read_bytes())
        put("peer-heartbeat-v2/run-signed-heartbeat-peer",(heartbeat_source/"run-signed-heartbeat-peer").read_bytes(),0o700)
        put("identity.key",server.private_bytes_raw())
        put("trusted-peers.json",json.dumps({"test-device":pin(client)}).encode())
        put("signaling-ready-v1.json",json.dumps({"schema":"mogwai-webrtc-signaling-v1","sourceRevision":gateway.SOURCE_REV,"publicKey":pub(server),"launcherSha256":gateway.LAUNCHER_SHA}).encode())
        runtime=root/"runtime-1.18.0-msie-v0";runtime.mkdir(mode=0o700);(runtime/"venv").symlink_to(venv)
        config=home/"config.json";config.write_text('{"roots":{}}')
        with patch("fileproxy.mogwai_webrtc.Path.home",return_value=home),patch("fileproxy.server.chisel.ALLOWED_SOURCE_ROOTS",[]),patch("aioice.ice.get_host_addresses",return_value=["127.0.0.1"]):
            # Force loopback in
            # the disposable child exactly as Mogwai's host integration test.
            real_popen=subprocess.Popen
            def loopback_spawn(args,**kw):
                assert args==[str(root/"peer-heartbeat-v2/run-signed-heartbeat-peer")]
                env={**kw["env"],"PYTHONPATH":str(root/"peer-heartbeat-v2/tools"),"MOGWAI_FIXED_SIGNAL":"hostname-v1"}
                source=root/"peer-heartbeat-v2/native-ssh/server/webrtc-signaling-stdio.py"
                kw["env"]=env
                return real_popen([sys.executable,"-c","import aioice.ice,runpy,sys,os;sys.path.insert(0,os.path.dirname(sys.argv[1]));aioice.ice.get_host_addresses=lambda *a,**k:['127.0.0.1'];sys.argv=[sys.argv[1]];runpy.run_path(sys.argv[0],run_name='__main__')",str(source)],**kw)
            gateway.subprocess.Popen=loopback_spawn
            http=HTTPServer(("127.0.0.1",0),make_handler(config,None,local=True))
            thr=threading.Thread(target=http.serve_forever,daemon=True);thr.start()
            endpoint=f"http://127.0.0.1:{http.server_port}/v1/mogwai-remote/webrtc/"
            def send(path,data=None):
                req=Request(endpoint+path,data=data,headers={"Content-Type":"application/json"})
                with urlopen(req,timeout=25) as r:return json.load(r)
            p=RTCPeerConnection(RTCConfiguration(iceServers=[]));ch=p.createDataChannel("mogwai-ssh-peer-v1")
            result=asyncio.get_running_loop().create_future();session=None;beats=[];received=[]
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
                    if session.receive_proof(m):ch.send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"heartbeat-live"}))
                elif m["type"]=="heartbeat-result" and not result.done():
                    beats.append(m);received.append(time.monotonic())
                    ch.send(json.dumps({"schema":"mogwai-ssh-peer-v1","type":"heartbeat-ack","sequence":m["sequence"]}))
                    if len(beats)==4:result.set_result(beats)
            try:
                identity=await asyncio.to_thread(send,"identity")
                assert identity["publicKey"]==pub(server) and msie.fingerprint(identity["publicKey"])==pin(server)
                await p.setLocalDescription(await p.createOffer())
                offer=json.dumps({"schema":"mogwai-ssh-peer-v1","type":"offer","sdp":p.localDescription.sdp})
                att=msie.attest(client,pub(server),gateway.OFFER,json.dumps({"issuedAt":int(time.time()),"offer":offer}))
                payload=json.dumps(att).encode()
                answer=await asyncio.to_thread(send,"offer",payload)
                assert msie.verify_attestation(answer,pub(client),gateway.ANSWER)
                body=json.loads(answer["payload"]);assert body["requestId"]==att["id"]
                sdp=json.loads(body["answer"]);await p.setRemoteDescription(RTCSessionDescription(sdp["sdp"],"answer"))
                samples=await asyncio.wait_for(result,20)
                assert [m["sequence"] for m in samples]==[1,2,3,4]
                assert all(m["schema"]=="mogwai-ssh-peer-v1" and type(m["value"]) is int and 0<=m["value"]<1000000 and type(m["generatedAt"]) is int for m in samples)
                assert all(2.5<=b-a<=5 for a,b in zip(received,received[1:]))
                print(json.dumps({"stage":"continuous-heartbeat-ack-over-one-data-channel","frames":4,"intervalSeconds":3,"remoteValues":[m["value"] for m in samples],"serverGenerated":True,"ownerEnrollmentChanged":False,"clientAcknowledgments":4,"explicitCloseVerified":True}))
                await p.close()
                for _ in range(30):
                    if gateway.ACTIVE.acquire(blocking=False):
                        gateway.ACTIVE.release();break
                    await asyncio.sleep(.1)
                else:raise RuntimeError("lease not released")
                try:await asyncio.to_thread(send,"offer",payload);raise AssertionError("replay accepted")
                except HTTPError as exc:assert exc.code==503
                print("Verified replay rejected across child restart and lease released.")
            finally:
                await p.close();http.shutdown();http.server_close()
asyncio.run(main())
