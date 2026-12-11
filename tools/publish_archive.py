#!/usr/bin/env python3
"""Prepare a self-contained annual checkout and a small GitHub Pages reader.

The archive owns custody; this tool writes only derived publication files.
Run from any directory with a local Chisel Git checkout.
"""
import argparse
import filecmp
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile

RECEIPT = "archive-publication.json"
RESERVED = {"archive.json", "chisel.portal.config.json", RECEIPT}
SHELL_DIRS = {"js", "vendor", "fixtures", "THIRD_PARTY_LICENSES", "data-bundled"}
MAX_PAGES_BYTES = 200 * 1024 * 1024


def run(*args, cwd=None):
    subprocess.run([str(x) for x in args], cwd=cwd, check=True)


def git(root, *args):
    return subprocess.check_output(["git", "-C", str(root), *args], text=True).strip()


def safe_path(value):
    p = Path(value)
    if (p.is_absolute() or not p.parts or ".." in p.parts or
            any(part == ".git" for part in p.parts) or str(p) in RESERVED):
        raise ValueError("Unsafe publication path: " + str(value))
    if p.parts[0] == "data" and p.suffix != ".html":
        raise ValueError("Cannot manage custody data: " + str(value))
    return p


def make_pages(site, dest, archive, remote):
    """Reader shell only; all catalog and record URLs resolve at the raw origin."""
    dest.mkdir()
    for p in site.iterdir():
        if p.is_file() and p.name not in {"archive-publication.json", "directory.html", "browse.html"}:
            shutil.copy2(p, dest / p.name)
        elif p.is_dir() and p.name in SHELL_DIRS:
            shutil.copytree(p, dest / p.name)
    config = dest / "chisel.portal.config.json"
    doc = json.loads(config.read_text())
    doc.update(staticDataSources=[], staticManifestPaths=[remote],
               staticManifestMirrors=[], staticDiscoveryManifestPaths=[])
    year = archive.removeprefix("chisel_")
    if year in doc.get("archiveManifests", {}):
        doc["archiveManifests"][year] = remote
    config.write_text(json.dumps(doc, indent=2) + "\n")
    for name in ("index.html", "portal.html"):
        page = dest / name
        if page.is_file():
            s = page.read_text()
            s = s.replace('href="blocks/index.html"', 'href="https://github.com/johnrigler/' + archive + '/tree/main/blocks"')
            s = s.replace('href="browse.html"', 'href="https://github.com/johnrigler/' + archive + '/tree/main"')
            page.write_text(s)
    (dest / ".nojekyll").touch()
    size = sum(p.stat().st_size for p in dest.rglob("*") if p.is_file())
    if size > MAX_PAGES_BYTES:
        raise ValueError("Reader shell exceeds 200 MiB publication budget")
    return size


