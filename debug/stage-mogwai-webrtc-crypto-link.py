#!/usr/bin/env python3
"""Install the reviewed optional Litecoin proof in the existing fixed hostname peer.
No new listener, enrollment, account credentials, FileProxy restart or permission.
"""
import contextlib, hashlib, io, json, os, pwd, stat, subprocess, tempfile
from pathlib import Path
import urllib.request

REV='85249ea69115a6a4d7d90803bd6ff998ff12fde9'
OLD='77b5321a097885754343bd558baab83b62e2b139'
PEER='native-ssh/server/webrtc-peer.py'; CRYPTO='native-ssh/server/crypto_identity.py'
FILES={
 'tools/msie.py':'619ac4f7b8f4eb810f396415cf0f2ca522fee82c',
 PEER:'27462db4a3fd04aae4c35e53c0b2ce3d07cb2226',
 CRYPTO:'a4e32c1790c10765451da21345332512afe00015',
 'native-ssh/server/webrtc_signaling.py':'838a2e870b42ae1ce207ded5a44e6728a2305b94',
 'native-ssh/server/webrtc-signaling-stdio.py':'dee71e073ecb22023e75b7c2cb4c7c8b9f202a17',
 'tests/test_crypto_identity.py':'db5c8e6f6482b6535579fa76ae01205ddea67749',
 'tests/test_webrtc_peer.py':'2db33d1cbc3f1e5d2cd8ab0db34b27c0d7e3dfda',
 'tests/test_webrtc_signaling.py':'858aeacfef5923f286c1ce8c6acb1c7c1d0632cd',
 'tests/mogwai-crypto-link-vector.json':'da3757e9d940374f3ff1f7895bb7c64427ad90f3',
}
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):return None

def blob(data):return hashlib.sha1(b'blob '+str(len(data)).encode()+b'\x00'+data).hexdigest()
def guard(path):
    s=path.lstat()
    if not stat.S_ISDIR(s.st_mode) or s.st_uid!=os.getuid() or stat.S_IMODE(s.st_mode)!=0o700:raise ValueError('unsafe-directory')
def read(path,maximum=100000):
    fd=os.open(path,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
    with os.fdopen(fd,'rb') as f:
        s=os.fstat(f.fileno())
        if not stat.S_ISREG(s.st_mode) or s.st_uid!=os.getuid() or stat.S_IMODE(s.st_mode)!=0o600 or s.st_nlink!=1 or s.st_size>maximum:raise ValueError('unsafe-file')
        return f.read(maximum+1)
def download(name,expected):
    with urllib.request.build_opener(NoRedirect()).open(f'https://raw.githubusercontent.com/johnrigler/mogwai/{REV}/{name}',timeout=15) as r:data=r.read(100001)
    if len(data)>100000 or blob(data)!=expected:raise ValueError('source-mismatch')
    return data
def put(path,data):
    if path.exists() or path.is_symlink():
        if read(path)!=data:raise ValueError('existing-file-mismatch')
        return
    fd,tmp=tempfile.mkstemp(prefix='.crypto-link-',dir=path.parent)
    try:
        with os.fdopen(fd,'wb') as f:f.write(data);f.flush();os.fsync(f.fileno())
        os.link(tmp,path)
    finally:os.unlink(tmp)
def replace(path,old,new):
    fd,tmp=tempfile.mkstemp(prefix='.crypto-link-',dir=path.parent)
    try:
        with os.fdopen(fd,'wb') as f:f.write(new);f.flush();os.fsync(f.fileno())
        if read(path)!=old:raise ValueError('peer-changed')
        os.replace(tmp,path)
    finally:
        if os.path.exists(tmp):os.unlink(tmp)
def main():
    os.umask(0o077);stage='owner';counts={}
    try:
        account=pwd.getpwuid(os.getuid());home=Path(account.pw_dir)
        if account.pw_name!='john' or os.getuid()==0 or home!=Path.home() or home.resolve()!=home:raise ValueError('wrong-owner')
        root=home/'.config/mogwai-webrtc-peer';guard(root)
        stage='private-runtime';runtime=root/'runtime-1.18.0-msie-v0';guard(runtime)
        target=root/'peer-signaling-v1';guard(target);guard(target/'native-ssh');guard(target/'native-ssh/server');guard(target/'tools')
        py=runtime/'venv/bin/python'
        # Retain the current pinned helper's original MSIE/signaling boundaries.
        for f in ('tools/msie.py','native-ssh/server/webrtc_signaling.py','native-ssh/server/webrtc-signaling-stdio.py'):
            if blob(read(target/f))!=FILES[f]:raise ValueError('runtime-source-drift')
        marker=read(root/'signaling-ready-v1.json',2048);meta=json.loads(marker)
        launcher=root/'run-signed-hostname-peer';st=launcher.lstat()
        if not stat.S_ISREG(st.st_mode) or st.st_uid!=os.getuid() or stat.S_IMODE(st.st_mode)!=0o700 or st.st_nlink!=1 or hashlib.sha256(launcher.read_bytes()).hexdigest()!=meta['launcherSha256']:raise ValueError('launcher-mismatch')
        old=read(target/PEER);previous=blob(old)
        if previous not in (OLD,FILES[PEER]):raise ValueError('unknown-peer-version')
        stage='pinned-sources'
        with tempfile.TemporaryDirectory(prefix='mogwai-crypto-link-') as d:
            work=Path(d)
            for name,expected in FILES.items():
                p=work/name;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(download(name,expected))
            stage='isolated-loopback-tests'
            for name,count in [('test_crypto_identity.py',4),('test_webrtc_peer.py',12),('test_webrtc_signaling.py',11)]:
                p=subprocess.run([str(py),'-B','-m','unittest','discover','-s','tests','-p',name,'-v'],cwd=work,env={'HOME':str(home),'PATH':'/usr/bin:/bin','LANG':'C.UTF-8'},capture_output=True,timeout=90)
                if p.returncode or f'Ran {count} tests'.encode() not in p.stderr or b'skipped' in p.stderr.lower():raise ValueError('test-failure')
                counts[name]=count
            stage='atomic-publish'
            put(target/CRYPTO,(work/CRYPTO).read_bytes())
            if previous==OLD:
                put(target/'native-ssh/server/webrtc-peer.pre-crypto-link.py',old)
                replace(target/PEER,old,(work/PEER).read_bytes())
            if blob(read(target/PEER))!=FILES[PEER] or blob(read(target/CRYPTO))!=FILES[CRYPTO]:raise ValueError('readback-mismatch')
        print(json.dumps({'schema':'mogwai-webrtc-crypto-link-stage-v1','ready':True,'sourceRevision':REV,'peerBlob':FILES[PEER],'verifierBlob':FILES[CRYPTO],'tests':counts,'existingPinsChanged':False,'launcherChanged':False,'serviceRestarted':False,'ownerCryptoProofVerified':False},sort_keys=True));return 0
    except Exception:
        print(json.dumps({'schema':'mogwai-webrtc-crypto-link-stage-v1','ready':False,'stage':stage,'tests':counts},sort_keys=True));return 1
if __name__=='__main__':raise SystemExit(main())
