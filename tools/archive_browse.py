#!/usr/bin/env python3
"""Publish a static, paginated view of an annual archive's committed data tree."""
import argparse
from collections import defaultdict
from html import escape
from pathlib import Path, PurePosixPath
import posixpath
import re
import subprocess
from urllib.parse import quote, urlencode

CORE = "https://johnrigler.github.io/chisel/"
PAGE_SIZE = 200
MAX_BYTES = 200 * 1024 * 1024
STYLE = """html{color-scheme:light dark;font:16px system-ui,sans-serif}
body{max-width:70rem;margin:1.2rem auto;padding:0 1rem;line-height:1.5}
a{color:inherit;overflow-wrap:anywhere}nav{display:flex;gap:.6rem;flex-wrap:wrap}
ul{list-style:none;padding:0}li{padding:.45rem 0;border-bottom:1px solid #8883}
small{opacity:.7}h1{font-size:1.35rem;overflow-wrap:anywhere}
.record{font-family:monospace}footer{margin-top:1.5rem}"""

def anchor(url, label, css=""):
    return '<a href="' + escape(url, quote=True) + '"' + (
        ' class="' + css + '"' if css else '') + '>' + escape(label) + '</a>'

def local(source, target):
    return quote(posixpath.relpath(str(target), str(source)), safe="/")

def sorted_names(names):
    return sorted(names, key=lambda s: (0, int(s), s) if s.isdecimal()
                  else (1, s.casefold(), s))

def render(title, body, extra=""):
    return ('<!doctype html><html lang="en"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>' + escape(title) + '</title><style>' + STYLE + '</style>'
            '</head><body>' + body + extra + '</body></html>\n')

# Optional compatibility with old Chisel query URLs. Directory browsing itself
# has no scripts, external styles, API requests, or application dependencies.
LEGACY = """<script>const u=new URL(location.href);
if(u.searchParams.has('txid')||u.searchParams.has('mode')||u.searchParams.has('coin')||u.searchParams.has('opreturn')||u.hash){
const target=new URL('https://johnrigler.github.io/chisel/');
target.search=u.search;target.hash=u.hash;location.replace(target.href);
}</script>"""

