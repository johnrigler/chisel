# Autonomous Chisel archives

Decision record: 2026-12-04.

## Preservation and format recognition

Read the actual ledger bytes. Decode them without normalizing
whitespace. If the resulting readable text contains CR or LF, use
the shared preformatted renderer. The presence of a newline alone
is enough; recognition of a programming language is not required.

For example, these are different forms of multiline ledger text:

    --- register hashtag x.com
      targets:
        - DBxYoUTUBE

    fiona () {
        printf '%s\n' "$1"
        return 0
    }

The second example illustrates the shell-function shape. It is not
a reconstruction of the particular Fiona transaction. A recognizable
shell function can eventually receive a shell-language search facet.
Never require that facet before preserving its layout. Never execute
a stored shell function to classify or display it. Literal backslash-n
and a decoded LF byte are different things.

Keep raw source, rendering and optional format classification separate.
A new classification can be applied retrospectively without changing
any transaction. Test collapsed, expanded, standalone and static
views against the same literal text fixtures.

## Independence and updates

Current annual Pages workflows clone a pinned revision of the main
Chisel repository at build time. Their deployed browser files are
local, but the next build fails if upstream disappears. A commit hash
is provenance, not possession of the source.

The target is a self-contained checkout, with its own copy of the
browser reader and release metadata:

    chisel_2026/
        archive.json
        archive_core.py
        build_archive.py
        core/
            RELEASE.json
            index.html
            js/chisel.portal.js
            js/chisel.version.js
            vendor/
        data/
        .github/workflows/pages.yml

The core snapshot is ordinary tracked source, not a Git submodule,
symlink, runtime CDN reference or temporary Pages artifact. The
archive's own Pages job verifies it and builds from it. The previous
copy remains recoverable from archive Git history. A release may also
be mirrored on IPFS or copied between machines. Digests detect changed
files; they do not authenticate the release or replace review.

## Local distributor

From a clean local Chisel checkout:

    git pull --ff-only
    python3 tools/archive_core.py sync --archives ~/mnt

That is a dry run. It selects existing annual checkouts and the legacy
archive. Specify --only chisel_2026 for a first trial. The source is
the current working directory's Git HEAD, not uncommitted files.
An explicit --source and --ref can select a different reviewed copy.

    python3 tools/archive_core.py sync --archives ~/mnt \
        --only chisel_2026 --apply

The tool prepares the committed browser assets, focused release and
EVM tests, and local verification helper. It updates archive.json
and replaces the known upstream checkout step in the Pages workflow.
It preserves each archive's existing builder and data. It refuses uncommitted changes in the managed reader/configuration
paths, unrecognized build shapes, unverified prior core snapshots
and missing required files. Unrelated ledger data may be staged,
unstaged or untracked. Each blocked archive is reported and skipped;
a nonzero exit status indicates at least one blocked archive. The
tool does not stage, commit or push.

In the annual repository, inspect the diff, verify and build:

    cd ~/mnt/chisel_2026
    python3 archive_core.py verify core archive.json
    node --test core/tests/evm-write.test.mjs \
        core/tests/version-release.test.mjs
    python3 build_archive.py core /tmp/chisel-2026-site chisel_2026
    git add -f core
    git add archive.json archive_core.py build_archive.py \
        .github/workflows/pages.yml
    git commit --only -m 'Vendor approved Chisel reader release' \
        core archive.json archive_core.py build_archive.py \
        .github/workflows/pages.yml
    git push

The output directory must not already exist. The local Python build
does not clone Chisel. The 2026 graphical Pages step still uses its
separate build-time Playwright dependency.

After testing the first archive, omit --only to prepare all existing
annual checkouts. Review and publish each archive independently. Use
a previously reviewed ref, not a floating branch, for release
distribution. The template repo is not modified by default.

## Future automatic cascade

The same distribution operation can be run from Mogwai, a Chromebook,
rigler.org, or a dedicated release job. A release job should use an
explicit allowlist of annual repos, verify tests, and make a separate
software-only commit per repo. Do not propagate every development
commit automatically. Cross-repository Actions writes require a
separately authorized credential; the ordinary GITHUB_TOKEN is
repository-scoped. A dedicated GitHub App or narrowly scoped token
could be used after review. No cross-repository credential is
configured by this tool.

Each archive should continue to build its last locally preserved
release if the distributor, upstream project or rigler.org goes away.
Do not make a scheduled update check part of the normal build or
browser read. Update failures must leave the previous version intact.

The first implementation is a local migration/distribution utility,
not a claim that the existing remote annual repositories have already
vendored their core. It preserves the browser assets covered by the
existing archive builder, not the entire upstream Git history or all
of its developer and server tools. External live chain/RPC reads and
optional graphical build dependencies are separate concerns.
