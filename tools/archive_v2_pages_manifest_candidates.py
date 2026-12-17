#!/usr/bin/env python3
"""Build private reviewed Pages manifest guard fixtures without executing old shell."""
import argparse
import json
from pathlib import Path
import re
import shlex
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from archive_v2_pages_qualify import checked_dir, read_sealed, write
from archive_v2_pages_semantic_preview import load_yaml
from archive_v2_pages_step_replacement import edits

YEARS=range(2019,2028)
CONFLICT_YEARS={2019,2020,2021,2022,2027}
PIN="5892bc6b1af27d0f55695a7df645509e22dec000"
BASH = "          if [[ \"$LAYOUT_CONTRACT\" == v2 ]]; then\n            python3 -I - \"$ARCHIVE_CONTRACT_REV\" <<'ARCHIVE_MANIFEST_PIN'\n          import argparse\n          import json\n          import re\n          import subprocess\n          from pathlib import Path\n          \n          CORE_REPOSITORY = \"johnrigler/chisel\"\n          CORE_REF = \"5892bc6b1af27d0f55695a7df645509e22dec000\"\n          CORE_VERSION = \"2.10.50\"\n          LAYOUT = {\"schema\": \"chisel-archive-layout-v2\", \"pathBase\": \"root\"}\n          \n          \n          def decode(raw):\n              if len(raw)>65536:\n                  raise ValueError(\"configuration too large\")\n              def pairs(rows):\n                  d={}\n                  for k,v in rows:\n                      if k in d:\n                          raise ValueError(\"duplicate configuration key\")\n                      d[k]=v\n                  return d\n              return json.loads(raw,object_pairs_hook=pairs)\n          \n          \n          def committed(root, ref, name, optional=False):\n              command=[\"git\",\"-C\",str(root)]\n              ls=subprocess.run([*command,\"ls-tree\",\"-z\",ref,\"--\",name],capture_output=True,timeout=8,check=True).stdout\n              if not ls:\n                  if optional:\n                      return None\n                  raise ValueError(\"configuration absent\")\n              match=re.fullmatch(rb\"100644 blob [0-9a-f]{40}\\t\"+re.escape(name.encode())+rb\"\\0\",ls)\n              if not match:\n                  raise ValueError(\"configuration not a regular committed file\")\n              size=subprocess.run([*command,\"cat-file\",\"-s\",f\"{ref}:{name}\"],capture_output=True,timeout=8,check=True).stdout\n              if int(size)>65536:\n                  raise ValueError(\"configuration too large\")\n              return subprocess.run([*command,\"show\",f\"{ref}:{name}\"],capture_output=True,timeout=8,check=True).stdout\n          \n          \n          def validate(root, ref):\n              if not re.fullmatch(r\"[0-9a-f]{40}\",ref):\n                  raise ValueError(\"source revision not an exact Git SHA\")\n              marker=committed(root,ref,\"archive-layout.json\",optional=True)\n              if marker is None:\n                  return {\"layout\":\"v1\",\"manifestPinProven\":False}\n              if decode(marker)!=LAYOUT:\n                  raise ValueError(\"archive layout marker invalid\")\n              manifest=decode(committed(root,ref,\"archive.json\"))\n              if not isinstance(manifest,dict) or not isinstance(manifest.get(\"core\"),dict):\n                  raise ValueError(\"core manifest absent\")\n              actual=manifest[\"core\"]\n              if any(actual.get(k)!=v for k,v in {\"repository\":CORE_REPOSITORY,\"ref\":CORE_REF,\"version\":CORE_VERSION}.items()):\n                  raise ValueError(\"core manifest pin differs from reviewed Pages source\")\n              return {\"layout\":\"v2\",\"manifestPinProven\":True}\n          \n          \n          import sys\n          verified = validate(Path(\"archive\"), sys.argv[1])\n          if verified != {\"layout\":\"v2\",\"manifestPinProven\":True}:\n              raise SystemExit(\"Reviewed V2 pin contract not verified\")\n          ARCHIVE_MANIFEST_PIN\n          fi"

