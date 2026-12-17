#!/usr/bin/env python3
"""Read-only FileProxy runtime preflight; no raw argv/env or private paths in output."""
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
from urllib.request import Request, ProxyHandler, build_opener

PORT = 47799
EXPECTED = "127.0.0.1:47799"
UNIT = "chisel-fileproxy.service"
WRITERS = {"archive-build", "archive-compact", "archive-migrate-polygon",
           "address-scan", "mvc-capture", "archive-hydration", "thumbnail-index"}
LOCAL_WRITERS = {"address-scan.sh", "provider-address-local.sh", "mvc_ingest.py", "mvc_skulker.py",
                 "bsv_forward.py", "bsv_skulker.py", "run_mvc_local.py", "run_bsv_local.py",
                 "thunderword_ingest.py", "thunderword_scan.py", "run_thunderword_local.py"}


def local_command(args):
    try:
        r = subprocess.run(args, text=True, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, timeout=4)
        return r.stdout if r.returncode == 0 else None
    except (OSError, subprocess.TimeoutExpired):
        return None


def listener_pid(output):
    if not isinstance(output, str):
        raise ValueError("listener-probe-unavailable")
    lines = output.splitlines()
    if len(lines) != 1:
        raise ValueError("listener-count-not-one")
    fields = lines[0].split(maxsplit=5)
    if len(fields) != 6 or fields[0] != "LISTEN" or fields[3] != EXPECTED:
        raise ValueError("unexpected-listener-address")
    pids = {int(x) for x in re.findall(r"\bpid=([1-9][0-9]*)\b", fields[5])}
    if len(pids) != 1:
        raise ValueError("listener-pid-not-unique-or-visible")
    return pids.pop()


def stat_identity(raw, pid):
    # Linux /proc stat's comm can itself contain ')' and spaces.
    if not raw.startswith(str(pid) + " (") or ")" not in raw:
        raise ValueError("invalid-process-stat")
    rest = raw.rsplit(")", 1)[1].split()
    if len(rest) < 20 or rest[0] == "Z" or not rest[19].isdigit():
        raise ValueError("invalid-or-zombie-process-stat")
    return rest[19]


def proc_owner(proc):
    fields = next(line.split()[1:] for line in (proc / "status").read_text().splitlines()
                  if line.startswith("Uid:"))
    if len(fields) != 4 or any(not x.isdigit() for x in fields):
        raise ValueError("unknown-process-owner")
    return tuple(int(x) for x in fields)


def command_identity(proc, expected):
    argv = [os.fsdecode(x) for x in (proc/"cmdline").read_bytes().split(b"\0") if x]
    if len(argv) < 3 or not Path(argv[0]).name.startswith("python"):
        raise ValueError("unexpected-listener-executable")
    i = 1
    while i < len(argv) and argv[i] in ("-u", "-B", "-s", "-E"):
        i += 1
    if i+1 >= len(argv) or Path(argv[i]).name != "fp.py" or argv[i+1] != "serve":
        raise ValueError("unexpected-listener-entrypoint")
    command = Path(argv[i])
    if not command.is_absolute():
        command = Path(os.readlink(proc/"cwd")) / command
    if command.resolve(strict=True) != expected:
        raise ValueError("unexpected-FileProxy-code-root")
    opts = argv[i+2:]
    # Validate shape, without emitting values. Never read process environment.
    approved = {"--host", "--port", "--data-root", "--activity-log", "--record-token-file"}
    flags = {}
    if len(opts) % 2:
        return "manual-profile-required"
    for key, value in zip(opts[::2], opts[1::2]):
        if key not in approved or key in flags or not value or value.startswith("--"):
            return "manual-profile-required"
        flags[key] = value
    if flags.get("--host", "127.0.0.1") != "127.0.0.1" or flags.get("--port", str(PORT)) != str(PORT):
        return "manual-profile-required"
    older_recipe = set(flags) == {"--host", "--port", "--data-root", "--activity-log"}
    return "historical-explicit-shape" if older_recipe else "manual-profile-required"


def unit_state(systemctl_args, pid):
    output = local_command([*systemctl_args, "show", UNIT, "--no-pager",
                            "--property=LoadState,ActiveState,MainPID,User"])
    state = dict(line.split("=", 1) for line in (output or "").splitlines() if "=" in line)
    return {"available": output is not None, "unitLoaded": state.get("LoadState") == "loaded",
            "unitActive": state.get("ActiveState") == "active", "pidMatches": state.get("MainPID") == str(pid)}


