#!/usr/bin/env python3
"""Bounded, read-only Chronik/Agora public marketplace discovery probe.

No wallet addresses, API credentials, writes to a ledger or data archives.
Chronik protobuf field numbers follow chronik-proto/proto/chronik.proto.
"""
import json
import urllib.request
import urllib.error
import urllib.parse
import datetime

BASES = ("https://chronik-native2.fabien.cash", "https://chronik-native3.fabien.cash")
BASE = BASES[0]
MAX_RESPONSE = 1024 * 1024

def fields(data):
    """Decode wire types 0, 1, 2, 5, rejecting malformed/truncated fields."""
    pos = 0
    def varint():
        nonlocal pos
        result = 0
        for shift in range(0, 70, 7):
            if pos >= len(data):
                raise ValueError("truncated varint")
            byte = data[pos]
            pos += 1
            result |= (byte & 127) << shift
            if byte < 128:
                return result
        raise ValueError("oversized varint")
    while pos < len(data):
        tag = varint()
        number, wire = tag >> 3, tag & 7
        if number == 0:
            raise ValueError("invalid field")
        if wire == 0:
            value = varint()
        elif wire in (1, 2, 5):
            size = varint() if wire == 2 else (8 if wire == 1 else 4)
            if size > len(data) - pos:
                raise ValueError("truncated field")
            value = data[pos:pos+size]
            pos += size
        else:
            raise ValueError("unsupported wire type")
        yield number, value

def one(data, number, default=None):
    return next((value for field, value in fields(data) if field == number), default)

def groups(data, prefix):
    ids = []
    cursor = b""
    for number, value in fields(data):
        if number == 1:
            group = one(value, 1)
            if not isinstance(group, bytes) or len(group) != 33 or group[:1] != prefix:
                raise ValueError("unexpected Agora group")
            ids.append(group[1:].hex())
        elif number == 2:
            cursor = value
    if len(ids) != len(set(ids)):
        raise ValueError("duplicate Agora groups")
    if not isinstance(cursor, bytes) or (cursor and (len(cursor) != 33 or cursor[:1] != prefix)):
        raise ValueError("unexpected Agora cursor")
    return ids, bool(cursor)

def metadata(data, token_id):
    if one(data, 1, b"").decode("ascii") != token_id:
        raise ValueError("token id mismatch")
    kind = one(data, 2, b"")
    protocol = "SLP" if one(kind, 1) is not None else "ALP" if one(kind, 2) is not None else "unknown"
    info = one(data, 3)
    if not isinstance(info, bytes):
        raise ValueError("genesis data absent")
    def label(field):
        return one(info, field, b"").decode("utf-8", "replace")[:120]
    decimals = one(info, 8, 0)
    if not isinstance(decimals, int) or not 0 <= decimals <= 9:
        raise ValueError("invalid decimals")
    return {"tokenId": token_id, "protocol": protocol, "ticker": label(1), "name": label(2), "decimals": decimals}

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

def get(path, base=BASE):
    # Only fixed public HTTPS endpoint, never redirects or credentials.
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect())
    req = urllib.request.Request(base + path, headers={"Accept": "application/x-protobuf", "User-Agent": "Chisel-public-asset-probe/1"})
    with opener.open(req, timeout=12) as response:
        data = response.read(MAX_RESPONSE + 1)
    if len(data) > MAX_RESPONSE:
        raise ValueError("response exceeds limit")
    return data

def run(fetch=get, provider=BASE):
    result = {"schema": "chisel-xec-asset-probe-v2", "observedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(), "provider": provider, "status": "ok"}
    stage = "blockchain-info"
    try:
        chain = fetch("/blockchain-info")
        tip_hash, height = one(chain, 1), one(chain, 2)
        if not isinstance(tip_hash, bytes) or len(tip_hash) != 32 or not isinstance(height, int) or height <= 0:
            raise ValueError("invalid chain tip")
        result["tipHeight"] = height
        result["tipHash"] = tip_hash[::-1].hex()
        # F = fungible token offers, G = NFT group offers.
        for prefix, name in ((b"F", "fungible"), (b"G", "nftGroups")):
            path = "/plugin/agora/groups?" + urllib.parse.urlencode({"prefix": prefix.hex(), "page_size": 10})
            stage = name + "-groups"
            ids, more = groups(fetch(path), prefix)
            result[name] = {"sampleCount": len(ids), "morePages": more, "tokenIds": ids, "metadata": []}
            for token_id in ids[:3]:
                try:
                    result[name]["metadata"].append(metadata(fetch("/token/" + token_id), token_id))
                except (OSError, ValueError, TypeError) as exc:
                    result[name]["metadata"].append({"tokenId": token_id, "error": error_label(exc)})
                    result["status"] = "partial"
    except (OSError, ValueError, TypeError) as exc:
        result["status"] = "failed"
        result["error"] = error_label(exc)
        result["stage"] = stage
    return result

def error_label(exc):
    # No URL, response body, exception text or host-local information in reports.
    return "HTTP " + str(exc.code) if isinstance(exc, urllib.error.HTTPError) else type(exc).__name__

if __name__ == "__main__":
    for base in BASES:
        result = run(lambda path: get(path, base), base)
        print(json.dumps(result, ensure_ascii=True, sort_keys=True), flush=True)
        if result["status"] in ("ok", "partial"):
            break
    raise SystemExit(0 if result["status"] == "ok" else 1)
