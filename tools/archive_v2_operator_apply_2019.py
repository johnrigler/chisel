#!/usr/bin/env python3
"""Apply the explicitly authorized 2019 Archive V2 transition under its runtime lease."""
import argparse
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile

sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_activate_2019 import FINAL,activate
from archive_v2_guard_2019 import PRIOR,locks,offline
from archive_v2_classify_2022 import private,require
from archive_v2_fileproxy_cutover_stop import seal_queue
from archive_v2_fileproxy_runtime_preflight import writer_inventory
from archive_v2_prepare import public_tip

def run(a):
    stage=a.state.resolve(strict=True);private(stage)
    require(not any(stage.iterdir()),"scratch-not-empty")
    home=Path.home().resolve(strict=True); mount=(home/"mnt").resolve(strict=True)
    control=home/".config/fileproxy"; private(control)
    require(control.resolve(strict=True)==control,"bad-queue-root")
    live=(mount/"fileProxy").resolve(strict=True)
    require(offline(),"operator-fileproxy-stop-not-observed")
    queue=stage/"queue";queue.mkdir(mode=0o700)
    operation=stage/"activation";operation.mkdir(mode=0o700)
    with locks(control):
        require(offline() and not any(writer_inventory(live/"fp.py",0).values()),"runtime-not-idle")
        initial_count=seal_queue(control,queue)
        baseline=(queue/"post-stop-queue-seal.json").read_bytes()
        def recheck():
            if not offline() or any(writer_inventory(live/"fp.py",0).values()):return False
            with tempfile.TemporaryDirectory(prefix="lease-",dir=queue) as name:
                scratch=Path(name)
                if seal_queue(control,scratch)!=initial_count or (scratch/"post-stop-queue-seal.json").read_bytes()!=baseline:
                    return False
            return all(public_tip((mount/f"chisel_{year}").resolve(strict=True),year)==rev for year,rev in PRIOR.items())
        return activate(a.draft,operation,a.sealed,a.chisel,a.dispatch_state,recheck,apply=True,approval=FINAL)

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for name in ("draft","sealed","chisel","state","dispatch-state"):p.add_argument("--"+name,type=Path,required=True)
    try:print(json.dumps(run(p.parse_args()),sort_keys=True),flush=True)
    except (OSError,ValueError,KeyError,TypeError,AttributeError,subprocess.SubprocessError) as e:
        reason=str(e) if type(e)is ValueError and re.fullmatch("[a-z-]{2,60}",str(e)) else type(e).__name__
        print(json.dumps({"status":"2019-publication-not-verified","reason":reason,"published":None},sort_keys=True),flush=True)
        raise SystemExit(2)
