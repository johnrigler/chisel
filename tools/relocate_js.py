#!/usr/bin/env python3
"""Stage a root-JavaScript relocation only after local regression checks.

No pushes. Run on js-layout only. A detached temporary worktree protects the real
checkout until the candidate passes. Run from any directory.
"""
import argparse
import base64
import hashlib
import os
from pathlib import Path, PurePosixPath
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
SELF = "tools/relocate_js.py"
KEEP = {"service-worker.js"}
TEXT = {".js", ".mjs", ".cjs", ".html", ".py", ".sh", ".md", ".yml",
        ".yaml", ".json", ".css", ".ts", ".webmanifest"}
SKIP = {"data", "data-bundled", "data-bsv", "data-bsv-anchors", "vendor",
        "dist", "logs", "fixtures", "chisel-artifacts", "11932", "6797",
        "THIRD_PARTY_LICENSES", "debug"}
# Historical archive fixture uses the pre-move reader intentionally.
LEGACY = {"tools/archive_core.py", "tests/test_archive_core.py"}


def git(root, *args, binary=False):
    p = subprocess.check_output(["git", "-C", str(root), *args])
    return p if binary else p.decode().strip()


def run(root, *args):
    print("+", " ".join(map(str, args)), flush=True)
    subprocess.run(list(map(str, args)), cwd=root, check=True)


def tracked(root):
    return [x for x in git(root, "ls-files", "-z", binary=True).decode().split("\0") if x]


def checkout_blockers(root):
    # Recording a terminal session in debug/ is allowed, even during tests.
    # Preserve tracked and untracked logs, but never mix staged changes into
    # the migration commit. Disabling rename detection exposes cross-folder moves.
    staged = git(root, "diff", "--cached", "--name-only", "--no-renames")
    outside = git(root, "status", "--porcelain", "--untracked-files=all",
                  "--no-renames", "--", ".", ":(exclude)debug/**")
    return "\n".join(part for part in (
        "Staged changes:\n" + staged if staged else "",
        outside,
    ) if part)


def selected(path):
    p = PurePosixPath(path)
    if path == SELF or path in LEGACY or p.parts[0] in SKIP:
        return False
    if "fixtures" in p.parts or "compiled" in p.parts or "node_modules" in p.parts:
        return False
    # JSON transaction fixtures and preserved documents are not source code.
    # Only explicit package/config files can contain source path references.
    if p.suffix == ".json":
        return p.name in {"package.json", "tsconfig.json", "chisel.portal.config.json"}
    if p.suffix in {".md", ".yaml", ".yml"} and p.parts[0] not in {".github", "docs", "tools"}:
        return path in {"README.md", "AGENTS.md", "ARCHITECTURE.md", "REFACTOR-MAP.md", "TESTS.md"}
    return p.suffix in TEXT


def normalized(path):
    return os.path.normpath(path).replace(os.sep, "/")


