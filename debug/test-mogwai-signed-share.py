"""Disposable signed share/status HTTP check, never the production private inbox."""
import hashlib,json,sys,tempfile,threading,time
from pathlib import Path
from unittest.mock import patch
from http.server import ThreadingHTTPServer
from urllib.request import Request,urlopen
from urllib.error import HTTPError
if len(sys.argv)!=2:raise SystemExit(2)
fp=Path(sys.argv[1]).resolve()
sys.path[:0]=[str(fp),str(fp/"tests")]
from fileproxy import mogwai_webrtc as gateway
from fileproxy.mogwai_share_identity import CONTEXTS
from fileproxy.server import make_handler
from test_mogwai_webrtc import LAUNCHER
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
# Read only the reviewed public implementation, not credentials.
# At deployment this is the existing pinned stage.
source=Path.home()/".config/mogwai-webrtc-peer/peer-signaling-v1/tools/msie.py"
data=source.read_bytes()
assert gateway.blob(data)==gateway.MSIE_BLOB
with tempfile.TemporaryDirectory() as t:
    home=Path(t);root=home/".config/mogwai-webrtc-peer";root.mkdir(mode=0o700,parents=True)
    private=home/"spool";private.mkdir(mode=0o700)
    def put(name,b,mode=0o600):
        p=root/name
        for parent in reversed(p.parents):
            if root in (parent,*parent.parents):parent.mkdir(mode=0o700,exist_ok=True)
        p.write_bytes(b);p.chmod(mode)
    put("peer-signaling-v1/tools/msie.py",data)
    put("run-signed-hostname-peer",LAUNCHER,0o700)
    msie=gateway.verifier(root)
    client,phone,host,stranger=[Ed25519PrivateKey.generate() for _ in range(4)]
    pub=lambda key:key.public_key().public_bytes_raw().hex()
    pin=lambda key:msie.fingerprint(pub(key))
    put("trusted-peers.json",json.dumps({"chromebook":pin(client),"phone":pin(phone),"other":pin(stranger)}).encode())
    put("signaling-ready-v1.json",json.dumps({"schema":"mogwai-webrtc-signaling-v1","sourceRevision":gateway.SOURCE_REV,"publicKey":pub(host),"launcherSha256":gateway.LAUNCHER_SHA}).encode())
    config=home/"config.json";config.write_text('{"roots":{}}')
    with patch("fileproxy.mogwai_webrtc.Path.home",return_value=home),patch("fileproxy.mogwai_share_inbox.private_directory",return_value=private),patch("fileproxy.server.chisel.ALLOWED_SOURCE_ROOTS",[]):
        http=ThreadingHTTPServer(("127.0.0.1",0),make_handler(config,None,local=True))
        th=threading.Thread(target=http.serve_forever,daemon=True);th.start()
        base=f"http://127.0.0.1:{http.server_port}/v1/mogwai-share"
        def sign(body,op="submit",key=client,issued=None):
            return "MSIE "+json.dumps(msie.attest(key,pub(host),CONTEXTS[op],
                json.dumps({"issuedAt":int(time.time()) if issued is None else issued,"sha256":hashlib.sha256(body).hexdigest()})),separators=(",",":"))
        def post(body,auth,path=""):
            req=Request(base+path,data=body,headers={"Content-Type":"application/json","Authorization":auth})
            try:
                with urlopen(req,timeout=5) as r:return r.status,json.load(r)
            except HTTPError as e:return e.code,json.load(e)
        receipt={"schema":"mogwai-share-v1","id":"12345678-1234-4321-8abc-0123456789ab","receivedAt":"2026-12-25T00:00:00.000Z","fields":{"text":"isolated test 世界"}}
        raw=json.dumps(receipt,ensure_ascii=False).encode()
        try:
            header=sign(raw)
            code,queued=post(raw,header);assert code==202
            assert post(raw,header)[0]==200
            assert post(raw,sign(raw,key=phone))[0]==200
            status=json.dumps({"id":receipt["id"],"receiptProof":queued["receiptProof"]}).encode()
            assert post(status,sign(status,"status"),"/status")== (200,{"ok":True,"status":"queued"})
            for invalid in (sign(raw,key=stranger),sign(b"wrong"),sign(raw,issued=int(time.time())-61),"MSIE {}"):
                assert post(raw,invalid)[0]==403
            assert post(status,sign(status,"submit"),"/status")[0]==403
            assert len(list((private/"mogwai-share-inbox").glob("*.json")))==1
            print(json.dumps({"stage":"disposable-signed-share-and-status","verified":True,"ownerDevices":2,"idempotent":True,"wrongScopeAndBodyRejected":True,"productionInboxWritten":False}))
        finally:
            http.shutdown();http.server_close()
