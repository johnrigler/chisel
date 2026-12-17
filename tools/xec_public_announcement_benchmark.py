#!/usr/bin/env python3
"""One bounded, read-only XEC block discovery benchmark; no custody or broadcasts."""
import argparse
from collections import Counter
import hashlib
import json
import os
import stat
from pathlib import Path
import time

import xec_asset_probe as wire
import xec_marker_probe as markers
import xec_voice_probe as voice
from xec_investigation import KNOWN_MESSAGE, create_original

WORKLOAD = "xec-public-announcements-001"
CONTROL = 966139
CONTROL_HASH = "00000000000000004f8870f9aa1c5181775930ca148139b7eafb1c700bd91811"
LIMIT = 30
SIZE = 50
MAX_PAGES = 6
CONFIRMATIONS = 6

class Gap(ValueError):
    pass

def binary(value, size):
    if not isinstance(value, bytes) or len(value) != size:
        raise Gap("malformed-protobuf")
    return value

def quantity(value):
    if type(value) is not int or value <= 0:
        raise Gap("malformed-count")
    return value

def block(provider, height):
    raw = wire.one(provider.block_at_height(height), 1)
    if not isinstance(raw, bytes) or wire.one(raw, 3) != height:
        raise Gap("height-mismatch")
    return {
        "hash": binary(wire.one(raw, 1), 32)[::-1].hex(),
        "prev": binary(wire.one(raw, 2), 32)[::-1].hex(),
        "time": quantity(wire.one(raw, 5)),
        "transactions": quantity(wire.one(raw, 7)),
        "outputs": quantity(wire.one(raw, 9)),
    }

def kinds(outputs):
    known = {i: (kind, text) for i,kind,text in voice.messages(outputs)}
    for i, (script, _, _) in enumerate(outputs):
        if not isinstance(script, bytes):
            raise Gap("malformed-output-script")
        if not script.startswith(b"\x6a"):
            continue
        if i in known:
            kind, text = known[i]
            yield ("plain" if kind=="untyped-text" else kind), text
            continue
        try:
            empp, ops = markers.pushes(script)
        except ValueError:
            yield "unknown", None
            continue
        text = voice.plain(ops[0]) if not empp and len(ops)==1 else None
        if text and len(text)>=4 and any(c.isalpha() for c in text):
            yield "plain", text
        else:
            yield "unknown", None

def inspect(raw, coords, height):
    if not isinstance(raw, bytes):
        raise Gap("malformed-transaction")
    tx = voice.txid(raw)
    meta = wire.one(raw, 8)
    if not isinstance(meta, bytes) or wire.one(meta, 1) != height or (
            binary(wire.one(meta, 2), 32)[::-1].hex() != coords["hash"] or
            wire.one(meta, 3) != coords["time"]):
        raise Gap("transaction-block-mismatch")
    ins, outs = voice.tx_scripts(raw)
    seen = Counter()
    control = False
    for kind,text in kinds(outs):
        seen[kind] += 1
        if (tx == voice.ORIGINAL and kind == "drop" and text is not None and
                hashlib.sha256(text.encode()).hexdigest() == KNOWN_MESSAGE):
            control = True
    recognized = sum(n for k,n in seen.items() if k != "unknown") > 0
    scripts = sorted({hashlib.sha256(s).hexdigest() for s in ins if voice.is_address_script(s)}) if recognized else []
    return tx, len(outs), seen, recognized, scripts, control