def rewrite(source, path, names, files):
    # Match a whole path, not a substring of a nested tool's app.js.
    # Recognize ordinary strings and JS regex literals (escaped dots/slashes).
    slash = r"(?:\\{0,2}/)"
    def name_pattern(name):
        return r"\\{0,2}\.".join(re.escape(part) for part in name.split("."))
    names_rx = "|".join(name_pattern(n) for n in sorted(names, key=len, reverse=True))
    rx = re.compile(r"(?<![\w./\\-])(?P<prefix>(?:[\w.@%~+-]+"
                    + slash + r"|\.{1,2}" + slash + r")*)"
                    + r"(?P<name>" + names_rx + r")(?![\w./-])")
    parent = str(PurePosixPath(path).parent)
    def replace(m):
        prefix, name = m.group("prefix", "name")
        plain = re.sub(r"\\+", "", prefix + name)
        clean_name = re.sub(r"\\+", "", name)
        prefix_plain = re.sub(r"\\+", "", prefix)
        if prefix_plain.startswith("js/") or "/js/" in prefix_plain:
            return m[0]
        # An import between files that move together remains relative to js/.
        before = source[max(0, m.start()-100):m.start()].split("\n")[-1]
        if (path in names and prefix_plain == "./" and
                re.search(r"\b(?:from|import)\s*['\"]?\s*$", before)):
            return m[0]
        if prefix_plain:
            # Explicit root-relative paths in test arrays, shell commands,
            # HTML, Markdown, and source URLs.
            if normalized(plain) == clean_name or normalized(parent + "/" + plain) == clean_name:
                pass
            elif prefix_plain in {"core/", "scanner/"}:
                # Pinned legacy archive/scanner references are not migrated.
                return m[0]
            else:
                return m[0]
        else:
            # Nested standalone apps retain their own source names. Bare
            # names elsewhere in tests/tools are frequently root-based.
            if parent != "." and normalized(parent + "/" + clean_name) in files:
                return m[0]
        # Regex source requires escaped slash; preserve existing escape style.
        escaped = r"\/" if r"\." in name or r"\/" in prefix else "/"
        if r"\\." in name or r"\\/" in prefix:
            escaped = r"\\/"
        return prefix + "js" + escaped + name
    result = rx.sub(replace, source)
    # Root-hosted public URLs in docs (not arbitrary third-party URLs).
    for name in names:
        for base in ("https://johnrigler.github.io/chisel/",
                     "https://raw.githubusercontent.com/johnrigler/chisel/main/"):
            result = result.replace(base + name, base + "js/" + name)
    return result


def rebase_module_imports(source, path, names, files):
    """Rebase module-relative dependencies, not document-relative fetch URLs."""
    if path not in names:
        return source
    pattern = re.compile(r"""(?P<lead>\bfrom\s*|\bimport\s*(?:\(\s*)?)(?P<quote>['"])(?P<specifier>\./[^'"\r\n]+)(?P=quote)""")
    def replace(m):
        specifier = m["specifier"]
        target = re.split(r"[?#]", specifier, maxsplit=1)[0]
        target = normalized(target)
        if target in names:
            return m[0]  # Both modules move together.
        if target not in files:
            raise RuntimeError("Missing module dependency in " + path + ": " + specifier)
        return m["lead"] + m["quote"] + "../" + specifier[2:] + m["quote"]
    return pattern.sub(replace, source)


def refresh_csp(original, revised, path):
    """Rehash changed inline scripts only if their previous bytes were authorized."""
    policy_pattern = re.compile(r'(<meta\b[^>]*http-equiv="Content-Security-Policy"[^>]*content=")([^"]+)(")', re.I)
    policy = policy_pattern.search(original)
    if not policy:
        return revised
    scripts = re.compile(r"<script\b([^>]*)>([\s\S]*?)</script\s*>", re.I)
    def inline(text):
        return [m[2] for m in scripts.finditer(text)
                if not re.search(r"\bsrc\s*=", m[1], re.I)]
    def digest(body):
        return "'sha256-" + base64.b64encode(hashlib.sha256(body.encode("utf-8")).digest()).decode("ascii") + "'"
    before, after = inline(original), inline(revised)
    if len(before) != len(after):
        raise RuntimeError("Inline script count changed: " + path)
    new_policy = policy[2]
    for a, b in zip(before, after):
        if a == b:
            continue
        old_hash = digest(a)
        if old_hash not in policy[2]:
            raise RuntimeError("Previously unauthorized inline script changed: " + path)
        new_policy = new_policy.replace(old_hash, digest(b))
    return policy_pattern.sub(lambda m: m[1] + new_policy + m[3], revised, count=1)


