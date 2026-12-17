"""Report field classes in the exact sealed Polygon carry, never emit private fields."""
import argparse, hashlib,json,os,re,stat,sys
from collections import Counter
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
import archive_v2_2022_polygon_private_carry as carry

HASH=re.compile(r"(?:0x)?[0-9a-fA-F]{64}")
ADDRESS=re.compile(r"0x[0-9a-fA-F]{40}")
DEC=re.compile(r"(?:0x[0-9a-fA-F]+|[0-9]+)")
DATA=re.compile(r"0x(?:[0-9a-fA-F]{2})*")
SIGNED_FIELDS={"nonce","value","input","gas","gasPrice","from","to","hash",
               "chainId","type","maxFeePerGas","maxPriorityFeePerGas","r","s","v"}
BLOCK_FIELDS={"blockNumber","blockHash","transactionIndex","timeStamp","blockTime","blockTimestamp"}
RECEIPT_FIELDS={"contractAddress","cumulativeGasUsed","gasUsed","isError","txreceipt_status","status","effectiveGasPrice"}
QUERY_FIELDS={"confirmations","methodId","functionName"}
SUMMARY={"hash","txid","from","to","gasUsed","value","blockHeight","blockNumber","blockTime","date",
 "contractAddress","explorerUrl","functionName","kind","title","methodId","inputBytes","imageAssetPath",
 "imageBytes","imageCount","imageMime"}
SOURCE={"endBlock","generatedBy","kind","savedAt","sort","startBlock"}
DECODED={"amounts","binary","kind","message","mime","receivers","text","words"}
ASSET={"assetId","chainId","contractName","contractAddress","blockNumber","transactionIndex","hash",
 "mime","extension","bytes","sha256","width","height","path","metadataPath","txPath","source","imported"}
CREDENTIAL=re.compile(r"(?:api.?key|access.?token|secret|mnemonic|private.?key|authorization|password|cookie|bearer|rpc.?url)",re.I)
SUSPECT=re.compile(r"(?:https?://[^\s/@]+:[^\s/@]+@|[?&](?:api_?key|token|password|signature)=|\bBearer\s+[a-z0-9_.-]+|-----BEGIN [A-Z ]*PRIVATE KEY-----)",re.I)
LOCAL=re.compile(r"(?:note|annotation|tag|label|comment|private|user|local|config|settings)",re.I)

def tx_value(k,v):
    if k in {"from","to","contractAddress"}:
        return (v in ("",None) and k!="from") or (type(v)is str and bool(ADDRESS.fullmatch(v)))
    if k in {"hash","blockHash"}:return type(v)is str and bool(HASH.fullmatch(v))
    if k=="input":return type(v)is str and bool(DATA.fullmatch(v))
    if k=="functionName":return type(v)is str and len(v)<=1024
    if k=="methodId":return type(v)is str and (v=="0x" or bool(re.fullmatch(r"0x[0-9a-fA-F]{8}",v)))
    return (type(v)is int and v>=0) or (type(v)is str and len(v)<=80 and bool(DEC.fullmatch(v)))

def classify(doc):
    bins=set()
    def visit(n,trail=(),depth=0):
        if depth>32:raise ValueError("bounded-depth")
        if isinstance(n,dict):
            for k,v in n.items():
                if CREDENTIAL.search(k):bins.add("credential-name")
                elif LOCAL.search(k):bins.add("local-annotation-name")
                t=trail+(k,)
                if not trail:
                    if k not in {"tx","summary","decoded","contract","source","assets","chainId","chainName","coin","hash","txid"}:
                        bins.add("unrecognized-envelope-field")
                    elif k in {"tx","summary","decoded","contract","source","assets"} and not isinstance(v,dict):
                        bins.add("known-field-type-drift")
                    elif k in {"chainName","coin"}:bins.add("presentation-metadata")
                elif trail==("tx",):
                    known=SIGNED_FIELDS|BLOCK_FIELDS|RECEIPT_FIELDS|QUERY_FIELDS
                    if k not in known:bins.add("unrecognized-tx-field")
                    elif not tx_value(k,v):bins.add("known-field-type-drift")
                    elif k in SIGNED_FIELDS:bins.add("signed-or-recoverable-field-shape")
                    elif k in BLOCK_FIELDS|RECEIPT_FIELDS:bins.add("block-or-receipt-field-shape")
                    else:bins.add("provider-query-metadata")
                else:
                    checks={("summary",):(SUMMARY,"summary-derivation"),
                    ("contract",):({"address","name","queriedAddress"},"contract-label-or-query-scope"),
                    ("source",):(SOURCE,"local-export-provenance"),
                    ("decoded",):(DECODED,"decoder-derivation"),
                    ("assets",):({"images"},"asset-provenance"),
                    ("assets","images","[]"):(ASSET,"asset-provenance")}
                    allowed,kind=checks.get(trail,(set(),"unrecognized-nested-field"))
                    bins.add(kind if k in allowed else "unrecognized-nested-field")
                # A ledger-shaped field that is not valid hex/decimal is never trusted.
                visit(v,t,depth+1)
        elif isinstance(n,list):
            for v in n:visit(v,trail+("[]",),depth+1)
        elif isinstance(n,str) and SUSPECT.search(n):
            bins.add("credential-like-value")
    visit(doc)
    return bins

def read(p,lim):
    before=carry.state(p)
    if before[2]>lim:raise ValueError("limits")
    with carry.fdopen(p) as f:b=f.read(lim+1)
    if before!=carry.state(p):raise ValueError("input-drift")
    return b

def inspect(copies,evidence):
    for p in (copies,evidence.parent):
        st=p.lstat()
        if p.resolve(strict=True)!=p or not stat.S_ISDIR(st.st_mode) or st.st_uid!=os.getuid() or st.st_mode&0o077:
            raise ValueError("private-path")
    if carry.jsonread(read(copies/"verified.json",1<<20))["status"]!="private-carry-verified":
        raise ValueError("carry-receipt")
    ev=carry.read_pinned(evidence,carry.EVIDENCE,64*1024**2)
    expected=carry.approved(ev)
    totals=Counter()
    for rel,txid,h,oid,digest in expected.values():
        p=copies/"custody"/carry.path(rel)
        if p.resolve(strict=True)!=p:raise ValueError("linked-path")
        raw=read(p,carry.MAX_RAW)
        if hashlib.sha256(raw).hexdigest()!=digest or hashlib.sha1(f"blob {len(raw)}\0".encode()+raw).hexdigest()!=oid:
            raise ValueError("raw-byte-drift")
        carry.identity(raw,txid,h)
        totals.update(classify(carry.jsonread(raw)))
    if len(expected)!=150 or carry.hash_input(evidence)!=carry.EVIDENCE:raise ValueError("carry-bijection")
    return {"status":"private-public-field-profile","records":150,"recordsByCategory":dict(sorted(totals.items())),
            "publicLedgerValuesIndependentlyProven":False,"rawPublicationCleared":False,
            "providerCalls":0,"published":False}

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("--copies",type=Path,required=True)
    p.add_argument("--evidence",type=Path,required=True)
    a=p.parse_args()
    try:
        if any(x.is_symlink() for x in (a.copies,a.copies.parent,a.evidence,a.evidence.parent)):
            raise ValueError("private-path-link")
        print(json.dumps(inspect(a.copies.resolve(strict=True),a.evidence.resolve(strict=True)),sort_keys=True))
    except Exception as e:
        print(json.dumps({"status":"private-public-field-profile-blocked","errorClass":type(e).__name__,
                          "rawPublicationCleared":False,"published":False},sort_keys=True))
        raise SystemExit(2)
