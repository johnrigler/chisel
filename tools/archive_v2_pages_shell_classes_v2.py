#!/usr/bin/env python3
"""Classify tokens without shell execution, expansion, reading arguments, or reporting their values."""
from pathlib import Path, PurePosixPath
import re
import shlex
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
import archive_v2_pages_shell_classes as runner

def fixed_shape(text):
    out={"kinds":[],"flags":[],"parityProven":False}
    if not isinstance(text,str) or len(text)>65536 or "\x00" in text:
        return out
    try:
        tokens=shlex.split(text,comments=True,posix=True)
    except ValueError:
        return {**out,"parseClass":"not-lexable"}
    if len(tokens)>48:
        return {**out,"parseClass":"too-many-tokens"}
    for token in tokens:
        p=PurePosixPath(token)
        if re.fullmatch(r'(?:[^ ]*/)?python(?:3(?:\.[0-9]+)?)?',token):
            kind="python"
        elif re.fullmatch(r'[A-Za-z0-9_./-]+\.py',token):
            kind="relative-script" if not p.is_absolute() and ".." not in p.parts else "external-script"
        elif token in ("archive.json","./archive.json","archive/archive.json","./archive/archive.json"):
            kind="archive-manifest"
        elif token in ("core","./core","core/","./core/"):
            kind="core-destination"
        elif token in ("-I","-B","-u","-m","-c","-"):
            kind={"-m":"module-mode","-c":"inline-mode","-":"stdin-mode"}.get(token,"python-option")
        elif token.startswith("--"):
            kind="named-option-with-value" if "=" in token else "named-option"
        elif any(s in token for s in ("$(","$"+"{",chr(96))):
            kind="expansion-like"
        elif token in ("&&","||",">",">>","|",";","<<"):
            kind="shell-operator"
        elif len(token)<200 and re.fullmatch(r'[A-Za-z][A-Za-z0-9_.]*',token):
            kind="simple-word"
        else:
            kind="other"
        out["kinds"].append(kind)
    for label,marker in [("continuation","\\\n"),("multiline","\n"),("redirect-like",">"),
                         ("statement-separator",";"),("assignment","="),("workflow-expression","$"+"{{")]:
        if marker in text.strip():
            out["flags"].append(label)
    return out

if __name__ == "__main__":
    runner.classify_shell=fixed_shape
    raise SystemExit(runner.main())