def update_archive_distributor(root):
    """Keep old snapshots verifiable; refuse to repin an unadapted builder."""
    p = root / "tools/archive_core.py"
    s = p.read_text()
    def change(old, new):
        nonlocal s
        if s.count(old) != 1:
            raise RuntimeError("Archive distributor changed; review " + old[:80])
        s = s.replace(old, new, 1)
    change('DIRECTORIES = ("vendor", "fixtures/etch", "THIRD_PARTY_LICENSES")',
           'DIRECTORIES = ("js", "vendor", "fixtures/etch", "THIRD_PARTY_LICENSES")')
    change('def verify(core, expected):',
           'def reader_path(core, name):\n'
           '    return core / "js" / name if (core / "js" / name).is_file() else core / name\n\n\n'
           'def required_paths(core):\n'
           '    return {reader_path(core, n).relative_to(core).as_posix()\n'
           '            if n.endswith(".js") else n for n in REQUIRED}\n\n\n'
           'def verify(core, expected):')
    change('not set(REQUIRED) <= files.keys()', 'not required_paths(core) <= files.keys()')
    change('(core / "chisel.version.js").read_text()', 'reader_path(core, "chisel.version.js").read_text()')
    change('(dest / "chisel.version.js").read_text()', 'reader_path(dest, "chisel.version.js").read_text()')
    change('    builder = (repo / "build_archive.py").read_text()',
           '    builder = (repo / "build_archive.py").read_text()\n'
           '    if any(name.startswith("js/") for name in meta["sha256"]):\n'
           '        raise ValueError("JS-layout reader requires an adapted annual builder; keep existing core pin")')
    p.write_text(s)