def scan_block(provider, height, role, started, clock=time.time, timer=time.monotonic,
               provider_errors=(), transient_errors=()):
    begin = timer()
    stats = {"height": height, "role": role, "verified": False, "transactionsRead": 0,
             "outputsRead": 0, "opReturnKinds": {}, "fundingScriptHashes": [],
             "messageTransactions": [], "firstMessageSeconds": None, "anchorVerified": False}
    try:
        coords = block(provider, height)
        stats.update(hash=coords["hash"], parent=coords["prev"], expectedTransactions=coords["transactions"],
                     expectedOutputs=coords["outputs"])
        if role == "control" and coords["hash"] != CONTROL_HASH:
            raise Gap("positive-control-block-changed")
        count = coords["transactions"]
        pages = (count + SIZE - 1)//SIZE
        if pages > MAX_PAGES:
            raise Gap("block-exceeds-page-bound")
        seen, sources, messages, counts = set(), set(), [], Counter()
        for page in range(pages):
            data = provider.block_transactions(coords["hash"], page, SIZE)
            txs = [v for k,v in wire.fields(data) if k==1]
            if (wire.one(data, 2) != pages or wire.one(data, 3) != count or
                    len(txs) != min(SIZE,count-page*SIZE)):
                raise Gap("paged-coverage-mismatch")
            for raw in txs:
                tx, outputs, classifications, recognized, scripts, anchor = inspect(raw, coords, height)
                if tx in seen:
                    raise Gap("duplicate-transaction")
                seen.add(tx)
                stats["transactionsRead"] += 1
                stats["outputsRead"] += outputs
                counts.update(classifications)
                if recognized:
                    if stats["firstMessageSeconds"] is None:
                        stats["firstMessageSeconds"] = round(max(0, clock()-started),3)
                    messages.append(tx)
                    sources.update(scripts)
                stats["anchorVerified"] |= anchor
        if len(seen)!=count or stats["outputsRead"]!=coords["outputs"]:
            raise Gap("block-count-mismatch")
        if block(provider,height) != coords:
            raise Gap("canonical-block-changed")
        stats.update(verified=True, opReturnKinds=dict(counts), fundingScriptHashes=sorted(sources),
                     messageTransactions=messages)
    except Gap as exc:
        stats["gap"] = str(exc)
    except (ValueError, IndexError, TypeError, OverflowError):
        stats["gap"] = "provider-response-decode"
    except transient_errors:
        raise
    except provider_errors as exc:
        # FileProxy ProviderError contains only stable sanitized text, not raw response data.
        stats["gap"] = "block-endpoint-or-transport"
        stats["providerError"] = str(exc)
    stats["activeSeconds"] = round(max(0,timer()-begin),3)
    return stats

def aggregate(rows, section):
    all_rows = [r for r in rows if r["role"]==section]
    good = [r for r in all_rows if r["verified"]]
    kinds_count = Counter()
    for r in good:
        kinds_count.update(r["opReturnKinds"])
    txids = set().union(*(set(r["messageTransactions"]) for r in good))
    funding = set().union(*(set(r["fundingScriptHashes"]) for r in good))
    timing = [r["firstMessageSeconds"] for r in good if r["firstMessageSeconds"] is not None]
    seconds = sum(r["activeSeconds"] for r in good)
    total = sum(r["transactionsRead"] for r in good)
    detail = [{k:v for k,v in r.items() if k not in ("messageTransactions","fundingScriptHashes")} for r in all_rows]
    return {"blocks": detail, "verifiedBlocks": [r["height"] for r in good],
            "gaps":[{"height":r["height"],"reason":r["gap"]} for r in all_rows if not r["verified"]],
            "transactions": total, "outputs": sum(r["outputsRead"] for r in good),
            "opReturnOutputs": sum(kinds_count.values()),
            "classifications": {k:kinds_count[k] for k in ("drop","cashtab-message","plain","unknown")},
            "messageTransactions":len(txids), "observedDistinctFundingScripts":len(funding),
            "activeSeconds": round(seconds,3), "transactionsPerSecond": round(total/seconds,2) if seconds else None,
            "timeToFirstMessageSeconds":min(timing) if timing else None,
            "anchorVerified": any(r["anchorVerified"] for r in good)}

def private_workload_path(path):
    path.mkdir(mode=0o700,parents=True,exist_ok=True)
    # The dispatch root may be reached through the operator's mount alias.
    # Resolve that alias before using the existing strict append-only helper.
    # The workload directory itself must never be a link or shared.
    info = path.lstat()
    if not stat.S_ISDIR(info.st_mode) or info.st_uid != os.getuid() or info.st_mode & 0o077:
        raise Gap("invalid-private-workload-directory")
    root = path.resolve(strict=True)
    for name in ("plan.json", "blocks.json", "blocks.json.lock", "graph-seeds.json"):
        p = root/name
        if p.is_symlink():
            raise Gap("unsafe-existing-checkpoint")
        if p.exists():
            info = p.lstat()
            if not stat.S_ISREG(info.st_mode) or info.st_uid != os.getuid() or info.st_nlink != 1 or info.st_mode & 0o077:
                raise Gap("unsafe-existing-checkpoint")
    return root

