#!/usr/bin/env python3
"""Read-only, bounded public-address conversation study; no wallet or recipient addresses."""
import datetime as dt
import hashlib
import json
import re
import time
import urllib.request
from collections import Counter
import xec_asset_probe as c
import xec_marker_probe as markers
from xec_payout_probe import script_for

ADDRESS = "ecash:qr6lws9uwmjkkaau4w956lugs9nlg9hudqs26lyxkv"
ORIGINAL = "6a8bcab90a39afb366e5488cb30e52052551f7491d484185b8b834e9c805e607"
SCRIPT = script_for(ADDRESS)
PAGE_SIZE = 20
MAX_PAGES = 20
MAX_RESPONSE = 8 * 1024 * 1024
MAX_SECONDS = 135
HANDLE = re.compile(r"@?[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?\Z")
GITHUB = re.compile(r"github|alitayin|nausicaa", re.I)
def get(path):
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), c.NoRedirect())
    req = urllib.request.Request(c.BASE + path, headers={"Accept":"application/x-protobuf","User-Agent":"Chisel-public-voice-probe/1"})
    with opener.open(req, timeout=8) as response:
        data = response.read(MAX_RESPONSE + 1)
    if len(data) > MAX_RESPONSE:
        raise ValueError("response size limit")
    return data

def txid(tx):
    v = c.one(tx, 1)
    if not isinstance(v, bytes) or len(v) != 32:
        raise ValueError("invalid txid")
    return v[::-1].hex()

def timestamp(tx):
    b = c.one(tx, 8)
    stamp = c.one(b, 3, 0) if isinstance(b, bytes) else 0
    return stamp if isinstance(stamp, int) and stamp > 0 else None

def tx_scripts(tx):
    inputs, outputs = [], []
    for k, raw in c.fields(tx):
        if k == 3:
            inputs.append(c.one(raw, 3, b""))
        elif k == 4:
            outputs.append((c.one(raw, 2, b""), c.one(raw, 1, 0), isinstance(c.one(raw, 5), bytes)))
    return inputs, outputs

def is_address_script(s):
    return isinstance(s, bytes) and ((len(s)==25 and s.startswith(b"\x76\xa9\x14") and s.endswith(b"\x88\xac")) or (len(s)==23 and s.startswith(b"\xa9\x14") and s.endswith(b"\x87")))

def plain(raw):
    try:
        s = raw.decode("utf-8").strip()
        return s if s and len(s) <= 223 and all(v.isprintable() or v in "\r\n\t" for v in s) else None
    except (UnicodeDecodeError, AttributeError):
        return None

def messages(outputs):
    for i, (script, _, _) in enumerate(outputs):
        if not isinstance(script, bytes) or not script.startswith(b"\x6a"):
            continue
        try:
            empp, ops = markers.pushes(script)
        except ValueError:
            continue
        if empp or not ops:
            continue
        if len(ops)==3 and ops[0]==b"drop" and len(ops[1])==32:
            msg=plain(ops[2])
            if msg:
                yield i, "drop", msg
        elif len(ops)==2 and ops[0]==bytes.fromhex("6d02"):
            msg=plain(ops[1])
            if msg:
                yield i, "cashtab-message", msg
        elif len(ops)==1:
            msg=plain(ops[0])
            if msg and (GITHUB.search(msg) or HANDLE.fullmatch(msg)):
                yield i, "untyped-text", msg

def when(stamp):
    return dt.datetime.fromtimestamp(stamp, dt.timezone.utc).isoformat() if stamp else None

