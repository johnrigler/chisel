#!/usr/bin/env python3
"""Inspect configured FileProxy archive checkout metadata without retrieving blobs."""
import json
import subprocess
import sys
from pathlib import Path
from content_guard_audit import audit

def main():
    fp = (Path.home() / "mnt/fileProxy").resolve(strict=True)
    sys.path.insert(0, str(fp))
    from fileproxy.core import load_config, roots_from
    from fileproxy.archive_audit import archive_year
    from fileproxy.archive_paths import detect_layout
    choices = {}
    for name, base in roots_from(load_config()).items():
        year = archive_year(name, base)
        if year not in {str(y) for y in range(2019, 2028)}:
            continue
        try:
            repo = Path(detect_layout(base).repo).resolve(strict=True)
            origin = subprocess.check_output(["git", "-C", str(repo), "remote", "get-url", "origin"], stderr=subprocess.DEVNULL, text=True).strip().lower().removesuffix(".git")
            if origin not in {"https://github.com/johnrigler/chisel_"+year, "git@github.com:johnrigler/chisel_"+year, "ssh://git@github.com/johnrigler/chisel_"+year}:
                continue
            choices.setdefault(year, set()).add(repo)
        except (ValueError, OSError, subprocess.CalledProcessError):
            continue
    repos = [next(iter(roots)) for roots in choices.values() if len(roots) == 1]
    result = audit(repos)
    result["repositoriesUnavailable"] += 9-len(repos)
    print(json.dumps(result, sort_keys=True))
    return int(bool(result["restrictedPaths"] or result["repositoriesUnavailable"]))

if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception:
        print('{"schema":"chisel-content-guard-audit-v2","status":"configured archive roots unavailable"}')
        raise SystemExit(1)
