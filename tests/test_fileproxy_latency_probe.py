"""Offline tests for the one-shot FileProxy latency probe."""
import importlib.util
import json
from pathlib import Path
import sqlite3
import subprocess
import tempfile
import unittest
from unittest.mock import patch

PROBE = Path(__file__).resolve().parents[1] / "tools/fileproxy_latency_probe.py"
spec = importlib.util.spec_from_file_location("latency", PROBE)
latency = importlib.util.module_from_spec(spec)
spec.loader.exec_module(latency)


class FileProxyLatencyProbeTests(unittest.TestCase):
    def test_http_response_is_reduced_to_scalar_counts(self):
        secret = "DO-NOT-PUBLISH"
        payload = {
            "ok": True, "catalogSource": "annual-sqlite",
            "transactions": [{"txid": secret, "raw_path": secret}],
            "nextCursor": secret, "hasMore": True,
            "archiveLookup": {"searched": [secret], "errors": [], "unavailable": []},
        }
        def fake_run(command, **options):
            self.assertEqual(command[:2], ["curl", "--disable"])
            self.assertIn("--resolve", command)
            self.assertIn("rigler.org:443:127.0.0.1", command)
            self.assertNotIn("--insecure", command)
            self.assertNotIn("--location", command)
            self.assertEqual(options["stderr"], subprocess.DEVNULL)
            Path(command[command.index("--output")+1]).write_text(json.dumps(payload))
            return subprocess.CompletedProcess(command, 0,
                stdout=b"200\t0.001\t0.002\t0.003\t0.010\t0.020\t123")
        with patch.object(latency.subprocess, "run", side_effect=fake_run):
            result = latency.http_sample(latency.ROUTES[1], latency.ENDPOINTS[1], 1)
        self.assertEqual(result["httpStatus"], 200)
        self.assertEqual(result["firstByteMs"], 10)
        self.assertEqual(result["records"], 1)
        self.assertEqual(result["coverageCounts"], {"searched":1,"errors":0,"unavailable":0})
        self.assertNotIn(secret, json.dumps(result))

    def test_http_failure_does_not_print_stderr_or_response(self):
        with patch.object(latency.subprocess, "run", side_effect=OSError("private value")):
            out = latency.http_sample(latency.ROUTES[0], latency.ENDPOINTS[0], 2)
        self.assertEqual(out["errorType"], "OSError")
        self.assertNotIn("private value", json.dumps(out))

    def test_sqlite_query_excludes_evm_and_is_bounded_and_readonly(self):
        with tempfile.TemporaryDirectory() as temporary:
            path = Path(temporary) / "chisel_2026_transactions.sqlite3"
            with sqlite3.connect(path) as db:
                db.executescript("CREATE TABLE metadata(key,value);"
                    "INSERT INTO metadata VALUES ('schema','chisel-transactions-v2'),"
                    "('year','2026'),('path_base','data');"
                    "CREATE TABLE transactions(block_time,currency,chain_id,txid,"
                    "block_height,transaction_bytes,raw_path);")
                db.executemany("INSERT INTO transactions VALUES (?,?,?,?,?,?,?)",
                    [(i, "bsv", 0, bytes(32), i, 15, "private") for i in range(135)] +
                    [(200+i, "evm", 137, bytes(32), i, 15, "private") for i in range(40)])
            before = path.read_bytes()
            result = latency.sql_sample("2026", path)
            self.assertEqual(result["status"], "ok")
            self.assertEqual(result["candidates"], 101)
            self.assertNotIn("private", json.dumps(result))
            self.assertEqual(path.read_bytes(), before)
            self.assertEqual(latency.sql_sample("2025", path)["status"], "unexpected-metadata")
            symlink = path.with_name("symlink.sqlite3")
            symlink.symlink_to(path)
            self.assertEqual(latency.sql_sample("2026", symlink)["status"], "unavailable")

    def test_catalog_roots_deduplicate_and_ignore_unrelated_roots(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            repo = root / "chisel_2026"
            data = repo / "data"
            data.mkdir(parents=True)
            config = root / "test-config.json"
            config.write_text(json.dumps({"roots":{"first":str(repo),
                "second":str(data), "not-annual":str(root/"private")},
                "providers":{"key":"secret"}}))
            result, skipped = latency.registered_catalogs(config)
            self.assertEqual(result, [("2026", root/"chisel_2026_transactions.sqlite3")])
            self.assertEqual(skipped, 0)

    def test_fixed_job_has_two_samples_per_route_and_endpoint(self):
        with patch.object(latency, "http_sample", return_value={}) as http, \
                patch.object(latency, "registered_catalogs", return_value=([],0)), \
                patch.object(latency, "emit") as emit:
            latency.main()
        self.assertEqual(http.call_count, 12)
        self.assertEqual(emit.call_args.args[0]["kind"], "complete")


if __name__ == "__main__":
    unittest.main()
