#!/usr/bin/env bash
# Build and exercise a private standalone 2022 candidate limited to already-public BSV.
set -euo pipefail
umask 077
[[ $# == 7 ]] || exit 2
core=$1 archive=$2 exemplar=$3 manifest=$4 copies=$5 evidence=$6 scratch=$7
pin=5892bc6b1af27d0f55695a7df645509e22dec000
setup() {
    [[ ! -L "$manifest" && ! -L "$copies" && ! -L "$evidence" && ! -L "$scratch" ]] || return 1
    core=$(realpath -e -- "$core") && archive=$(realpath -e -- "$archive") && exemplar=$(realpath -e -- "$exemplar") &&
    manifest=$(realpath -e -- "$manifest") && copies=$(realpath -e -- "$copies") &&
    evidence=$(realpath -e -- "$evidence") && scratch=$(realpath -e -- "$scratch") || return 1
    mkdir -m 0700 -- "$scratch/runtime" "$scratch/draft" || return 1
    git -C "$core" show "$pin:tools/archive_core.py" > "$scratch/runtime/archive_core.py" || return 1
    git -C "$core" show "$pin:tools/archive_v2_pages.py" > "$scratch/runtime/archive_v2_pages.py" || return 1
    [[ $(git hash-object -- "$scratch/runtime/archive_core.py") == ee263f0f135433f4771a25ec5cb4bc581e99b6ab &&
       $(git hash-object -- "$scratch/runtime/archive_v2_pages.py") == 8bd18468e99c72c2844f1f304a4229e99ddad6dc &&
       $(git hash-object -- "$core/tools/bsv_portal.py") == 29cc89d4b30311fd9d6a7ff753a8da668b8935bc ]] || return 1
    for p in archive_v2_2022_polygon_private_carry.py archive_v2_2022_public_bsv_composer.py bsv_portal.py verify_2022_bsv_candidate.py; do
        cp -- "$core/tools/$p" "$scratch/runtime/$p" || return 1
    done
}
if ! setup 2>/dev/null; then printf '%s\n' '{"phase":"private-bsv-setup-blocked","published":false}'; exit 2; fi
python3 -B -I "$scratch/runtime/archive_v2_2022_public_bsv_composer.py" \
    --repo "$archive" --chisel "$core" --exemplar "$exemplar" --templates "$core/tools/archive-v2-2022-public-bsv-templates" \
    --manifest "$manifest" --copies "$copies" --evidence "$evidence" --out "$scratch/draft" 2>/dev/null
revision=$(python3 -B -I -c 'import json,sys; print(json.load(open(sys.argv[1]))["privateCommit"])' "$scratch/draft/draft-identity.json" 2>/dev/null)
[[ "$revision" =~ ^[a-f0-9]{40}$ ]] || exit 2
result=0
python3 -B -I "$scratch/runtime/verify_2022_bsv_candidate.py" --repo "$scratch/draft/chisel_2022" --rev "$revision" \
    > "$scratch/writer-identity.json" 2>/dev/null || result=$?
python3 -B -I -c 'import json,sys; a=json.load(open(sys.argv[1])); print(json.dumps({k:v for k,v in a.items() if k!="revision"},sort_keys=True))' "$scratch/writer-identity.json" 2>/dev/null
exit "$result"
