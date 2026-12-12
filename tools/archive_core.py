#!/usr/bin/env python3
"""Distribute a reviewed local Chisel reader release to annual checkouts.

No network, Git pushes or transaction writes. Dry run unless --apply.
"""
import argparse
import hashlib
import io
import json
from pathlib import Path, PurePosixPath
import re
import shutil
import subprocess
import tarfile
import tempfile

MARKER = "RELEASE.json"
MANAGED = ("core", "archive.json", "archive_core.py", "build_archive.py",
           ".github/workflows/pages.yml")
ROOT_FILES = {".nojekyll", "b57.json", "AGENTS.md", "ARCHITECTURE.md",
              "README.md", "LICENSE", "LICENSE.md", "LICENSE.txt"}
ROOT_SUFFIXES = {".html", ".js", ".css", ".svg", ".webmanifest"}
DIRECTORIES = ("js", "vendor", "fixtures/etch", "THIRD_PARTY_LICENSES")
TESTS = ("tests/evm-write.test.mjs", "tests/version-release.test.mjs")
REQUIRED = ("index.html", "app.js", "chisel.version.js",
            "chisel.portal.js", "chisel.evm.write.js", *TESTS)
OLD_CHECK = '''actual = subprocess.check_output(["git", "-C", str(core), "rev-parse", "HEAD"], text=True).strip()
if actual != cfg["core"]["ref"]:
    raise SystemExit("Core checkout does not match archive.json.")'''
NEW_CHECK = '''from archive_core import verify
if core != (ROOT / "core").resolve():
    raise SystemExit("Use the archive's committed core directory.")
verify(core, cfg["core"])'''
WORKFLOW_STEP = '''      - name: Verify vendored Chisel core
        run: python3 archive_core.py verify core archive.json
'''


def git(path, *args, binary=False):
    result = subprocess.check_output(["git", "-C", str(path), *args])
    return result if binary else result.decode("utf-8").strip()


def dump(value):
    return json.dumps(value, indent=2, sort_keys=True) + "\n"


def sha(path):
    h = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def inventory(root):
    if root.is_symlink() or not root.is_dir():
        raise ValueError("Missing real core directory: " + str(root))
    result = {}
    for item in sorted(root.rglob("*")):
        if item.is_symlink():
            raise ValueError("Core snapshot may not contain symlinks")
        name = item.relative_to(root).as_posix()
        if item.is_file() and name != MARKER:
            result[name] = sha(item)
        elif not item.is_file() and not item.is_dir():
            raise ValueError("Unexpected core entry: " + name)
    return result


def reader_path(core, name):
    return core / "js" / name if (core / "js" / name).is_file() else core / name


def required_paths(core):
    return {reader_path(core, n).relative_to(core).as_posix()
            if n.endswith(".js") else n for n in REQUIRED}


def verify(core, expected):
    core = Path(core)
    marker = core / MARKER
    if marker.is_symlink() or not marker.is_file():
        raise ValueError("Missing local Chisel release manifest")
    meta = json.loads(marker.read_text())
    if (meta.get("schema") != "chisel-reader-snapshot-v1"
            or meta.get("ref") != expected["ref"]
            or meta.get("version") != expected["version"]
            or expected.get("mode") != "vendored"):
        raise ValueError("Local core release does not match archive.json")
    files = inventory(core)
    if files != meta.get("sha256") or not required_paths(core) <= files.keys():
        raise ValueError("Local core files do not match release manifest")
    match = re.search(r"const version = '(\d+\.\d+\.\d+)';",
                      reader_path(core, "chisel.version.js").read_text())
    if not match or match[1] != meta["version"]:
        raise ValueError("Core application version mismatch")
    return meta


def snapshot(source, ref, dest):
    ref = git(source, "rev-parse", "--verify", ref + "^{commit}")
    entries = git(source, "ls-tree", "-z", "--name-only", ref, binary=True)
    names = entries.decode("utf-8").split("\0")
    chosen = {name for name in names if name and
              (name in ROOT_FILES or Path(name).suffix in ROOT_SUFFIXES)}
    for name in (*DIRECTORIES, *TESTS):
        if git(source, "ls-tree", ref, "--", name):
            chosen.add(name)
    if not chosen:
        raise ValueError("No tracked browser files")
    content = git(source, "archive", "--format=tar", ref, "--",
                  *sorted(chosen), binary=True)
    dest.mkdir()
    with tarfile.open(fileobj=io.BytesIO(content), mode="r:") as tar:
        for member in tar:
            name = PurePosixPath(member.name)
            if name.is_absolute() or ".." in name.parts:
                raise ValueError("Unsafe tracked path")
            target = dest.joinpath(*name.parts)
            if member.isdir():
                target.mkdir(parents=True, exist_ok=True)
            elif member.isfile():
                target.parent.mkdir(parents=True, exist_ok=True)
                with tar.extractfile(member) as inp, target.open("xb") as out:
                    shutil.copyfileobj(inp, out)
            else:
                raise ValueError("Unsupported tracked entry: " + member.name)
    match = re.search(r"const version = '(\d+\.\d+\.\d+)';",
                      reader_path(dest, "chisel.version.js").read_text())
    if not match:
        raise ValueError("Cannot identify canonical application version")
    meta = {"schema": "chisel-reader-snapshot-v1", "ref": ref,
            "version": match[1], "sha256": inventory(dest)}
    (dest / MARKER).write_text(dump(meta))
    verify(dest, {**meta, "mode": "vendored"})
    return meta


