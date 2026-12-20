#!/usr/bin/env python3
"""BSV read adapter for Chisel's shared verified block ingestion worker."""
import json
import time
from urllib.request import Request, urlopen
from content_guard import require_available

from utxo_scan import decode as decode_wire, hashid, merkle, reasons

BASE = "https://api.whatsonchain.com/v1/bsv/main"
MAX_RAW = 80 * 1024 * 1024


class API:
    def __init__(self, delay=.35, deadline=float("inf")):
        self.delay = delay
        self.deadline = deadline

    def request(self, path, limit=32 * 1024 * 1024):
        require_available(path)
        remaining = self.deadline - time.monotonic()
        if remaining < self.delay + 1:
            raise TimeoutError("BSV request budget exhausted")
        time.sleep(self.delay)
        req = Request(BASE + path, headers={"Accept": "application/json, text/plain",
                                            "User-Agent": "Chisel-BSV/1"})
        with urlopen(req, timeout=min(15, remaining - self.delay)) as response:
            data = response.read(limit + 1)
        if len(data) > limit:
            raise ValueError("BSV provider response exceeds byte budget")
        return data

    def get(self, path):
        # Expose the shared worker's normalized read interface.
        if path == "/block/info":
            return json.loads(self.request("/chain/info"))
        if path.startswith("/block/"):
            height = int(path.rsplit("/", 1)[1])
            block = json.loads(self.request("/block/height/" + str(height)))
            return dict(block, blockHash=block["hash"], merkleRoot=block["merkleroot"],
                        txCount=block["txcount"], timestamp=int(block["time"]) * 1000)
        if path.startswith("/tx/") and path.endswith("/raw"):
            txid = hashid(path.split("/")[2])
            data = self.request("/tx/" + txid + "/hex", 2 * MAX_RAW + 1024)
            try:
                value = json.loads(data)
            except ValueError:
                value = data.decode("ascii").strip()
            if not isinstance(value, str) or not value or len(value) > 2 * MAX_RAW:
                raise ValueError("Invalid BSV raw transaction response")
            return {"hex": value}
        raise ValueError("Unsupported BSV read path")


def decode(raw):
    return decode_wire(raw, "bsv")


def block_ids(api, height):
    block = api.get("/block/" + str(height))
    count = block["txCount"]
    root = hashid(block["merkleRoot"])
    digest = hashid(block["blockHash"])
    if block["height"] != height or type(count) is not int or count < 1:
        raise ValueError("Invalid BSV block metadata")
    ids = [hashid(x) for x in block.get("tx", [])]
    if not ids and count == 1:
        ids = [root]
    page_size = int((block.get("pages") or {}).get("size", 0))
    page = 1
    while len(ids) < count:
        if page_size > 0:
            part = json.loads(api.request("/block/hash/" + digest + "/page/" + str(page)))
            if not isinstance(part, list) or len(part) != min(page_size, count - len(ids)):
                raise ValueError("Incomplete BSV block page")
            page += 1
        else:
            part = [json.loads(api.request("/block/height/" + str(height) + "/txindex/" + str(len(ids))))]
        ids.extend(hashid(x) for x in part)
    if len(ids) != count or len(set(ids)) != count or merkle(ids) != root:
        raise ValueError("BSV block inventory failed Merkle verification")
    return block, ids
