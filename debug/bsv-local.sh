#!/usr/bin/env bash
# Shared UTXO worker; select only the ledger.
coin=bsv
source "$(dirname "$(realpath -- "$0")")/utxo-local.sh" "$@"
