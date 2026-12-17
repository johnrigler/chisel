#!/usr/bin/env python3
"""Compare fixed structural classes without exposing or running sealed local steps."""
import argparse
import json
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import archive_v2_pages_manifest_candidates as prior
from archive_v2_shell_classifier import classify_shell

def main():
    arg = argparse.ArgumentParser(description=__doc__)
    arg.add_argument("--preview", type=Path, required=True)
    a = arg.parse_args()
    prior.checked_dir(a.preview)
    import yaml
    prior.recognize_added_shell = classify_shell
    checked = 0
    for year in sorted(prior.CONFLICT_YEARS):
        try:
            result = prior.shape(a.preview / f"chisel_{year}", yaml)
            checked += 1
        except (ValueError, KeyError, TypeError, OSError, AttributeError, yaml.YAMLError):
            result = {"kind":"needs-private-review", "parityProven":False}
        print(json.dumps({"year":year,"structure":result},sort_keys=True),flush=True)
    print(json.dumps({"checked":checked,"oldShellExecuted":False,"published":False,
                      "summary":"archive-v2-pages-shell-classes-v1"},sort_keys=True))
    return 0 if checked == len(prior.CONFLICT_YEARS) else 2

if __name__ == "__main__":
    raise SystemExit(main())
