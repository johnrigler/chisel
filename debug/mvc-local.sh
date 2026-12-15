#!/usr/bin/env bash
# Shared UTXO worker; select only the ledger.
coin=mvc
source "$(dirname "$(realpath -- "$0")")/utxo-local.sh" "$@"
