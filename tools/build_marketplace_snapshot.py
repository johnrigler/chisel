#!/usr/bin/env python3
"""Build the derived eCash observation snapshot from bounded probe transcripts.

No network, wallet data or transaction custody. Source observations remain
in the Chisel dispatcher transcripts. Write to the annual ledger register.
"""
import argparse
import json
from pathlib import Path
import re

TOKEN = re.compile(r"[0-9a-f]{64}")


def report(path, schema):
    lines = (json.loads(line) for line in path.read_text().splitlines()
             if line.startswith("{"))
    matches = [item for item in lines if item.get("schema") == schema and item.get("status") == "ok"]
    if len(matches) != 1:
        raise ValueError(f"Expected one successful {schema} report")
    return matches[0]


def metadata(row, token):
    if row.get("tokenId") != token or row.get("protocol") not in ("SLP", "ALP"):
        return None
    return {k: row[k] for k in ("tokenId", "protocol", "ticker", "name", "decimals")}


def build(market, marker):
    groups = []
    counts = {}
    for key, kind in (("fungible", "fungible"), ("nftGroups", "NFT group")):
        group = market[key]
        ids = group["tokenIds"]
        if len(ids) != group["sampleCount"] or len(set(ids)) != len(ids):
            raise ValueError("Inconsistent market group sample")
        meta = {row["tokenId"]: row for row in group["metadata"]}
        counts[key] = {"sampleCount": len(ids), "morePages": bool(group["morePages"])}
        for token in ids:
            if not TOKEN.fullmatch(token):
                raise ValueError("Invalid token ID")
            groups.append({"tokenId": token, "kind": kind,
                           "metadata": metadata(meta.get(token, {}), token)})
    drops = []
    for row in marker["drop"]["tokens"]:
        token = row["tokenId"]
        if not TOKEN.fullmatch(token) or not TOKEN.fullmatch(row["exampleTxid"]):
            raise ValueError("Invalid drop identity")
        drops.append({"tokenId": token, "sampledEvents": row["sampledEvents"],
                      "exampleTxid": row["exampleTxid"],
                      "metadata": metadata(row.get("metadata", {}), token)})
    rounds = []
    seen = set()
    for row in marker["xecx"]["rounds"]:
        if not TOKEN.fullmatch(row["txid"]) or row["txid"] in seen:
            raise ValueError("Invalid or duplicate payout round")
        seen.add(row["txid"])
        rounds.append({key: row[key] for key in ("txid", "day", "distributedSats",
                      "eligibleTokenSats", "ineligibleTokenSats",
                      "minEligibleTokenSats", "excludedHolders", "paymentOutputs")})
    return {
        "schema": "chisel-ecash-marketplace-v1", "ledgerId": "ecash-mainnet",
        "originYear": 2026, "profile": "ecash-mainnet.json",
        "observedAt": max(market["observedAt"], marker["observedAt"]),
        "coverage": "bounded newest-first samples; no complete days or offer/fill validation",
        "agora": {"observedAt": market["observedAt"], "provider": market["provider"],
                  "tipHeight": market["tipHeight"], "counts": counts, "groups": groups},
        "drop": {"observedAt": marker["observedAt"], "provider": marker["provider"],
                 "sampled": marker["drop"]["sampled"],
                 "confirmedClassicDrop": marker["drop"]["confirmedClassicDrop"],
                 "reportedHistoryTransactions": marker["drop"]["reportedHistoryTransactions"],
                 "tokens": drops},
        "xecx": {"observedAt": marker["observedAt"], "provider": marker["provider"],
                 "sampled": marker["xecx"]["sampled"],
                 "confirmedTaggedFunded": marker["xecx"]["confirmedTaggedFunded"],
                 "reportedHistoryTransactions": marker["xecx"]["reportedHistoryTransactions"],
                 "rounds": rounds},
        "sourceRefs": ["https://github.com/johnrigler/chisel/blob/main/debug/xec-asset-probe-v2.ts",
                       "https://github.com/johnrigler/chisel/blob/main/debug/xec-marker-probe-v1.ts"],
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--market", type=Path, required=True)
    parser.add_argument("--markers", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    result = build(report(args.market, "chisel-xec-asset-probe-v2"),
                   report(args.markers, "chisel-xec-payout-marker-probe-v1"))
    args.output.write_text(json.dumps(result, ensure_ascii=True, indent=2) + "\n")


if __name__ == "__main__":
    main()
