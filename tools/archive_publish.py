#!/usr/bin/env python3
"""Build an annual directory site locally, optionally publish it to GitHub Pages.

Requires Python and Git; publishing also requires authenticated GitHub CLI.
No transaction writes, Git pushes, or generated files committed to Git.
"""
import argparse
import hashlib
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile
import uuid

RELEASE = "chisel-pages-builds"
TOOLS = Path(__file__).resolve().parent


def run(*args, capture=False):
    result = subprocess.run([str(a) for a in args], check=True, text=True,
                            stdout=subprocess.PIPE if capture else None)
    return result.stdout.strip() if capture else None


def remote_head(repo):
    return run("gh", "api", f"repos/{repo}/git/ref/heads/main",
               "--jq", ".object.sha", capture=True)


def checksum(path):
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def require_current(repo, revision):
    if remote_head(repo) != revision:
        raise ValueError("Local archive HEAD differs from GitHub main; pull or push reviewed changes first.")


def make_package(checkout, repo, revision, work):
    site = work / "site"
    run(sys.executable, TOOLS / "test_archive_browse.py", "-v")
    run(sys.executable, TOOLS / "archive_browse.py", checkout, site, repo)
    if run("git", "-C", checkout, "rev-parse", "HEAD", capture=True) != revision:
        raise ValueError("Archive HEAD changed during the build; rerun.")
    if not (site / "index.html").is_file() or not (site / ".nojekyll").is_file() or (site / "js").exists():
        raise ValueError("Unexpected static directory site layout.")
    package = work / f"site-{revision}-{uuid.uuid4().hex}.tar.gz"
    with tarfile.open(package, "w:gz", compresslevel=6) as archive:
        archive.add(site, arcname=".")
    return package


def ensure_release(repo):
    result = subprocess.run(["gh", "release", "view", RELEASE, "--repo", repo],
                            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if result.returncode != 0:
        run("gh", "release", "create", RELEASE, "--repo", repo, "--target", "main",
            "--prerelease", "--title", "Chisel Pages build packages",
            "--notes", "Generated static sites for Pages deployment; not canonical transaction data.")


def publish(repo, revision, package):
    require_current(repo, revision)
    ensure_release(repo)
    digest = checksum(package)
    run("gh", "release", "upload", RELEASE, package, "--repo", repo)
    require_current(repo, revision)
    run("gh", "workflow", "run", "pages.yml", "--repo", repo, "--ref", "main",
        "-f", f"package={package.name}", "-f", f"sha256={digest}")
    print("Deployment requested; check GitHub Actions for its result.")
    print(f"https://github.com/{repo}/actions/workflows/pages.yml")


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("checkout", type=Path, help="local annual archive checkout")
    parser.add_argument("--publish", action="store_true", help="upload and dispatch Pages")
    parser.add_argument("--output", type=Path, help="optional destination for a retained .tar.gz")
    args = parser.parse_args(argv)
    try:
        checkout = args.checkout.resolve()
        name = checkout.name
        if not re.fullmatch(r"chisel_(?:\d{4}|legacy)", name):
            raise ValueError("Expected an annual archive directory (chisel_2026, etc.).")
        repo = f"johnrigler/{name}"
        if Path(run("git", "-C", checkout, "rev-parse", "--show-toplevel", capture=True)).resolve() != checkout:
            raise ValueError("Archive must be an independent Git checkout.")
        revision = run("git", "-C", checkout, "rev-parse", "HEAD", capture=True)
        if not re.fullmatch(r"[0-9a-f]{40}", revision):
            raise ValueError("Expected a full Git commit SHA.")
        if args.publish:
            if name != "chisel_2026":
                raise ValueError("Prebuilt Pages publishing is currently enabled only for chisel_2026.")
            if not shutil.which("gh"):
                raise ValueError("Install and authenticate the GitHub CLI (gh auth login).")
            dirty = run("git", "-C", checkout, "status", "--porcelain", "--untracked-files=normal",
                        "--", "data", capture=True)
            if dirty:
                raise ValueError("Uncommitted archive data; review, commit and push before publishing.")
            require_current(repo, revision)
        output = args.output.expanduser().resolve() if args.output else None
        if output and output.exists():
            raise ValueError(f"Output already exists: {output}")
        if output and not output.parent.is_dir():
            raise ValueError(f"Output parent does not exist: {output.parent}")
        with tempfile.TemporaryDirectory(prefix=f"{name}-publish-") as tmp:
            package = make_package(checkout, repo, revision, Path(tmp))
            print(f"Package: {package.stat().st_size:,} bytes; archive revision {revision}", flush=True)
            if not args.publish or output:
                target = output or Path(tempfile.gettempdir()) / package.name
                # Exclusive creation avoids replacing an existing file.
                with target.open("xb") as dest, package.open("rb") as src:
                    shutil.copyfileobj(src, dest)
                print(f"Saved: {target}", flush=True)
            if args.publish:
                publish(repo, revision, package)
    except (OSError, ValueError, subprocess.CalledProcessError) as exc:
        parser.exit(1, f"archive_publish: {exc}\n")


if __name__ == "__main__":
    main()
