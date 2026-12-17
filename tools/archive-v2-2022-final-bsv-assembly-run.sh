#!/usr/bin/env bash
set -euo pipefail
umask 077
[[ $# == 4 ]] || exit 2
core=$1 stage_repo=$2 source=$3 out=$4
if [[ -L "$source" || -L "$out" || -L "$source/draft" ]]; then exit 2; fi
source=$(realpath -e -- "$source")
out=$(realpath -e -- "$out")
stage_repo=$(realpath -e -- "$stage_repo")
python3 -B -I "$core/tools/archive_v2_2022_final_private_assembly.py" \
  --root "$source/draft/chisel_2022" --stage-repo "$stage_repo" \
  --draft-identity "$source/draft/draft-identity.json" --writer-identity "$source/writer-identity.json" --out "$out"