def writer_inventory(expected, listener):
    known = {"fpCliWriters":0, "chiselOrAnnualWriterEntrypoints":0,
             "standaloneProxyEntrypoints":0}
    for process in Path("/proc").iterdir():
        if not process.name.isdigit() or process.name == str(listener):
            continue
        try:
            if proc_owner(process)[:2] != (os.getuid(),os.getuid()):
                continue
            argv = [os.fsdecode(x) for x in (process/"cmdline").read_bytes().split(b"\0") if x]
            # Only inspect true command/script positions; avoid scans of flags,
            # payloads or connection data, and avoid counting the scanner itself.
            if len(argv) < 2:
                continue
            i=1
            while i < len(argv) and argv[i] in ("-u","-s","-E","-B","-I"):
                i+=1
            if i >= len(argv):
                continue
            entry=Path(argv[i])
            if entry.name == "fp.py" and i+1<len(argv) and argv[i+1] in WRITERS:
                if not entry.is_absolute():
                    entry=Path(os.readlink(process/"cwd"))/entry
                if entry.resolve() == expected:
                    known["fpCliWriters"]+=1
            elif str(entry).endswith("tools/fileProxy/proxy.py"):
                known["standaloneProxyEntrypoints"]+=1
            elif entry.name in LOCAL_WRITERS:
                known["chiselOrAnnualWriterEntrypoints"]+=1
        except (OSError, ValueError, StopIteration):
            pass
    return known


def health_probe():
    try:
        opener = build_opener(ProxyHandler({}))
        with opener.open(Request("http://127.0.0.1:47799/ping", headers={"Cache-Control":"no-cache"}),
                         timeout=4) as response:
            data = json.loads(response.read(16385))
        version = data.get("fileProxyVersion") or data.get("version", "")
        return {"ok": data.get("ok") is True and data.get("service") == "chisel-fileproxy",
                "version": version if isinstance(version,str) and re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+",version) else None}
    except (OSError, ValueError, TypeError):
        return {"ok":False,"version":None}


def main():
    expected = (Path.home() / "mnt/fileProxy/fp.py").resolve(strict=True)
    pid = listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"]))
    proc = Path("/proc") / str(pid)
    start = stat_identity((proc/"stat").read_text(),pid)
    if proc_owner(proc)[:2] != (os.getuid(),os.getuid()):
        raise ValueError("unexpected-listener-owner")
    shape = command_identity(proc,expected)
    system = unit_state(["systemctl"],pid)
    user = unit_state(["systemctl","--user"],pid)
    unit_matches = [name for name, s in (("system",system),("user",user))
                    if s["unitLoaded"] and s["unitActive"] and s["pidMatches"]]
    controller = unit_matches[0] if len(unit_matches) == 1 else "unconfirmed"
    counts = writer_inventory(expected,pid)
    health = health_probe()
    # Repeat checks to prevent certifying a listener that changed mid-probe.
    if (listener_pid(local_command(["ss","-H","-ltnp","sport = :47799"])) != pid or
        stat_identity((proc/"stat").read_text(),pid) != start):
        raise ValueError("listener-replaced-during-preflight")
    opaque = hashlib.sha256(f"{os.getuid()}:{pid}:{start}".encode()).hexdigest()[:20]
    return {"status":"observed", "listenerIdentity":opaque, "expectedEntrypoint":True,
            "loopbackOnly":True, "launchShape":shape, "controller":controller,
            "systemUnit":system,"userUnit":user,"writerSnapshot":counts,
            "health":health, "productionChanges":False}


if __name__ == "__main__":
    try:
        print(json.dumps(main(),sort_keys=True))
    except (ValueError, OSError, StopIteration) as exc:
        known = {"listener-probe-unavailable","listener-count-not-one","unexpected-listener-address",
                 "listener-pid-not-unique-or-visible","invalid-process-stat","invalid-or-zombie-process-stat",
                 "unknown-process-owner","unexpected-listener-executable","unexpected-listener-entrypoint",
                 "unexpected-FileProxy-code-root","unexpected-listener-owner","listener-replaced-during-preflight"}
        reason = str(exc) if type(exc) is ValueError and str(exc) in known else type(exc).__name__
        print(json.dumps({"status":"blocked", "reason":reason, "productionChanges":False},sort_keys=True))
        raise SystemExit(2)