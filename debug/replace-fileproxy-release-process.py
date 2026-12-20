"""Restart only the same-user FileProxy listener without changing its launch options."""
import os
from pathlib import Path
import select
import signal
import subprocess
import sys


def run(pid, fp, data, log):
    proc = Path("/proc") / str(pid)
    ref = os.pidfd_open(pid)
    try:
        args = (proc / "cmdline").read_bytes().split(b"\0")[:-1]
        cwd = (proc / "cwd").resolve()
        if proc.stat().st_uid != os.getuid() or not args:
            raise ValueError
        i = 2 if len(args) > 1 and args[1] == b"-u" else 1
        script = (cwd / os.fsdecode(args[i])).resolve()
        exe = (proc / "exe").resolve()
        if script != fp / "fp.py" or not exe.name.startswith("python3") or args[i+1] != b"serve":
            raise ValueError
        extra = [os.fsdecode(a) for a in args[i+2:]]
        allowed = {"--host", "--port", "--data-root", "--activity-log"}
        if len(extra) % 2 or len(extra[::2]) != len(set(extra[::2])) or set(extra[::2]) - allowed:
            raise ValueError
        options = dict(zip(extra[::2],extra[1::2]))
        for k, v in options.items():
            if k == "--host" and v != "127.0.0.1":
                raise ValueError
            if k == "--port" and v != "47799":
                raise ValueError
            if k == "--data-root" and (cwd / v).resolve() != data:
                raise ValueError
            if k == "--activity-log" and not (cwd / v).resolve().is_relative_to(Path.home().resolve()):
                raise ValueError
        # Preserve the original service environment in memory only; never log it.
        env = dict(v.split(b"=", 1) for v in (proc / "environ").read_bytes().split(b"\0") if b"=" in v)
        command = [str(exe), *[os.fsdecode(a) for a in args[1:]]]
        with open(log, "ab") as output:
            signal.pidfd_send_signal(ref, signal.SIGTERM)
            p = select.poll()
            p.register(ref,select.POLLIN)
            if not p.poll(15000):
                return 3
            subprocess.Popen(command,env=env,cwd=cwd,stdout=output,stderr=output,stdin=subprocess.DEVNULL,
                             start_new_session=True,close_fds=True)
    finally:
        os.close(ref)
    return 0


if __name__ == "__main__":
    try:
        fp, data = [Path(a).resolve(strict=True) for a in sys.argv[2:4]]
        sys.exit(run(int(sys.argv[1]),fp,data,Path(sys.argv[4])))
    except (OSError, IndexError, ValueError):
        sys.exit(2)
