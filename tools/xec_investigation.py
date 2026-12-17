#!/usr/bin/env python3
"""Bounded XEC communication study. The dispatcher supplies pinned dependencies."""
import argparse
from collections import Counter
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import tempfile

import archive_paths
import xec_asset_probe as wire
import xec_voice_probe as voice

PAGE_SIZE = 20
PAGES = {"sender": 15, "recipient": 2}
RECIPIENTS = 3
GRAPH_NEIGHBORS = 4  # at most 1 + 4 + 16 nodes before deduplication
KNOWN_MESSAGE = "34efd99e3f1048578525b6230cb7fb275d822509a48fba16b6e8ec0f5257c4f5"


def ref(raw):
    value = wire.one(raw, 1) if isinstance(raw, bytes) else None
    return value[::-1].hex() if isinstance(value, bytes) and len(value) == 32 and any(value) else None


def inspect_tx(raw, subject):
    txid = voice.txid(raw)
    ins, outs = voice.tx_scripts(raw)
    block = wire.one(raw, 8)
    height = wire.one(block, 1, 0) if isinstance(block, bytes) else None
    block_hash = wire.one(block, 2) if isinstance(block, bytes) else None
    stamp = voice.timestamp(raw)
    if type(height) is not int or height < 0 or not isinstance(block_hash, bytes) or len(block_hash) != 32 or not stamp:
        height, stamp, block_hash = None, None, None
    parents, children = [], []
    for field, component in wire.fields(raw):
        if field == 3:
            parent = ref(wire.one(component, 1))
            if parent:
                parents.append(parent)
        if field == 4:
            child = ref(wire.one(component, 4))
            if child:
                children.append(child)
    parents, children = list(dict.fromkeys(parents)), list(dict.fromkeys(children))
    direction = ("funded" if ins and all(s == subject for s in ins) else
                 "mixed" if subject in ins else "received" if any(s == subject for s, _, _ in outs)
                 else "unrelated")
    msgs = [{"output": n, "kind": kind, "gitHubRelated": bool(voice.GITHUB.search(text)),
             "digest": hashlib.sha256(text.encode()).hexdigest()}
            for n, kind, text in voice.messages(outs)]
    return dict(txid=txid, height=height, blockHash=block_hash[::-1].hex() if block_hash else None,
                timestamp=stamp, direction=direction, messages=msgs, parents=parents, children=children,
                opReturns=sum(s.startswith(b"\x6a") for s, _, _ in outs))


