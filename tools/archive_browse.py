#!/usr/bin/env python3
"""Publish a static, paginated view of an annual archive's committed data tree."""
import argparse
from collections import defaultdict
from html import escape
from pathlib import Path, PurePosixPath
import posixpath
import json
import os
import shutil
from urllib.request import Request, urlopen
import re
import subprocess
from urllib.parse import quote, urlencode

CORE = "https://johnrigler.github.io/chisel/"
PAGE_SIZE = 200
MAX_BYTES = 200 * 1024 * 1024
STYLE = """html{color-scheme:light dark;font:16px system-ui,sans-serif}
body{max-width:96rem;margin:1.2rem auto;padding:0 1rem;line-height:1.5}
a{color:inherit;overflow-wrap:anywhere}nav{display:flex;gap:.6rem;flex-wrap:wrap}
ul{list-style:none;padding:0}li{padding:.45rem 0;border-bottom:1px solid #8883}
small{opacity:.7}h1{font-size:1.35rem;overflow-wrap:anywhere}
.record{font-family:monospace}footer{margin-top:1.5rem}
.entry{display:grid;grid-template-columns:minmax(0,1fr) 8rem;gap:.5rem;align-items:baseline}
.size{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.directory-layout{display:grid;grid-template-columns:minmax(0,2fr) minmax(15rem,1fr);gap:2rem;align-items:start}
.summary{border-left:1px solid #8885;padding-left:1rem;overflow-wrap:anywhere}.summary dt{opacity:.75}.summary dd{margin:0 0 .6rem;font-weight:600}
@media(max-width:700px){.directory-layout{grid-template-columns:1fr;gap:1rem}.summary{border-left:0;padding-left:0}}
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

def render(title, body, extra="", stylesheet="archive.css"):
    return ('<!doctype html><html lang="en"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>' + escape(title) + '</title><link rel="stylesheet" href="' + escape(stylesheet, quote=True) + '">'
            '</head><body>' + body + extra + '</body></html>\n')

# Optional compatibility with old Chisel query URLs. Directory browsing itself
# has no application dependencies; all pages share one archive-local stylesheet.
LEGACY = """<script>const u=new URL(location.href);
if(u.searchParams.has('txid')||u.searchParams.has('mode')||u.searchParams.has('coin')||u.searchParams.has('opreturn')||u.hash){
const target=new URL('https://johnrigler.github.io/chisel/');
target.search=u.search;target.hash=u.hash;location.replace(target.href);
}</script>"""

VIEWER = """<h1>JSON viewer</h1><nav><a href="index.html">Archive home</a>
<a id="raw" hidden>Raw JSON file</a><a id="parent" hidden>Parent directory</a></nav>
<p id="status" role="status">Loading…</p>
<nav><button id="pretty" disabled>Pretty print</button><button id="original" disabled>Original text</button><button id="download" disabled>Download original</button></nav>
<pre id="content"></pre><noscript>Enable JavaScript to format JSON, or use the Raw JSON link in the directory.</noscript>"""
VIEWER_JS = r"""'use strict';
const params = new URLSearchParams(location.search);
const path = params.get('path') || '';
const status = document.getElementById('status');
const output = document.getElementById('content');
const pretty = document.getElementById('pretty');
const original = document.getElementById('original');
const download = document.getElementById('download');
let source = '', originalBlob;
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
  const generated = params.get('summary') === '1';
  if (!(path.startsWith('data/') || (generated && path === 'summary.json')) ||
      (generated && path.split('/').pop() !== 'summary.json') || !path.toLowerCase().endsWith('.json') ||
      path.split('/').some(p => !p || p === '.' || p === '..' || p.startsWith('.'))) {
    status.textContent = 'Invalid JSON path.'; return;
  }
  const encoded = path.split('/').map(encodeURIComponent);
  const url = (generated ? './' : RAW_BASE) + encoded.join('/');
  const raw = document.getElementById('raw');
  raw.href = url; raw.hidden = false;
  const parent = document.getElementById('parent');
  const parentParts = (params.get('parent') || '').split('/');
  const validParent = parentParts[0] === 'data' && parentParts.every(p => p && p !== '.' && p !== '..' && !p.startsWith('.'));
  const parentPath = validParent ? parentParts.map(encodeURIComponent) : encoded.slice(0, -1);
  parent.href = (parentPath.length ? parentPath.join('/') + '/' : './') + 'index.html'; parent.hidden = false;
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
    const chunks = [], binary = []; let bytes = 0;
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        throw new Error('File exceeds the 16 MiB inline viewer limit; use Raw JSON');
      }
      binary.push(value);
      chunks.push(decoder.decode(value, {stream:true}));
    }
    source = chunks.join('') + decoder.decode();
    originalBlob = new Blob(binary, {type:'application/json'});
    original.disabled = pretty.disabled = download.disabled = false;
    showPretty();
  } catch (error) { status.textContent = error.message; }
}
pretty.addEventListener('click', showPretty);
original.addEventListener('click', () => {
  output.textContent = source; status.textContent = 'Original JSON text.';
});
download.addEventListener('click', () => {
  if (!originalBlob) return;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(originalBlob); a.download = path.split('/').pop();
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
load();
"""

MVC_VIEWER = """<h1>Native MVC transaction</h1><nav><a href="index.html">Archive home</a>
<a id="raw" hidden>Raw binary</a><a id="parent" hidden>Parent directory</a></nav>
<p id="status" role="status">Loading…</p><pre id="content"></pre>
<noscript>Enable JavaScript to decode the native transaction.</noscript>"""
MVC_VIEWER_JS = r"""'use strict';
// Network serialization, not a new container format. No signing or server dependency.
async function decodeMVC(raw) {
  let offset=0;
  const view=new DataView(raw.buffer,raw.byteOffset,raw.byteLength);
  const take=n=>{
    if(!Number.isSafeInteger(n)||n<0||n>raw.length-offset)throw Error('Truncated transaction');
    const result=raw.subarray(offset,offset+n);offset+=n;return result;
  };
  const integer=n=>{
    const start=offset;take(n);
    if(n===1)return BigInt(view.getUint8(start));
    if(n===2)return BigInt(view.getUint16(start,true));
    if(n===4)return BigInt(view.getUint32(start,true));
    return view.getBigUint64(start,true);
  };
  const compact=()=>{
    const first=Number(integer(1));
    if(first<253)return first;
    const n=integer(first===253?2:first===254?4:8);
    if(n<(first===253?253n:first===254?65536n:4294967296n)||n>BigInt(Number.MAX_SAFE_INTEGER))throw Error('Invalid CompactSize');
    return Number(n);
  };
  const hex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
  const concat=chunks=>{
    const result=new Uint8Array(chunks.reduce((n,x)=>n+x.length,0));
    let i=0;for(const chunk of chunks){result.set(chunk,i);i+=chunk.length;}return result;
  };
  const sha=async b=>new Uint8Array(await crypto.subtle.digest('SHA-256',b));
  const dsha=async b=>sha(await sha(b));
  const little=n=>{const b=new Uint8Array(4);new DataView(b.buffer).setUint32(0,n,true);return b;};
  const versionBytes=take(4),version=view.getInt32(0,true);
  const inputCount=compact(),vin=[],vout=[],ins=[],unlocks=[],outs=[];
  if(!inputCount||inputCount>Math.floor((raw.length-offset)/41))throw Error('Invalid input count');
  for(let i=0;i<inputCount;i++){
    const prev=take(36),script=take(compact()),sequence=take(4);
    const prevView=new DataView(prev.buffer,prev.byteOffset,36);
    const txid=hex(Uint8Array.from(prev.subarray(0,32)).reverse()),voutIndex=prevView.getUint32(32,true);
    const input={txid,vout:voutIndex,scriptSig:{hex:hex(script)},sequence:new DataView(sequence.buffer,sequence.byteOffset,4).getUint32(0,true)};
    if(/^0{64}$/.test(txid)&&voutIndex===0xffffffff)input.coinbase=hex(script);
    vin.push(input);
    if(version>=10){ins.push(prev,sequence);unlocks.push(await sha(script));}
  }
  const outputCount=compact();
  if(!outputCount||outputCount>Math.floor((raw.length-offset)/9))throw Error('Invalid output count');
  for(let i=0;i<outputCount;i++){
    const amount=take(8),sat=new DataView(amount.buffer,amount.byteOffset,8).getBigInt64(0,true),script=take(compact());
    if(sat<0n)throw Error('Negative output');
    const spk={hex:hex(script)};
    if(script[0]===0x6a||(script[0]===0&&script[1]===0x6a))spk.type='nulldata';
    // Decimal strings preserve full integer precision across JavaScript and JSON.
    vout.push({n:i,valueSat:sat.toString(),scriptPubKey:spk});
    if(version>=10)outs.push(amount,await sha(script));
  }
  const lock=take(4);
  if(offset!==raw.length)throw Error('Trailing transaction bytes');
  const digest=version>=10?await dsha(concat([versionBytes,lock,little(inputCount),little(outputCount),await sha(concat(ins)),await sha(concat(unlocks)),await sha(concat(outs))])):await dsha(raw);
  return {coin:'mvc',txid:hex(digest.slice().reverse()),version,size:raw.length,vin,vout,
          locktime:new DataView(lock.buffer,lock.byteOffset,4).getUint32(0,true),txidAlgorithm:version>=10?'mvc-metatxid':'sha256d'};
}
if(typeof module!=='undefined')module.exports={decodeMVC};
if(typeof document!=='undefined') (async()=>{
  const status=document.getElementById('status'),output=document.getElementById('content');
  const params=new URLSearchParams(location.search),path=params.get('path')||'';
  const parts=path.split('/');
  if(parts.slice(0,3).join('/')!=='data/transactions/mvc'||parts.length<5||
     parts.some(p=>!p||p==='.'||p==='..'||p.startsWith('.'))||!/^[0-9a-f]{64}\.tx$/.test(parts.at(-1))){
    status.textContent='Invalid native MVC transaction path.';return;
  }
  const enc=p=>p.split('/').map(encodeURIComponent).join('/');
  const url=RAW_BASE+enc(path);
  const link=document.getElementById('raw');link.href=url;link.hidden=false;
  const parent=params.get('parent')||parts.slice(0,-1).join('/');
  if(parent.startsWith('data/')&&parent.split('/').every(p=>p&&p!=='.'&&p!=='..'&&!p.startsWith('.'))){
    const up=document.getElementById('parent');up.href=enc(parent)+'/index.html';up.hidden=false;
  }
  try{
    const response=await fetch(url);
    if(!response.ok||!response.body)throw Error('Unable to retrieve native transaction (HTTP '+response.status+')');
    const limit=16*1024*1024;
    const reader=response.body.getReader(),chunks=[];let size=0;
    for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;
      if(size>limit){await reader.cancel();throw Error('Inline viewer limit is 16 MiB; use Raw binary.');}chunks.push(value);}
    const raw=new Uint8Array(size);let i=0;for(const c of chunks){raw.set(c,i);i+=c.length;}
    const decoded=await decodeMVC(raw);
    if(decoded.txid!==parts.at(-1).slice(0,-3))throw Error('Transaction ID does not match filename');
    output.textContent=JSON.stringify(decoded,null,2);
    status.textContent='Transaction ID verified. Block inclusion is not verified by this viewer.';
    document.title=decoded.txid;
  }catch(e){status.textContent=e.message;}
})();
"""

DIRECTORY_JS = r"""'use strict';
(() => {
  const data = JSON.parse(document.getElementById('directory-data').textContent);
  const info = data.info, parts = info.path ? info.path.split('/') : [];
  const root = new URL('./', document.currentScript.src);
  const enc = p => p.split('/').map(encodeURIComponent).join('/');
  const site = p => new URL(enc(p), root).href;
  const rawBase = 'https://raw.githubusercontent.com/' + info.repository + '/' + info.sourceRevision + '/';
  const raw = p => data.portable ? site(p) : rawBase + enc(p);
  const core = 'https://johnrigler.github.io/chisel/';
  const fmt = n => typeof n === 'number' ? n.toLocaleString('en-US') : n;
  const add = (parent, tag, value, cls) => {
    const el = document.createElement(tag);
    if (value !== undefined) el.textContent = value;
    if (cls) el.className = cls;
    parent.append(el); return el;
  };
  const link = (parent, href, label, cls) => {
    const a = add(parent, 'a', label, cls); a.href = href; return a;
  };
  const sep = parent => parent.append(' · ');
  const viewer = (p, summary=false) => site('json.html') + '?' + new URLSearchParams({
    path:p, ...(summary ? {summary:'1'} : {parent:info.path})
  });
  const home = document.getElementById('directory');
  let nav = add(home,'nav');
  link(nav,site('index.html'),info.repository.split('/')[1]);
  parts.forEach((part,i) => {
    nav.append(' / ');
    if (i === parts.length-1) nav.append(part);
    else link(nav,site(parts.slice(0,i+1).join('/')+'/index.html'),part);
  });
  nav = add(home,'nav');
  link(nav,core,'Open Chisel'); sep(nav);
  // A displayed partition may combine several legacy physical directories.
  link(nav,'https://github.com/'+info.repository+'/tree/'+info.sourceRevision+
    (data.sourceFolder ? '/'+enc(data.sourceFolder) : ''),'GitHub source');
  if (parts.length) {
    const parent = parts.slice(0,-1).join('/');
    link(add(home,'p'),site((parent ? parent+'/' : '')+'index.html'),'../ Parent');
  }
  add(home,'h1',info.repository.split('/')[1]+(info.path?'/'+info.path:'')+'/');
  if (!parts.length) {
    add(home,'p','Static archive of committed ledger data. Select a directory to drill down.');
    const chains = add(home,'nav');
    for (const coin of Object.keys(info.currencies || {})) link(chains,site('data/transactions/'+coin+'/index.html'),coin);
  }
  const layout = add(home,'div',undefined,'directory-layout');
  const section = add(layout,'section');
  add(section,'p',fmt(info.directories)+' directories · '+fmt(info.directFiles)+' files');
  const controls = add(section,'nav');
  const name = add(controls,'button','Name'), largest = add(controls,'button','Size ↓'), smallest = add(controls,'button','Size ↑');
  const pager = add(section,'nav');
  const prev = add(pager,'button','Previous'), label = add(pager,'span'), next = add(pager,'button','Next');
  const header = add(section,'div',undefined,'entry');
  add(header,'strong','Name'); add(header,'strong','Bytes','size');
  const list = add(section,'ul'); list.id='entries';
  const entries = [...data.dirs.map(row=>({row,dir:true})), ...data.files.map(row=>({row,dir:false}))];
  let order = entries, page = Math.max(0,Math.floor(Number(new URLSearchParams(location.search).get('page'))||1)-1);
  const size = 200;
  function draw() {
    page = Math.min(page,Math.max(0,Math.ceil(order.length/size)-1));
    list.replaceChildren();
    for (const {row,dir} of order.slice(page*size,(page+1)*size)) {
      const [filename,bytes,extra] = row;
      const li = add(list,'li',undefined,'entry');
      const cell = add(li,'span');
      const path = (info.path?info.path+'/':'')+filename;
      if (dir) {
        link(cell,site(path+'/index.html'),filename+'/');
        if (extra) add(cell,'small',' · '+fmt(extra)+' records');
      } else {
        const source = extra || path;
        const isJSON = filename.toLowerCase().endsWith('.json');
        const tx = parts[0]==='data' && parts[1]==='transactions' && /^(?:0x)?[a-f0-9]{64}\.json$/i.test(filename);
        const wire = parts[0]==='data' && parts[1]==='transactions' && parts[2]==='mvc' && /^[a-f0-9]{64}\.tx$/.test(filename);
        link(cell,isJSON ? viewer(source) : wire ? site('mvc.html')+'?'+new URLSearchParams({path:source,parent:info.path}) : raw(source),filename,tx||wire?'record':undefined);
        if (isJSON || wire) {sep(cell);link(cell,raw(source),isJSON?'Raw JSON':'Raw binary');}
        if (tx) {sep(cell);link(cell,core+'?'+new URLSearchParams({mode:'portal',coin:parts[2],txid:filename.slice(0,-5),data:rawBase+enc(source)}),'View in Chisel');}
      }
      add(li,'span',bytes===null?'—':fmt(bytes),'size');
    }
    label.textContent='Page '+(page+1)+' of '+Math.max(1,Math.ceil(order.length/size));
    prev.disabled=page===0;next.disabled=(page+1)*size>=order.length;
    pager.hidden=order.length<=size;controls.hidden=entries.length<2;
  }
  function sort(desc) {
    order=[...entries].sort((a,b)=>{
      const x=a.row[1],y=b.row[1];
      if(x===null||y===null)return x===y?0:x===null?1:-1;
      return desc?y-x:x-y;
    });page=0;draw();
  }
  name.onclick=()=>{order=entries;page=0;draw();};
  largest.onclick=()=>sort(true);smallest.onclick=()=>sort(false);
  prev.onclick=()=>{page--;draw();};next.onclick=()=>{page++;draw();};
  const aside = add(layout,'aside',undefined,'summary');
  add(aside,'h2','Directory summary');
  const dl=add(aside,'dl');
  for(const [key,title] of [['coin','Blockchain'],['week','ISO week'],['blockRange','Block range'],['height','Block height'],['directories','Directories (direct)'],['files','Files (recursive)'],['preservedRecords','Preserved transaction files'],['blockInventories','Block inventories'],['archiveBytes','Archive bytes'],['unknownSizes','Files without size']]) {
    if(info[key]===undefined || (key==='unknownSizes'&&!info[key])) continue;
    add(dl,'dt',title);add(dl,'dd',fmt(info[key]));
  }
  add(add(aside,'p'),'small','Counts describe preserved files, not complete ledger coverage. Bytes exclude metadata files.');
  const summaryPath=(info.path?info.path+'/':'')+'summary.json';
  let p=add(aside,'p');add(p,'strong','summary.json');p.append(document.createElement('br'));
  link(p,viewer(summaryPath,true),'Pretty print');sep(p);link(p,site(summaryPath),'Raw');sep(p);link(p,site(summaryPath),'Download').download='summary.json';
  if(data.inventory) {
    p=add(aside,'p');add(p,'strong','block.json');p.append(document.createElement('br'));
    link(p,viewer(data.inventory),'Pretty print');sep(p);link(p,raw(data.inventory),'Raw');sep(p);link(p,viewer(data.inventory),'Download via viewer');
  }
  add(add(home,'footer'),'small','Snapshot '+info.sourceRevision.slice(0,12));
  draw();
})();
"""

def transaction_name(name):
    return bool(re.fullmatch(r"(?:(?:0x)?[a-fA-F0-9]{64}\.json|[a-f0-9]{64}\.tx)", name))

def is_record(folder, name):
    return folder.parts[:2] == ("data", "transactions") and transaction_name(name)

def summary_for(folder, children, files, sizes, rollups, repo, revision):
    names = files[folder]
    direct = [name for name in names if name not in ("summary.json", "block.json")]
    info = {"schema": "chisel-directory-summary-v1", "repository": repo,
            "path": "" if folder == PurePosixPath(".") else str(folder),
            "sourceRevision": revision, "directories": len(children[folder]),
            "directFiles": len(direct), "files": len(direct),
            "archiveBytes": sum(sizes.get(str(folder / n), 0) for n in direct),
            "unknownSizes": sum(str(folder / n) not in sizes for n in direct),
            "preservedRecords": sum(is_record(folder, n) for n in direct),
            "blockInventories": int("block.json" in names)}
    for child in children[folder]:
        for key in ("files", "archiveBytes", "unknownSizes", "preservedRecords", "blockInventories"):
            info[key] += rollups[folder / child][key]
    if len(folder.parts) >= 3 and folder.parts[:2] == ("data", "transactions"):
        info["coin"] = folder.parts[2]
        if len(folder.parts) >= 4 and re.fullmatch(r"\d{4}-W\d{2}", folder.parts[3]):
            info["week"] = folder.parts[3]
    if folder.parts[:3] == ("data", "transactions", "mvc") and len(folder.parts) == 4 and folder.name.isdecimal():
        start = int(folder.name) * 1000
        info["blockRange"] = f"{start}–{start + 999}"
    if folder.parts[:3] == ("data", "transactions", "mvc") and len(folder.parts) == 5 and folder.name.isdecimal():
        info["height"] = int(folder.name)
    elif "block.json" in names and folder.name.isdecimal():
        info["height"] = int(folder.name)
    return info

def mvc_display_path(path):
    """Present MVC blocks in height//1000 partitions, regardless of custody layout."""
    parts = path.parts
    if parts[:3] != ("data", "transactions", "mvc"):
        return path
    tail = list(parts[3:])
    if tail and re.fullmatch(r"\d{4}-W\d{2}", tail[0]):
        tail.pop(0)
    if len(tail) == 3 and tail[0].isdecimal() and tail[1].isdecimal() and int(tail[1]) // 1000 == int(tail[0]) and (transaction_name(tail[2]) or tail[2] == "block.json"):
        return path
    if not tail or not tail[0].isdecimal():
        return path
    if len(tail) == 3 and re.fullmatch(r"[a-fA-F0-9]{2}", tail[1]) and transaction_name(tail[2]):
        tail.pop(1)
    if len(tail) == 2 and (transaction_name(tail[1]) or tail[1] == "block.json"):
        return PurePosixPath(*parts[:3], str(int(tail[0]) // 1000), *tail)
    return path


def build(paths, output, repo, revision, sizes=None, portable=False):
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
    source_paths = {}
    aliases = {}
    for name in sorted(paths):
        p = PurePosixPath(name)
        if (p.is_absolute() or len(p.parts) < 2 or p.parts[0] != "data"
            or any(x in (".", "..") or x.startswith(".") for x in p.parts)
            or p.suffix.lower() in (".html", ".htm")):
            continue
        source = p
        p = mvc_display_path(source)
        if source != p:
            for parent in source.parents:
                if parent.parts[:3] != ("data", "transactions", "mvc") or len(parent.parts) <= 3:
                    break
                tail = parent.parts[3:]
                aliases[parent] = (p.parent if tail[-1].isdecimal() or
                                   re.fullmatch(r"[a-fA-F0-9]{2}", tail[-1]) else PurePosixPath(*parent.parts[:3]))
        # Prefer canonical partitioned paths, then shorter legacy paths.
        old = source_paths.get(p)
        if old is None or (source != p, len(source.parts), str(source)) < (old != p, len(old.parts), str(old)):
            source_paths[p] = source
        files[p.parent].add(p.name)
        for parent in p.parents:
            if parent == root:
                break
            children[parent.parent].add(parent.name)
    sizes = {str(p): sizes[str(source)] for p, source in source_paths.items() if str(source) in sizes}
    raw = "https://raw.githubusercontent.com/" + repo + "/" + revision + "/"
    dirs = {root} | set(children) | set(files)
    virtual_dirs = {parent for p, source in source_paths.items() if p != source for parent in p.parents}
    rollups = {}
    for folder in sorted(dirs, key=lambda p: (-len(p.parts),str(p))):
        rollups[folder] = summary_for(folder, children, files, sizes, rollups, repo, revision)
    currency_root = PurePosixPath("data/transactions")
    rollups[root]["currencies"] = {
        coin: {key: rollups[currency_root / coin][key] for key in
               ("preservedRecords","blockInventories","archiveBytes")}
        for coin in sorted(children[currency_root])}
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
        info = rollups[folder]
        # Retain machine-readable summaries for existing Chisel consumers.
        write(output / folder / "summary.json", json.dumps(info, separators=(",", ":")) + "\n")
        title = repo.split("/")[1] + ("/" + str(folder) if folder != root else "")
        directories = []
        for child in sorted_names(children[folder]):
            sub = rollups[folder / child]
            directories.append([child, sub["archiveBytes"] if not sub["unknownSizes"] else None,
                                sub["preservedRecords"]])
        records = []
        for name in sorted_names(files[folder]):
            if name in ("summary.json", "block.json"):
                continue
            p = folder / name
            source = source_paths[p]
            records.append([name, sizes.get(str(p)), str(source) if source != p else None])
        inventory = source_paths.get(folder / "block.json")
        physical = {source_paths[folder / name].parent for name in files[folder]}
        source_folder = next(iter(physical)) if len(physical) == 1 else (folder if not physical and folder not in virtual_dirs else None)
        payload = {"info": info, "dirs": directories, "files": records, "portable": portable,
                   "inventory": str(inventory) if inventory else None,
                   "sourceFolder": str(source_folder) if source_folder is not None and source_folder != root else ""}
        body = '<main id="directory"><noscript>Enable JavaScript to browse this archive.</noscript></main>'
        # JSON script data must not contain literal HTML tag delimiters.
        encoded = json.dumps(payload, ensure_ascii=True, separators=(",", ":")).replace("<", "\\u003c")
        extra = LEGACY if folder == root else ""
        extra += '<script type="application/json" id="directory-data">' + encoded + '</script>'
        extra += '<script src="' + local(folder, root / "directory.js") + '"></script>'
        write(output / folder / "index.html", render(title, body, extra, local(folder, root / "archive.css")))
        # Preserve old bookmarks, without duplicating directory inventories.
        for i in range(1, (len(directories) + len(records) + PAGE_SIZE - 1) // PAGE_SIZE):
            href = "index.html?page=" + str(i + 1)
            write(output / folder / f"page-{i+1}.html", render("Directory page",
                  '<meta http-equiv="refresh" content="0;url=' + href + '">' + anchor(href, "Open directory page"),
                  stylesheet=local(folder, root / "archive.css")))
    for folder, target in sorted(aliases.items(), key=lambda item: str(item[0])):
        if folder in dirs:
            continue
        href = local(folder, target / "index.html")
        write(output / folder / "index.html", render("Moved archive directory",
              '<meta http-equiv="refresh" content="0;url=' + escape(href, quote=True) + '">' + anchor(href, "Open block directory"),
              stylesheet=local(folder, root / "archive.css")))
    write(output / "archive.css", STYLE + "\n")
    write(output / "json.html", render("JSON viewer", VIEWER,
          '<script>const RAW_BASE = ' + json.dumps("./" if portable else raw) + ';</script><script src="json-viewer.js"></script>'))
    write(output / "json-viewer.js", VIEWER_JS)
    write(output / "directory.js", DIRECTORY_JS)
    write(output / "mvc.html", render("Native MVC transaction", MVC_VIEWER,
          '<script>const RAW_BASE = ' + json.dumps("./" if portable else raw) + ';</script><script src="mvc-viewer.js"></script>'))
    write(output / "mvc-viewer.js", MVC_VIEWER_JS)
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
    p.add_argument("--remote-metadata", action="store_true", help="Read GitHub sizes for a blobless clone")
    p.add_argument("--portable", action="store_true", help="Copy committed data into standalone local/IPFS output")
    args = p.parse_args()
    if args.portable and args.remote_metadata:
        p.error("--portable requires a full local checkout")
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
    if paths and args.remote_metadata:
        data_tree = subprocess.check_output(["git", "-C", str(args.checkout), "rev-parse",
                                            revision + ":data"], text=True).strip()
        sizes = github_tree_sizes(args.repository, data_tree, os.environ.get("GITHUB_TOKEN"))
        missing = set(paths) - sizes.keys()
        if missing:
            raise ValueError(f"Missing GitHub blob sizes for {len(missing)} files")
    elif paths:
        local_entries = subprocess.check_output(["git", "-C", str(args.checkout), "ls-tree",
                                                "-r", "-l", "-z", revision, "--", "data"])
        for entry in local_entries.split(b"\0"):
            if entry:
                meta, path = entry.split(b"\t",1)
                fields = meta.split()
                if fields[0] in (b"100644", b"100755"):
                    sizes[path.decode("utf-8")] = int(fields[3])
    if args.portable:
        dirty = subprocess.check_output(["git", "-C", str(args.checkout), "status", "--porcelain",
                                         "--untracked-files=no", "--", "data"], text=True)
        if dirty:
            p.error("Commit or review tracked data changes before portable publication")
    build(paths, args.output, args.repository, revision, sizes, args.portable)
    if args.portable:
        for name in paths:
            path = PurePosixPath(name)
            if (path.suffix.lower() in (".html",".htm") or path.name == "summary.json" or
                any(x.startswith(".") for x in path.parts)):
                continue
            src = args.checkout / name
            if src.is_symlink() or not src.is_file():
                raise ValueError("Full clean checkout required: " + name)
            dest = args.output / name
            dest.parent.mkdir(parents=True,exist_ok=True)
            shutil.copyfile(src,dest)

if __name__ == "__main__":
    main()