def install(root, files, old, receipt):
    # Preflight every destination before the first write. Never overwrite
    # unmanaged files with different contents or follow a local symlink.
    for p in set(files) | old:
        dest = root / p
        if any(q.is_symlink() for q in [dest, *dest.parents] if q != root and q.is_relative_to(root)):
            raise ValueError("Symlink in publication path: " + str(p))
        if dest.exists() and (not dest.is_file() or
                (p not in old and (p not in files or not filecmp.cmp(dest, files[p], shallow=False)))):
            raise ValueError("Unmanaged file collision: " + str(p))
    # Check tracked managed files are clean. Do not overwrite local edits.
    changed = set(git(root, "diff", "--name-only", "HEAD").splitlines())
    if changed & {str(p) for p in old | set(files)}:
        raise ValueError("Uncommitted changes to managed publication files")
    for p, src in sorted(files.items()):
        dest = root / p
        if dest.is_file() and filecmp.cmp(dest, src, shallow=False):
            continue
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dest)
    for p in sorted(old - set(files)):
        (root / p).unlink(missing_ok=True)
    (root / RECEIPT).write_text(json.dumps(receipt, indent=2) + "\n")
    # Stage derived files only. Raw transactions, SQLite, and other local
    # files are not included. The caller reviews, commits and pushes.
    paths = sorted(set(files) | {p for p in old - set(files)
                   if git(root, "ls-files", "--", str(p))} | {Path(RECEIPT)})
    for i in range(0, len(paths), 100):
        run("git", "-C", root, "add", "--", *paths[i:i+100])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("--apply", action="store_true", help="Install and stage generated files")
    parser.add_argument("--candidate-ref", help="Test a full alternative core commit without installing files")
    parser.add_argument("--enrich", action="store_true", help="Run the existing MVC enrichment worker first; requires --apply")
    parser.add_argument("--skip-render", action="store_true", help="Use base static block HTML; skip optional Chromium rendering and browser contract check")
    args = parser.parse_args()
    root = args.archive.resolve()
    core = Path(__file__).resolve().parents[1]
    name = root.name
    if not re.fullmatch(r"chisel_(?:\d{4}|legacy)", name):
        parser.error("Use an annual archive checkout")
    if args.enrich and not args.apply:
        parser.error("--enrich requires --apply")
    if Path(git(root, "rev-parse", "--show-toplevel")).resolve() != root:
        parser.error("Archive must be a Git checkout root")
    if git(root, "branch", "--show-current") != "main":
        parser.error("Archive must be on main")
    if git(root, "status", "--porcelain", "--untracked-files=no"):
        parser.error("Commit or review existing tracked changes before publication")
    cfg = json.loads((root / "archive.json").read_text())
    if args.candidate_ref and args.apply:
        parser.error("--candidate-ref is dry-run only; pin the verified core before applying")
    ref = args.candidate_ref or cfg["core"]["ref"]
    if not re.fullmatch(r"[0-9a-f]{40}", ref):
        parser.error("Archive must pin a full core commit")
    if cfg["core"]["repository"] != "johnrigler/chisel":
        parser.error("Unexpected core repository")
    old = set()
    if (root / RECEIPT).exists():
        old = {safe_path(p) for p in json.loads((root / RECEIPT).read_text())["files"]}
    remote = "https://raw.githubusercontent.com/johnrigler/" + name + "/main/data/manifest.json"
    with tempfile.TemporaryDirectory(prefix=name + "-publish-") as tmp:
        base = Path(tmp)
        worktree, site, pages = base / "core", base / "site", base / "pages"
        run("git", "-C", core, "worktree", "add", "--detach", worktree, ref)
        try:
            run("node", "--test", worktree / "tests/evm-write.test.mjs",
                worktree / "tests/version-release.test.mjs")
            if args.enrich:
                run("node", root / "enrich_mvc.cjs", root, worktree)
            candidate = [ref] if args.candidate_ref else []
            run(sys.executable, root / "build_archive.py", worktree, site, name, *candidate)
            # Directory listings copied from prior publications are derived
            # output, not original data; regenerate them in the staging tree.
            for p in old:
                if p.parts[0] == "data":
                    (site / p).unlink(missing_ok=True)
            if not args.skip_render:
                run("node", root / "render_blocks.cjs", site, "--check-only")
                run("node", root / "render_blocks.cjs", site)
            run(sys.executable, root / "build_directory.py", site)
            (site / ".nojekyll").touch()
            size = make_pages(site, pages, name, remote)
            files = {}
            for src in site.rglob("*"):
                if not src.is_file():
                    continue
                p = src.relative_to(site)
                if str(p) in RESERVED:
                    continue
                if p.parts[0] == "data" and (p.suffix != ".html" or
                        ((root / p).exists() and p not in old)):
                    continue
                files[safe_path(p)] = src
            for src in pages.rglob("*"):
                if src.is_file():
                    files[safe_path(Path("docs") / src.relative_to(pages))] = src
            print("Generated files:", len(files), "Pages shell bytes:", size)
            if args.apply:
                receipt = {"schema": 1, "core": ref, "rendered": not args.skip_render,
                           "pagesBytes": size, "files": sorted(str(p) for p in files)}
                # Enrichment may alter the catalog; it is a separate change
                # from generated pages and is intentionally not auto-staged.
                install(root, files, old, receipt)
                print("Review: git diff --cached --stat")
                if args.enrich:
                    print("Review and separately stage enrichment: data/index/portal.index.json and data/assets/mvc/")
            else:
                print("Dry run: no publication files installed. Repeat with --apply.")
        finally:
            run("git", "-C", core, "worktree", "remove", "--force", worktree)


if __name__ == "__main__":
    main()
