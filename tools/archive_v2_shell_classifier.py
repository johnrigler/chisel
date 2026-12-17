"""Classify shell shapes without evaluation or returning source-derived strings."""
import ast
import hashlib
import re

BARE=re.compile(r"python3[ \t]+(?P<path>[A-Za-z0-9_][A-Za-z0-9_.-]*(?:/[A-Za-z0-9_][A-Za-z0-9_.-]*)*\.py)")
INLINE=re.compile(r"(^|[;&|\n])[ \t]*python(?:3)?(?:[ \t]+-[A-Za-z]+)*[ \t]+(?:-c(?:[ \t]|$)|-(?:[ \t]|$))")
DYNAMIC=re.compile(r"\$\(|\$\{|\$[A-Za-z0-9_]|[\x60]|(?:^|[ \t])[<>]\(")

def classify_shell(text, trusted=()):
    """trusted tuples: (public command's relative path, public bytes, SHA256)."""
    out={"kind":"unknown","trustedPublicSourceMatched":False,
         "manifestLiteral":False,"coreLiteral":False,"possibleExecution":False,
         "parityProven":False}
    if not isinstance(text,str) or len(text)>65536 or "\x00" in text:
        return out
    shell=text.strip(" \t\r\n")
    exact=BARE.fullmatch(shell)
    if exact:
        out["kind"]="bare-relative-python"
        for path,source,digest in trusted:
            if (exact["path"]!=path or not isinstance(source,bytes) or len(source)>65536 or
                    hashlib.sha256(source).hexdigest()!=digest):
                continue
            try: tree=ast.parse(source)
            except (ValueError,SyntaxError,RecursionError): return out
            out["trustedPublicSourceMatched"]=True
            for node in ast.walk(tree):
                if isinstance(node,ast.Constant) and isinstance(node.value,str):
                    out["manifestLiteral"] |= node.value in ("archive.json","archive-layout.json")
                    out["coreLiteral"] |= node.value in ("core","ref","repository","johnrigler/chisel")
                if isinstance(node,ast.Call):
                    out["possibleExecution"]=True # calls, not inferred semantic effects
            break
    elif "<<" in shell or INLINE.search(shell):
        out["kind"]="inline-or-heredoc"
    elif DYNAMIC.search(shell):
        out["kind"]="substitution-or-expansion"
    elif any(c in shell for c in "\n;|&><"):
        out["kind"]="compound-or-redirected"
    return out