def make_expander(provider):
    def expand(key, depth):
        kind, *args = key.split(":")
        if kind == "tx":
            ident, = args
            raw = provider.tx(ident)
            observation = inspect_tx(raw, voice.SCRIPT)
            if observation["txid"] != ident:
                raise ValueError("txid mismatch")
            nearby = list(dict.fromkeys(
                observation["parents"][:GRAPH_NEIGHBORS // 2] +
                observation["children"][:GRAPH_NEIGHBORS // 2]))
            pending = ["tx:" + other for other in nearby] if depth < 2 else []
            observation["graphNeighborsOmitted"] = (
                len(set(observation["parents"] + observation["children"])) - len(nearby)
                if depth < 2 else len(set(observation["parents"] + observation["children"])))
            if ident == voice.ORIGINAL:
                if (observation["height"] is None or observation["direction"] != "funded" or
                        not any(m["digest"] == KNOWN_MESSAGE and m["kind"] == "drop" for m in observation["messages"])):
                    raise ValueError("original confirmed public drop did not match voice probe")
                _, outputs = voice.tx_scripts(raw)
                # Fixed first distinct non-token recipient scripts in output order, not a random sample.
                recipients = list(dict.fromkeys(s for s, n, token in outputs
                                                if voice.is_address_script(s) and s != voice.SCRIPT and n > 0 and not token))
                observation["recipientScripts"] = len(recipients)
                pending += [("h:sender:" + voice.SCRIPT.hex() + ":0", depth)]
                pending += [("h:recipient:" + s.hex() + ":0", depth) for s in recipients[:RECIPIENTS]]
            return observation, pending

        role, script, page_s = args
        page = int(page_s)
        data = provider.history(script, page, page_size=PAGE_SIZE)
        count, pages = wire.one(data, 3, 0), wire.one(data, 2, 0)
        raw_txs = [value for field, value in wire.fields(data) if field == 1]
        if not isinstance(pages, int) or not isinstance(count, int) or len(raw_txs) > PAGE_SIZE:
            raise ValueError("invalid script history page")
        txs = [inspect_tx(raw, bytes.fromhex(script)) for raw in raw_txs]
        more = bool(txs) and page + 1 < pages
        pending = [(f"h:{role}:{script}:{page + 1}", depth)] if more and page + 1 < PAGES[role] else []
        return {"role": role, "page": page, "providerReportedPages": pages, "providerReportedCount": count,
                "sampleCapReached": more and not pending, "transactions": txs}, pending
    return expand


def summarize(frontier, provider, archive_limit=6):
    issue = {"txid": voice.ORIGINAL, "messageSha256": KNOWN_MESSAGE}
    graph = []
    histories = {}
    selected = {}
    for record in frontier["records"]:
        row, key = record["observation"], record["key"]
        if key.startswith("tx:"):
            graph.append(row)
            if row["txid"] == voice.ORIGINAL:
                selected[row["txid"]] = row
                issue.update({k: row[k] for k in ("height", "timestamp", "recipientScripts")})
                issue["verified"] = True
            continue
        history = histories.setdefault(key.rsplit(":", 1)[0], [])
        history.append(row)
    result = []
    for pages in histories.values():
        rows = {tx["txid"]: tx for p in pages for tx in p["transactions"]}
        stamps = [tx["timestamp"] for tx in rows.values() if tx["timestamp"]]
        role = pages[0]["role"]
        counts = {p["providerReportedCount"] for p in pages}
        page_counts = {p["providerReportedPages"] for p in pages}
        candidates = []
        if role == "sender":
            for tx in rows.values():
                if tx["height"] is not None and tx["direction"] == "funded" and any(
                        m["kind"] == "drop" and m["gitHubRelated"] for m in tx["messages"]):
                    candidates.append(tx["txid"])
                    # Budget archive storage independently; never archive recipient samples.
                    if len(selected) < archive_limit:
                        selected.setdefault(tx["txid"], tx)
        result.append({"role": role, "pages": len(pages), "uniqueTransactions": len(rows),
                       "reportedCounts": sorted(counts), "reportedPages": sorted(page_counts),
                       "reportedCountChanged": len(counts) > 1 or len(page_counts) > 1,
                       "completeReportedHistory": len(counts) == 1 and len(page_counts) == 1 and
                           len(rows) == next(iter(counts)) and len(pages) >= next(iter(page_counts)),
                       "duplicatedRows": sum(len(p["transactions"]) for p in pages) - len(rows),
                       "capped": any(p["sampleCapReached"] for p in pages),
                       "direction": dict(Counter(tx["direction"] for tx in rows.values())),
                       "recognizedMessageKinds": dict(Counter(m["kind"] for tx in rows.values() for m in tx["messages"])),
                       "oldestConfirmed": voice.when(min(stamps)) if stamps else None,
                       "newestConfirmed": voice.when(max(stamps)) if stamps else None,
                       "publicSenderDropCandidates": sorted(candidates)})
    graph_ids = {x["txid"] for x in graph}
    edges = sorted({(a["txid"], b) for a in graph for b in a["children"] if b in graph_ids} |
                   {(b, a["txid"]) for a in graph for b in a["parents"] if b in graph_ids})
    all_ids = graph_ids | {tx["txid"] for pages in histories.values() for p in pages for tx in p["transactions"]}
    return {"schema": "chisel-xec-investigation-v1", "workload": "xec-communication-001",
            "status": frontier["status"], "anchor": issue, "frontier": frontier["coverage"],
            "provider": provider.status(), "history": result, "uniqueTransactions": len(all_ids),
            "graphTransactions": len(graph), "observedGraphEdges": len(edges),
            "graphOmittedNeighborRefsUpperBound": sum(x["graphNeighborsOmitted"] for x in graph),
            "method": "newest-first mutable script histories; first three distinct non-token recipient scripts; up to two parents and two spenders per expanded transaction, at most two hops; no ownership, authorship, reply or completeness inference",
            "graphEdges": edges}, selected


def create_original(path, payload):
    """Atomic append-only publication inside the private staging root."""
    if any(ancestor.is_symlink() for ancestor in (path, *path.parents)):
        raise ValueError("symlink in archive stage")
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as f:
        tmp = Path(f.name)
        f.write(payload)
        f.flush()
        os.fsync(f.fileno())
    try:
        try:
            os.link(tmp, path)
        except FileExistsError:
            if path.read_bytes() != payload:
                raise ValueError("archive destination conflict") from None
    finally:
        tmp.unlink()


def stage_one(state, provider, txid, tx):
    payload = provider.raw_tx(txid)
    digest = lambda data: hashlib.sha256(hashlib.sha256(data).digest()).digest()[::-1].hex()
    if len(payload) >= 10 and digest(payload) == txid:
        raw = payload
    else:
        try:
            raw = wire.one(payload, 1)
        except ValueError:
            raise ValueError("raw-envelope-invalid") from None
        if not isinstance(raw, bytes) or len(raw) < 10 or digest(raw) != txid:
            raise ValueError("raw-txid-mismatch")
    year = datetime.fromtimestamp(tx["timestamp"], timezone.utc).year
    if not 2019 <= year <= 2027:
        raise ValueError("block year outside configured archives")
    relative = archive_paths.transaction_path("xec", tx["height"], txid).relative_to("data/transactions").with_suffix(".tx")
    path = state.resolve(strict=True) / "archive-v2-stage" / str(year) / relative
    # Match chisel_2026/native_custody.py; readers verify this sidecar
    # independently of the provider envelope, which is deliberately not archived.
    meta = {"schema": "chisel-native-transaction-v1", "coin": "xec", "txid": txid,
            "size": len(raw), "blockHeight": tx["height"], "blockHash": tx["blockHash"],
            "blockTime": tx["timestamp"], "source": "chronik",
            "txidVerified": True, "txidAlgorithm": "sha256d",
            "wireSha256": hashlib.sha256(raw).hexdigest(),
            "selectionReasons": ["xec-communication-001-public-drop"]}
    create_original(path, raw)
    sidecar = path.with_suffix(".meta.json")
    create_original(sidecar, (json.dumps(meta, sort_keys=True, separators=(",", ":")) + "\n").encode())
    return {"archive": f"chisel_{year}", "path": relative.as_posix(), "txid": txid,
                  "metadata": relative.with_suffix(".meta.json").as_posix(),
                  "blockHash": tx["blockHash"], "bytes": len(raw)}


def stage_raw(state, provider, choice, failures=None):
    records = []
    for txid, tx in sorted(choice.items(), key=lambda kv: (kv[0] != voice.ORIGINAL, kv[0])):
        try:
            records.append(stage_one(state, provider, txid, tx))
        except (ValueError, OSError) as exc:
            if failures is None:
                raise
            label = str(exc) if type(exc) is ValueError and str(exc) in {
                "raw-envelope-invalid", "raw-txid-mismatch", "archive destination conflict",
                "symlink in archive stage", "block year outside configured archives"} else type(exc).__name__
            failures.append({"txid": txid, "reason": label})
    return records


def main(argv=None):
    import investigation as engine
    from fileproxy.xec_chronik import Chronik, ProviderBackoff, BudgetExhausted, ProviderError

    p = argparse.ArgumentParser()
    p.add_argument("--state", type=Path, required=True)
    p.add_argument("--provider-state", type=Path, required=True)
    p.add_argument("--max-steps", type=int, choices=range(1, 13), default=8)
    p.add_argument("--resume-staging", action="store_true")
    p.add_argument("--archive-limit", type=int, choices=(6, 10), default=6)
    a = p.parse_args(argv)
    if a.archive_limit != 6 and not a.resume_staging:
        p.error("expanded archive selection requires a completed checkpoint")
    a.state.mkdir(mode=0o700, parents=True, exist_ok=True)
    graph = a.state / "graph.json"
    provider = Chronik(a.provider_state, workload="xec-communication-001", limit=100, delay=2)
    try:
        if a.resume_staging:
            outcome = engine.inspect(graph)
            if outcome["status"] == "pending" or not outcome["records"]:
                raise ValueError("incomplete checkpoint")
        else:
            outcome = engine.run(graph, ["tx:" + voice.ORIGINAL], make_expander(provider),
                                 max_depth=2, max_nodes=64, max_steps=a.max_steps)
        report, selected = summarize(outcome, provider, archive_limit=a.archive_limit)
        if outcome["status"] == "pending":
            print(json.dumps(report, sort_keys=True))
            return 75
        failures = []
        records = stage_raw(a.state, provider, selected, failures)
        archive_status = ("partially-staged" if records else "blocked") if failures else "staged-only"
        report["archive"] = {"status": archive_status, "records": records, "failures": failures,
                             "blocker": "annual archive v2 root custody cutover pending; no live archive change"}
    except (ProviderBackoff, BudgetExhausted, ProviderError, ValueError, OSError, OverflowError) as exc:
        if graph.is_file():
            report, _ = summarize(engine.inspect(graph), provider)
        else:
            report = {"schema": "chisel-xec-investigation-v1", "workload": "xec-communication-001"}
        report.update(provider=provider.status(), stopReason=type(exc).__name__)
        if isinstance(exc, ProviderBackoff):
            report["status"] = "paused"
            code = 75
        elif isinstance(exc, BudgetExhausted):
            # A workload cap is terminal; the independent daily pool resets.
            daily_only = report["provider"]["requests"] < report["provider"]["limit"]
            report["status"] = "paused" if daily_only else "budget-limited"
            report["stopReason"] = "shared-daily-quota" if daily_only else "workload-request-quota"
            code = 75 if daily_only else 2
        else:
            report["status"] = "failed"
            code = 1
        print(json.dumps(report, sort_keys=True))
        return code
    report["status"] = "staging-partial" if failures else "bounded-sample-finished"
    report["provider"] = provider.status()
    print(json.dumps(report, sort_keys=True))
    return 2 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