def check_managed_paths(repo):
    # Include staged, unstaged, untracked and ignored files, even when
    # unrelated ledger files are being actively written or staged.
    for name in MANAGED:
        path = repo / name
        for part in (path, *path.parents):
            if part == repo:
                break
            if part.is_symlink():
                raise ValueError("Symlink in managed path: " + name)
    status = git(repo, "status", "--porcelain=v1", "--untracked-files=all",
                 "--no-renames", "--ignored=matching", "--", *MANAGED)
    if status:
        raise ValueError("Uncommitted managed files:\n" + status)


def plan(repo, meta):
    if repo.is_symlink() or git(repo, "rev-parse", "--show-toplevel") != str(repo):
        raise ValueError("Not an independent archive checkout: " + str(repo))
    check_managed_paths(repo)
    cfg = json.loads((repo / "archive.json").read_text())
    if cfg.get("schema") != "chisel-archive-v1":
        raise ValueError("Unexpected archive schema: " + str(repo))
    core = repo / "core"
    if core.exists() or core.is_symlink():
        verify(core, cfg["core"])
    cfg["core"].update(ref=meta["ref"], version=meta["version"],
                       mode="vendored")
    builder = (repo / "build_archive.py").read_text()
    if repo.name == "chisel_2026":
        raise ValueError("Static Pages archive; use tools/archive_publish.py <archive checkout> --publish instead")
    if any(name.startswith("js/") for name in meta["sha256"]):
        raise ValueError("JS-layout reader requires an adapted annual builder; keep existing core pin")
    if OLD_CHECK in builder:
        if builder.count(OLD_CHECK) != 1:
            raise ValueError("Ambiguous core check")
        builder = builder.replace(OLD_CHECK, NEW_CHECK, 1)
    elif NEW_CHECK not in builder:
        raise ValueError("Unrecognized archive builder: " + str(repo))
    wf_path = ".github/workflows/pages.yml"
    workflow = (repo / wf_path).read_text()
    if WORKFLOW_STEP not in workflow:
        start = workflow.index("      - name: Read pinned core\n")
        end = workflow.index("      - uses: actions/configure-pages@", start)
        old = workflow[start:end]
        if ("path: core" not in old or
                "repository: " not in old or
                "ref: " not in old or
                old.count("uses: actions/checkout@") != 1):
            raise ValueError("Unrecognized upstream checkout step")
        workflow = workflow[:start] + WORKFLOW_STEP + workflow[end:]
    if "build_archive.py core " not in workflow:
        raise ValueError("Unexpected archive build invocation")
    return {"archive.json": dump(cfg), "build_archive.py": builder,
            wf_path: workflow,
            "archive_core.py": Path(__file__).read_text()}


def apply(repo, changes, snapshot_dir):
    # Do not overwrite a previously unmanaged core or transaction files.
    # Recheck immediately before writing; unrelated ledger data is allowed.
    check_managed_paths(repo)
    core = repo / "core"
    originals = {name: (repo / name).read_bytes()
                 if (repo / name).exists() else None for name in changes}
    with tempfile.TemporaryDirectory(prefix=".core-release-", dir=repo) as tmp:
        tmp = Path(tmp)
        new = tmp / "new"
        old = tmp / "old"
        shutil.copytree(snapshot_dir, new)
        if core.exists():
            core.rename(old)
        try:
            new.rename(core)
            for name, value in changes.items():
                (repo / name).write_text(value)
            verify(core, json.loads(changes["archive.json"])["core"])
        except BaseException:
            if core.exists():
                shutil.rmtree(core)
            if old.exists():
                old.rename(core)
            for name, value in originals.items():
                target = repo / name
                if value is None:
                    target.unlink(missing_ok=True)
                else:
                    target.write_bytes(value)
            raise


def main():
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest="command", required=True)
    check = sub.add_parser("verify")
    check.add_argument("core", type=Path)
    check.add_argument("config", type=Path)
    sync = sub.add_parser("sync")
    sync.add_argument("--source", type=Path, default=Path.cwd())
    sync.add_argument("--ref", default="HEAD")
    sync.add_argument("--archives", type=Path, required=True)
    sync.add_argument("--only", action="append")
    sync.add_argument("--apply", action="store_true")
    args = p.parse_args()
    if args.command == "verify":
        result = verify(args.core, json.loads(args.config.read_text())["core"])
        print("Verified", result["version"], result["ref"],
              len(result["sha256"]), "files")
        return
    root = args.archives.resolve(strict=True)
    names = args.only or sorted(p.name for p in root.iterdir()
                                if p.is_dir() and re.fullmatch(
                                    r"chisel_(?:\d{4}|legacy)", p.name))
    if not names or len(names) != len(set(names)):
        p.error("Select distinct existing archives")
    if any(not re.fullmatch(r"chisel_(?:\d{4}|legacy)", n) for n in names):
        p.error("Invalid archive name")
    with tempfile.TemporaryDirectory(prefix="chisel-reader-") as tmp:
        dest = Path(tmp) / "core"
        meta = snapshot(args.source.resolve(strict=True), args.ref, dest)
        print("Release:", meta["version"], meta["ref"])
        print("Snapshot files:", len(meta["sha256"]))
        ready = blocked = 0
        for name in names:
            repo = root / name
            try:
                changes = plan(repo, meta)
                if args.apply:
                    apply(repo, changes, dest)
                print("APPLIED" if args.apply else "DRY RUN", repo)
                ready += 1
            except (ValueError, OSError, subprocess.CalledProcessError) as exc:
                print("SKIP", repo, "-", exc)
                blocked += 1
        print("Ready/applied:", ready, "Blocked:", blocked)
        print("Review and commit locally; no Git push was performed.")
        if blocked:
            raise SystemExit(1)


if __name__ == "__main__":
    main()
