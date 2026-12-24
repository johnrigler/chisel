import hashlib
import json
from pathlib import Path
import sys
import subprocess
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"tools"))
from archive_visibility_classify import make_row,ensure_db,generic_bsv_row,enrich_generic,bsv_row_positions,generic_positions,priority_prefix,worker_limit,run_parallel
from archive_visibility_publish_classified import row_for_publish,select_classified_rows
from archive_visibility_promote import verify_inventory,TXID,HEIGHT
import archive_visibility_sweep as sweep
from archive_visibility_fastforward import divergence_report, assert_clean
from archive_visibility_capture_reconcile import plan, publish, switch_preserving_history, CaptureReconcileBlocked
from archive_visibility_reconcile import tree
from archive_visibility_native_reconcile import plan_native, SOURCE


class VisibilityPipelineTests(unittest.TestCase):
    def test_exact_source_row_and_no_invented_title(self):
        txid="a"*64;rel=f"bsv/1/1000/{txid}.json"
        meta=("bsv",0,bytes.fromhex(txid),1795341920,1000,42,rel)
        row=make_row(txid,rel,meta,{"kind":"text","text":"line 1\nline 2"})
        self.assertEqual(row["summary"]["opReturnText"],"line 1\nline 2")
        self.assertNotIn("title",row["summary"])
        self.assertEqual(row["summary"]["archiveRepresentation"],"archived-json")
        paths={rel:"b"*40};digest=hashlib.sha256(("b"*40+":").encode()).hexdigest()
        self.assertEqual(row_for_publish(txid,rel,digest,json.dumps(row),paths,lambda _:None),row)
        self.assertIsNone(row_for_publish(txid,rel,digest,json.dumps(row),{rel:"c"*40},lambda _:None))
        self.assertIsNone(make_row(txid,rel,meta,{"kind":"unknown","title":""}))

    def test_decoder_unpaired_surrogates_do_not_block_sqlite_or_weekly_utf8(self):
        from archive_weekly import prepare
        txid="a"*64;rel=f"bsv/976/976676/{txid}.tx"
        meta=("bsv",0,bytes.fromhex(txid),1795388694,976676,42,rel)
        decoded=json.loads(r'{"kind":"text","title":"鷹\ud800","text":"字\ud83d\ude00\udc00","recordType":{"id":"\ud800","name":"中文"},"files":[{"name":"a\udfff","mime":"text/plain"}]}')
        with self.assertRaises(UnicodeEncodeError):
            json.dumps(decoded,ensure_ascii=False).encode("utf-8")
        row=make_row(txid,rel,meta,decoded)
        expected=row["summary"]
        self.assertEqual(expected["title"],"鷹\ufffd")
        self.assertEqual(expected["opReturnText"],"字😀\ufffd")
        self.assertEqual(expected["recordType"],{"id":"\ufffd","name":"中文"})
        self.assertEqual(expected["files"][0]["name"],"a\ufffd")
        with tempfile.TemporaryDirectory() as td:
            state=Path(td);paths={rel:"b"*40,rel.removesuffix(".tx")+".meta.json":"c"*40}
            digest=hashlib.sha256(("b"*40+":"+"c"*40).encode()).hexdigest()
            with ensure_db(state/"s.sqlite3") as db:
                db.execute("INSERT INTO classification VALUES (?,?,?,?,?,?,?)",
                    (txid,rel,digest,"parser","eligible",json.dumps(row,ensure_ascii=False),123))
                encoded=db.execute("SELECT row_json FROM classification").fetchone()[0]
            self.assertEqual(row_for_publish(txid,rel,digest,encoded,paths,lambda _:None),row)
            archive=state/"chisel_2026";catalog=archive/"data/index/portal.index.json"
            catalog.parent.mkdir(parents=True);catalog.write_text(json.dumps({"transactions":[row]},ensure_ascii=False),encoding="utf-8")
            _,_,weekly,_=prepare(archive)
            self.assertEqual(json.loads(weekly["weekly.manifest.json"])["records"],1)
            for value in weekly.values():value.decode("utf-8")

    def test_generic_summary_only_enrichment_preserves_identity_and_rich_rows(self):
        txid="a"*64;rel=f"bsv/976/976676/{txid}.tx"
        meta=("bsv",0,bytes.fromhex(txid),1795388694,976676,42,rel)
        enriched=make_row(txid,rel,meta,{"kind":"text","text":"fixture text"})
        old={**enriched,"ownerNote":"keep","summary":{k:v for k,v in enriched["summary"].items()
             if k in {"coin","ticker","txid","blockTime","blockHeight","transactionBytes"}}}
        old["summary"]["title"]="BSV transaction"
        self.assertTrue(generic_bsv_row(old))
        new=enrich_generic(old,enriched)
        self.assertEqual(new["ownerNote"],"keep")
        self.assertEqual(new["summary"]["recordKind"],"text")
        self.assertNotIn("title",new["summary"])
        self.assertEqual(old["summary"]["title"],"BSV transaction")
        self.assertIsNone(enrich_generic(new,enriched))
        self.assertIsNone(enrich_generic({**old,"summary":{**old["summary"],"title":"Editor title"}},enriched))
        self.assertIsNone(enrich_generic({**old,"summary":{**old["summary"],"note":"Editor note"}},enriched))
        self.assertIsNone(enrich_generic(old,{**enriched,"summary":{**enriched["summary"],"transactionBytes":99}}))
        self.assertIsNone(enrich_generic(old,{**enriched,"rawPath":rel.replace(".tx",".json")}))
        self.assertIsNone(enrich_generic(old,{**enriched,"summary":{**enriched["summary"],"unexpected":"not generated"}}))
        def identity(row,path_base):return ("bsv",0,row["txid"])
        self.assertEqual(generic_positions([old,old],bsv_row_positions([old,old],identity)),{})

    def test_generic_priority_publication_selection_is_bounded_and_no_duplicate(self):
        from archive_weekly import prepare
        def row(id,h):
            txid=id*64;rel=f"bsv/{h//1000}/{h}/{txid}.tx"
            meta=("bsv",0,bytes.fromhex(txid),1795388694,h,42,rel)
            result=make_row(txid,rel,meta,{"kind":"text","title":"Decoded fixture","text":"fixture text"})
            summary={k:v for k,v in result["summary"].items() if k in {"coin","ticker","txid","blockTime","blockHeight","transactionBytes"}}
            return {**result,"summary":{**summary,"title":"BSV transaction"}},result
        latest,decoded=row("a",976676)
        older,old_decoded=row("b",976675)
        rich,rich_decoded=row("c",976676)
        rich["summary"]["title"]="Keep existing title"
        _,absent=row("d",976675)
        stale,stale_decoded=row("e",976676)
        restricted,restricted_decoded=row("f",976676)
        def identity(row,path_base):return ("bsv",0,row["txid"])
        records=[older,latest,rich,stale,restricted]
        generic=generic_positions(records,bsv_row_positions(records,identity))
        self.assertEqual(priority_prefix(records,generic),"bsv/976/976676/%")
        class Unavailable(Exception):pass
        def guard(txid):
            if txid=="f"*64:raise Unavailable()
        with tempfile.TemporaryDirectory() as td:
            state=Path(td)
            with ensure_db(state/"s.sqlite3") as db:
                paths={}
                # Older eligible and missing rows precede the newest generic.
                for i,candidate in enumerate([absent,old_decoded,rich_decoded,stale_decoded,restricted_decoded,decoded]):
                    rel=candidate["rawPath"];side=rel.removesuffix(".tx")+".meta.json"
                    paths[rel]="b"*40;paths[side]="c"*40
                    digest=hashlib.sha256((paths[rel]+":"+paths[side]).encode()).hexdigest()
                    if candidate is stale_decoded:digest="0"*64
                    db.execute("INSERT INTO classification VALUES (?,?,?,?,?,?,?)",
                        (candidate["txid"],rel,digest,"parser","eligible",json.dumps(candidate),i))
                db.commit()
                n,e,bad,blocked,height=select_classified_rows(records,identity,db,"parser",paths,guard,Unavailable,limit=1)
                self.assertEqual((len(n),len(e),bad,blocked,height),(0,1,1,1,976676))
                self.assertEqual(records[1]["txid"],decoded["txid"])
                self.assertEqual(records[1]["summary"]["title"],"Decoded fixture")
                self.assertEqual(records[2],rich)
                self.assertEqual(records[3],stale)
                self.assertEqual(records[4],restricted)
                n,e,*_=select_classified_rows(records,identity,db,"parser",paths,guard,Unavailable)
                self.assertEqual([x["txid"] for x in n],[absent["txid"]])
                self.assertEqual([x["txid"] for x in e],[old_decoded["txid"]])
                records.extend(n)
                self.assertEqual(len(records),len({x["txid"] for x in records}))
                self.assertEqual(select_classified_rows(records,identity,db,"parser",paths,guard,Unavailable)[:2],([],[]))
                archive=state/"chisel_2026";catalog=archive/"data/index/portal.index.json"
                catalog.parent.mkdir(parents=True);catalog.write_text(json.dumps({"transactions":records}))
                _,_,weekly,_=prepare(archive)
                self.assertEqual(json.loads(weekly["weekly.manifest.json"])["records"],len(records))

    def test_parallel_worker_budget_respects_ram_cpu_load(self):
        gib=1024**3
        self.assertEqual(worker_limit(8,4*gib,0.1),4)
        self.assertEqual(worker_limit(2,4*gib,0.1),2)
        self.assertEqual(worker_limit(8,1*gib,0.1),1)
        self.assertEqual(worker_limit(8,4*gib,8),1)
        self.assertEqual(worker_limit(8,0,0),1)

    def test_parallel_decoding_with_serial_caller_writes_bounded_and_ordered(self):
        import threading
        import time
        barrier=threading.Barrier(2,timeout=3)
        main=threading.get_ident();threads=set();result=[]
        def work(item):
            threads.add(threading.get_ident())
            if item in (0,1):barrier.wait()
            return subprocess.check_output([sys.executable,"-c","import sys; print(int(sys.argv[1])*2)",str(item)]).decode().strip()
        def accept(item,value):
            self.assertEqual(threading.get_ident(),main)
            result.append((item,int(value)))
        self.assertEqual(run_parallel(range(8),work,accept,2,time.monotonic()+10,limit=3),3)
        self.assertEqual(result,[(0,0),(1,2),(2,4)])
        self.assertEqual(len(threads),2)
        now=[0];admission=[]
        def accept_until_deadline(item,value):
            admission.append(item)
            now[0]=10
        self.assertEqual(run_parallel(range(8),lambda item:item,accept_until_deadline,2,5,clock=lambda:now[0]),2)
        self.assertEqual(admission,[0,1])

    def test_merkle_inventory_tamper_rejected(self):
        other="a"*64
        root=hashlib.sha256(hashlib.sha256(bytes.fromhex(TXID)[::-1]+bytes.fromhex(other)[::-1]).digest()).digest()[::-1].hex()
        doc={"blockHash":"b"*64,"blockTime":1795341920,"blockOrdinal":0}
        inventory={"schema":"chisel-block-inventory-v1","coin":"mvc","height":HEIGHT,"blockHash":doc["blockHash"],
                   "blockTime":doc["blockTime"],"ordering":"consensus","txids":[TXID,other],"transactionCount":2,"merkleRoot":root}
        self.assertEqual(verify_inventory(inventory,doc),0)
        inventory["txids"][1]="c"*64
        with self.assertRaisesRegex(ValueError,"merkle"):verify_inventory(inventory,doc)

    def test_divergence_counts_without_mutating_refs_or_exposing_paths(self):
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            def git(*args):
                return subprocess.check_output(["git","-C",td,*args],stderr=subprocess.DEVNULL).decode().strip()
            def write(rel,body):
                p=root/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(body)
            def commit(msg):
                git("add",".");git("-c","user.name=Test","-c","user.email=test@example.invalid","commit","-qm",msg)
                return git("rev-parse","HEAD")
            git("init","-q","-b","main")
            write("archive-layout.json",'{"schema":"chisel-archive-layout-v2","pathBase":"root"}')
            common="bsv/1/1000/"+"a"*64+".json"
            write(common,"original");base=commit("base")
            git("switch","-qc","public");write(common,"updated");write("mvc/1/1001/"+"b"*64+".json","public");public=commit("public")
            git("switch","-q","main");write(common,"local change");write("bsv/1/1001/"+"c"*64+".json","private");write("data/index/example.json","index");write("mvc/1/1002/block.json",'{"schema":"chisel-block-inventory-v1","ordering":"consensus","height":1002,"txids":[]}');local=commit("local")
            before=git("show-ref")
            result=divergence_report(root,local,public)
            self.assertEqual(result["commonAncestor"],base)
            self.assertEqual(result["localOnlyPaths"],1)
            self.assertEqual(result["publicOnlyPaths"],1)
            self.assertEqual(result["samePathDifferentBlob"],1)
            self.assertEqual(result["localChangedPathCounts"],{"bsv both":1,"bsv local-only":1,"derived-index local-only":1,"mvc local-only":1})
            self.assertNotIn("cccccccc",json.dumps(result))
            self.assertEqual(result["canonicalBlockMetadataChanges"][0]["height"],1002)
            self.assertIsNone(result["canonicalBlockMetadataChanges"][0]["publicBlob"])
            self.assertEqual(git("show-ref"),before)
            self.assertEqual(git("status","--porcelain"),"")

    def test_capture_only_divergence_preserves_private_history(self):
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)/"archive";root.mkdir()
            remote=Path(td)/"remote.git"
            def git(*args):
                return subprocess.check_output(["git","-C",str(root),*args],stderr=subprocess.DEVNULL).decode().strip()
            def write(rel,body):
                p=root/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(body)
            def commit(msg):
                git("add",".");git("-c","user.name=Test","-c","user.email=test@example.invalid","commit","-qm",msg)
                return git("rev-parse","HEAD")
            git("init","-q","-b","main");git("config","user.name","Test");git("config","user.email","test@example.invalid")
            write("archive-layout.json",'{"schema":"chisel-archive-layout-v2","pathBase":"root"}')
            txid="a"*64; block_hash="b"*64; stamp=1796589005; parent="mvc/1/1000"
            raw=parent+"/"+txid+".tx";side=raw.removesuffix(".tx")+".meta.json"
            write(raw,"fixture")
            write(side,json.dumps({"txid":txid,"coin":"mvc","blockHeight":1000,"blockTime":stamp,"blockHash":block_hash,"blockOrdinal":0,"txidVerified":True}))
            write(parent+"/block.json",json.dumps({"schema":"chisel-block-inventory-v1","coin":"mvc","height":1000,"blockTime":stamp,"blockHash":block_hash,"transactionCount":1,"ordering":"consensus","merkleRoot":txid,"txids":[txid]}))
            base=commit("base");git("switch","-qc","public");write("mvc/1/1001/"+"c"*64+".tx","public new");public=commit("public")
            subprocess.check_call(["git","init","-q","--bare",str(remote)])
            git("remote","add","origin",str(remote));git("push","-q","origin",public+":refs/heads/main")
            git("switch","-q","main")
            inv_path=parent+"/archive.json"
            doc={"schema":"chisel-block-captures-v1","coin":"mvc","chainId":None,"height":1000,"blockTime":stamp,"archiveYear":"2026","captures":{txid:{"path":raw,"format":"native","verification":"txid-and-provider-merkle"}}}
            write(inv_path,json.dumps(doc));local=commit("private capture inventory")
            a,_=tree(root,local);b,_=tree(root,public)
            paths,additions=plan(root,local,public,a,b,lambda _:None)
            self.assertEqual(paths,[inv_path]);self.assertEqual(list(additions),[inv_path])
            with patch("archive_visibility_capture_reconcile.current_tip",side_effect=lambda _:git("ls-remote","origin","refs/heads/main").split()[0]):
                target=publish(root,public,additions)
            self.assertEqual(git("rev-parse",target+"^"),public)
            self.assertEqual(git("diff-tree","--no-commit-id","--name-only","-r",public,target),inv_path)
            self.assertEqual(git("merge-base","--is-ancestor",public,target),"")
            self.assertEqual(git("rev-parse",local+":"+inv_path),git("rev-parse",target+":"+inv_path))
            self.assertEqual(plan(root,local,target,a,tree(root,target)[0],lambda _:None)[1],{})
            switch_preserving_history(root,local,target,assert_clean)
            self.assertEqual(git("branch","--show-current"),"main")
            self.assertEqual(git("rev-parse","HEAD"),target)
            self.assertEqual(git("rev-parse","archive-visibility-saved-"+local[:12]),local)
            self.assertEqual(git("status","--porcelain"),"")
            # Newly divergent local raw data cannot be silently discarded.
            with self.assertRaisesRegex(CaptureReconcileBlocked,"local-native-custody"):
                plan(root,local,target,{**a,"mvc/1/1000/"+"d"*64+".tx":"fake"},tree(root,target)[0],lambda _:None)
            # Invalid local metadata is never published.
            git("switch","-q","archive-visibility-saved-"+local[:12]);doc["captures"][txid]["path"]="bad";write(inv_path,json.dumps(doc));invalid=commit("invalid")
            with self.assertRaisesRegex(CaptureReconcileBlocked,"capture-entry-mismatch"):
                plan(root,invalid,public,tree(root,invalid)[0],b,lambda _:None)

    def test_metadata_only_capture_union_preserves_existing_public_custody(self):
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)/"archive";root.mkdir();remote=Path(td)/"remote.git"
            def git(*args):
                return subprocess.check_output(["git","-C",str(root),*args],stderr=subprocess.DEVNULL).decode().strip()
            def write(rel,val):
                p=root/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(val if isinstance(val,str) else json.dumps(val))
            def commit(msg):
                git("add",".");git("commit","-qm",msg);return git("rev-parse","HEAD")
            git("init","-q","-b","main");git("config","user.name","Test");git("config","user.email","test@example.invalid")
            from archive_visibility_capture_reconcile import merkle_root
            ids=["a"*64,"c"*64,"d"*64];stamp=1796589005;parent="mvc/1/1000";inv_path=parent+"/archive.json"
            block={"schema":"chisel-block-inventory-v1","coin":"mvc","height":1000,"blockTime":stamp,"blockHash":"b"*64,"transactionCount":3,"ordering":"consensus","merkleRoot":merkle_root(ids),"txids":ids,"source":SOURCE,"calendarYear":2026,"isoWeek":"2026-W49"}
            write("archive-layout.json",'{"schema":"chisel-archive-layout-v2","pathBase":"root"}')
            write(parent+"/block.json",block)
            desc={}
            for i,txid in enumerate(ids):
                raw=f"{parent}/{txid}.tx";write(raw,"fixture"+str(i))
                write(raw.removesuffix(".tx")+".meta.json",{"schema":"chisel-native-transaction-v1","txid":txid,"coin":"mvc","size":8,"version":10,"txidAlgorithm":"mvc-metatxid","wireSha256":"e"*64,"source":SOURCE,"blockHeight":1000,"blockTime":stamp,"blockHash":block["blockHash"],"blockOrdinal":i,"txidVerified":True})
                desc[txid]={"path":raw,"format":"native","verification":"txid-and-provider-merkle"}
            def inv(selected):
                return {"schema":"chisel-block-captures-v1","coin":"mvc","chainId":None,"height":1000,"blockTime":stamp,"archiveYear":"2026","captures":{tx:desc[tx] for tx in selected}}
            base=commit("base custody shared")
            git("switch","-qc","public");write(inv_path,inv(ids[:2]))
            unrelated="litecoin/3185/3185458/"+"f"*64+".json";write(unrelated,"public LTC")
            public=commit("public inventory and LTC custody")
            subprocess.check_call(["git","init","-q","--bare",str(remote)])
            git("remote","add","origin",str(remote));git("push","-q","origin",public+":refs/heads/main")
            git("switch","-q","main");write(inv_path,inv(ids[1:]));local=commit("local metadata only")
            a,_=tree(root,local);b,_=tree(root,public)
            paths,additions=plan(root,local,public,a,b,lambda _:None)
            self.assertEqual(paths,[inv_path]);self.assertEqual(set(additions),{inv_path})
            with patch("archive_visibility_capture_reconcile.current_tip",side_effect=lambda _:git("ls-remote","origin","refs/heads/main").split()[0]):
                target=publish(root,public,additions)
            merged=json.loads(git("show",target+":"+inv_path))
            self.assertEqual(merged["captures"],desc)
            self.assertEqual(git("rev-parse",target+"^"),public)
            self.assertEqual(git("rev-parse",target+":"+unrelated),git("rev-parse",public+":"+unrelated))
            self.assertEqual(tree(root,target)[0],b)
            self.assertEqual(plan(root,local,target,a,tree(root,target)[0],lambda _:None)[1],{})
            # A malformed public entry must not be replaced silently.
            git("switch","-q","public");bad=inv(ids[:2]);bad["captures"][ids[0]]={**desc[ids[0]],"path":"bad"};write(inv_path,bad);invalid=commit("invalid public inventory")
            with self.assertRaisesRegex(CaptureReconcileBlocked,"native-capture-entry-identity"):
                plan(root,local,invalid,a,tree(root,invalid)[0],lambda _:None)
            # User content guard must prevent carrying restricted captures.
            def guard(txid):
                if txid==ids[0]:raise CaptureReconcileBlocked("restricted")
            with self.assertRaisesRegex(CaptureReconcileBlocked,"restricted"):
                plan(root,local,public,a,b,guard)
            git("switch","-q","main");switch_preserving_history(root,local,target,assert_clean)
            self.assertEqual(git("rev-parse","HEAD"),target)
            self.assertEqual(git("rev-parse","archive-visibility-saved-"+local[:12]),local)

    def test_native_capture_reconciliation_merges_public_catalog_not_local_history(self):
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)/"archive";root.mkdir();remote=Path(td)/"public.git"
            def git(*args):
                return subprocess.check_output(["git","-C",str(root),*args],stderr=subprocess.DEVNULL).decode().strip()
            def write(rel,body):
                p=root/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(body if isinstance(body,str) else json.dumps(body))
            def commit(msg):
                git("add",".");git("commit","-qm",msg);return git("rev-parse","HEAD")
            git("init","-q","-b","main");git("config","user.name","Test");git("config","user.email","test@example.invalid")
            stamp=1796589005;txid="a"*64;block_hash="b"*64;parent="mvc/1/1000"
            raw=parent+"/"+txid+".tx";side=raw.removesuffix(".tx")+".meta.json"
            def srcrow(coin,id,h):
                ticker="SPACE" if coin=="mvc" else "BSV"
                return {"coin":coin,"ticker":ticker,"sourceId":coin,"txid":id,"rawPath":f"{coin}/{h//1000}/{h}/{id}.tx","archivePathBase":"root","streamLabel":ticker+" archive","summary":{"coin":coin,"ticker":ticker,"txid":id,"blockHeight":h,"blockTime":stamp,"transactionBytes":7,"title":ticker+" transaction"}}
            def index(rows):
                write("data/index/portal.index.json",{"transactions":rows})
                write("data/manifest.json",{"version":1,"defaultIndex":"index/portal.index.json","records":len(rows)})
            write("archive-layout.json",'{"schema":"chisel-archive-layout-v2","pathBase":"root"}')
            old=srcrow("bsv","c"*64,1000);write(old["rawPath"],"old raw");index([old]);base=commit("base")
            git("switch","-qc","public");added=srcrow("bsv","d"*64,1001);write(added["rawPath"],"new BSV");index([old,added]);public=commit("other public writer")
            subprocess.check_call(["git","init","-q","--bare",str(remote)]);git("remote","add","origin",str(remote));git("push","-q","origin",public+":refs/heads/main")
            git("switch","-q","main");write(raw,"fixture")
            meta={"schema":"chisel-native-transaction-v1","txid":txid,"coin":"mvc","size":7,"version":10,"txidAlgorithm":"mvc-metatxid","wireSha256":"e"*64,"source":SOURCE,"blockHeight":1000,"blockTime":stamp,"blockHash":block_hash,"blockOrdinal":0,"txidVerified":True}
            write(side,meta)
            block={"schema":"chisel-block-inventory-v1","coin":"mvc","height":1000,"blockTime":stamp,"blockHash":block_hash,"transactionCount":1,"ordering":"consensus","merkleRoot":txid,"txids":[txid],"source":SOURCE,"calendarYear":2026,"isoWeek":"2026-W49"}
            write(parent+"/block.json",block)
            inv={"schema":"chisel-block-captures-v1","coin":"mvc","chainId":None,"height":1000,"blockTime":stamp,"archiveYear":"2026","captures":{txid:{"path":raw,"format":"native","verification":"txid-and-provider-merkle"}}}
            write(parent+"/archive.json",inv);local_row=srcrow("mvc",txid,1000);index([old,local_row]);local=commit("private FileProxy capture")
            a,_=tree(root,local);b,_=tree(root,public);seen=[]
            def verify(rel,doc):
                self.assertEqual((rel,doc),(raw,meta));seen.append(rel)
                return {"coin":"mvc","schema":"chisel-transform-v1","txid":txid,"kind":"text","title":"Verified MVC content","text":"line 1\nline 2"}
            paths,additions,count,rows=plan_native(root,local,public,a,b,lambda _:None,verify)
            self.assertEqual((count,rows),(1,1));self.assertEqual(seen,[raw]);self.assertEqual(set(paths),{raw,side,parent+"/archive.json",parent+"/block.json"})
            self.assertEqual(additions[raw],a[raw]);self.assertIn("data/weekly.manifest.json",additions)
            with patch("archive_visibility_capture_reconcile.current_tip",side_effect=lambda _:git("ls-remote","origin","refs/heads/main").split()[0]):
                target=publish(root,public,additions)
            self.assertEqual(git("rev-parse",target+"^"),public)
            rows=json.loads(git("show",target+":data/index/portal.index.json"))["transactions"]
            self.assertEqual(rows[:2],[old,added]);self.assertEqual(rows[2]["summary"]["title"],"Verified MVC content")
            self.assertEqual(json.loads(git("show",target+":data/weekly.manifest.json"))["records"],3)
            self.assertEqual(plan_native(root,local,target,a,tree(root,target)[0],lambda _:None,verify)[1],{})
            switch_preserving_history(root,local,target,assert_clean);self.assertEqual(git("rev-parse","HEAD"),target)
            self.assertEqual(git("rev-parse","archive-visibility-saved-"+local[:12]),local)
            # Noncapture local row edits and invalid block inventory fail closed.
            git("switch","-q","archive-visibility-saved-"+local[:12]);local_row["summary"]["title"]="unreviewed local edit";index([old,local_row])
            invalid=commit("modified local summary")
            with self.assertRaisesRegex(CaptureReconcileBlocked,"local-capture-catalog-row-not-generated"):
                plan_native(root,invalid,public,tree(root,invalid)[0],b,lambda _:None,verify)
            local_row["summary"]["title"]="SPACE transaction";index([old,local_row]);block["merkleRoot"]="f"*64;write(parent+"/block.json",block);invalid=commit("tampered inventory")
            with self.assertRaisesRegex(CaptureReconcileBlocked,"new-block-inventory-merkle"):
                plan_native(root,invalid,public,tree(root,invalid)[0],b,lambda _:None,verify)

    def test_concurrent_same_block_capture_union_preserves_both_and_rejects_tamper(self):
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)/"archive";root.mkdir();remote=Path(td)/"public.git"
            def git(*args):
                return subprocess.check_output(["git","-C",str(root),*args],stderr=subprocess.DEVNULL).decode().strip()
            def write(rel,body):
                p=root/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(body if isinstance(body,str) else json.dumps(body))
            def commit(msg):
                git("add",".");git("commit","-qm",msg);return git("rev-parse","HEAD")
            git("init","-q","-b","main");git("config","user.name","Test");git("config","user.email","test@example.invalid")
            from archive_visibility_capture_reconcile import merkle_root
            ids=["a"*64,"c"*64];stamp=1796589005;parent="mvc/1/1000"
            block={"schema":"chisel-block-inventory-v1","coin":"mvc","height":1000,"blockTime":stamp,"blockHash":"b"*64,"transactionCount":2,"ordering":"consensus","merkleRoot":merkle_root(ids),"txids":ids,"source":SOURCE,"calendarYear":2026,"isoWeek":"2026-W49"}
            inv_path=parent+"/archive.json"
            def capture(txid):
                raw=f"{parent}/{txid}.tx"
                meta={"schema":"chisel-native-transaction-v1","txid":txid,"coin":"mvc","size":7,"version":10,"txidAlgorithm":"mvc-metatxid","wireSha256":"e"*64,"source":SOURCE,"blockHeight":1000,"blockTime":stamp,"blockHash":block["blockHash"],"blockOrdinal":ids.index(txid),"txidVerified":True}
                write(raw,"fixture");write(raw.removesuffix(".tx")+".meta.json",meta)
                inv={"schema":"chisel-block-captures-v1","coin":"mvc","chainId":None,"height":1000,"blockTime":stamp,"archiveYear":"2026","captures":{txid:{"path":raw,"format":"native","verification":"txid-and-provider-merkle"}}}
                row={"coin":"mvc","ticker":"SPACE","sourceId":"mvc","txid":txid,"rawPath":raw,"archivePathBase":"root","streamLabel":"SPACE archive","summary":{"coin":"mvc","ticker":"SPACE","txid":txid,"blockHeight":1000,"blockTime":stamp,"transactionBytes":7,"title":"SPACE transaction"}}
                write(inv_path,inv);index([row]);return raw,meta,inv,row
            def index(rows):
                write("data/index/portal.index.json",{"transactions":rows});write("data/manifest.json",{"version":1,"defaultIndex":"index/portal.index.json","records":len(rows)})
            write("archive-layout.json",'{"schema":"chisel-archive-layout-v2","pathBase":"root"}')
            write(parent+"/block.json",block);index([]);base=commit("base")
            git("switch","-qc","public");pubraw,pubmeta,pubinv,pubrow=capture(ids[1]);public=commit("public capture")
            subprocess.check_call(["git","init","-q","--bare",str(remote)]);git("remote","add","origin",str(remote));git("push","-q","origin",public+":refs/heads/main")
            git("switch","-q","main");raw,meta,inv,row=capture(ids[0]);local=commit("local capture")
            a,_=tree(root,local);b,_=tree(root,public)
            def verify(rel,doc):
                self.assertEqual((rel,doc),(raw,meta));return {"coin":"mvc","schema":"chisel-transform-v1","txid":ids[0],"kind":"text","title":"Verified local capture"}
            paths,additions,count,rows=plan_native(root,local,public,a,b,lambda _:None,verify)
            self.assertEqual((count,rows),(1,1));self.assertIn(inv_path,additions)
            with patch("archive_visibility_capture_reconcile.current_tip",side_effect=lambda _:git("ls-remote","origin","refs/heads/main").split()[0]):
                target=publish(root,public,additions)
            merged=json.loads(git("show",target+":"+inv_path));self.assertEqual(set(merged["captures"]),set(ids))
            self.assertEqual(merged["captures"][ids[1]],pubinv["captures"][ids[1]])
            self.assertEqual(git("rev-parse",target+":"+pubraw),b[pubraw]);self.assertEqual(git("rev-parse",target+":"+raw),a[raw])
            self.assertEqual(git("rev-parse",target+"^"),public)
            self.assertEqual(plan_native(root,local,target,a,tree(root,target)[0],lambda _:None,verify)[1],{})
            rows=json.loads(git("show",target+":data/index/portal.index.json"))["transactions"]
            self.assertEqual(rows[0],pubrow);self.assertEqual(rows[1]["summary"]["title"],"Verified local capture")
            git("switch","-q","public");pubmeta["blockOrdinal"]=0;write(pubraw.removesuffix(".tx")+".meta.json",pubmeta);invalid=commit("tampered public sidecar")
            with self.assertRaisesRegex(CaptureReconcileBlocked,"native-capture-sidecar-identity"):
                plan_native(root,local,invalid,a,tree(root,invalid)[0],lambda _:None,verify)
            write(pubraw.removesuffix(".tx")+".meta.json",{**pubmeta,"blockOrdinal":1});pubinv["captures"][ids[1]]["path"]="invalid";write(inv_path,pubinv);invalid=commit("tampered public capture path")
            with self.assertRaisesRegex(CaptureReconcileBlocked,"native-capture-entry-identity"):
                plan_native(root,local,invalid,a,tree(root,invalid)[0],lambda _:None,verify)

    def test_resumable_state_and_grouped_sweep(self):
        with tempfile.TemporaryDirectory() as td:
            state=Path(td)
            with ensure_db(state/"s.sqlite3") as db:
                db.execute("INSERT INTO classification VALUES (?,?,?,?,?,?,?)",("a"*64,"path","digest","parser","eligible","{}",123))
            with ensure_db(state/"s.sqlite3") as db:
                self.assertEqual(db.execute("SELECT count(*) FROM classification").fetchone()[0],1)
            def result(core,name,args,timeout):
                return {"archive_visibility_fastforward.py":(0,{"stage":"local-archive-current"}),
                        "archive_visibility_classify.py":(0,{"stage":"bounded-existing-bsv-classification","examinedThisBatch":80,"cumulativeCounts":{"eligible":80}}),
                        "archive_visibility_publish_classified.py":(0,{"stage":"classified-portal-rows-published","newBsvRecords":80})}[name]
            with patch.object(sweep,"call",side_effect=result) as c,patch.object(sweep.time,"time",return_value=100000):
                sweep.run(state,state)
                self.assertEqual([x.args[1] for x in c.call_args_list],["archive_visibility_fastforward.py","archive_visibility_classify.py"])
                self.assertFalse((state/"archive-visibility-sweep-pending.json").exists())
            with patch.object(sweep,"call",side_effect=result) as c,patch.object(sweep.time,"time",return_value=101801):
                sweep.run(state,state)
                self.assertEqual(c.call_args_list[-1].args[1],"archive_visibility_publish_classified.py")
            with patch.object(sweep,"call") as c:
                sweep.run(state,state)
                c.assert_not_called()


if __name__=="__main__":unittest.main()
