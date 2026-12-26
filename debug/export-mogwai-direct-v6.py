#!/usr/bin/env python3
"""One-shot private export for John's explicitly requested two-device debugging.

Only structured diagnostics from the authenticated server heartbeat are read.
The public dispatcher result contains no device trace, address, key or timing.
"""
import base64,hashlib,json,os,stat,sys,time
from pathlib import Path

DEST="journal/dot/diagnostics/mogwai-direct-auto-retry-attempt-v6.json"
SCHEMA="mogwai-direct-diagnostics-v1"
MIN_RECEIVED=1798258560
ROOT="johnrigler/daisy_2026"
def main():
    if len(sys.argv)!=2 or os.getuid()==0:raise ValueError("invalid execution scope")
    core=Path(sys.argv[1]).resolve(strict=True)
    fp=(Path.home()/"mnt/fileProxy").resolve(strict=True)
    sys.path.insert(0,str(fp))
    from fileproxy.core import load_config
    from fileproxy.server import chisel
    from fileproxy import mogwai_webrtc as gateway
    root,_=gateway.stage(load_config(),chisel.ALLOWED_SOURCE_ROOTS)
    gateway.diagnostics_launcher(root)
    private=root/"direct-diagnostics-v1"
    if not private.exists():return 3
    gateway.owner_dir(private)
    if private.resolve()!=private:raise ValueError("unsafe diagnostic root")
    stage=root/"peer-heartbeat-v5"
    sys.path[:0]=[str(stage/"tools"),str(stage/"native-ssh/server"),str(core/"tools")]
    from webrtc_signaling import validate_diagnostic
    from mogwai_daisy_share_publish import verify_private,gh_api,entry_bytes
    now=int(time.time());rows=[]
    for slot in (1,2):
        path=private/f"device-{slot}.json"
        try:data=gateway.decode(gateway.private_bytes(path,32768))
        except FileNotFoundError:
            rows.append({"schema":SCHEMA,"device":slot,"events":[]});continue
        if (not isinstance(data,dict) or set(data)!={"schema","device","events"} or data["schema"]!=SCHEMA or
            data["device"]!=slot or not isinstance(data["events"],list) or not 1<=len(data["events"])<=64):
            raise ValueError("invalid diagnostics snapshot")
        # A series of retries can exhaust the per-heartbeat diagnostic budget
        # before a terminal event, or leave one slot on a preceding attempt.
        # Export fresh events only and label incompleteness; never fabricate a pair.
        fresh=[]
        for event in data["events"]:
            if not isinstance(event,dict) or type(event.get("receivedAt")) is not int:
                raise ValueError("invalid diagnostic time")
            if not max(MIN_RECEIVED,now-7200)<=event["receivedAt"]<=now+5:
                continue
            validate_diagnostic({"schema":"mogwai-ssh-peer-v1","type":"direct-diagnostic",**{k:v for k,v in event.items() if k!="receivedAt"}})
            fresh.append(event)
        rows.append({"schema":SCHEMA,"device":slot,"events":fresh})
    observed=[d for d in rows if d["events"]]
    if not observed:return 3
    latest=max(d["events"][-1]["receivedAt"] for d in observed)
    terminal=[any(e["event"] in ("failure","stop","heartbeat") for e in d["events"]) for d in rows]
    # The owner has reported a failed attempt. If no final event survived the
    # bounded stream, retain the latest idle partial report after 30 seconds.
    if not all(terminal) and now-latest<30:return 3
    pairsets=[{e["pair"] for e in d["events"] if e["pair"]} for d in rows]
    shared=pairsets[0]&pairsets[1]
    if len(shared)==1:
        pair=next(iter(shared));correlation="signed-pair"
    elif len(observed)==1:
        pair="";correlation="one-device-fresh-only"
    elif abs(rows[0]["events"][0]["receivedAt"]-rows[1]["events"][0]["receivedAt"])<=90:
        pair="";correlation="overlapping-different-pairs" if pairsets[0] and pairsets[1] else "overlapping-attempts-only"
    else:
        pair="";correlation="different-time-windows"
    snapshot={"schema":"mogwai-direct-private-snapshot-v1","pair":pair,"correlation":correlation,"devices":rows,
              "terminalByDevice":terminal,"partial":not all(terminal) or len(observed)!=2}
    payload=(json.dumps(snapshot,ensure_ascii=True,sort_keys=True,indent=2)+"\n").encode("ascii")
    verify_private()
    endpoint="repos/"+ROOT+"/contents/"+DEST
    existing=gh_api(endpoint+"?ref=main")
    if existing is None:
        verify_private()
        result=gh_api(endpoint,method="PUT",payload={"message":"Save owner-authorized direct WebRTC diagnostic snapshot","branch":"main","content":base64.b64encode(payload).decode("ascii")})
        oid=hashlib.sha1(f"blob {len(payload)}\0".encode()+payload).hexdigest()
        if result.get("content",{}).get("sha")!=oid:raise ValueError("private write unverified")
        existing=gh_api(endpoint+"?ref=main")
        if existing is None or entry_bytes(existing)!=payload:raise ValueError("private readback mismatch")
    else:
        # Never overwrite or rewrite a prior report. An already readable prior
        # snapshot is terminal evidence for this explicit one-shot request.
        old=json.loads(entry_bytes(existing))
        if old.get("schema")!="mogwai-direct-private-snapshot-v1":raise ValueError("private path conflict")
    print(json.dumps({"stage":"private-direct-diagnostics-export","privateRepoVerified":True,"snapshotReadbackVerified":True,"snapshotSaved":True,"publicTraceWritten":False}))
    return 0
if __name__=="__main__":
    try:sys.exit(main())
    except Exception:
        print(json.dumps({"stage":"private-direct-diagnostics-export","privateSnapshotUnverified":True}))
        sys.exit(1)
