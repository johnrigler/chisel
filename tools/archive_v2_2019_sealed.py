"""Private 2019 preservation classification. Does not execute sealed bytes."""
from collections import Counter
import json
import os
from pathlib import Path
import tempfile

# These generic helpers are the tested, exact 2022 host-only classifier helpers.
# Its database and 2022-specific review entry point are not called.
from archive_v2_classify_2022 import require, private, digest, git, tree, tar_inventory, custody_scope

SEALED="4635a265e29bdac6255b933b2b7a0a542c92b8c2159b1bbecb0fe25ed37d04b4"
LOCAL="6cd87a0caa1e0317d638cb2a0adc76203304e317"
PUBLIC="9c7f3d282c24b432f0b481839de59e9e1a349a5c"
COUNT=118

def review_sealed(root, sealed, source, candidate, moves, state):
    """Scratch-only classification. Never infer known override or activate."""
    private(sealed); private(state)
    root=root.resolve(strict=True);sealed=sealed.resolve(strict=True);state=state.resolve(strict=True)
    require(not state.is_relative_to(root) and not state.is_relative_to(sealed),"unsafe-review-output")
    marker=sealed/"manifest.json"
    require(digest(marker)==SEALED,"seal-digest")
    meta=json.loads(marker.read_bytes())
    files={"index-entries.z","staged.patch","unstaged.patch","untracked.tar"}
    require(meta["archive"]==root.name=="chisel_2019" and meta["base"] is None and
            meta["localRevision"]==LOCAL and meta["fileCount"]==COUNT and
            set(meta["artifactDigests"])==files,"seal-identity")
    for n,h in meta["artifactDigests"].items():require(digest(sealed/n)==h,"seal-artifacts")
    objects=Path(git(root,"rev-parse","--path-format=absolute","--git-path","objects").decode().strip())
    require(objects.is_dir() and objects.resolve()==objects and "\n" not in str(objects),"invalid-object-alternate")
    details=[]; counts=Counter()
    with tempfile.TemporaryDirectory(dir=state,prefix="private-review-") as t:
        repo=Path(t);git(repo,"init","-q","--template=")
        (repo/".git/objects/info/alternates").write_text(str(objects)+"\n")
        # This historical seal had no bundle. If local was not in the pinned
        # public lineage, classification must not silently discard commits.
        git(repo,"merge-base","--is-ancestor",LOCAL,PUBLIC)
        git(repo,"read-tree",LOCAL)
        a=tree(repo,LOCAL)
        def compare(phase,p,old,new,sha=None):
            if old==new:return
            target=moves.get(p,p)
            if new is None:
                group="tracked-deletion-review"
            elif candidate.get(target)==new:
                group="identical-rerouted" if target!=p else "identical-retained"
            elif source.get(p)==new and target not in candidate:
                group="identical-source-but-retired-review"
            elif custody_scope(p):
                group="unique-or-unresolved-custody"
            else:
                group="noncustody-review"
            counts[(phase,group)]+=1
            details.append({"phase":phase,"path":p,"target":target,"classification":group,
                            "old":old,"sealed":new,"sha256":sha})
        for n in ("staged","unstaged"):
            patch=sealed/(n+".patch")
            if patch.stat().st_size: git(repo,"apply","--cached","--binary","--whitespace=nowarn",str(patch))
            if n=="staged":
                require(git(repo,"ls-files","-s","-z")== (sealed/"index-entries.z").read_bytes(),"sealed-index")
            b=tree(repo,git(repo,"write-tree").decode().strip())
            for p in sorted(a.keys()|b.keys()):compare(n,p,a.get(p),b.get(p))
            a=b
        tar,_=tar_inventory(sealed/"untracked.tar")
        require(len(tar)==COUNT,"sealed-tar-count")
        for p,v in sorted(tar.items()):compare("untracked",p,None,v[:3],v[3])
    for n,h in meta["artifactDigests"].items():require(digest(sealed/n)==h,"seal-changed")
    require(digest(marker)==SEALED,"seal-changed")
    out=state/"2019-preservation-review.json"
    fd=os.open(out,os.O_WRONLY|os.O_CREAT|os.O_EXCL|os.O_NOFOLLOW,0o600)
    with os.fdopen(fd,"w") as f:json.dump({"seal":SEALED,"details":details},f,sort_keys=True,ensure_ascii=True)
    return {"sealedReviewed":True,"sealedMatchesAll":all(k in {"identical-rerouted","identical-retained"} for _,k in counts),
            "sealedEvidenceSha256":digest(out),"sealedCounts":{"|".join(k):v for k,v in sorted(counts.items())}}
