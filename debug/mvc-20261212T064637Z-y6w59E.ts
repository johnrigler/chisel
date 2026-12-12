Script started on 2026-12-12 06:46:37+00:00 [COMMAND="bash /mnt/volume_sfo3_03/chisel/debug/mvc-local.sh _loop" <not executed on terminal>]
MVC worker started: 2026-12-12T06:46:37+00:00
Archive: /mnt/volume_sfo3_03/chisel_2026
MVC scan slice: 2026-12-12T06:46:37+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "startOrdinal": 0,
  "nextOrdinal": 7,
  "enumerated": 7,
  "verified": 7,
  "selected": 6,
  "selectedTxids": [
    "b91cd927d6eb932668e906157b8f85d2c73bfc62b4edde24ea47a195744f4e2a",
    "10225bfb66a01c170e8842ea8920e97364d503b02b8a77838f48042fe09510cd",
    "f5b2658daf371f477f5da5971aadf491a068ac62cc719b7d7c60a27c671d4ae4",
    "ce4eb7d1de6b7b7a7ec7079449c5fc0c612015a19ede7b90b069042d0a229b93",
    "bc58db6e9f4f3bdec7cdb5978ad9a53961aa9ac5216bc44fbf2ada7802d9e943",
    "cf896e64b3e3c1b260e9d89193afddd6ab5b1890c83f58e8016143997f28aa90"
  ],
  "unavailable": [],
  "observations": [
    {
      "ordinal": 0,
      "txid": "e0950fc9621299cb7c2b03df50ed9cccae10e7580b1e5cf09bb5689727cbc1c3",
      "size": 171,
      "selectionReasons": [],
      "preserved": false
    },
    {
      "ordinal": 1,
      "txid": "b91cd927d6eb932668e906157b8f85d2c73bfc62b4edde24ea47a195744f4e2a",
      "size": 4279,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 2,
      "txid": "10225bfb66a01c170e8842ea8920e97364d503b02b8a77838f48042fe09510cd",
      "size": 31174,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 3,
      "txid": "f5b2658daf371f477f5da5971aadf491a068ac62cc719b7d7c60a27c671d4ae4",
      "size": 783,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 4,
      "txid": "ce4eb7d1de6b7b7a7ec7079449c5fc0c612015a19ede7b90b069042d0a229b93",
      "size": 1234,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 5,
      "txid": "bc58db6e9f4f3bdec7cdb5978ad9a53961aa9ac5216bc44fbf2ada7802d9e943",
      "size": 7163,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 6,
      "txid": "cf896e64b3e3c1b260e9d89193afddd6ab5b1890c83f58e8016143997f28aa90",
      "size": 6027,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    }
  ],
  "stop": "end",
  "complete": true,
  "height": 202060,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "blockHash": "000000000000001d3439121c97ea155d52378b4d4dab5438121ce46588bc8444",
  "blockTime": 1796631230,
  "enumerationComplete": true
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 94 receipts, 2872 selected records
[main 6c6e27deb] Preserve native MVC selection at 202060:0
 18 files changed, 251 insertions(+), 5 deletions(-)
 create mode 100644 data/coverage/mvc/202060.json
 create mode 100644 data/coverage/mvc/attempts/202060/2eb69765d3cf4a868d624c42822690ec.json
 create mode 100644 data/transactions/mvc/202/202060/10225bfb66a01c170e8842ea8920e97364d503b02b8a77838f48042fe09510cd.meta.json
 create mode 100644 data/transactions/mvc/202/202060/10225bfb66a01c170e8842ea8920e97364d503b02b8a77838f48042fe09510cd.tx
 create mode 100644 data/transactions/mvc/202/202060/b91cd927d6eb932668e906157b8f85d2c73bfc62b4edde24ea47a195744f4e2a.meta.json
 create mode 100644 data/transactions/mvc/202/202060/b91cd927d6eb932668e906157b8f85d2c73bfc62b4edde24ea47a195744f4e2a.tx
 create mode 100644 data/transactions/mvc/202/202060/bc58db6e9f4f3bdec7cdb5978ad9a53961aa9ac5216bc44fbf2ada7802d9e943.meta.json
 create mode 100644 data/transactions/mvc/202/202060/bc58db6e9f4f3bdec7cdb5978ad9a53961aa9ac5216bc44fbf2ada7802d9e943.tx
 create mode 100644 data/transactions/mvc/202/202060/block.json
 create mode 100644 data/transactions/mvc/202/202060/ce4eb7d1de6b7b7a7ec7079449c5fc0c612015a19ede7b90b069042d0a229b93.meta.json
 create mode 100644 data/transactions/mvc/202/202060/ce4eb7d1de6b7b7a7ec7079449c5fc0c612015a19ede7b90b069042d0a229b93.tx
 create mode 100644 data/transactions/mvc/202/202060/cf896e64b3e3c1b260e9d89193afddd6ab5b1890c83f58e8016143997f28aa90.meta.json
 create mode 100644 data/transactions/mvc/202/202060/cf896e64b3e3c1b260e9d89193afddd6ab5b1890c83f58e8016143997f28aa90.tx
 create mode 100644 data/transactions/mvc/202/202060/f5b2658daf371f477f5da5971aadf491a068ac62cc719b7d7c60a27c671d4ae4.meta.json
 create mode 100644 data/transactions/mvc/202/202060/f5b2658daf371f477f5da5971aadf491a068ac62cc719b7d7c60a27c671d4ae4.tx
Enumerating objects: 42, done.
Counting objects:   2% (1/42)Counting objects:   4% (2/42)Counting objects:   7% (3/42)Counting objects:   9% (4/42)Counting objects:  11% (5/42)Counting objects:  14% (6/42)Counting objects:  16% (7/42)Counting objects:  19% (8/42)Counting objects:  21% (9/42)Counting objects:  23% (10/42)Counting objects:  26% (11/42)Counting objects:  28% (12/42)Counting objects:  30% (13/42)Counting objects:  33% (14/42)Counting objects:  35% (15/42)Counting objects:  38% (16/42)Counting objects:  40% (17/42)Counting objects:  42% (18/42)Counting objects:  45% (19/42)Counting objects:  47% (20/42)Counting objects:  50% (21/42)Counting objects:  52% (22/42)Counting objects:  54% (23/42)Counting objects:  57% (24/42)Counting objects:  59% (25/42)Counting objects:  61% (26/42)Counting objects:  64% (27/42)Counting objects:  66% (28/42)Counting objects:  69% (29/42)Counting objects:  71% (30/42)Counting objects:  73% (31/42)Counting objects:  76% (32/42)Counting objects:  78% (33/42)Counting objects:  80% (34/42)Counting objects:  83% (35/42)Counting objects:  85% (36/42)Counting objects:  88% (37/42)Counting objects:  90% (38/42)Counting objects:  92% (39/42)Counting objects:  95% (40/42)Counting objects:  97% (41/42)Counting objects: 100% (42/42)Counting objects: 100% (42/42), done.
Delta compression using up to 2 threads
Compressing objects:   3% (1/30)Compressing objects:   6% (2/30)Compressing objects:  10% (3/30)Compressing objects:  13% (4/30)Compressing objects:  16% (5/30)Compressing objects:  20% (6/30)Compressing objects:  23% (7/30)Compressing objects:  26% (8/30)Compressing objects:  30% (9/30)Compressing objects:  33% (10/30)Compressing objects:  36% (11/30)Compressing objects:  40% (12/30)Compressing objects:  43% (13/30)Compressing objects:  46% (14/30)Compressing objects:  50% (15/30)Compressing objects:  53% (16/30)Compressing objects:  56% (17/30)Compressing objects:  60% (18/30)Compressing objects:  63% (19/30)Compressing objects:  66% (20/30)Compressing objects:  70% (21/30)Compressing objects:  73% (22/30)Compressing objects:  76% (23/30)Compressing objects:  80% (24/30)Compressing objects:  83% (25/30)Compressing objects:  86% (26/30)Compressing objects:  90% (27/30)Compressing objects:  93% (28/30)Compressing objects:  96% (29/30)Compressing objects: 100% (30/30)Compressing objects: 100% (30/30), done.
Writing objects:   3% (1/30)Writing objects:   6% (2/30)Writing objects:  10% (3/30)Writing objects:  13% (4/30)Writing objects:  16% (5/30)Writing objects:  23% (7/30)Writing objects:  26% (8/30)Writing objects:  30% (9/30)Writing objects:  33% (10/30)Writing objects:  36% (11/30)Writing objects:  40% (12/30)Writing objects:  43% (13/30)Writing objects:  46% (14/30)Writing objects:  50% (15/30)Writing objects:  53% (16/30)Writing objects:  56% (17/30)Writing objects:  60% (18/30)Writing objects:  63% (19/30)Writing objects:  66% (20/30)Writing objects:  70% (21/30)Writing objects:  73% (22/30)Writing objects:  76% (23/30)Writing objects:  80% (24/30)Writing objects:  83% (25/30)Writing objects:  86% (26/30)Writing objects:  90% (27/30)Writing objects:  93% (28/30)Writing objects:  96% (29/30)Writing objects: 100% (30/30)Writing objects: 100% (30/30), 48.74 KiB | 9.75 MiB/s, done.
Total 30 (delta 16), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/16)[Kremote: Resolving deltas:   6% (1/16)[Kremote: Resolving deltas:  12% (2/16)[Kremote: Resolving deltas:  18% (3/16)[Kremote: Resolving deltas:  25% (4/16)[Kremote: Resolving deltas:  31% (5/16)[Kremote: Resolving deltas:  37% (6/16)[Kremote: Resolving deltas:  43% (7/16)[Kremote: Resolving deltas:  50% (8/16)[Kremote: Resolving deltas:  56% (9/16)[Kremote: Resolving deltas:  62% (10/16)[Kremote: Resolving deltas:  68% (11/16)[Kremote: Resolving deltas:  75% (12/16)[Kremote: Resolving deltas:  81% (13/16)[Kremote: Resolving deltas:  87% (14/16)[Kremote: Resolving deltas:  93% (15/16)[Kremote: Resolving deltas: 100% (16/16)[Kremote: Resolving deltas: 100% (16/16), completed with 10 local objects.[K
To github.com:johnrigler/chisel_2026.git
   acc6ff868..6c6e27deb  HEAD -> main
Published checkpoint: (202059, 0)
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC scan slice: 2026-12-12T06:47:11+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "startOrdinal": 0,
  "nextOrdinal": 29,
  "enumerated": 29,
  "verified": 29,
  "selected": 28,
  "selectedTxids": [
    "58359d38a8d4f2aacfd25f10a51fd7d206632ab58ccc3469d16ceb0c9ca5ef02",
    "2a059fc77d5684619be68f1bed68a648a3e239923f4991faec475c27a733a76a",
    "243d4ce0af6b07210444db11aeac71abd20692d00349408594733262e792190e",
    "c6833c2ca44e3718fe7c7bf0837c4adec3496bbfc55aa42bb9eb150a13785985",
    "bf749efb5f32d450106f94a6bef140769dccbbe8cea6049db8734bc3c9d982b0",
    "e48d2ad002057615f1fee8a41eb7879367800f7919761d97ec076cf0d02d495f",
    "1fbb2c74c0ee2f58a8e7b7f084a9c614aa07e9216d88727909ee26b1645a05f8",
    "0c63bae0dbd2cfc605e9b7859dd94bb6c82c23f83040385751648f64150e3481",
    "8b61b0d387c4ea64ea006eb1e23ba5ca5768b39e60edb6e34f03bf12a8a9bb7b",
    "10d1371f8092cc4d63ae7eee51f09875c29f5685a2c58e9c14acf23347376a8d",
    "901353fd97be1ee542ebfb26724d7b801162cb23a2cb5210cad4d66d6938acb8",
    "1e8da39cdbbc62c6b1f802e3040d35121d35a28d582edaa0f44fe3aa4729fd8d",
    "05fd4ec022dba578fa8e38d21eb4bb20b69e8c8d2a117158264744a75445c1be",
    "475210bfad097608db733d3bb800b0065ecf3621c52f5708dcd76fba2e3ebd92",
    "3f3ac7409c86fac72a381a3540ac784911b0a48d38a8e3caf49cf4d8d30d3614",
    "d7ba64a934f0fb9c680fd699d842a60c44c658a38bb9f747a2456c7240cab2ce",
    "e11bca188af922809064484e95404f608231d430dd0e2c924a66d72c55309ab9",
    "de36c19b3a6147495fda622aaf7bd5944864a74c515cf8eb0ad3682d1fcfd720",
    "812e2188101928e90e2783e6892433eaccf2275302416a3a3899b425ab5727bf",
    "6a6eb71a32364c9847378c7353842c0c5600c0f06b6819c2fe25ca8520985645",
    "a9dd6d40204e6581b9005467ffd5600d461320bf6f7303c5527f55d2da880c41",
    "0a97ff197704eaddaaf13977b6969a6055d9f96f2caa6031b3acbeb91584adab",
    "760b5690ec54a4515b7aa40723a8923c20ecccc2dc7f191d9af38a0f0a4f9b99",
    "cc7e18e035539c69489e5b721cfbfa55a08e96d13508f26dfd3c75ff96a29e99",
    "8363514ba57dfa16d6d05cb4c3d838b8c5116cccfea501684726bd572c8da4a8",
    "d629bd9ce446666df0fe84597fd6ccf5ad9a2c5809f952fa1e2b1226b3f71840",
    "00315fe5485a32f699ad004ad3b50ea14de236b4aa2c91b34f916d0fa3e57efc",
    "b16d58a8d225289265d2104b88ceb6742eed8f4feb4659711927e60cd5f7dbd2"
  ],
  "unavailable": [],
  "observations": [
    {
      "ordinal": 0,
      "txid": "3b89dc54d7ff9014917fc88f233f798686586cb2b204777c9f1228f6e61395b7",
      "size": 170,
      "selectionReasons": [],
      "preserved": false
    },
    {
      "ordinal": 1,
      "txid": "58359d38a8d4f2aacfd25f10a51fd7d206632ab58ccc3469d16ceb0c9ca5ef02",
      "size": 1899,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 2,
      "txid": "2a059fc77d5684619be68f1bed68a648a3e239923f4991faec475c27a733a76a",
      "size": 602,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 3,
      "txid": "243d4ce0af6b07210444db11aeac71abd20692d00349408594733262e792190e",
      "size": 4098,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 4,
      "txid": "c6833c2ca44e3718fe7c7bf0837c4adec3496bbfc55aa42bb9eb150a13785985",
      "size": 2023,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 5,
      "txid": "bf749efb5f32d450106f94a6bef140769dccbbe8cea6049db8734bc3c9d982b0",
      "size": 2497,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 6,
      "txid": "e48d2ad002057615f1fee8a41eb7879367800f7919761d97ec076cf0d02d495f",
      "size": 738,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 7,
      "txid": "1fbb2c74c0ee2f58a8e7b7f084a9c614aa07e9216d88727909ee26b1645a05f8",
      "size": 4087,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 8,
      "txid": "0c63bae0dbd2cfc605e9b7859dd94bb6c82c23f83040385751648f64150e3481",
      "size": 739,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 9,
      "txid": "8b61b0d387c4ea64ea006eb1e23ba5ca5768b39e60edb6e34f03bf12a8a9bb7b",
      "size": 622,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 10,
      "txid": "10d1371f8092cc4d63ae7eee51f09875c29f5685a2c58e9c14acf23347376a8d",
      "size": 1015,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 11,
      "txid": "901353fd97be1ee542ebfb26724d7b801162cb23a2cb5210cad4d66d6938acb8",
      "size": 11811,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 12,
      "txid": "1e8da39cdbbc62c6b1f802e3040d35121d35a28d582edaa0f44fe3aa4729fd8d",
      "size": 3138,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 13,
      "txid": "05fd4ec022dba578fa8e38d21eb4bb20b69e8c8d2a117158264744a75445c1be",
      "size": 6499,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 14,
      "txid": "475210bfad097608db733d3bb800b0065ecf3621c52f5708dcd76fba2e3ebd92",
      "size": 11796,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 15,
      "txid": "3f3ac7409c86fac72a381a3540ac784911b0a48d38a8e3caf49cf4d8d30d3614",
      "size": 7356,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 16,
      "txid": "d7ba64a934f0fb9c680fd699d842a60c44c658a38bb9f747a2456c7240cab2ce",
      "size": 3226,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 17,
      "txid": "e11bca188af922809064484e95404f608231d430dd0e2c924a66d72c55309ab9",
      "size": 3225,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 18,
      "txid": "de36c19b3a6147495fda622aaf7bd5944864a74c515cf8eb0ad3682d1fcfd720",
      "size": 3353,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 19,
      "txid": "812e2188101928e90e2783e6892433eaccf2275302416a3a3899b425ab5727bf",
      "size": 822,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 20,
      "txid": "6a6eb71a32364c9847378c7353842c0c5600c0f06b6819c2fe25ca8520985645",
      "size": 3710,
      "selectionReasons": [
        "transaction-size"
      ],
      "preserved": true
    },
    {
      "ordinal": 21,
      "txid": "a9dd6d40204e6581b9005467ffd5600d461320bf6f7303c5527f55d2da880c41",
      "size": 13307,
      "selectionReasons": [
        "transaction-size"
      ],
      "preserved": true
    },
    {
      "ordinal": 22,
      "txid": "0a97ff197704eaddaaf13977b6969a6055d9f96f2caa6031b3acbeb91584adab",
      "size": 5211,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 23,
      "txid": "760b5690ec54a4515b7aa40723a8923c20ecccc2dc7f191d9af38a0f0a4f9b99",
      "size": 1895,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 24,
      "txid": "cc7e18e035539c69489e5b721cfbfa55a08e96d13508f26dfd3c75ff96a29e99",
      "size": 3492,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 25,
      "txid": "8363514ba57dfa16d6d05cb4c3d838b8c5116cccfea501684726bd572c8da4a8",
      "size": 4424,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 26,
      "txid": "d629bd9ce446666df0fe84597fd6ccf5ad9a2c5809f952fa1e2b1226b3f71840",
      "size": 8737,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 27,
      "txid": "00315fe5485a32f699ad004ad3b50ea14de236b4aa2c91b34f916d0fa3e57efc",
      "size": 5691,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 28,
      "txid": "b16d58a8d225289265d2104b88ceb6742eed8f4feb4659711927e60cd5f7dbd2",
      "size": 4651,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    }
  ],
  "stop": "end",
  "complete": true,
  "height": 202059,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "blockHash": "0000000000000050dab1b8bad9b508a53ad7ef3791f97a94f2e45492deeb9a98",
  "blockTime": 1796630788,
  "enumerationComplete": true
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 95 receipts, 2900 selected records
[main 498d835c5] Preserve native MVC selection at 202059:0
 62 files changed, 947 insertions(+), 5 deletions(-)
 create mode 100644 data/coverage/mvc/202059.json
 create mode 100644 data/coverage/mvc/attempts/202059/b9e0b542ab2f4379a2aeedad6b681068.json
 create mode 100644 data/transactions/mvc/202/202059/00315fe5485a32f699ad004ad3b50ea14de236b4aa2c91b34f916d0fa3e57efc.meta.json
 create mode 100644 data/transactions/mvc/202/202059/00315fe5485a32f699ad004ad3b50ea14de236b4aa2c91b34f916d0fa3e57efc.tx
 create mode 100644 data/transactions/mvc/202/202059/05fd4ec022dba578fa8e38d21eb4bb20b69e8c8d2a117158264744a75445c1be.meta.json
 create mode 100644 data/transactions/mvc/202/202059/05fd4ec022dba578fa8e38d21eb4bb20b69e8c8d2a117158264744a75445c1be.tx
 create mode 100644 data/transactions/mvc/202/202059/0a97ff197704eaddaaf13977b6969a6055d9f96f2caa6031b3acbeb91584adab.meta.json
 create mode 100644 data/transactions/mvc/202/202059/0a97ff197704eaddaaf13977b6969a6055d9f96f2caa6031b3acbeb91584adab.tx
 create mode 100644 data/transactions/mvc/202/202059/0c63bae0dbd2cfc605e9b7859dd94bb6c82c23f83040385751648f64150e3481.meta.json
 create mode 100644 data/transactions/mvc/202/202059/0c63bae0dbd2cfc605e9b7859dd94bb6c82c23f83040385751648f64150e3481.tx
 create mode 100644 data/transactions/mvc/202/202059/10d1371f8092cc4d63ae7eee51f09875c29f5685a2c58e9c14acf23347376a8d.meta.json
 create mode 100644 data/transactions/mvc/202/202059/10d1371f8092cc4d63ae7eee51f09875c29f5685a2c58e9c14acf23347376a8d.tx
 create mode 100644 data/transactions/mvc/202/202059/1e8da39cdbbc62c6b1f802e3040d35121d35a28d582edaa0f44fe3aa4729fd8d.meta.json
 create mode 100644 data/transactions/mvc/202/202059/1e8da39cdbbc62c6b1f802e3040d35121d35a28d582edaa0f44fe3aa4729fd8d.tx
 create mode 100644 data/transactions/mvc/202/202059/1fbb2c74c0ee2f58a8e7b7f084a9c614aa07e9216d88727909ee26b1645a05f8.meta.json
 create mode 100644 data/transactions/mvc/202/202059/1fbb2c74c0ee2f58a8e7b7f084a9c614aa07e9216d88727909ee26b1645a05f8.tx
 create mode 100644 data/transactions/mvc/202/202059/243d4ce0af6b07210444db11aeac71abd20692d00349408594733262e792190e.meta.json
 create mode 100644 data/transactions/mvc/202/202059/243d4ce0af6b07210444db11aeac71abd20692d00349408594733262e792190e.tx
 create mode 100644 data/transactions/mvc/202/202059/2a059fc77d5684619be68f1bed68a648a3e239923f4991faec475c27a733a76a.meta.json
 create mode 100644 data/transactions/mvc/202/202059/2a059fc77d5684619be68f1bed68a648a3e239923f4991faec475c27a733a76a.tx
 create mode 100644 data/transactions/mvc/202/202059/3f3ac7409c86fac72a381a3540ac784911b0a48d38a8e3caf49cf4d8d30d3614.meta.json
 create mode 100644 data/transactions/mvc/202/202059/3f3ac7409c86fac72a381a3540ac784911b0a48d38a8e3caf49cf4d8d30d3614.tx
 create mode 100644 data/transactions/mvc/202/202059/475210bfad097608db733d3bb800b0065ecf3621c52f5708dcd76fba2e3ebd92.meta.json
 create mode 100644 data/transactions/mvc/202/202059/475210bfad097608db733d3bb800b0065ecf3621c52f5708dcd76fba2e3ebd92.tx
 create mode 100644 data/transactions/mvc/202/202059/58359d38a8d4f2aacfd25f10a51fd7d206632ab58ccc3469d16ceb0c9ca5ef02.meta.json
 create mode 100644 data/transactions/mvc/202/202059/58359d38a8d4f2aacfd25f10a51fd7d206632ab58ccc3469d16ceb0c9ca5ef02.tx
 create mode 100644 data/transactions/mvc/202/202059/6a6eb71a32364c9847378c7353842c0c5600c0f06b6819c2fe25ca8520985645.meta.json
 create mode 100644 data/transactions/mvc/202/202059/6a6eb71a32364c9847378c7353842c0c5600c0f06b6819c2fe25ca8520985645.tx
 create mode 100644 data/transactions/mvc/202/202059/760b5690ec54a4515b7aa40723a8923c20ecccc2dc7f191d9af38a0f0a4f9b99.meta.json
 create mode 100644 data/transactions/mvc/202/202059/760b5690ec54a4515b7aa40723a8923c20ecccc2dc7f191d9af38a0f0a4f9b99.tx
 create mode 100644 data/transactions/mvc/202/202059/812e2188101928e90e2783e6892433eaccf2275302416a3a3899b425ab5727bf.meta.json
 create mode 100644 data/transactions/mvc/202/202059/812e2188101928e90e2783e6892433eaccf2275302416a3a3899b425ab5727bf.tx
 create mode 100644 data/transactions/mvc/202/202059/8363514ba57dfa16d6d05cb4c3d838b8c5116cccfea501684726bd572c8da4a8.meta.json
 create mode 100644 data/transactions/mvc/202/202059/8363514ba57dfa16d6d05cb4c3d838b8c5116cccfea501684726bd572c8da4a8.tx
 create mode 100644 data/transactions/mvc/202/202059/8b61b0d387c4ea64ea006eb1e23ba5ca5768b39e60edb6e34f03bf12a8a9bb7b.meta.json
 create mode 100644 data/transactions/mvc/202/202059/8b61b0d387c4ea64ea006eb1e23ba5ca5768b39e60edb6e34f03bf12a8a9bb7b.tx
 create mode 100644 data/transactions/mvc/202/202059/901353fd97be1ee542ebfb26724d7b801162cb23a2cb5210cad4d66d6938acb8.meta.json
 create mode 100644 data/transactions/mvc/202/202059/901353fd97be1ee542ebfb26724d7b801162cb23a2cb5210cad4d66d6938acb8.tx
 create mode 100644 data/transactions/mvc/202/202059/a9dd6d40204e6581b9005467ffd5600d461320bf6f7303c5527f55d2da880c41.meta.json
 create mode 100644 data/transactions/mvc/202/202059/a9dd6d40204e6581b9005467ffd5600d461320bf6f7303c5527f55d2da880c41.tx
 create mode 100644 data/transactions/mvc/202/202059/b16d58a8d225289265d2104b88ceb6742eed8f4feb4659711927e60cd5f7dbd2.meta.json
 create mode 100644 data/transactions/mvc/202/202059/b16d58a8d225289265d2104b88ceb6742eed8f4feb4659711927e60cd5f7dbd2.tx
 create mode 100644 data/transactions/mvc/202/202059/bf749efb5f32d450106f94a6bef140769dccbbe8cea6049db8734bc3c9d982b0.meta.json
 create mode 100644 data/transactions/mvc/202/202059/bf749efb5f32d450106f94a6bef140769dccbbe8cea6049db8734bc3c9d982b0.tx
 create mode 100644 data/transactions/mvc/202/202059/block.json
 create mode 100644 data/transactions/mvc/202/202059/c6833c2ca44e3718fe7c7bf0837c4adec3496bbfc55aa42bb9eb150a13785985.meta.json
 create mode 100644 data/transactions/mvc/202/202059/c6833c2ca44e3718fe7c7bf0837c4adec3496bbfc55aa42bb9eb150a13785985.tx
 create mode 100644 data/transactions/mvc/202/202059/cc7e18e035539c69489e5b721cfbfa55a08e96d13508f26dfd3c75ff96a29e99.meta.json
 create mode 100644 data/transactions/mvc/202/202059/cc7e18e035539c69489e5b721cfbfa55a08e96d13508f26dfd3c75ff96a29e99.tx
 create mode 100644 data/transactions/mvc/202/202059/d629bd9ce446666df0fe84597fd6ccf5ad9a2c5809f952fa1e2b1226b3f71840.meta.json
 create mode 100644 data/transactions/mvc/202/202059/d629bd9ce446666df0fe84597fd6ccf5ad9a2c5809f952fa1e2b1226b3f71840.tx
 create mode 100644 data/transactions/mvc/202/202059/d7ba64a934f0fb9c680fd699d842a60c44c658a38bb9f747a2456c7240cab2ce.meta.json
 create mode 100644 data/transactions/mvc/202/202059/d7ba64a934f0fb9c680fd699d842a60c44c658a38bb9f747a2456c7240cab2ce.tx
 create mode 100644 data/transactions/mvc/202/202059/de36c19b3a6147495fda622aaf7bd5944864a74c515cf8eb0ad3682d1fcfd720.meta.json
 create mode 100644 data/transactions/mvc/202/202059/de36c19b3a6147495fda622aaf7bd5944864a74c515cf8eb0ad3682d1fcfd720.tx
 create mode 100644 data/transactions/mvc/202/202059/e11bca188af922809064484e95404f608231d430dd0e2c924a66d72c55309ab9.meta.json
 create mode 100644 data/transactions/mvc/202/202059/e11bca188af922809064484e95404f608231d430dd0e2c924a66d72c55309ab9.tx
 create mode 100644 data/transactions/mvc/202/202059/e48d2ad002057615f1fee8a41eb7879367800f7919761d97ec076cf0d02d495f.meta.json
 create mode 100644 data/transactions/mvc/202/202059/e48d2ad002057615f1fee8a41eb7879367800f7919761d97ec076cf0d02d495f.tx
Enumerating objects: 86, done.
Counting objects:   1% (1/86)Counting objects:   2% (2/86)Counting objects:   3% (3/86)Counting objects:   4% (4/86)Counting objects:   5% (5/86)Counting objects:   6% (6/86)Counting objects:   8% (7/86)Counting objects:   9% (8/86)Counting objects:  10% (9/86)Counting objects:  11% (10/86)Counting objects:  12% (11/86)Counting objects:  13% (12/86)Counting objects:  15% (13/86)Counting objects:  16% (14/86)Counting objects:  17% (15/86)Counting objects:  18% (16/86)Counting objects:  19% (17/86)Counting objects:  20% (18/86)Counting objects:  22% (19/86)Counting objects:  23% (20/86)Counting objects:  24% (21/86)Counting objects:  25% (22/86)Counting objects:  26% (23/86)Counting objects:  27% (24/86)Counting objects:  29% (25/86)Counting objects:  30% (26/86)Counting objects:  31% (27/86)Counting objects:  32% (28/86)Counting objects:  33% (29/86)Counting objects:  34% (30/86)Counting objects:  36% (31/86)Counting objects:  37% (32/86)Counting objects:  38% (33/86)Counting objects:  39% (34/86)Counting objects:  40% (35/86)Counting objects:  41% (36/86)Counting objects:  43% (37/86)Counting objects:  44% (38/86)Counting objects:  45% (39/86)Counting objects:  46% (40/86)Counting objects:  47% (41/86)Counting objects:  48% (42/86)Counting objects:  50% (43/86)Counting objects:  51% (44/86)Counting objects:  52% (45/86)Counting objects:  53% (46/86)Counting objects:  54% (47/86)Counting objects:  55% (48/86)Counting objects:  56% (49/86)Counting objects:  58% (50/86)Counting objects:  59% (51/86)Counting objects:  60% (52/86)Counting objects:  61% (53/86)Counting objects:  62% (54/86)Counting objects:  63% (55/86)Counting objects:  65% (56/86)Counting objects:  66% (57/86)Counting objects:  67% (58/86)Counting objects:  68% (59/86)Counting objects:  69% (60/86)Counting objects:  70% (61/86)Counting objects:  72% (62/86)Counting objects:  73% (63/86)Counting objects:  74% (64/86)Counting objects:  75% (65/86)Counting objects:  76% (66/86)Counting objects:  77% (67/86)Counting objects:  79% (68/86)Counting objects:  80% (69/86)Counting objects:  81% (70/86)Counting objects:  82% (71/86)Counting objects:  83% (72/86)Counting objects:  84% (73/86)Counting objects:  86% (74/86)Counting objects:  87% (75/86)Counting objects:  88% (76/86)Counting objects:  89% (77/86)Counting objects:  90% (78/86)Counting objects:  91% (79/86)Counting objects:  93% (80/86)Counting objects:  94% (81/86)Counting objects:  95% (82/86)Counting objects:  96% (83/86)Counting objects:  97% (84/86)Counting objects:  98% (85/86)Counting objects: 100% (86/86)Counting objects: 100% (86/86), done.
Delta compression using up to 2 threads
Compressing objects:   1% (1/74)Compressing objects:   2% (2/74)Compressing objects:   4% (3/74)Compressing objects:   5% (4/74)Compressing objects:   6% (5/74)Compressing objects:   8% (6/74)Compressing objects:   9% (7/74)Compressing objects:  10% (8/74)Compressing objects:  12% (9/74)Compressing objects:  13% (10/74)Compressing objects:  14% (11/74)Compressing objects:  16% (12/74)Compressing objects:  17% (13/74)Compressing objects:  18% (14/74)Compressing objects:  20% (15/74)Compressing objects:  21% (16/74)Compressing objects:  22% (17/74)Compressing objects:  24% (18/74)Compressing objects:  25% (19/74)Compressing objects:  27% (20/74)Compressing objects:  28% (21/74)Compressing objects:  29% (22/74)Compressing objects:  31% (23/74)Compressing objects:  32% (24/74)Compressing objects:  33% (25/74)Compressing objects:  35% (26/74)Compressing objects:  36% (27/74)Compressing objects:  37% (28/74)Compressing objects:  39% (29/74)Compressing objects:  40% (30/74)Compressing objects:  41% (31/74)Compressing objects:  43% (32/74)Compressing objects:  44% (33/74)Compressing objects:  45% (34/74)Compressing objects:  47% (35/74)Compressing objects:  48% (36/74)Compressing objects:  50% (37/74)Compressing objects:  51% (38/74)Compressing objects:  52% (39/74)Compressing objects:  54% (40/74)Compressing objects:  55% (41/74)Compressing objects:  56% (42/74)Compressing objects:  58% (43/74)Compressing objects:  59% (44/74)Compressing objects:  60% (45/74)Compressing objects:  62% (46/74)Compressing objects:  63% (47/74)Compressing objects:  64% (48/74)Compressing objects:  66% (49/74)Compressing objects:  67% (50/74)Compressing objects:  68% (51/74)Compressing objects:  70% (52/74)Compressing objects:  71% (53/74)Compressing objects:  72% (54/74)Compressing objects:  74% (55/74)Compressing objects:  75% (56/74)Compressing objects:  77% (57/74)Compressing objects:  78% (58/74)Compressing objects:  79% (59/74)Compressing objects:  81% (60/74)Compressing objects:  82% (61/74)Compressing objects:  83% (62/74)Compressing objects:  85% (63/74)Compressing objects:  86% (64/74)Compressing objects:  87% (65/74)Compressing objects:  89% (66/74)Compressing objects:  90% (67/74)Compressing objects:  91% (68/74)Compressing objects:  93% (69/74)Compressing objects:  94% (70/74)Compressing objects:  95% (71/74)Compressing objects:  97% (72/74)Compressing objects:  98% (73/74)Compressing objects: 100% (74/74)Compressing objects: 100% (74/74), done.
Writing objects:   1% (1/74)Writing objects:   2% (2/74)Writing objects:   4% (3/74)Writing objects:   5% (4/74)Writing objects:   6% (5/74)Writing objects:   8% (6/74)Writing objects:   9% (7/74)Writing objects:  10% (8/74)Writing objects:  12% (9/74)Writing objects:  13% (10/74)Writing objects:  14% (11/74)Writing objects:  16% (12/74)Writing objects:  17% (13/74)Writing objects:  18% (14/74)Writing objects:  20% (15/74)Writing objects:  21% (16/74)Writing objects:  22% (17/74)Writing objects:  24% (18/74)Writing objects:  25% (19/74)Writing objects:  27% (20/74)Writing objects:  28% (21/74)Writing objects:  29% (22/74)Writing objects:  31% (23/74)Writing objects:  35% (26/74)Writing objects:  36% (27/74)Writing objects:  39% (29/74)Writing objects:  40% (30/74)Writing objects:  41% (31/74)Writing objects:  43% (32/74)Writing objects:  44% (33/74)Writing objects:  45% (34/74)Writing objects:  47% (35/74)Writing objects:  48% (36/74)Writing objects:  50% (37/74)Writing objects:  51% (38/74)Writing objects:  52% (39/74)Writing objects:  55% (41/74)Writing objects:  56% (42/74)Writing objects:  58% (43/74)Writing objects:  59% (44/74)Writing objects:  60% (45/74)Writing objects:  62% (46/74)Writing objects:  63% (47/74)Writing objects:  64% (48/74)Writing objects:  66% (49/74)Writing objects:  67% (50/74)Writing objects:  68% (51/74)Writing objects:  70% (52/74)Writing objects:  71% (53/74)Writing objects:  72% (54/74)Writing objects:  74% (55/74)Writing objects:  75% (56/74)Writing objects:  77% (57/74)Writing objects:  78% (58/74)Writing objects:  79% (59/74)Writing objects:  81% (60/74)Writing objects:  82% (61/74)Writing objects:  83% (62/74)Writing objects:  85% (63/74)Writing objects:  86% (64/74)Writing objects:  87% (65/74)Writing objects:  89% (66/74)Writing objects:  90% (67/74)Writing objects:  91% (68/74)Writing objects:  93% (69/74)Writing objects:  94% (70/74)Writing objects:  95% (71/74)Writing objects:  97% (72/74)Writing objects:  98% (73/74)Writing objects: 100% (74/74)Writing objects: 100% (74/74), 79.34 KiB | 5.67 MiB/s, done.
Total 74 (delta 38), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/38)[Kremote: Resolving deltas:   2% (1/38)[Kremote: Resolving deltas:   5% (2/38)[Kremote: Resolving deltas:   7% (3/38)[Kremote: Resolving deltas:  10% (4/38)[Kremote: Resolving deltas:  13% (5/38)[Kremote: Resolving deltas:  15% (6/38)[Kremote: Resolving deltas:  18% (7/38)[Kremote: Resolving deltas:  21% (8/38)[Kremote: Resolving deltas:  23% (9/38)[Kremote: Resolving deltas:  26% (10/38)[Kremote: Resolving deltas:  28% (11/38)[Kremote: Resolving deltas:  31% (12/38)[Kremote: Resolving deltas:  34% (13/38)[Kremote: Resolving deltas:  36% (14/38)[Kremote: Resolving deltas:  39% (15/38)[Kremote: Resolving deltas:  42% (16/38)[Kremote: Resolving deltas:  44% (17/38)[Kremote: Resolving deltas:  47% (18/38)[Kremote: Resolving deltas:  50% (19/38)[Kremote: Resolving deltas:  52% (20/38)[Kremote: Resolving deltas:  55% (21/38)[Kremote: Resolving deltas:  57% (22/38)[Kremote: Resolving deltas:  60% (23/38)[Kremote: Resolving deltas:  63% (24/38)[Kremote: Resolving deltas:  65% (25/38)[Kremote: Resolving deltas:  68% (26/38)[Kremote: Resolving deltas:  71% (27/38)[Kremote: Resolving deltas:  73% (28/38)[Kremote: Resolving deltas:  76% (29/38)[Kremote: Resolving deltas:  78% (30/38)[Kremote: Resolving deltas:  81% (31/38)[Kremote: Resolving deltas:  84% (32/38)[Kremote: Resolving deltas:  86% (33/38)[Kremote: Resolving deltas:  89% (34/38)[Kremote: Resolving deltas:  92% (35/38)[Kremote: Resolving deltas:  94% (36/38)[Kremote: Resolving deltas:  97% (37/38)[Kremote: Resolving deltas: 100% (38/38)[Kremote: Resolving deltas: 100% (38/38), completed with 10 local objects.[K
To github.com:johnrigler/chisel_2026.git
   6c6e27deb..498d835c5  HEAD -> main
Published checkpoint: (202058, 0)
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC scan slice: 2026-12-12T06:47:55+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "startOrdinal": 0,
  "nextOrdinal": 102,
  "enumerated": 281,
  "verified": 102,
  "selected": 100,
  "selectedTxids": [
    "abb251721572abc814b4d8e5df618b9e1ec735c5eca2bdab9bbe129888c01986",
    "58ce93e0fbbdb8d02e94fade6d1985fe0b489c3d104f31c3ba8d03747b0de7ca",
    "739e621835c6df847a1332f63dbb25a17337045315944d30f0c983f5effb4b93",
    "75c45baf9b59db5fb16741226f81979143ecd8cd98c87bee4d873a29a9bb2b7a",
    "c6be158e975d55d303c85b8cd45e03205b7342326b1feadbbab021510cd3f4ed",
    "0f8f3df68b40f80819abfbd28bc3807df9ccecab1437933727ccfc5b0cd02e39",
    "6419f749f1c16a050cb32202b8dfd35b6d39a55db16b762d2bd71d63861adb38",
    "b690076714c2c616184f00faf48d63976e6e0fb18ee42f80ef9a68f20f318c9c",
    "a8d54be113808db7765b6e9123979c11fe350cfb85ea6e204fff43520d8b4459",
    "2aff8f96e5e5e6446171c84d44192698606b74c87836c1e3cfba5016ebb62cb5",
    "e373bf5cb4852a524ac3160fcc97f8818e89734766bf2237c66c9b6283f0241d",
    "2ed7a1f31ab68b8cf4589936acd7f153a41b5ed3311fd899b9a3dce72502e39b",
    "bd94148361b371b71c4a5049e470f6d7bf6992bf20d6fe1134f11bad0ad749e0",
    "664211b4e084cdbdacf7f73797df5cccfbc21c6cd13cabf16b26d65fbfb13c4e",
    "abf85028e6aab5566b1b4e0b70004fec19dc69f8e943477df402865febbe3224",
    "b1260dcc1a382207ebfbd32e9e236fc2dfe882ca25bde7390f5880cc3134738b",
    "46dd7173a8868c7c6dd0f31b74b5e7a6e3a6160d2833646767450be0df34f064",
    "f2eefaa855955970ac7123e4273434521742f4935ba4bbedb603a678384acbc7",
    "959fb0c0d87d1e15afbdae08cf09c30e5804a18580f3ed5012a5e34ff7521349",
    "e249d547e1261682bfd3039f9cfde4b33baca233d30d22164d8746b7678032ee",
    "07d0efa49683bcdc7eeffef4f6778fcd1a209eb731f52fd0aff93271e9c024ab",
    "c15102544180cd7d47aa429f58edf979fd5ee671ece1b2be16b07a9c0d1dbdad",
    "03614bbcbfc6c82ee99a72122a3466e0b1ed4d2c3dc5f15ecf08a43ddf0133ce",
    "74e9231c28ed282b944b9f894f5a79c2716fd7561ba150aa37795271ea74cf81",
    "4dde6ab9ebd601d58bf006b4a1733e6bb6c4ba455ee7d8fa7e34c9999b9a8ef4",
    "3e2b6f2a4b645619bc47359bb537f249cb083748fd5a2f235444b1a872ad27c8",
    "392e391228704557236a711a78dc547fbc4a3b68ffb9cfbf7055e52d1915210f",
    "1a62449e3ef14ccb9f2ef7f36e011dc92a696d7bf351bd4d597b4394bb2aa544",
    "f69040c874e320d364601d394d0c3560dd0ccfd32e8f62f84362331971406f9a",
    "f375b4a1d7691cd7b9b7e18182730fc4bdb8b3d050405b6d7a8766cd929eaec4",
    "6b3ec32c3492b196a3a2def1170303b0b34c87a487d5332139b12fcb61c247c5",
    "b09c20487f67bc764a797ee0089fe0bed13962041297b64d042f8caf58c456d1",
    "db693271887795ff6c63b4b3b1d5fb9d2910f007a1039654144d25939ca6e065",
    "06e1aab70c2ba00ba4d19c379793dc41fb4371e75cd33995fcb88b084fc8812a",
    "b7b850d00fcac5fcaf17abbde7bae9ba913fdabfea1129e6bf8c16d762d43c4e",
    "45d93b493285ad7b4dfb55ca526f9fe4f3fa46958bd488ae29c1de2582d688b2",
    "e0e41c71d94251b19b4845109f7e537a1de049331bb1f3473affadd216a40d15",
    "5a40808a73a120b618ce0349eacbe4a44f5acc2fe29c2f44ee97a96e05b6b7a9",
    "afbfc5a89035a9e2d113f829ce72d10e1e93b8d45db48e2facd5cf48d3bbbae6",
    "ab609fcd36649861124112e9754a79bd9e7728859e2787b4d2d20abac1dd26ac",
    "c6329fecbf54e066842c07f303de4290aff5be111eca357cd0d86b4e2dda3d09",
    "eeb71b4b8923556b33c9d6c4f3a2d2bdbcf3d9493669d0b61fc3ecec8dffaf7d",
    "21ee09e1a82b0458bf6e096f0cb5b878e8fc6347f4786a711f9aec858c38da7a",
    "6a8a56a94d2880cb2721c1c53d103ca648bdc6ab471a1f9a2f61481e8e793502",
    "3910fc6605526e1c55f8aa626c6a4f59fd416356780169649d3cc51308662002",
    "d4be987399813db89c283ae56e898d0b133c707b455f018632196401e994fafb",
    "952c342161f98d094c5656b646916e8aea8f944f237fadfd402f4b6733e7d780",
    "3f4523f5922a05cd5d24727f2c753f35fd9f5b69df61bbac852461f14b84aba8",
    "8187d20be5d499476dd9213c39ee55a97e149fc5b43e40d6610b6bedee249e53",
    "c563acb4a19858d392923c845ce3b5be71d3b4ba606247882db98a29677c39eb",
    "3e76e2f0b75d103dc5a1ed1720f2cf354771d6a7444820619db0e5effd5e0178",
    "deb4486aa91f0155bf30f09d0c83fe9365438362a5d79e9fdb64f11aae408477",
    "1cf4b49ed7cd150e1dd8b64d085218d109ef628032095ce610de2fffec0bb37d",
    "9af0f9a2611ac00ce0019f1df92af9707518dfe8435adf791a225f07aaccd89f",
    "e492159d14fef904651df1eeca87b60339c687e04f305f749913ff227e8bbfdd",
    "2b6e5fb9edd01d79d80facb5d23e9d37fe482fd222d7c3f1bb9a125bfe8982a3",
    "3efde0bcb145424f6b01ed0960ad3438a6f0e26eab6bc2a0a63be0819b7a6e79",
    "67f9cc37a3c2cbc85260517f33f8ff66e928642409e303cfd035450d134c2f82",
    "51eb8ec0453f293c121abf3a8d9d51bcaecc4045fb086888362b20ca0d2eafc8",
    "d67ea9e72204eac515bb063f1f650761b9d7ab8b62b852f8bf2431c1dac947a3",
    "9874035dd9a065c0d89068f843a4a0a5433fd69e9a50cebd9f001a81736f20ed",
    "1a2c1a4b188b417cb955dcf5230f3bf2894489c24f5c332167a16798169f2387",
    "a7e7c57e19b089e95d66baaa19cfc509a81d82e3d96c5dc1d16a1d2b3d2ec2a8",
    "c025f08c5b78ee093ac6341d1da68434c6b7f97d9d69eb9927f596ba5a3f8837",
    "1d518030ff25b160714ea7efe0b8b0cf4d968c0fc65706d51d22acf0da49ea1f",
    "8b23059c78d0d98c66ce3d3332157e22b5d839a0575cba583d795f7eaea68b7a",
    "d37ece73503bab0bba0bf6045086cea6a9baa90faef0869c6a85efc459d7f77d",
    "a1f06038dede418dfcb9aa1696405637c9a51da532bf20840eca94e0b84803c3",
    "9ebfa4cf0e57e6699bebb6df7f2bf0a638f0ddea5f7fdf44fcebff94aaa3c1e8",
    "e4e34de6aa1b28b2c82a467b58ec42a83d87ab52f5ade326340d982272566f09",
    "482e6e8e2a658d59a972d9a991ff7c44410011ce77452f0f5d893128301e0c33",
    "86921479d67e5751cab3c80b539a4b354a73ef7e0dce237a83de72bc43bc012c",
    "3402506b0b2b7b9033acaf81204738b13435996f65e3bf03f1b0738fef3acb99",
    "158c03ee755584f0d68bf3cc67d6c58066597c2a0c21e0bc1e74b63796baa255",
    "b68ad93f1fd278cd10cf11a00a0a26008f38c31d96537388fe573cb459e29f98",
    "dcd03b2004576b275c316af390bc2641b2012b3d7709fe6ae157dbc652203fea",
    "6b17e8ed197c03e5157798bd68bf3928a8392d1202567cd371cf957cd871daa1",
    "05a1685bbd1e830bf20d9911b9aed669ddb451cb73366f5995d4d8428dea4b61",
    "abaa25d935516c912a8db3dd5702e95420187cd1f1d74d447768c23ecb850199",
    "47c5781ee70b52b9a4550cc27b6f61931bc1b06847420421b24698d2482374bc",
    "7970534ba7c1cceeeea1c5ba55792083a723426a6f643d5c2326ceba6ddbe093",
    "3bf6afdba422dd2782017d8b8046d6fa3eadae2833671e2acf08e5beb27b787f",
    "7c2ebe18d11d9a263ca40ce46a4d1d430a854a27e29e5beb3e48ec005338bf1b",
    "ac04cec5d6c2801c6a9b31c3663f5a81a6d9ebb46c8bc9d353d4f84482045608",
    "29af4bd1ffaca81a1123531b40c90fe103e4ce7d1993e85a082ce5cfa6d1b498",
    "301188971c58e7413e19418cc8d913df14d59391c54a8a498e55d4363a3faef5",
    "96f3f0c838ae0a86617ce3157f4a6b9f26fb3c780fc33756d6f3e71f7870d360",
    "0fe4b9b14656d3771a7578554850f3c51a09a9bad0b529881f71be894687ca6b",
    "bc343e2f016bfdbf07cba579ced8d79d9e8f621cdf9d6d58f474a2746b90c9a5",
    "9efad89ffd1041dc7d73a39a36ac666696c8ce8eee491d2b245320574a738ebe",
    "984b6d97786017de8115e46ea3c47bbfa6701dca21b65b743bd183eedbe22e2c",
    "9ef18138a53e3eadff22e3836a4dcd60ba7650c149e0a87301f7be6f63315c00",
    "9eda11ca7505177d157ff0772e9163e5b48e636b4a2d35c6126c50cdae9d3507",
    "8a6ecaae43e964f8ec137e4d653550ab1bcfa42eb04bc04c2d09548a53072efc",
    "24eb5272c51e7bacdbd7a523052120f2cc41cc8429bac43aef1836eb2e0d3445",
    "fd11e74a4d0cabb4fee241225343c9007c0c1c01d2a6aa1ab91aae1efff5da0a",
    "4eda48f76bc00de727bd9951a210c68d9d22ba47a2a3f9774dfe1ebe88a30b7d",
    "39d9bcc5fedf976abfc6c11a3bcb2192da1affa33758a6c25c42373a7d2dea8e",
    "978eeaf719130ae7d4e2e1b01556b816da204eb80869e987a2ddc33dc3184110",
    "99fa5b62fbff91e4b68edf37b81d65f0050a802f0ecbe1eb84f585e809dedbd5"
  ],
  "unavailable": [],
  "observations": [
    {
      "ordinal": 0,
      "txid": "e96d4c41d13fe3a6983d49b2672dd974e6c288b109902028172897872db4b5ce",
      "size": 171,
      "selectionReasons": [],
      "preserved": false
    },
    {
      "ordinal": 1,
      "txid": "abb251721572abc814b4d8e5df618b9e1ec735c5eca2bdab9bbe129888c01986",
      "size": 520,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 2,
      "txid": "58ce93e0fbbdb8d02e94fade6d1985fe0b489c3d104f31c3ba8d03747b0de7ca",
      "size": 675,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 3,
      "txid": "739e621835c6df847a1332f63dbb25a17337045315944d30f0c983f5effb4b93",
      "size": 519,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 4,
      "txid": "75c45baf9b59db5fb16741226f81979143ecd8cd98c87bee4d873a29a9bb2b7a",
      "size": 674,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 5,
      "txid": "c6be158e975d55d303c85b8cd45e03205b7342326b1feadbbab021510cd3f4ed",
      "size": 519,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 6,
      "txid": "0f8f3df68b40f80819abfbd28bc3807df9ccecab1437933727ccfc5b0cd02e39",
      "size": 674,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 7,
      "txid": "6419f749f1c16a050cb32202b8dfd35b6d39a55db16b762d2bd71d63861adb38",
      "size": 518,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 8,
      "txid": "b690076714c2c616184f00faf48d63976e6e0fb18ee42f80ef9a68f20f318c9c",
      "size": 675,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 9,
      "txid": "a8ba59e01810c055376bdde79d4e32b589e7e0045ebe73e7bd9d41a5d5d4b0e2",
      "size": 225,
      "selectionReasons": [],
      "preserved": false
    },
    {
      "ordinal": 10,
      "txid": "a8d54be113808db7765b6e9123979c11fe350cfb85ea6e204fff43520d8b4459",
      "size": 5818,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 11,
      "txid": "2aff8f96e5e5e6446171c84d44192698606b74c87836c1e3cfba5016ebb62cb5",
      "size": 1698,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 12,
      "txid": "e373bf5cb4852a524ac3160fcc97f8818e89734766bf2237c66c9b6283f0241d",
      "size": 387,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 13,
      "txid": "2ed7a1f31ab68b8cf4589936acd7f153a41b5ed3311fd899b9a3dce72502e39b",
      "size": 387,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 14,
      "txid": "bd94148361b371b71c4a5049e470f6d7bf6992bf20d6fe1134f11bad0ad749e0",
      "size": 386,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 15,
      "txid": "664211b4e084cdbdacf7f73797df5cccfbc21c6cd13cabf16b26d65fbfb13c4e",
      "size": 84050,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 16,
      "txid": "abf85028e6aab5566b1b4e0b70004fec19dc69f8e943477df402865febbe3224",
      "size": 16875,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 17,
      "txid": "b1260dcc1a382207ebfbd32e9e236fc2dfe882ca25bde7390f5880cc3134738b",
      "size": 115866,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 18,
      "txid": "46dd7173a8868c7c6dd0f31b74b5e7a6e3a6160d2833646767450be0df34f064",
      "size": 386,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 19,
      "txid": "f2eefaa855955970ac7123e4273434521742f4935ba4bbedb603a678384acbc7",
      "size": 386,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 20,
      "txid": "959fb0c0d87d1e15afbdae08cf09c30e5804a18580f3ed5012a5e34ff7521349",
      "size": 3090,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 21,
      "txid": "e249d547e1261682bfd3039f9cfde4b33baca233d30d22164d8746b7678032ee",
      "size": 2095,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 22,
      "txid": "07d0efa49683bcdc7eeffef4f6778fcd1a209eb731f52fd0aff93271e9c024ab",
      "size": 387,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 23,
      "txid": "c15102544180cd7d47aa429f58edf979fd5ee671ece1b2be16b07a9c0d1dbdad",
      "size": 1508,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 24,
      "txid": "03614bbcbfc6c82ee99a72122a3466e0b1ed4d2c3dc5f15ecf08a43ddf0133ce",
      "size": 2325,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 25,
      "txid": "74e9231c28ed282b944b9f894f5a79c2716fd7561ba150aa37795271ea74cf81",
      "size": 2345,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 26,
      "txid": "4dde6ab9ebd601d58bf006b4a1733e6bb6c4ba455ee7d8fa7e34c9999b9a8ef4",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 27,
      "txid": "3e2b6f2a4b645619bc47359bb537f249cb083748fd5a2f235444b1a872ad27c8",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 28,
      "txid": "392e391228704557236a711a78dc547fbc4a3b68ffb9cfbf7055e52d1915210f",
      "size": 569,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 29,
      "txid": "1a62449e3ef14ccb9f2ef7f36e011dc92a696d7bf351bd4d597b4394bb2aa544",
      "size": 1248,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 30,
      "txid": "f69040c874e320d364601d394d0c3560dd0ccfd32e8f62f84362331971406f9a",
      "size": 569,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 31,
      "txid": "f375b4a1d7691cd7b9b7e18182730fc4bdb8b3d050405b6d7a8766cd929eaec4",
      "size": 6405,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 32,
      "txid": "6b3ec32c3492b196a3a2def1170303b0b34c87a487d5332139b12fcb61c247c5",
      "size": 1443,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 33,
      "txid": "b09c20487f67bc764a797ee0089fe0bed13962041297b64d042f8caf58c456d1",
      "size": 1279,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 34,
      "txid": "db693271887795ff6c63b4b3b1d5fb9d2910f007a1039654144d25939ca6e065",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 35,
      "txid": "06e1aab70c2ba00ba4d19c379793dc41fb4371e75cd33995fcb88b084fc8812a",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 36,
      "txid": "b7b850d00fcac5fcaf17abbde7bae9ba913fdabfea1129e6bf8c16d762d43c4e",
      "size": 966,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 37,
      "txid": "45d93b493285ad7b4dfb55ca526f9fe4f3fa46958bd488ae29c1de2582d688b2",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 38,
      "txid": "e0e41c71d94251b19b4845109f7e537a1de049331bb1f3473affadd216a40d15",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 39,
      "txid": "5a40808a73a120b618ce0349eacbe4a44f5acc2fe29c2f44ee97a96e05b6b7a9",
      "size": 569,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 40,
      "txid": "afbfc5a89035a9e2d113f829ce72d10e1e93b8d45db48e2facd5cf48d3bbbae6",
      "size": 3094,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 41,
      "txid": "ab609fcd36649861124112e9754a79bd9e7728859e2787b4d2d20abac1dd26ac",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 42,
      "txid": "c6329fecbf54e066842c07f303de4290aff5be111eca357cd0d86b4e2dda3d09",
      "size": 566,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 43,
      "txid": "eeb71b4b8923556b33c9d6c4f3a2d2bdbcf3d9493669d0b61fc3ecec8dffaf7d",
      "size": 1517,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 44,
      "txid": "21ee09e1a82b0458bf6e096f0cb5b878e8fc6347f4786a711f9aec858c38da7a",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 45,
      "txid": "6a8a56a94d2880cb2721c1c53d103ca648bdc6ab471a1f9a2f61481e8e793502",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 46,
      "txid": "3910fc6605526e1c55f8aa626c6a4f59fd416356780169649d3cc51308662002",
      "size": 4650,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 47,
      "txid": "d4be987399813db89c283ae56e898d0b133c707b455f018632196401e994fafb",
      "size": 569,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 48,
      "txid": "952c342161f98d094c5656b646916e8aea8f944f237fadfd402f4b6733e7d780",
      "size": 1843,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 49,
      "txid": "3f4523f5922a05cd5d24727f2c753f35fd9f5b69df61bbac852461f14b84aba8",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 50,
      "txid": "8187d20be5d499476dd9213c39ee55a97e149fc5b43e40d6610b6bedee249e53",
      "size": 1752,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 51,
      "txid": "c563acb4a19858d392923c845ce3b5be71d3b4ba606247882db98a29677c39eb",
      "size": 569,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 52,
      "txid": "3e76e2f0b75d103dc5a1ed1720f2cf354771d6a7444820619db0e5effd5e0178",
      "size": 558,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 53,
      "txid": "deb4486aa91f0155bf30f09d0c83fe9365438362a5d79e9fdb64f11aae408477",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 54,
      "txid": "1cf4b49ed7cd150e1dd8b64d085218d109ef628032095ce610de2fffec0bb37d",
      "size": 1946,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 55,
      "txid": "9af0f9a2611ac00ce0019f1df92af9707518dfe8435adf791a225f07aaccd89f",
      "size": 996,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 56,
      "txid": "e492159d14fef904651df1eeca87b60339c687e04f305f749913ff227e8bbfdd",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 57,
      "txid": "2b6e5fb9edd01d79d80facb5d23e9d37fe482fd222d7c3f1bb9a125bfe8982a3",
      "size": 1698,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 58,
      "txid": "3efde0bcb145424f6b01ed0960ad3438a6f0e26eab6bc2a0a63be0819b7a6e79",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 59,
      "txid": "67f9cc37a3c2cbc85260517f33f8ff66e928642409e303cfd035450d134c2f82",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 60,
      "txid": "51eb8ec0453f293c121abf3a8d9d51bcaecc4045fb086888362b20ca0d2eafc8",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 61,
      "txid": "d67ea9e72204eac515bb063f1f650761b9d7ab8b62b852f8bf2431c1dac947a3",
      "size": 1614,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 62,
      "txid": "9874035dd9a065c0d89068f843a4a0a5433fd69e9a50cebd9f001a81736f20ed",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 63,
      "txid": "1a2c1a4b188b417cb955dcf5230f3bf2894489c24f5c332167a16798169f2387",
      "size": 569,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 64,
      "txid": "a7e7c57e19b089e95d66baaa19cfc509a81d82e3d96c5dc1d16a1d2b3d2ec2a8",
      "size": 9200,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 65,
      "txid": "c025f08c5b78ee093ac6341d1da68434c6b7f97d9d69eb9927f596ba5a3f8837",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 66,
      "txid": "1d518030ff25b160714ea7efe0b8b0cf4d968c0fc65706d51d22acf0da49ea1f",
      "size": 1648,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 67,
      "txid": "8b23059c78d0d98c66ce3d3332157e22b5d839a0575cba583d795f7eaea68b7a",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 68,
      "txid": "d37ece73503bab0bba0bf6045086cea6a9baa90faef0869c6a85efc459d7f77d",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 69,
      "txid": "a1f06038dede418dfcb9aa1696405637c9a51da532bf20840eca94e0b84803c3",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 70,
      "txid": "9ebfa4cf0e57e6699bebb6df7f2bf0a638f0ddea5f7fdf44fcebff94aaa3c1e8",
      "size": 3115,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 71,
      "txid": "e4e34de6aa1b28b2c82a467b58ec42a83d87ab52f5ade326340d982272566f09",
      "size": 1682,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 72,
      "txid": "482e6e8e2a658d59a972d9a991ff7c44410011ce77452f0f5d893128301e0c33",
      "size": 1292,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 73,
      "txid": "86921479d67e5751cab3c80b539a4b354a73ef7e0dce237a83de72bc43bc012c",
      "size": 1253,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 74,
      "txid": "3402506b0b2b7b9033acaf81204738b13435996f65e3bf03f1b0738fef3acb99",
      "size": 2254,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 75,
      "txid": "158c03ee755584f0d68bf3cc67d6c58066597c2a0c21e0bc1e74b63796baa255",
      "size": 986,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 76,
      "txid": "b68ad93f1fd278cd10cf11a00a0a26008f38c31d96537388fe573cb459e29f98",
      "size": 3738,
      "selectionReasons": [
        "transaction-size"
      ],
      "preserved": true
    },
    {
      "ordinal": 77,
      "txid": "dcd03b2004576b275c316af390bc2641b2012b3d7709fe6ae157dbc652203fea",
      "size": 1875,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 78,
      "txid": "6b17e8ed197c03e5157798bd68bf3928a8392d1202567cd371cf957cd871daa1",
      "size": 15951,
      "selectionReasons": [
        "transaction-size"
      ],
      "preserved": true
    },
    {
      "ordinal": 79,
      "txid": "05a1685bbd1e830bf20d9911b9aed669ddb451cb73366f5995d4d8428dea4b61",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 80,
      "txid": "abaa25d935516c912a8db3dd5702e95420187cd1f1d74d447768c23ecb850199",
      "size": 7409,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 81,
      "txid": "47c5781ee70b52b9a4550cc27b6f61931bc1b06847420421b24698d2482374bc",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 82,
      "txid": "7970534ba7c1cceeeea1c5ba55792083a723426a6f643d5c2326ceba6ddbe093",
      "size": 2127,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 83,
      "txid": "3bf6afdba422dd2782017d8b8046d6fa3eadae2833671e2acf08e5beb27b787f",
      "size": 595,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 84,
      "txid": "7c2ebe18d11d9a263ca40ce46a4d1d430a854a27e29e5beb3e48ec005338bf1b",
      "size": 954,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 85,
      "txid": "ac04cec5d6c2801c6a9b31c3663f5a81a6d9ebb46c8bc9d353d4f84482045608",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 86,
      "txid": "29af4bd1ffaca81a1123531b40c90fe103e4ce7d1993e85a082ce5cfa6d1b498",
      "size": 3738,
      "selectionReasons": [
        "transaction-size"
      ],
      "preserved": true
    },
    {
      "ordinal": 87,
      "txid": "301188971c58e7413e19418cc8d913df14d59391c54a8a498e55d4363a3faef5",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 88,
      "txid": "96f3f0c838ae0a86617ce3157f4a6b9f26fb3c780fc33756d6f3e71f7870d360",
      "size": 5571,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 89,
      "txid": "0fe4b9b14656d3771a7578554850f3c51a09a9bad0b529881f71be894687ca6b",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 90,
      "txid": "bc343e2f016bfdbf07cba579ced8d79d9e8f621cdf9d6d58f474a2746b90c9a5",
      "size": 1861,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 91,
      "txid": "9efad89ffd1041dc7d73a39a36ac666696c8ce8eee491d2b245320574a738ebe",
      "size": 8920,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 92,
      "txid": "984b6d97786017de8115e46ea3c47bbfa6701dca21b65b743bd183eedbe22e2c",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 93,
      "txid": "9ef18138a53e3eadff22e3836a4dcd60ba7650c149e0a87301f7be6f63315c00",
      "size": 2728,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 94,
      "txid": "9eda11ca7505177d157ff0772e9163e5b48e636b4a2d35c6126c50cdae9d3507",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 95,
      "txid": "8a6ecaae43e964f8ec137e4d653550ab1bcfa42eb04bc04c2d09548a53072efc",
      "size": 2585,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 96,
      "txid": "24eb5272c51e7bacdbd7a523052120f2cc41cc8429bac43aef1836eb2e0d3445",
      "size": 1532,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 97,
      "txid": "fd11e74a4d0cabb4fee241225343c9007c0c1c01d2a6aa1ab91aae1efff5da0a",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 98,
      "txid": "4eda48f76bc00de727bd9951a210c68d9d22ba47a2a3f9774dfe1ebe88a30b7d",
      "size": 1458,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 99,
      "txid": "39d9bcc5fedf976abfc6c11a3bcb2192da1affa33758a6c25c42373a7d2dea8e",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 100,
      "txid": "978eeaf719130ae7d4e2e1b01556b816da204eb80869e987a2ddc33dc3184110",
      "size": 1388,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 101,
      "txid": "99fa5b62fbff91e4b68edf37b81d65f0050a802f0ecbe1eb84f585e809dedbd5",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    }
  ],
  "stop": "scan-budget",
  "complete": false,
  "height": 202058,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "blockHash": "00000000000000041ffb132f3dde7262c51ed8e0b204aac9491f3372249ee76d",
  "blockTime": 1796629777,
  "enumerationComplete": true
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 95 receipts, 2900 selected records
[main ec28e4738] Preserve native MVC selection at 202058:0
 205 files changed, 3378 insertions(+), 3 deletions(-)
 create mode 100644 data/coverage/mvc/attempts/202058/0053858aeba44d5ea57632a37cb7d992.json
 create mode 100644 data/transactions/mvc/202/202058/03614bbcbfc6c82ee99a72122a3466e0b1ed4d2c3dc5f15ecf08a43ddf0133ce.meta.json
 create mode 100644 data/transactions/mvc/202/202058/03614bbcbfc6c82ee99a72122a3466e0b1ed4d2c3dc5f15ecf08a43ddf0133ce.tx
 create mode 100644 data/transactions/mvc/202/202058/05a1685bbd1e830bf20d9911b9aed669ddb451cb73366f5995d4d8428dea4b61.meta.json
 create mode 100644 data/transactions/mvc/202/202058/05a1685bbd1e830bf20d9911b9aed669ddb451cb73366f5995d4d8428dea4b61.tx
 create mode 100644 data/transactions/mvc/202/202058/06e1aab70c2ba00ba4d19c379793dc41fb4371e75cd33995fcb88b084fc8812a.meta.json
 create mode 100644 data/transactions/mvc/202/202058/06e1aab70c2ba00ba4d19c379793dc41fb4371e75cd33995fcb88b084fc8812a.tx
 create mode 100644 data/transactions/mvc/202/202058/07d0efa49683bcdc7eeffef4f6778fcd1a209eb731f52fd0aff93271e9c024ab.meta.json
 create mode 100644 data/transactions/mvc/202/202058/07d0efa49683bcdc7eeffef4f6778fcd1a209eb731f52fd0aff93271e9c024ab.tx
 create mode 100644 data/transactions/mvc/202/202058/0f8f3df68b40f80819abfbd28bc3807df9ccecab1437933727ccfc5b0cd02e39.meta.json
 create mode 100644 data/transactions/mvc/202/202058/0f8f3df68b40f80819abfbd28bc3807df9ccecab1437933727ccfc5b0cd02e39.tx
 create mode 100644 data/transactions/mvc/202/202058/0fe4b9b14656d3771a7578554850f3c51a09a9bad0b529881f71be894687ca6b.meta.json
 create mode 100644 data/transactions/mvc/202/202058/0fe4b9b14656d3771a7578554850f3c51a09a9bad0b529881f71be894687ca6b.tx
 create mode 100644 data/transactions/mvc/202/202058/158c03ee755584f0d68bf3cc67d6c58066597c2a0c21e0bc1e74b63796baa255.meta.json
 create mode 100644 data/transactions/mvc/202/202058/158c03ee755584f0d68bf3cc67d6c58066597c2a0c21e0bc1e74b63796baa255.tx
 create mode 100644 data/transactions/mvc/202/202058/1a2c1a4b188b417cb955dcf5230f3bf2894489c24f5c332167a16798169f2387.meta.json
 create mode 100644 data/transactions/mvc/202/202058/1a2c1a4b188b417cb955dcf5230f3bf2894489c24f5c332167a16798169f2387.tx
 create mode 100644 data/transactions/mvc/202/202058/1a62449e3ef14ccb9f2ef7f36e011dc92a696d7bf351bd4d597b4394bb2aa544.meta.json
 create mode 100644 data/transactions/mvc/202/202058/1a62449e3ef14ccb9f2ef7f36e011dc92a696d7bf351bd4d597b4394bb2aa544.tx
 create mode 100644 data/transactions/mvc/202/202058/1cf4b49ed7cd150e1dd8b64d085218d109ef628032095ce610de2fffec0bb37d.meta.json
 create mode 100644 data/transactions/mvc/202/202058/1cf4b49ed7cd150e1dd8b64d085218d109ef628032095ce610de2fffec0bb37d.tx
 create mode 100644 data/transactions/mvc/202/202058/1d518030ff25b160714ea7efe0b8b0cf4d968c0fc65706d51d22acf0da49ea1f.meta.json
 create mode 100644 data/transactions/mvc/202/202058/1d518030ff25b160714ea7efe0b8b0cf4d968c0fc65706d51d22acf0da49ea1f.tx
 create mode 100644 data/transactions/mvc/202/202058/21ee09e1a82b0458bf6e096f0cb5b878e8fc6347f4786a711f9aec858c38da7a.meta.json
 create mode 100644 data/transactions/mvc/202/202058/21ee09e1a82b0458bf6e096f0cb5b878e8fc6347f4786a711f9aec858c38da7a.tx
 create mode 100644 data/transactions/mvc/202/202058/24eb5272c51e7bacdbd7a523052120f2cc41cc8429bac43aef1836eb2e0d3445.meta.json
 create mode 100644 data/transactions/mvc/202/202058/24eb5272c51e7bacdbd7a523052120f2cc41cc8429bac43aef1836eb2e0d3445.tx
 create mode 100644 data/transactions/mvc/202/202058/29af4bd1ffaca81a1123531b40c90fe103e4ce7d1993e85a082ce5cfa6d1b498.meta.json
 create mode 100644 data/transactions/mvc/202/202058/29af4bd1ffaca81a1123531b40c90fe103e4ce7d1993e85a082ce5cfa6d1b498.tx
 create mode 100644 data/transactions/mvc/202/202058/2aff8f96e5e5e6446171c84d44192698606b74c87836c1e3cfba5016ebb62cb5.meta.json
 create mode 100644 data/transactions/mvc/202/202058/2aff8f96e5e5e6446171c84d44192698606b74c87836c1e3cfba5016ebb62cb5.tx
 create mode 100644 data/transactions/mvc/202/202058/2b6e5fb9edd01d79d80facb5d23e9d37fe482fd222d7c3f1bb9a125bfe8982a3.meta.json
 create mode 100644 data/transactions/mvc/202/202058/2b6e5fb9edd01d79d80facb5d23e9d37fe482fd222d7c3f1bb9a125bfe8982a3.tx
 create mode 100644 data/transactions/mvc/202/202058/2ed7a1f31ab68b8cf4589936acd7f153a41b5ed3311fd899b9a3dce72502e39b.meta.json
 create mode 100644 data/transactions/mvc/202/202058/2ed7a1f31ab68b8cf4589936acd7f153a41b5ed3311fd899b9a3dce72502e39b.tx
 create mode 100644 data/transactions/mvc/202/202058/301188971c58e7413e19418cc8d913df14d59391c54a8a498e55d4363a3faef5.meta.json
 create mode 100644 data/transactions/mvc/202/202058/301188971c58e7413e19418cc8d913df14d59391c54a8a498e55d4363a3faef5.tx
 create mode 100644 data/transactions/mvc/202/202058/3402506b0b2b7b9033acaf81204738b13435996f65e3bf03f1b0738fef3acb99.meta.json
 create mode 100644 data/transactions/mvc/202/202058/3402506b0b2b7b9033acaf81204738b13435996f65e3bf03f1b0738fef3acb99.tx
 create mode 100644 data/transactions/mvc/202/202058/3910fc6605526e1c55f8aa626c6a4f59fd416356780169649d3cc51308662002.meta.json
 create mode 100644 data/transactions/mvc/202/202058/3910fc6605526e1c55f8aa626c6a4f59fd416356780169649d3cc51308662002.tx
 create mode 100644 data/transactions/mvc/202/202058/392e391228704557236a711a78dc547fbc4a3b68ffb9cfbf7055e52d1915210f.meta.json
 create mode 100644 data/transactions/mvc/202/202058/392e391228704557236a711a78dc547fbc4a3b68ffb9cfbf7055e52d1915210f.tx
 create mode 100644 data/transactions/mvc/202/202058/39d9bcc5fedf976abfc6c11a3bcb2192da1affa33758a6c25c42373a7d2dea8e.meta.json
 create mode 100644 data/transactions/mvc/202/202058/39d9bcc5fedf976abfc6c11a3bcb2192da1affa33758a6c25c42373a7d2dea8e.tx
 create mode 100644 data/transactions/mvc/202/202058/3bf6afdba422dd2782017d8b8046d6fa3eadae2833671e2acf08e5beb27b787f.meta.json
 create mode 100644 data/transactions/mvc/202/202058/3bf6afdba422dd2782017d8b8046d6fa3eadae2833671e2acf08e5beb27b787f.tx
 create mode 100644 data/transactions/mvc/202/202058/3e2b6f2a4b645619bc47359bb537f249cb083748fd5a2f235444b1a872ad27c8.meta.json
 create mode 100644 data/transactions/mvc/202/202058/3e2b6f2a4b645619bc47359bb537f249cb083748fd5a2f235444b1a872ad27c8.tx
 create mode 100644 data/transactions/mvc/202/202058/3e76e2f0b75d103dc5a1ed1720f2cf354771d6a7444820619db0e5effd5e0178.meta.json
 create mode 100644 data/transactions/mvc/202/202058/3e76e2f0b75d103dc5a1ed1720f2cf354771d6a7444820619db0e5effd5e0178.tx
 create mode 100644 data/transactions/mvc/202/202058/3efde0bcb145424f6b01ed0960ad3438a6f0e26eab6bc2a0a63be0819b7a6e79.meta.json
 create mode 100644 data/transactions/mvc/202/202058/3efde0bcb145424f6b01ed0960ad3438a6f0e26eab6bc2a0a63be0819b7a6e79.tx
 create mode 100644 data/transactions/mvc/202/202058/3f4523f5922a05cd5d24727f2c753f35fd9f5b69df61bbac852461f14b84aba8.meta.json
 create mode 100644 data/transactions/mvc/202/202058/3f4523f5922a05cd5d24727f2c753f35fd9f5b69df61bbac852461f14b84aba8.tx
 create mode 100644 data/transactions/mvc/202/202058/45d93b493285ad7b4dfb55ca526f9fe4f3fa46958bd488ae29c1de2582d688b2.meta.json
 create mode 100644 data/transactions/mvc/202/202058/45d93b493285ad7b4dfb55ca526f9fe4f3fa46958bd488ae29c1de2582d688b2.tx
 create mode 100644 data/transactions/mvc/202/202058/46dd7173a8868c7c6dd0f31b74b5e7a6e3a6160d2833646767450be0df34f064.meta.json
 create mode 100644 data/transactions/mvc/202/202058/46dd7173a8868c7c6dd0f31b74b5e7a6e3a6160d2833646767450be0df34f064.tx
 create mode 100644 data/transactions/mvc/202/202058/47c5781ee70b52b9a4550cc27b6f61931bc1b06847420421b24698d2482374bc.meta.json
 create mode 100644 data/transactions/mvc/202/202058/47c5781ee70b52b9a4550cc27b6f61931bc1b06847420421b24698d2482374bc.tx
 create mode 100644 data/transactions/mvc/202/202058/482e6e8e2a658d59a972d9a991ff7c44410011ce77452f0f5d893128301e0c33.meta.json
 create mode 100644 data/transactions/mvc/202/202058/482e6e8e2a658d59a972d9a991ff7c44410011ce77452f0f5d893128301e0c33.tx
 create mode 100644 data/transactions/mvc/202/202058/4dde6ab9ebd601d58bf006b4a1733e6bb6c4ba455ee7d8fa7e34c9999b9a8ef4.meta.json
 create mode 100644 data/transactions/mvc/202/202058/4dde6ab9ebd601d58bf006b4a1733e6bb6c4ba455ee7d8fa7e34c9999b9a8ef4.tx
 create mode 100644 data/transactions/mvc/202/202058/4eda48f76bc00de727bd9951a210c68d9d22ba47a2a3f9774dfe1ebe88a30b7d.meta.json
 create mode 100644 data/transactions/mvc/202/202058/4eda48f76bc00de727bd9951a210c68d9d22ba47a2a3f9774dfe1ebe88a30b7d.tx
 create mode 100644 data/transactions/mvc/202/202058/51eb8ec0453f293c121abf3a8d9d51bcaecc4045fb086888362b20ca0d2eafc8.meta.json
 create mode 100644 data/transactions/mvc/202/202058/51eb8ec0453f293c121abf3a8d9d51bcaecc4045fb086888362b20ca0d2eafc8.tx
 create mode 100644 data/transactions/mvc/202/202058/58ce93e0fbbdb8d02e94fade6d1985fe0b489c3d104f31c3ba8d03747b0de7ca.meta.json
 create mode 100644 data/transactions/mvc/202/202058/58ce93e0fbbdb8d02e94fade6d1985fe0b489c3d104f31c3ba8d03747b0de7ca.tx
 create mode 100644 data/transactions/mvc/202/202058/5a40808a73a120b618ce0349eacbe4a44f5acc2fe29c2f44ee97a96e05b6b7a9.meta.json
 create mode 100644 data/transactions/mvc/202/202058/5a40808a73a120b618ce0349eacbe4a44f5acc2fe29c2f44ee97a96e05b6b7a9.tx
 create mode 100644 data/transactions/mvc/202/202058/6419f749f1c16a050cb32202b8dfd35b6d39a55db16b762d2bd71d63861adb38.meta.json
 create mode 100644 data/transactions/mvc/202/202058/6419f749f1c16a050cb32202b8dfd35b6d39a55db16b762d2bd71d63861adb38.tx
 create mode 100644 data/transactions/mvc/202/202058/664211b4e084cdbdacf7f73797df5cccfbc21c6cd13cabf16b26d65fbfb13c4e.meta.json
 create mode 100644 data/transactions/mvc/202/202058/664211b4e084cdbdacf7f73797df5cccfbc21c6cd13cabf16b26d65fbfb13c4e.tx
 create mode 100644 data/transactions/mvc/202/202058/67f9cc37a3c2cbc85260517f33f8ff66e928642409e303cfd035450d134c2f82.meta.json
 create mode 100644 data/transactions/mvc/202/202058/67f9cc37a3c2cbc85260517f33f8ff66e928642409e303cfd035450d134c2f82.tx
 create mode 100644 data/transactions/mvc/202/202058/6a8a56a94d2880cb2721c1c53d103ca648bdc6ab471a1f9a2f61481e8e793502.meta.json
 create mode 100644 data/transactions/mvc/202/202058/6a8a56a94d2880cb2721c1c53d103ca648bdc6ab471a1f9a2f61481e8e793502.tx
 create mode 100644 data/transactions/mvc/202/202058/6b17e8ed197c03e5157798bd68bf3928a8392d1202567cd371cf957cd871daa1.meta.json
 create mode 100644 data/transactions/mvc/202/202058/6b17e8ed197c03e5157798bd68bf3928a8392d1202567cd371cf957cd871daa1.tx
 create mode 100644 data/transactions/mvc/202/202058/6b3ec32c3492b196a3a2def1170303b0b34c87a487d5332139b12fcb61c247c5.meta.json
 create mode 100644 data/transactions/mvc/202/202058/6b3ec32c3492b196a3a2def1170303b0b34c87a487d5332139b12fcb61c247c5.tx
 create mode 100644 data/transactions/mvc/202/202058/739e621835c6df847a1332f63dbb25a17337045315944d30f0c983f5effb4b93.meta.json
 create mode 100644 data/transactions/mvc/202/202058/739e621835c6df847a1332f63dbb25a17337045315944d30f0c983f5effb4b93.tx
 create mode 100644 data/transactions/mvc/202/202058/74e9231c28ed282b944b9f894f5a79c2716fd7561ba150aa37795271ea74cf81.meta.json
 create mode 100644 data/transactions/mvc/202/202058/74e9231c28ed282b944b9f894f5a79c2716fd7561ba150aa37795271ea74cf81.tx
 create mode 100644 data/transactions/mvc/202/202058/75c45baf9b59db5fb16741226f81979143ecd8cd98c87bee4d873a29a9bb2b7a.meta.json
 create mode 100644 data/transactions/mvc/202/202058/75c45baf9b59db5fb16741226f81979143ecd8cd98c87bee4d873a29a9bb2b7a.tx
 create mode 100644 data/transactions/mvc/202/202058/7970534ba7c1cceeeea1c5ba55792083a723426a6f643d5c2326ceba6ddbe093.meta.json
 create mode 100644 data/transactions/mvc/202/202058/7970534ba7c1cceeeea1c5ba55792083a723426a6f643d5c2326ceba6ddbe093.tx
 create mode 100644 data/transactions/mvc/202/202058/7c2ebe18d11d9a263ca40ce46a4d1d430a854a27e29e5beb3e48ec005338bf1b.meta.json
 create mode 100644 data/transactions/mvc/202/202058/7c2ebe18d11d9a263ca40ce46a4d1d430a854a27e29e5beb3e48ec005338bf1b.tx
 create mode 100644 data/transactions/mvc/202/202058/8187d20be5d499476dd9213c39ee55a97e149fc5b43e40d6610b6bedee249e53.meta.json
 create mode 100644 data/transactions/mvc/202/202058/8187d20be5d499476dd9213c39ee55a97e149fc5b43e40d6610b6bedee249e53.tx
 create mode 100644 data/transactions/mvc/202/202058/86921479d67e5751cab3c80b539a4b354a73ef7e0dce237a83de72bc43bc012c.meta.json
 create mode 100644 data/transactions/mvc/202/202058/86921479d67e5751cab3c80b539a4b354a73ef7e0dce237a83de72bc43bc012c.tx
 create mode 100644 data/transactions/mvc/202/202058/8a6ecaae43e964f8ec137e4d653550ab1bcfa42eb04bc04c2d09548a53072efc.meta.json
 create mode 100644 data/transactions/mvc/202/202058/8a6ecaae43e964f8ec137e4d653550ab1bcfa42eb04bc04c2d09548a53072efc.tx
 create mode 100644 data/transactions/mvc/202/202058/8b23059c78d0d98c66ce3d3332157e22b5d839a0575cba583d795f7eaea68b7a.meta.json
 create mode 100644 data/transactions/mvc/202/202058/8b23059c78d0d98c66ce3d3332157e22b5d839a0575cba583d795f7eaea68b7a.tx
 create mode 100644 data/transactions/mvc/202/202058/952c342161f98d094c5656b646916e8aea8f944f237fadfd402f4b6733e7d780.meta.json
 create mode 100644 data/transactions/mvc/202/202058/952c342161f98d094c5656b646916e8aea8f944f237fadfd402f4b6733e7d780.tx
 create mode 100644 data/transactions/mvc/202/202058/959fb0c0d87d1e15afbdae08cf09c30e5804a18580f3ed5012a5e34ff7521349.meta.json
 create mode 100644 data/transactions/mvc/202/202058/959fb0c0d87d1e15afbdae08cf09c30e5804a18580f3ed5012a5e34ff7521349.tx
 create mode 100644 data/transactions/mvc/202/202058/96f3f0c838ae0a86617ce3157f4a6b9f26fb3c780fc33756d6f3e71f7870d360.meta.json
 create mode 100644 data/transactions/mvc/202/202058/96f3f0c838ae0a86617ce3157f4a6b9f26fb3c780fc33756d6f3e71f7870d360.tx
 create mode 100644 data/transactions/mvc/202/202058/978eeaf719130ae7d4e2e1b01556b816da204eb80869e987a2ddc33dc3184110.meta.json
 create mode 100644 data/transactions/mvc/202/202058/978eeaf719130ae7d4e2e1b01556b816da204eb80869e987a2ddc33dc3184110.tx
 create mode 100644 data/transactions/mvc/202/202058/984b6d97786017de8115e46ea3c47bbfa6701dca21b65b743bd183eedbe22e2c.meta.json
 create mode 100644 data/transactions/mvc/202/202058/984b6d97786017de8115e46ea3c47bbfa6701dca21b65b743bd183eedbe22e2c.tx
 create mode 100644 data/transactions/mvc/202/202058/9874035dd9a065c0d89068f843a4a0a5433fd69e9a50cebd9f001a81736f20ed.meta.json
 create mode 100644 data/transactions/mvc/202/202058/9874035dd9a065c0d89068f843a4a0a5433fd69e9a50cebd9f001a81736f20ed.tx
 create mode 100644 data/transactions/mvc/202/202058/99fa5b62fbff91e4b68edf37b81d65f0050a802f0ecbe1eb84f585e809dedbd5.meta.json
 create mode 100644 data/transactions/mvc/202/202058/99fa5b62fbff91e4b68edf37b81d65f0050a802f0ecbe1eb84f585e809dedbd5.tx
 create mode 100644 data/transactions/mvc/202/202058/9af0f9a2611ac00ce0019f1df92af9707518dfe8435adf791a225f07aaccd89f.meta.json
 create mode 100644 data/transactions/mvc/202/202058/9af0f9a2611ac00ce0019f1df92af9707518dfe8435adf791a225f07aaccd89f.tx
 create mode 100644 data/transactions/mvc/202/202058/9ebfa4cf0e57e6699bebb6df7f2bf0a638f0ddea5f7fdf44fcebff94aaa3c1e8.meta.json
 create mode 100644 data/transactions/mvc/202/202058/9ebfa4cf0e57e6699bebb6df7f2bf0a638f0ddea5f7fdf44fcebff94aaa3c1e8.tx
 create mode 100644 data/transactions/mvc/202/202058/9eda11ca7505177d157ff0772e9163e5b48e636b4a2d35c6126c50cdae9d3507.meta.json
 create mode 100644 data/transactions/mvc/202/202058/9eda11ca7505177d157ff0772e9163e5b48e636b4a2d35c6126c50cdae9d3507.tx
 create mode 100644 data/transactions/mvc/202/202058/9ef18138a53e3eadff22e3836a4dcd60ba7650c149e0a87301f7be6f63315c00.meta.json
 create mode 100644 data/transactions/mvc/202/202058/9ef18138a53e3eadff22e3836a4dcd60ba7650c149e0a87301f7be6f63315c00.tx
 create mode 100644 data/transactions/mvc/202/202058/9efad89ffd1041dc7d73a39a36ac666696c8ce8eee491d2b245320574a738ebe.meta.json
 create mode 100644 data/transactions/mvc/202/202058/9efad89ffd1041dc7d73a39a36ac666696c8ce8eee491d2b245320574a738ebe.tx
 create mode 100644 data/transactions/mvc/202/202058/a1f06038dede418dfcb9aa1696405637c9a51da532bf20840eca94e0b84803c3.meta.json
 create mode 100644 data/transactions/mvc/202/202058/a1f06038dede418dfcb9aa1696405637c9a51da532bf20840eca94e0b84803c3.tx
 create mode 100644 data/transactions/mvc/202/202058/a7e7c57e19b089e95d66baaa19cfc509a81d82e3d96c5dc1d16a1d2b3d2ec2a8.meta.json
 create mode 100644 data/transactions/mvc/202/202058/a7e7c57e19b089e95d66baaa19cfc509a81d82e3d96c5dc1d16a1d2b3d2ec2a8.tx
 create mode 100644 data/transactions/mvc/202/202058/a8d54be113808db7765b6e9123979c11fe350cfb85ea6e204fff43520d8b4459.meta.json
 create mode 100644 data/transactions/mvc/202/202058/a8d54be113808db7765b6e9123979c11fe350cfb85ea6e204fff43520d8b4459.tx
 create mode 100644 data/transactions/mvc/202/202058/ab609fcd36649861124112e9754a79bd9e7728859e2787b4d2d20abac1dd26ac.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ab609fcd36649861124112e9754a79bd9e7728859e2787b4d2d20abac1dd26ac.tx
 create mode 100644 data/transactions/mvc/202/202058/abaa25d935516c912a8db3dd5702e95420187cd1f1d74d447768c23ecb850199.meta.json
 create mode 100644 data/transactions/mvc/202/202058/abaa25d935516c912a8db3dd5702e95420187cd1f1d74d447768c23ecb850199.tx
 create mode 100644 data/transactions/mvc/202/202058/abb251721572abc814b4d8e5df618b9e1ec735c5eca2bdab9bbe129888c01986.meta.json
 create mode 100644 data/transactions/mvc/202/202058/abb251721572abc814b4d8e5df618b9e1ec735c5eca2bdab9bbe129888c01986.tx
 create mode 100644 data/transactions/mvc/202/202058/abf85028e6aab5566b1b4e0b70004fec19dc69f8e943477df402865febbe3224.meta.json
 create mode 100644 data/transactions/mvc/202/202058/abf85028e6aab5566b1b4e0b70004fec19dc69f8e943477df402865febbe3224.tx
 create mode 100644 data/transactions/mvc/202/202058/ac04cec5d6c2801c6a9b31c3663f5a81a6d9ebb46c8bc9d353d4f84482045608.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ac04cec5d6c2801c6a9b31c3663f5a81a6d9ebb46c8bc9d353d4f84482045608.tx
 create mode 100644 data/transactions/mvc/202/202058/afbfc5a89035a9e2d113f829ce72d10e1e93b8d45db48e2facd5cf48d3bbbae6.meta.json
 create mode 100644 data/transactions/mvc/202/202058/afbfc5a89035a9e2d113f829ce72d10e1e93b8d45db48e2facd5cf48d3bbbae6.tx
 create mode 100644 data/transactions/mvc/202/202058/b09c20487f67bc764a797ee0089fe0bed13962041297b64d042f8caf58c456d1.meta.json
 create mode 100644 data/transactions/mvc/202/202058/b09c20487f67bc764a797ee0089fe0bed13962041297b64d042f8caf58c456d1.tx
 create mode 100644 data/transactions/mvc/202/202058/b1260dcc1a382207ebfbd32e9e236fc2dfe882ca25bde7390f5880cc3134738b.meta.json
 create mode 100644 data/transactions/mvc/202/202058/b1260dcc1a382207ebfbd32e9e236fc2dfe882ca25bde7390f5880cc3134738b.tx
 create mode 100644 data/transactions/mvc/202/202058/b68ad93f1fd278cd10cf11a00a0a26008f38c31d96537388fe573cb459e29f98.meta.json
 create mode 100644 data/transactions/mvc/202/202058/b68ad93f1fd278cd10cf11a00a0a26008f38c31d96537388fe573cb459e29f98.tx
 create mode 100644 data/transactions/mvc/202/202058/b690076714c2c616184f00faf48d63976e6e0fb18ee42f80ef9a68f20f318c9c.meta.json
 create mode 100644 data/transactions/mvc/202/202058/b690076714c2c616184f00faf48d63976e6e0fb18ee42f80ef9a68f20f318c9c.tx
 create mode 100644 data/transactions/mvc/202/202058/b7b850d00fcac5fcaf17abbde7bae9ba913fdabfea1129e6bf8c16d762d43c4e.meta.json
 create mode 100644 data/transactions/mvc/202/202058/b7b850d00fcac5fcaf17abbde7bae9ba913fdabfea1129e6bf8c16d762d43c4e.tx
 create mode 100644 data/transactions/mvc/202/202058/bc343e2f016bfdbf07cba579ced8d79d9e8f621cdf9d6d58f474a2746b90c9a5.meta.json
 create mode 100644 data/transactions/mvc/202/202058/bc343e2f016bfdbf07cba579ced8d79d9e8f621cdf9d6d58f474a2746b90c9a5.tx
 create mode 100644 data/transactions/mvc/202/202058/bd94148361b371b71c4a5049e470f6d7bf6992bf20d6fe1134f11bad0ad749e0.meta.json
 create mode 100644 data/transactions/mvc/202/202058/bd94148361b371b71c4a5049e470f6d7bf6992bf20d6fe1134f11bad0ad749e0.tx
 create mode 100644 data/transactions/mvc/202/202058/block.json
 create mode 100644 data/transactions/mvc/202/202058/c025f08c5b78ee093ac6341d1da68434c6b7f97d9d69eb9927f596ba5a3f8837.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c025f08c5b78ee093ac6341d1da68434c6b7f97d9d69eb9927f596ba5a3f8837.tx
 create mode 100644 data/transactions/mvc/202/202058/c15102544180cd7d47aa429f58edf979fd5ee671ece1b2be16b07a9c0d1dbdad.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c15102544180cd7d47aa429f58edf979fd5ee671ece1b2be16b07a9c0d1dbdad.tx
 create mode 100644 data/transactions/mvc/202/202058/c563acb4a19858d392923c845ce3b5be71d3b4ba606247882db98a29677c39eb.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c563acb4a19858d392923c845ce3b5be71d3b4ba606247882db98a29677c39eb.tx
 create mode 100644 data/transactions/mvc/202/202058/c6329fecbf54e066842c07f303de4290aff5be111eca357cd0d86b4e2dda3d09.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c6329fecbf54e066842c07f303de4290aff5be111eca357cd0d86b4e2dda3d09.tx
 create mode 100644 data/transactions/mvc/202/202058/c6be158e975d55d303c85b8cd45e03205b7342326b1feadbbab021510cd3f4ed.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c6be158e975d55d303c85b8cd45e03205b7342326b1feadbbab021510cd3f4ed.tx
 create mode 100644 data/transactions/mvc/202/202058/d37ece73503bab0bba0bf6045086cea6a9baa90faef0869c6a85efc459d7f77d.meta.json
 create mode 100644 data/transactions/mvc/202/202058/d37ece73503bab0bba0bf6045086cea6a9baa90faef0869c6a85efc459d7f77d.tx
 create mode 100644 data/transactions/mvc/202/202058/d4be987399813db89c283ae56e898d0b133c707b455f018632196401e994fafb.meta.json
 create mode 100644 data/transactions/mvc/202/202058/d4be987399813db89c283ae56e898d0b133c707b455f018632196401e994fafb.tx
 create mode 100644 data/transactions/mvc/202/202058/d67ea9e72204eac515bb063f1f650761b9d7ab8b62b852f8bf2431c1dac947a3.meta.json
 create mode 100644 data/transactions/mvc/202/202058/d67ea9e72204eac515bb063f1f650761b9d7ab8b62b852f8bf2431c1dac947a3.tx
 create mode 100644 data/transactions/mvc/202/202058/db693271887795ff6c63b4b3b1d5fb9d2910f007a1039654144d25939ca6e065.meta.json
 create mode 100644 data/transactions/mvc/202/202058/db693271887795ff6c63b4b3b1d5fb9d2910f007a1039654144d25939ca6e065.tx
 create mode 100644 data/transactions/mvc/202/202058/dcd03b2004576b275c316af390bc2641b2012b3d7709fe6ae157dbc652203fea.meta.json
 create mode 100644 data/transactions/mvc/202/202058/dcd03b2004576b275c316af390bc2641b2012b3d7709fe6ae157dbc652203fea.tx
 create mode 100644 data/transactions/mvc/202/202058/deb4486aa91f0155bf30f09d0c83fe9365438362a5d79e9fdb64f11aae408477.meta.json
 create mode 100644 data/transactions/mvc/202/202058/deb4486aa91f0155bf30f09d0c83fe9365438362a5d79e9fdb64f11aae408477.tx
 create mode 100644 data/transactions/mvc/202/202058/e0e41c71d94251b19b4845109f7e537a1de049331bb1f3473affadd216a40d15.meta.json
 create mode 100644 data/transactions/mvc/202/202058/e0e41c71d94251b19b4845109f7e537a1de049331bb1f3473affadd216a40d15.tx
 create mode 100644 data/transactions/mvc/202/202058/e249d547e1261682bfd3039f9cfde4b33baca233d30d22164d8746b7678032ee.meta.json
 create mode 100644 data/transactions/mvc/202/202058/e249d547e1261682bfd3039f9cfde4b33baca233d30d22164d8746b7678032ee.tx
 create mode 100644 data/transactions/mvc/202/202058/e373bf5cb4852a524ac3160fcc97f8818e89734766bf2237c66c9b6283f0241d.meta.json
 create mode 100644 data/transactions/mvc/202/202058/e373bf5cb4852a524ac3160fcc97f8818e89734766bf2237c66c9b6283f0241d.tx
 create mode 100644 data/transactions/mvc/202/202058/e492159d14fef904651df1eeca87b60339c687e04f305f749913ff227e8bbfdd.meta.json
 create mode 100644 data/transactions/mvc/202/202058/e492159d14fef904651df1eeca87b60339c687e04f305f749913ff227e8bbfdd.tx
 create mode 100644 data/transactions/mvc/202/202058/e4e34de6aa1b28b2c82a467b58ec42a83d87ab52f5ade326340d982272566f09.meta.json
 create mode 100644 data/transactions/mvc/202/202058/e4e34de6aa1b28b2c82a467b58ec42a83d87ab52f5ade326340d982272566f09.tx
 create mode 100644 data/transactions/mvc/202/202058/eeb71b4b8923556b33c9d6c4f3a2d2bdbcf3d9493669d0b61fc3ecec8dffaf7d.meta.json
 create mode 100644 data/transactions/mvc/202/202058/eeb71b4b8923556b33c9d6c4f3a2d2bdbcf3d9493669d0b61fc3ecec8dffaf7d.tx
 create mode 100644 data/transactions/mvc/202/202058/f2eefaa855955970ac7123e4273434521742f4935ba4bbedb603a678384acbc7.meta.json
 create mode 100644 data/transactions/mvc/202/202058/f2eefaa855955970ac7123e4273434521742f4935ba4bbedb603a678384acbc7.tx
 create mode 100644 data/transactions/mvc/202/202058/f375b4a1d7691cd7b9b7e18182730fc4bdb8b3d050405b6d7a8766cd929eaec4.meta.json
 create mode 100644 data/transactions/mvc/202/202058/f375b4a1d7691cd7b9b7e18182730fc4bdb8b3d050405b6d7a8766cd929eaec4.tx
 create mode 100644 data/transactions/mvc/202/202058/f69040c874e320d364601d394d0c3560dd0ccfd32e8f62f84362331971406f9a.meta.json
 create mode 100644 data/transactions/mvc/202/202058/f69040c874e320d364601d394d0c3560dd0ccfd32e8f62f84362331971406f9a.tx
 create mode 100644 data/transactions/mvc/202/202058/fd11e74a4d0cabb4fee241225343c9007c0c1c01d2a6aa1ab91aae1efff5da0a.meta.json
 create mode 100644 data/transactions/mvc/202/202058/fd11e74a4d0cabb4fee241225343c9007c0c1c01d2a6aa1ab91aae1efff5da0a.tx
Enumerating objects: 229, done.
Counting objects:   0% (1/229)Counting objects:   1% (3/229)Counting objects:   2% (5/229)Counting objects:   3% (7/229)Counting objects:   4% (10/229)Counting objects:   5% (12/229)Counting objects:   6% (14/229)Counting objects:   7% (17/229)Counting objects:   8% (19/229)Counting objects:   9% (21/229)Counting objects:  10% (23/229)Counting objects:  11% (26/229)Counting objects:  12% (28/229)Counting objects:  13% (30/229)Counting objects:  14% (33/229)Counting objects:  15% (35/229)Counting objects:  16% (37/229)Counting objects:  17% (39/229)Counting objects:  18% (42/229)Counting objects:  19% (44/229)Counting objects:  20% (46/229)Counting objects:  21% (49/229)Counting objects:  22% (51/229)Counting objects:  23% (53/229)Counting objects:  24% (55/229)Counting objects:  25% (58/229)Counting objects:  26% (60/229)Counting objects:  27% (62/229)Counting objects:  28% (65/229)Counting objects:  29% (67/229)Counting objects:  30% (69/229)Counting objects:  31% (71/229)Counting objects:  32% (74/229)Counting objects:  33% (76/229)Counting objects:  34% (78/229)Counting objects:  35% (81/229)Counting objects:  36% (83/229)Counting objects:  37% (85/229)Counting objects:  38% (88/229)Counting objects:  39% (90/229)Counting objects:  40% (92/229)Counting objects:  41% (94/229)Counting objects:  42% (97/229)Counting objects:  43% (99/229)Counting objects:  44% (101/229)Counting objects:  45% (104/229)Counting objects:  46% (106/229)Counting objects:  47% (108/229)Counting objects:  48% (110/229)Counting objects:  49% (113/229)Counting objects:  50% (115/229)Counting objects:  51% (117/229)Counting objects:  52% (120/229)Counting objects:  53% (122/229)Counting objects:  54% (124/229)Counting objects:  55% (126/229)Counting objects:  56% (129/229)Counting objects:  57% (131/229)Counting objects:  58% (133/229)Counting objects:  59% (136/229)Counting objects:  60% (138/229)Counting objects:  61% (140/229)Counting objects:  62% (142/229)Counting objects:  63% (145/229)Counting objects:  64% (147/229)Counting objects:  65% (149/229)Counting objects:  66% (152/229)Counting objects:  67% (154/229)Counting objects:  68% (156/229)Counting objects:  69% (159/229)Counting objects:  70% (161/229)Counting objects:  71% (163/229)Counting objects:  72% (165/229)Counting objects:  73% (168/229)Counting objects:  74% (170/229)Counting objects:  75% (172/229)Counting objects:  76% (175/229)Counting objects:  77% (177/229)Counting objects:  78% (179/229)Counting objects:  79% (181/229)Counting objects:  80% (184/229)Counting objects:  81% (186/229)Counting objects:  82% (188/229)Counting objects:  83% (191/229)Counting objects:  84% (193/229)Counting objects:  85% (195/229)Counting objects:  86% (197/229)Counting objects:  87% (200/229)Counting objects:  88% (202/229)Counting objects:  89% (204/229)Counting objects:  90% (207/229)Counting objects:  91% (209/229)Counting objects:  92% (211/229)Counting objects:  93% (213/229)Counting objects:  94% (216/229)Counting objects:  95% (218/229)Counting objects:  96% (220/229)Counting objects:  97% (223/229)Counting objects:  98% (225/229)Counting objects:  99% (227/229)Counting objects: 100% (229/229)Counting objects: 100% (229/229), done.
Delta compression using up to 2 threads
Compressing objects:   0% (1/217)Compressing objects:   1% (3/217)Compressing objects:   2% (5/217)Compressing objects:   3% (7/217)Compressing objects:   4% (9/217)Compressing objects:   5% (11/217)Compressing objects:   6% (14/217)Compressing objects:   7% (16/217)Compressing objects:   8% (18/217)Compressing objects:   9% (20/217)Compressing objects:  10% (22/217)Compressing objects:  11% (24/217)Compressing objects:  12% (27/217)Compressing objects:  13% (29/217)Compressing objects:  14% (31/217)Compressing objects:  15% (33/217)Compressing objects:  16% (35/217)Compressing objects:  17% (37/217)Compressing objects:  18% (40/217)Compressing objects:  19% (42/217)Compressing objects:  20% (44/217)Compressing objects:  21% (46/217)Compressing objects:  22% (48/217)Compressing objects:  23% (50/217)Compressing objects:  24% (53/217)Compressing objects:  25% (55/217)Compressing objects:  26% (57/217)Compressing objects:  27% (59/217)Compressing objects:  28% (61/217)Compressing objects:  29% (63/217)Compressing objects:  30% (66/217)Compressing objects:  31% (68/217)Compressing objects:  32% (70/217)Compressing objects:  33% (72/217)Compressing objects:  34% (74/217)Compressing objects:  35% (76/217)Compressing objects:  36% (79/217)Compressing objects:  37% (81/217)Compressing objects:  38% (83/217)Compressing objects:  39% (85/217)Compressing objects:  40% (87/217)Compressing objects:  41% (89/217)Compressing objects:  42% (92/217)Compressing objects:  43% (94/217)Compressing objects:  44% (96/217)Compressing objects:  45% (98/217)Compressing objects:  46% (100/217)Compressing objects:  47% (102/217)Compressing objects:  48% (105/217)Compressing objects:  49% (107/217)Compressing objects:  50% (109/217)Compressing objects:  51% (111/217)Compressing objects:  52% (113/217)Compressing objects:  53% (116/217)Compressing objects:  54% (118/217)Compressing objects:  55% (120/217)Compressing objects:  56% (122/217)Compressing objects:  57% (124/217)Compressing objects:  58% (126/217)Compressing objects:  59% (129/217)Compressing objects:  60% (131/217)Compressing objects:  61% (133/217)Compressing objects:  62% (135/217)Compressing objects:  63% (137/217)Compressing objects:  64% (139/217)Compressing objects:  65% (142/217)Compressing objects:  66% (144/217)Compressing objects:  67% (146/217)Compressing objects:  68% (148/217)Compressing objects:  69% (150/217)Compressing objects:  70% (152/217)Compressing objects:  71% (155/217)Compressing objects:  72% (157/217)Compressing objects:  73% (159/217)Compressing objects:  74% (161/217)Compressing objects:  75% (163/217)Compressing objects:  76% (165/217)Compressing objects:  77% (168/217)Compressing objects:  78% (170/217)Compressing objects:  79% (172/217)Compressing objects:  80% (174/217)Compressing objects:  81% (176/217)Compressing objects:  82% (178/217)Compressing objects:  83% (181/217)Compressing objects:  84% (183/217)Compressing objects:  85% (185/217)Compressing objects:  86% (187/217)Compressing objects:  87% (189/217)Compressing objects:  88% (191/217)Compressing objects:  89% (194/217)Compressing objects:  90% (196/217)Compressing objects:  91% (198/217)Compressing objects:  92% (200/217)Compressing objects:  93% (202/217)Compressing objects:  94% (204/217)Compressing objects:  95% (207/217)Compressing objects:  96% (209/217)Compressing objects:  97% (211/217)Compressing objects:  98% (213/217)Compressing objects:  99% (215/217)Compressing objects: 100% (217/217)Compressing objects: 100% (217/217), done.
Writing objects:   0% (1/217)Writing objects:   1% (3/217)Writing objects:   2% (5/217)Writing objects:   3% (7/217)Writing objects:   4% (9/217)Writing objects:   5% (11/217)Writing objects:   6% (14/217)Writing objects:   7% (16/217)Writing objects:   8% (18/217)Writing objects:   9% (21/217)Writing objects:  10% (22/217)Writing objects:  11% (25/217)Writing objects:  12% (27/217)Writing objects:  13% (30/217)Writing objects:  14% (31/217)Writing objects:  15% (33/217)Writing objects:  16% (35/217)Writing objects:  17% (37/217)Writing objects:  18% (40/217)Writing objects:  19% (42/217)Writing objects:  20% (44/217)Writing objects:  21% (47/217)Writing objects:  22% (49/217)Writing objects:  23% (50/217)Writing objects:  24% (53/217)Writing objects:  25% (55/217)Writing objects:  26% (57/217)Writing objects:  27% (59/217)Writing objects:  28% (61/217)Writing objects:  29% (65/217)Writing objects:  30% (66/217)Writing objects:  31% (68/217)Writing objects:  32% (70/217)Writing objects:  33% (72/217)Writing objects:  34% (74/217)Writing objects:  35% (76/217)Writing objects:  36% (79/217)Writing objects:  37% (81/217)Writing objects:  38% (83/217)Writing objects:  39% (85/217)Writing objects:  40% (87/217)Writing objects:  41% (89/217)Writing objects:  42% (92/217)Writing objects:  43% (94/217)Writing objects:  44% (96/217)Writing objects:  45% (98/217)Writing objects:  46% (100/217)Writing objects:  47% (102/217)Writing objects:  48% (105/217)Writing objects:  49% (107/217)Writing objects:  50% (109/217)Writing objects:  51% (111/217)Writing objects:  52% (113/217)Writing objects:  53% (116/217)Writing objects:  54% (118/217)Writing objects:  56% (122/217)Writing objects:  57% (124/217)Writing objects:  58% (126/217)Writing objects:  59% (129/217)Writing objects:  60% (131/217)Writing objects:  61% (133/217)Writing objects:  62% (135/217)Writing objects:  63% (137/217)Writing objects:  64% (139/217)Writing objects:  65% (142/217)Writing objects:  66% (144/217)Writing objects:  67% (146/217)Writing objects:  68% (148/217)Writing objects:  69% (150/217)Writing objects:  70% (152/217)Writing objects:  71% (155/217)Writing objects:  72% (157/217)Writing objects:  73% (159/217)Writing objects:  74% (161/217)Writing objects:  75% (163/217)Writing objects:  76% (165/217)Writing objects:  77% (168/217)Writing objects:  78% (170/217)Writing objects:  79% (172/217)Writing objects:  80% (174/217)Writing objects:  81% (176/217)Writing objects:  82% (178/217)Writing objects:  83% (181/217)Writing objects:  84% (183/217)Writing objects:  85% (185/217)Writing objects:  86% (187/217)Writing objects:  87% (189/217)Writing objects:  88% (191/217)Writing objects:  89% (194/217)Writing objects:  90% (196/217)Writing objects:  91% (198/217)Writing objects:  92% (200/217)Writing objects:  93% (202/217)Writing objects:  94% (204/217)Writing objects:  95% (207/217)Writing objects:  96% (209/217)Writing objects:  97% (211/217)Writing objects:  98% (213/217)Writing objects:  99% (215/217)Writing objects: 100% (217/217)Writing objects: 100% (217/217), 363.54 KiB | 2.39 MiB/s, done.
Total 217 (delta 111), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/111)[Kremote: Resolving deltas:   1% (2/111)[Kremote: Resolving deltas:   2% (3/111)[Kremote: Resolving deltas:   3% (4/111)[Kremote: Resolving deltas:   4% (5/111)[Kremote: Resolving deltas:   5% (6/111)[Kremote: Resolving deltas:   6% (7/111)[Kremote: Resolving deltas:   7% (8/111)[Kremote: Resolving deltas:   8% (9/111)[Kremote: Resolving deltas:   9% (10/111)[Kremote: Resolving deltas:  10% (12/111)[Kremote: Resolving deltas:  11% (13/111)[Kremote: Resolving deltas:  12% (14/111)[Kremote: Resolving deltas:  13% (15/111)[Kremote: Resolving deltas:  14% (16/111)[Kremote: Resolving deltas:  15% (17/111)[Kremote: Resolving deltas:  16% (18/111)[Kremote: Resolving deltas:  17% (19/111)[Kremote: Resolving deltas:  18% (20/111)[Kremote: Resolving deltas:  19% (22/111)[Kremote: Resolving deltas:  20% (23/111)[Kremote: Resolving deltas:  21% (24/111)[Kremote: Resolving deltas:  22% (25/111)[Kremote: Resolving deltas:  23% (26/111)[Kremote: Resolving deltas:  24% (27/111)[Kremote: Resolving deltas:  25% (28/111)[Kremote: Resolving deltas:  26% (29/111)[Kremote: Resolving deltas:  27% (30/111)[Kremote: Resolving deltas:  28% (32/111)[Kremote: Resolving deltas:  29% (33/111)[Kremote: Resolving deltas:  30% (34/111)[Kremote: Resolving deltas:  31% (35/111)[Kremote: Resolving deltas:  32% (36/111)[Kremote: Resolving deltas:  33% (37/111)[Kremote: Resolving deltas:  34% (38/111)[Kremote: Resolving deltas:  35% (39/111)[Kremote: Resolving deltas:  36% (40/111)[Kremote: Resolving deltas:  37% (42/111)[Kremote: Resolving deltas:  38% (43/111)[Kremote: Resolving deltas:  39% (44/111)[Kremote: Resolving deltas:  40% (45/111)[Kremote: Resolving deltas:  41% (46/111)[Kremote: Resolving deltas:  42% (47/111)[Kremote: Resolving deltas:  43% (48/111)[Kremote: Resolving deltas:  44% (49/111)[Kremote: Resolving deltas:  45% (50/111)[Kremote: Resolving deltas:  46% (52/111)[Kremote: Resolving deltas:  47% (53/111)[Kremote: Resolving deltas:  48% (54/111)[Kremote: Resolving deltas:  49% (55/111)[Kremote: Resolving deltas:  50% (56/111)[Kremote: Resolving deltas:  51% (57/111)[Kremote: Resolving deltas:  52% (58/111)[Kremote: Resolving deltas:  53% (59/111)[Kremote: Resolving deltas:  54% (60/111)[Kremote: Resolving deltas:  55% (62/111)[Kremote: Resolving deltas:  56% (63/111)[Kremote: Resolving deltas:  57% (64/111)[Kremote: Resolving deltas:  58% (65/111)[Kremote: Resolving deltas:  59% (66/111)[Kremote: Resolving deltas:  60% (67/111)[Kremote: Resolving deltas:  61% (68/111)[Kremote: Resolving deltas:  62% (69/111)[Kremote: Resolving deltas:  63% (70/111)[Kremote: Resolving deltas:  64% (72/111)[Kremote: Resolving deltas:  65% (73/111)[Kremote: Resolving deltas:  66% (74/111)[Kremote: Resolving deltas:  67% (75/111)[Kremote: Resolving deltas:  68% (76/111)[Kremote: Resolving deltas:  69% (77/111)[Kremote: Resolving deltas:  70% (78/111)[Kremote: Resolving deltas:  71% (79/111)[Kremote: Resolving deltas:  72% (80/111)[Kremote: Resolving deltas:  73% (82/111)[Kremote: Resolving deltas:  74% (83/111)[Kremote: Resolving deltas:  75% (84/111)[Kremote: Resolving deltas:  76% (85/111)[Kremote: Resolving deltas:  77% (86/111)[Kremote: Resolving deltas:  78% (87/111)[Kremote: Resolving deltas:  79% (88/111)[Kremote: Resolving deltas:  80% (89/111)[Kremote: Resolving deltas:  81% (90/111)[Kremote: Resolving deltas:  82% (92/111)[Kremote: Resolving deltas:  83% (93/111)[Kremote: Resolving deltas:  84% (94/111)[Kremote: Resolving deltas:  85% (95/111)[Kremote: Resolving deltas:  86% (96/111)[Kremote: Resolving deltas:  87% (97/111)[Kremote: Resolving deltas:  88% (98/111)[Kremote: Resolving deltas:  89% (99/111)[Kremote: Resolving deltas:  90% (100/111)[Kremote: Resolving deltas:  91% (102/111)[Kremote: Resolving deltas:  92% (103/111)[Kremote: Resolving deltas:  93% (104/111)[Kremote: Resolving deltas:  94% (105/111)[Kremote: Resolving deltas:  95% (106/111)[Kremote: Resolving deltas:  96% (107/111)[Kremote: Resolving deltas:  97% (108/111)[Kremote: Resolving deltas:  98% (109/111)[Kremote: Resolving deltas:  99% (110/111)[Kremote: Resolving deltas: 100% (111/111)[Kremote: Resolving deltas: 100% (111/111), completed with 10 local objects.[K
To github.com:johnrigler/chisel_2026.git
   498d835c5..ec28e4738  HEAD -> main
Published checkpoint: (202058, 102)
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC scan slice: 2026-12-12T06:49:23+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "startOrdinal": 102,
  "nextOrdinal": 201,
  "enumerated": 281,
  "verified": 99,
  "selected": 99,
  "selectedTxids": [
    "fc6bca29236ebdd6de9f29052cbfe54d6ac7c8c73091afb38af8017ea6a1f32c",
    "473013be5b0bc992c30f91bf8214f01209405fc3f5d4c698c5c74221b6cf66f0",
    "d78c1291af9730754f68a050b10e4b2c59158066897d6955d0c3cdb2163f6010",
    "b3f9d7269f636817a4f6fbfde028f0ede03652407325fa8c5a2b356107170877",
    "efa8932ebd96aab14cf1ab2aae0771474bc9fd8694cbd729c443f076be3768ee",
    "c2ab7c049ac6899ec6c240cfe1622667b05fcee1194b9c6e3fb9a692ef941fde",
    "6b7f2a799ceeaf7e31099914eecc567d86e03e15f02870187a8956b4f6b81b8a",
    "88df58b058ab1e8703250e58f92725840461832e119fba94800c45b00d915566",
    "1f998ea1808c6231f7b6a216aa62b55d5002da046cc943df1429aafdc6bb8290",
    "ce743c5e587aa3eca748765b942d84429648a4c50040ba9e11a5867c40444e69",
    "60685faff981f2700b383914a423bb569178140980809b249cf0159c5c233563",
    "24908f86692cbab387c722aa1b1651080cb5d5b729f9150f8a82bae0a2c9999b",
    "7512bab1e79c4f4ab740619196e57ae7d77bde0b4580c398b250789afe495e0c",
    "54b6c2a782e47f17af68431b1eaf2386718db727c9feb2e7ead3f8b244d10435",
    "ffd003c7287c4fd912612cabd4ef0f03e5ed5482fc649fa8d7cce2629428d867",
    "2e85826a81fcb1e5d12bf8aa373b67d09cff1d4fd1f70628266c52247a438c3e",
    "93d2daaa11e24b253e74d4477db21ed46b32312b120fc7adc294fbacbef47030",
    "0499216cc3e570a1bd3df310b37a1b335de3d41e9b764ee4324d0aadde298391",
    "eb4921f57a62601003654f8114b42fc36b2fe119f5dac9e8a0d3703abc45a096",
    "776c432a4ddcc79a0922fac2737c40058ecaa6f0713ee63a6a50eec736f264a5",
    "72f243e4123b2bad3e6948e5b912ec28aa579ec908d69ce5a16d91ff79b58b2e",
    "d4b7f899c9f1facfc01ccf14046067f49f541362603155754b1fa7b72abc1f5f",
    "af181019799ee945763965f3c903e600900f66c9beeaea7fbab4532af3f575b8",
    "3ee7482b675f2b3f9566bb1faf29a93b295ef9dc0ff6ab9d0980f6c0e92e3ce1",
    "5cc7cd235a942da29fccecd248f174a0235be7e29ee39d38c2abc5e0def3b9b5",
    "c7e10fde36d14e9d615cdcf7439460912acb14de75072b95f5702c713b0fc772",
    "81df6cf6167c224138dbe7a5f53b279acda6e96c5e11256ce6c2635fdb6ee74a",
    "0b5527b529d4dfc20f67deab97e9835303e9608a5ff8c52668179a0f859d6684",
    "78cd43da1580e836286f92f278bf1d5e101d33478d3a7cbe4c955dd86218040c",
    "c250963a95c96c77a08e8bb5e0f84dba2df01c9f198583d1044e1b1844115621",
    "007e5ecdcb399cca1ff9206d89aaa442e49fbb34a4f2227c47ace0a68ff34f44",
    "78a0db93dfee302f46d67b626764a5a298a5e888ffd09cfaf6737e6fbba7985c",
    "9febbf44444a638f124d971f931f62544d8a2821c85ff735b7088867943f71cf",
    "c96fb7f27bf152e5e8ed91c6d56992a123ac59efb90d91eb1ec5c329b39dc593",
    "5ac2879b63e80d692070661100bf2169146839716cf80856dea240048c2eafe9",
    "125344098ce26bb021334365d84208e0d0f4ff847277163ce4313c4bc15c0728",
    "235c3604c08f0648f3d596f62affb86c2f62c8e5dece004384563634f052be89",
    "1ef609905446f8cbfc876c12b434d4f0ab8629ae6d6c2d18baa14583db80ae10",
    "ff1b7464a069983f0e1d2e3a16a42a78574987ba0f370053fb319c03a2add300",
    "e3542027fd3520c6d06d03ef474a544716802f49af406c1493a90c5b69399c5f",
    "b95457148b7279cf1abf6abff510e12ec36b47875ba8c7dcd4cd40a73447d952",
    "64d42610cc3385f8dcebbc3edbc14e197b8ff04904ffa88acf5a0e96b9472c8d",
    "70ec7aaeafea12068af65cc71cd66da4523e952597e87f67b0128b8d951525e3",
    "73aa1f9bc378a0f8cb78f14385db0808ac81138239ec156ab071520ef58f85c3",
    "c7f08b7363504028efbe542cc392587b788c58728ddc8264a6e5f802065fbcc7",
    "908f32a6d5dc7af7ddc2e73fbda95a46529c765da5d07cb04e6bad699983b056",
    "a3d1472f9f1129c07afe857df0882499f19ab2e92b42cd16ef295302cc013aee",
    "5024aad0e72f47fda98f3d9090abc1c35af989be00a2a94b23d2c3db808f1b00",
    "c898987850a523153ab224ad2e3212762ec5c73f861b2663299cdae7713c3c0c",
    "cfee0a89355dc2564f63794335e88883ace7a02f85f9df3d653e24c50f90e0a3",
    "645d54e933f32d8351d197353086cf970558b3ac9e47ce5b557ac7665bb67638",
    "61c676413dd40d98a3869dd66fac94a90f26c084830ace7b7400ee057b53a2be",
    "0dbafa5b6ecd056b9c30f5f3901b079dcd74266f761c2aff63cbb9b9f1064e5f",
    "439f0b68ea2e193cb0f49cd554d08ca48c4c063a62e70e86bbc0d733e0d2ea9d",
    "6cbb7dbe70123fd44c09205ac2b91accdb8c4600db047193998cc2263ffe88f8",
    "ee645fa7f969305b0d5cd91f484637e89821f3c9a906a6d3d4bcd535e931ce85",
    "a7df7d83715b1dd71978caa93918cfd7db6e3aa7324fd651c0baca312e1b87f3",
    "7485f3d76c5c6a5ac56612816e9a1943881ad72d403162b9462aecec2925d4cb",
    "4df371b19ccfb788e8a7e6f3cd25869a3e5504a9932b049c818185ad4fe284f6",
    "236a86f9d949005967a97e798605aac7b6d8b9d7632c5ccab51f62379dfd6e4d",
    "99ef91fd6148705ff1b71262a81444f5417c77c3efd42d78068fb69d1a22dae9",
    "ee897bf2d1b2df1708c0f5b82e41a693c33732298ebbf7573bac5faea119e41e",
    "ed639d2df4ca16fef39097e303f7f9b6911c09fe69b8164ab65453d5314c61a9",
    "704bd5dfdeb6b1f98474db674f941399f121d9472183abeb41ecd26df170acab",
    "bd7ef9c629a008316feddee15ef3095c3bf28243fb7654cc3b52afb3cef775a5",
    "4b299d1bc072c62ee4a5faf09707243dc7fccf4c8f8eb9c873d69e0f59be622e",
    "6269a7a23d601ba5a54431a8b07e898b1ee51c8a6b5b6e68b6df516fdf944383",
    "26d56ae7a836124c20f74ad7af497b13e64cca2118ea81ec5fd83363b155bf35",
    "2ade5b9279de4afcb2f1cd87c209de3296d46d8305d34908aed0c228d514bb3d",
    "40f7e78f72286dc3f1e2b60c27db452f3732f1f190bb15cc665e070a2c79d395",
    "1c6c696511dc001a1b240ab276264e15ea357346e2594e42992ca0f7ff270cea",
    "6777d9a52d49c0f10a8ae8d31351020f7de6833a4a2c9e7d168fbe0ed8ef9d9d",
    "c4546be980c764e703e40e9a5b1c9738778a3e67b0192713108df50762ed6698",
    "c0ef6ad49813951752c9919d7fa66f33e736aa96805a9fea292ac1e882c101c0",
    "c76f4b3a0847785eb53f49bbf3b2399039ebebb75209e20ff30bf47d0d108c12",
    "dc5a6cfb6269ede4adcd884a9498c0d0f1a810e35e086f097541f9b207f0b517",
    "d0e72747708c05cd63abef11a6c40bb538e0886cf9f00c6f1d2c84fa8e82afc1",
    "9215226bb87d443dcf4fb65b84bf5f25333847e7c5e87b0417f5a476d09641ad",
    "03253e05642b6cde66937bb16c74e8ba49600762747fe3f4d2450ca6ea98418c",
    "6418ce0a77bb931469537bb27b89698244339fc913c7dfbd88d8836cd96a5b96",
    "e13d51e2afeda5f39a92f471f467c87781af55897ac77424a6e0ec70f9268bf0",
    "8a9cddc3375176cdfa5b562bc4d638bea37b826e832f150d61858604e2632ad6",
    "f8e27f7f8b68bdf92c9a3e14e6b68b2cf5fa87e604588908c2e94c6d5379740d",
    "874109a60e5f1e90ad9e4bbae26755ceca5215f8e8306802414acfd067ac7a76",
    "0e249331fcb5743fc46cd2ab060a9b4f1b3d981fe9315d6b35823e3d47cf86df",
    "c2ec95d2e8d7072fb7d811a1b8265b429f7d522ea25ca71f9d046bf1073b4490",
    "c1802207d9b9929fb559f0b0c86dfc6bcf476c3705574471b75425ea43508a64",
    "3837f9c34c8e8b3ca47fb9fb47e0f91df4491c962bc611a3a31c3de04219ea25",
    "37f887ede37fa085a78502c2b203c03b882646a27150ee69970f5a0f4b28c128",
    "637b3f2807ea222c63606675e80ea709f367997712ff668c23776a27103368e1",
    "748144ffc77603c4b801b58070db1804c36bfd3da15d092d7b559c3380216834",
    "582318de0c8936e16ac387ba0f69ad4e4aeebf74e80c498c34b10f75f96743ee",
    "86560d4bf9af17c49d4cca44e5d4b2cd05403f660669d93274dc1cdfae994077",
    "eee0c7817da4bbada78ccd9291e3b2d648c932e076b619877c486041e20e65c4",
    "46e03f86bb9fe6737919a71ef0517c1322ee512168b677159dee626523845b01",
    "d94515c55bd968f54a4d62a9f77906239d8e379ebbfc11dbd0ef60b83c3cd852",
    "ce56e79fdfad25bfd2c6cd3705f281ea874e4967ad46e6be05219e04ba52674c",
    "a4aa1b95d6556b2aa0658535a6f3c080018df66004ecf1ad67561f4b8513665c",
    "8ac4d9466d05a0648ad976af01a7b24efdad17b216f151ed1aa4c87c8fbb4f70"
  ],
  "unavailable": [],
  "observations": [
    {
      "ordinal": 102,
      "txid": "fc6bca29236ebdd6de9f29052cbfe54d6ac7c8c73091afb38af8017ea6a1f32c",
      "size": 3580,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 103,
      "txid": "473013be5b0bc992c30f91bf8214f01209405fc3f5d4c698c5c74221b6cf66f0",
      "size": 1537,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 104,
      "txid": "d78c1291af9730754f68a050b10e4b2c59158066897d6955d0c3cdb2163f6010",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 105,
      "txid": "b3f9d7269f636817a4f6fbfde028f0ede03652407325fa8c5a2b356107170877",
      "size": 1563,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 106,
      "txid": "efa8932ebd96aab14cf1ab2aae0771474bc9fd8694cbd729c443f076be3768ee",
      "size": 1517,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 107,
      "txid": "c2ab7c049ac6899ec6c240cfe1622667b05fcee1194b9c6e3fb9a692ef941fde",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 108,
      "txid": "6b7f2a799ceeaf7e31099914eecc567d86e03e15f02870187a8956b4f6b81b8a",
      "size": 1270,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 109,
      "txid": "88df58b058ab1e8703250e58f92725840461832e119fba94800c45b00d915566",
      "size": 387,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 110,
      "txid": "1f998ea1808c6231f7b6a216aa62b55d5002da046cc943df1429aafdc6bb8290",
      "size": 569,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 111,
      "txid": "ce743c5e587aa3eca748765b942d84429648a4c50040ba9e11a5867c40444e69",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 112,
      "txid": "60685faff981f2700b383914a423bb569178140980809b249cf0159c5c233563",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 113,
      "txid": "24908f86692cbab387c722aa1b1651080cb5d5b729f9150f8a82bae0a2c9999b",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 114,
      "txid": "7512bab1e79c4f4ab740619196e57ae7d77bde0b4580c398b250789afe495e0c",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 115,
      "txid": "54b6c2a782e47f17af68431b1eaf2386718db727c9feb2e7ead3f8b244d10435",
      "size": 3738,
      "selectionReasons": [
        "transaction-size"
      ],
      "preserved": true
    },
    {
      "ordinal": 116,
      "txid": "ffd003c7287c4fd912612cabd4ef0f03e5ed5482fc649fa8d7cce2629428d867",
      "size": 1783,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 117,
      "txid": "2e85826a81fcb1e5d12bf8aa373b67d09cff1d4fd1f70628266c52247a438c3e",
      "size": 7564,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 118,
      "txid": "93d2daaa11e24b253e74d4477db21ed46b32312b120fc7adc294fbacbef47030",
      "size": 951,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 119,
      "txid": "0499216cc3e570a1bd3df310b37a1b335de3d41e9b764ee4324d0aadde298391",
      "size": 1838,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 120,
      "txid": "eb4921f57a62601003654f8114b42fc36b2fe119f5dac9e8a0d3703abc45a096",
      "size": 2623,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 121,
      "txid": "776c432a4ddcc79a0922fac2737c40058ecaa6f0713ee63a6a50eec736f264a5",
      "size": 1383,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 122,
      "txid": "72f243e4123b2bad3e6948e5b912ec28aa579ec908d69ce5a16d91ff79b58b2e",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 123,
      "txid": "d4b7f899c9f1facfc01ccf14046067f49f541362603155754b1fa7b72abc1f5f",
      "size": 1570,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 124,
      "txid": "af181019799ee945763965f3c903e600900f66c9beeaea7fbab4532af3f575b8",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 125,
      "txid": "3ee7482b675f2b3f9566bb1faf29a93b295ef9dc0ff6ab9d0980f6c0e92e3ce1",
      "size": 33093,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 126,
      "txid": "5cc7cd235a942da29fccecd248f174a0235be7e29ee39d38c2abc5e0def3b9b5",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 127,
      "txid": "c7e10fde36d14e9d615cdcf7439460912acb14de75072b95f5702c713b0fc772",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 128,
      "txid": "81df6cf6167c224138dbe7a5f53b279acda6e96c5e11256ce6c2635fdb6ee74a",
      "size": 3738,
      "selectionReasons": [
        "transaction-size"
      ],
      "preserved": true
    },
    {
      "ordinal": 129,
      "txid": "0b5527b529d4dfc20f67deab97e9835303e9608a5ff8c52668179a0f859d6684",
      "size": 1270,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 130,
      "txid": "78cd43da1580e836286f92f278bf1d5e101d33478d3a7cbe4c955dd86218040c",
      "size": 6382,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 131,
      "txid": "c250963a95c96c77a08e8bb5e0f84dba2df01c9f198583d1044e1b1844115621",
      "size": 1193,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 132,
      "txid": "007e5ecdcb399cca1ff9206d89aaa442e49fbb34a4f2227c47ace0a68ff34f44",
      "size": 33093,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 133,
      "txid": "78a0db93dfee302f46d67b626764a5a298a5e888ffd09cfaf6737e6fbba7985c",
      "size": 566,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 134,
      "txid": "9febbf44444a638f124d971f931f62544d8a2821c85ff735b7088867943f71cf",
      "size": 641,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 135,
      "txid": "c96fb7f27bf152e5e8ed91c6d56992a123ac59efb90d91eb1ec5c329b39dc593",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 136,
      "txid": "5ac2879b63e80d692070661100bf2169146839716cf80856dea240048c2eafe9",
      "size": 3792,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 137,
      "txid": "125344098ce26bb021334365d84208e0d0f4ff847277163ce4313c4bc15c0728",
      "size": 569,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 138,
      "txid": "235c3604c08f0648f3d596f62affb86c2f62c8e5dece004384563634f052be89",
      "size": 3738,
      "selectionReasons": [
        "transaction-size"
      ],
      "preserved": true
    },
    {
      "ordinal": 139,
      "txid": "1ef609905446f8cbfc876c12b434d4f0ab8629ae6d6c2d18baa14583db80ae10",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 140,
      "txid": "ff1b7464a069983f0e1d2e3a16a42a78574987ba0f370053fb319c03a2add300",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 141,
      "txid": "e3542027fd3520c6d06d03ef474a544716802f49af406c1493a90c5b69399c5f",
      "size": 569,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 142,
      "txid": "b95457148b7279cf1abf6abff510e12ec36b47875ba8c7dcd4cd40a73447d952",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 143,
      "txid": "64d42610cc3385f8dcebbc3edbc14e197b8ff04904ffa88acf5a0e96b9472c8d",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 144,
      "txid": "70ec7aaeafea12068af65cc71cd66da4523e952597e87f67b0128b8d951525e3",
      "size": 3868,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 145,
      "txid": "73aa1f9bc378a0f8cb78f14385db0808ac81138239ec156ab071520ef58f85c3",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 146,
      "txid": "c7f08b7363504028efbe542cc392587b788c58728ddc8264a6e5f802065fbcc7",
      "size": 568,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 147,
      "txid": "908f32a6d5dc7af7ddc2e73fbda95a46529c765da5d07cb04e6bad699983b056",
      "size": 3738,
      "selectionReasons": [
        "transaction-size"
      ],
      "preserved": true
    },
    {
      "ordinal": 148,
      "txid": "a3d1472f9f1129c07afe857df0882499f19ab2e92b42cd16ef295302cc013aee",
      "size": 1497,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 149,
      "txid": "5024aad0e72f47fda98f3d9090abc1c35af989be00a2a94b23d2c3db808f1b00",
      "size": 3905,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 150,
      "txid": "c898987850a523153ab224ad2e3212762ec5c73f861b2663299cdae7713c3c0c",
      "size": 577,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 151,
      "txid": "cfee0a89355dc2564f63794335e88883ace7a02f85f9df3d653e24c50f90e0a3",
      "size": 2196,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 152,
      "txid": "645d54e933f32d8351d197353086cf970558b3ac9e47ce5b557ac7665bb67638",
      "size": 4670,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 153,
      "txid": "61c676413dd40d98a3869dd66fac94a90f26c084830ace7b7400ee057b53a2be",
      "size": 1040,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 154,
      "txid": "0dbafa5b6ecd056b9c30f5f3901b079dcd74266f761c2aff63cbb9b9f1064e5f",
      "size": 4887,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 155,
      "txid": "439f0b68ea2e193cb0f49cd554d08ca48c4c063a62e70e86bbc0d733e0d2ea9d",
      "size": 858,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 156,
      "txid": "6cbb7dbe70123fd44c09205ac2b91accdb8c4600db047193998cc2263ffe88f8",
      "size": 1403,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 157,
      "txid": "ee645fa7f969305b0d5cd91f484637e89821f3c9a906a6d3d4bcd535e931ce85",
      "size": 5017,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 158,
      "txid": "a7df7d83715b1dd71978caa93918cfd7db6e3aa7324fd651c0baca312e1b87f3",
      "size": 3220,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 159,
      "txid": "7485f3d76c5c6a5ac56612816e9a1943881ad72d403162b9462aecec2925d4cb",
      "size": 622,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 160,
      "txid": "4df371b19ccfb788e8a7e6f3cd25869a3e5504a9932b049c818185ad4fe284f6",
      "size": 1520,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 161,
      "txid": "236a86f9d949005967a97e798605aac7b6d8b9d7632c5ccab51f62379dfd6e4d",
      "size": 5058,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 162,
      "txid": "99ef91fd6148705ff1b71262a81444f5417c77c3efd42d78068fb69d1a22dae9",
      "size": 1387264,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 163,
      "txid": "ee897bf2d1b2df1708c0f5b82e41a693c33732298ebbf7573bac5faea119e41e",
      "size": 2126,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 164,
      "txid": "ed639d2df4ca16fef39097e303f7f9b6911c09fe69b8164ab65453d5314c61a9",
      "size": 3146,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 165,
      "txid": "704bd5dfdeb6b1f98474db674f941399f121d9472183abeb41ecd26df170acab",
      "size": 1520,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 166,
      "txid": "bd7ef9c629a008316feddee15ef3095c3bf28243fb7654cc3b52afb3cef775a5",
      "size": 2303,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 167,
      "txid": "4b299d1bc072c62ee4a5faf09707243dc7fccf4c8f8eb9c873d69e0f59be622e",
      "size": 2310,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 168,
      "txid": "6269a7a23d601ba5a54431a8b07e898b1ee51c8a6b5b6e68b6df516fdf944383",
      "size": 2018,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 169,
      "txid": "26d56ae7a836124c20f74ad7af497b13e64cca2118ea81ec5fd83363b155bf35",
      "size": 2148,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 170,
      "txid": "2ade5b9279de4afcb2f1cd87c209de3296d46d8305d34908aed0c228d514bb3d",
      "size": 569,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 171,
      "txid": "40f7e78f72286dc3f1e2b60c27db452f3732f1f190bb15cc665e070a2c79d395",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 172,
      "txid": "1c6c696511dc001a1b240ab276264e15ea357346e2594e42992ca0f7ff270cea",
      "size": 577,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 173,
      "txid": "6777d9a52d49c0f10a8ae8d31351020f7de6833a4a2c9e7d168fbe0ed8ef9d9d",
      "size": 567,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 174,
      "txid": "c4546be980c764e703e40e9a5b1c9738778a3e67b0192713108df50762ed6698",
      "size": 4762,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 175,
      "txid": "c0ef6ad49813951752c9919d7fa66f33e736aa96805a9fea292ac1e882c101c0",
      "size": 557,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 176,
      "txid": "c76f4b3a0847785eb53f49bbf3b2399039ebebb75209e20ff30bf47d0d108c12",
      "size": 975,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 177,
      "txid": "dc5a6cfb6269ede4adcd884a9498c0d0f1a810e35e086f097541f9b207f0b517",
      "size": 1727,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 178,
      "txid": "d0e72747708c05cd63abef11a6c40bb538e0886cf9f00c6f1d2c84fa8e82afc1",
      "size": 3033,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 179,
      "txid": "9215226bb87d443dcf4fb65b84bf5f25333847e7c5e87b0417f5a476d09641ad",
      "size": 1188,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 180,
      "txid": "03253e05642b6cde66937bb16c74e8ba49600762747fe3f4d2450ca6ea98418c",
      "size": 601,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 181,
      "txid": "6418ce0a77bb931469537bb27b89698244339fc913c7dfbd88d8836cd96a5b96",
      "size": 1094,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 182,
      "txid": "e13d51e2afeda5f39a92f471f467c87781af55897ac77424a6e0ec70f9268bf0",
      "size": 4789,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 183,
      "txid": "8a9cddc3375176cdfa5b562bc4d638bea37b826e832f150d61858604e2632ad6",
      "size": 3758,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 184,
      "txid": "f8e27f7f8b68bdf92c9a3e14e6b68b2cf5fa87e604588908c2e94c6d5379740d",
      "size": 2128,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 185,
      "txid": "874109a60e5f1e90ad9e4bbae26755ceca5215f8e8306802414acfd067ac7a76",
      "size": 2127,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 186,
      "txid": "0e249331fcb5743fc46cd2ab060a9b4f1b3d981fe9315d6b35823e3d47cf86df",
      "size": 997,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 187,
      "txid": "c2ec95d2e8d7072fb7d811a1b8265b429f7d522ea25ca71f9d046bf1073b4490",
      "size": 2127,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 188,
      "txid": "c1802207d9b9929fb559f0b0c86dfc6bcf476c3705574471b75425ea43508a64",
      "size": 558,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 189,
      "txid": "3837f9c34c8e8b3ca47fb9fb47e0f91df4491c962bc611a3a31c3de04219ea25",
      "size": 594,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 190,
      "txid": "37f887ede37fa085a78502c2b203c03b882646a27150ee69970f5a0f4b28c128",
      "size": 4334,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 191,
      "txid": "637b3f2807ea222c63606675e80ea709f367997712ff668c23776a27103368e1",
      "size": 954,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 192,
      "txid": "748144ffc77603c4b801b58070db1804c36bfd3da15d092d7b559c3380216834",
      "size": 413,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 193,
      "txid": "582318de0c8936e16ac387ba0f69ad4e4aeebf74e80c498c34b10f75f96743ee",
      "size": 771,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 194,
      "txid": "86560d4bf9af17c49d4cca44e5d4b2cd05403f660669d93274dc1cdfae994077",
      "size": 601,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 195,
      "txid": "eee0c7817da4bbada78ccd9291e3b2d648c932e076b619877c486041e20e65c4",
      "size": 2713,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 196,
      "txid": "46e03f86bb9fe6737919a71ef0517c1322ee512168b677159dee626523845b01",
      "size": 1243,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 197,
      "txid": "d94515c55bd968f54a4d62a9f77906239d8e379ebbfc11dbd0ef60b83c3cd852",
      "size": 2319,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 198,
      "txid": "ce56e79fdfad25bfd2c6cd3705f281ea874e4967ad46e6be05219e04ba52674c",
      "size": 3993,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 199,
      "txid": "a4aa1b95d6556b2aa0658535a6f3c080018df66004ecf1ad67561f4b8513665c",
      "size": 3450,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 200,
      "txid": "8ac4d9466d05a0648ad976af01a7b24efdad17b216f151ed1aa4c87c8fbb4f70",
      "size": 601,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    }
  ],
  "stop": "scan-budget",
  "complete": false,
  "height": 202058,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "blockHash": "00000000000000041ffb132f3dde7262c51ed8e0b204aac9491f3372249ee76d",
  "blockTime": 1796629777,
  "enumerationComplete": true
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 95 receipts, 2900 selected records
[main bf69caeb1] Preserve native MVC selection at 202058:102
 202 files changed, 3043 insertions(+), 4 deletions(-)
 create mode 100644 data/coverage/mvc/attempts/202058/f89df3383cce44e3932ac974f1464e63.json
 create mode 100644 data/transactions/mvc/202/202058/007e5ecdcb399cca1ff9206d89aaa442e49fbb34a4f2227c47ace0a68ff34f44.meta.json
 create mode 100644 data/transactions/mvc/202/202058/007e5ecdcb399cca1ff9206d89aaa442e49fbb34a4f2227c47ace0a68ff34f44.tx
 create mode 100644 data/transactions/mvc/202/202058/03253e05642b6cde66937bb16c74e8ba49600762747fe3f4d2450ca6ea98418c.meta.json
 create mode 100644 data/transactions/mvc/202/202058/03253e05642b6cde66937bb16c74e8ba49600762747fe3f4d2450ca6ea98418c.tx
 create mode 100644 data/transactions/mvc/202/202058/0499216cc3e570a1bd3df310b37a1b335de3d41e9b764ee4324d0aadde298391.meta.json
 create mode 100644 data/transactions/mvc/202/202058/0499216cc3e570a1bd3df310b37a1b335de3d41e9b764ee4324d0aadde298391.tx
 create mode 100644 data/transactions/mvc/202/202058/0b5527b529d4dfc20f67deab97e9835303e9608a5ff8c52668179a0f859d6684.meta.json
 create mode 100644 data/transactions/mvc/202/202058/0b5527b529d4dfc20f67deab97e9835303e9608a5ff8c52668179a0f859d6684.tx
 create mode 100644 data/transactions/mvc/202/202058/0dbafa5b6ecd056b9c30f5f3901b079dcd74266f761c2aff63cbb9b9f1064e5f.meta.json
 create mode 100644 data/transactions/mvc/202/202058/0dbafa5b6ecd056b9c30f5f3901b079dcd74266f761c2aff63cbb9b9f1064e5f.tx
 create mode 100644 data/transactions/mvc/202/202058/0e249331fcb5743fc46cd2ab060a9b4f1b3d981fe9315d6b35823e3d47cf86df.meta.json
 create mode 100644 data/transactions/mvc/202/202058/0e249331fcb5743fc46cd2ab060a9b4f1b3d981fe9315d6b35823e3d47cf86df.tx
 create mode 100644 data/transactions/mvc/202/202058/125344098ce26bb021334365d84208e0d0f4ff847277163ce4313c4bc15c0728.meta.json
 create mode 100644 data/transactions/mvc/202/202058/125344098ce26bb021334365d84208e0d0f4ff847277163ce4313c4bc15c0728.tx
 create mode 100644 data/transactions/mvc/202/202058/1c6c696511dc001a1b240ab276264e15ea357346e2594e42992ca0f7ff270cea.meta.json
 create mode 100644 data/transactions/mvc/202/202058/1c6c696511dc001a1b240ab276264e15ea357346e2594e42992ca0f7ff270cea.tx
 create mode 100644 data/transactions/mvc/202/202058/1ef609905446f8cbfc876c12b434d4f0ab8629ae6d6c2d18baa14583db80ae10.meta.json
 create mode 100644 data/transactions/mvc/202/202058/1ef609905446f8cbfc876c12b434d4f0ab8629ae6d6c2d18baa14583db80ae10.tx
 create mode 100644 data/transactions/mvc/202/202058/1f998ea1808c6231f7b6a216aa62b55d5002da046cc943df1429aafdc6bb8290.meta.json
 create mode 100644 data/transactions/mvc/202/202058/1f998ea1808c6231f7b6a216aa62b55d5002da046cc943df1429aafdc6bb8290.tx
 create mode 100644 data/transactions/mvc/202/202058/235c3604c08f0648f3d596f62affb86c2f62c8e5dece004384563634f052be89.meta.json
 create mode 100644 data/transactions/mvc/202/202058/235c3604c08f0648f3d596f62affb86c2f62c8e5dece004384563634f052be89.tx
 create mode 100644 data/transactions/mvc/202/202058/236a86f9d949005967a97e798605aac7b6d8b9d7632c5ccab51f62379dfd6e4d.meta.json
 create mode 100644 data/transactions/mvc/202/202058/236a86f9d949005967a97e798605aac7b6d8b9d7632c5ccab51f62379dfd6e4d.tx
 create mode 100644 data/transactions/mvc/202/202058/24908f86692cbab387c722aa1b1651080cb5d5b729f9150f8a82bae0a2c9999b.meta.json
 create mode 100644 data/transactions/mvc/202/202058/24908f86692cbab387c722aa1b1651080cb5d5b729f9150f8a82bae0a2c9999b.tx
 create mode 100644 data/transactions/mvc/202/202058/26d56ae7a836124c20f74ad7af497b13e64cca2118ea81ec5fd83363b155bf35.meta.json
 create mode 100644 data/transactions/mvc/202/202058/26d56ae7a836124c20f74ad7af497b13e64cca2118ea81ec5fd83363b155bf35.tx
 create mode 100644 data/transactions/mvc/202/202058/2ade5b9279de4afcb2f1cd87c209de3296d46d8305d34908aed0c228d514bb3d.meta.json
 create mode 100644 data/transactions/mvc/202/202058/2ade5b9279de4afcb2f1cd87c209de3296d46d8305d34908aed0c228d514bb3d.tx
 create mode 100644 data/transactions/mvc/202/202058/2e85826a81fcb1e5d12bf8aa373b67d09cff1d4fd1f70628266c52247a438c3e.meta.json
 create mode 100644 data/transactions/mvc/202/202058/2e85826a81fcb1e5d12bf8aa373b67d09cff1d4fd1f70628266c52247a438c3e.tx
 create mode 100644 data/transactions/mvc/202/202058/37f887ede37fa085a78502c2b203c03b882646a27150ee69970f5a0f4b28c128.meta.json
 create mode 100644 data/transactions/mvc/202/202058/37f887ede37fa085a78502c2b203c03b882646a27150ee69970f5a0f4b28c128.tx
 create mode 100644 data/transactions/mvc/202/202058/3837f9c34c8e8b3ca47fb9fb47e0f91df4491c962bc611a3a31c3de04219ea25.meta.json
 create mode 100644 data/transactions/mvc/202/202058/3837f9c34c8e8b3ca47fb9fb47e0f91df4491c962bc611a3a31c3de04219ea25.tx
 create mode 100644 data/transactions/mvc/202/202058/3ee7482b675f2b3f9566bb1faf29a93b295ef9dc0ff6ab9d0980f6c0e92e3ce1.meta.json
 create mode 100644 data/transactions/mvc/202/202058/3ee7482b675f2b3f9566bb1faf29a93b295ef9dc0ff6ab9d0980f6c0e92e3ce1.tx
 create mode 100644 data/transactions/mvc/202/202058/40f7e78f72286dc3f1e2b60c27db452f3732f1f190bb15cc665e070a2c79d395.meta.json
 create mode 100644 data/transactions/mvc/202/202058/40f7e78f72286dc3f1e2b60c27db452f3732f1f190bb15cc665e070a2c79d395.tx
 create mode 100644 data/transactions/mvc/202/202058/439f0b68ea2e193cb0f49cd554d08ca48c4c063a62e70e86bbc0d733e0d2ea9d.meta.json
 create mode 100644 data/transactions/mvc/202/202058/439f0b68ea2e193cb0f49cd554d08ca48c4c063a62e70e86bbc0d733e0d2ea9d.tx
 create mode 100644 data/transactions/mvc/202/202058/46e03f86bb9fe6737919a71ef0517c1322ee512168b677159dee626523845b01.meta.json
 create mode 100644 data/transactions/mvc/202/202058/46e03f86bb9fe6737919a71ef0517c1322ee512168b677159dee626523845b01.tx
 create mode 100644 data/transactions/mvc/202/202058/473013be5b0bc992c30f91bf8214f01209405fc3f5d4c698c5c74221b6cf66f0.meta.json
 create mode 100644 data/transactions/mvc/202/202058/473013be5b0bc992c30f91bf8214f01209405fc3f5d4c698c5c74221b6cf66f0.tx
 create mode 100644 data/transactions/mvc/202/202058/4b299d1bc072c62ee4a5faf09707243dc7fccf4c8f8eb9c873d69e0f59be622e.meta.json
 create mode 100644 data/transactions/mvc/202/202058/4b299d1bc072c62ee4a5faf09707243dc7fccf4c8f8eb9c873d69e0f59be622e.tx
 create mode 100644 data/transactions/mvc/202/202058/4df371b19ccfb788e8a7e6f3cd25869a3e5504a9932b049c818185ad4fe284f6.meta.json
 create mode 100644 data/transactions/mvc/202/202058/4df371b19ccfb788e8a7e6f3cd25869a3e5504a9932b049c818185ad4fe284f6.tx
 create mode 100644 data/transactions/mvc/202/202058/5024aad0e72f47fda98f3d9090abc1c35af989be00a2a94b23d2c3db808f1b00.meta.json
 create mode 100644 data/transactions/mvc/202/202058/5024aad0e72f47fda98f3d9090abc1c35af989be00a2a94b23d2c3db808f1b00.tx
 create mode 100644 data/transactions/mvc/202/202058/54b6c2a782e47f17af68431b1eaf2386718db727c9feb2e7ead3f8b244d10435.meta.json
 create mode 100644 data/transactions/mvc/202/202058/54b6c2a782e47f17af68431b1eaf2386718db727c9feb2e7ead3f8b244d10435.tx
 create mode 100644 data/transactions/mvc/202/202058/582318de0c8936e16ac387ba0f69ad4e4aeebf74e80c498c34b10f75f96743ee.meta.json
 create mode 100644 data/transactions/mvc/202/202058/582318de0c8936e16ac387ba0f69ad4e4aeebf74e80c498c34b10f75f96743ee.tx
 create mode 100644 data/transactions/mvc/202/202058/5ac2879b63e80d692070661100bf2169146839716cf80856dea240048c2eafe9.meta.json
 create mode 100644 data/transactions/mvc/202/202058/5ac2879b63e80d692070661100bf2169146839716cf80856dea240048c2eafe9.tx
 create mode 100644 data/transactions/mvc/202/202058/5cc7cd235a942da29fccecd248f174a0235be7e29ee39d38c2abc5e0def3b9b5.meta.json
 create mode 100644 data/transactions/mvc/202/202058/5cc7cd235a942da29fccecd248f174a0235be7e29ee39d38c2abc5e0def3b9b5.tx
 create mode 100644 data/transactions/mvc/202/202058/60685faff981f2700b383914a423bb569178140980809b249cf0159c5c233563.meta.json
 create mode 100644 data/transactions/mvc/202/202058/60685faff981f2700b383914a423bb569178140980809b249cf0159c5c233563.tx
 create mode 100644 data/transactions/mvc/202/202058/61c676413dd40d98a3869dd66fac94a90f26c084830ace7b7400ee057b53a2be.meta.json
 create mode 100644 data/transactions/mvc/202/202058/61c676413dd40d98a3869dd66fac94a90f26c084830ace7b7400ee057b53a2be.tx
 create mode 100644 data/transactions/mvc/202/202058/6269a7a23d601ba5a54431a8b07e898b1ee51c8a6b5b6e68b6df516fdf944383.meta.json
 create mode 100644 data/transactions/mvc/202/202058/6269a7a23d601ba5a54431a8b07e898b1ee51c8a6b5b6e68b6df516fdf944383.tx
 create mode 100644 data/transactions/mvc/202/202058/637b3f2807ea222c63606675e80ea709f367997712ff668c23776a27103368e1.meta.json
 create mode 100644 data/transactions/mvc/202/202058/637b3f2807ea222c63606675e80ea709f367997712ff668c23776a27103368e1.tx
 create mode 100644 data/transactions/mvc/202/202058/6418ce0a77bb931469537bb27b89698244339fc913c7dfbd88d8836cd96a5b96.meta.json
 create mode 100644 data/transactions/mvc/202/202058/6418ce0a77bb931469537bb27b89698244339fc913c7dfbd88d8836cd96a5b96.tx
 create mode 100644 data/transactions/mvc/202/202058/645d54e933f32d8351d197353086cf970558b3ac9e47ce5b557ac7665bb67638.meta.json
 create mode 100644 data/transactions/mvc/202/202058/645d54e933f32d8351d197353086cf970558b3ac9e47ce5b557ac7665bb67638.tx
 create mode 100644 data/transactions/mvc/202/202058/64d42610cc3385f8dcebbc3edbc14e197b8ff04904ffa88acf5a0e96b9472c8d.meta.json
 create mode 100644 data/transactions/mvc/202/202058/64d42610cc3385f8dcebbc3edbc14e197b8ff04904ffa88acf5a0e96b9472c8d.tx
 create mode 100644 data/transactions/mvc/202/202058/6777d9a52d49c0f10a8ae8d31351020f7de6833a4a2c9e7d168fbe0ed8ef9d9d.meta.json
 create mode 100644 data/transactions/mvc/202/202058/6777d9a52d49c0f10a8ae8d31351020f7de6833a4a2c9e7d168fbe0ed8ef9d9d.tx
 create mode 100644 data/transactions/mvc/202/202058/6b7f2a799ceeaf7e31099914eecc567d86e03e15f02870187a8956b4f6b81b8a.meta.json
 create mode 100644 data/transactions/mvc/202/202058/6b7f2a799ceeaf7e31099914eecc567d86e03e15f02870187a8956b4f6b81b8a.tx
 create mode 100644 data/transactions/mvc/202/202058/6cbb7dbe70123fd44c09205ac2b91accdb8c4600db047193998cc2263ffe88f8.meta.json
 create mode 100644 data/transactions/mvc/202/202058/6cbb7dbe70123fd44c09205ac2b91accdb8c4600db047193998cc2263ffe88f8.tx
 create mode 100644 data/transactions/mvc/202/202058/704bd5dfdeb6b1f98474db674f941399f121d9472183abeb41ecd26df170acab.meta.json
 create mode 100644 data/transactions/mvc/202/202058/704bd5dfdeb6b1f98474db674f941399f121d9472183abeb41ecd26df170acab.tx
 create mode 100644 data/transactions/mvc/202/202058/70ec7aaeafea12068af65cc71cd66da4523e952597e87f67b0128b8d951525e3.meta.json
 create mode 100644 data/transactions/mvc/202/202058/70ec7aaeafea12068af65cc71cd66da4523e952597e87f67b0128b8d951525e3.tx
 create mode 100644 data/transactions/mvc/202/202058/72f243e4123b2bad3e6948e5b912ec28aa579ec908d69ce5a16d91ff79b58b2e.meta.json
 create mode 100644 data/transactions/mvc/202/202058/72f243e4123b2bad3e6948e5b912ec28aa579ec908d69ce5a16d91ff79b58b2e.tx
 create mode 100644 data/transactions/mvc/202/202058/73aa1f9bc378a0f8cb78f14385db0808ac81138239ec156ab071520ef58f85c3.meta.json
 create mode 100644 data/transactions/mvc/202/202058/73aa1f9bc378a0f8cb78f14385db0808ac81138239ec156ab071520ef58f85c3.tx
 create mode 100644 data/transactions/mvc/202/202058/748144ffc77603c4b801b58070db1804c36bfd3da15d092d7b559c3380216834.meta.json
 create mode 100644 data/transactions/mvc/202/202058/748144ffc77603c4b801b58070db1804c36bfd3da15d092d7b559c3380216834.tx
 create mode 100644 data/transactions/mvc/202/202058/7485f3d76c5c6a5ac56612816e9a1943881ad72d403162b9462aecec2925d4cb.meta.json
 create mode 100644 data/transactions/mvc/202/202058/7485f3d76c5c6a5ac56612816e9a1943881ad72d403162b9462aecec2925d4cb.tx
 create mode 100644 data/transactions/mvc/202/202058/7512bab1e79c4f4ab740619196e57ae7d77bde0b4580c398b250789afe495e0c.meta.json
 create mode 100644 data/transactions/mvc/202/202058/7512bab1e79c4f4ab740619196e57ae7d77bde0b4580c398b250789afe495e0c.tx
 create mode 100644 data/transactions/mvc/202/202058/776c432a4ddcc79a0922fac2737c40058ecaa6f0713ee63a6a50eec736f264a5.meta.json
 create mode 100644 data/transactions/mvc/202/202058/776c432a4ddcc79a0922fac2737c40058ecaa6f0713ee63a6a50eec736f264a5.tx
 create mode 100644 data/transactions/mvc/202/202058/78a0db93dfee302f46d67b626764a5a298a5e888ffd09cfaf6737e6fbba7985c.meta.json
 create mode 100644 data/transactions/mvc/202/202058/78a0db93dfee302f46d67b626764a5a298a5e888ffd09cfaf6737e6fbba7985c.tx
 create mode 100644 data/transactions/mvc/202/202058/78cd43da1580e836286f92f278bf1d5e101d33478d3a7cbe4c955dd86218040c.meta.json
 create mode 100644 data/transactions/mvc/202/202058/78cd43da1580e836286f92f278bf1d5e101d33478d3a7cbe4c955dd86218040c.tx
 create mode 100644 data/transactions/mvc/202/202058/81df6cf6167c224138dbe7a5f53b279acda6e96c5e11256ce6c2635fdb6ee74a.meta.json
 create mode 100644 data/transactions/mvc/202/202058/81df6cf6167c224138dbe7a5f53b279acda6e96c5e11256ce6c2635fdb6ee74a.tx
 create mode 100644 data/transactions/mvc/202/202058/86560d4bf9af17c49d4cca44e5d4b2cd05403f660669d93274dc1cdfae994077.meta.json
 create mode 100644 data/transactions/mvc/202/202058/86560d4bf9af17c49d4cca44e5d4b2cd05403f660669d93274dc1cdfae994077.tx
 create mode 100644 data/transactions/mvc/202/202058/874109a60e5f1e90ad9e4bbae26755ceca5215f8e8306802414acfd067ac7a76.meta.json
 create mode 100644 data/transactions/mvc/202/202058/874109a60e5f1e90ad9e4bbae26755ceca5215f8e8306802414acfd067ac7a76.tx
 create mode 100644 data/transactions/mvc/202/202058/88df58b058ab1e8703250e58f92725840461832e119fba94800c45b00d915566.meta.json
 create mode 100644 data/transactions/mvc/202/202058/88df58b058ab1e8703250e58f92725840461832e119fba94800c45b00d915566.tx
 create mode 100644 data/transactions/mvc/202/202058/8a9cddc3375176cdfa5b562bc4d638bea37b826e832f150d61858604e2632ad6.meta.json
 create mode 100644 data/transactions/mvc/202/202058/8a9cddc3375176cdfa5b562bc4d638bea37b826e832f150d61858604e2632ad6.tx
 create mode 100644 data/transactions/mvc/202/202058/8ac4d9466d05a0648ad976af01a7b24efdad17b216f151ed1aa4c87c8fbb4f70.meta.json
 create mode 100644 data/transactions/mvc/202/202058/8ac4d9466d05a0648ad976af01a7b24efdad17b216f151ed1aa4c87c8fbb4f70.tx
 create mode 100644 data/transactions/mvc/202/202058/908f32a6d5dc7af7ddc2e73fbda95a46529c765da5d07cb04e6bad699983b056.meta.json
 create mode 100644 data/transactions/mvc/202/202058/908f32a6d5dc7af7ddc2e73fbda95a46529c765da5d07cb04e6bad699983b056.tx
 create mode 100644 data/transactions/mvc/202/202058/9215226bb87d443dcf4fb65b84bf5f25333847e7c5e87b0417f5a476d09641ad.meta.json
 create mode 100644 data/transactions/mvc/202/202058/9215226bb87d443dcf4fb65b84bf5f25333847e7c5e87b0417f5a476d09641ad.tx
 create mode 100644 data/transactions/mvc/202/202058/93d2daaa11e24b253e74d4477db21ed46b32312b120fc7adc294fbacbef47030.meta.json
 create mode 100644 data/transactions/mvc/202/202058/93d2daaa11e24b253e74d4477db21ed46b32312b120fc7adc294fbacbef47030.tx
 create mode 100644 data/transactions/mvc/202/202058/99ef91fd6148705ff1b71262a81444f5417c77c3efd42d78068fb69d1a22dae9.meta.json
 create mode 100644 data/transactions/mvc/202/202058/99ef91fd6148705ff1b71262a81444f5417c77c3efd42d78068fb69d1a22dae9.tx
 create mode 100644 data/transactions/mvc/202/202058/9febbf44444a638f124d971f931f62544d8a2821c85ff735b7088867943f71cf.meta.json
 create mode 100644 data/transactions/mvc/202/202058/9febbf44444a638f124d971f931f62544d8a2821c85ff735b7088867943f71cf.tx
 create mode 100644 data/transactions/mvc/202/202058/a3d1472f9f1129c07afe857df0882499f19ab2e92b42cd16ef295302cc013aee.meta.json
 create mode 100644 data/transactions/mvc/202/202058/a3d1472f9f1129c07afe857df0882499f19ab2e92b42cd16ef295302cc013aee.tx
 create mode 100644 data/transactions/mvc/202/202058/a4aa1b95d6556b2aa0658535a6f3c080018df66004ecf1ad67561f4b8513665c.meta.json
 create mode 100644 data/transactions/mvc/202/202058/a4aa1b95d6556b2aa0658535a6f3c080018df66004ecf1ad67561f4b8513665c.tx
 create mode 100644 data/transactions/mvc/202/202058/a7df7d83715b1dd71978caa93918cfd7db6e3aa7324fd651c0baca312e1b87f3.meta.json
 create mode 100644 data/transactions/mvc/202/202058/a7df7d83715b1dd71978caa93918cfd7db6e3aa7324fd651c0baca312e1b87f3.tx
 create mode 100644 data/transactions/mvc/202/202058/af181019799ee945763965f3c903e600900f66c9beeaea7fbab4532af3f575b8.meta.json
 create mode 100644 data/transactions/mvc/202/202058/af181019799ee945763965f3c903e600900f66c9beeaea7fbab4532af3f575b8.tx
 create mode 100644 data/transactions/mvc/202/202058/b3f9d7269f636817a4f6fbfde028f0ede03652407325fa8c5a2b356107170877.meta.json
 create mode 100644 data/transactions/mvc/202/202058/b3f9d7269f636817a4f6fbfde028f0ede03652407325fa8c5a2b356107170877.tx
 create mode 100644 data/transactions/mvc/202/202058/b95457148b7279cf1abf6abff510e12ec36b47875ba8c7dcd4cd40a73447d952.meta.json
 create mode 100644 data/transactions/mvc/202/202058/b95457148b7279cf1abf6abff510e12ec36b47875ba8c7dcd4cd40a73447d952.tx
 create mode 100644 data/transactions/mvc/202/202058/bd7ef9c629a008316feddee15ef3095c3bf28243fb7654cc3b52afb3cef775a5.meta.json
 create mode 100644 data/transactions/mvc/202/202058/bd7ef9c629a008316feddee15ef3095c3bf28243fb7654cc3b52afb3cef775a5.tx
 create mode 100644 data/transactions/mvc/202/202058/c0ef6ad49813951752c9919d7fa66f33e736aa96805a9fea292ac1e882c101c0.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c0ef6ad49813951752c9919d7fa66f33e736aa96805a9fea292ac1e882c101c0.tx
 create mode 100644 data/transactions/mvc/202/202058/c1802207d9b9929fb559f0b0c86dfc6bcf476c3705574471b75425ea43508a64.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c1802207d9b9929fb559f0b0c86dfc6bcf476c3705574471b75425ea43508a64.tx
 create mode 100644 data/transactions/mvc/202/202058/c250963a95c96c77a08e8bb5e0f84dba2df01c9f198583d1044e1b1844115621.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c250963a95c96c77a08e8bb5e0f84dba2df01c9f198583d1044e1b1844115621.tx
 create mode 100644 data/transactions/mvc/202/202058/c2ab7c049ac6899ec6c240cfe1622667b05fcee1194b9c6e3fb9a692ef941fde.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c2ab7c049ac6899ec6c240cfe1622667b05fcee1194b9c6e3fb9a692ef941fde.tx
 create mode 100644 data/transactions/mvc/202/202058/c2ec95d2e8d7072fb7d811a1b8265b429f7d522ea25ca71f9d046bf1073b4490.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c2ec95d2e8d7072fb7d811a1b8265b429f7d522ea25ca71f9d046bf1073b4490.tx
 create mode 100644 data/transactions/mvc/202/202058/c4546be980c764e703e40e9a5b1c9738778a3e67b0192713108df50762ed6698.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c4546be980c764e703e40e9a5b1c9738778a3e67b0192713108df50762ed6698.tx
 create mode 100644 data/transactions/mvc/202/202058/c76f4b3a0847785eb53f49bbf3b2399039ebebb75209e20ff30bf47d0d108c12.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c76f4b3a0847785eb53f49bbf3b2399039ebebb75209e20ff30bf47d0d108c12.tx
 create mode 100644 data/transactions/mvc/202/202058/c7e10fde36d14e9d615cdcf7439460912acb14de75072b95f5702c713b0fc772.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c7e10fde36d14e9d615cdcf7439460912acb14de75072b95f5702c713b0fc772.tx
 create mode 100644 data/transactions/mvc/202/202058/c7f08b7363504028efbe542cc392587b788c58728ddc8264a6e5f802065fbcc7.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c7f08b7363504028efbe542cc392587b788c58728ddc8264a6e5f802065fbcc7.tx
 create mode 100644 data/transactions/mvc/202/202058/c898987850a523153ab224ad2e3212762ec5c73f861b2663299cdae7713c3c0c.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c898987850a523153ab224ad2e3212762ec5c73f861b2663299cdae7713c3c0c.tx
 create mode 100644 data/transactions/mvc/202/202058/c96fb7f27bf152e5e8ed91c6d56992a123ac59efb90d91eb1ec5c329b39dc593.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c96fb7f27bf152e5e8ed91c6d56992a123ac59efb90d91eb1ec5c329b39dc593.tx
 create mode 100644 data/transactions/mvc/202/202058/ce56e79fdfad25bfd2c6cd3705f281ea874e4967ad46e6be05219e04ba52674c.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ce56e79fdfad25bfd2c6cd3705f281ea874e4967ad46e6be05219e04ba52674c.tx
 create mode 100644 data/transactions/mvc/202/202058/ce743c5e587aa3eca748765b942d84429648a4c50040ba9e11a5867c40444e69.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ce743c5e587aa3eca748765b942d84429648a4c50040ba9e11a5867c40444e69.tx
 create mode 100644 data/transactions/mvc/202/202058/cfee0a89355dc2564f63794335e88883ace7a02f85f9df3d653e24c50f90e0a3.meta.json
 create mode 100644 data/transactions/mvc/202/202058/cfee0a89355dc2564f63794335e88883ace7a02f85f9df3d653e24c50f90e0a3.tx
 create mode 100644 data/transactions/mvc/202/202058/d0e72747708c05cd63abef11a6c40bb538e0886cf9f00c6f1d2c84fa8e82afc1.meta.json
 create mode 100644 data/transactions/mvc/202/202058/d0e72747708c05cd63abef11a6c40bb538e0886cf9f00c6f1d2c84fa8e82afc1.tx
 create mode 100644 data/transactions/mvc/202/202058/d4b7f899c9f1facfc01ccf14046067f49f541362603155754b1fa7b72abc1f5f.meta.json
 create mode 100644 data/transactions/mvc/202/202058/d4b7f899c9f1facfc01ccf14046067f49f541362603155754b1fa7b72abc1f5f.tx
 create mode 100644 data/transactions/mvc/202/202058/d78c1291af9730754f68a050b10e4b2c59158066897d6955d0c3cdb2163f6010.meta.json
 create mode 100644 data/transactions/mvc/202/202058/d78c1291af9730754f68a050b10e4b2c59158066897d6955d0c3cdb2163f6010.tx
 create mode 100644 data/transactions/mvc/202/202058/d94515c55bd968f54a4d62a9f77906239d8e379ebbfc11dbd0ef60b83c3cd852.meta.json
 create mode 100644 data/transactions/mvc/202/202058/d94515c55bd968f54a4d62a9f77906239d8e379ebbfc11dbd0ef60b83c3cd852.tx
 create mode 100644 data/transactions/mvc/202/202058/dc5a6cfb6269ede4adcd884a9498c0d0f1a810e35e086f097541f9b207f0b517.meta.json
 create mode 100644 data/transactions/mvc/202/202058/dc5a6cfb6269ede4adcd884a9498c0d0f1a810e35e086f097541f9b207f0b517.tx
 create mode 100644 data/transactions/mvc/202/202058/e13d51e2afeda5f39a92f471f467c87781af55897ac77424a6e0ec70f9268bf0.meta.json
 create mode 100644 data/transactions/mvc/202/202058/e13d51e2afeda5f39a92f471f467c87781af55897ac77424a6e0ec70f9268bf0.tx
 create mode 100644 data/transactions/mvc/202/202058/e3542027fd3520c6d06d03ef474a544716802f49af406c1493a90c5b69399c5f.meta.json
 create mode 100644 data/transactions/mvc/202/202058/e3542027fd3520c6d06d03ef474a544716802f49af406c1493a90c5b69399c5f.tx
 create mode 100644 data/transactions/mvc/202/202058/eb4921f57a62601003654f8114b42fc36b2fe119f5dac9e8a0d3703abc45a096.meta.json
 create mode 100644 data/transactions/mvc/202/202058/eb4921f57a62601003654f8114b42fc36b2fe119f5dac9e8a0d3703abc45a096.tx
 create mode 100644 data/transactions/mvc/202/202058/ed639d2df4ca16fef39097e303f7f9b6911c09fe69b8164ab65453d5314c61a9.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ed639d2df4ca16fef39097e303f7f9b6911c09fe69b8164ab65453d5314c61a9.tx
 create mode 100644 data/transactions/mvc/202/202058/ee645fa7f969305b0d5cd91f484637e89821f3c9a906a6d3d4bcd535e931ce85.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ee645fa7f969305b0d5cd91f484637e89821f3c9a906a6d3d4bcd535e931ce85.tx
 create mode 100644 data/transactions/mvc/202/202058/ee897bf2d1b2df1708c0f5b82e41a693c33732298ebbf7573bac5faea119e41e.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ee897bf2d1b2df1708c0f5b82e41a693c33732298ebbf7573bac5faea119e41e.tx
 create mode 100644 data/transactions/mvc/202/202058/eee0c7817da4bbada78ccd9291e3b2d648c932e076b619877c486041e20e65c4.meta.json
 create mode 100644 data/transactions/mvc/202/202058/eee0c7817da4bbada78ccd9291e3b2d648c932e076b619877c486041e20e65c4.tx
 create mode 100644 data/transactions/mvc/202/202058/efa8932ebd96aab14cf1ab2aae0771474bc9fd8694cbd729c443f076be3768ee.meta.json
 create mode 100644 data/transactions/mvc/202/202058/efa8932ebd96aab14cf1ab2aae0771474bc9fd8694cbd729c443f076be3768ee.tx
 create mode 100644 data/transactions/mvc/202/202058/f8e27f7f8b68bdf92c9a3e14e6b68b2cf5fa87e604588908c2e94c6d5379740d.meta.json
 create mode 100644 data/transactions/mvc/202/202058/f8e27f7f8b68bdf92c9a3e14e6b68b2cf5fa87e604588908c2e94c6d5379740d.tx
 create mode 100644 data/transactions/mvc/202/202058/fc6bca29236ebdd6de9f29052cbfe54d6ac7c8c73091afb38af8017ea6a1f32c.meta.json
 create mode 100644 data/transactions/mvc/202/202058/fc6bca29236ebdd6de9f29052cbfe54d6ac7c8c73091afb38af8017ea6a1f32c.tx
 create mode 100644 data/transactions/mvc/202/202058/ff1b7464a069983f0e1d2e3a16a42a78574987ba0f370053fb319c03a2add300.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ff1b7464a069983f0e1d2e3a16a42a78574987ba0f370053fb319c03a2add300.tx
 create mode 100644 data/transactions/mvc/202/202058/ffd003c7287c4fd912612cabd4ef0f03e5ed5482fc649fa8d7cce2629428d867.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ffd003c7287c4fd912612cabd4ef0f03e5ed5482fc649fa8d7cce2629428d867.tx
Enumerating objects: 228, done.
Counting objects:   0% (1/228)Counting objects:   1% (3/228)Counting objects:   2% (5/228)Counting objects:   3% (7/228)Counting objects:   4% (10/228)Counting objects:   5% (12/228)Counting objects:   6% (14/228)Counting objects:   7% (16/228)Counting objects:   8% (19/228)Counting objects:   9% (21/228)Counting objects:  10% (23/228)Counting objects:  11% (26/228)Counting objects:  12% (28/228)Counting objects:  13% (30/228)Counting objects:  14% (32/228)Counting objects:  15% (35/228)Counting objects:  16% (37/228)Counting objects:  17% (39/228)Counting objects:  18% (42/228)Counting objects:  19% (44/228)Counting objects:  20% (46/228)Counting objects:  21% (48/228)Counting objects:  22% (51/228)Counting objects:  23% (53/228)Counting objects:  24% (55/228)Counting objects:  25% (57/228)Counting objects:  26% (60/228)Counting objects:  27% (62/228)Counting objects:  28% (64/228)Counting objects:  29% (67/228)Counting objects:  30% (69/228)Counting objects:  31% (71/228)Counting objects:  32% (73/228)Counting objects:  33% (76/228)Counting objects:  34% (78/228)Counting objects:  35% (80/228)Counting objects:  36% (83/228)Counting objects:  37% (85/228)Counting objects:  38% (87/228)Counting objects:  39% (89/228)Counting objects:  40% (92/228)Counting objects:  41% (94/228)Counting objects:  42% (96/228)Counting objects:  43% (99/228)Counting objects:  44% (101/228)Counting objects:  45% (103/228)Counting objects:  46% (105/228)Counting objects:  47% (108/228)Counting objects:  48% (110/228)Counting objects:  49% (112/228)Counting objects:  50% (114/228)Counting objects:  51% (117/228)Counting objects:  52% (119/228)Counting objects:  53% (121/228)Counting objects:  54% (124/228)Counting objects:  55% (126/228)Counting objects:  56% (128/228)Counting objects:  57% (130/228)Counting objects:  58% (133/228)Counting objects:  59% (135/228)Counting objects:  60% (137/228)Counting objects:  61% (140/228)Counting objects:  62% (142/228)Counting objects:  63% (144/228)Counting objects:  64% (146/228)Counting objects:  65% (149/228)Counting objects:  66% (151/228)Counting objects:  67% (153/228)Counting objects:  68% (156/228)Counting objects:  69% (158/228)Counting objects:  70% (160/228)Counting objects:  71% (162/228)Counting objects:  72% (165/228)Counting objects:  73% (167/228)Counting objects:  74% (169/228)Counting objects:  75% (171/228)Counting objects:  76% (174/228)Counting objects:  77% (176/228)Counting objects:  78% (178/228)Counting objects:  79% (181/228)Counting objects:  80% (183/228)Counting objects:  81% (185/228)Counting objects:  82% (187/228)Counting objects:  83% (190/228)Counting objects:  84% (192/228)Counting objects:  85% (194/228)Counting objects:  86% (197/228)Counting objects:  87% (199/228)Counting objects:  88% (201/228)Counting objects:  89% (203/228)Counting objects:  90% (206/228)Counting objects:  91% (208/228)Counting objects:  92% (210/228)Counting objects:  93% (213/228)Counting objects:  94% (215/228)Counting objects:  95% (217/228)Counting objects:  96% (219/228)Counting objects:  97% (222/228)Counting objects:  98% (224/228)Counting objects:  99% (226/228)Counting objects: 100% (228/228)Counting objects: 100% (228/228), done.
Delta compression using up to 2 threads
Compressing objects:   0% (1/214)Compressing objects:   1% (3/214)Compressing objects:   2% (5/214)Compressing objects:   3% (7/214)Compressing objects:   4% (9/214)Compressing objects:   5% (11/214)Compressing objects:   6% (13/214)Compressing objects:   7% (15/214)Compressing objects:   8% (18/214)Compressing objects:   9% (20/214)Compressing objects:  10% (22/214)Compressing objects:  11% (24/214)Compressing objects:  12% (26/214)Compressing objects:  13% (28/214)Compressing objects:  14% (30/214)Compressing objects:  15% (33/214)Compressing objects:  16% (35/214)Compressing objects:  17% (37/214)Compressing objects:  18% (39/214)Compressing objects:  19% (41/214)Compressing objects:  20% (43/214)Compressing objects:  21% (45/214)Compressing objects:  22% (48/214)Compressing objects:  23% (50/214)Compressing objects:  24% (52/214)Compressing objects:  25% (54/214)Compressing objects:  26% (56/214)Compressing objects:  27% (58/214)Compressing objects:  28% (60/214)Compressing objects:  29% (63/214)Compressing objects:  30% (65/214)Compressing objects:  31% (67/214)Compressing objects:  32% (69/214)Compressing objects:  33% (71/214)Compressing objects:  34% (73/214)Compressing objects:  35% (75/214)Compressing objects:  36% (78/214)Compressing objects:  37% (80/214)Compressing objects:  38% (82/214)Compressing objects:  39% (84/214)Compressing objects:  40% (86/214)Compressing objects:  41% (88/214)Compressing objects:  42% (90/214)Compressing objects:  43% (93/214)Compressing objects:  44% (95/214)Compressing objects:  45% (97/214)Compressing objects:  46% (99/214)Compressing objects:  47% (101/214)Compressing objects:  48% (103/214)Compressing objects:  49% (105/214)Compressing objects:  50% (107/214)Compressing objects:  51% (110/214)Compressing objects:  52% (112/214)Compressing objects:  53% (114/214)Compressing objects:  54% (116/214)Compressing objects:  55% (118/214)Compressing objects:  56% (120/214)Compressing objects:  57% (122/214)Compressing objects:  58% (125/214)Compressing objects:  59% (127/214)Compressing objects:  60% (129/214)Compressing objects:  61% (131/214)Compressing objects:  62% (133/214)Compressing objects:  63% (135/214)Compressing objects:  64% (137/214)Compressing objects:  65% (140/214)Compressing objects:  66% (142/214)Compressing objects:  67% (144/214)Compressing objects:  68% (146/214)Compressing objects:  69% (148/214)Compressing objects:  70% (150/214)Compressing objects:  71% (152/214)Compressing objects:  72% (155/214)Compressing objects:  73% (157/214)Compressing objects:  74% (159/214)Compressing objects:  75% (161/214)Compressing objects:  76% (163/214)Compressing objects:  77% (165/214)Compressing objects:  78% (167/214)Compressing objects:  79% (170/214)Compressing objects:  80% (172/214)Compressing objects:  81% (174/214)Compressing objects:  82% (176/214)Compressing objects:  83% (178/214)Compressing objects:  84% (180/214)Compressing objects:  85% (182/214)Compressing objects:  86% (185/214)Compressing objects:  87% (187/214)Compressing objects:  88% (189/214)Compressing objects:  89% (191/214)Compressing objects:  90% (193/214)Compressing objects:  91% (195/214)Compressing objects:  92% (197/214)Compressing objects:  93% (200/214)Compressing objects:  94% (202/214)Compressing objects:  95% (204/214)Compressing objects:  96% (206/214)Compressing objects:  97% (208/214)Compressing objects:  98% (210/214)Compressing objects:  99% (212/214)Compressing objects: 100% (214/214)Compressing objects: 100% (214/214), done.
Writing objects:   0% (1/214)Writing objects:   1% (3/214)Writing objects:   2% (5/214)Writing objects:   3% (7/214)Writing objects:   4% (9/214)Writing objects:   5% (11/214)Writing objects:   6% (13/214)Writing objects:   7% (15/214)Writing objects:   8% (18/214)Writing objects:   9% (20/214)Writing objects:  10% (22/214)Writing objects:  11% (24/214)Writing objects:  12% (26/214)Writing objects:  13% (29/214)Writing objects:  14% (30/214)Writing objects:  15% (33/214)Writing objects:  16% (35/214)Writing objects:  17% (38/214)Writing objects:  18% (39/214)Writing objects:  19% (41/214)Writing objects:  20% (43/214)Writing objects:  21% (45/214)Writing objects:  22% (48/214)Writing objects:  23% (50/214)Writing objects:  24% (53/214)Writing objects:  25% (54/214)Writing objects:  26% (56/214)Writing objects:  27% (58/214)Writing objects:  28% (60/214)Writing objects:  29% (63/214)Writing objects:  30% (65/214)Writing objects:  31% (67/214)Writing objects:  32% (69/214)Writing objects:  33% (71/214)Writing objects:  34% (73/214)Writing objects:  35% (75/214)Writing objects:  36% (79/214)Writing objects:  37% (80/214)Writing objects:  38% (82/214)Writing objects:  39% (85/214)Writing objects:  40% (86/214)Writing objects:  41% (88/214)Writing objects:  42% (90/214)Writing objects:  43% (93/214)Writing objects:  44% (95/214)Writing objects:  45% (97/214)Writing objects:  46% (99/214)Writing objects:  47% (101/214)Writing objects:  48% (103/214)Writing objects:  49% (105/214)Writing objects:  50% (107/214)Writing objects:  51% (110/214)Writing objects:  52% (112/214)Writing objects:  53% (114/214)Writing objects:  54% (116/214)Writing objects:  55% (118/214)Writing objects:  56% (120/214)Writing objects:  57% (122/214)Writing objects:  58% (125/214)Writing objects:  59% (127/214)Writing objects:  60% (129/214)Writing objects:  61% (131/214)Writing objects:  62% (133/214)Writing objects:  63% (135/214)Writing objects:  64% (137/214)Writing objects:  65% (140/214)Writing objects:  66% (142/214)Writing objects:  67% (144/214)Writing objects:  68% (146/214)Writing objects:  69% (148/214)Writing objects:  70% (150/214)Writing objects:  71% (152/214)Writing objects:  72% (155/214)Writing objects:  73% (157/214)Writing objects:  74% (159/214)Writing objects:  75% (161/214)Writing objects:  76% (163/214)Writing objects:  77% (165/214)Writing objects:  78% (167/214)Writing objects:  79% (170/214)Writing objects:  80% (172/214)Writing objects:  81% (174/214)Writing objects:  82% (176/214)Writing objects:  83% (178/214)Writing objects:  84% (180/214)Writing objects:  85% (182/214)Writing objects:  86% (185/214)Writing objects:  87% (187/214)Writing objects:  88% (189/214)Writing objects:  89% (191/214)Writing objects:  90% (193/214)Writing objects:  91% (195/214)Writing objects:  92% (197/214)Writing objects:  93% (200/214)Writing objects:  94% (202/214)Writing objects:  95% (204/214)Writing objects:  96% (206/214)Writing objects:  97% (208/214)Writing objects:  98% (210/214)Writing objects:  99% (212/214)Writing objects: 100% (214/214)Writing objects: 100% (214/214), 1.56 MiB | 7.20 MiB/s, done.
Total 214 (delta 109), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/109)[Kremote: Resolving deltas:   1% (2/109)[Kremote: Resolving deltas:   2% (3/109)[Kremote: Resolving deltas:   3% (4/109)[Kremote: Resolving deltas:   4% (5/109)[Kremote: Resolving deltas:   5% (6/109)[Kremote: Resolving deltas:   6% (7/109)[Kremote: Resolving deltas:   7% (8/109)[Kremote: Resolving deltas:   8% (9/109)[Kremote: Resolving deltas:   9% (10/109)[Kremote: Resolving deltas:  10% (11/109)[Kremote: Resolving deltas:  11% (12/109)[Kremote: Resolving deltas:  12% (14/109)[Kremote: Resolving deltas:  13% (15/109)[Kremote: Resolving deltas:  14% (16/109)[Kremote: Resolving deltas:  15% (17/109)[Kremote: Resolving deltas:  16% (18/109)[Kremote: Resolving deltas:  17% (19/109)[Kremote: Resolving deltas:  18% (20/109)[Kremote: Resolving deltas:  19% (21/109)[Kremote: Resolving deltas:  20% (22/109)[Kremote: Resolving deltas:  21% (23/109)[Kremote: Resolving deltas:  22% (24/109)[Kremote: Resolving deltas:  23% (26/109)[Kremote: Resolving deltas:  24% (27/109)[Kremote: Resolving deltas:  25% (28/109)[Kremote: Resolving deltas:  26% (29/109)[Kremote: Resolving deltas:  27% (30/109)[Kremote: Resolving deltas:  28% (31/109)[Kremote: Resolving deltas:  29% (32/109)[Kremote: Resolving deltas:  30% (33/109)[Kremote: Resolving deltas:  31% (34/109)[Kremote: Resolving deltas:  32% (35/109)[Kremote: Resolving deltas:  33% (36/109)[Kremote: Resolving deltas:  34% (38/109)[Kremote: Resolving deltas:  35% (39/109)[Kremote: Resolving deltas:  36% (40/109)[Kremote: Resolving deltas:  37% (41/109)[Kremote: Resolving deltas:  38% (42/109)[Kremote: Resolving deltas:  39% (43/109)[Kremote: Resolving deltas:  40% (44/109)[Kremote: Resolving deltas:  41% (45/109)[Kremote: Resolving deltas:  42% (46/109)[Kremote: Resolving deltas:  43% (47/109)[Kremote: Resolving deltas:  44% (48/109)[Kremote: Resolving deltas:  45% (50/109)[Kremote: Resolving deltas:  46% (51/109)[Kremote: Resolving deltas:  47% (52/109)[Kremote: Resolving deltas:  48% (53/109)[Kremote: Resolving deltas:  49% (54/109)[Kremote: Resolving deltas:  50% (55/109)[Kremote: Resolving deltas:  51% (56/109)[Kremote: Resolving deltas:  52% (57/109)[Kremote: Resolving deltas:  53% (58/109)[Kremote: Resolving deltas:  54% (59/109)[Kremote: Resolving deltas:  55% (60/109)[Kremote: Resolving deltas:  56% (62/109)[Kremote: Resolving deltas:  57% (63/109)[Kremote: Resolving deltas:  58% (64/109)[Kremote: Resolving deltas:  59% (65/109)[Kremote: Resolving deltas:  60% (66/109)[Kremote: Resolving deltas:  61% (67/109)[Kremote: Resolving deltas:  62% (68/109)[Kremote: Resolving deltas:  63% (69/109)[Kremote: Resolving deltas:  64% (70/109)[Kremote: Resolving deltas:  65% (71/109)[Kremote: Resolving deltas:  66% (72/109)[Kremote: Resolving deltas:  67% (74/109)[Kremote: Resolving deltas:  68% (75/109)[Kremote: Resolving deltas:  69% (76/109)[Kremote: Resolving deltas:  70% (77/109)[Kremote: Resolving deltas:  71% (78/109)[Kremote: Resolving deltas:  72% (79/109)[Kremote: Resolving deltas:  73% (80/109)[Kremote: Resolving deltas:  74% (81/109)[Kremote: Resolving deltas:  75% (82/109)[Kremote: Resolving deltas:  76% (83/109)[Kremote: Resolving deltas:  77% (84/109)[Kremote: Resolving deltas:  78% (86/109)[Kremote: Resolving deltas:  79% (87/109)[Kremote: Resolving deltas:  80% (88/109)[Kremote: Resolving deltas:  81% (89/109)[Kremote: Resolving deltas:  82% (90/109)[Kremote: Resolving deltas:  83% (91/109)[Kremote: Resolving deltas:  84% (92/109)[Kremote: Resolving deltas:  85% (93/109)[Kremote: Resolving deltas:  86% (94/109)[Kremote: Resolving deltas:  87% (95/109)[Kremote: Resolving deltas:  88% (96/109)[Kremote: Resolving deltas:  89% (98/109)[Kremote: Resolving deltas:  90% (99/109)[Kremote: Resolving deltas:  91% (100/109)[Kremote: Resolving deltas:  92% (101/109)[Kremote: Resolving deltas:  93% (102/109)[Kremote: Resolving deltas:  94% (103/109)[Kremote: Resolving deltas:  95% (104/109)[Kremote: Resolving deltas:  96% (105/109)[Kremote: Resolving deltas:  97% (106/109)[Kremote: Resolving deltas:  98% (107/109)[Kremote: Resolving deltas:  99% (108/109)[Kremote: Resolving deltas: 100% (109/109)[Kremote: Resolving deltas: 100% (109/109), completed with 11 local objects.[K
To github.com:johnrigler/chisel_2026.git
   ec28e4738..bf69caeb1  HEAD -> main
Published checkpoint: (202058, 201)
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC scan slice: 2026-12-12T06:50:52+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "startOrdinal": 201,
  "nextOrdinal": 281,
  "enumerated": 281,
  "verified": 80,
  "selected": 79,
  "selectedTxids": [
    "f2f6c6f23523616cae0db96c69f0344589a812c9603616d929d9c4ceccd12291",
    "236771ea360920c4bd77a68e78030ee3b403bcc6bf384924b632b3926f9cf248",
    "73182abfc72f84fb01eb71a0109e66af9cb3d4f7750b8e28c9caa42dd45d39c2",
    "410b3d8d2ca4346bc4ab1a9cf111129b4d2e838a66b89b88348bef8ad1d068f7",
    "741209d43dba1c5ba6a368301a0a6f6a6443e5da3d5dc1a95819918a9e61cc06",
    "54392ff51b0f24a17bc94167f01d28f05b6b50691e982d0d52ec930d6bc2d23b",
    "ba183058433b55a694f79296f4e2581340d400f078e336c1c802dc79ac3566e9",
    "b3635022216bbdbaa359953a4670a20f111d35d4a2e44775ad3df5bbc99b6aab",
    "f8d15626a6d66b5a342d2030531ffc13b09b1d79075d0557127425264d2a69ae",
    "292739f65bb07688457a634b62819390d93bf4d4c058652825a462fcfe374fb6",
    "fbdf026f7dcc3149cecd436310729564b3030c43b42522cc554600f7fee26617",
    "cc1211fe721043b4761f4af1c4ad0986f2edd0f44b16e1c7b4636ca19368a4ab",
    "e106e185e15375ece2f6c604644ffa593c1d3f19eda45a2f4ac115dce709e165",
    "15cb494f4484a3ad934274976c37649e26391252b52cf34a56e56617bd0240cb",
    "2b2c93360668681e0e6790d86387a2e61e67b286b172c6d13f4b736192fdeb20",
    "76cf1a057a2f43e6bf3675887ceb76f843d760a1320fa399b7441fb80eff40d2",
    "448a06ab218fa77b29e436d7239aa632ec00e1b2e842726aca27404ed5fb5847",
    "404329958256c5b97b753eff77391f22337b2a18678feb0eeced0b0b191bdbca",
    "3129ffa549caf99d440297164a95afdbe9cbebbbe01d43cbbe57ce2d62b8e23f",
    "26c6b9e01657cfe32d4a948ea02e1e3b0b3e08fe30494c1ad44c0943ac8275e1",
    "cb001dff23c2b010bc88cb3b62973a570d552d08cee209960dad577dec83cfef",
    "0c69e77d7c4c7acd6422bdc2bec8d19786960121c0f7b869576929f7567dd466",
    "ff94d36c58b694072853d0a99ac7d1d68c7fa77171308af3a04a63705b770360",
    "9ec249cb6ada966dab85480ab7f90306ae674a1c9d1949dfab475e5af5510dac",
    "9e8d5083e4a4a1300c082f14adabadfb4b78301bea23245eb4802c63bee31fb7",
    "4a9cdc3759217d5facdd0981f522d145abcba9c9f41ac8b80ff0a2441aa86fa5",
    "940a8bed5ae915c4047a318ff5fca85fd9cb5d51225760c1ff387e534ee52b5c",
    "047d4257662764e39d89c1b49f6c387ee3d67afd6aff8464edecad2ca2329e46",
    "1236a3cccab5470777965dbb9375c6a49aea184ed7a0e65e4640106ff4dd8b3b",
    "c11ac8010e2a8b72f434b39500d24385abe1ed5bbc89979003b880655b58b1e7",
    "ee3df21ac1e6eabe301907c7c5cd4001de9f0595fbbb2e7b5dae44225008d948",
    "ee19a5a58104e1e9a5763c99617f15124b3271a4b6b1e832d6f4186807e75beb",
    "54fbf1bab3afd465755813152d20831fe41df43858b66f1326473835ab2fe71a",
    "a9da23de913bb0087006367a60202aeaeaaf780aaafc20819acb1b66c82f65e7",
    "ccd8dbd8a8d6757e9f64b7cf53c31280c4440cc314a8038734ea101d09e99319",
    "5afca16e4260a50ce95f5b536de2b2194209d920a81615d1f66f6f886ce53e41",
    "01f71df081d1a922669c80a2cc4b65e4ee90501619e1e36a59586d961bd3cc9b",
    "2f9c9bde55d135b3fec9f226be49dc3390493dd39c6fa37907ef4822880539c1",
    "185bbcff7ff82555ad531fa08d289c981cd88c067028f39e72504ea03e700c83",
    "38c941ae08eb926502b2a587d2ee559f16c221fb03018c59937fa3d0d5659972",
    "dccd05877598a1b796acebea96c4eaa50046b7f0ef9650f74b6634bb28af6640",
    "ac66d9118358a40d89be7e1fae2ec267af3a487a5faeee428eb87869c99377bd",
    "7d6581a4b81e571ac92e9802c3bed2c847bf1437f22257fda5ef525ec0d06b91",
    "fe5024e26f67494e867bc59b3681c76d6b2a7c0e5fbd8b85186ebae3ffa862b5",
    "b00237a6a5636b968e15e20cfb01fdafb07ad910a6b9ceb24715e0fe8ca297a7",
    "d6488501135d114bff9e07b87107f0d0c86143b69f49148a2b8a167d7dd8dee4",
    "6a1090b7b174b894b26c28b5122709b171c66588c4e491e5df78630b67ea563b",
    "698af1ba9ed10f50bf416e992b4637dc86ebf4a470295a7838be2f2a666eadca",
    "bcdeee97f81dbbdf2bc0ea16299bcbb58b07746f64330a44392ba37a77412685",
    "8bfe909a09374e9735a994e0c92e96e8ef34be8858a5ae4746a61c63549fed9f",
    "ada5aef453a6e67081f8963bdb7c38bf51905ad4c11ba0fed7c2dc90aa2eb4be",
    "21c2b57d0bd3d5c0d71ce0ca168d726d4f58e7e6d1291cb105e83e9ea6ebf4d5",
    "31dec7bf9284071da0e480b8ffe8cc35f384d5f97ce32a326ec79c991cb93cdb",
    "97eceeb3d3ec2abdd5265bfb7a82c06fdf35d7b03329ea1c8fe381b2117a83cd",
    "8423a619b61de3b2e4a3a99f8f95122756c919018793a7549f4079ace75dfecf",
    "f2326b84de8b8f28e2de9eaf133264b1501222746ce9a8422e43dc759f8c05fd",
    "8743b514496595705ab043c84ee6c4bf3547d5593cfb63f1f729204f0f4ee307",
    "419249e9499f388940d17adc475812eaa5555f55f4979ce89d501efba79e1bf3",
    "7596943ccf6ef09d9d099b58a08097bc476c210a894d2261542e2e42d6d2c1d6",
    "4fcb0dae1b83b2e6b08c646d9b052ccd21d76bc33f26141f735e9ce5c638e66b",
    "dfa4a63adc3468ffc1c8d8e1e4e5359ca86029fb1eba00d339bea63fa1fd3ba5",
    "f9f35ee8c68ab1f424f756b29aa42cc3cbe647b4bf8e5499a0e7c42a6196258d",
    "9809997355cf5c65fe0a68cf3f3d2bd92ea30a4dd112d0e3354392abedc1c549",
    "b2ca05c77e0e112a9942cdd7ac685ccaa814eb5450631f22d9dce3185575b681",
    "7c8eb9a76413267d143f72712a4cd1fd9c9d0b15aec2be9f9bf08b33dbf69db8",
    "02dd5544743a6740592bae09d741c4917c7c140b2726d095cfa06c2b7ab0dd38",
    "937cd2b199e69e59b5d6cded456d1823a4d864dc4cba464cf57c8a707a05c7f4",
    "d582e4099f8d033b43f419e5c95f1844172e8eba4dff9b9631ff85613205ec8b",
    "3745319265d217d8890868c78574fd75faa796c6078872e8ea0108dc13ba389e",
    "7d73d677f89b5013384356a7d14d6f8c76f09da22f2d1f305c2d743729e37f88",
    "1a84c54eacb908da234a6b163cc9617826b2daf2650df8b01f21f2141460d557",
    "2728479056ee075e86c4ea73f37d58b599271a649e5dacd14a9c5701547d0a64",
    "4e2b3ba5ceccbb75007a94f37ea52401bca14698fcbcec6face8eba5ee5e346d",
    "9756cb872d4f91c520370b16fef651b16b925cdbb61b424af3196bbc9769ab72",
    "1f7bd8b4c303be196878638800d632182dfc21d0a2effe4837f6e4fc38e68214",
    "611217cb6e68a01d0d16a400ff75493df4c76b0e2e2fc8703de1ff24c746ac16",
    "1fd6c9fd9ac9f2e668e8fe861bf20acbb364f104f50d89e7b3ed0731d1328d42",
    "75c34f470bc3d9b035f539c9f09cf98dcbdf61db253a24e40b3c50582eb8c00a",
    "4202c345f6d2d44efe478115ff71424f73b1d45a7221eea76a6d335f6fc90ac7"
  ],
  "unavailable": [],
  "observations": [
    {
      "ordinal": 201,
      "txid": "f2f6c6f23523616cae0db96c69f0344589a812c9603616d929d9c4ceccd12291",
      "size": 2692,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 202,
      "txid": "236771ea360920c4bd77a68e78030ee3b403bcc6bf384924b632b3926f9cf248",
      "size": 3819,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 203,
      "txid": "73182abfc72f84fb01eb71a0109e66af9cb3d4f7750b8e28c9caa42dd45d39c2",
      "size": 2562,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 204,
      "txid": "410b3d8d2ca4346bc4ab1a9cf111129b4d2e838a66b89b88348bef8ad1d068f7",
      "size": 71611,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 205,
      "txid": "741209d43dba1c5ba6a368301a0a6f6a6443e5da3d5dc1a95819918a9e61cc06",
      "size": 1349,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 206,
      "txid": "54392ff51b0f24a17bc94167f01d28f05b6b50691e982d0d52ec930d6bc2d23b",
      "size": 1441,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 207,
      "txid": "ba183058433b55a694f79296f4e2581340d400f078e336c1c802dc79ac3566e9",
      "size": 1652,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 208,
      "txid": "b3635022216bbdbaa359953a4670a20f111d35d4a2e44775ad3df5bbc99b6aab",
      "size": 1588,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 209,
      "txid": "f8d15626a6d66b5a342d2030531ffc13b09b1d79075d0557127425264d2a69ae",
      "size": 622,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 210,
      "txid": "292739f65bb07688457a634b62819390d93bf4d4c058652825a462fcfe374fb6",
      "size": 1035,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 211,
      "txid": "fbdf026f7dcc3149cecd436310729564b3030c43b42522cc554600f7fee26617",
      "size": 823,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 212,
      "txid": "cc1211fe721043b4761f4af1c4ad0986f2edd0f44b16e1c7b4636ca19368a4ab",
      "size": 629,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 213,
      "txid": "e106e185e15375ece2f6c604644ffa593c1d3f19eda45a2f4ac115dce709e165",
      "size": 824,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 214,
      "txid": "15cb494f4484a3ad934274976c37649e26391252b52cf34a56e56617bd0240cb",
      "size": 631,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 215,
      "txid": "2b2c93360668681e0e6790d86387a2e61e67b286b172c6d13f4b736192fdeb20",
      "size": 449,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 216,
      "txid": "76cf1a057a2f43e6bf3675887ceb76f843d760a1320fa399b7441fb80eff40d2",
      "size": 1591,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 217,
      "txid": "448a06ab218fa77b29e436d7239aa632ec00e1b2e842726aca27404ed5fb5847",
      "size": 2177,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 218,
      "txid": "404329958256c5b97b753eff77391f22337b2a18678feb0eeced0b0b191bdbca",
      "size": 1072,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 219,
      "txid": "3129ffa549caf99d440297164a95afdbe9cbebbbe01d43cbbe57ce2d62b8e23f",
      "size": 1390,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 220,
      "txid": "26c6b9e01657cfe32d4a948ea02e1e3b0b3e08fe30494c1ad44c0943ac8275e1",
      "size": 2959,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 221,
      "txid": "cb001dff23c2b010bc88cb3b62973a570d552d08cee209960dad577dec83cfef",
      "size": 4804,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 222,
      "txid": "0c69e77d7c4c7acd6422bdc2bec8d19786960121c0f7b869576929f7567dd466",
      "size": 1479,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 223,
      "txid": "ff94d36c58b694072853d0a99ac7d1d68c7fa77171308af3a04a63705b770360",
      "size": 641,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 224,
      "txid": "9ec249cb6ada966dab85480ab7f90306ae674a1c9d1949dfab475e5af5510dac",
      "size": 5035,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 225,
      "txid": "9e8d5083e4a4a1300c082f14adabadfb4b78301bea23245eb4802c63bee31fb7",
      "size": 602,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 226,
      "txid": "4a9cdc3759217d5facdd0981f522d145abcba9c9f41ac8b80ff0a2441aa86fa5",
      "size": 2295,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 227,
      "txid": "940a8bed5ae915c4047a318ff5fca85fd9cb5d51225760c1ff387e534ee52b5c",
      "size": 5146,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 228,
      "txid": "047d4257662764e39d89c1b49f6c387ee3d67afd6aff8464edecad2ca2329e46",
      "size": 622,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 229,
      "txid": "1236a3cccab5470777965dbb9375c6a49aea184ed7a0e65e4640106ff4dd8b3b",
      "size": 2265,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 230,
      "txid": "c11ac8010e2a8b72f434b39500d24385abe1ed5bbc89979003b880655b58b1e7",
      "size": 7130,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 231,
      "txid": "ee3df21ac1e6eabe301907c7c5cd4001de9f0595fbbb2e7b5dae44225008d948",
      "size": 4570,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 232,
      "txid": "ee19a5a58104e1e9a5763c99617f15124b3271a4b6b1e832d6f4186807e75beb",
      "size": 601,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 233,
      "txid": "54fbf1bab3afd465755813152d20831fe41df43858b66f1326473835ab2fe71a",
      "size": 4013,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 234,
      "txid": "a9da23de913bb0087006367a60202aeaeaaf780aaafc20819acb1b66c82f65e7",
      "size": 5288,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 235,
      "txid": "ccd8dbd8a8d6757e9f64b7cf53c31280c4440cc314a8038734ea101d09e99319",
      "size": 2467,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 236,
      "txid": "5afca16e4260a50ce95f5b536de2b2194209d920a81615d1f66f6f886ce53e41",
      "size": 5357,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 237,
      "txid": "01f71df081d1a922669c80a2cc4b65e4ee90501619e1e36a59586d961bd3cc9b",
      "size": 2094,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 238,
      "txid": "2f9c9bde55d135b3fec9f226be49dc3390493dd39c6fa37907ef4822880539c1",
      "size": 8676,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 239,
      "txid": "185bbcff7ff82555ad531fa08d289c981cd88c067028f39e72504ea03e700c83",
      "size": 577,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 240,
      "txid": "38c941ae08eb926502b2a587d2ee559f16c221fb03018c59937fa3d0d5659972",
      "size": 5931,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 241,
      "txid": "dccd05877598a1b796acebea96c4eaa50046b7f0ef9650f74b6634bb28af6640",
      "size": 3482,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 242,
      "txid": "ac66d9118358a40d89be7e1fae2ec267af3a487a5faeee428eb87869c99377bd",
      "size": 3710,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 243,
      "txid": "7d6581a4b81e571ac92e9802c3bed2c847bf1437f22257fda5ef525ec0d06b91",
      "size": 12450,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 244,
      "txid": "fe5024e26f67494e867bc59b3681c76d6b2a7c0e5fbd8b85186ebae3ffa862b5",
      "size": 6938,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 245,
      "txid": "b00237a6a5636b968e15e20cfb01fdafb07ad910a6b9ceb24715e0fe8ca297a7",
      "size": 2094,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 246,
      "txid": "d6488501135d114bff9e07b87107f0d0c86143b69f49148a2b8a167d7dd8dee4",
      "size": 2093,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 247,
      "txid": "6a1090b7b174b894b26c28b5122709b171c66588c4e491e5df78630b67ea563b",
      "size": 602,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 248,
      "txid": "698af1ba9ed10f50bf416e992b4637dc86ebf4a470295a7838be2f2a666eadca",
      "size": 4697,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 249,
      "txid": "bcdeee97f81dbbdf2bc0ea16299bcbb58b07746f64330a44392ba37a77412685",
      "size": 3737,
      "selectionReasons": [
        "transaction-size"
      ],
      "preserved": true
    },
    {
      "ordinal": 250,
      "txid": "8bfe909a09374e9735a994e0c92e96e8ef34be8858a5ae4746a61c63549fed9f",
      "size": 601,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 251,
      "txid": "ada5aef453a6e67081f8963bdb7c38bf51905ad4c11ba0fed7c2dc90aa2eb4be",
      "size": 3310,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 252,
      "txid": "21c2b57d0bd3d5c0d71ce0ca168d726d4f58e7e6d1291cb105e83e9ea6ebf4d5",
      "size": 3738,
      "selectionReasons": [
        "transaction-size"
      ],
      "preserved": true
    },
    {
      "ordinal": 253,
      "txid": "31dec7bf9284071da0e480b8ffe8cc35f384d5f97ce32a326ec79c991cb93cdb",
      "size": 3909,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 254,
      "txid": "97eceeb3d3ec2abdd5265bfb7a82c06fdf35d7b03329ea1c8fe381b2117a83cd",
      "size": 602,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 255,
      "txid": "8423a619b61de3b2e4a3a99f8f95122756c919018793a7549f4079ace75dfecf",
      "size": 6073,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 256,
      "txid": "f2326b84de8b8f28e2de9eaf133264b1501222746ce9a8422e43dc759f8c05fd",
      "size": 5535,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 257,
      "txid": "8743b514496595705ab043c84ee6c4bf3547d5593cfb63f1f729204f0f4ee307",
      "size": 3830,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 258,
      "txid": "419249e9499f388940d17adc475812eaa5555f55f4979ce89d501efba79e1bf3",
      "size": 3458,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 259,
      "txid": "7596943ccf6ef09d9d099b58a08097bc476c210a894d2261542e2e42d6d2c1d6",
      "size": 3738,
      "selectionReasons": [
        "transaction-size"
      ],
      "preserved": true
    },
    {
      "ordinal": 260,
      "txid": "4fcb0dae1b83b2e6b08c646d9b052ccd21d76bc33f26141f735e9ce5c638e66b",
      "size": 622,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 261,
      "txid": "dfa4a63adc3468ffc1c8d8e1e4e5359ca86029fb1eba00d339bea63fa1fd3ba5",
      "size": 802,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 262,
      "txid": "f9f35ee8c68ab1f424f756b29aa42cc3cbe647b4bf8e5499a0e7c42a6196258d",
      "size": 1853,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 263,
      "txid": "9809997355cf5c65fe0a68cf3f3d2bd92ea30a4dd112d0e3354392abedc1c549",
      "size": 4334,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 264,
      "txid": "e7b1b7a2ee751eaf3e6aec951eb7af0e3af7000f53496677cad1e26ac4ddefcd",
      "size": 225,
      "selectionReasons": [],
      "preserved": false
    },
    {
      "ordinal": 265,
      "txid": "b2ca05c77e0e112a9942cdd7ac685ccaa814eb5450631f22d9dce3185575b681",
      "size": 11635,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 266,
      "txid": "7c8eb9a76413267d143f72712a4cd1fd9c9d0b15aec2be9f9bf08b33dbf69db8",
      "size": 7802,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 267,
      "txid": "02dd5544743a6740592bae09d741c4917c7c140b2726d095cfa06c2b7ab0dd38",
      "size": 5367,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 268,
      "txid": "937cd2b199e69e59b5d6cded456d1823a4d864dc4cba464cf57c8a707a05c7f4",
      "size": 729,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 269,
      "txid": "d582e4099f8d033b43f419e5c95f1844172e8eba4dff9b9631ff85613205ec8b",
      "size": 3689,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 270,
      "txid": "3745319265d217d8890868c78574fd75faa796c6078872e8ea0108dc13ba389e",
      "size": 4334,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 271,
      "txid": "7d73d677f89b5013384356a7d14d6f8c76f09da22f2d1f305c2d743729e37f88",
      "size": 601,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 272,
      "txid": "1a84c54eacb908da234a6b163cc9617826b2daf2650df8b01f21f2141460d557",
      "size": 3394,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 273,
      "txid": "2728479056ee075e86c4ea73f37d58b599271a649e5dacd14a9c5701547d0a64",
      "size": 848,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 274,
      "txid": "4e2b3ba5ceccbb75007a94f37ea52401bca14698fcbcec6face8eba5ee5e346d",
      "size": 577,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 275,
      "txid": "9756cb872d4f91c520370b16fef651b16b925cdbb61b424af3196bbc9769ab72",
      "size": 3246,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 276,
      "txid": "1f7bd8b4c303be196878638800d632182dfc21d0a2effe4837f6e4fc38e68214",
      "size": 4270,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 277,
      "txid": "611217cb6e68a01d0d16a400ff75493df4c76b0e2e2fc8703de1ff24c746ac16",
      "size": 622,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 278,
      "txid": "1fd6c9fd9ac9f2e668e8fe861bf20acbb364f104f50d89e7b3ed0731d1328d42",
      "size": 5111,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 279,
      "txid": "75c34f470bc3d9b035f539c9f09cf98dcbdf61db253a24e40b3c50582eb8c00a",
      "size": 5274,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 280,
      "txid": "4202c345f6d2d44efe478115ff71424f73b1d45a7221eea76a6d335f6fc90ac7",
      "size": 3290,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    }
  ],
  "stop": "end",
  "complete": false,
  "height": 202058,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "blockHash": "00000000000000041ffb132f3dde7262c51ed8e0b204aac9491f3372249ee76d",
  "blockTime": 1796629777,
  "enumerationComplete": true
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 96 receipts, 3178 selected records
[main 3ca6e58ae] Preserve native MVC selection at 202058:201
 163 files changed, 2665 insertions(+), 212 deletions(-)
 create mode 100644 data/coverage/mvc/202058.json
 create mode 100644 data/coverage/mvc/attempts/202058/95bc86d432d2474aaf50a3ea9755698c.json
 create mode 100644 data/transactions/mvc/202/202058/01f71df081d1a922669c80a2cc4b65e4ee90501619e1e36a59586d961bd3cc9b.meta.json
 create mode 100644 data/transactions/mvc/202/202058/01f71df081d1a922669c80a2cc4b65e4ee90501619e1e36a59586d961bd3cc9b.tx
 create mode 100644 data/transactions/mvc/202/202058/02dd5544743a6740592bae09d741c4917c7c140b2726d095cfa06c2b7ab0dd38.meta.json
 create mode 100644 data/transactions/mvc/202/202058/02dd5544743a6740592bae09d741c4917c7c140b2726d095cfa06c2b7ab0dd38.tx
 create mode 100644 data/transactions/mvc/202/202058/047d4257662764e39d89c1b49f6c387ee3d67afd6aff8464edecad2ca2329e46.meta.json
 create mode 100644 data/transactions/mvc/202/202058/047d4257662764e39d89c1b49f6c387ee3d67afd6aff8464edecad2ca2329e46.tx
 create mode 100644 data/transactions/mvc/202/202058/0c69e77d7c4c7acd6422bdc2bec8d19786960121c0f7b869576929f7567dd466.meta.json
 create mode 100644 data/transactions/mvc/202/202058/0c69e77d7c4c7acd6422bdc2bec8d19786960121c0f7b869576929f7567dd466.tx
 create mode 100644 data/transactions/mvc/202/202058/1236a3cccab5470777965dbb9375c6a49aea184ed7a0e65e4640106ff4dd8b3b.meta.json
 create mode 100644 data/transactions/mvc/202/202058/1236a3cccab5470777965dbb9375c6a49aea184ed7a0e65e4640106ff4dd8b3b.tx
 create mode 100644 data/transactions/mvc/202/202058/15cb494f4484a3ad934274976c37649e26391252b52cf34a56e56617bd0240cb.meta.json
 create mode 100644 data/transactions/mvc/202/202058/15cb494f4484a3ad934274976c37649e26391252b52cf34a56e56617bd0240cb.tx
 create mode 100644 data/transactions/mvc/202/202058/185bbcff7ff82555ad531fa08d289c981cd88c067028f39e72504ea03e700c83.meta.json
 create mode 100644 data/transactions/mvc/202/202058/185bbcff7ff82555ad531fa08d289c981cd88c067028f39e72504ea03e700c83.tx
 create mode 100644 data/transactions/mvc/202/202058/1a84c54eacb908da234a6b163cc9617826b2daf2650df8b01f21f2141460d557.meta.json
 create mode 100644 data/transactions/mvc/202/202058/1a84c54eacb908da234a6b163cc9617826b2daf2650df8b01f21f2141460d557.tx
 create mode 100644 data/transactions/mvc/202/202058/1f7bd8b4c303be196878638800d632182dfc21d0a2effe4837f6e4fc38e68214.meta.json
 create mode 100644 data/transactions/mvc/202/202058/1f7bd8b4c303be196878638800d632182dfc21d0a2effe4837f6e4fc38e68214.tx
 create mode 100644 data/transactions/mvc/202/202058/1fd6c9fd9ac9f2e668e8fe861bf20acbb364f104f50d89e7b3ed0731d1328d42.meta.json
 create mode 100644 data/transactions/mvc/202/202058/1fd6c9fd9ac9f2e668e8fe861bf20acbb364f104f50d89e7b3ed0731d1328d42.tx
 create mode 100644 data/transactions/mvc/202/202058/21c2b57d0bd3d5c0d71ce0ca168d726d4f58e7e6d1291cb105e83e9ea6ebf4d5.meta.json
 create mode 100644 data/transactions/mvc/202/202058/21c2b57d0bd3d5c0d71ce0ca168d726d4f58e7e6d1291cb105e83e9ea6ebf4d5.tx
 create mode 100644 data/transactions/mvc/202/202058/236771ea360920c4bd77a68e78030ee3b403bcc6bf384924b632b3926f9cf248.meta.json
 create mode 100644 data/transactions/mvc/202/202058/236771ea360920c4bd77a68e78030ee3b403bcc6bf384924b632b3926f9cf248.tx
 create mode 100644 data/transactions/mvc/202/202058/26c6b9e01657cfe32d4a948ea02e1e3b0b3e08fe30494c1ad44c0943ac8275e1.meta.json
 create mode 100644 data/transactions/mvc/202/202058/26c6b9e01657cfe32d4a948ea02e1e3b0b3e08fe30494c1ad44c0943ac8275e1.tx
 create mode 100644 data/transactions/mvc/202/202058/2728479056ee075e86c4ea73f37d58b599271a649e5dacd14a9c5701547d0a64.meta.json
 create mode 100644 data/transactions/mvc/202/202058/2728479056ee075e86c4ea73f37d58b599271a649e5dacd14a9c5701547d0a64.tx
 create mode 100644 data/transactions/mvc/202/202058/292739f65bb07688457a634b62819390d93bf4d4c058652825a462fcfe374fb6.meta.json
 create mode 100644 data/transactions/mvc/202/202058/292739f65bb07688457a634b62819390d93bf4d4c058652825a462fcfe374fb6.tx
 create mode 100644 data/transactions/mvc/202/202058/2b2c93360668681e0e6790d86387a2e61e67b286b172c6d13f4b736192fdeb20.meta.json
 create mode 100644 data/transactions/mvc/202/202058/2b2c93360668681e0e6790d86387a2e61e67b286b172c6d13f4b736192fdeb20.tx
 create mode 100644 data/transactions/mvc/202/202058/2f9c9bde55d135b3fec9f226be49dc3390493dd39c6fa37907ef4822880539c1.meta.json
 create mode 100644 data/transactions/mvc/202/202058/2f9c9bde55d135b3fec9f226be49dc3390493dd39c6fa37907ef4822880539c1.tx
 create mode 100644 data/transactions/mvc/202/202058/3129ffa549caf99d440297164a95afdbe9cbebbbe01d43cbbe57ce2d62b8e23f.meta.json
 create mode 100644 data/transactions/mvc/202/202058/3129ffa549caf99d440297164a95afdbe9cbebbbe01d43cbbe57ce2d62b8e23f.tx
 create mode 100644 data/transactions/mvc/202/202058/31dec7bf9284071da0e480b8ffe8cc35f384d5f97ce32a326ec79c991cb93cdb.meta.json
 create mode 100644 data/transactions/mvc/202/202058/31dec7bf9284071da0e480b8ffe8cc35f384d5f97ce32a326ec79c991cb93cdb.tx
 create mode 100644 data/transactions/mvc/202/202058/3745319265d217d8890868c78574fd75faa796c6078872e8ea0108dc13ba389e.meta.json
 create mode 100644 data/transactions/mvc/202/202058/3745319265d217d8890868c78574fd75faa796c6078872e8ea0108dc13ba389e.tx
 create mode 100644 data/transactions/mvc/202/202058/38c941ae08eb926502b2a587d2ee559f16c221fb03018c59937fa3d0d5659972.meta.json
 create mode 100644 data/transactions/mvc/202/202058/38c941ae08eb926502b2a587d2ee559f16c221fb03018c59937fa3d0d5659972.tx
 create mode 100644 data/transactions/mvc/202/202058/404329958256c5b97b753eff77391f22337b2a18678feb0eeced0b0b191bdbca.meta.json
 create mode 100644 data/transactions/mvc/202/202058/404329958256c5b97b753eff77391f22337b2a18678feb0eeced0b0b191bdbca.tx
 create mode 100644 data/transactions/mvc/202/202058/410b3d8d2ca4346bc4ab1a9cf111129b4d2e838a66b89b88348bef8ad1d068f7.meta.json
 create mode 100644 data/transactions/mvc/202/202058/410b3d8d2ca4346bc4ab1a9cf111129b4d2e838a66b89b88348bef8ad1d068f7.tx
 create mode 100644 data/transactions/mvc/202/202058/419249e9499f388940d17adc475812eaa5555f55f4979ce89d501efba79e1bf3.meta.json
 create mode 100644 data/transactions/mvc/202/202058/419249e9499f388940d17adc475812eaa5555f55f4979ce89d501efba79e1bf3.tx
 create mode 100644 data/transactions/mvc/202/202058/4202c345f6d2d44efe478115ff71424f73b1d45a7221eea76a6d335f6fc90ac7.meta.json
 create mode 100644 data/transactions/mvc/202/202058/4202c345f6d2d44efe478115ff71424f73b1d45a7221eea76a6d335f6fc90ac7.tx
 create mode 100644 data/transactions/mvc/202/202058/448a06ab218fa77b29e436d7239aa632ec00e1b2e842726aca27404ed5fb5847.meta.json
 create mode 100644 data/transactions/mvc/202/202058/448a06ab218fa77b29e436d7239aa632ec00e1b2e842726aca27404ed5fb5847.tx
 create mode 100644 data/transactions/mvc/202/202058/4a9cdc3759217d5facdd0981f522d145abcba9c9f41ac8b80ff0a2441aa86fa5.meta.json
 create mode 100644 data/transactions/mvc/202/202058/4a9cdc3759217d5facdd0981f522d145abcba9c9f41ac8b80ff0a2441aa86fa5.tx
 create mode 100644 data/transactions/mvc/202/202058/4e2b3ba5ceccbb75007a94f37ea52401bca14698fcbcec6face8eba5ee5e346d.meta.json
 create mode 100644 data/transactions/mvc/202/202058/4e2b3ba5ceccbb75007a94f37ea52401bca14698fcbcec6face8eba5ee5e346d.tx
 create mode 100644 data/transactions/mvc/202/202058/4fcb0dae1b83b2e6b08c646d9b052ccd21d76bc33f26141f735e9ce5c638e66b.meta.json
 create mode 100644 data/transactions/mvc/202/202058/4fcb0dae1b83b2e6b08c646d9b052ccd21d76bc33f26141f735e9ce5c638e66b.tx
 create mode 100644 data/transactions/mvc/202/202058/54392ff51b0f24a17bc94167f01d28f05b6b50691e982d0d52ec930d6bc2d23b.meta.json
 create mode 100644 data/transactions/mvc/202/202058/54392ff51b0f24a17bc94167f01d28f05b6b50691e982d0d52ec930d6bc2d23b.tx
 create mode 100644 data/transactions/mvc/202/202058/54fbf1bab3afd465755813152d20831fe41df43858b66f1326473835ab2fe71a.meta.json
 create mode 100644 data/transactions/mvc/202/202058/54fbf1bab3afd465755813152d20831fe41df43858b66f1326473835ab2fe71a.tx
 create mode 100644 data/transactions/mvc/202/202058/5afca16e4260a50ce95f5b536de2b2194209d920a81615d1f66f6f886ce53e41.meta.json
 create mode 100644 data/transactions/mvc/202/202058/5afca16e4260a50ce95f5b536de2b2194209d920a81615d1f66f6f886ce53e41.tx
 create mode 100644 data/transactions/mvc/202/202058/611217cb6e68a01d0d16a400ff75493df4c76b0e2e2fc8703de1ff24c746ac16.meta.json
 create mode 100644 data/transactions/mvc/202/202058/611217cb6e68a01d0d16a400ff75493df4c76b0e2e2fc8703de1ff24c746ac16.tx
 create mode 100644 data/transactions/mvc/202/202058/698af1ba9ed10f50bf416e992b4637dc86ebf4a470295a7838be2f2a666eadca.meta.json
 create mode 100644 data/transactions/mvc/202/202058/698af1ba9ed10f50bf416e992b4637dc86ebf4a470295a7838be2f2a666eadca.tx
 create mode 100644 data/transactions/mvc/202/202058/6a1090b7b174b894b26c28b5122709b171c66588c4e491e5df78630b67ea563b.meta.json
 create mode 100644 data/transactions/mvc/202/202058/6a1090b7b174b894b26c28b5122709b171c66588c4e491e5df78630b67ea563b.tx
 create mode 100644 data/transactions/mvc/202/202058/73182abfc72f84fb01eb71a0109e66af9cb3d4f7750b8e28c9caa42dd45d39c2.meta.json
 create mode 100644 data/transactions/mvc/202/202058/73182abfc72f84fb01eb71a0109e66af9cb3d4f7750b8e28c9caa42dd45d39c2.tx
 create mode 100644 data/transactions/mvc/202/202058/741209d43dba1c5ba6a368301a0a6f6a6443e5da3d5dc1a95819918a9e61cc06.meta.json
 create mode 100644 data/transactions/mvc/202/202058/741209d43dba1c5ba6a368301a0a6f6a6443e5da3d5dc1a95819918a9e61cc06.tx
 create mode 100644 data/transactions/mvc/202/202058/7596943ccf6ef09d9d099b58a08097bc476c210a894d2261542e2e42d6d2c1d6.meta.json
 create mode 100644 data/transactions/mvc/202/202058/7596943ccf6ef09d9d099b58a08097bc476c210a894d2261542e2e42d6d2c1d6.tx
 create mode 100644 data/transactions/mvc/202/202058/75c34f470bc3d9b035f539c9f09cf98dcbdf61db253a24e40b3c50582eb8c00a.meta.json
 create mode 100644 data/transactions/mvc/202/202058/75c34f470bc3d9b035f539c9f09cf98dcbdf61db253a24e40b3c50582eb8c00a.tx
 create mode 100644 data/transactions/mvc/202/202058/76cf1a057a2f43e6bf3675887ceb76f843d760a1320fa399b7441fb80eff40d2.meta.json
 create mode 100644 data/transactions/mvc/202/202058/76cf1a057a2f43e6bf3675887ceb76f843d760a1320fa399b7441fb80eff40d2.tx
 create mode 100644 data/transactions/mvc/202/202058/7c8eb9a76413267d143f72712a4cd1fd9c9d0b15aec2be9f9bf08b33dbf69db8.meta.json
 create mode 100644 data/transactions/mvc/202/202058/7c8eb9a76413267d143f72712a4cd1fd9c9d0b15aec2be9f9bf08b33dbf69db8.tx
 create mode 100644 data/transactions/mvc/202/202058/7d6581a4b81e571ac92e9802c3bed2c847bf1437f22257fda5ef525ec0d06b91.meta.json
 create mode 100644 data/transactions/mvc/202/202058/7d6581a4b81e571ac92e9802c3bed2c847bf1437f22257fda5ef525ec0d06b91.tx
 create mode 100644 data/transactions/mvc/202/202058/7d73d677f89b5013384356a7d14d6f8c76f09da22f2d1f305c2d743729e37f88.meta.json
 create mode 100644 data/transactions/mvc/202/202058/7d73d677f89b5013384356a7d14d6f8c76f09da22f2d1f305c2d743729e37f88.tx
 create mode 100644 data/transactions/mvc/202/202058/8423a619b61de3b2e4a3a99f8f95122756c919018793a7549f4079ace75dfecf.meta.json
 create mode 100644 data/transactions/mvc/202/202058/8423a619b61de3b2e4a3a99f8f95122756c919018793a7549f4079ace75dfecf.tx
 create mode 100644 data/transactions/mvc/202/202058/8743b514496595705ab043c84ee6c4bf3547d5593cfb63f1f729204f0f4ee307.meta.json
 create mode 100644 data/transactions/mvc/202/202058/8743b514496595705ab043c84ee6c4bf3547d5593cfb63f1f729204f0f4ee307.tx
 create mode 100644 data/transactions/mvc/202/202058/8bfe909a09374e9735a994e0c92e96e8ef34be8858a5ae4746a61c63549fed9f.meta.json
 create mode 100644 data/transactions/mvc/202/202058/8bfe909a09374e9735a994e0c92e96e8ef34be8858a5ae4746a61c63549fed9f.tx
 create mode 100644 data/transactions/mvc/202/202058/937cd2b199e69e59b5d6cded456d1823a4d864dc4cba464cf57c8a707a05c7f4.meta.json
 create mode 100644 data/transactions/mvc/202/202058/937cd2b199e69e59b5d6cded456d1823a4d864dc4cba464cf57c8a707a05c7f4.tx
 create mode 100644 data/transactions/mvc/202/202058/940a8bed5ae915c4047a318ff5fca85fd9cb5d51225760c1ff387e534ee52b5c.meta.json
 create mode 100644 data/transactions/mvc/202/202058/940a8bed5ae915c4047a318ff5fca85fd9cb5d51225760c1ff387e534ee52b5c.tx
 create mode 100644 data/transactions/mvc/202/202058/9756cb872d4f91c520370b16fef651b16b925cdbb61b424af3196bbc9769ab72.meta.json
 create mode 100644 data/transactions/mvc/202/202058/9756cb872d4f91c520370b16fef651b16b925cdbb61b424af3196bbc9769ab72.tx
 create mode 100644 data/transactions/mvc/202/202058/97eceeb3d3ec2abdd5265bfb7a82c06fdf35d7b03329ea1c8fe381b2117a83cd.meta.json
 create mode 100644 data/transactions/mvc/202/202058/97eceeb3d3ec2abdd5265bfb7a82c06fdf35d7b03329ea1c8fe381b2117a83cd.tx
 create mode 100644 data/transactions/mvc/202/202058/9809997355cf5c65fe0a68cf3f3d2bd92ea30a4dd112d0e3354392abedc1c549.meta.json
 create mode 100644 data/transactions/mvc/202/202058/9809997355cf5c65fe0a68cf3f3d2bd92ea30a4dd112d0e3354392abedc1c549.tx
 create mode 100644 data/transactions/mvc/202/202058/9e8d5083e4a4a1300c082f14adabadfb4b78301bea23245eb4802c63bee31fb7.meta.json
 create mode 100644 data/transactions/mvc/202/202058/9e8d5083e4a4a1300c082f14adabadfb4b78301bea23245eb4802c63bee31fb7.tx
 create mode 100644 data/transactions/mvc/202/202058/9ec249cb6ada966dab85480ab7f90306ae674a1c9d1949dfab475e5af5510dac.meta.json
 create mode 100644 data/transactions/mvc/202/202058/9ec249cb6ada966dab85480ab7f90306ae674a1c9d1949dfab475e5af5510dac.tx
 create mode 100644 data/transactions/mvc/202/202058/a9da23de913bb0087006367a60202aeaeaaf780aaafc20819acb1b66c82f65e7.meta.json
 create mode 100644 data/transactions/mvc/202/202058/a9da23de913bb0087006367a60202aeaeaaf780aaafc20819acb1b66c82f65e7.tx
 create mode 100644 data/transactions/mvc/202/202058/ac66d9118358a40d89be7e1fae2ec267af3a487a5faeee428eb87869c99377bd.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ac66d9118358a40d89be7e1fae2ec267af3a487a5faeee428eb87869c99377bd.tx
 create mode 100644 data/transactions/mvc/202/202058/ada5aef453a6e67081f8963bdb7c38bf51905ad4c11ba0fed7c2dc90aa2eb4be.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ada5aef453a6e67081f8963bdb7c38bf51905ad4c11ba0fed7c2dc90aa2eb4be.tx
 create mode 100644 data/transactions/mvc/202/202058/b00237a6a5636b968e15e20cfb01fdafb07ad910a6b9ceb24715e0fe8ca297a7.meta.json
 create mode 100644 data/transactions/mvc/202/202058/b00237a6a5636b968e15e20cfb01fdafb07ad910a6b9ceb24715e0fe8ca297a7.tx
 create mode 100644 data/transactions/mvc/202/202058/b2ca05c77e0e112a9942cdd7ac685ccaa814eb5450631f22d9dce3185575b681.meta.json
 create mode 100644 data/transactions/mvc/202/202058/b2ca05c77e0e112a9942cdd7ac685ccaa814eb5450631f22d9dce3185575b681.tx
 create mode 100644 data/transactions/mvc/202/202058/b3635022216bbdbaa359953a4670a20f111d35d4a2e44775ad3df5bbc99b6aab.meta.json
 create mode 100644 data/transactions/mvc/202/202058/b3635022216bbdbaa359953a4670a20f111d35d4a2e44775ad3df5bbc99b6aab.tx
 create mode 100644 data/transactions/mvc/202/202058/ba183058433b55a694f79296f4e2581340d400f078e336c1c802dc79ac3566e9.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ba183058433b55a694f79296f4e2581340d400f078e336c1c802dc79ac3566e9.tx
 create mode 100644 data/transactions/mvc/202/202058/bcdeee97f81dbbdf2bc0ea16299bcbb58b07746f64330a44392ba37a77412685.meta.json
 create mode 100644 data/transactions/mvc/202/202058/bcdeee97f81dbbdf2bc0ea16299bcbb58b07746f64330a44392ba37a77412685.tx
 create mode 100644 data/transactions/mvc/202/202058/c11ac8010e2a8b72f434b39500d24385abe1ed5bbc89979003b880655b58b1e7.meta.json
 create mode 100644 data/transactions/mvc/202/202058/c11ac8010e2a8b72f434b39500d24385abe1ed5bbc89979003b880655b58b1e7.tx
 create mode 100644 data/transactions/mvc/202/202058/cb001dff23c2b010bc88cb3b62973a570d552d08cee209960dad577dec83cfef.meta.json
 create mode 100644 data/transactions/mvc/202/202058/cb001dff23c2b010bc88cb3b62973a570d552d08cee209960dad577dec83cfef.tx
 create mode 100644 data/transactions/mvc/202/202058/cc1211fe721043b4761f4af1c4ad0986f2edd0f44b16e1c7b4636ca19368a4ab.meta.json
 create mode 100644 data/transactions/mvc/202/202058/cc1211fe721043b4761f4af1c4ad0986f2edd0f44b16e1c7b4636ca19368a4ab.tx
 create mode 100644 data/transactions/mvc/202/202058/ccd8dbd8a8d6757e9f64b7cf53c31280c4440cc314a8038734ea101d09e99319.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ccd8dbd8a8d6757e9f64b7cf53c31280c4440cc314a8038734ea101d09e99319.tx
 create mode 100644 data/transactions/mvc/202/202058/d582e4099f8d033b43f419e5c95f1844172e8eba4dff9b9631ff85613205ec8b.meta.json
 create mode 100644 data/transactions/mvc/202/202058/d582e4099f8d033b43f419e5c95f1844172e8eba4dff9b9631ff85613205ec8b.tx
 create mode 100644 data/transactions/mvc/202/202058/d6488501135d114bff9e07b87107f0d0c86143b69f49148a2b8a167d7dd8dee4.meta.json
 create mode 100644 data/transactions/mvc/202/202058/d6488501135d114bff9e07b87107f0d0c86143b69f49148a2b8a167d7dd8dee4.tx
 create mode 100644 data/transactions/mvc/202/202058/dccd05877598a1b796acebea96c4eaa50046b7f0ef9650f74b6634bb28af6640.meta.json
 create mode 100644 data/transactions/mvc/202/202058/dccd05877598a1b796acebea96c4eaa50046b7f0ef9650f74b6634bb28af6640.tx
 create mode 100644 data/transactions/mvc/202/202058/dfa4a63adc3468ffc1c8d8e1e4e5359ca86029fb1eba00d339bea63fa1fd3ba5.meta.json
 create mode 100644 data/transactions/mvc/202/202058/dfa4a63adc3468ffc1c8d8e1e4e5359ca86029fb1eba00d339bea63fa1fd3ba5.tx
 create mode 100644 data/transactions/mvc/202/202058/e106e185e15375ece2f6c604644ffa593c1d3f19eda45a2f4ac115dce709e165.meta.json
 create mode 100644 data/transactions/mvc/202/202058/e106e185e15375ece2f6c604644ffa593c1d3f19eda45a2f4ac115dce709e165.tx
 create mode 100644 data/transactions/mvc/202/202058/ee19a5a58104e1e9a5763c99617f15124b3271a4b6b1e832d6f4186807e75beb.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ee19a5a58104e1e9a5763c99617f15124b3271a4b6b1e832d6f4186807e75beb.tx
 create mode 100644 data/transactions/mvc/202/202058/ee3df21ac1e6eabe301907c7c5cd4001de9f0595fbbb2e7b5dae44225008d948.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ee3df21ac1e6eabe301907c7c5cd4001de9f0595fbbb2e7b5dae44225008d948.tx
 create mode 100644 data/transactions/mvc/202/202058/f2326b84de8b8f28e2de9eaf133264b1501222746ce9a8422e43dc759f8c05fd.meta.json
 create mode 100644 data/transactions/mvc/202/202058/f2326b84de8b8f28e2de9eaf133264b1501222746ce9a8422e43dc759f8c05fd.tx
 create mode 100644 data/transactions/mvc/202/202058/f2f6c6f23523616cae0db96c69f0344589a812c9603616d929d9c4ceccd12291.meta.json
 create mode 100644 data/transactions/mvc/202/202058/f2f6c6f23523616cae0db96c69f0344589a812c9603616d929d9c4ceccd12291.tx
 create mode 100644 data/transactions/mvc/202/202058/f8d15626a6d66b5a342d2030531ffc13b09b1d79075d0557127425264d2a69ae.meta.json
 create mode 100644 data/transactions/mvc/202/202058/f8d15626a6d66b5a342d2030531ffc13b09b1d79075d0557127425264d2a69ae.tx
 create mode 100644 data/transactions/mvc/202/202058/f9f35ee8c68ab1f424f756b29aa42cc3cbe647b4bf8e5499a0e7c42a6196258d.meta.json
 create mode 100644 data/transactions/mvc/202/202058/f9f35ee8c68ab1f424f756b29aa42cc3cbe647b4bf8e5499a0e7c42a6196258d.tx
 create mode 100644 data/transactions/mvc/202/202058/fbdf026f7dcc3149cecd436310729564b3030c43b42522cc554600f7fee26617.meta.json
 create mode 100644 data/transactions/mvc/202/202058/fbdf026f7dcc3149cecd436310729564b3030c43b42522cc554600f7fee26617.tx
 create mode 100644 data/transactions/mvc/202/202058/fe5024e26f67494e867bc59b3681c76d6b2a7c0e5fbd8b85186ebae3ffa862b5.meta.json
 create mode 100644 data/transactions/mvc/202/202058/fe5024e26f67494e867bc59b3681c76d6b2a7c0e5fbd8b85186ebae3ffa862b5.tx
 create mode 100644 data/transactions/mvc/202/202058/ff94d36c58b694072853d0a99ac7d1d68c7fa77171308af3a04a63705b770360.meta.json
 create mode 100644 data/transactions/mvc/202/202058/ff94d36c58b694072853d0a99ac7d1d68c7fa77171308af3a04a63705b770360.tx
Enumerating objects: 189, done.
Counting objects:   0% (1/189)Counting objects:   1% (2/189)Counting objects:   2% (4/189)Counting objects:   3% (6/189)Counting objects:   4% (8/189)Counting objects:   5% (10/189)Counting objects:   6% (12/189)Counting objects:   7% (14/189)Counting objects:   8% (16/189)Counting objects:   9% (18/189)Counting objects:  10% (19/189)Counting objects:  11% (21/189)Counting objects:  12% (23/189)Counting objects:  13% (25/189)Counting objects:  14% (27/189)Counting objects:  15% (29/189)Counting objects:  16% (31/189)Counting objects:  17% (33/189)Counting objects:  18% (35/189)Counting objects:  19% (36/189)Counting objects:  20% (38/189)Counting objects:  21% (40/189)Counting objects:  22% (42/189)Counting objects:  23% (44/189)Counting objects:  24% (46/189)Counting objects:  25% (48/189)Counting objects:  26% (50/189)Counting objects:  27% (52/189)Counting objects:  28% (53/189)Counting objects:  29% (55/189)Counting objects:  30% (57/189)Counting objects:  31% (59/189)Counting objects:  32% (61/189)Counting objects:  33% (63/189)Counting objects:  34% (65/189)Counting objects:  35% (67/189)Counting objects:  36% (69/189)Counting objects:  37% (70/189)Counting objects:  38% (72/189)Counting objects:  39% (74/189)Counting objects:  40% (76/189)Counting objects:  41% (78/189)Counting objects:  42% (80/189)Counting objects:  43% (82/189)Counting objects:  44% (84/189)Counting objects:  45% (86/189)Counting objects:  46% (87/189)Counting objects:  47% (89/189)Counting objects:  48% (91/189)Counting objects:  49% (93/189)Counting objects:  50% (95/189)Counting objects:  51% (97/189)Counting objects:  52% (99/189)Counting objects:  53% (101/189)Counting objects:  54% (103/189)Counting objects:  55% (104/189)Counting objects:  56% (106/189)Counting objects:  57% (108/189)Counting objects:  58% (110/189)Counting objects:  59% (112/189)Counting objects:  60% (114/189)Counting objects:  61% (116/189)Counting objects:  62% (118/189)Counting objects:  63% (120/189)Counting objects:  64% (121/189)Counting objects:  65% (123/189)Counting objects:  66% (125/189)Counting objects:  67% (127/189)Counting objects:  68% (129/189)Counting objects:  69% (131/189)Counting objects:  70% (133/189)Counting objects:  71% (135/189)Counting objects:  72% (137/189)Counting objects:  73% (138/189)Counting objects:  74% (140/189)Counting objects:  75% (142/189)Counting objects:  76% (144/189)Counting objects:  77% (146/189)Counting objects:  78% (148/189)Counting objects:  79% (150/189)Counting objects:  80% (152/189)Counting objects:  81% (154/189)Counting objects:  82% (155/189)Counting objects:  83% (157/189)Counting objects:  84% (159/189)Counting objects:  85% (161/189)Counting objects:  86% (163/189)Counting objects:  87% (165/189)Counting objects:  88% (167/189)Counting objects:  89% (169/189)Counting objects:  90% (171/189)Counting objects:  91% (172/189)Counting objects:  92% (174/189)Counting objects:  93% (176/189)Counting objects:  94% (178/189)Counting objects:  95% (180/189)Counting objects:  96% (182/189)Counting objects:  97% (184/189)Counting objects:  98% (186/189)Counting objects:  99% (188/189)Counting objects: 100% (189/189)Counting objects: 100% (189/189), done.
Delta compression using up to 2 threads
Compressing objects:   0% (1/175)Compressing objects:   1% (2/175)Compressing objects:   2% (4/175)Compressing objects:   3% (6/175)Compressing objects:   4% (7/175)Compressing objects:   5% (9/175)Compressing objects:   6% (11/175)Compressing objects:   7% (13/175)Compressing objects:   8% (14/175)Compressing objects:   9% (16/175)Compressing objects:  10% (18/175)Compressing objects:  11% (20/175)Compressing objects:  12% (21/175)Compressing objects:  13% (23/175)Compressing objects:  14% (25/175)Compressing objects:  15% (27/175)Compressing objects:  16% (28/175)Compressing objects:  17% (30/175)Compressing objects:  18% (32/175)Compressing objects:  19% (34/175)Compressing objects:  20% (35/175)Compressing objects:  21% (37/175)Compressing objects:  22% (39/175)Compressing objects:  23% (41/175)Compressing objects:  24% (42/175)Compressing objects:  25% (44/175)Compressing objects:  26% (46/175)Compressing objects:  27% (48/175)Compressing objects:  28% (49/175)Compressing objects:  29% (51/175)Compressing objects:  30% (53/175)Compressing objects:  31% (55/175)Compressing objects:  32% (56/175)Compressing objects:  33% (58/175)Compressing objects:  34% (60/175)Compressing objects:  35% (62/175)Compressing objects:  36% (63/175)Compressing objects:  37% (65/175)Compressing objects:  38% (67/175)Compressing objects:  39% (69/175)Compressing objects:  40% (70/175)Compressing objects:  41% (72/175)Compressing objects:  42% (74/175)Compressing objects:  43% (76/175)Compressing objects:  44% (77/175)Compressing objects:  45% (79/175)Compressing objects:  46% (81/175)Compressing objects:  47% (83/175)Compressing objects:  48% (84/175)Compressing objects:  49% (86/175)Compressing objects:  50% (88/175)Compressing objects:  51% (90/175)Compressing objects:  52% (91/175)Compressing objects:  53% (93/175)Compressing objects:  54% (95/175)Compressing objects:  55% (97/175)Compressing objects:  56% (98/175)Compressing objects:  57% (100/175)Compressing objects:  58% (102/175)Compressing objects:  59% (104/175)Compressing objects:  60% (105/175)Compressing objects:  61% (107/175)Compressing objects:  62% (109/175)Compressing objects:  63% (111/175)Compressing objects:  64% (112/175)Compressing objects:  65% (114/175)Compressing objects:  66% (116/175)Compressing objects:  67% (118/175)Compressing objects:  68% (119/175)Compressing objects:  69% (121/175)Compressing objects:  70% (123/175)Compressing objects:  71% (125/175)Compressing objects:  72% (126/175)Compressing objects:  73% (128/175)Compressing objects:  74% (130/175)Compressing objects:  75% (132/175)Compressing objects:  76% (133/175)Compressing objects:  77% (135/175)Compressing objects:  78% (137/175)Compressing objects:  79% (139/175)Compressing objects:  80% (140/175)Compressing objects:  81% (142/175)Compressing objects:  82% (144/175)Compressing objects:  83% (146/175)Compressing objects:  84% (147/175)Compressing objects:  85% (149/175)Compressing objects:  86% (151/175)Compressing objects:  87% (153/175)Compressing objects:  88% (154/175)Compressing objects:  89% (156/175)Compressing objects:  90% (158/175)Compressing objects:  91% (160/175)Compressing objects:  92% (161/175)Compressing objects:  93% (163/175)Compressing objects:  94% (165/175)Compressing objects:  95% (167/175)Compressing objects:  96% (168/175)Compressing objects:  97% (170/175)Compressing objects:  98% (172/175)Compressing objects:  99% (174/175)Compressing objects: 100% (175/175)Compressing objects: 100% (175/175), done.
Writing objects:   0% (1/175)Writing objects:   1% (2/175)Writing objects:   2% (4/175)Writing objects:   3% (6/175)Writing objects:   4% (7/175)Writing objects:   5% (9/175)Writing objects:   6% (11/175)Writing objects:   7% (13/175)Writing objects:   8% (14/175)Writing objects:   9% (16/175)Writing objects:  10% (19/175)Writing objects:  11% (20/175)Writing objects:  12% (21/175)Writing objects:  13% (23/175)Writing objects:  14% (25/175)Writing objects:  15% (27/175)Writing objects:  16% (28/175)Writing objects:  17% (30/175)Writing objects:  18% (32/175)Writing objects:  19% (34/175)Writing objects:  20% (35/175)Writing objects:  21% (37/175)Writing objects:  22% (39/175)Writing objects:  23% (41/175)Writing objects:  24% (43/175)Writing objects:  25% (44/175)Writing objects:  26% (46/175)Writing objects:  27% (48/175)Writing objects:  28% (49/175)Writing objects:  29% (51/175)Writing objects:  30% (53/175)Writing objects:  31% (55/175)Writing objects:  32% (56/175)Writing objects:  33% (59/175)Writing objects:  34% (60/175)Writing objects:  35% (62/175)Writing objects:  36% (63/175)Writing objects:  37% (65/175)Writing objects:  38% (67/175)Writing objects:  39% (69/175)Writing objects:  40% (70/175)Writing objects:  41% (72/175)Writing objects:  42% (74/175)Writing objects:  44% (77/175)Writing objects:  45% (79/175)Writing objects:  46% (81/175)Writing objects:  47% (83/175)Writing objects:  48% (84/175)Writing objects:  49% (86/175)Writing objects:  50% (88/175)Writing objects:  51% (90/175)Writing objects:  52% (91/175)Writing objects:  53% (93/175)Writing objects:  54% (95/175)Writing objects:  55% (97/175)Writing objects:  56% (98/175)Writing objects:  57% (100/175)Writing objects:  58% (102/175)Writing objects:  59% (104/175)Writing objects:  60% (105/175)Writing objects:  61% (107/175)Writing objects:  62% (109/175)Writing objects:  63% (111/175)Writing objects:  64% (112/175)Writing objects:  65% (114/175)Writing objects:  66% (116/175)Writing objects:  67% (118/175)Writing objects:  68% (119/175)Writing objects:  69% (121/175)Writing objects:  70% (123/175)Writing objects:  71% (125/175)Writing objects:  72% (126/175)Writing objects:  73% (128/175)Writing objects:  74% (130/175)Writing objects:  76% (133/175)Writing objects:  77% (135/175)Writing objects:  78% (137/175)Writing objects:  79% (139/175)Writing objects:  80% (140/175)Writing objects:  81% (142/175)Writing objects:  82% (144/175)Writing objects:  83% (146/175)Writing objects:  84% (147/175)Writing objects:  85% (149/175)Writing objects:  86% (151/175)Writing objects:  87% (153/175)Writing objects:  88% (154/175)Writing objects:  89% (156/175)Writing objects:  90% (158/175)Writing objects:  91% (160/175)Writing objects:  92% (161/175)Writing objects:  93% (163/175)Writing objects:  94% (165/175)Writing objects:  95% (167/175)Writing objects:  96% (168/175)Writing objects:  97% (170/175)Writing objects:  98% (172/175)Writing objects:  99% (174/175)Writing objects: 100% (175/175)Writing objects: 100% (175/175), 227.89 KiB | 1.47 MiB/s, done.
Total 175 (delta 90), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/90)[Kremote: Resolving deltas:   1% (1/90)[Kremote: Resolving deltas:   2% (2/90)[Kremote: Resolving deltas:   3% (3/90)[Kremote: Resolving deltas:   4% (4/90)[Kremote: Resolving deltas:   5% (5/90)[Kremote: Resolving deltas:   6% (6/90)[Kremote: Resolving deltas:   7% (7/90)[Kremote: Resolving deltas:   8% (8/90)[Kremote: Resolving deltas:  10% (9/90)[Kremote: Resolving deltas:  11% (10/90)[Kremote: Resolving deltas:  12% (11/90)[Kremote: Resolving deltas:  13% (12/90)[Kremote: Resolving deltas:  14% (13/90)[Kremote: Resolving deltas:  15% (14/90)[Kremote: Resolving deltas:  16% (15/90)[Kremote: Resolving deltas:  17% (16/90)[Kremote: Resolving deltas:  18% (17/90)[Kremote: Resolving deltas:  20% (18/90)[Kremote: Resolving deltas:  21% (19/90)[Kremote: Resolving deltas:  22% (20/90)[Kremote: Resolving deltas:  23% (21/90)[Kremote: Resolving deltas:  24% (22/90)[Kremote: Resolving deltas:  25% (23/90)[Kremote: Resolving deltas:  26% (24/90)[Kremote: Resolving deltas:  27% (25/90)[Kremote: Resolving deltas:  28% (26/90)[Kremote: Resolving deltas:  30% (27/90)[Kremote: Resolving deltas:  31% (28/90)[Kremote: Resolving deltas:  32% (29/90)[Kremote: Resolving deltas:  33% (30/90)[Kremote: Resolving deltas:  34% (31/90)[Kremote: Resolving deltas:  35% (32/90)[Kremote: Resolving deltas:  36% (33/90)[Kremote: Resolving deltas:  37% (34/90)[Kremote: Resolving deltas:  38% (35/90)[Kremote: Resolving deltas:  40% (36/90)[Kremote: Resolving deltas:  41% (37/90)[Kremote: Resolving deltas:  42% (38/90)[Kremote: Resolving deltas:  43% (39/90)[Kremote: Resolving deltas:  44% (40/90)[Kremote: Resolving deltas:  45% (41/90)[Kremote: Resolving deltas:  46% (42/90)[Kremote: Resolving deltas:  47% (43/90)[Kremote: Resolving deltas:  48% (44/90)[Kremote: Resolving deltas:  50% (45/90)[Kremote: Resolving deltas:  51% (46/90)[Kremote: Resolving deltas:  52% (47/90)[Kremote: Resolving deltas:  53% (48/90)[Kremote: Resolving deltas:  54% (49/90)[Kremote: Resolving deltas:  55% (50/90)[Kremote: Resolving deltas:  56% (51/90)[Kremote: Resolving deltas:  57% (52/90)[Kremote: Resolving deltas:  58% (53/90)[Kremote: Resolving deltas:  60% (54/90)[Kremote: Resolving deltas:  61% (55/90)[Kremote: Resolving deltas:  62% (56/90)[Kremote: Resolving deltas:  63% (57/90)[Kremote: Resolving deltas:  64% (58/90)[Kremote: Resolving deltas:  65% (59/90)[Kremote: Resolving deltas:  66% (60/90)[Kremote: Resolving deltas:  67% (61/90)[Kremote: Resolving deltas:  68% (62/90)[Kremote: Resolving deltas:  70% (63/90)[Kremote: Resolving deltas:  71% (64/90)[Kremote: Resolving deltas:  72% (65/90)[Kremote: Resolving deltas:  73% (66/90)[Kremote: Resolving deltas:  74% (67/90)[Kremote: Resolving deltas:  75% (68/90)[Kremote: Resolving deltas:  76% (69/90)[Kremote: Resolving deltas:  77% (70/90)[Kremote: Resolving deltas:  78% (71/90)[Kremote: Resolving deltas:  80% (72/90)[Kremote: Resolving deltas:  81% (73/90)[Kremote: Resolving deltas:  82% (74/90)[Kremote: Resolving deltas:  83% (75/90)[Kremote: Resolving deltas:  84% (76/90)[Kremote: Resolving deltas:  85% (77/90)[Kremote: Resolving deltas:  86% (78/90)[Kremote: Resolving deltas:  87% (79/90)[Kremote: Resolving deltas:  88% (80/90)[Kremote: Resolving deltas:  90% (81/90)[Kremote: Resolving deltas:  91% (82/90)[Kremote: Resolving deltas:  92% (83/90)[Kremote: Resolving deltas:  93% (84/90)[Kremote: Resolving deltas:  94% (85/90)[Kremote: Resolving deltas:  95% (86/90)[Kremote: Resolving deltas:  96% (87/90)[Kremote: Resolving deltas:  97% (88/90)[Kremote: Resolving deltas:  98% (89/90)[Kremote: Resolving deltas: 100% (90/90)[Kremote: Resolving deltas: 100% (90/90), completed with 11 local objects.[K
To github.com:johnrigler/chisel_2026.git
   bf69caeb1..3ca6e58ae  HEAD -> main
Published checkpoint: (202057, 0)
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC scan slice: 2026-12-12T06:52:09+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "startOrdinal": 0,
  "nextOrdinal": 12,
  "enumerated": 12,
  "verified": 12,
  "selected": 11,
  "selectedTxids": [
    "1c178a09f48d55abe4560ebb0e9d8f8512628cf9a1e773766b0c8277b1a00707",
    "37e538c6d6ed1f19d77004bd930c1b30fb2c63df1eebd107d696238ec874987e",
    "d2a8a76be440ebc9dc957e4175556ad3979882cc9447175fb6773545c8a9c3b7",
    "9b3201f6cc5dd65930ef834f0fd85198e08efedca2164be4641256cc50c8334b",
    "e3624bfe0423fa8f95d16990816778676ac004ca0db3e581558f8fdf0644738c",
    "e16ea674992f439caaba56886cb63ddf1bcabe281653c30136fe69957d5c7ced",
    "342fb5ddbb1994b65e4990f03052bad5f62f63d6299cd7ba281802081392b960",
    "03b35b39e6a2be75a3231c59a01d3b000cc770622ecdb06f9f56fa5d4c8222fc",
    "dfda603790959480ac58adff0eb7bcd0980b2bb66d40ed05b984e29fdc1a6341",
    "b457b43e808092d07fcae8f5d1619e61203c2687a40dd32eb9bd2755c9c7229e",
    "06bb9dffcf34ca9f0618650bc69055e6c555ef60999a7180618a32588de23cf7"
  ],
  "unavailable": [],
  "observations": [
    {
      "ordinal": 0,
      "txid": "0a9959e5188471caef2883fba6cbfc75164ff6aaa0bc3dff7b78fb463db7182b",
      "size": 153,
      "selectionReasons": [],
      "preserved": false
    },
    {
      "ordinal": 1,
      "txid": "1c178a09f48d55abe4560ebb0e9d8f8512628cf9a1e773766b0c8277b1a00707",
      "size": 2604,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 2,
      "txid": "37e538c6d6ed1f19d77004bd930c1b30fb2c63df1eebd107d696238ec874987e",
      "size": 1632,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 3,
      "txid": "d2a8a76be440ebc9dc957e4175556ad3979882cc9447175fb6773545c8a9c3b7",
      "size": 2052,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 4,
      "txid": "9b3201f6cc5dd65930ef834f0fd85198e08efedca2164be4641256cc50c8334b",
      "size": 3107,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 5,
      "txid": "e3624bfe0423fa8f95d16990816778676ac004ca0db3e581558f8fdf0644738c",
      "size": 1428,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 6,
      "txid": "e16ea674992f439caaba56886cb63ddf1bcabe281653c30136fe69957d5c7ced",
      "size": 802,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 7,
      "txid": "342fb5ddbb1994b65e4990f03052bad5f62f63d6299cd7ba281802081392b960",
      "size": 2222,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 8,
      "txid": "03b35b39e6a2be75a3231c59a01d3b000cc770622ecdb06f9f56fa5d4c8222fc",
      "size": 2851,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 9,
      "txid": "dfda603790959480ac58adff0eb7bcd0980b2bb66d40ed05b984e29fdc1a6341",
      "size": 8541,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 10,
      "txid": "b457b43e808092d07fcae8f5d1619e61203c2687a40dd32eb9bd2755c9c7229e",
      "size": 1426,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 11,
      "txid": "06bb9dffcf34ca9f0618650bc69055e6c555ef60999a7180618a32588de23cf7",
      "size": 675,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    }
  ],
  "stop": "end",
  "complete": true,
  "height": 202057,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "blockHash": "000000000000001f16d258d5ca2a50e99d821b7f49b407b0699c2f7720cae18b",
  "blockTime": 1796623838,
  "enumerationComplete": true
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 97 receipts, 3189 selected records
[main 7bac59595] Preserve native MVC selection at 202057:0
 28 files changed, 410 insertions(+), 5 deletions(-)
 create mode 100644 data/coverage/mvc/202057.json
 create mode 100644 data/coverage/mvc/attempts/202057/b929961fc74249fab555b2aabd44f050.json
 create mode 100644 data/transactions/mvc/202/202057/03b35b39e6a2be75a3231c59a01d3b000cc770622ecdb06f9f56fa5d4c8222fc.meta.json
 create mode 100644 data/transactions/mvc/202/202057/03b35b39e6a2be75a3231c59a01d3b000cc770622ecdb06f9f56fa5d4c8222fc.tx
 create mode 100644 data/transactions/mvc/202/202057/06bb9dffcf34ca9f0618650bc69055e6c555ef60999a7180618a32588de23cf7.meta.json
 create mode 100644 data/transactions/mvc/202/202057/06bb9dffcf34ca9f0618650bc69055e6c555ef60999a7180618a32588de23cf7.tx
 create mode 100644 data/transactions/mvc/202/202057/1c178a09f48d55abe4560ebb0e9d8f8512628cf9a1e773766b0c8277b1a00707.meta.json
 create mode 100644 data/transactions/mvc/202/202057/1c178a09f48d55abe4560ebb0e9d8f8512628cf9a1e773766b0c8277b1a00707.tx
 create mode 100644 data/transactions/mvc/202/202057/342fb5ddbb1994b65e4990f03052bad5f62f63d6299cd7ba281802081392b960.meta.json
 create mode 100644 data/transactions/mvc/202/202057/342fb5ddbb1994b65e4990f03052bad5f62f63d6299cd7ba281802081392b960.tx
 create mode 100644 data/transactions/mvc/202/202057/37e538c6d6ed1f19d77004bd930c1b30fb2c63df1eebd107d696238ec874987e.meta.json
 create mode 100644 data/transactions/mvc/202/202057/37e538c6d6ed1f19d77004bd930c1b30fb2c63df1eebd107d696238ec874987e.tx
 create mode 100644 data/transactions/mvc/202/202057/9b3201f6cc5dd65930ef834f0fd85198e08efedca2164be4641256cc50c8334b.meta.json
 create mode 100644 data/transactions/mvc/202/202057/9b3201f6cc5dd65930ef834f0fd85198e08efedca2164be4641256cc50c8334b.tx
 create mode 100644 data/transactions/mvc/202/202057/b457b43e808092d07fcae8f5d1619e61203c2687a40dd32eb9bd2755c9c7229e.meta.json
 create mode 100644 data/transactions/mvc/202/202057/b457b43e808092d07fcae8f5d1619e61203c2687a40dd32eb9bd2755c9c7229e.tx
 create mode 100644 data/transactions/mvc/202/202057/block.json
 create mode 100644 data/transactions/mvc/202/202057/d2a8a76be440ebc9dc957e4175556ad3979882cc9447175fb6773545c8a9c3b7.meta.json
 create mode 100644 data/transactions/mvc/202/202057/d2a8a76be440ebc9dc957e4175556ad3979882cc9447175fb6773545c8a9c3b7.tx
 create mode 100644 data/transactions/mvc/202/202057/dfda603790959480ac58adff0eb7bcd0980b2bb66d40ed05b984e29fdc1a6341.meta.json
 create mode 100644 data/transactions/mvc/202/202057/dfda603790959480ac58adff0eb7bcd0980b2bb66d40ed05b984e29fdc1a6341.tx
 create mode 100644 data/transactions/mvc/202/202057/e16ea674992f439caaba56886cb63ddf1bcabe281653c30136fe69957d5c7ced.meta.json
 create mode 100644 data/transactions/mvc/202/202057/e16ea674992f439caaba56886cb63ddf1bcabe281653c30136fe69957d5c7ced.tx
 create mode 100644 data/transactions/mvc/202/202057/e3624bfe0423fa8f95d16990816778676ac004ca0db3e581558f8fdf0644738c.meta.json
 create mode 100644 data/transactions/mvc/202/202057/e3624bfe0423fa8f95d16990816778676ac004ca0db3e581558f8fdf0644738c.tx
Enumerating objects: 52, done.
Counting objects:   1% (1/52)Counting objects:   3% (2/52)Counting objects:   5% (3/52)Counting objects:   7% (4/52)Counting objects:   9% (5/52)Counting objects:  11% (6/52)Counting objects:  13% (7/52)Counting objects:  15% (8/52)Counting objects:  17% (9/52)Counting objects:  19% (10/52)Counting objects:  21% (11/52)Counting objects:  23% (12/52)Counting objects:  25% (13/52)Counting objects:  26% (14/52)Counting objects:  28% (15/52)Counting objects:  30% (16/52)Counting objects:  32% (17/52)Counting objects:  34% (18/52)Counting objects:  36% (19/52)Counting objects:  38% (20/52)Counting objects:  40% (21/52)Counting objects:  42% (22/52)Counting objects:  44% (23/52)Counting objects:  46% (24/52)Counting objects:  48% (25/52)Counting objects:  50% (26/52)Counting objects:  51% (27/52)Counting objects:  53% (28/52)Counting objects:  55% (29/52)Counting objects:  57% (30/52)Counting objects:  59% (31/52)Counting objects:  61% (32/52)Counting objects:  63% (33/52)Counting objects:  65% (34/52)Counting objects:  67% (35/52)Counting objects:  69% (36/52)Counting objects:  71% (37/52)Counting objects:  73% (38/52)Counting objects:  75% (39/52)Counting objects:  76% (40/52)Counting objects:  78% (41/52)Counting objects:  80% (42/52)Counting objects:  82% (43/52)Counting objects:  84% (44/52)Counting objects:  86% (45/52)Counting objects:  88% (46/52)Counting objects:  90% (47/52)Counting objects:  92% (48/52)Counting objects:  94% (49/52)Counting objects:  96% (50/52)Counting objects:  98% (51/52)Counting objects: 100% (52/52)Counting objects: 100% (52/52), done.
Delta compression using up to 2 threads
Compressing objects:   2% (1/40)Compressing objects:   5% (2/40)Compressing objects:   7% (3/40)Compressing objects:  10% (4/40)Compressing objects:  12% (5/40)Compressing objects:  15% (6/40)Compressing objects:  17% (7/40)Compressing objects:  20% (8/40)Compressing objects:  22% (9/40)Compressing objects:  25% (10/40)Compressing objects:  27% (11/40)Compressing objects:  30% (12/40)Compressing objects:  32% (13/40)Compressing objects:  35% (14/40)Compressing objects:  37% (15/40)Compressing objects:  40% (16/40)Compressing objects:  42% (17/40)Compressing objects:  45% (18/40)Compressing objects:  47% (19/40)Compressing objects:  50% (20/40)Compressing objects:  52% (21/40)Compressing objects:  55% (22/40)Compressing objects:  57% (23/40)Compressing objects:  60% (24/40)Compressing objects:  62% (25/40)Compressing objects:  65% (26/40)Compressing objects:  67% (27/40)Compressing objects:  70% (28/40)Compressing objects:  72% (29/40)Compressing objects:  75% (30/40)Compressing objects:  77% (31/40)Compressing objects:  80% (32/40)Compressing objects:  82% (33/40)Compressing objects:  85% (34/40)Compressing objects:  87% (35/40)Compressing objects:  90% (36/40)Compressing objects:  92% (37/40)Compressing objects:  95% (38/40)Compressing objects:  97% (39/40)Compressing objects: 100% (40/40)Compressing objects: 100% (40/40), done.
Writing objects:   2% (1/40)Writing objects:   5% (2/40)Writing objects:   7% (3/40)Writing objects:  10% (4/40)Writing objects:  12% (5/40)Writing objects:  15% (6/40)Writing objects:  17% (7/40)Writing objects:  20% (8/40)Writing objects:  22% (9/40)Writing objects:  25% (10/40)Writing objects:  27% (11/40)Writing objects:  30% (12/40)Writing objects:  32% (13/40)Writing objects:  35% (14/40)Writing objects:  37% (15/40)Writing objects:  40% (16/40)Writing objects:  42% (17/40)Writing objects:  47% (19/40)Writing objects:  50% (20/40)Writing objects:  52% (21/40)Writing objects:  55% (22/40)Writing objects:  57% (23/40)Writing objects:  60% (24/40)Writing objects:  62% (25/40)Writing objects:  65% (26/40)Writing objects:  67% (27/40)Writing objects:  70% (28/40)Writing objects:  72% (29/40)Writing objects:  75% (30/40)Writing objects:  77% (31/40)Writing objects:  80% (32/40)Writing objects:  82% (33/40)Writing objects:  85% (34/40)Writing objects:  87% (35/40)Writing objects:  90% (36/40)Writing objects:  92% (37/40)Writing objects:  95% (38/40)Writing objects:  97% (39/40)Writing objects: 100% (40/40)Writing objects: 100% (40/40), 27.86 KiB | 5.57 MiB/s, done.
Total 40 (delta 19), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/19)[Kremote: Resolving deltas:   5% (1/19)[Kremote: Resolving deltas:  10% (2/19)[Kremote: Resolving deltas:  15% (3/19)[Kremote: Resolving deltas:  21% (4/19)[Kremote: Resolving deltas:  26% (5/19)[Kremote: Resolving deltas:  31% (6/19)[Kremote: Resolving deltas:  36% (7/19)[Kremote: Resolving deltas:  42% (8/19)[Kremote: Resolving deltas:  47% (9/19)[Kremote: Resolving deltas:  52% (10/19)[Kremote: Resolving deltas:  57% (11/19)[Kremote: Resolving deltas:  63% (12/19)[Kremote: Resolving deltas:  68% (13/19)[Kremote: Resolving deltas:  73% (14/19)[Kremote: Resolving deltas:  78% (15/19)[Kremote: Resolving deltas:  84% (16/19)[Kremote: Resolving deltas:  89% (17/19)[Kremote: Resolving deltas:  94% (18/19)[Kremote: Resolving deltas: 100% (19/19)[Kremote: Resolving deltas: 100% (19/19), completed with 10 local objects.[K
To github.com:johnrigler/chisel_2026.git
   3ca6e58ae..7bac59595  HEAD -> main
Published checkpoint: (202056, 0)
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC scan slice: 2026-12-12T06:52:45+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "startOrdinal": 0,
  "nextOrdinal": 24,
  "enumerated": 24,
  "verified": 24,
  "selected": 23,
  "selectedTxids": [
    "b3b18fd4a565b26f39cb1cda7a1a1f42557822e7d683fc0c9e5c05fb01b20faa",
    "ff2c220e5731be0e8ea4e57206f9b594e69333c1b39abc78b0d97ac98dc9bf13",
    "e5165a0227eb1c8ac6f4b36dbe5e1c3c102d6b6dcc6851ed814d558b3be8b30f",
    "3bdee5d49c061d6542250943a1b30ea7d8260f09cc660b698467b38cdaf251c9",
    "e1cffcfd4261ce0b7d7e4e820844abb69a3353717676278b274e383b51fa6d1c",
    "13300cf351e620d9671aca4d172e594dd45a0dc8d233e571cfe6033c9558b71d",
    "e862a10c70152de3c94a13887319905f2072a0b7cbf40bb024630672ebd58a92",
    "929073dfce64a89cb8655176af6376082420f15a80a01aff07e794043cdc426e",
    "ed7a632d28a1e1b58b46b791d7ace808ee9352bcf4265790b40e8f65d6979582",
    "352ee50d6936a068efe90781db93098f18eb3375dff8eacc9bfc771ee1745bff",
    "28a064998aee73982a66336894626c77ec88a58108feebeee14af14ceba2b577",
    "94ceb3150c4c915e23ae0e1d27b019a3ff2f59eb06e78994b41cd0713c25175a",
    "83cbf082507a61a86d881f0a420c3dbde97483f6339870bf8a01d9d910103a2a",
    "8f532ff2be2d6b40e3191c4bad576cc02ce33081737f2ce56abdf464904040af",
    "7d4895e5936400858072549e7ffb56432bd47e46a41c26e31f2e341970b7f4cd",
    "22e8c08f3546f511fe776573e4bc3ac4f6efbd5a5fee471acec87867e51d78a7",
    "6e4a6b3d34474be2801d4ae19eb49bd40ef873937b4bd21fa13f570f2f809063",
    "1f5607147cfc667cf96231ef771635d8aec992bbd5d27dd880795bf5979bee51",
    "36ed5782dba16ae72d943b5101467d4d649da4802447e6deaea8b3259832cf53",
    "3de7a615d204af9c38954cfc59d9379620609e1af53be3402dc4fa056806e55e",
    "e923335c810a2ae17cf4813b3a830d52faf7c09872fcc313399203ca3b6da795",
    "54e9e2f6d6c3ac8afc1dd3545a06d23b464709be175a2dc445425bcafc9c5d4f",
    "8961ac0f811ef1c0f31d4a2d30e1240495f834550e7d3a4a47dfa8ce59d75eee"
  ],
  "unavailable": [],
  "observations": [
    {
      "ordinal": 0,
      "txid": "26d898b2218da73abccd47bd60855922bfbe7bb1c3de90b1d9081ea705270e05",
      "size": 171,
      "selectionReasons": [],
      "preserved": false
    },
    {
      "ordinal": 1,
      "txid": "b3b18fd4a565b26f39cb1cda7a1a1f42557822e7d683fc0c9e5c05fb01b20faa",
      "size": 1356,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 2,
      "txid": "ff2c220e5731be0e8ea4e57206f9b594e69333c1b39abc78b0d97ac98dc9bf13",
      "size": 822,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 3,
      "txid": "e5165a0227eb1c8ac6f4b36dbe5e1c3c102d6b6dcc6851ed814d558b3be8b30f",
      "size": 847,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 4,
      "txid": "3bdee5d49c061d6542250943a1b30ea7d8260f09cc660b698467b38cdaf251c9",
      "size": 1954,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 5,
      "txid": "e1cffcfd4261ce0b7d7e4e820844abb69a3353717676278b274e383b51fa6d1c",
      "size": 2744,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 6,
      "txid": "13300cf351e620d9671aca4d172e594dd45a0dc8d233e571cfe6033c9558b71d",
      "size": 974,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 7,
      "txid": "e862a10c70152de3c94a13887319905f2072a0b7cbf40bb024630672ebd58a92",
      "size": 2615,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 8,
      "txid": "929073dfce64a89cb8655176af6376082420f15a80a01aff07e794043cdc426e",
      "size": 823,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 9,
      "txid": "ed7a632d28a1e1b58b46b791d7ace808ee9352bcf4265790b40e8f65d6979582",
      "size": 3702,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 10,
      "txid": "352ee50d6936a068efe90781db93098f18eb3375dff8eacc9bfc771ee1745bff",
      "size": 1946,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 11,
      "txid": "28a064998aee73982a66336894626c77ec88a58108feebeee14af14ceba2b577",
      "size": 997,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 12,
      "txid": "94ceb3150c4c915e23ae0e1d27b019a3ff2f59eb06e78994b41cd0713c25175a",
      "size": 951,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 13,
      "txid": "83cbf082507a61a86d881f0a420c3dbde97483f6339870bf8a01d9d910103a2a",
      "size": 983,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 14,
      "txid": "8f532ff2be2d6b40e3191c4bad576cc02ce33081737f2ce56abdf464904040af",
      "size": 3574,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 15,
      "txid": "7d4895e5936400858072549e7ffb56432bd47e46a41c26e31f2e341970b7f4cd",
      "size": 802,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 16,
      "txid": "22e8c08f3546f511fe776573e4bc3ac4f6efbd5a5fee471acec87867e51d78a7",
      "size": 1270,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 17,
      "txid": "6e4a6b3d34474be2801d4ae19eb49bd40ef873937b4bd21fa13f570f2f809063",
      "size": 1535546,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 18,
      "txid": "1f5607147cfc667cf96231ef771635d8aec992bbd5d27dd880795bf5979bee51",
      "size": 1476930,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 19,
      "txid": "36ed5782dba16ae72d943b5101467d4d649da4802447e6deaea8b3259832cf53",
      "size": 4386,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 20,
      "txid": "3de7a615d204af9c38954cfc59d9379620609e1af53be3402dc4fa056806e55e",
      "size": 803,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 21,
      "txid": "e923335c810a2ae17cf4813b3a830d52faf7c09872fcc313399203ca3b6da795",
      "size": 3918,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 22,
      "txid": "54e9e2f6d6c3ac8afc1dd3545a06d23b464709be175a2dc445425bcafc9c5d4f",
      "size": 642,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 23,
      "txid": "8961ac0f811ef1c0f31d4a2d30e1240495f834550e7d3a4a47dfa8ce59d75eee",
      "size": 4501,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    }
  ],
  "stop": "end",
  "complete": true,
  "height": 202056,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "blockHash": "000000000000001f847a92c32a7f471ba7ab62820c4bcbe3787be12473ec485b",
  "blockTime": 1796623422,
  "enumerationComplete": true
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 98 receipts, 3212 selected records
[main 470349f54] Preserve native MVC selection at 202056:0
 52 files changed, 786 insertions(+), 5 deletions(-)
 create mode 100644 data/coverage/mvc/202056.json
 create mode 100644 data/coverage/mvc/attempts/202056/7896d2f02ccc4c6c9ce299ddd7b96a60.json
 create mode 100644 data/transactions/mvc/202/202056/13300cf351e620d9671aca4d172e594dd45a0dc8d233e571cfe6033c9558b71d.meta.json
 create mode 100644 data/transactions/mvc/202/202056/13300cf351e620d9671aca4d172e594dd45a0dc8d233e571cfe6033c9558b71d.tx
 create mode 100644 data/transactions/mvc/202/202056/1f5607147cfc667cf96231ef771635d8aec992bbd5d27dd880795bf5979bee51.meta.json
 create mode 100644 data/transactions/mvc/202/202056/1f5607147cfc667cf96231ef771635d8aec992bbd5d27dd880795bf5979bee51.tx
 create mode 100644 data/transactions/mvc/202/202056/22e8c08f3546f511fe776573e4bc3ac4f6efbd5a5fee471acec87867e51d78a7.meta.json
 create mode 100644 data/transactions/mvc/202/202056/22e8c08f3546f511fe776573e4bc3ac4f6efbd5a5fee471acec87867e51d78a7.tx
 create mode 100644 data/transactions/mvc/202/202056/28a064998aee73982a66336894626c77ec88a58108feebeee14af14ceba2b577.meta.json
 create mode 100644 data/transactions/mvc/202/202056/28a064998aee73982a66336894626c77ec88a58108feebeee14af14ceba2b577.tx
 create mode 100644 data/transactions/mvc/202/202056/352ee50d6936a068efe90781db93098f18eb3375dff8eacc9bfc771ee1745bff.meta.json
 create mode 100644 data/transactions/mvc/202/202056/352ee50d6936a068efe90781db93098f18eb3375dff8eacc9bfc771ee1745bff.tx
 create mode 100644 data/transactions/mvc/202/202056/36ed5782dba16ae72d943b5101467d4d649da4802447e6deaea8b3259832cf53.meta.json
 create mode 100644 data/transactions/mvc/202/202056/36ed5782dba16ae72d943b5101467d4d649da4802447e6deaea8b3259832cf53.tx
 create mode 100644 data/transactions/mvc/202/202056/3bdee5d49c061d6542250943a1b30ea7d8260f09cc660b698467b38cdaf251c9.meta.json
 create mode 100644 data/transactions/mvc/202/202056/3bdee5d49c061d6542250943a1b30ea7d8260f09cc660b698467b38cdaf251c9.tx
 create mode 100644 data/transactions/mvc/202/202056/3de7a615d204af9c38954cfc59d9379620609e1af53be3402dc4fa056806e55e.meta.json
 create mode 100644 data/transactions/mvc/202/202056/3de7a615d204af9c38954cfc59d9379620609e1af53be3402dc4fa056806e55e.tx
 create mode 100644 data/transactions/mvc/202/202056/54e9e2f6d6c3ac8afc1dd3545a06d23b464709be175a2dc445425bcafc9c5d4f.meta.json
 create mode 100644 data/transactions/mvc/202/202056/54e9e2f6d6c3ac8afc1dd3545a06d23b464709be175a2dc445425bcafc9c5d4f.tx
 create mode 100644 data/transactions/mvc/202/202056/6e4a6b3d34474be2801d4ae19eb49bd40ef873937b4bd21fa13f570f2f809063.meta.json
 create mode 100644 data/transactions/mvc/202/202056/6e4a6b3d34474be2801d4ae19eb49bd40ef873937b4bd21fa13f570f2f809063.tx
 create mode 100644 data/transactions/mvc/202/202056/7d4895e5936400858072549e7ffb56432bd47e46a41c26e31f2e341970b7f4cd.meta.json
 create mode 100644 data/transactions/mvc/202/202056/7d4895e5936400858072549e7ffb56432bd47e46a41c26e31f2e341970b7f4cd.tx
 create mode 100644 data/transactions/mvc/202/202056/83cbf082507a61a86d881f0a420c3dbde97483f6339870bf8a01d9d910103a2a.meta.json
 create mode 100644 data/transactions/mvc/202/202056/83cbf082507a61a86d881f0a420c3dbde97483f6339870bf8a01d9d910103a2a.tx
 create mode 100644 data/transactions/mvc/202/202056/8961ac0f811ef1c0f31d4a2d30e1240495f834550e7d3a4a47dfa8ce59d75eee.meta.json
 create mode 100644 data/transactions/mvc/202/202056/8961ac0f811ef1c0f31d4a2d30e1240495f834550e7d3a4a47dfa8ce59d75eee.tx
 create mode 100644 data/transactions/mvc/202/202056/8f532ff2be2d6b40e3191c4bad576cc02ce33081737f2ce56abdf464904040af.meta.json
 create mode 100644 data/transactions/mvc/202/202056/8f532ff2be2d6b40e3191c4bad576cc02ce33081737f2ce56abdf464904040af.tx
 create mode 100644 data/transactions/mvc/202/202056/929073dfce64a89cb8655176af6376082420f15a80a01aff07e794043cdc426e.meta.json
 create mode 100644 data/transactions/mvc/202/202056/929073dfce64a89cb8655176af6376082420f15a80a01aff07e794043cdc426e.tx
 create mode 100644 data/transactions/mvc/202/202056/94ceb3150c4c915e23ae0e1d27b019a3ff2f59eb06e78994b41cd0713c25175a.meta.json
 create mode 100644 data/transactions/mvc/202/202056/94ceb3150c4c915e23ae0e1d27b019a3ff2f59eb06e78994b41cd0713c25175a.tx
 create mode 100644 data/transactions/mvc/202/202056/b3b18fd4a565b26f39cb1cda7a1a1f42557822e7d683fc0c9e5c05fb01b20faa.meta.json
 create mode 100644 data/transactions/mvc/202/202056/b3b18fd4a565b26f39cb1cda7a1a1f42557822e7d683fc0c9e5c05fb01b20faa.tx
 create mode 100644 data/transactions/mvc/202/202056/block.json
 create mode 100644 data/transactions/mvc/202/202056/e1cffcfd4261ce0b7d7e4e820844abb69a3353717676278b274e383b51fa6d1c.meta.json
 create mode 100644 data/transactions/mvc/202/202056/e1cffcfd4261ce0b7d7e4e820844abb69a3353717676278b274e383b51fa6d1c.tx
 create mode 100644 data/transactions/mvc/202/202056/e5165a0227eb1c8ac6f4b36dbe5e1c3c102d6b6dcc6851ed814d558b3be8b30f.meta.json
 create mode 100644 data/transactions/mvc/202/202056/e5165a0227eb1c8ac6f4b36dbe5e1c3c102d6b6dcc6851ed814d558b3be8b30f.tx
 create mode 100644 data/transactions/mvc/202/202056/e862a10c70152de3c94a13887319905f2072a0b7cbf40bb024630672ebd58a92.meta.json
 create mode 100644 data/transactions/mvc/202/202056/e862a10c70152de3c94a13887319905f2072a0b7cbf40bb024630672ebd58a92.tx
 create mode 100644 data/transactions/mvc/202/202056/e923335c810a2ae17cf4813b3a830d52faf7c09872fcc313399203ca3b6da795.meta.json
 create mode 100644 data/transactions/mvc/202/202056/e923335c810a2ae17cf4813b3a830d52faf7c09872fcc313399203ca3b6da795.tx
 create mode 100644 data/transactions/mvc/202/202056/ed7a632d28a1e1b58b46b791d7ace808ee9352bcf4265790b40e8f65d6979582.meta.json
 create mode 100644 data/transactions/mvc/202/202056/ed7a632d28a1e1b58b46b791d7ace808ee9352bcf4265790b40e8f65d6979582.tx
 create mode 100644 data/transactions/mvc/202/202056/ff2c220e5731be0e8ea4e57206f9b594e69333c1b39abc78b0d97ac98dc9bf13.meta.json
 create mode 100644 data/transactions/mvc/202/202056/ff2c220e5731be0e8ea4e57206f9b594e69333c1b39abc78b0d97ac98dc9bf13.tx
Enumerating objects: 76, done.
Counting objects:   1% (1/76)Counting objects:   2% (2/76)Counting objects:   3% (3/76)Counting objects:   5% (4/76)Counting objects:   6% (5/76)Counting objects:   7% (6/76)Counting objects:   9% (7/76)Counting objects:  10% (8/76)Counting objects:  11% (9/76)Counting objects:  13% (10/76)Counting objects:  14% (11/76)Counting objects:  15% (12/76)Counting objects:  17% (13/76)Counting objects:  18% (14/76)Counting objects:  19% (15/76)Counting objects:  21% (16/76)Counting objects:  22% (17/76)Counting objects:  23% (18/76)Counting objects:  25% (19/76)Counting objects:  26% (20/76)Counting objects:  27% (21/76)Counting objects:  28% (22/76)Counting objects:  30% (23/76)Counting objects:  31% (24/76)Counting objects:  32% (25/76)Counting objects:  34% (26/76)Counting objects:  35% (27/76)Counting objects:  36% (28/76)Counting objects:  38% (29/76)Counting objects:  39% (30/76)Counting objects:  40% (31/76)Counting objects:  42% (32/76)Counting objects:  43% (33/76)Counting objects:  44% (34/76)Counting objects:  46% (35/76)Counting objects:  47% (36/76)Counting objects:  48% (37/76)Counting objects:  50% (38/76)Counting objects:  51% (39/76)Counting objects:  52% (40/76)Counting objects:  53% (41/76)Counting objects:  55% (42/76)Counting objects:  56% (43/76)Counting objects:  57% (44/76)Counting objects:  59% (45/76)Counting objects:  60% (46/76)Counting objects:  61% (47/76)Counting objects:  63% (48/76)Counting objects:  64% (49/76)Counting objects:  65% (50/76)Counting objects:  67% (51/76)Counting objects:  68% (52/76)Counting objects:  69% (53/76)Counting objects:  71% (54/76)Counting objects:  72% (55/76)Counting objects:  73% (56/76)Counting objects:  75% (57/76)Counting objects:  76% (58/76)Counting objects:  77% (59/76)Counting objects:  78% (60/76)Counting objects:  80% (61/76)Counting objects:  81% (62/76)Counting objects:  82% (63/76)Counting objects:  84% (64/76)Counting objects:  85% (65/76)Counting objects:  86% (66/76)Counting objects:  88% (67/76)Counting objects:  89% (68/76)Counting objects:  90% (69/76)Counting objects:  92% (70/76)Counting objects:  93% (71/76)Counting objects:  94% (72/76)Counting objects:  96% (73/76)Counting objects:  97% (74/76)Counting objects:  98% (75/76)Counting objects: 100% (76/76)Counting objects: 100% (76/76), done.
Delta compression using up to 2 threads
Compressing objects:   1% (1/64)Compressing objects:   3% (2/64)Compressing objects:   4% (3/64)Compressing objects:   6% (4/64)Compressing objects:   7% (5/64)Compressing objects:   9% (6/64)Compressing objects:  10% (7/64)Compressing objects:  12% (8/64)Compressing objects:  14% (9/64)Compressing objects:  15% (10/64)Compressing objects:  17% (11/64)Compressing objects:  18% (12/64)Compressing objects:  20% (13/64)Compressing objects:  21% (14/64)Compressing objects:  23% (15/64)Compressing objects:  25% (16/64)Compressing objects:  26% (17/64)Compressing objects:  28% (18/64)Compressing objects:  29% (19/64)Compressing objects:  31% (20/64)Compressing objects:  32% (21/64)Compressing objects:  34% (22/64)Compressing objects:  35% (23/64)Compressing objects:  37% (24/64)Compressing objects:  39% (25/64)Compressing objects:  40% (26/64)Compressing objects:  42% (27/64)Compressing objects:  43% (28/64)Compressing objects:  45% (29/64)Compressing objects:  46% (30/64)Compressing objects:  48% (31/64)Compressing objects:  50% (32/64)Compressing objects:  51% (33/64)Compressing objects:  53% (34/64)Compressing objects:  54% (35/64)Compressing objects:  56% (36/64)Compressing objects:  57% (37/64)Compressing objects:  59% (38/64)Compressing objects:  60% (39/64)Compressing objects:  62% (40/64)Compressing objects:  64% (41/64)Compressing objects:  65% (42/64)Compressing objects:  67% (43/64)Compressing objects:  68% (44/64)Compressing objects:  70% (45/64)Compressing objects:  71% (46/64)Compressing objects:  73% (47/64)Compressing objects:  75% (48/64)Compressing objects:  76% (49/64)Compressing objects:  78% (50/64)Compressing objects:  79% (51/64)Compressing objects:  81% (52/64)Compressing objects:  82% (53/64)Compressing objects:  84% (54/64)Compressing objects:  85% (55/64)Compressing objects:  87% (56/64)Compressing objects:  89% (57/64)Compressing objects:  90% (58/64)Compressing objects:  92% (59/64)Compressing objects:  93% (60/64)Compressing objects:  95% (61/64)Compressing objects:  96% (62/64)Compressing objects:  98% (63/64)Compressing objects: 100% (64/64)Compressing objects: 100% (64/64), done.
Writing objects:   1% (1/64)Writing objects:   3% (2/64)Writing objects:   4% (3/64)Writing objects:   6% (4/64)Writing objects:   7% (5/64)Writing objects:   9% (6/64)Writing objects:  10% (7/64)Writing objects:  12% (8/64)Writing objects:  14% (9/64)Writing objects:  15% (10/64)Writing objects:  17% (11/64)Writing objects:  18% (12/64)Writing objects:  20% (13/64)Writing objects:  21% (14/64)Writing objects:  23% (15/64)Writing objects:  25% (16/64)Writing objects:  26% (17/64)Writing objects:  29% (19/64)Writing objects:  31% (20/64)Writing objects:  34% (22/64)Writing objects:  35% (23/64)Writing objects:  37% (24/64)Writing objects:  39% (25/64)Writing objects:  40% (26/64)Writing objects:  42% (27/64)Writing objects:  43% (28/64)Writing objects:  45% (29/64)Writing objects:  46% (30/64)Writing objects:  48% (31/64)Writing objects:  50% (32/64)Writing objects:  51% (33/64)Writing objects:  53% (34/64)Writing objects:  54% (35/64)Writing objects:  56% (36/64)Writing objects:  57% (37/64)Writing objects:  59% (38/64)Writing objects:  60% (39/64)Writing objects:  62% (40/64)Writing objects:  64% (41/64)Writing objects:  65% (42/64)Writing objects:  67% (43/64)Writing objects:  68% (44/64)Writing objects:  70% (45/64)Writing objects:  71% (46/64)Writing objects:  73% (47/64)Writing objects:  75% (48/64)Writing objects:  76% (49/64)Writing objects:  78% (50/64)Writing objects:  79% (51/64)Writing objects:  81% (52/64)Writing objects:  82% (53/64)Writing objects:  84% (54/64)Writing objects:  85% (55/64)Writing objects:  87% (56/64)Writing objects:  89% (57/64)Writing objects:  90% (58/64)Writing objects:  92% (59/64)Writing objects:  93% (60/64)Writing objects:  95% (61/64)Writing objects:  96% (62/64)Writing objects:  98% (63/64)Writing objects: 100% (64/64)Writing objects: 100% (64/64), 2.89 MiB | 7.38 MiB/s, done.
Total 64 (delta 31), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/31)[Kremote: Resolving deltas:   3% (1/31)[Kremote: Resolving deltas:   6% (2/31)[Kremote: Resolving deltas:   9% (3/31)[Kremote: Resolving deltas:  12% (4/31)[Kremote: Resolving deltas:  16% (5/31)[Kremote: Resolving deltas:  19% (6/31)[Kremote: Resolving deltas:  22% (7/31)[Kremote: Resolving deltas:  25% (8/31)[Kremote: Resolving deltas:  29% (9/31)[Kremote: Resolving deltas:  32% (10/31)[Kremote: Resolving deltas:  35% (11/31)[Kremote: Resolving deltas:  38% (12/31)[Kremote: Resolving deltas:  41% (13/31)[Kremote: Resolving deltas:  45% (14/31)[Kremote: Resolving deltas:  48% (15/31)[Kremote: Resolving deltas:  51% (16/31)[Kremote: Resolving deltas:  54% (17/31)[Kremote: Resolving deltas:  58% (18/31)[Kremote: Resolving deltas:  61% (19/31)[Kremote: Resolving deltas:  64% (20/31)[Kremote: Resolving deltas:  67% (21/31)[Kremote: Resolving deltas:  70% (22/31)[Kremote: Resolving deltas:  74% (23/31)[Kremote: Resolving deltas:  77% (24/31)[Kremote: Resolving deltas:  80% (25/31)[Kremote: Resolving deltas:  83% (26/31)[Kremote: Resolving deltas:  87% (27/31)[Kremote: Resolving deltas:  90% (28/31)[Kremote: Resolving deltas:  93% (29/31)[Kremote: Resolving deltas:  96% (30/31)[Kremote: Resolving deltas: 100% (31/31)[Kremote: Resolving deltas: 100% (31/31), completed with 10 local objects.[K
To github.com:johnrigler/chisel_2026.git
   7bac59595..470349f54  HEAD -> main
Published checkpoint: (202055, 0)
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC scan slice: 2026-12-12T06:53:30+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "startOrdinal": 0,
  "nextOrdinal": 29,
  "enumerated": 29,
  "verified": 29,
  "selected": 28,
  "selectedTxids": [
    "9966988a4fd1be17cfe3549c26d172d2e0396a60d183be7301b6a58e3d3b6a79",
    "bb714c88f5d98d9f8f6c648d202540b5f7d93d3107528e2070b30a90c13c49dc",
    "25bf795e27b23df94a1d00010bd81cea7d0540fa8884d15b967f2e07cca20543",
    "d54d3de089026d37e433eea631bb56b6b85b07628758f6e86df5522519e26ae8",
    "d0dae4959049967e258002d773b0318d9c29e14fdb4db16f2a4625aaabe10e8e",
    "707113bf4c1863b60eab2e33cdefa5559462949cb597cc14d5c14a60503b5895",
    "586a44198a5c73222ecf0f1cedb74b1dfed27c07a366e84d3d706c1656703cb4",
    "a662b82eedc2eb343bad6a2903e765fa88659722bf3796efc42e80318b6a4f9f",
    "9c13869fb3447140e98c14951bbd4e5d893c06d02f2ac33ba4ec76480c8d63aa",
    "5ff29f3f53e72eb9a59b17dfcec0ee9217ace95cf86b9f9398baa815352c7092",
    "7ca545752b9af14daf8c7c779de76b492055cb702ac1fa68e3707d2bdc028466",
    "0027b1d68e994c4561be33bb82b8b1972b3ad6e197b04d5f7d2154f56f1b937b",
    "6f90a962740814d6d22f1694a40b3fd386a096210958e6ff39298496b45443da",
    "451ff0597a4dd8a516135d2e6c64255c77213ae2279a9e37153895135e3e96e3",
    "a0ed1b399cbd0681208b301298279bc24b214f10bad4ffafa2b8731b214ad96d",
    "ecf574f218655a2f9b1da99472feb01d15d9775326f6eb687679d11f43631ab9",
    "534d139eb0af1b77d38ea8bda0b1c93024c58119985c11bc5aa6562d7edeff92",
    "7a6a9a60402d42ecbd0807f2478abd9c18d23fc8a4c5a662df371d0108e869b3",
    "db0938fc69c3a570e696abfc6521adc339e8a3cafccd41f4003e86b031aafcd9",
    "8ed9eaed64553af0a4bd99984987029919f0d79183050ec5c595ae21c7e3479f",
    "34248224dd29f7aa8cb9c3ef64c1f53106d4dc4c45b8356e55cd7f8c951abf05",
    "bf70148b0e4441db0a808b684b837c5b7d3d484a16dd344f85056786f8d3d127",
    "1c37f19caf68e5753584254928159bd46b1d83fd4457d60b401dd8515e54d4b4",
    "bfe3cb6d4020a64540490cadd10304ae28edaaca48af0e7b33b5ae38fe5b93fc",
    "21f09c29848fd422b6b9f85572b670d8fd2f0e9e939cf1538cb872be4a987643",
    "8069b6d77457a756f706e33a0d8f943ee72cffa76160f8415ae8982ee8e0fc09",
    "10cae25d13908e03da1279fcce9faeb46c48aa285ce2028ac0dc456b2b9e48ad",
    "53e8a82424d6028202b00b398fa130ccb08fafd305d077fabea49071be678c1e"
  ],
  "unavailable": [],
  "observations": [
    {
      "ordinal": 0,
      "txid": "1e41a5c7778a1bbe29ac1d56ec67a01c28a9b22d10cce81619ed527cf8a72767",
      "size": 171,
      "selectionReasons": [],
      "preserved": false
    },
    {
      "ordinal": 1,
      "txid": "9966988a4fd1be17cfe3549c26d172d2e0396a60d183be7301b6a58e3d3b6a79",
      "size": 784,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 2,
      "txid": "bb714c88f5d98d9f8f6c648d202540b5f7d93d3107528e2070b30a90c13c49dc",
      "size": 2552,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 3,
      "txid": "25bf795e27b23df94a1d00010bd81cea7d0540fa8884d15b967f2e07cca20543",
      "size": 4471,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 4,
      "txid": "d54d3de089026d37e433eea631bb56b6b85b07628758f6e86df5522519e26ae8",
      "size": 784,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 5,
      "txid": "d0dae4959049967e258002d773b0318d9c29e14fdb4db16f2a4625aaabe10e8e",
      "size": 4408,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 6,
      "txid": "707113bf4c1863b60eab2e33cdefa5559462949cb597cc14d5c14a60503b5895",
      "size": 4087,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 7,
      "txid": "586a44198a5c73222ecf0f1cedb74b1dfed27c07a366e84d3d706c1656703cb4",
      "size": 847,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 8,
      "txid": "a662b82eedc2eb343bad6a2903e765fa88659722bf3796efc42e80318b6a4f9f",
      "size": 3088,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 9,
      "txid": "9c13869fb3447140e98c14951bbd4e5d893c06d02f2ac33ba4ec76480c8d63aa",
      "size": 6967,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 10,
      "txid": "5ff29f3f53e72eb9a59b17dfcec0ee9217ace95cf86b9f9398baa815352c7092",
      "size": 4752,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 11,
      "txid": "7ca545752b9af14daf8c7c779de76b492055cb702ac1fa68e3707d2bdc028466",
      "size": 804,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 12,
      "txid": "0027b1d68e994c4561be33bb82b8b1972b3ad6e197b04d5f7d2154f56f1b937b",
      "size": 5090,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 13,
      "txid": "6f90a962740814d6d22f1694a40b3fd386a096210958e6ff39298496b45443da",
      "size": 802,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 14,
      "txid": "451ff0597a4dd8a516135d2e6c64255c77213ae2279a9e37153895135e3e96e3",
      "size": 3492,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 15,
      "txid": "a0ed1b399cbd0681208b301298279bc24b214f10bad4ffafa2b8731b214ad96d",
      "size": 4663,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 16,
      "txid": "ecf574f218655a2f9b1da99472feb01d15d9775326f6eb687679d11f43631ab9",
      "size": 847,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 17,
      "txid": "534d139eb0af1b77d38ea8bda0b1c93024c58119985c11bc5aa6562d7edeff92",
      "size": 2703,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 18,
      "txid": "7a6a9a60402d42ecbd0807f2478abd9c18d23fc8a4c5a662df371d0108e869b3",
      "size": 4302,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 19,
      "txid": "db0938fc69c3a570e696abfc6521adc339e8a3cafccd41f4003e86b031aafcd9",
      "size": 784,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 20,
      "txid": "8ed9eaed64553af0a4bd99984987029919f0d79183050ec5c595ae21c7e3479f",
      "size": 2936,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 21,
      "txid": "34248224dd29f7aa8cb9c3ef64c1f53106d4dc4c45b8356e55cd7f8c951abf05",
      "size": 3446,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 22,
      "txid": "bf70148b0e4441db0a808b684b837c5b7d3d484a16dd344f85056786f8d3d127",
      "size": 759,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 23,
      "txid": "1c37f19caf68e5753584254928159bd46b1d83fd4457d60b401dd8515e54d4b4",
      "size": 1870,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 24,
      "txid": "bfe3cb6d4020a64540490cadd10304ae28edaaca48af0e7b33b5ae38fe5b93fc",
      "size": 278,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 25,
      "txid": "21f09c29848fd422b6b9f85572b670d8fd2f0e9e939cf1538cb872be4a987643",
      "size": 487,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 26,
      "txid": "8069b6d77457a756f706e33a0d8f943ee72cffa76160f8415ae8982ee8e0fc09",
      "size": 4152,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 27,
      "txid": "10cae25d13908e03da1279fcce9faeb46c48aa285ce2028ac0dc456b2b9e48ad",
      "size": 1315,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 28,
      "txid": "53e8a82424d6028202b00b398fa130ccb08fafd305d077fabea49071be678c1e",
      "size": 674,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    }
  ],
  "stop": "end",
  "complete": true,
  "height": 202055,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "blockHash": "000000000000001e309db792fad2c88f7db2c87acd7067bda26ccdab3ff1a9d4",
  "blockTime": 1796622325,
  "enumerationComplete": true
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 99 receipts, 3240 selected records
[main 2dbb9b25e] Preserve native MVC selection at 202055:0
 62 files changed, 945 insertions(+), 5 deletions(-)
 create mode 100644 data/coverage/mvc/202055.json
 create mode 100644 data/coverage/mvc/attempts/202055/1058a12767c949a89048a8e17ebd1a1c.json
 create mode 100644 data/transactions/mvc/202/202055/0027b1d68e994c4561be33bb82b8b1972b3ad6e197b04d5f7d2154f56f1b937b.meta.json
 create mode 100644 data/transactions/mvc/202/202055/0027b1d68e994c4561be33bb82b8b1972b3ad6e197b04d5f7d2154f56f1b937b.tx
 create mode 100644 data/transactions/mvc/202/202055/10cae25d13908e03da1279fcce9faeb46c48aa285ce2028ac0dc456b2b9e48ad.meta.json
 create mode 100644 data/transactions/mvc/202/202055/10cae25d13908e03da1279fcce9faeb46c48aa285ce2028ac0dc456b2b9e48ad.tx
 create mode 100644 data/transactions/mvc/202/202055/1c37f19caf68e5753584254928159bd46b1d83fd4457d60b401dd8515e54d4b4.meta.json
 create mode 100644 data/transactions/mvc/202/202055/1c37f19caf68e5753584254928159bd46b1d83fd4457d60b401dd8515e54d4b4.tx
 create mode 100644 data/transactions/mvc/202/202055/21f09c29848fd422b6b9f85572b670d8fd2f0e9e939cf1538cb872be4a987643.meta.json
 create mode 100644 data/transactions/mvc/202/202055/21f09c29848fd422b6b9f85572b670d8fd2f0e9e939cf1538cb872be4a987643.tx
 create mode 100644 data/transactions/mvc/202/202055/25bf795e27b23df94a1d00010bd81cea7d0540fa8884d15b967f2e07cca20543.meta.json
 create mode 100644 data/transactions/mvc/202/202055/25bf795e27b23df94a1d00010bd81cea7d0540fa8884d15b967f2e07cca20543.tx
 create mode 100644 data/transactions/mvc/202/202055/34248224dd29f7aa8cb9c3ef64c1f53106d4dc4c45b8356e55cd7f8c951abf05.meta.json
 create mode 100644 data/transactions/mvc/202/202055/34248224dd29f7aa8cb9c3ef64c1f53106d4dc4c45b8356e55cd7f8c951abf05.tx
 create mode 100644 data/transactions/mvc/202/202055/451ff0597a4dd8a516135d2e6c64255c77213ae2279a9e37153895135e3e96e3.meta.json
 create mode 100644 data/transactions/mvc/202/202055/451ff0597a4dd8a516135d2e6c64255c77213ae2279a9e37153895135e3e96e3.tx
 create mode 100644 data/transactions/mvc/202/202055/534d139eb0af1b77d38ea8bda0b1c93024c58119985c11bc5aa6562d7edeff92.meta.json
 create mode 100644 data/transactions/mvc/202/202055/534d139eb0af1b77d38ea8bda0b1c93024c58119985c11bc5aa6562d7edeff92.tx
 create mode 100644 data/transactions/mvc/202/202055/53e8a82424d6028202b00b398fa130ccb08fafd305d077fabea49071be678c1e.meta.json
 create mode 100644 data/transactions/mvc/202/202055/53e8a82424d6028202b00b398fa130ccb08fafd305d077fabea49071be678c1e.tx
 create mode 100644 data/transactions/mvc/202/202055/586a44198a5c73222ecf0f1cedb74b1dfed27c07a366e84d3d706c1656703cb4.meta.json
 create mode 100644 data/transactions/mvc/202/202055/586a44198a5c73222ecf0f1cedb74b1dfed27c07a366e84d3d706c1656703cb4.tx
 create mode 100644 data/transactions/mvc/202/202055/5ff29f3f53e72eb9a59b17dfcec0ee9217ace95cf86b9f9398baa815352c7092.meta.json
 create mode 100644 data/transactions/mvc/202/202055/5ff29f3f53e72eb9a59b17dfcec0ee9217ace95cf86b9f9398baa815352c7092.tx
 create mode 100644 data/transactions/mvc/202/202055/6f90a962740814d6d22f1694a40b3fd386a096210958e6ff39298496b45443da.meta.json
 create mode 100644 data/transactions/mvc/202/202055/6f90a962740814d6d22f1694a40b3fd386a096210958e6ff39298496b45443da.tx
 create mode 100644 data/transactions/mvc/202/202055/707113bf4c1863b60eab2e33cdefa5559462949cb597cc14d5c14a60503b5895.meta.json
 create mode 100644 data/transactions/mvc/202/202055/707113bf4c1863b60eab2e33cdefa5559462949cb597cc14d5c14a60503b5895.tx
 create mode 100644 data/transactions/mvc/202/202055/7a6a9a60402d42ecbd0807f2478abd9c18d23fc8a4c5a662df371d0108e869b3.meta.json
 create mode 100644 data/transactions/mvc/202/202055/7a6a9a60402d42ecbd0807f2478abd9c18d23fc8a4c5a662df371d0108e869b3.tx
 create mode 100644 data/transactions/mvc/202/202055/7ca545752b9af14daf8c7c779de76b492055cb702ac1fa68e3707d2bdc028466.meta.json
 create mode 100644 data/transactions/mvc/202/202055/7ca545752b9af14daf8c7c779de76b492055cb702ac1fa68e3707d2bdc028466.tx
 create mode 100644 data/transactions/mvc/202/202055/8069b6d77457a756f706e33a0d8f943ee72cffa76160f8415ae8982ee8e0fc09.meta.json
 create mode 100644 data/transactions/mvc/202/202055/8069b6d77457a756f706e33a0d8f943ee72cffa76160f8415ae8982ee8e0fc09.tx
 create mode 100644 data/transactions/mvc/202/202055/8ed9eaed64553af0a4bd99984987029919f0d79183050ec5c595ae21c7e3479f.meta.json
 create mode 100644 data/transactions/mvc/202/202055/8ed9eaed64553af0a4bd99984987029919f0d79183050ec5c595ae21c7e3479f.tx
 create mode 100644 data/transactions/mvc/202/202055/9966988a4fd1be17cfe3549c26d172d2e0396a60d183be7301b6a58e3d3b6a79.meta.json
 create mode 100644 data/transactions/mvc/202/202055/9966988a4fd1be17cfe3549c26d172d2e0396a60d183be7301b6a58e3d3b6a79.tx
 create mode 100644 data/transactions/mvc/202/202055/9c13869fb3447140e98c14951bbd4e5d893c06d02f2ac33ba4ec76480c8d63aa.meta.json
 create mode 100644 data/transactions/mvc/202/202055/9c13869fb3447140e98c14951bbd4e5d893c06d02f2ac33ba4ec76480c8d63aa.tx
 create mode 100644 data/transactions/mvc/202/202055/a0ed1b399cbd0681208b301298279bc24b214f10bad4ffafa2b8731b214ad96d.meta.json
 create mode 100644 data/transactions/mvc/202/202055/a0ed1b399cbd0681208b301298279bc24b214f10bad4ffafa2b8731b214ad96d.tx
 create mode 100644 data/transactions/mvc/202/202055/a662b82eedc2eb343bad6a2903e765fa88659722bf3796efc42e80318b6a4f9f.meta.json
 create mode 100644 data/transactions/mvc/202/202055/a662b82eedc2eb343bad6a2903e765fa88659722bf3796efc42e80318b6a4f9f.tx
 create mode 100644 data/transactions/mvc/202/202055/bb714c88f5d98d9f8f6c648d202540b5f7d93d3107528e2070b30a90c13c49dc.meta.json
 create mode 100644 data/transactions/mvc/202/202055/bb714c88f5d98d9f8f6c648d202540b5f7d93d3107528e2070b30a90c13c49dc.tx
 create mode 100644 data/transactions/mvc/202/202055/bf70148b0e4441db0a808b684b837c5b7d3d484a16dd344f85056786f8d3d127.meta.json
 create mode 100644 data/transactions/mvc/202/202055/bf70148b0e4441db0a808b684b837c5b7d3d484a16dd344f85056786f8d3d127.tx
 create mode 100644 data/transactions/mvc/202/202055/bfe3cb6d4020a64540490cadd10304ae28edaaca48af0e7b33b5ae38fe5b93fc.meta.json
 create mode 100644 data/transactions/mvc/202/202055/bfe3cb6d4020a64540490cadd10304ae28edaaca48af0e7b33b5ae38fe5b93fc.tx
 create mode 100644 data/transactions/mvc/202/202055/block.json
 create mode 100644 data/transactions/mvc/202/202055/d0dae4959049967e258002d773b0318d9c29e14fdb4db16f2a4625aaabe10e8e.meta.json
 create mode 100644 data/transactions/mvc/202/202055/d0dae4959049967e258002d773b0318d9c29e14fdb4db16f2a4625aaabe10e8e.tx
 create mode 100644 data/transactions/mvc/202/202055/d54d3de089026d37e433eea631bb56b6b85b07628758f6e86df5522519e26ae8.meta.json
 create mode 100644 data/transactions/mvc/202/202055/d54d3de089026d37e433eea631bb56b6b85b07628758f6e86df5522519e26ae8.tx
 create mode 100644 data/transactions/mvc/202/202055/db0938fc69c3a570e696abfc6521adc339e8a3cafccd41f4003e86b031aafcd9.meta.json
 create mode 100644 data/transactions/mvc/202/202055/db0938fc69c3a570e696abfc6521adc339e8a3cafccd41f4003e86b031aafcd9.tx
 create mode 100644 data/transactions/mvc/202/202055/ecf574f218655a2f9b1da99472feb01d15d9775326f6eb687679d11f43631ab9.meta.json
 create mode 100644 data/transactions/mvc/202/202055/ecf574f218655a2f9b1da99472feb01d15d9775326f6eb687679d11f43631ab9.tx
Enumerating objects: 86, done.
Counting objects:   1% (1/86)Counting objects:   2% (2/86)Counting objects:   3% (3/86)Counting objects:   4% (4/86)Counting objects:   5% (5/86)Counting objects:   6% (6/86)Counting objects:   8% (7/86)Counting objects:   9% (8/86)Counting objects:  10% (9/86)Counting objects:  11% (10/86)Counting objects:  12% (11/86)Counting objects:  13% (12/86)Counting objects:  15% (13/86)Counting objects:  16% (14/86)Counting objects:  17% (15/86)Counting objects:  18% (16/86)Counting objects:  19% (17/86)Counting objects:  20% (18/86)Counting objects:  22% (19/86)Counting objects:  23% (20/86)Counting objects:  24% (21/86)Counting objects:  25% (22/86)Counting objects:  26% (23/86)Counting objects:  27% (24/86)Counting objects:  29% (25/86)Counting objects:  30% (26/86)Counting objects:  31% (27/86)Counting objects:  32% (28/86)Counting objects:  33% (29/86)Counting objects:  34% (30/86)Counting objects:  36% (31/86)Counting objects:  37% (32/86)Counting objects:  38% (33/86)Counting objects:  39% (34/86)Counting objects:  40% (35/86)Counting objects:  41% (36/86)Counting objects:  43% (37/86)Counting objects:  44% (38/86)Counting objects:  45% (39/86)Counting objects:  46% (40/86)Counting objects:  47% (41/86)Counting objects:  48% (42/86)Counting objects:  50% (43/86)Counting objects:  51% (44/86)Counting objects:  52% (45/86)Counting objects:  53% (46/86)Counting objects:  54% (47/86)Counting objects:  55% (48/86)Counting objects:  56% (49/86)Counting objects:  58% (50/86)Counting objects:  59% (51/86)Counting objects:  60% (52/86)Counting objects:  61% (53/86)Counting objects:  62% (54/86)Counting objects:  63% (55/86)Counting objects:  65% (56/86)Counting objects:  66% (57/86)Counting objects:  67% (58/86)Counting objects:  68% (59/86)Counting objects:  69% (60/86)Counting objects:  70% (61/86)Counting objects:  72% (62/86)Counting objects:  73% (63/86)Counting objects:  74% (64/86)Counting objects:  75% (65/86)Counting objects:  76% (66/86)Counting objects:  77% (67/86)Counting objects:  79% (68/86)Counting objects:  80% (69/86)Counting objects:  81% (70/86)Counting objects:  82% (71/86)Counting objects:  83% (72/86)Counting objects:  84% (73/86)Counting objects:  86% (74/86)Counting objects:  87% (75/86)Counting objects:  88% (76/86)Counting objects:  89% (77/86)Counting objects:  90% (78/86)Counting objects:  91% (79/86)Counting objects:  93% (80/86)Counting objects:  94% (81/86)Counting objects:  95% (82/86)Counting objects:  96% (83/86)Counting objects:  97% (84/86)Counting objects:  98% (85/86)Counting objects: 100% (86/86)Counting objects: 100% (86/86), done.
Delta compression using up to 2 threads
Compressing objects:   1% (1/74)Compressing objects:   2% (2/74)Compressing objects:   4% (3/74)Compressing objects:   5% (4/74)Compressing objects:   6% (5/74)Compressing objects:   8% (6/74)Compressing objects:   9% (7/74)Compressing objects:  10% (8/74)Compressing objects:  12% (9/74)Compressing objects:  13% (10/74)Compressing objects:  14% (11/74)Compressing objects:  16% (12/74)Compressing objects:  17% (13/74)Compressing objects:  18% (14/74)Compressing objects:  20% (15/74)Compressing objects:  21% (16/74)Compressing objects:  22% (17/74)Compressing objects:  24% (18/74)Compressing objects:  25% (19/74)Compressing objects:  27% (20/74)Compressing objects:  28% (21/74)Compressing objects:  29% (22/74)Compressing objects:  31% (23/74)Compressing objects:  32% (24/74)Compressing objects:  33% (25/74)Compressing objects:  35% (26/74)Compressing objects:  36% (27/74)Compressing objects:  37% (28/74)Compressing objects:  39% (29/74)Compressing objects:  40% (30/74)Compressing objects:  41% (31/74)Compressing objects:  43% (32/74)Compressing objects:  44% (33/74)Compressing objects:  45% (34/74)Compressing objects:  47% (35/74)Compressing objects:  48% (36/74)Compressing objects:  50% (37/74)Compressing objects:  51% (38/74)Compressing objects:  52% (39/74)Compressing objects:  54% (40/74)Compressing objects:  55% (41/74)Compressing objects:  56% (42/74)Compressing objects:  58% (43/74)Compressing objects:  59% (44/74)Compressing objects:  60% (45/74)Compressing objects:  62% (46/74)Compressing objects:  63% (47/74)Compressing objects:  64% (48/74)Compressing objects:  66% (49/74)Compressing objects:  67% (50/74)Compressing objects:  68% (51/74)Compressing objects:  70% (52/74)Compressing objects:  71% (53/74)Compressing objects:  72% (54/74)Compressing objects:  74% (55/74)Compressing objects:  75% (56/74)Compressing objects:  77% (57/74)Compressing objects:  78% (58/74)Compressing objects:  79% (59/74)Compressing objects:  81% (60/74)Compressing objects:  82% (61/74)Compressing objects:  83% (62/74)Compressing objects:  85% (63/74)Compressing objects:  86% (64/74)Compressing objects:  87% (65/74)Compressing objects:  89% (66/74)Compressing objects:  90% (67/74)Compressing objects:  91% (68/74)Compressing objects:  93% (69/74)Compressing objects:  94% (70/74)Compressing objects:  95% (71/74)Compressing objects:  97% (72/74)Compressing objects:  98% (73/74)Compressing objects: 100% (74/74)Compressing objects: 100% (74/74), done.
Writing objects:   1% (1/74)Writing objects:   2% (2/74)Writing objects:   4% (3/74)Writing objects:   5% (4/74)Writing objects:   6% (5/74)Writing objects:   9% (7/74)Writing objects:  10% (8/74)Writing objects:  12% (9/74)Writing objects:  13% (10/74)Writing objects:  14% (11/74)Writing objects:  16% (12/74)Writing objects:  17% (13/74)Writing objects:  18% (14/74)Writing objects:  20% (15/74)Writing objects:  21% (16/74)Writing objects:  22% (17/74)Writing objects:  27% (20/74)Writing objects:  28% (21/74)Writing objects:  29% (22/74)Writing objects:  31% (23/74)Writing objects:  32% (24/74)Writing objects:  33% (25/74)Writing objects:  36% (27/74)Writing objects:  37% (28/74)Writing objects:  39% (29/74)Writing objects:  40% (30/74)Writing objects:  41% (31/74)Writing objects:  43% (32/74)Writing objects:  44% (33/74)Writing objects:  45% (34/74)Writing objects:  47% (35/74)Writing objects:  48% (36/74)Writing objects:  50% (37/74)Writing objects:  52% (39/74)Writing objects:  54% (40/74)Writing objects:  55% (41/74)Writing objects:  56% (42/74)Writing objects:  58% (43/74)Writing objects:  59% (44/74)Writing objects:  60% (45/74)Writing objects:  62% (46/74)Writing objects:  63% (47/74)Writing objects:  64% (48/74)Writing objects:  66% (49/74)Writing objects:  67% (50/74)Writing objects:  68% (51/74)Writing objects:  70% (52/74)Writing objects:  71% (53/74)Writing objects:  72% (54/74)Writing objects:  74% (55/74)Writing objects:  75% (56/74)Writing objects:  77% (57/74)Writing objects:  78% (58/74)Writing objects:  79% (59/74)Writing objects:  81% (60/74)Writing objects:  82% (61/74)Writing objects:  83% (62/74)Writing objects:  85% (63/74)Writing objects:  86% (64/74)Writing objects:  87% (65/74)Writing objects:  89% (66/74)Writing objects:  90% (67/74)Writing objects:  91% (68/74)Writing objects:  93% (69/74)Writing objects:  94% (70/74)Writing objects:  95% (71/74)Writing objects:  97% (72/74)Writing objects:  98% (73/74)Writing objects: 100% (74/74)Writing objects: 100% (74/74), 72.83 KiB | 6.07 MiB/s, done.
Total 74 (delta 37), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/37)[Kremote: Resolving deltas:   2% (1/37)[Kremote: Resolving deltas:   5% (2/37)[Kremote: Resolving deltas:   8% (3/37)[Kremote: Resolving deltas:  10% (4/37)[Kremote: Resolving deltas:  13% (5/37)[Kremote: Resolving deltas:  16% (6/37)[Kremote: Resolving deltas:  18% (7/37)[Kremote: Resolving deltas:  21% (8/37)[Kremote: Resolving deltas:  24% (9/37)[Kremote: Resolving deltas:  27% (10/37)[Kremote: Resolving deltas:  29% (11/37)[Kremote: Resolving deltas:  32% (12/37)[Kremote: Resolving deltas:  35% (13/37)[Kremote: Resolving deltas:  37% (14/37)[Kremote: Resolving deltas:  40% (15/37)[Kremote: Resolving deltas:  43% (16/37)[Kremote: Resolving deltas:  45% (17/37)[Kremote: Resolving deltas:  48% (18/37)[Kremote: Resolving deltas:  51% (19/37)[Kremote: Resolving deltas:  54% (20/37)[Kremote: Resolving deltas:  56% (21/37)[Kremote: Resolving deltas:  59% (22/37)[Kremote: Resolving deltas:  62% (23/37)[Kremote: Resolving deltas:  64% (24/37)[Kremote: Resolving deltas:  67% (25/37)[Kremote: Resolving deltas:  70% (26/37)[Kremote: Resolving deltas:  72% (27/37)[Kremote: Resolving deltas:  75% (28/37)[Kremote: Resolving deltas:  78% (29/37)[Kremote: Resolving deltas:  81% (30/37)[Kremote: Resolving deltas:  83% (31/37)[Kremote: Resolving deltas:  86% (32/37)[Kremote: Resolving deltas:  89% (33/37)[Kremote: Resolving deltas:  91% (34/37)[Kremote: Resolving deltas:  94% (35/37)[Kremote: Resolving deltas:  97% (36/37)[Kremote: Resolving deltas: 100% (37/37)[Kremote: Resolving deltas: 100% (37/37), completed with 10 local objects.[K
To github.com:johnrigler/chisel_2026.git
   470349f54..2dbb9b25e  HEAD -> main
Published checkpoint: (202054, 0)
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC scan slice: 2026-12-12T06:54:16+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "startOrdinal": 0,
  "nextOrdinal": 2,
  "enumerated": 2,
  "verified": 2,
  "selected": 1,
  "selectedTxids": [
    "2b8cf08e397aab6c5b1d75bf9a7c9c5109fcd7c59808d2438cfa522b93b51392"
  ],
  "unavailable": [],
  "observations": [
    {
      "ordinal": 0,
      "txid": "056d8cfd6a648dec6227fed5fb284d57aae4516a999383f219866de6e5faa4bb",
      "size": 171,
      "selectionReasons": [],
      "preserved": false
    },
    {
      "ordinal": 1,
      "txid": "2b8cf08e397aab6c5b1d75bf9a7c9c5109fcd7c59808d2438cfa522b93b51392",
      "size": 5026,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    }
  ],
  "stop": "end",
  "complete": true,
  "height": 202054,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "blockHash": "000000000000003928032fa6fc9ab44cf35b7e2d21ae0cd6249de219f8563d82",
  "blockTime": 1796621032,
  "enumerationComplete": true
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 100 receipts, 3241 selected records
[main 4e3ad678a] Preserve native MVC selection at 202054:0
 8 files changed, 92 insertions(+), 5 deletions(-)
 create mode 100644 data/coverage/mvc/202054.json
 create mode 100644 data/coverage/mvc/attempts/202054/894d28b5acfd45e892af6093c54bf8a8.json
 create mode 100644 data/transactions/mvc/202/202054/2b8cf08e397aab6c5b1d75bf9a7c9c5109fcd7c59808d2438cfa522b93b51392.meta.json
 create mode 100644 data/transactions/mvc/202/202054/2b8cf08e397aab6c5b1d75bf9a7c9c5109fcd7c59808d2438cfa522b93b51392.tx
 create mode 100644 data/transactions/mvc/202/202054/block.json
Enumerating objects: 32, done.
Counting objects:   3% (1/32)Counting objects:   6% (2/32)Counting objects:   9% (3/32)Counting objects:  12% (4/32)Counting objects:  15% (5/32)Counting objects:  18% (6/32)Counting objects:  21% (7/32)Counting objects:  25% (8/32)Counting objects:  28% (9/32)Counting objects:  31% (10/32)Counting objects:  34% (11/32)Counting objects:  37% (12/32)Counting objects:  40% (13/32)Counting objects:  43% (14/32)Counting objects:  46% (15/32)Counting objects:  50% (16/32)Counting objects:  53% (17/32)Counting objects:  56% (18/32)Counting objects:  59% (19/32)Counting objects:  62% (20/32)Counting objects:  65% (21/32)Counting objects:  68% (22/32)Counting objects:  71% (23/32)Counting objects:  75% (24/32)Counting objects:  78% (25/32)Counting objects:  81% (26/32)Counting objects:  84% (27/32)Counting objects:  87% (28/32)Counting objects:  90% (29/32)Counting objects:  93% (30/32)Counting objects:  96% (31/32)Counting objects: 100% (32/32)Counting objects: 100% (32/32), done.
Delta compression using up to 2 threads
Compressing objects:   5% (1/20)Compressing objects:  10% (2/20)Compressing objects:  15% (3/20)Compressing objects:  20% (4/20)Compressing objects:  25% (5/20)Compressing objects:  30% (6/20)Compressing objects:  35% (7/20)Compressing objects:  40% (8/20)Compressing objects:  45% (9/20)Compressing objects:  50% (10/20)Compressing objects:  55% (11/20)Compressing objects:  60% (12/20)Compressing objects:  65% (13/20)Compressing objects:  70% (14/20)Compressing objects:  75% (15/20)Compressing objects:  80% (16/20)Compressing objects:  85% (17/20)Compressing objects:  90% (18/20)Compressing objects:  95% (19/20)Compressing objects: 100% (20/20)Compressing objects: 100% (20/20), done.
Writing objects:   5% (1/20)Writing objects:  10% (2/20)Writing objects:  15% (3/20)Writing objects:  20% (4/20)Writing objects:  25% (5/20)Writing objects:  35% (7/20)Writing objects:  40% (8/20)Writing objects:  45% (9/20)Writing objects:  50% (10/20)Writing objects:  55% (11/20)Writing objects:  60% (12/20)Writing objects:  65% (13/20)Writing objects:  70% (14/20)Writing objects:  75% (15/20)Writing objects:  80% (16/20)Writing objects:  85% (17/20)Writing objects:  90% (18/20)Writing objects:  95% (19/20)Writing objects: 100% (20/20)Writing objects: 100% (20/20), 6.98 KiB | 6.98 MiB/s, done.
Total 20 (delta 11), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/11)[Kremote: Resolving deltas:   9% (1/11)[Kremote: Resolving deltas:  18% (2/11)[Kremote: Resolving deltas:  27% (3/11)[Kremote: Resolving deltas:  36% (4/11)[Kremote: Resolving deltas:  45% (5/11)[Kremote: Resolving deltas:  54% (6/11)[Kremote: Resolving deltas:  63% (7/11)[Kremote: Resolving deltas:  72% (8/11)[Kremote: Resolving deltas:  81% (9/11)[Kremote: Resolving deltas:  90% (10/11)[Kremote: Resolving deltas: 100% (11/11)[Kremote: Resolving deltas: 100% (11/11), completed with 10 local objects.[K
To github.com:johnrigler/chisel_2026.git
   2dbb9b25e..4e3ad678a  HEAD -> main
Published checkpoint: (202053, 0)
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC scan slice: 2026-12-12T06:54:47+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "startOrdinal": 0,
  "nextOrdinal": 3,
  "enumerated": 3,
  "verified": 3,
  "selected": 2,
  "selectedTxids": [
    "85518b2e30b1fff4211453db037d47dc789c6de09466deab4549060deb553929",
    "e7b6fb74542ba63b164f2a8a0d2d39d9be34a01338f72d1335cd814effb33976"
  ],
  "unavailable": [],
  "observations": [
    {
      "ordinal": 0,
      "txid": "2f38ba44965c5140359f6887aade7e76038d4869b7b03fb4313b0875de209fb8",
      "size": 171,
      "selectionReasons": [],
      "preserved": false
    },
    {
      "ordinal": 1,
      "txid": "85518b2e30b1fff4211453db037d47dc789c6de09466deab4549060deb553929",
      "size": 804,
      "selectionReasons": [
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    },
    {
      "ordinal": 2,
      "txid": "e7b6fb74542ba63b164f2a8a0d2d39d9be34a01338f72d1335cd814effb33976",
      "size": 2230,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    }
  ],
  "stop": "end",
  "complete": true,
  "height": 202053,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "blockHash": "0000000000000012d8aeef2a1ce495e52e93833740c5465c4249385f1dd1fcb5",
  "blockTime": 1796620987,
  "enumerationComplete": true
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 101 receipts, 3243 selected records
[main a7e6558f2] Preserve native MVC selection at 202053:0
 10 files changed, 123 insertions(+), 5 deletions(-)
 create mode 100644 data/coverage/mvc/202053.json
 create mode 100644 data/coverage/mvc/attempts/202053/2959ef374d4244f08d6c6f51a67613e0.json
 create mode 100644 data/transactions/mvc/202/202053/85518b2e30b1fff4211453db037d47dc789c6de09466deab4549060deb553929.meta.json
 create mode 100644 data/transactions/mvc/202/202053/85518b2e30b1fff4211453db037d47dc789c6de09466deab4549060deb553929.tx
 create mode 100644 data/transactions/mvc/202/202053/block.json
 create mode 100644 data/transactions/mvc/202/202053/e7b6fb74542ba63b164f2a8a0d2d39d9be34a01338f72d1335cd814effb33976.meta.json
 create mode 100644 data/transactions/mvc/202/202053/e7b6fb74542ba63b164f2a8a0d2d39d9be34a01338f72d1335cd814effb33976.tx
Enumerating objects: 34, done.
Counting objects:   2% (1/34)Counting objects:   5% (2/34)Counting objects:   8% (3/34)Counting objects:  11% (4/34)Counting objects:  14% (5/34)Counting objects:  17% (6/34)Counting objects:  20% (7/34)Counting objects:  23% (8/34)Counting objects:  26% (9/34)Counting objects:  29% (10/34)Counting objects:  32% (11/34)Counting objects:  35% (12/34)Counting objects:  38% (13/34)Counting objects:  41% (14/34)Counting objects:  44% (15/34)Counting objects:  47% (16/34)Counting objects:  50% (17/34)Counting objects:  52% (18/34)Counting objects:  55% (19/34)Counting objects:  58% (20/34)Counting objects:  61% (21/34)Counting objects:  64% (22/34)Counting objects:  67% (23/34)Counting objects:  70% (24/34)Counting objects:  73% (25/34)Counting objects:  76% (26/34)Counting objects:  79% (27/34)Counting objects:  82% (28/34)Counting objects:  85% (29/34)Counting objects:  88% (30/34)Counting objects:  91% (31/34)Counting objects:  94% (32/34)Counting objects:  97% (33/34)Counting objects: 100% (34/34)Counting objects: 100% (34/34), done.
Delta compression using up to 2 threads
Compressing objects:   4% (1/22)Compressing objects:   9% (2/22)Compressing objects:  13% (3/22)Compressing objects:  18% (4/22)Compressing objects:  22% (5/22)Compressing objects:  27% (6/22)Compressing objects:  31% (7/22)Compressing objects:  36% (8/22)Compressing objects:  40% (9/22)Compressing objects:  45% (10/22)Compressing objects:  50% (11/22)Compressing objects:  54% (12/22)Compressing objects:  59% (13/22)Compressing objects:  63% (14/22)Compressing objects:  68% (15/22)Compressing objects:  72% (16/22)Compressing objects:  77% (17/22)Compressing objects:  81% (18/22)Compressing objects:  86% (19/22)Compressing objects:  90% (20/22)Compressing objects:  95% (21/22)Compressing objects: 100% (22/22)Compressing objects: 100% (22/22), done.
Writing objects:   4% (1/22)Writing objects:   9% (2/22)Writing objects:  13% (3/22)Writing objects:  18% (4/22)Writing objects:  22% (5/22)Writing objects:  31% (7/22)Writing objects:  36% (8/22)Writing objects:  40% (9/22)Writing objects:  45% (10/22)Writing objects:  50% (11/22)Writing objects:  54% (12/22)Writing objects:  59% (13/22)Writing objects:  63% (14/22)Writing objects:  68% (15/22)Writing objects:  72% (16/22)Writing objects:  77% (17/22)Writing objects:  81% (18/22)Writing objects:  86% (19/22)Writing objects:  90% (20/22)Writing objects:  95% (21/22)Writing objects: 100% (22/22)Writing objects: 100% (22/22), 6.04 KiB | 6.04 MiB/s, done.
Total 22 (delta 12), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/12)[Kremote: Resolving deltas:   8% (1/12)[Kremote: Resolving deltas:  16% (2/12)[Kremote: Resolving deltas:  25% (3/12)[Kremote: Resolving deltas:  33% (4/12)[Kremote: Resolving deltas:  41% (5/12)[Kremote: Resolving deltas:  50% (6/12)[Kremote: Resolving deltas:  58% (7/12)[Kremote: Resolving deltas:  66% (8/12)[Kremote: Resolving deltas:  75% (9/12)[Kremote: Resolving deltas:  83% (10/12)[Kremote: Resolving deltas:  91% (11/12)[Kremote: Resolving deltas: 100% (12/12)[Kremote: Resolving deltas: 100% (12/12), completed with 10 local objects.[K
To github.com:johnrigler/chisel_2026.git
   4e3ad678a..a7e6558f2  HEAD -> main
Published checkpoint: (202052, 0)
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC scan slice: 2026-12-12T06:55:18+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "startOrdinal": 0,
  "nextOrdinal": 2,
  "enumerated": 2,
  "verified": 2,
  "selected": 1,
  "selectedTxids": [
    "d016c20fc0b7e1fa0011016bf8278d9aac56cadf90515742d7f7079902d013bc"
  ],
  "unavailable": [],
  "observations": [
    {
      "ordinal": 0,
      "txid": "efd0159b15dafd3b7a133805b1fd5a88e25b663e26add1a6263a8df7ea719914",
      "size": 171,
      "selectionReasons": [],
      "preserved": false
    },
    {
      "ordinal": 1,
      "txid": "d016c20fc0b7e1fa0011016bf8278d9aac56cadf90515742d7f7079902d013bc",
      "size": 5008,
      "selectionReasons": [
        "transaction-size",
        "data-output",
        "protocol-marker-candidate"
      ],
      "preserved": true
    }
  ],
  "stop": "end",
  "complete": true,
  "height": 202052,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "blockHash": "000000000000004487a9a18cffe926fe66f141d1a056aafc3b25432746cae226",
  "blockTime": 1796620915,
  "enumerationComplete": true
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 063956ba8] Preserve native MVC selection at 202052:0
 8 files changed, 92 insertions(+), 5 deletions(-)
 create mode 100644 data/coverage/mvc/202052.json
 create mode 100644 data/coverage/mvc/attempts/202052/f9a2d9a754b240078d4b68f299adcd3d.json
 create mode 100644 data/transactions/mvc/202/202052/block.json
 create mode 100644 data/transactions/mvc/202/202052/d016c20fc0b7e1fa0011016bf8278d9aac56cadf90515742d7f7079902d013bc.meta.json
 create mode 100644 data/transactions/mvc/202/202052/d016c20fc0b7e1fa0011016bf8278d9aac56cadf90515742d7f7079902d013bc.tx
Enumerating objects: 32, done.
Counting objects:   3% (1/32)Counting objects:   6% (2/32)Counting objects:   9% (3/32)Counting objects:  12% (4/32)Counting objects:  15% (5/32)Counting objects:  18% (6/32)Counting objects:  21% (7/32)Counting objects:  25% (8/32)Counting objects:  28% (9/32)Counting objects:  31% (10/32)Counting objects:  34% (11/32)Counting objects:  37% (12/32)Counting objects:  40% (13/32)Counting objects:  43% (14/32)Counting objects:  46% (15/32)Counting objects:  50% (16/32)Counting objects:  53% (17/32)Counting objects:  56% (18/32)Counting objects:  59% (19/32)Counting objects:  62% (20/32)Counting objects:  65% (21/32)Counting objects:  68% (22/32)Counting objects:  71% (23/32)Counting objects:  75% (24/32)Counting objects:  78% (25/32)Counting objects:  81% (26/32)Counting objects:  84% (27/32)Counting objects:  87% (28/32)Counting objects:  90% (29/32)Counting objects:  93% (30/32)Counting objects:  96% (31/32)Counting objects: 100% (32/32)Counting objects: 100% (32/32), done.
Delta compression using up to 2 threads
Compressing objects:   5% (1/20)Compressing objects:  10% (2/20)Compressing objects:  15% (3/20)Compressing objects:  20% (4/20)Compressing objects:  25% (5/20)Compressing objects:  30% (6/20)Compressing objects:  35% (7/20)Compressing objects:  40% (8/20)Compressing objects:  45% (9/20)Compressing objects:  50% (10/20)Compressing objects:  55% (11/20)Compressing objects:  60% (12/20)Compressing objects:  65% (13/20)Compressing objects:  70% (14/20)Compressing objects:  75% (15/20)Compressing objects:  80% (16/20)Compressing objects:  85% (17/20)Compressing objects:  90% (18/20)Compressing objects:  95% (19/20)Compressing objects: 100% (20/20)Compressing objects: 100% (20/20), done.
Writing objects:   5% (1/20)Writing objects:  10% (2/20)Writing objects:  15% (3/20)Writing objects:  20% (4/20)Writing objects:  25% (5/20)Writing objects:  35% (7/20)Writing objects:  40% (8/20)Writing objects:  45% (9/20)Writing objects:  50% (10/20)Writing objects:  55% (11/20)Writing objects:  60% (12/20)Writing objects:  65% (13/20)Writing objects:  70% (14/20)Writing objects:  75% (15/20)Writing objects:  80% (16/20)Writing objects:  85% (17/20)Writing objects:  90% (18/20)Writing objects:  95% (19/20)Writing objects: 100% (20/20)Writing objects: 100% (20/20), 6.96 KiB | 6.96 MiB/s, done.
Total 20 (delta 11), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/11)[Kremote: Resolving deltas:   9% (1/11)[Kremote: Resolving deltas:  18% (2/11)[Kremote: Resolving deltas:  27% (3/11)[Kremote: Resolving deltas:  36% (4/11)[Kremote: Resolving deltas:  45% (5/11)[Kremote: Resolving deltas:  54% (6/11)[Kremote: Resolving deltas:  63% (7/11)[Kremote: Resolving deltas:  72% (8/11)[Kremote: Resolving deltas:  81% (9/11)[Kremote: Resolving deltas:  90% (10/11)[Kremote: Resolving deltas: 100% (11/11)[Kremote: Resolving deltas: 100% (11/11), completed with 10 local objects.[K
To github.com:johnrigler/chisel_2026.git
   a7e6558f2..063956ba8  HEAD -> main
Published checkpoint: (202051, 0)
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC scan slice: 2026-12-12T06:55:48+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main ccb193788] Preserve native MVC selection at 202051:0
 2 files changed, 13 insertions(+), 1 deletion(-)
 create mode 100644 data/coverage/mvc/attempts/202051/0e260ec22dbb4eecb0ff3410dea85dc2.json
Enumerating objects: 15, done.
Counting objects:   6% (1/15)Counting objects:  13% (2/15)Counting objects:  20% (3/15)Counting objects:  26% (4/15)Counting objects:  33% (5/15)Counting objects:  40% (6/15)Counting objects:  46% (7/15)Counting objects:  53% (8/15)Counting objects:  60% (9/15)Counting objects:  66% (10/15)Counting objects:  73% (11/15)Counting objects:  80% (12/15)Counting objects:  86% (13/15)Counting objects:  93% (14/15)Counting objects: 100% (15/15)Counting objects: 100% (15/15), done.
Delta compression using up to 2 threads
Compressing objects:  11% (1/9)Compressing objects:  22% (2/9)Compressing objects:  33% (3/9)Compressing objects:  44% (4/9)Compressing objects:  55% (5/9)Compressing objects:  66% (6/9)Compressing objects:  77% (7/9)Compressing objects:  88% (8/9)Compressing objects: 100% (9/9)Compressing objects: 100% (9/9), done.
Writing objects:  11% (1/9)Writing objects:  22% (2/9)Writing objects:  33% (3/9)Writing objects:  44% (4/9)Writing objects:  55% (5/9)Writing objects:  66% (6/9)Writing objects:  77% (7/9)Writing objects:  88% (8/9)Writing objects: 100% (9/9)Writing objects: 100% (9/9), 1.10 KiB | 1.10 MiB/s, done.
Total 9 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   063956ba8..ccb193788  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T06:56:13+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 4982391b7] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/97637019b79346cbb40db1bf1538491c.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 669 bytes | 669.00 KiB/s, done.
Total 7 (delta 4), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/4)[Kremote: Resolving deltas:  25% (1/4)[Kremote: Resolving deltas:  50% (2/4)[Kremote: Resolving deltas:  75% (3/4)[Kremote: Resolving deltas: 100% (4/4)[Kremote: Resolving deltas: 100% (4/4), completed with 4 local objects.[K
To github.com:johnrigler/chisel_2026.git
   ccb193788..4982391b7  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T06:56:38+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 783c76953] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/77ed3e69894044a299be718b8f21966a.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 629 bytes | 629.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   4982391b7..783c76953  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T06:57:03+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 1961b8d2d] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/ddb1e4317e8b4a949f0f55256d56d514.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 655 bytes | 655.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   783c76953..1961b8d2d  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T06:57:28+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main b487736da] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/2017331bb8d24650b921733b6e8dc3a6.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 632 bytes | 632.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   1961b8d2d..b487736da  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T06:57:53+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 56dc5611c] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/e49baa88cab84d278af9e604c9b4584a.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 642 bytes | 642.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   b487736da..56dc5611c  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T06:58:18+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 2a1482621] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/40629f4c68fb4989b80767ea741e7af9.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 631 bytes | 631.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   56dc5611c..2a1482621  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T06:58:43+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 572767fbd] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/e85a89a5bcf64c0f8c69fdf3d571b58e.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 640 bytes | 640.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   2a1482621..572767fbd  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T06:59:08+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 5118fd305] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/a3d9ad0f59634c098baabcb522b668f8.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   572767fbd..5118fd305  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T06:59:33+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 78ae896b5] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/a37e1ed67ebb4e3b86d703dbde4c11ae.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 632 bytes | 632.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   5118fd305..78ae896b5  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T06:59:58+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 45bb44e6d] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/bf040a41b4f9484594005402757f310d.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 212.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   78ae896b5..45bb44e6d  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:00:25+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main c818ce628] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/f1c429adfb044ae1a79b0faeb1b3374a.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   45bb44e6d..c818ce628  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:00:51+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main ba2e95a2c] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/f289d76f77c04ad08086256c95829a1b.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   c818ce628..ba2e95a2c  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:01:17+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 855279123] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/cc23027f88184cf4aa4b6f1e6dfa453c.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 632 bytes | 632.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   ba2e95a2c..855279123  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:01:42+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 8d36ccc65] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/b0c9648469f74a42bdf843d6952720fe.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 317.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   855279123..8d36ccc65  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:02:08+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 48a3a0a02] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/92d512b0c8d54a53a09d545f93a936a1.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   8d36ccc65..48a3a0a02  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:02:32+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 0f21bb7b0] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/20248c11740a46029c794781b023afa5.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   48a3a0a02..0f21bb7b0  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:02:58+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 0467a2766] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/c59c4be99eb64ac3989b5ad93babca20.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   0f21bb7b0..0467a2766  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:03:23+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 55ff3f776] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/0747d83a6a6d44a3986f6bad4818c658.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 638 bytes | 638.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   0467a2766..55ff3f776  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:03:49+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 93b69d150] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/e1165f7abaa34df889a88ca610fb2f68.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 638 bytes | 638.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   55ff3f776..93b69d150  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:04:14+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 6d1c65e3f] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/ac813513f13145c992985adf6eb3c7aa.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 637 bytes | 637.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   93b69d150..6d1c65e3f  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:04:40+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 42e13e159] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/ba8ae5550bf946ada0df3025dc62296f.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   6d1c65e3f..42e13e159  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:05:05+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main d63dec128] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/e52561e6954044c9a1ab3cc0c0a94a66.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   42e13e159..d63dec128  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:05:32+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main f88143b0a] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/6a8ae7ca31d940b59a558db79eec2a46.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 637 bytes | 637.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   d63dec128..f88143b0a  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:05:58+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 5ef1506e9] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/0b65dea621f24dafb4f3d41ee293545f.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 637 bytes | 637.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   f88143b0a..5ef1506e9  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:06:24+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main f7403f7a9] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/b4d2fea44e3445a6991b43933c435c8a.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   5ef1506e9..f7403f7a9  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:06:50+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main b0cbeacf9] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/804b896b57e0419f9f25e1600f019a46.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 638 bytes | 159.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   f7403f7a9..b0cbeacf9  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:07:16+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 0373eef19] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/6f63913675f2405f8e1bec82adfe4fce.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   b0cbeacf9..0373eef19  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:07:42+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main b1c8a630d] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/8f2a50066f3f4b449e9e5f2da97c6802.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   0373eef19..b1c8a630d  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:08:07+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 892caee17] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/8301463768c0407c85f7a36d24e6b819.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   b1c8a630d..892caee17  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:08:33+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 08adae7ec] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/db965af9cc7645e8b2fc04a3c1dbc0cd.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 637 bytes | 637.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   892caee17..08adae7ec  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:08:58+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 6453e8dfc] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/95727d67d78042d7b1bba2f023bd6dd0.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   08adae7ec..6453e8dfc  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:09:25+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 8ec7bd352] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/ccf11d2081154a0e8c4a64be92ac6543.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 638 bytes | 638.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   6453e8dfc..8ec7bd352  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:09:50+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 0e1c6a1e4] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/013303f63a5b4a60bf503d5000b8c010.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   8ec7bd352..0e1c6a1e4  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:10:15+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 927e3da8d] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/88f0e2e1077d4fa6a0d74924883ec3da.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 638 bytes | 638.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   0e1c6a1e4..927e3da8d  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:10:40+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 541ad59e5] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/33d7a622c9a94a229f03d0b79e43272e.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   927e3da8d..541ad59e5  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:11:05+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main d7a463125] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/5bc36261ccbd46dbae6ff45b3a921083.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   541ad59e5..d7a463125  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:11:31+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 4ea2135d9] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/e19ffb40995e40a8991f5ca5faec4593.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 631 bytes | 631.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   d7a463125..4ea2135d9  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:11:55+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main ece045ebb] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/07ae5f82a98648119928e5172048e863.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 632 bytes | 632.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   4ea2135d9..ece045ebb  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:12:22+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 915e2cca1] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/497f78f87bcd4bdba0140bc3f838345b.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   ece045ebb..915e2cca1  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:12:47+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main bcdd06a05] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/df48c911fc3946c184a9112206a7b1a7.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   915e2cca1..bcdd06a05  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:13:13+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main cfc3aed90] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/74770ba8f1ca46c690743e2fcadd5b09.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   bcdd06a05..cfc3aed90  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:13:38+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main a75c7d7e0] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/a618111f6a18433e9b54a99326380aef.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   cfc3aed90..a75c7d7e0  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:14:02+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 201faee05] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/ceae0f8f832b4de2a0dd651d0f0e6d7c.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   a75c7d7e0..201faee05  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:14:27+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main d9e2374ba] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/2fd85aa849114e338419ab9633bde755.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   201faee05..d9e2374ba  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:14:52+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 11790b295] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/c2d77ed688bf4ba18c35e712b74bd7a5.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 637 bytes | 127.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   d9e2374ba..11790b295  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:15:17+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 19066bf19] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/a193c2e22b064a95a94790fa6c32a893.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 638 bytes | 638.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   11790b295..19066bf19  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:15:43+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 3a3ed75bd] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/46ef290a6ca44e4ba6acf458981004bf.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   19066bf19..3a3ed75bd  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:16:09+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main f07368a17] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/8f87c0e644c54f508698b06b267a1ab2.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   3a3ed75bd..f07368a17  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:16:35+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 4c3be6b84] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/6331556e92e94939a2211abd91135859.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 637 bytes | 637.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   f07368a17..4c3be6b84  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:17:00+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 7d16004ac] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/f9969216757e478d9e6519e326df8190.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 630 bytes | 630.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   4c3be6b84..7d16004ac  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:17:26+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 334c0ee5a] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/b9da2e902fbf4c6ab32811645ba6c0fe.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   7d16004ac..334c0ee5a  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:17:51+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 1ed27f613] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/883daabbefc848f3ab10b3d74cc7f4ff.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 632 bytes | 210.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   334c0ee5a..1ed27f613  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:18:17+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main f7212cb54] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/63ed4c13da594ab2adec383fccff4d9b.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   1ed27f613..f7212cb54  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:18:42+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main f2c85726e] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/caf739768add47aaa1070dba88bf01e0.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   f7212cb54..f2c85726e  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:19:08+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 906844ff0] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/76e0bb3f4b4f4754a68900e23b7293dd.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   f2c85726e..906844ff0  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:19:34+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main abea38d34] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/16ab7e08c73a4c9aad3a8e142e895a1d.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 638 bytes | 638.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   906844ff0..abea38d34  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:19:59+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main e90ab1e90] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/89df748b7c3442beb8da5fda2db093d9.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 318.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   abea38d34..e90ab1e90  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:20:26+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main b2d141038] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/c1a8d9390dc44faa85e6d2ec60d5fa7f.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   e90ab1e90..b2d141038  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:20:52+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main b8b5cbe68] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/164837b480524e1c96ff75420fa9e5e6.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   b2d141038..b8b5cbe68  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:21:18+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main d9fb77783] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/21ee040a614541f5b11b8ebc501b9ecb.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   b8b5cbe68..d9fb77783  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:21:44+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 0e20f52a2] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/7f5406e7a63d440ab8194ade2fdf0f5e.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 637 bytes | 637.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   d9fb77783..0e20f52a2  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:22:09+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 53fb5d397] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/83432368a1d3468e9d757b70caa410cb.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 639 bytes | 639.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   0e20f52a2..53fb5d397  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:22:34+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 36b22b7d4] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/ff7ed93841764220a61f16e5ec06b971.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   53fb5d397..36b22b7d4  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:22:59+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 0fea66123] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/36c585ad7ad24dae8698625908093bdf.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   36b22b7d4..0fea66123  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:23:25+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 83a51ff1e] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/11de30ef5234465aaca01e4f9ad9ad26.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 628 bytes | 628.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   0fea66123..83a51ff1e  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:23:50+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 418cec442] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/a90db90d0dd449f8a8c6b55df89513bb.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   83a51ff1e..418cec442  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:24:15+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main d45ade84f] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/2ec392df14134355b594cf9397aac34e.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 631 bytes | 631.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   418cec442..d45ade84f  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:24:40+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 037ff2cc7] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/d9d09376634843408fea64171035da2b.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   d45ade84f..037ff2cc7  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:25:05+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 2eec9516d] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/bfcabb08db954d81bfa0cc8e6e84c18e.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 631 bytes | 631.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   037ff2cc7..2eec9516d  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:25:30+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main e034b679e] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/63ff542b1f8f4691bde42f3677833812.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 638 bytes | 638.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   2eec9516d..e034b679e  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:25:55+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 6693bbaa8] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/ba717d098069409a937e679bec6144e1.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   e034b679e..6693bbaa8  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:26:21+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 606f87b9b] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/a9115421d2824e9cafda43b12e51f3b9.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   6693bbaa8..606f87b9b  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:26:45+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 2351ea3ad] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/cf7582d2dfe44ced85e623af1bcfe035.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   606f87b9b..2351ea3ad  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:27:10+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main ef7c95f15] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/a3ad6b96f0d94359bcd9eecb084fafee.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 630 bytes | 630.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   2351ea3ad..ef7c95f15  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:27:35+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main a81704d24] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/7eecb5d708564de586dc2f603936feb7.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 631 bytes | 631.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   ef7c95f15..a81704d24  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:28:01+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main b01e421a7] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/9f9f92ba21d54e049f70b0ec1fe58321.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 641 bytes | 641.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   a81704d24..b01e421a7  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:28:26+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 820204187] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/08d8c43dcc4b48feaf511c5bd75bc1ce.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   b01e421a7..820204187  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:28:52+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 800630b83] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/322574b97fe84dd88ee174d000a276ab.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 638 bytes | 638.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   820204187..800630b83  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:29:18+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main aa70683a5] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/ba2824638e9c4717bfac526cb08ded07.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   800630b83..aa70683a5  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:29:43+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 430d7ddf6] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/befae851980d49d982a7d1ec9eeca195.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 632 bytes | 632.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   aa70683a5..430d7ddf6  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:30:08+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main bcd561ce2] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/cd09958b98294e439099eaf379fb0ffd.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 158.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   430d7ddf6..bcd561ce2  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:30:35+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main b381d1acb] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/5fad6d4c9a754c3cb2a1739500988535.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   bcd561ce2..b381d1acb  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:31:01+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 7b4214c47] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/88289e5107064cf5907dc19b97a0594a.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 632 bytes | 632.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   b381d1acb..7b4214c47  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:31:27+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main fcdcaaba3] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/25d978ddeacb46cfb56e1971a65b4dc2.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   7b4214c47..fcdcaaba3  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:31:52+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 2f2fe6509] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/71f820f22697467b8112570c1bdf3833.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   fcdcaaba3..2f2fe6509  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:32:18+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 34a5d5e6b] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/cb9f829332dd45e3bbd891868a4c316b.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   2f2fe6509..34a5d5e6b  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:32:44+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 465d661da] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/f9447b39508f47778c2c622c478f39ca.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 631 bytes | 631.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   34a5d5e6b..465d661da  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:33:09+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 6f31cd77d] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/4239408c85e54b60bb2ce794540cf810.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   465d661da..6f31cd77d  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:33:33+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 85d6a408a] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/eea334f467e34996a18767bd2f59f752.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   6f31cd77d..85d6a408a  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:33:58+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 714ada10b] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/183a206006f24e73a75370db33c94499.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 632 bytes | 632.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   85d6a408a..714ada10b  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:34:24+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main f2f8ac92d] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/42dc0a7b0ed5430cbcb0f8a5efc743c1.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   714ada10b..f2f8ac92d  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:34:49+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main f22791191] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/08e82a83157a418e81b454263dea9a18.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   f2f8ac92d..f22791191  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:35:14+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 3093e8b5a] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/d9aa2e0a72214336a2ff36dd1370eabb.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 637 bytes | 637.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   f22791191..3093e8b5a  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:35:40+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 8411f65d6] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/b3249b84ac7340f19a3803f76a018de8.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   3093e8b5a..8411f65d6  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:36:05+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 4cfbf698c] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/3f1a0acc9bcd4d5bb65a42dab05ad9e6.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   8411f65d6..4cfbf698c  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:36:31+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 1b2c46e6b] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/b7329a5f26ac4b3f911858589a009935.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 630 bytes | 630.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   4cfbf698c..1b2c46e6b  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:36:56+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 4f23d5acc] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/4f79df606b364f92a1ec2fab61eed8e7.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 639 bytes | 639.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   1b2c46e6b..4f23d5acc  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:37:21+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main e4c1a3fa3] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/20c19bf5997948d396dc1d4c453a028b.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 637 bytes | 637.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   4f23d5acc..e4c1a3fa3  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:37:45+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 56ffc1082] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/95c25f64407f4ac8b22d81b17cb435c4.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   e4c1a3fa3..56ffc1082  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:38:10+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 9cf4bf620] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/90a7bc771eec42e085946d6568fe3435.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   56ffc1082..9cf4bf620  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:38:34+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main d0badb4ad] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/3547bc051a28414681d14f37d4be8499.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 629 bytes | 629.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   9cf4bf620..d0badb4ad  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:38:59+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 945a2c0ab] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/fece3517bc9b4d6c8474e742d6c48141.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 629 bytes | 629.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   d0badb4ad..945a2c0ab  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:39:26+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 01309a017] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/206b00fd1f524e658bc0d74ae7fda5c2.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   945a2c0ab..01309a017  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:39:51+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 1c04ea16a] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/722665a03a0541e0a544c382e394daeb.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 106.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   01309a017..1c04ea16a  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:40:17+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 59f5b8fb0] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/b66592032b7c4cdd9243fcf44885036f.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   1c04ea16a..59f5b8fb0  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:40:43+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 7b1bfc160] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/5d7110d5d7714210a7db2f5453b928fb.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 637 bytes | 637.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   59f5b8fb0..7b1bfc160  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:41:09+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main d9ffb28e7] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/f99cfe873c774b809a04e16aab0ea490.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 637 bytes | 637.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   7b1bfc160..d9ffb28e7  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:41:34+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 9274827a3] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/f1ae80172eb649fa8815106687309e17.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   d9ffb28e7..9274827a3  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:41:59+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main a88203599] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/0ef7c4f995d44c128f138f92ea465abf.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   9274827a3..a88203599  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:42:26+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 0548de9e3] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/84e174b7edd84c87a6f2d450f536b150.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   a88203599..0548de9e3  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:42:51+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main de0ba80a7] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/706ecd7e905e43c5b2422e8dc24be344.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   0548de9e3..de0ba80a7  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:43:17+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main dd4af3880] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/9ef4cc63c37f472fa271dae984a2c7d7.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 637 bytes | 637.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   de0ba80a7..dd4af3880  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:43:43+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 7247f9481] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/9e5f55a6549a4489b7ab5f800b6b353a.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 631 bytes | 631.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   dd4af3880..7247f9481  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:44:07+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 17a94fa17] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/46de573276b749308f2885f0baf607e8.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 638 bytes | 638.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   7247f9481..17a94fa17  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:44:32+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 61f330e6d] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/6d484dcb2fc94d53a0f9276066a54fd1.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   17a94fa17..61f330e6d  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:44:56+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 8fe625d22] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/088a4721ad5544e7a3472b410fc43c0c.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 629 bytes | 629.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   61f330e6d..8fe625d22  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:45:22+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 8766195ea] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/9662ff10fa314eefa8b263e7533288fa.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   8fe625d22..8766195ea  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:45:47+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main b284d528a] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/ab44d3368c904687ae1a430a875101f0.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 632 bytes | 632.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   8766195ea..b284d528a  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:46:12+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 4bb665e69] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/201fdb9bddb244e4ae08a66b49ebb1f6.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   b284d528a..4bb665e69  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:46:37+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main a8708f13f] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/a9d0a1c5c079490d9f2430f5b06d87be.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   4bb665e69..a8708f13f  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:47:02+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 50fb5ee88] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/508e2bf6bed94dad9d089f36aa2c602b.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   a8708f13f..50fb5ee88  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:47:26+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 2ba3249d0] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/7b695d3d30c44128a15642ef66bcc9fc.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   50fb5ee88..2ba3249d0  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:47:51+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 9b28df71c] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/3ba08c3e33614e9289fa561440e6259c.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   2ba3249d0..9b28df71c  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:48:16+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 86f2f093a] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/f5d6c7b9d77345a48245f62193a0a55e.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 631 bytes | 631.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   9b28df71c..86f2f093a  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:48:41+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main b422bdcf6] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/46576a47b7284fcab60f6ca51c4c9c28.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   86f2f093a..b422bdcf6  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:49:06+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main fb78f04d4] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/a9fccfb4d0a04603bda127d53e41c3c2.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 638 bytes | 638.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   b422bdcf6..fb78f04d4  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:49:30+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 510d6d83e] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/d024a3f03e354847af138139faef0c7f.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 630 bytes | 630.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   fb78f04d4..510d6d83e  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:49:56+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main cdcf0f509] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/608ab2cef94243488a08e3ab20ebf131.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 631 bytes | 631.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   510d6d83e..cdcf0f509  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:50:23+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main e84237050] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/70a78ffe08e84cce95dde70c4c67921b.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   cdcf0f509..e84237050  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:50:49+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 6756abe58] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/13029c8a79fa4d048fb05fdb1b72c36f.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 635 bytes | 635.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   e84237050..6756abe58  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:51:14+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 158060c45] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/b2038da68eb944c8bc45df0303cf0c72.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 318.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   6756abe58..158060c45  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:51:39+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 8c8ea0571] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/f36ffda2c69f4b8c8fde086274f44d90.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   158060c45..8c8ea0571  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:52:04+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main dea4f1848] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/a06a80d6aeed43f2a213fd3ade9eb5c3.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 631 bytes | 631.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   8c8ea0571..dea4f1848  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:52:30+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main d9bbf0d77] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/685f8ced9e0e4404991879b02dd26497.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   dea4f1848..d9bbf0d77  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:52:56+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 2fa98ca52] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/da5cafbb2787421aa1ccf8500c346c1e.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 631 bytes | 631.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   d9bbf0d77..2fa98ca52  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:53:22+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 27139c550] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/7d63cb2fb2354ba280a7072f582e55b7.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 638 bytes | 638.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   2fa98ca52..27139c550  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:53:47+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 991272cc8] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/5b93d4be193f46c88cfeb3e2443923c0.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   27139c550..991272cc8  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:54:13+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main ade606252] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/4f60c48e95024dc795fd042039079dd3.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 632 bytes | 632.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   991272cc8..ade606252  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:54:38+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 904f2e587] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/b3c487dfba524f22a8852e4b753551e6.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   ade606252..904f2e587  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:55:04+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 0b9db90f3] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/5c6f0cf8c4504997b8bef0b94d72b046.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 631 bytes | 631.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   904f2e587..0b9db90f3  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:55:30+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 865e0101f] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/0d81309186d049fc901164ada8e6f371.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 637 bytes | 637.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   0b9db90f3..865e0101f  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:55:56+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 867ac3f17] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/6f79f46ce8224bae9e55cf4f5424dc0a.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   865e0101f..867ac3f17  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:56:22+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main a5593bca3] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/a056a57ca39d414e92cfa218459bf2d0.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   867ac3f17..a5593bca3  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:56:47+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 94aa4da25] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/f9acb9a7b30b4018b58e0a016f1c0cf5.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 630 bytes | 630.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   a5593bca3..94aa4da25  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:57:12+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main d9976640b] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/2613c4624e5a411ba7a826f8a3a90102.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   94aa4da25..d9976640b  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:57:37+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 2b76ae70c] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/09faad084ec4433a8463f1b1d6c4d04f.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
To github.com:johnrigler/chisel_2026.git
   d9976640b..2b76ae70c  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:58:02+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 99e7b5cda] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/f3f45d648a6e4cdfbe1428ccb3eda5af.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 636 bytes | 636.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   2b76ae70c..99e7b5cda  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:58:27+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main dbddea7b0] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/06569f004c6841748acde470886a2ecf.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 630 bytes | 630.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   99e7b5cda..dbddea7b0  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:58:53+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 5212a9a10] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/73089917537c437da822510c428ba66e.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 633 bytes | 633.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   dbddea7b0..5212a9a10  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:59:18+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 815997995] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/3beb8d49255d436b91498fcfcbdfe3cb.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   5212a9a10..815997995  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T07:59:43+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
{
  "height": 202051,
  "source": "https://api.microvisionchain.com/open-api-mvc",
  "scannerRef": "4d06d0e985e2e76ee6d53dbbaf4ac4cc0f87e77b",
  "complete": false,
  "enumerationComplete": false,
  "startOrdinal": 0,
  "nextOrdinal": 0,
  "stop": "enumeration-error",
  "error": "Incomplete enumeration: {\"requestedHeight\": 202051, \"returnedHeight\": 202051, \"blockHash\": \"000000000000003680218e58a814189d3bcac8085347cf49dfca59a20dbe3510\", \"blockTxCount\": 1, \"code\": 1, \"message\": \"rpc error: code = Unknown desc = Parse data err in higun:\\u53c2\\u6570\\u4e0d\\u80fd\\u4e3a\\u7a7a\", \"num_tx\": null, \"returned\": null, \"txType\": \"NoneType\", \"dataKeys\": [], \"responseKeys\": [\"code\", \"message\", \"processingTime\", \"data\"]}",
  "selectedTxids": []
}
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
MVC archive audit: 102 receipts, 3244 selected records
[main 49d1af8ff] Preserve native MVC selection at 202051:0
 1 file changed, 12 insertions(+)
 create mode 100644 data/coverage/mvc/attempts/202051/78d0023cc6f44a53889e66541c5632a6.json
Enumerating objects: 13, done.
Counting objects:   7% (1/13)Counting objects:  15% (2/13)Counting objects:  23% (3/13)Counting objects:  30% (4/13)Counting objects:  38% (5/13)Counting objects:  46% (6/13)Counting objects:  53% (7/13)Counting objects:  61% (8/13)Counting objects:  69% (9/13)Counting objects:  76% (10/13)Counting objects:  84% (11/13)Counting objects:  92% (12/13)Counting objects: 100% (13/13)Counting objects: 100% (13/13), done.
Delta compression using up to 2 threads
Compressing objects:  14% (1/7)Compressing objects:  28% (2/7)Compressing objects:  42% (3/7)Compressing objects:  57% (4/7)Compressing objects:  71% (5/7)Compressing objects:  85% (6/7)Compressing objects: 100% (7/7)Compressing objects: 100% (7/7), done.
Writing objects:  14% (1/7)Writing objects:  28% (2/7)Writing objects:  42% (3/7)Writing objects:  57% (4/7)Writing objects:  71% (5/7)Writing objects:  85% (6/7)Writing objects: 100% (7/7)Writing objects: 100% (7/7), 634 bytes | 634.00 KiB/s, done.
Total 7 (delta 5), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas:   0% (0/5)[Kremote: Resolving deltas:  20% (1/5)[Kremote: Resolving deltas:  40% (2/5)[Kremote: Resolving deltas:  60% (3/5)[Kremote: Resolving deltas:  80% (4/5)[Kremote: Resolving deltas: 100% (5/5)[Kremote: Resolving deltas: 100% (5/5), completed with 5 local objects.[K
To github.com:johnrigler/chisel_2026.git
   815997995..49d1af8ff  HEAD -> main
Published checkpoint: (202051, 0)
No checkpoint progress; ending batch.
MVC scan slice: 2026-12-12T08:00:07+00:00
From github.com:johnrigler/chisel_2026
 * branch                main       -> FETCH_HEAD
Traceback (most recent call last):
  File "/mnt/volume_sfo3_03/chisel_2026/run_mvc_local.py", line 82, in <module>
    main()
  File "/mnt/volume_sfo3_03/chisel_2026/run_mvc_local.py", line 61, in main
    scan(root,stage,scanner,seconds=args.seconds)
  File "/mnt/volume_sfo3_03/chisel_2026/mvc_ingest.py", line 76, in scan
    raise ValueError("Expected sufficiently confirmed MVC mainnet block")
ValueError: Expected sufficiently confirmed MVC mainnet block
Worker exit: 2026-12-12T08:00:11+00:00

Script done on 2026-12-12 08:00:11+00:00 [COMMAND_EXIT_CODE="1"]