def build(paths, output, repo, revision):
    if not re.fullmatch(r"johnrigler/chisel_(?:\d{4}|legacy)", repo):
        raise ValueError("Not an annual archive repository")
    if not re.fullmatch(r"[0-9a-f]{40}", revision):
        raise ValueError("Expected a full Git commit SHA")
    output = Path(output)
    output.mkdir(parents=True, exist_ok=False)
    root = PurePosixPath(".")
    children = defaultdict(set)
    files = defaultdict(set)
    for name in paths:
        p = PurePosixPath(name)
        if (p.is_absolute() or len(p.parts) < 2 or p.parts[0] != "data"
            or any(x in (".", "..") or x.startswith(".") for x in p.parts)
            or p.suffix.lower() in (".html", ".htm")):
            continue
        files[p.parent].add(p.name)
        for parent in p.parents:
            if parent == root:
                break
            children[parent.parent].add(parent.name)
    raw = "https://raw.githubusercontent.com/" + repo + "/" + revision + "/"
    dirs = {root} | set(children) | set(files)
    byte_count = 0
    page_count = 0
    def write(path, content):
        nonlocal byte_count, page_count
        size = len(content.encode("utf-8"))
        byte_count += size
        page_count += 1
        if byte_count > MAX_BYTES:
            raise ValueError("Static archive exceeds publication budget")
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")
    for folder in sorted(dirs, key=str):
        title = repo.split("/")[1] + ("/" + str(folder) if folder != root else "")
        crumbs = [anchor(local(folder, root / "index.html"), repo.split("/")[1])]
        for parent in reversed(list(folder.parents)):
            if parent != root:
                crumbs.append(anchor(local(folder, parent / "index.html"), parent.name))
        if folder != root:
            crumbs.append(escape(folder.name))
        nav = "<nav>" + " / ".join(crumbs) + "</nav>"
        nav += "<nav>" + anchor(CORE, "Open Chisel") + " " + anchor(
            "https://github.com/" + repo + "/tree/" + revision +
            ("/" + quote(str(folder), safe="/") if folder != root else ""), "GitHub source") + "</nav>"
        if folder != root:
            nav += "<p>" + anchor(local(folder, folder.parent / "index.html"), "../ Parent") + "</p>"
        rows = []
        for child in sorted_names(children[folder]):
            rows.append(anchor(quote(child, safe="") + "/index.html", child + "/"))
        for name in sorted_names(files[folder]):
            p = folder / name
            url = raw + quote(str(p), safe="/")
            row = anchor(url, name, "record" if re.fullmatch(r"(?:0x)?[a-fA-F0-9]{64}\.json", name) else "")
            if (len(p.parts) >= 4 and p.parts[:2] == ("data", "transactions")
                and re.fullmatch(r"(?:0x)?[a-fA-F0-9]{64}\.json", name)):
                query = urlencode({"mode": "portal", "coin": p.parts[2], "txid": p.stem, "data": url})
                row += " · " + anchor(CORE + "?" + query, "View in Chisel")
            rows.append(row)
        pages = max(1, (len(rows) + PAGE_SIZE - 1) // PAGE_SIZE)
        def filename(i):
            return "index.html" if i == 0 else f"page-{i+1}.html"
        for i in range(pages):
            body = nav + "<h1>" + escape(title) + "/</h1>"
            if folder == root:
                body += "<p>Static archive of committed ledger data. Select a directory to drill down.</p>"
                chains = children[PurePosixPath("data/transactions")]
                if chains:
                    body += "<nav>" + " ".join(anchor("data/transactions/" + quote(c, safe="") +
                        "/index.html", c) for c in sorted_names(chains)) + "</nav>"
            body += f"<p>{len(children[folder]):,} directories · {len(files[folder]):,} files</p>"
            if pages > 1:
                pager = []
                if i:
                    pager.append(anchor(filename(i-1), "Previous"))
                pager.append(f"Page {i+1} of {pages}")
                if i+1 < pages:
                    pager.append(anchor(filename(i+1), "Next"))
                body += "<nav>" + " · ".join(pager) + "</nav>"
            body += "<ul>" + "".join("<li>" + r + "</li>" for r in rows[i*PAGE_SIZE:(i+1)*PAGE_SIZE]) + "</ul>"
            if pages > 1:
                body += "<nav>" + " · ".join(pager) + "</nav>"
            body += "<footer><small>Snapshot " + escape(revision[:12]) + "</small></footer>"
            write(output / folder / filename(i), render(title, body, LEGACY if folder == root and i == 0 else ""))
    # Preserve existing entry points without shipping another Chisel copy.
    write(output / "portal.html", render("Chisel", "<h1>Chisel</h1><p>" + anchor(CORE, "Open current Chisel") +
          "</p><p>" + anchor("index.html", "Archive directory") + "</p>", LEGACY))
    for name in ("browse.html", "directory.html"):
        write(output / name, render("Archive directory", '<meta http-equiv="refresh" content="0;url=index.html">' +
              anchor("index.html", "Archive directory")))
    write(output / "service-worker.js",
          "self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));\n"
          "self.addEventListener('activate',e=>e.waitUntil((async()=>{"
          "const prefix='chisel-archive-" + repo.split("/")[1] + "-shell-';"
          "for(const k of await caches.keys())if(k.startsWith(prefix))await caches.delete(k);"
          "await self.clients.claim();await self.registration.unregister();})()));\n")
    (output / ".nojekyll").touch()
    print(f"{page_count:,} static files; {byte_count:,} bytes; {len(dirs):,} directories")

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("checkout", type=Path)
    p.add_argument("output", type=Path)
    p.add_argument("repository")
    args = p.parse_args()
    revision = subprocess.check_output(["git", "-C", str(args.checkout), "rev-parse", "HEAD"], text=True).strip()
    entries = subprocess.check_output(["git", "-C", str(args.checkout), "ls-tree", "-r", "-z", revision, "--", "data"])
    paths = []
    for entry in entries.split(b"\0"):
        if entry:
            meta, path = entry.split(b"\t", 1)
            if meta.split()[0] in (b"100644", b"100755"):
                paths.append(path.decode("utf-8"))
    build(paths, args.output, args.repository, revision)

if __name__ == "__main__":
    main()
