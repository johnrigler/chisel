"""Read only fixed Mogwai session metadata and aggregate HTTP statuses.
No user keys, SDP, network addresses, private IDs or log text are published."""
import collections,fcntl,json,os,pwd,re,stat,sys,time
from pathlib import Path

def safe_dir(p,private=False):
    s=p.lstat()
    return stat.S_ISDIR(s.st_mode) and s.st_uid==os.getuid() and p.resolve()==p and not (stat.S_IMODE(s.st_mode)&(0o077 if private else 0o022))

def fd_for(p,private=True):
    fd=os.open(p,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
    s=os.fstat(fd)
    if not stat.S_ISREG(s.st_mode) or s.st_uid!=os.getuid() or s.st_nlink!=1 or stat.S_IMODE(s.st_mode)&(0o077 if private else 0o022):
        os.close(fd);raise ValueError("unsafe metadata")
    return fd

def read_json(p):
    try:fd=fd_for(p)
    except FileNotFoundError:return None
    with os.fdopen(fd,"rb") as f:
        raw=f.read(4097)
        if len(raw)>4096:raise ValueError("oversized metadata")
        return json.loads(raw)

def held(p):
    try:fd=fd_for(p)
    except FileNotFoundError:return False
    try:
        try:fcntl.flock(fd,fcntl.LOCK_EX|fcntl.LOCK_NB)
        except BlockingIOError:return True
        fcntl.flock(fd,fcntl.LOCK_UN)
        return False
    finally:os.close(fd)

def main():
    out={"schema":"mogwai-playback-connection-inspection-v4","readOnly":True,"observedAt":int(time.time())}
    if len(sys.argv)!=2 or os.getuid()==0 or pwd.getpwuid(os.getuid()).pw_name!="john":
        out.update(error="owner");print(json.dumps(out));return 1
    root=Path.home()/".config/mogwai-webrtc-peer"
    state=Path(sys.argv[1]).resolve(strict=True)
    out["rootVerified"]=safe_dir(root,True);out["stateVerified"]=safe_dir(state)
    if not out["rootVerified"] or not out["stateVerified"]:
        out.update(error="directory");print(json.dumps(out));return 1
    def metric(label,f):
        try:out[label]=f()
        except (OSError,ValueError,TypeError,KeyError):out[label]="unavailable"
    metric("heldSlots",lambda:sum(held(root/("signaling-slot-%s.lock"%i)) for i in range(2)))
    def device():
        files=[p for p in root.iterdir() if re.fullmatch(r"signaling-device-[a-f0-9]{64}\.lock",p.name)]
        return {"count":len(files),"held":sum(held(p) for p in files[:64]),"truncated":len(files)>64}
    metric("deviceLocks",device)
    def freshness():
        d=read_json(root/"cue-bridge-v1.json") or {}
        v=d.get("sessions",{});now=int(time.monotonic())
        ages=[now-x[1] for x in v.values() if isinstance(x,list) and len(x)==2 and type(x[1]) is int]
        return {"fresh":sum(0<=x<5 for x in ages),"agesSeconds":[min(600,max(0,x)) for x in sorted(ages)]}
    metric("cueFreshness",freshness)
    def media():
        d=read_json(root/"cue-media-v1.json") or {}
        return {"hostReady":d.get("hostReady") is True,"hasHost":d.get("host") in ("1","2")}
    metric("media",media)
    def replay():
        d=read_json(root/"signaling-replay.json") or {}
        return sum(type(v) is int and v>=time.time()-60 for v in d.values())
    metric("recentReplayEntries",replay)
    def process_counts():
        counts=collections.Counter()
        for p in Path("/proc").iterdir():
            if not p.name.isdecimal():continue
            try:
                if p.stat().st_uid!=os.getuid():continue
                with (p/"cmdline").open("rb") as f:words=f.read(8192).split(b"\0")
                for v in ("v7","v8","v9","v10"):
                    if str(root/f"peer-heartbeat-{v}/native-ssh/server/webrtc-signaling-stdio.py").encode() in words:counts[v]+=1
            except (OSError,ValueError):pass
        return {v:counts[v] for v in ("v7","v8","v9","v10")}
    metric("helperProcessCounts",process_counts)
    def log():
        fd=fd_for(state/"fileproxy-1-0-58.runtime.log",False)
        with os.fdopen(fd,"rb") as f:
            f.seek(max(0,os.fstat(f.fileno()).st_size-65536))
            text=f.read(65536).decode("utf-8","replace")
        kinds={"identity":collections.Counter(),"offer":collections.Counter()};recent=[]
        for m in re.finditer(r'"(?:GET|POST) /v1/mogwai-remote/webrtc/(identity|offer) HTTP/[0-9.]+" ([0-9]{3})\b',text):
            route,code=m.groups();kinds[route][code]+=1
            if route=="offer":recent.append(int(code))
        return {"statusCounts":{k:dict(v) for k,v in kinds.items()},"offerStatusTail":recent[-12:]}
    metric("runtimeLog",log)
    time.sleep(4)
    metric("cueFreshnessSecond",freshness)
    metric("mediaSecond",media)
    time.sleep(4)
    metric("cueFreshnessThird",freshness)
    metric("mediaThird",media)
    print(json.dumps(out,sort_keys=True));return 0
if __name__=="__main__":
    try:sys.exit(main())
    except Exception as e:print(json.dumps({"schema":"mogwai-playback-connection-inspection-v4","readOnly":True,"error":type(e).__name__}));sys.exit(1)
