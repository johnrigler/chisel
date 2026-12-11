#!/usr/bin/env python3
"""Publish a static, paginated view of an annual archive's committed data tree."""
import argparse
from collections import defaultdict
from html import escape
from pathlib import Path, PurePosixPath
import posixpath
import json
import os
from urllib.request import Request, urlopen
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
.record{font-family:monospace}footer{margin-top:1.5rem}
.entry{display:grid;grid-template-columns:minmax(0,1fr) 8rem;gap:.5rem;align-items:baseline}
.size{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
pre{white-space:pre-wrap;overflow-wrap:anywhere}button{font:inherit;padding:.35rem .65rem}
@media(max-width:500px){.entry{grid-template-columns:minmax(0,1fr) 6rem}.size{font-size:.85rem}}"""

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

VIEWER = """<h1>JSON viewer</h1><nav><a href="index.html">Archive home</a>
<a id="raw" hidden>Raw JSON file</a><a id="parent" hidden>Parent directory</a></nav>
<p id="status" role="status">Loading…</p>
<nav><button id="pretty" disabled>Pretty print</button><button id="original" disabled>Original text</button></nav>
<pre id="content"></pre><noscript>Enable JavaScript to format JSON, or use the Raw JSON link in the directory.</noscript>"""
VIEWER_JS = r"""'use strict';
const params = new URLSearchParams(location.search);
const path = params.get('path') || '';
const status = document.getElementById('status');
const output = document.getElementById('content');
const pretty = document.getElementById('pretty');
const original = document.getElementById('original');
let source = '';
// Format only whitespace outside strings: preserve exact numeric literals,
// duplicate keys, escape sequences and all original scalar tokens.
function formatJSON(s) {
  JSON.parse(s); // Validate syntax without using its potentially rounded values.
  const tokens = s.match(/"(?:\\[\s\S]|[^"\\])*"|[{}\[\],:]|[^\s{}\[\],:"]+/g) || [];
  const parts = []; let depth = 0;
  const newline = () => '\n' + '  '.repeat(depth);
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i], prev = tokens[i-1], next = tokens[i+1];
    if (t === '{' || t === '[') {
      parts.push(t); depth++;
      if (next !== (t === '{' ? '}' : ']')) parts.push(newline());
    } else if (t === '}' || t === ']') {
      depth--;
      if (prev !== (t === '}' ? '{' : '[')) parts.push(newline());
      parts.push(t);
    } else if (t === ',') parts.push(',', newline());
    else if (t === ':') parts.push(': ');
    else parts.push(t);
  }
  return parts.join('');
}
if (typeof module !== 'undefined') module.exports = {formatJSON};
function showPretty() {
  try {
    output.textContent = formatJSON(source);
    status.textContent = 'Pretty-printed JSON (2 spaces). Original file unchanged.';
  } catch (error) {
    output.textContent = source;
    status.textContent = 'Unable to format: ' + error.message + '. Showing original.';
  }
}
async function load() {
  if (!path.startsWith('data/') || !path.toLowerCase().endsWith('.json') ||
      path.split('/').some(p => !p || p === '.' || p === '..' || p.startsWith('.'))) {
    status.textContent = 'Invalid JSON path.'; return;
  }
  const encoded = path.split('/').map(encodeURIComponent);
  const url = RAW_BASE + encoded.join('/');
  const raw = document.getElementById('raw');
  raw.href = url; raw.hidden = false;
  const parent = document.getElementById('parent');
  parent.href = encoded.slice(0, -1).join('/') + '/index.html'; parent.hidden = false;
  document.title = path.split('/').pop();
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('HTTP ' + response.status);
    // Avoid locking up a mobile browser on very large transaction blobs.
    const limit = 16 * 1024 * 1024;
    if (Number(response.headers.get('Content-Length')) > limit) {
      await response.body?.cancel();
      throw new Error('File exceeds the 16 MiB inline viewer limit; use Raw JSON');
    }
    if (!response.body) throw new Error('Streaming response unavailable; use Raw JSON');
    const reader = response.body.getReader(), decoder = new TextDecoder();
    const chunks = []; let bytes = 0;
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        throw new Error('File exceeds the 16 MiB inline viewer limit; use Raw JSON');
      }
      chunks.push(decoder.decode(value, {stream:true}));
    }
    source = chunks.join('') + decoder.decode();
    original.disabled = pretty.disabled = false;
    showPretty();
  } catch (error) { status.textContent = error.message; }
}
pretty.addEventListener('click', showPretty);
original.addEventListener('click', () => {
  output.textContent = source; status.textContent = 'Original JSON text.';
});
load();
"""

def build(paths, output, repo, revision, sizes=None):
    sizes = sizes or {}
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
        directories, records = [], []
        for child in sorted_names(children[folder]):
            directories.append((anchor(quote(child, safe="") + "/index.html", child + "/"), None))
        for name in sorted_names(files[folder]):
            p = folder / name
            url = raw + quote(str(p), safe="/")
            is_json = p.suffix.lower() == ".json"
            viewer = local(folder, root / "json.html") + "?" + urlencode({"path": str(p)})
            row = anchor(viewer if is_json else url, name, "record" if re.fullmatch(r"(?:0x)?[a-fA-F0-9]{64}\.json", name) else "")
            if is_json:
                row += " · " + anchor(url, "Raw JSON")
            if (len(p.parts) >= 4 and p.parts[:2] == ("data", "transactions")
                and re.fullmatch(r"(?:0x)?[a-fA-F0-9]{64}\.json", name)):
                query = urlencode({"mode": "portal", "coin": p.parts[2], "txid": p.stem, "data": url})
                row += " · " + anchor(CORE + "?" + query, "View in Chisel")
            records.append((row, sizes.get(str(p))))
        orders = [("name", records)]
        if any(size is not None for _, size in records):
            orders.extend([
                ("largest", sorted(records, key=lambda r: (r[1] is None, -(r[1] or 0)))),
                ("smallest", sorted(records, key=lambda r: (r[1] is None, r[1] or 0))),
            ])
        for order, ordered in orders:
            rows = directories + ordered
            pages = max(1, (len(rows) + PAGE_SIZE - 1) // PAGE_SIZE)
            def filename(i):
                if order == "name":
                    return "index.html" if i == 0 else f"page-{i+1}.html"
                return f"size-{order}.html" if i == 0 else f"size-{order}-{i+1}.html"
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
                if len(orders) > 1:
                    order_links = [("name", "Name", "index.html"),
                                   ("largest", "Size ↓", "size-largest.html"),
                                   ("smallest", "Size ↑", "size-smallest.html")]
                    body += "<nav>" + " · ".join(
                        "<strong>" + label + "</strong>" if order == key else anchor(href, label)
                        for key, label, href in order_links) + "</nav>"
                body += '<div class="entry"><strong>Name</strong><strong class="size">Bytes</strong></div><ul>'
                for row, size in rows[i*PAGE_SIZE:(i+1)*PAGE_SIZE]:
                    display = f"{size:,}" if size is not None else "—"
                    body += '<li class="entry"><span>' + row + '</span><span class="size">' + display + '</span></li>'
                body += "</ul>"
                if pages > 1:
                    body += "<nav>" + " · ".join(pager) + "</nav>"
                body += "<footer><small>Snapshot " + escape(revision[:12]) + "</small></footer>"
                write(output / folder / filename(i), render(title, body, LEGACY if folder == root and i == 0 else ""))
    write(output / "json.html", render("JSON viewer", VIEWER,
          '<script>const RAW_BASE = ' + json.dumps(raw) + ';</script><script src="json-viewer.js"></script>'))
    write(output / "json-viewer.js", VIEWER_JS)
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

def github_tree_sizes(repo, tree_sha, token=None, get=None):
    """Get blob lengths without fetching blob contents; handle truncated API trees."""
    if not re.fullmatch(r"[0-9a-f]{40}", tree_sha):
        raise ValueError("Expected data tree SHA")
    if get is None:
        def get(sha, recursive=False):
            headers = {"Accept": "application/vnd.github+json",
                       "User-Agent": "Chisel-archive-publisher"}
            if token:
                headers["Authorization"] = "Bearer " + token
            url = "https://api.github.com/repos/" + repo + "/git/trees/" + sha
            with urlopen(Request(url + ("?recursive=1" if recursive else ""), headers=headers),
                         timeout=30) as response:
                return json.load(response)
    sizes = {}
    def walk(sha, prefix):
        result = get(sha, True)
        if result.get("truncated"):
            result = get(sha, False)
            if result.get("truncated"):
                raise ValueError("GitHub returned truncated nonrecursive tree")
            for item in result["tree"]:
                if item["type"] == "tree":
                    walk(item["sha"], prefix + item["path"] + "/")
                elif item["type"] == "blob" and isinstance(item.get("size"), int):
                    sizes[prefix + item["path"]] = item["size"]
        else:
            for item in result["tree"]:
                if item["type"] == "blob" and isinstance(item.get("size"), int):
                    sizes[prefix + item["path"]] = item["size"]
    walk(tree_sha, "data/")
    return sizes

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
    if not re.fullmatch(r"johnrigler/chisel_(?:\d{4}|legacy)", args.repository):
        p.error("Not an annual archive repository")
    sizes = {}
    if paths:
        data_tree = subprocess.check_output(["git", "-C", str(args.checkout), "rev-parse",
                                            revision + ":data"], text=True).strip()
        sizes = github_tree_sizes(args.repository, data_tree, os.environ.get("GITHUB_TOKEN"))
        missing = set(paths) - sizes.keys()
        if missing:
            raise ValueError(f"Missing GitHub blob sizes for {len(missing)} files")
    build(paths, args.output, args.repository, revision, sizes)

if __name__ == "__main__":
    main()
