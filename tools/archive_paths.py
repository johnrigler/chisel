"""Canonical custody coordinates. Contract: chisel_2026/AGENTS.md."""
from pathlib import Path
import re

def block_path(coin, height, chain_id=None):
    if not re.fullmatch(r"[a-z0-9_-]+", coin) or type(height) is not int or height < 0:
        raise ValueError("Invalid ledger or height")
    base = Path("data/transactions") / coin
    if coin == "evm":
        if not re.fullmatch(r"[1-9][0-9]*", str(chain_id)):
            raise ValueError("Explicit EVM chain ID required")
        base /= str(chain_id)
    elif chain_id is not None:
        raise ValueError("Chain ID is only used for EVM")
    return base / str(height // 1000) / str(height)

def transaction_path(coin, height, txid, chain_id=None):
    if not re.fullmatch(r"[0-9a-f]{64}", txid):
        raise ValueError("Invalid TXID")
    return block_path(coin, height, chain_id) / (txid + ".json")
