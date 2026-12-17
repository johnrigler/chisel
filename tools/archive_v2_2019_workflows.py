"""Generate 2019 annual workflow overlays from exact public parents."""
from pathlib import Path

def workflow_overlays(current_writer_2023, current_pages_2023, old_weekly_2019):
    writer=current_writer_2023.replace("chisel_2023","chisel_2019").replace("19 7 * * 1","3 7 * * 1").replace("'evm/**'","'bsv/**'")
    assert "chisel_2023" not in writer and writer.count("3 7 * * 1")==1
    weekly=old_weekly_2019.replace("            /data/index/portal.index.json","            /archive-layout.json\n            /data/index/portal.index.json",1)
    anchor='          name="'+chr(36)+'{GITHUB_REPOSITORY##*/}"'
    assert weekly.count(anchor)==1
    weekly=weekly.replace(anchor,'''          if [[ -e archive/archive-layout.json || -L archive/archive-layout.json ]]; then
            echo 'Annual index maintenance owns weekly updates for root-layout archives.'
            exit 0
          fi
'''+anchor,1)
    pages=current_pages_2023.replace("27 10 * * *","7 10 * * *")
    s=pages.index("      - name: Resolve tested shared archive generator\n")
    e=pages.index("      - name: Verify website layout\n",s)
    insert='''      - name: Check out legacy directory generator
        if: @{ (github.event_name != 'workflow_dispatch' || inputs.package == '') && steps.source.outputs.layout == 'legacy' }}
        uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6
        with:
          repository: johnrigler/chisel
          ref: 3845a81d367192ec493cbd6b5445555dfd7411c7
          path: core
          sparse-checkout: |
            tools/archive_browse.py
            tools/test_archive_browse.py
            js/chisel.utxo.wire.js
            js/chisel.bsv.media.js
            js/chisel.portal.payload.js
            js/chisel.transform.js
          sparse-checkout-cone-mode: false
          persist-credentials: false
      - name: Render the legacy archive
        if: @{ (github.event_name != 'workflow_dispatch' || inputs.package == '') && steps.source.outputs.layout == 'legacy' }}
        env:
          ARCHIVE: @{ github.repository }}
          GITHUB_TOKEN: @{ github.token }}
        run: |
          python3 core/tools/test_archive_browse.py -v
          python3 core/tools/archive_browse.py archive site "$ARCHIVE" --remote-metadata
      - name: Verify the committed vendored core and render V2
        if: steps.source.outputs.layout == 'v2'
        env:
          ARCHIVE: @{ github.repository }}
          REVISION: @{ steps.source.outputs.ref }}
          PYTHONDONTWRITEBYTECODE: '1'
        run: |
          set -euo pipefail
          git -C archive sparse-checkout set --no-cone '/core/' '/archive_core.py' '/archive.json' '/archive-layout.json'
          git -C archive checkout --detach "$REVISION"
          test "$(git -C archive rev-parse HEAD)" = "$REVISION"
          cd archive
          python3 archive_core.py verify core archive.json
          python3 core/tools/test_archive_browse.py -v
          python3 core/tools/test_archive_v2_pages.py -v
          python3 core/tools/archive_browse.py . ../site "$ARCHIVE"
          cd ..
'''
    insert=insert.replace("@{",chr(36)+"{{")
    return {".github/workflows/archive-indexes.yml":writer,
            ".github/workflows/refresh-weekly.yml":weekly,
            ".github/workflows/pages.yml":pages[:s]+insert+pages[e:]}

def add_vendored_renderer(source, ref, vendor, git, archive_core):
    assert ref=="5892bc6b1af27d0f55695a7df645509e22dec000"
    meta=archive_core.snapshot(source,ref,vendor)
    for p in ("tools/archive_browse.py","tools/archive_v2_pages.py","tools/test_archive_browse.py","tools/test_archive_v2_pages.py"):
        f=vendor/p;f.parent.mkdir(exist_ok=True)
        with f.open("xb") as stream:stream.write(git(source,"show",f"{ref}:{p}"))
    meta["sha256"]=archive_core.inventory(vendor)
    (vendor/"RELEASE.json").write_text(archive_core.dump(meta))
    cfg={"mode":"vendored","version":"2.10.50","ref":ref}
    archive_core.verify(vendor,cfg)
    return cfg