def scan(fetch=get, clock=time.monotonic):
    started=clock()
    result={"schema":"chisel-xec-public-voice-probe-v1","provider":c.BASE,"observedAt":when(int(dt.datetime.now(dt.timezone.utc).timestamp())),
            "subject":ADDRESS,"originalTxid":ORIGINAL,"status":"ok","pagesRead":0,"transactionsRead":0,"pageSize":PAGE_SIZE,
            "pageLimit":MAX_PAGES,"directionCounts":{},"outgoingMessageCounts":{},"incomingMessageCounts":{},
            "outgoingMessages":[],"candidateReplies":[],"coverage":"bounded newest-first mutable history; confirmation and direction from reported input/output scripts; no proof of authorship or reply intent"}
    direction=Counter(); outgoing=Counter(); incoming=Counter(); seen=set(); oldest=None; latest=None
    candidates=[]; outbound_payments=[]; total_counts=set(); page_counts=set(); samples_truncated=False
    try:
        anchor=fetch("/tx/"+ORIGINAL)
        assert txid(anchor)==ORIGINAL, "anchor txid mismatch"
        original_stamp=timestamp(anchor)
        ins, outs=tx_scripts(anchor)
        if not original_stamp or not ins or any(v!=SCRIPT for v in ins) or not any(k=="drop" and GITHUB.search(t) for _,k,t in messages(outs)):
            raise ValueError("anchor funding or message not verified by provider")
        recipients={s for s, n, token in outs if is_address_script(s) and s!=SCRIPT and n>0 and not token}
        if not recipients:
            raise ValueError("anchor has no recipient scripts")
        result.update(originalConfirmedAt=when(original_stamp),originalRecipientScriptCount=len(recipients),originalFundingMatches=True)
        path="/script/p2pkh/"+SCRIPT[3:23].hex()+"/history"
        for page in range(MAX_PAGES):
            if clock()-started>MAX_SECONDS:
                result["stopReason"]="time-budget"; break
            data=fetch(f"{path}?page={page}&page_size={PAGE_SIZE}")
            count,pages=c.one(data,3,0),c.one(data,2,0)
            txs=[raw for k,raw in c.fields(data) if k==1]
            if not isinstance(count,int) or not isinstance(pages,int) or len(txs)>PAGE_SIZE:
                raise ValueError("invalid history page")
            result["pagesRead"]+=1; total_counts.add(count); page_counts.add(pages)
            result.update(reportedHistoryTransactions=count,reportedHistoryPages=pages)
            for tx in txs:
                ident=txid(tx)
                if ident in seen: continue
                seen.add(ident); result["transactionsRead"]+=1
                stamp=timestamp(tx)
                ins,outs=tx_scripts(tx)
                if not stamp:
                    direction["unconfirmed"]+=1; continue
                oldest=min(stamp,oldest if oldest is not None else stamp);latest=max(stamp,latest if latest is not None else stamp)
                funds=bool(ins) and all(s==SCRIPT for s in ins)
                to_subject=any(s==SCRIPT and n>0 for s,n,_ in outs)
                from_other=SCRIPT not in ins and to_subject
                if funds:
                    direction["wholly_subject_funded"]+=1
                    for i,kind,msg in messages(outs):
                        outgoing[kind]+=1
                        if len(result["outgoingMessages"])<80:
                            entry={"txid":ident,"output":i,"confirmedAt":when(stamp),"kind":kind,"githubRelated":bool(GITHUB.search(msg)),
                                   "messageSha256":hashlib.sha256(msg.encode()).hexdigest()}
                            # Only drop broadcasts are previewed. Never export unsolicited direct messages or account IDs.
                            if kind=="drop":
                                entry["broadcastText"]=msg
                            result["outgoingMessages"].append(entry)
                        else: samples_truncated=True
                    if stamp>original_stamp:
                        for s,n,token in outs:
                            if s in recipients and n==10_000_000 and not token:
                                outbound_payments.append((stamp,s,ident))
                elif from_other:
                    direction["incoming"]+=1
                    matched={s for s in ins if s in recipients}
                    for i,kind,msg in messages(outs):
                        incoming[kind]+=1
                        if stamp<original_stamp:continue
                        github=bool(GITHUB.search(msg));handle=bool(HANDLE.fullmatch(msg))
                        if not github and not handle:continue
                        entry={"txid":ident,"output":i,"confirmedAt":when(stamp),"kind":kind,
                               "originalRecipientInput":bool(matched),"githubMention":github,"usernameShaped":handle}
                        if len(result["candidateReplies"])<80:
                            result["candidateReplies"].append(entry)
                        else:samples_truncated=True
                        candidates.append((stamp,matched,ident))
                else:
                    direction["mixed_or_unclassified"]+=1
            if not txs or page+1>=pages:
                result["stopReason"]="history-end";break
        else: result["stopReason"]="page-budget"
    except (OSError, ValueError, TypeError, AssertionError) as e:
        result["error"]=c.error_label(e);result["status"]="partial" if result["pagesRead"] else "failed"
        result["stopReason"]="error"
    result.update(directionCounts=dict(direction),outgoingMessageCounts=dict(outgoing),incomingMessageCounts=dict(incoming),
                  oldestConfirmedAt=when(oldest),newestConfirmedAt=when(latest),originalInHistory=ORIGINAL in seen,
                  candidateReplyCount=len(candidates),recipientMatchedCandidateCount=sum(bool(m) for _,m,_ in candidates),sampleListTruncated=samples_truncated,
                  historyCountChanged=len(total_counts)>1 or len(page_counts)>1,
                  completeReportedHistory=result.get("stopReason")=="history-end" and len(total_counts)==1 and len(seen)==result.get("reportedHistoryTransactions"))
    matches=[]
    for stamp,scripts,ident in candidates:
        for paid_at,script,payment in outbound_payments:
            if script in scripts and paid_at>stamp:
                matches.append({"replyTxid":ident,"later100kOutputTxid":payment})
                break
    result["candidateRepliesWithLater100kOutput"]=len(matches)
    result["later100kOutputExamples"]=matches[:20]
    return result

if __name__=="__main__":
    report=scan()
    print(json.dumps(report,ensure_ascii=True,sort_keys=True))
    raise SystemExit(0 if report["status"]=="ok" else 1)
