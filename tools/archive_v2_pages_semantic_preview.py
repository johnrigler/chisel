#!/usr/bin/env python3
"""Private YAML merge preview; never execute or publish workflow candidates."""
import argparse
import json
from pathlib import Path
import re

MISSING=object()


def equal(a,b):
    return type(a) is type(b) and a==b


def steps(items):
    out={}
    for step in items:
        if not isinstance(step,dict):
            raise ValueError("non-object step")
        token=next((f"{k}:{step[k]}" for k in ("id","name","uses")
                    if isinstance(step.get(k),str) and step[k]),None)
        if not token or token in out:
            raise ValueError("unnamed or ambiguous step")
        out[token]=step
    return out


def merge(base,public,local,path=()):
    if equal(public,local) or equal(local,base):return public,[]
    if equal(public,base):return local,[]
    if all(isinstance(v,dict) for v in (base,public,local)):
        out={}; conflicts=[]
        for key in sorted(base.keys()|public.keys()|local.keys(),key=str):
            m,e=merge(base.get(key,MISSING),public.get(key,MISSING),local.get(key,MISSING),(*path,key))
            if m is not MISSING:out[key]=m
            conflicts.extend(e)
        return out,conflicts
    if path and path[-1]=="steps" and all(isinstance(v,list) for v in (base,public,local)):
        try:a,b,c=map(steps,(base,public,local))
        except ValueError:return public,[path]
        out={}; conflicts=[]
        for key in sorted(a.keys()|b.keys()|c.keys()):
            m,e=merge(a.get(key,MISSING),b.get(key,MISSING),c.get(key,MISSING),(*path,key))
            if m is not MISSING:out[key]=m
            conflicts.extend(e)
        # Honor both proposed orderings. Cycles cannot be merged safely.
        edges={n:set() for n in out}
        order=list(dict.fromkeys([*b,*c]))
        for seq in (b,c):
            f=[k for k in seq if k in out]
            for x,y in zip(f,f[1:]):edges[y].add(x)
        result=[]
        while edges:
            n=next((n for n in order if n in edges and not edges[n]),None)
            if n is None:return public,[*conflicts,(*path,"order")]
            result.append(out[n]);del edges[n]
            for rest in edges.values():rest.discard(n)
        return result,conflicts
    return public,[path]


def load_yaml(path,yaml):
    if path.is_symlink() or path.stat().st_size>128*1024:
        raise ValueError("unsafe workflow operand")
    text=path.read_text(encoding="utf-8")
    if any(isinstance(e,yaml.events.AliasEvent) for e in yaml.parse(text)):
        raise ValueError("YAML aliases require review")
    class Loader(yaml.SafeLoader):
        pass
    Loader.yaml_implicit_resolvers={ch:[e for e in es if e[0]!="tag:yaml.org,2002:bool"]
                                   for ch,es in yaml.SafeLoader.yaml_implicit_resolvers.items()}
    Loader.add_implicit_resolver("tag:yaml.org,2002:bool",re.compile(r"^(?:true|false)$",re.I),list("tTfF"))
    def strict_mapping(loader,node):
        result={}
        for k,v in loader.construct_pairs(node):
            if not isinstance(k,str) or k in result:raise ValueError("non-text or duplicate key")
            result[k]=v
        return result
    Loader.add_constructor("tag:yaml.org,2002:map",strict_mapping)
    doc=yaml.load(text,Loader=Loader)
    if not isinstance(doc,dict) or not isinstance(doc.get("jobs"),dict):
        raise ValueError("unexpected workflow structure")
    return doc


def process(preview,state,year,yaml):
    src=preview/f"chisel_{year}"
    choices=[]
    for a in sorted(src.glob("conflict-*-ancestor.sealed")):
        stem=a.name.removesuffix("-ancestor.sealed")
        try:choices.append((load_yaml(a,yaml),load_yaml(src/f"{stem}-local.sealed",yaml)))
        except (ValueError,yaml.YAMLError):continue
    if len(choices)!=1:raise ValueError("workflow operands not unique")
    a,c=choices[0]
    b=load_yaml(src/"candidate-after-local-commit-base.yml",yaml)
    merged,conflicts=merge(a,b,c)
    if merged.get("permissions")!=b.get("permissions"):
        conflicts.append(("permissions","changed"))
    out=state/f"chisel_{year}";out.mkdir(mode=0o700)
    with (out/"semantic-preview.yml").open("x",encoding="utf-8") as f:
        yaml.safe_dump(merged,f,sort_keys=False,allow_unicode=True)
    with (out/"unresolved-paths.json").open("x",encoding="utf-8") as f:
        json.dump(conflicts,f,ensure_ascii=True)
    groups={g:sum(bool(p) and p[0]==g for p in conflicts) for g in ("on","jobs","permissions","concurrency")}
    return {"year":year,"status":"clean-preview" if not conflicts else "review-needed",
            "unresolvedCount":len(conflicts),"unresolvedGroups":groups,"published":False}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--preview",type=Path,required=True)
    p.add_argument("--state",type=Path,required=True)
    a=p.parse_args()
    for root in (a.preview,a.state):
        if not root.is_dir() or root.is_symlink() or root.stat().st_mode&0o077:
            raise SystemExit("private directories required")
    try:import yaml
    except ImportError:
        print(json.dumps({"summary":"archive-v2-pages-semantic-preview-v1","status":"yaml-parser-unavailable","published":False}),flush=True)
        return 2
    count=0
    for year in (2019,2020,2021,2022,2027):
        try:result=process(a.preview,a.state,year,yaml)
        except (OSError,ValueError,TypeError,yaml.YAMLError) as e:
            result={"year":year,"status":"review-needed","reason":type(e).__name__,"published":False}
        print(json.dumps(result,sort_keys=True),flush=True)
        count+=result["status"]=="clean-preview"
    print(json.dumps({"summary":"archive-v2-pages-semantic-preview-v1","cleanPreviews":count,"published":False}),flush=True)
    return 0 if count==5 else 2


if __name__=="__main__":
    raise SystemExit(main())
