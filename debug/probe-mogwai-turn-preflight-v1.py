#!/usr/bin/env python3
"""Read-only readiness for a possible owner-authorized TURN relay; no configuration edits."""
import json,os,re,shutil,subprocess

def command(argv):
    try:
        p=subprocess.run(argv,stdin=subprocess.DEVNULL,capture_output=True,text=True,timeout=5,check=False)
        return p.returncode,p.stdout
    except (OSError,subprocess.TimeoutExpired):return None,""

def main():
    rc,package=command(["dpkg-query","-W","-f=\x24{Status}\n\x24{Version}\n","coturn"])
    parts=package.splitlines()
    installed=rc==0 and len(parts)>=2 and parts[0]=="install ok installed"
    rc,policy=command(["apt-cache","policy","coturn"])
    candidate=re.search(r"^\s*Candidate:\s*(\S+)\s*$",policy,re.M) if rc==0 else None
    rc,service=command(["systemctl","is-active","coturn"])
    service=service.strip() if service.strip() in {"active","inactive","failed","activating","deactivating","unknown"} else "unavailable"
    ports={3478:{"tcp":False,"udp":False},5349:{"tcp":False,"udp":False},443:{"tcp":False,"udp":False}}
    used_relay=set()
    rc,lines=command(["ss","-H","-lntu"])
    if rc==0:
        for line in lines.splitlines():
            fields=line.split()
            if len(fields)<5 or fields[0] not in ("udp","tcp"):continue
            m=re.search(r":(\d+)$",fields[4])
            if not m:continue
            port=int(m.group(1))
            if port in ports:ports[port][fields[0]]=True
            if 49152<=port<=65535:used_relay.add(port)
    else:ports=None
    result={"schema":"mogwai-turn-preflight-v1","scope":"read-only","coturnBinaryPresent":bool(shutil.which("turnserver") or os.access("/usr/bin/turnserver",os.X_OK)),
      "coturnInstalled":installed,"installedVersion":parts[1] if installed else None,"aptCandidate":candidate.group(1) if candidate else None,
      "serviceState":service,"listeningPorts":ports,"occupiedDynamicPortCount":len(used_relay) if ports is not None else None,
      "rootFreeMiB":shutil.disk_usage("/").free//(1024*1024),"runningAsRoot":os.geteuid()==0,
      "firewallReachabilityVerified":False,"installedPackages":False,"serviceChanged":False,"openedPorts":False}
    print(json.dumps(result,sort_keys=True))
if __name__=="__main__":main()
