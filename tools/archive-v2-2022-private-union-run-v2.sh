#!/usr/bin/env bash
# Isolated rehearsal driver. Only summarized Python output reaches the transcript.
set -euo pipefail
umask 077
if [[ $# != 6 ]]; then exit 2; fi
core=$1 archive=$2 sealed=$3 evidence=$4 copies=$5 scratch=$6
pin=5892bc6b1af27d0f55695a7df645509e22dec000
setup() {
    [[ ! -L "$sealed" && ! -L "$evidence" && ! -L "$copies" && ! -L "$scratch" ]] || return 1
    [[ ! -L "$(dirname -- "$evidence")" && ! -L "$(dirname -- "$copies")" ]] || return 1
    core=$(realpath -e -- "$core") && archive=$(realpath -e -- "$archive") && sealed=$(realpath -e -- "$sealed") &&
    evidence=$(realpath -e -- "$evidence") && copies=$(realpath -e -- "$copies") &&
    scratch=$(realpath -e -- "$scratch") || return 1
    mkdir -m 0700 -- "$scratch/runtime" "$scratch/runtime/tools" "$scratch/runtime/js" "$scratch/manifest" "$scratch/union" || return 1
    git -C "$core" show "$pin:tools/archive_browse.py" > "$scratch/runtime/tools/archive_browse.py" || return 1
    [[ $(git hash-object -- "$scratch/runtime/tools/archive_browse.py") == 16c51197b41c67750322b0f6f7b60549fb3ef507 ]] || return 1
    git -C "$core" show "$pin:tools/archive_v2_pages.py" > "$scratch/runtime/tools/archive_v2_pages.py" || return 1
    [[ $(git hash-object -- "$scratch/runtime/tools/archive_v2_pages.py") == 8bd18468e99c72c2844f1f304a4229e99ddad6dc ]] || return 1
    git -C "$core" show "$pin:js/chisel.archive.v2.js" > "$scratch/runtime/js/chisel.archive.v2.js" || return 1
    [[ $(git hash-object -- "$scratch/runtime/js/chisel.archive.v2.js") == 11678e0d226c6ddae305fb6df2e278f6acc1b697 ]] || return 1
    git -C "$core" show "$pin:js/chisel.utxo.wire.js" > "$scratch/runtime/js/chisel.utxo.wire.js" || return 1
    [[ $(git hash-object -- "$scratch/runtime/js/chisel.utxo.wire.js") == 5ea4bd720bfbef2d681d0651d9197a8ece6a2405 ]] || return 1
    git -C "$core" show "$pin:js/chisel.bsv.media.js" > "$scratch/runtime/js/chisel.bsv.media.js" || return 1
    [[ $(git hash-object -- "$scratch/runtime/js/chisel.bsv.media.js") == 8a155970e59cc692a151a15139165c5021b83a3f ]] || return 1
    git -C "$core" show "$pin:js/chisel.portal.payload.js" > "$scratch/runtime/js/chisel.portal.payload.js" || return 1
    [[ $(git hash-object -- "$scratch/runtime/js/chisel.portal.payload.js") == 1c7d4d8d475dd30c249acc9433cb05134bf397e6 ]] || return 1
    git -C "$core" show "$pin:js/chisel.transform.js" > "$scratch/runtime/js/chisel.transform.js" || return 1
    [[ $(git hash-object -- "$scratch/runtime/js/chisel.transform.js") == fc9aee23fccdb7f15bf230381afe70203608d4c1 ]] || return 1
    git -C "$core" show "$pin:tools/archive_core.py" > "$scratch/runtime/tools/archive_core.py" || return 1
    [[ $(git hash-object -- "$scratch/runtime/tools/archive_core.py") == ee263f0f135433f4771a25ec5cb4bc581e99b6ab ]] || return 1
    cp -- "$core/tools/archive_v2_2022_private_manifest_projector_v2.py" "$scratch/runtime/tools/archive_v2_2022_private_manifest_projector_v2.py" || return 1
    cp -- "$core/tools/archive_v2_2022_private_union.py" "$scratch/runtime/tools/archive_v2_2022_private_union.py" || return 1
    cp -- "$core/tools/archive_v2_2022_polygon_private_carry.py" "$scratch/runtime/tools/archive_v2_2022_polygon_private_carry.py" || return 1
    cp -- "$core/tools/bsv_portal.py" "$scratch/runtime/tools/bsv_portal.py" || return 1
    cp -- "$core/tools/archive_v2_bsv_legacy_weekly.yml" "$scratch/runtime/tools/archive_v2_bsv_legacy_weekly.yml" || return 1
    cp -- "$core/tools/archive_v2_2022_pages.yml" "$scratch/runtime/tools/archive_v2_2022_pages.yml" || return 1
    cp -- "$core/tools/archive_v2_2022_writer.yml" "$scratch/runtime/tools/archive_v2_2022_writer.yml" || return 1
}
if ! setup 2>/dev/null; then printf '%s\n' '{"phase":"private-scratch-setup-blocked","published":false}'; exit 2; fi
python3 -B -I "$scratch/runtime/tools/archive_v2_2022_private_manifest_projector_v2.py" --repo "$archive" --sealed "$sealed" --out "$scratch/manifest" --chisel "$core" 2>/dev/null
python3 -B -I "$scratch/runtime/tools/archive_v2_2022_private_union.py" --repo "$archive" --copies "$copies" --evidence "$evidence" --templates "$scratch/runtime/tools" --manifest "$scratch/manifest/archive-json-v2-private-review.json" --out "$scratch/union" 2>/dev/null
