"""Read-only V2 site builder; marker and Git tree are always revision-pinned."""
from collections import defaultdict
import hashlib
import json
from pathlib import Path
import re
import subprocess

MARKER = "archive-layout.json"
SCHEMA = {"schema": "chisel-archive-layout-v2", "pathBase": "root"}
COINS = frozenset("bitcoin bsv mvc litecoin digibyte dogecoin ravencoin xec evm litecoinTestnet bsvTestnet".split())
INT = re.compile(r"0|[1-9][0-9]*")
TX = re.compile(r"([0-9a-f]{64})\.(tx|json|meta\.json)")


def strict_marker(raw):
    def pairs(items):
        value = dict(items)
        if len(value) != len(items):
            raise ValueError("Duplicate layout marker key")
        return value
    if len(raw) > 1024 or json.loads(raw, object_pairs_hook=pairs) != SCHEMA:
        raise ValueError("Invalid archive layout marker")


def coordinates(path):
    pieces = path.split("/")
    if not pieces or pieces[0] not in COINS:
        return None
    network = pieces[0]
    if network == "evm":
        if len(pieces) != 5 or not re.fullmatch(r"[1-9][0-9]*", pieces[1]):
            return None
        network += "/" + pieces.pop(1)
    if len(pieces) != 4:
        return None
    partition, block, filename = pieces[1:]
    if (not INT.fullmatch(partition) or not INT.fullmatch(block)
            or len(block) > 16 or int(block) > (1 << 53)-1 or int(partition) != int(block)//1000):
        return None
    match = TX.fullmatch(filename)
    if match:
        return network, int(block), match[1], match[2]
    if filename in ("archive.json", "block.json"):
        return network, int(block), None, filename
    return None


def inventory(entries):
    networks = defaultdict(lambda: defaultdict(dict))
    accepted = []
    for mode, name in entries:
        if name == "data/transactions" or name.startswith(("data/transactions/", "ecash/")):
            raise ValueError("Multiple custody layouts in V2 tree")
        parsed = coordinates(name)
        if not parsed:
            if name.split("/")[0] in COINS:
                raise ValueError("Noncanonical file in V2 custody tree")
            continue
        if mode not in {"100644", "100755"}:
            raise ValueError("Nonregular file in root custody")
        network, height, txid, fmt = parsed
        if txid and fmt != "meta.json":
            networks[network][height][txid] = networks[network][height].get(txid, 0) | (1 if fmt == "tx" else 2)
        accepted.append(name)
    return networks, accepted



DISPLAY_KINDS = {"text", "json", "yaml", "code", "image", "file", "encrypted"}
# Same withdrawn-content fingerprint as the shared reader. Never project its
# metadata into a public summary; no raw transaction content is read here.
WITHDRAWN = {"5bd022144af5c5a045aa333a8fad82b9870027ff13b74a77510040c6129c8dd4"}

def block_summaries(catalog, networks):
    result = defaultdict(dict)
    def bounded(value, limit):
        return re.sub(r"[\ud800-\udfff]", "\ufffd", value[:limit]) if isinstance(value, str) else ""
    for row in catalog.get("transactions", []):
        if not isinstance(row, dict) or row.get("archivePathBase") != "root":
            continue
        path = row.get("rawPath")
        loc = coordinates(path) if isinstance(path, str) else None
        if not loc or loc[2] is None or loc[3] not in {"tx", "json"}:
            continue
        network, height, txid, fmt = loc
        mask = networks.get(network, {}).get(height, {}).get(txid, 0)
        if not mask & (1 if fmt == "tx" else 2) or row.get("txid") != txid:
            continue
        summary = row.get("summary")
        if not isinstance(summary, dict) or summary.get("txid") != txid or summary.get("blockHeight") != height:
            continue
        if hashlib.sha256(("chisel-restriction-v1:" + txid).encode()).hexdigest() in WITHDRAWN:
            continue
        kind = summary.get("recordKind")
        if not isinstance(kind, str) or kind not in DISPLAY_KINDS:
            continue
        item = {"kind": kind}
        title = bounded(summary.get("title"), 120)
        text = bounded(summary.get("opReturnText"), 240)
        rtype = summary.get("recordType")
        label = bounded(rtype.get("name"), 100) if isinstance(rtype, dict) else ""
        if title: item["title"] = title
        if text and kind in {"text", "json", "yaml", "code"}: item["text"] = text
        if label: item["label"] = label
        size = summary.get("transactionBytes")
        if isinstance(size, int) and not isinstance(size, bool) and size >= 0: item["bytes"] = size
        key = (network, height)
        if txid in result[key] and result[key][txid] != item:
            # Conflicting presentation metadata must not be merged.
            result[key][txid] = None
        else:
            result[key][txid] = item
    return result


def build(checkout, output, repo, revision, portable=False):
    from archive_browse import render, STYLE, MAX_BYTES
    if not re.fullmatch(r"johnrigler/chisel_20(?:19|2[0-7])", repo) or not re.fullmatch(r"[0-9a-f]{40}", revision):
        raise ValueError("Expected canonical annual repo and pinned revision")
    def git(*args):
        return subprocess.check_output(["git", "-C", str(checkout), *args])
    strict_marker(git("show", f"{revision}:{MARKER}"))
    entries = []
    for raw in git("ls-tree", "-r", "-z", revision).split(b"\0"):
        if raw:
            meta, path = raw.split(b"\t", 1)
            entries.append((meta.split()[0].decode(), path.decode()))
    entries_map = {path: mode for mode, path in entries}
    if entries_map.get(MARKER) != "100644":
        raise ValueError("Archive marker must be a regular file")
    networks, paths = inventory(entries)
    catalog_path = "data/index/portal.index.json"
    summaries = {}
    if catalog_path in entries_map:
        if entries_map[catalog_path] != "100644":
            raise ValueError("Nonregular Portal catalog")
        # The workflow fetches only this pinned derived catalog in addition to
        # vendor code. No transaction payloads enter the static build.
        if int(git("cat-file", "-s", revision+":"+catalog_path)) > 128*1024*1024:
            raise ValueError("Portal catalog exceeds summary input budget")
        catalog = json.loads(git("show", revision+":"+catalog_path))
        summaries = block_summaries(catalog, networks)
    output.mkdir(parents=True, exist_ok=False)
    byte_count = 0
    def write(path, data):
        nonlocal byte_count
        byte_count += len(data.encode("utf-8"))
        if byte_count > MAX_BYTES:
            raise ValueError("Static archive exceeds publication budget")
        dest = output / path
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(data, encoding="utf-8")
    def write_json(path, value):
        write(path, json.dumps(value, separators=(",", ":"), sort_keys=True)+"\n")
    write_json(MARKER, SCHEMA)
    write_json("data/index/archive-v2/revision.json", {"revision":revision})
    write_json("data/index/archive-v2/networks.json", {n: sorted(b) for n,b in networks.items()})
    for network, blocks in networks.items():
        for height, records in blocks.items():
            base = f"data/index/archive-v2/{network}/{height//1000}/{height}"
            write_json(base+".json", records)
            # Every block has the same simple companion contract; blank is a
            # legitimate result for a block not yet interpreted.
            selected = {k:v for k,v in summaries.get((network,height),{}).items() if v is not None}
            write_json(base+".summary.json", {"revision":revision,"records":selected})
    if portable:
        import shutil
        # Reject unpublished worktree bytes rather than mixing them into a pinned result.
        dirty = git("status", "--porcelain", "--untracked-files=no", "--", *sorted(COINS))
        if dirty:
            raise ValueError("Portable build requires unchanged custody files")
        for path in paths:
            src = checkout / path
            if src.is_symlink() or not src.is_file():
                raise ValueError("Portable build needs full custody checkout")
            dest = output / path
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(src, dest)
    assets = Path(__file__).resolve().parents[1] / "js"
    readers = ("chisel.content-guard.js","chisel.utxo.wire.js","chisel.bsv.media.js",
               "chisel.portal.payload.js","chisel.evm.decode.js","chisel.transform.js",
               "chisel.portal.html.js","chisel.youtube-player.js","chisel.vocaroo.js","chisel.archive.v2.js")
    for name in readers:
        write(name, (assets / name).read_text(encoding="utf-8"))
    rich_css = """
.archive-rich-card{display:grid;grid-template-columns:minmax(100px,1fr) minmax(0,1fr);gap:1rem;align-items:start}
.archive-rich-card:has(> :only-child){grid-template-columns:1fr}
.archive-rich-image{margin:0}.archive-rich-image img{display:block;width:100%;height:auto}
.archive-rich-body{min-width:0}.archive-rich-body a{display:block;overflow-wrap:anywhere;margin:.35rem 0}
.archive-block-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:.7rem;margin:1rem 0}
.archive-block-card{border:1px solid #38414b;border-radius:8px;padding:.8rem;min-width:0;background:#141b22;display:grid;gap:.35rem}
.archive-block-card a{font-weight:bold;overflow-wrap:anywhere}
.archive-block-card p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}
.archive-block-card small{color:#9aaabb;overflow-wrap:anywhere}
.archive-block-counts{line-height:1.7;overflow-wrap:anywhere}
.archive-block-card[data-kind="image"]{border-color:#bea768}
.archive-block-card[data-kind="text"]{border-color:#5890ab}
.archive-block-card[data-kind="encrypted"]{border-color:#8b79a8}
.archive-message{white-space:pre-wrap;overflow-wrap:anywhere;font-family:monospace}
.chiselYouTubeFrame iframe{width:100%;aspect-ratio:16/9;border:0}.chisel-vocaroo-card audio{max-width:100%}
details pre{white-space:pre-wrap;overflow-wrap:anywhere}
@media(max-width:480px){.archive-rich-card{grid-template-columns:minmax(110px,45%) minmax(0,1fr);gap:.65rem}}
"""
    write("archive.css", STYLE + rich_css + "\n")
    source = {"rawBase": "./" if portable else f"https://raw.githubusercontent.com/{repo}/{revision}/",
              "revision": revision}
    scripts = '<script type="application/json" id="archive-source">'+json.dumps(source)+'</script>'
    for name in readers:
        scripts += '<script defer src="'+name+'"></script>'
    write("index.html", render(repo.split("/")[1],
          '<h1>Annual archive</h1><nav id="archive-nav"></nav><p id="archive-status" role="status"></p>'
          '<section id="archive-preview"></section><main id="archive-record"></main>', scripts))
    (output / ".nojekyll").touch()
    print(f"root custody: {len(paths)} native, sidecar, JSON or inventory paths pinned to {revision}")
