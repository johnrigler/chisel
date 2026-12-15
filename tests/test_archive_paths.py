import sys
from pathlib import Path
import unittest
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"tools"))
from archive_paths import block_path, transaction_path
from thunderword_skulker import relative

class Tests(unittest.TestCase):
    def test_canonical_paths(self):
        txid="a"*64
        self.assertEqual(relative({"blockHeight":962050,"txid":txid}),Path(f"data/transactions/bitcoin/962/962050/{txid}.json"))
        self.assertEqual(transaction_path("mvc",203248,txid),Path(f"data/transactions/mvc/203/203248/{txid}.json"))
        self.assertEqual(block_path("bsv",976999),Path("data/transactions/bsv/976/976999"))
        self.assertEqual(block_path("bsv",977000),Path("data/transactions/bsv/977/977000"))
        self.assertEqual(block_path("evm",97514023,137),Path("data/transactions/evm/137/97514/97514023"))
        with self.assertRaises(ValueError):
            block_path("evm",97514023)

if __name__=="__main__":
    unittest.main()