def migrate(root):
    files = set(tracked(root))
    names = {p for p in files if "/" not in p and p.endswith(".js")} - KEEP
    if not names:
        raise RuntimeError("No root JavaScript modules to move")
    if (root / "js").exists():
        raise RuntimeError("js/ already exists; review the existing layout")
    for path in sorted(files):
        if not selected(path):
            continue
        p = root / path
        if not p.is_file() or p.is_symlink():
            continue
        try:
            old = p.read_bytes().decode("utf-8")
        except UnicodeDecodeError:
            continue
        new = rewrite(old, path, names, files)
        if path in names:
            new = rebase_module_imports(new, path, names, files)
        if p.suffix == ".html":
            new = refresh_csp(old, new, path)
        if new != old:
            p.write_bytes(new.encode("utf-8"))
    (root / "js").mkdir()
    for name in sorted(names):
        (root / name).rename(root / "js" / name)
    update_archive_distributor(root)
    # One release number. Refresh all existing version-script cache keys.
    p = root / "js/chisel.version.js"
    old = p.read_text()
    match = re.search(r"const version = '(\d+)\.(\d+)\.(\d+)';", old)
    if not match:
        raise RuntimeError("Cannot find release declaration")
    version = ".".join([match[1], match[2], str(int(match[3])+1)])
    p.write_text(old[:match.start()] + "const version = '" + version + "';" + old[match.end():])
    for path in sorted(files):
        if not selected(path):
            continue
        f = root / ("js/" + path if path in names else path)
        if f.suffix not in {".js", ".html"} or not f.is_file():
            continue
        s = f.read_bytes().decode("utf-8")
        n = re.sub(r"(js/chisel\.version\.js\?rev=)[\w.-]+",
                   lambda m: m[1] + "layout-v" + version.replace(".", ""), s)
        if f.name == "service-worker.js":
            n = re.sub(r"(const CACHE = ')([^']+)(')", r"\g<1>\g<2>-js-layout\3", n, count=1)
        if n != s:
            f.write_bytes(n.encode("utf-8"))
    run(root, "node", "tools/build-driver.mjs")
    # Durable test: catch reintroduced loose modules and broken root
    # entrypoint script links on every future regression run.
    test = root / "tests/js-layout.test.mjs"
    if test.exists():
        raise RuntimeError("Layout test already exists")
    test.write_text("""import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync, existsSync} from 'node:fs';
const root = new URL('../', import.meta.url);
test('root JavaScript modules stay under js; service worker retains root scope', () => {
  assert.deepEqual(readdirSync(root).filter(n=>n.endsWith('.js')).sort(), ['service-worker.js']);
  for (const page of ['index.html','evm.html','qrScan.html','ctp500-test.html','identity.html','records.html','scan.html']) {
    const html = readFileSync(new URL(page,root),'utf8');
    for(const match of html.matchAll(/<script\\b[^>]*\\bsrc=["']([^"']+)["']/gi)){
      const url = new URL(match[1], new URL(page, root));
      if(url.protocol !== 'file:') continue;
      assert.ok(existsSync(url), page + ': missing ' + match[1]);
    }
  }
});
""")
    print("Moved", len(names), "modules; candidate release", version, flush=True)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--apply", action="store_true", help="Stage candidate in js-layout only after checks pass")
    ap.add_argument("--plan", action="store_true", help="List candidate moves without changing files or running tests")
    args = ap.parse_args()
    if args.plan:
        names = sorted(p for p in tracked(ROOT) if "/" not in p and p.endswith(".js") and p not in KEEP)
        for name in names:
            print(name, "-> js/" + name)
        print("Root exception:", ", ".join(sorted(KEEP)))
        print("Total moves:", len(names))
        return
    if git(ROOT, "branch", "--show-current") != "js-layout":
        ap.error("Use the temporary js-layout branch; main must remain unchanged")
    blockers = checkout_blockers(ROOT)
    if blockers:
        ap.error("Local changes outside unstaged debug logs; no work will be overwritten:\n" + blockers)
    node_version = subprocess.check_output(["node", "--version"], text=True).strip()
    if int(node_version.lstrip("v").split(".")[0]) < 24:
        ap.error("Node.js 24 or newer required to match CI; found " + node_version)
    head = git(ROOT, "rev-parse", "HEAD")
    with tempfile.TemporaryDirectory(prefix="chisel-layout-") as temp:
        candidate = Path(temp) / "candidate"
        run(ROOT, "git", "worktree", "add", "--detach", candidate, head)
        try:
            migrate(candidate)
            # All ordinary CI checks and archive distribution tests.
            run(candidate, "bash", "test.sh", "core")
            run(candidate, "bash", "test.sh", "syntax")
            run(candidate, "bash", "test.sh", "python")
            run(candidate, "python3", "-m", "unittest", "discover", "-s", "tests", "-p", "test_archive*.py", "-v")
            # The existing parity suite has a pinned npm dev dependency.
            # A detached worktree does not inherit the main checkout\'s node_modules.
            run(candidate / "tools/secp256k1Migration", "npm", "ci", "--ignore-scripts", "--no-audit", "--no-fund")
            run(candidate, "bash", "test.sh", "parity")
            run(candidate, "bash", "build.sh", "verify")
            run(candidate, "git", "add", "-A")
            changed = git(candidate, "diff", "--cached", "--name-only", "--no-renames", "HEAD").splitlines()
            permitted_generated = {"dist/chisel-driver.js", "dist/chisel-driver.manifest.json", "dist/chisel-driver.sha256"}
            for name in changed:
                if name in permitted_generated or name in LEGACY or name.startswith("js/") or selected(name):
                    continue
                raise RuntimeError("Unexpected generated or preserved file change: " + name)
            run(candidate, "git", "diff", "--cached", "--stat")
            patch = git(candidate, "diff", "--cached", "--binary", "HEAD", binary=True)
            if args.apply:
                blockers = checkout_blockers(ROOT)
                if git(ROOT, "rev-parse", "HEAD") != head or blockers:
                    raise RuntimeError("Original checkout changed during validation:\n" + blockers)
                subprocess.run(["git", "apply", "--index", "--check", "-"], cwd=ROOT, input=patch, check=True)
                subprocess.run(["git", "apply", "--index", "-"], cwd=ROOT, input=patch, check=True)
                print("Candidate staged. Review, commit and push manually.")
            else:
                print("Validation passed; nothing staged. Run with --apply to stage.")
        finally:
            run(ROOT, "git", "worktree", "remove", "--force", candidate)


if __name__ == "__main__":
    main()
