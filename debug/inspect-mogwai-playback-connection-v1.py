"""Read-only owner-authorized aggregate connection inspection; no raw logs, keys,
device identities, addresses, SDP, URLs or user content are emitted."""
import collections,fcntl,json,os,pwd,re,stat,sys,time
from pathlib import Path

def private_fd(path):
    fd=os.open(path,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
    s=os.fstat(fd)
    if not stat.S_ISREG(s.st_mode) or s.st_uid!=os.getuid() or s.st_nlink!=1 or stat.S_IMODE(s.st_mode)&0o077:
        os.close(fd);raise ValueError("unsafe file")
    return fd

def read_json(root,name,maximum=4096):
    try:fd=private_fd(root/name)
    except FileNotFoundError:return None
    with os.fdopen(fd,"rb") as f:
        data=f.read(maximum+1)
        if len(data)>maximum:raise ValueError("oversized state")
        return json.loads(data)

def held(path):
    try:fd=private_fd(path)
    except FileNotFoundError:return False
    try:
        try:fcntl.flock(fd,fcntl.LOCK_EX|fcntl.LOCK_NB)
        except BlockingIOError:return True
        finally:pass
        fcntl.flock(fd,fcntl.LOCK_UN);return False
    finally:os.close(fd)

def safe_dir(path):
    s=path.lstat()
    return stat.S_ISDIR(s.st_mode) and s.st_uid==os.getuid() and path.resolve()==path and not stat.S_IMODE(s.st_mode)&0o077

def main():
    if len(sys.argv)!=2 or os.getuid()==0 or pwd.getpwuid(os.getuid()).pw_name!="john":raise ValueError("wrong owner")
    root=Path.home()/".config/mogwai-webrtc-peer";state=Path(sys.argv[1])
    if not safe_dir(root) or not safe_dir(state):raise ValueError("unsafe directory")
    summary={"schema":"mogwai-playback-connection-inspection-v1","observedAt":int(time.time()),"readOnly":True}
    summary["heldSlotCount"]=sum(held(root/f"signaling-slot-{i}.lock") for i in range(2))
    device_locks=[p for p in root.iterdir() if re.fullmatch(r"signaling-device-[a-f0-9]{64}\.lock",p.name)]
    if len(device_locks)>16:raise ValueError("unexpected device locks")
    summary["heldDeviceCount"]=sum(held(p) for p in device_locks)
    now=int(time.monotonic());cue=read_json(root,"cue-bridge-v1.json")
    if isinstance(cue,dict) and isinstance(cue.get("sessions"),dict):
        ages=[now-v[1] for v in cue["sessions"].values() if isinstance(v,list) and len(v)==2 and type(v[1]) is int]
        summary["freshCueSlots"]=sum(0<=x<5 for x in ages)
        summary["cueSlotAgeSeconds"]=[min(600,max(0,x)) for x in sorted(ages)]
    else:summary["freshCueSlots"]=0
    media=read_json(root,"cue-media-v1.json")
    summary["mediaHostReady"]=bool(isinstance(media,dict) and media.get("hostReady") is True)
    # Replay ledger count only. Never emit request IDs.
    replay=read_json(root,"signaling-replay.json")
    summary["recentReplayEntries"]=sum(type(v) is int and v>=time.time()-60 for v in replay.values()) if isinstance(replay,dict) else 0
    log=state/"fileproxy-1-0-57.runtime.log"
    try:
        fd=private_fd(log)
        with os.fdopen(fd,"rb") as f:
            n=os.fstat(f.fileno()).st_size;f.seek(max(0,n-65536))
            content=f.read(65536).decode("utf-8","replace")
        kinds={"identity":collections.Counter(),"offer":collections.Counter()};recent=[]
        for match in re.finditer(r'"(?:GET|POST) /v1/mogwai-remote/webrtc/(identity|offer) HTTP/[0-9.]+" ([0-9]{3})\b',content):
            route,code=match.groups();kinds[route][code]+=1
            if route=="offer":recent.append(int(code))
        summary["offerStatusTail"]=recent[-12:]
        summary["statusCounts"]={k:dict(v) for k,v in kinds.items()}
        summary["logAvailable"]=True
    except (OSError,ValueError):
        summary["logAvailable"]=False
    # Count only exact fixed helper executables owned by John, never log arguments.
    counts=collections.Counter()
    for p in Path("/proc").iterdir():
        if not p.name.isdecimal():continue
        try:
            if p.stat().st_uid!=os.getuid():continue
            cmd=(p/"cmdline").read_bytes()[:8192]
            for v in ("v7","v8","v9"):
                needle=str(root/f"peer-heartbeat-{v}/native-ssh/server/webrtc-signaling-stdio.py").encode()
                if needle in cmd.split(b"\0"):counts[v]+=1
        except (OSError,ValueError):pass
    summary["helperProcessCounts"]={v:counts[v] for v in ("v7","v8","v9")}
    print(json.dumps(summary,sort_keys=True))
if __name__=="__main__":
    try:main()
    except Exception as e:print(json.dumps({"schema":"mogwai-playback-connection-inspection-v1","readOnly":True,"error":type(e).__name__}));sys.exit(1)