def main(argv=None):
    import investigation as frontier
    from fileproxy.xec_chronik import Chronik, ProviderError, ProviderBackoff, BudgetExhausted

    p = argparse.ArgumentParser()
    p.add_argument("--state",type=Path,required=True)
    p.add_argument("--provider-state",type=Path,required=True)
    args = p.parse_args(argv)
    report = dict(schema="chisel-xec-block-announcement-benchmark-v1",workload=WORKLOAD,
                  confirmations=CONFIRMATIONS, pageSize=SIZE, maxPagesPerBlock=MAX_PAGES,
                  methodology="One Chronik mirror; counts and per-transaction block identity checked; "
                              "provider observation, not full consensus validation. Plain text is heuristic; "
                              "funding scripts are not people. Positive control excluded from recent discoveries.")
    provider = None
    stage = "private-checkpoint-directory"
    try:
        args.state = private_workload_path(args.state)
        manifest = args.state/"plan.json"
        graph = args.state/"blocks.json"
        stage = "provider-state-open"
        provider = Chronik(args.provider_state,workload=WORKLOAD,limit=LIMIT,delay=2)
        stage = "canonical-tip"
        if not manifest.exists():
            started=time.time()
            tip=provider.chain_tip()
            height=quantity(wire.one(tip,2))
            tiphash=binary(wire.one(tip,1),32)[::-1].hex()
            newest=height-CONFIRMATIONS+1
            if newest-1 <= CONTROL:
                raise Gap("provider-tip-too-old")
            data={"startedAt":started,"reportedTip":height,"reportedTipHash":tiphash,"recent":[newest-1,newest]}
            stage = "checkpoint-write"
            create_original(manifest,(json.dumps(data)+"\n").encode())
        stage = "checkpoint-read"
        plan=json.loads(manifest.read_bytes())
        report.update({k:v for k,v in plan.items() if k!="startedAt"})
        def expand(key,_):
            role,h=key.split(":")
            return scan_block(provider,int(h),role,plan["startedAt"],
                              provider_errors=(ProviderError,), transient_errors=(ProviderBackoff, BudgetExhausted)),[]
        expected=[f"recent:{h}" for h in plan["recent"]]+[f"control:{CONTROL}"]
        stage = "block-frontier"
        data=frontier.run(graph,expected,expand,max_depth=0,max_nodes=3,max_steps=3)
        rows=[r["observation"] for r in data["records"]]
        stage = "final-canonical-verification"
        for r in rows:
            if not r["verified"]:
                continue
            try:
                if block(provider,r["height"])["hash"] != r["hash"]:
                    r.update(verified=False,gap="canonical-membership-changed-before-report")
            except (ProviderBackoff, BudgetExhausted):
                raise
            except (Gap, ProviderError, ValueError, TypeError, IndexError):
                r.update(verified=False,gap="canonical-membership-unavailable-before-report")
        kept=[r for r in rows if r["verified"] and r["role"]=="recent"]
        if len(kept)==2 and kept[1]["parent"]!=kept[0]["hash"]:
            for r in kept: r.update(verified=False,gap="adjacent-block-link-mismatch")
        # Future reproducible, bounded address/graph follow-up can consume these
        # confirmed recent transaction seeds; don't run that workload in this benchmark.
        seeds=[f"tx:{tx}" for r in rows if r["verified"] and r["role"]=="recent"
               for tx in r["messageTransactions"][:3]][:6]
        stage = "graph-seed-checkpoint"
        if seeds:
            create_original(args.state/"graph-seeds.json",(json.dumps(seeds)+"\n").encode())
        report.update(recent=aggregate(rows,"recent"),control=aggregate(rows,"control"),
                      recentGraphSeeds=len(seeds),wallSeconds=round(max(0,time.time()-plan["startedAt"]),3))
        code=0 if report["recent"]["verifiedBlocks"]==plan["recent"] and report["control"]["anchorVerified"] else 2
        report["status"]="verified-bounded-benchmark" if code==0 else "benchmark-with-gaps"
    except (ProviderBackoff,BudgetExhausted) as exc:
        prior = frontier.inspect(graph)["records"] if graph.exists() else []
        report.update(recent=aggregate([r["observation"] for r in prior],"recent"),
                      control=aggregate([r["observation"] for r in prior],"control"))
        shared=isinstance(exc,ProviderBackoff) or provider.status()["requests"]<LIMIT
        code=75 if shared else 2
        report.update(status="paused" if shared else "benchmark-with-gaps",stopReason=type(exc).__name__,stage=stage)
    except (ProviderError,ValueError,OSError,TypeError,OverflowError) as exc:
        reason = str(exc)
        labels = {"invalid-private-workload-directory","unsafe-existing-checkpoint","provider-tip-too-old",
                  "malformed-count","malformed-protobuf","truncated varint","oversized varint",
                  "invalid field","truncated field","unsupported wire type","archive destination conflict",
                  "symlink in archive stage"}
        report.update(status="failed",stage=stage,stopReason=reason if reason in labels else type(exc).__name__)
        code=2
    if provider is not None:
        report["provider"]=provider.status()
    print(json.dumps(report,sort_keys=True))
    return code

if __name__ == "__main__":
    raise SystemExit(main())