def candidate(src,yaml,out):
    p=src/"candidate-pages.yml"
    before=read_sealed(src,p).decode()
    doc=load_yaml(p,yaml)
    expected="\n      - name: Verify and render static directory pages\n"
    if before.count(expected)!=1 or PIN not in before:
        raise ValueError("unknown template shape")
    # The checkout preceding this step is from the exact pinned archive source
    # and raw local workflow text is never interpolated.
    check = """\n      - name: Require exact committed V2 core manifest pin
        if: steps.source.outputs.layout == 'v2'
        env:
          LAYOUT_CONTRACT: ${{ steps.source.outputs.layout }}
          ARCHIVE_CONTRACT_REV: ${{ steps.source.outputs.ref }}
        run: |
          set -euo pipefail
"""
    patched=before.replace(expected,check+BASH+"\n"+expected,1)
    if "Require exact committed V2 core manifest pin" not in patched:
        raise ValueError("manifest guard absent")
    path=out/"private-pages-candidate.yml"
    write(path,patched.encode())
    parsed=load_yaml(path,yaml)
    if parsed.get("on")!=doc.get("on") or parsed.get("permissions")!=doc.get("permissions"):
        raise ValueError("candidate affects workflow triggers or permissions")
    return True

def recognize_added_shell(text):
    # Only presence flags; not a proof of equivalence. shlex is lexical
    # only, does not expand variables, execute code, or read linked files.
    if len(text)>65536:
        raise ValueError("shell oversized")
    try: tokens=shlex.split(text,comments=True,posix=True)
    except ValueError: tokens=[]
    flags={
        "python":r"\bpython(?:3)?\b",
        "manifest":r"\barchive\.json\b",
        "corePath":r"\bcore(?:/|\b)",
        "pinField":r"""(['"]ref['"]|\.ref\b|rev-parse)""",
        "coreRepositoryField":r"""(['"]repository['"]|\.repository\b)""",
        "networkOrTransfer":r"\b(curl|wget|urllib|requests|https?://|urlopen)\b",
        "gitMaterialization":r"""(?s)\bgit\b[^\n]{0,120}\b(clone|fetch|checkout|archive)\b""",
        "pythonChildProcess":r"\bsubprocess(?:\.|\b)",
        "copyOrSymlink":r"\b(cp|ln|copyfile|copytree|symlink)\b",
        "execOrDynamicShell":r"\b(eval|exec|source|bash|sh)\b|\x24\(",
        "nestedPython":r"<<[^\n]{0,30}\b(?:PY|PYTHON)\b",
        "outputs":r"\b(GITHUB_OUTPUT|GITHUB_ENV)\b",
    }
    return {"lexed":bool(tokens),"flags":[k for k,v in flags.items() if re.search(v,text)]}

def shape(src,yaml):
    pairs=[]
    for a in sorted(src.glob("conflict-*-ancestor.sealed")):
        l=a.with_name(a.name.replace("-ancestor.sealed","-local.sealed"))
        read_sealed(src,a);read_sealed(src,l)
        try:pairs.append((load_yaml(a,yaml),load_yaml(l,yaml)))
        except (ValueError,yaml.YAMLError):continue
    if len(pairs)!=1:
        raise ValueError("ambiguous sealed workflow")
    changes=edits(*pairs[0])
    scripts=[s.get("run") for _,op,s in changes if op=="added" and isinstance(s.get("run"),str)]
    if len(scripts)!=1:
        raise ValueError("unexpected added shell structure")
    return recognize_added_shell(scripts[0])

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--preview",type=Path,required=True)
    p.add_argument("--state",type=Path,required=True)
    a=p.parse_args()
    checked_dir(a.preview);checked_dir(a.state)
    import yaml
    built=0
    for y in YEARS:
        src=a.preview/f"chisel_{y}"
        out=a.state/f"chisel_{y}"
        row={"year":y,"privateCandidate":False,"published":False}
        try:
            checked_dir(src)
            out.mkdir(mode=0o700)
            row["privateCandidate"]=candidate(src,yaml,out)
            built+=1
            if y in CONFLICT_YEARS:
                row["oldShellIndicators"]=shape(src,yaml)
                row["oldShellParityProven"]=False
        except (ValueError,KeyError,TypeError,OSError,AttributeError,yaml.YAMLError):
            row["status"]="needs-private-review"
        print(json.dumps(row,sort_keys=True),flush=True)
    print(json.dumps({"summary":"archive-v2-pages-manifest-candidates-v1","privateCandidates":built,
                      "sealedShellExecuted":False,"published":False},sort_keys=True),flush=True)
    return 0 if built==9 else 2

if __name__=="__main__":
    raise SystemExit(main())
