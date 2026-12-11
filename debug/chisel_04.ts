Script started on 2026-12-11 01:39:29+00:00 [TERM="xterm-256color" TTY="/dev/pts/7" COLUMNS="75" LINES="38"]
bash: mogwai/scripts/libTools.sh: No such file or directory
[?2004hjohn@rigler:~/mnt/chisel/debug$ [7mcd ~/mnt[27m

[7mgit -C chisel pull --ff-only[27m
[7mgit -C chisel_2026 pull --ff-only[27m

[7mcd chisel_2026[27m

[7mpython3 audit_mvc.py[27m

[7mcat data/manifest.json[27m
[7mcat data/coverage/mvc/pilot.json[27m

[7mdu -sh data/transactions/mvc[27m
[7mdu -sh data/assets/mvc[27m

[7mdf -h .[27m[A[A[A[A[A[A[A[A[A[A[A[A[A[A[A[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[Ccd ~/mnt

git -C chisel pull --ff-only
git -C chisel_2026 pull --ff-only

cd chisel_2026

python3 audit_mvc.py

cat data/manifest.json
cat data/coverage/mvc/pilot.json

du -sh data/transactions/mvc
du -sh data/assets/mvc

df -h .
[?2004lremote: Enumerating objects: 58, done.[K
remote: Counting objects:   1% (1/58)[Kremote: Counting objects:   3% (2/58)[Kremote: Counting objects:   5% (3/58)[Kremote: Counting objects:   6% (4/58)[Kremote: Counting objects:   8% (5/58)[Kremote: Counting objects:  10% (6/58)[Kremote: Counting objects:  12% (7/58)[Kremote: Counting objects:  13% (8/58)[Kremote: Counting objects:  15% (9/58)[Kremote: Counting objects:  17% (10/58)[Kremote: Counting objects:  18% (11/58)[Kremote: Counting objects:  20% (12/58)[Kremote: Counting objects:  22% (13/58)[Kremote: Counting objects:  24% (14/58)[Kremote: Counting objects:  25% (15/58)[Kremote: Counting objects:  27% (16/58)[Kremote: Counting objects:  29% (17/58)[Kremote: Counting objects:  31% (18/58)[Kremote: Counting objects:  32% (19/58)[Kremote: Counting objects:  34% (20/58)[Kremote: Counting objects:  36% (21/58)[Kremote: Counting objects:  37% (22/58)[Kremote: Counting objects:  39% (23/58)[Kremote: Counting objects:  41% (24/58)[Kremote: Counting objects:  43% (25/58)[Kremote: Counting objects:  44% (26/58)[Kremote: Counting objects:  46% (27/58)[Kremote: Counting objects:  48% (28/58)[Kremote: Counting objects:  50% (29/58)[Kremote: Counting objects:  51% (30/58)[Kremote: Counting objects:  53% (31/58)[Kremote: Counting objects:  55% (32/58)[Kremote: Counting objects:  56% (33/58)[Kremote: Counting objects:  58% (34/58)[Kremote: Counting objects:  60% (35/58)[Kremote: Counting objects:  62% (36/58)[Kremote: Counting objects:  63% (37/58)[Kremote: Counting objects:  65% (38/58)[Kremote: Counting objects:  67% (39/58)[Kremote: Counting objects:  68% (40/58)[Kremote: Counting objects:  70% (41/58)[Kremote: Counting objects:  72% (42/58)[Kremote: Counting objects:  74% (43/58)[Kremote: Counting objects:  75% (44/58)[Kremote: Counting objects:  77% (45/58)[Kremote: Counting objects:  79% (46/58)[Kremote: Counting objects:  81% (47/58)[Kremote: Counting objects:  82% (48/58)[Kremote: Counting objects:  84% (49/58)[Kremote: Counting objects:  86% (50/58)[Kremote: Counting objects:  87% (51/58)[Kremote: Counting objects:  89% (52/58)[Kremote: Counting objects:  91% (53/58)[Kremote: Counting objects:  93% (54/58)[Kremote: Counting objects:  94% (55/58)[Kremote: Counting objects:  96% (56/58)[Kremote: Counting objects:  98% (57/58)[Kremote: Counting objects: 100% (58/58)[Kremote: Counting objects: 100% (58/58), done.[K
remote: Compressing objects:   2% (1/42)[Kremote: Compressing objects:   4% (2/42)[Kremote: Compressing objects:   7% (3/42)[Kremote: Compressing objects:   9% (4/42)[Kremote: Compressing objects:  11% (5/42)[Kremote: Compressing objects:  14% (6/42)[Kremote: Compressing objects:  16% (7/42)[Kremote: Compressing objects:  19% (8/42)[Kremote: Compressing objects:  21% (9/42)[Kremote: Compressing objects:  23% (10/42)[Kremote: Compressing objects:  26% (11/42)[Kremote: Compressing objects:  28% (12/42)[Kremote: Compressing objects:  30% (13/42)[Kremote: Compressing objects:  33% (14/42)[Kremote: Compressing objects:  35% (15/42)[Kremote: Compressing objects:  38% (16/42)[Kremote: Compressing objects:  40% (17/42)[Kremote: Compressing objects:  42% (18/42)[Kremote: Compressing objects:  45% (19/42)[Kremote: Compressing objects:  47% (20/42)[Kremote: Compressing objects:  50% (21/42)[Kremote: Compressing objects:  52% (22/42)[Kremote: Compressing objects:  54% (23/42)[Kremote: Compressing objects:  57% (24/42)[Kremote: Compressing objects:  59% (25/42)[Kremote: Compressing objects:  61% (26/42)[Kremote: Compressing objects:  64% (27/42)[Kremote: Compressing objects:  66% (28/42)[Kremote: Compressing objects:  69% (29/42)[Kremote: Compressing objects:  71% (30/42)[Kremote: Compressing objects:  73% (31/42)[Kremote: Compressing objects:  76% (32/42)[Kremote: Compressing objects:  78% (33/42)[Kremote: Compressing objects:  80% (34/42)[Kremote: Compressing objects:  83% (35/42)[Kremote: Compressing objects:  85% (36/42)[Kremote: Compressing objects:  88% (37/42)[Kremote: Compressing objects:  90% (38/42)[Kremote: Compressing objects:  92% (39/42)[Kremote: Compressing objects:  95% (40/42)[Kremote: Compressing objects:  97% (41/42)[Kremote: Compressing objects: 100% (42/42)[Kremote: Compressing objects: 100% (42/42), done.[K
remote: Total 43 (delta 34), reused 0 (delta 0), pack-reused 0 (from 0)[K
Unpacking objects:   2% (1/43)Unpacking objects:   4% (2/43)Unpacking objects:   6% (3/43)Unpacking objects:   9% (4/43)Unpacking objects:  11% (5/43)Unpacking objects:  13% (6/43)Unpacking objects:  16% (7/43)Unpacking objects:  18% (8/43)Unpacking objects:  20% (9/43)Unpacking objects:  23% (10/43)Unpacking objects:  25% (11/43)Unpacking objects:  27% (12/43)Unpacking objects:  30% (13/43)Unpacking objects:  32% (14/43)Unpacking objects:  34% (15/43)Unpacking objects:  37% (16/43)Unpacking objects:  39% (17/43)Unpacking objects:  41% (18/43)Unpacking objects:  44% (19/43)Unpacking objects:  46% (20/43)Unpacking objects:  48% (21/43)Unpacking objects:  51% (22/43)Unpacking objects:  53% (23/43)Unpacking objects:  55% (24/43)Unpacking objects:  58% (25/43)Unpacking objects:  60% (26/43)Unpacking objects:  62% (27/43)Unpacking objects:  65% (28/43)Unpacking objects:  67% (29/43)Unpacking objects:  69% (30/43)Unpacking objects:  72% (31/43)Unpacking objects:  74% (32/43)Unpacking objects:  76% (33/43)Unpacking objects:  79% (34/43)Unpacking objects:  81% (35/43)Unpacking objects:  83% (36/43)Unpacking objects:  86% (37/43)Unpacking objects:  88% (38/43)Unpacking objects:  90% (39/43)Unpacking objects:  93% (40/43)Unpacking objects:  95% (41/43)Unpacking objects:  97% (42/43)Unpacking objects: 100% (43/43)Unpacking objects: 100% (43/43), 10.15 KiB | 165.00 KiB/s, done.
From github.com:johnrigler/chisel
   984172c..20a2bf9  main       -> origin/main
Updating 984172c..20a2bf9
Fast-forward
 docs/NEXT_DEVELOPMENT.md |  4 [32m++++[m
 index.html               |  2 [32m+[m[31m-[m
 js/chisel.version.js     |  2 [32m+[m[31m-[m
 qrScan.html              |  2 [32m+[m[31m-[m
 service-worker.js        |  4 [32m++[m[31m--[m
 thumbnails.html          |  2 [32m+[m[31m-[m
 tools/README.md          |  4 [32m++++[m
 tools/metaapp/README.md  | 48 [32m+++++++++++++++++++++++++++++++++++++++++++[m
 8 files changed, 62 insertions(+), 6 deletions(-)
 create mode 100644 tools/metaapp/README.md
remote: Enumerating objects: 778, done.[K
remote: Counting objects:   0% (1/365)[Kremote: Counting objects:   1% (4/365)[Kremote: Counting objects:   2% (8/365)[Kremote: Counting objects:   3% (11/365)[Kremote: Counting objects:   4% (15/365)[Kremote: Counting objects:   5% (19/365)[Kremote: Counting objects:   6% (22/365)[Kremote: Counting objects:   7% (26/365)[Kremote: Counting objects:   8% (30/365)[Kremote: Counting objects:   9% (33/365)[Kremote: Counting objects:  10% (37/365)[Kremote: Counting objects:  11% (41/365)[Kremote: Counting objects:  12% (44/365)[Kremote: Counting objects:  13% (48/365)[Kremote: Counting objects:  14% (52/365)[Kremote: Counting objects:  15% (55/365)[Kremote: Counting objects:  16% (59/365)[Kremote: Counting objects:  17% (63/365)[Kremote: Counting objects:  18% (66/365)[Kremote: Counting objects:  19% (70/365)[Kremote: Counting objects:  20% (73/365)[Kremote: Counting objects:  21% (77/365)[Kremote: Counting objects:  22% (81/365)[Kremote: Counting objects:  23% (84/365)[Kremote: Counting objects:  24% (88/365)[Kremote: Counting objects:  25% (92/365)[Kremote: Counting objects:  26% (95/365)[Kremote: Counting objects:  27% (99/365)[Kremote: Counting objects:  28% (103/365)[Kremote: Counting objects:  29% (106/365)[Kremote: Counting objects:  30% (110/365)[Kremote: Counting objects:  31% (114/365)[Kremote: Counting objects:  32% (117/365)[Kremote: Counting objects:  33% (121/365)[Kremote: Counting objects:  34% (125/365)[Kremote: Counting objects:  35% (128/365)[Kremote: Counting objects:  36% (132/365)[Kremote: Counting objects:  37% (136/365)[Kremote: Counting objects:  38% (139/365)[Kremote: Counting objects:  39% (143/365)[Kremote: Counting objects:  40% (146/365)[Kremote: Counting objects:  41% (150/365)[Kremote: Counting objects:  42% (154/365)[Kremote: Counting objects:  43% (157/365)[Kremote: Counting objects:  44% (161/365)[Kremote: Counting objects:  45% (165/365)[Kremote: Counting objects:  46% (168/365)[Kremote: Counting objects:  47% (172/365)[Kremote: Counting objects:  48% (176/365)[Kremote: Counting objects:  49% (179/365)[Kremote: Counting objects:  50% (183/365)[Kremote: Counting objects:  51% (187/365)[Kremote: Counting objects:  52% (190/365)[Kremote: Counting objects:  53% (194/365)[Kremote: Counting objects:  54% (198/365)[Kremote: Counting objects:  55% (201/365)[Kremote: Counting objects:  56% (205/365)[Kremote: Counting objects:  57% (209/365)[Kremote: Counting objects:  58% (212/365)[Kremote: Counting objects:  59% (216/365)[Kremote: Counting objects:  60% (219/365)[Kremote: Counting objects:  61% (223/365)[Kremote: Counting objects:  62% (227/365)[Kremote: Counting objects:  63% (230/365)[Kremote: Counting objects:  64% (234/365)[Kremote: Counting objects:  65% (238/365)[Kremote: Counting objects:  66% (241/365)[Kremote: Counting objects:  67% (245/365)[Kremote: Counting objects:  68% (249/365)[Kremote: Counting objects:  69% (252/365)[Kremote: Counting objects:  70% (256/365)[Kremote: Counting objects:  71% (260/365)[Kremote: Counting objects:  72% (263/365)[Kremote: Counting objects:  73% (267/365)[Kremote: Counting objects:  74% (271/365)[Kremote: Counting objects:  75% (274/365)[Kremote: Counting objects:  76% (278/365)[Kremote: Counting objects:  77% (282/365)[Kremote: Counting objects:  78% (285/365)[Kremote: Counting objects:  79% (289/365)[Kremote: Counting objects:  80% (292/365)[Kremote: Counting objects:  81% (296/365)[Kremote: Counting objects:  82% (300/365)[Kremote: Counting objects:  83% (303/365)[Kremote: Counting objects:  84% (307/365)[Kremote: Counting objects:  85% (311/365)[Kremote: Counting objects:  86% (314/365)[Kremote: Counting objects:  87% (318/365)[Kremote: Counting objects:  88% (322/365)[Kremote: Counting objects:  89% (325/365)[Kremote: Counting objects:  90% (329/365)[Kremote: Counting objects:  91% (333/365)[Kremote: Counting objects:  92% (336/365)[Kremote: Counting objects:  93% (340/365)[Kremote: Counting objects:  94% (344/365)[Kremote: Counting objects:  95% (347/365)[Kremote: Counting objects:  96% (351/365)[Kremote: Counting objects:  97% (355/365)[Kremote: Counting objects:  98% (358/365)[Kremote: Counting objects:  99% (362/365)[Kremote: Counting objects: 100% (365/365)[Kremote: Counting objects: 100% (365/365), done.[K
remote: Compressing objects:   0% (1/212)[Kremote: Compressing objects:   1% (3/212)[Kremote: Compressing objects:   2% (5/212)[Kremote: Compressing objects:   3% (7/212)[Kremote: Compressing objects:   4% (9/212)[Kremote: Compressing objects:   5% (11/212)[Kremote: Compressing objects:   6% (13/212)[Kremote: Compressing objects:   7% (15/212)[Kremote: Compressing objects:   8% (17/212)[Kremote: Compressing objects:   9% (20/212)[Kremote: Compressing objects:  10% (22/212)[Kremote: Compressing objects:  11% (24/212)[Kremote: Compressing objects:  12% (26/212)[Kremote: Compressing objects:  13% (28/212)[Kremote: Compressing objects:  14% (30/212)[Kremote: Compressing objects:  15% (32/212)[Kremote: Compressing objects:  16% (34/212)[Kremote: Compressing objects:  17% (37/212)[Kremote: Compressing objects:  18% (39/212)[Kremote: Compressing objects:  19% (41/212)[Kremote: Compressing objects:  20% (43/212)[Kremote: Compressing objects:  21% (45/212)[Kremote: Compressing objects:  22% (47/212)[Kremote: Compressing objects:  23% (49/212)[Kremote: Compressing objects:  24% (51/212)[Kremote: Compressing objects:  25% (53/212)[Kremote: Compressing objects:  26% (56/212)[Kremote: Compressing objects:  27% (58/212)[Kremote: Compressing objects:  28% (60/212)[Kremote: Compressing objects:  29% (62/212)[Kremote: Compressing objects:  30% (64/212)[Kremote: Compressing objects:  31% (66/212)[Kremote: Compressing objects:  32% (68/212)[Kremote: Compressing objects:  33% (70/212)[Kremote: Compressing objects:  34% (73/212)[Kremote: Compressing objects:  35% (75/212)[Kremote: Compressing objects:  36% (77/212)[Kremote: Compressing objects:  37% (79/212)[Kremote: Compressing objects:  38% (81/212)[Kremote: Compressing objects:  39% (83/212)[Kremote: Compressing objects:  40% (85/212)[Kremote: Compressing objects:  41% (87/212)[Kremote: Compressing objects:  42% (90/212)[Kremote: Compressing objects:  43% (92/212)[Kremote: Compressing objects:  44% (94/212)[Kremote: Compressing objects:  45% (96/212)[Kremote: Compressing objects:  46% (98/212)[Kremote: Compressing objects:  47% (100/212)[Kremote: Compressing objects:  48% (102/212)[Kremote: Compressing objects:  49% (104/212)[Kremote: Compressing objects:  50% (106/212)[Kremote: Compressing objects:  51% (109/212)[Kremote: Compressing objects:  52% (111/212)[Kremote: Compressing objects:  53% (113/212)[Kremote: Compressing objects:  54% (115/212)[Kremote: Compressing objects:  55% (117/212)[Kremote: Compressing objects:  56% (119/212)[Kremote: Compressing objects:  57% (121/212)[Kremote: Compressing objects:  58% (123/212)[Kremote: Compressing objects:  59% (126/212)[Kremote: Compressing objects:  60% (128/212)[Kremote: Compressing objects:  61% (130/212)[Kremote: Compressing objects:  62% (132/212)[Kremote: Compressing objects:  63% (134/212)[Kremote: Compressing objects:  64% (136/212)[Kremote: Compressing objects:  65% (138/212)[Kremote: Compressing objects:  66% (140/212)[Kremote: Compressing objects:  67% (143/212)[Kremote: Compressing objects:  68% (145/212)[Kremote: Compressing objects:  69% (147/212)[Kremote: Compressing objects:  70% (149/212)[Kremote: Compressing objects:  71% (151/212)[Kremote: Compressing objects:  72% (153/212)[Kremote: Compressing objects:  73% (155/212)[Kremote: Compressing objects:  74% (157/212)[Kremote: Compressing objects:  75% (159/212)[Kremote: Compressing objects:  76% (162/212)[Kremote: Compressing objects:  77% (164/212)[Kremote: Compressing objects:  78% (166/212)[Kremote: Compressing objects:  79% (168/212)[Kremote: Compressing objects:  80% (170/212)[Kremote: Compressing objects:  81% (172/212)[Kremote: Compressing objects:  82% (174/212)[Kremote: Compressing objects:  83% (176/212)[Kremote: Compressing objects:  84% (179/212)[Kremote: Compressing objects:  85% (181/212)[Kremote: Compressing objects:  86% (183/212)[Kremote: Compressing objects:  87% (185/212)[Kremote: Compressing objects:  88% (187/212)[Kremote: Compressing objects:  89% (189/212)[Kremote: Compressing objects:  90% (191/212)[Kremote: Compressing objects:  91% (193/212)[Kremote: Compressing objects:  92% (196/212)[Kremote: Compressing objects:  93% (198/212)[Kremote: Compressing objects:  94% (200/212)[Kremote: Compressing objects:  95% (202/212)[Kremote: Compressing objects:  96% (204/212)[Kremote: Compressing objects:  97% (206/212)[Kremote: Compressing objects:  98% (208/212)[Kremote: Compressing objects:  99% (210/212)[Kremote: Compressing objects: 100% (212/212)[Kremote: Compressing objects: 100% (212/212), done.[K
Receiving objects:   0% (1/778)Receiving objects:   1% (8/778)Receiving objects:   2% (16/778)Receiving objects:   3% (24/778)Receiving objects:   4% (32/778)Receiving objects:   5% (39/778)Receiving objects:   6% (47/778)Receiving objects:   7% (55/778)Receiving objects:   8% (63/778)Receiving objects:   9% (71/778)Receiving objects:  10% (78/778)Receiving objects:  11% (86/778)Receiving objects:  12% (94/778)Receiving objects:  13% (102/778)Receiving objects:  14% (109/778)Receiving objects:  15% (117/778)Receiving objects:  16% (125/778)Receiving objects:  17% (133/778)Receiving objects:  18% (141/778)Receiving objects:  19% (148/778)Receiving objects:  20% (156/778)Receiving objects:  21% (164/778)Receiving objects:  22% (172/778)Receiving objects:  23% (179/778)Receiving objects:  24% (187/778)Receiving objects:  25% (195/778)Receiving objects:  26% (203/778)Receiving objects:  27% (211/778)Receiving objects:  28% (218/778)Receiving objects:  29% (226/778)Receiving objects:  30% (234/778)Receiving objects:  31% (242/778)Receiving objects:  32% (249/778)Receiving objects:  33% (257/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  34% (265/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  35% (273/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  36% (281/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  37% (288/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  38% (296/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  39% (304/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  40% (312/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  41% (319/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  42% (327/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  43% (335/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  44% (343/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  45% (351/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  46% (358/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  47% (366/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  48% (374/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  49% (382/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  50% (389/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  51% (397/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  52% (405/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  53% (413/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  54% (421/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  55% (428/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  56% (436/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  57% (444/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  58% (452/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  59% (460/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  60% (467/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  61% (475/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  62% (483/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  63% (491/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  64% (498/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  65% (506/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  66% (514/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  67% (522/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  68% (530/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  69% (537/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  70% (545/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  71% (553/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  72% (561/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  73% (568/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  74% (576/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  75% (584/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  76% (592/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  77% (600/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  78% (607/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  79% (615/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  80% (623/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  81% (631/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  82% (638/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  83% (646/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  84% (654/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  85% (662/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  86% (670/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  87% (677/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  88% (685/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  89% (693/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  90% (701/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  91% (708/778), 2.77 MiB | 5.46 MiB/sremote: Total 778 (delta 201), reused 300 (delta 153), pack-reused 413 (from 1)[K
Receiving objects:  92% (716/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  93% (724/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  94% (732/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  95% (740/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  96% (747/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  97% (755/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  98% (763/778), 2.77 MiB | 5.46 MiB/sReceiving objects:  99% (771/778), 2.77 MiB | 5.46 MiB/sReceiving objects: 100% (778/778), 2.77 MiB | 5.46 MiB/sReceiving objects: 100% (778/778), 6.10 MiB | 9.05 MiB/s, done.
Resolving deltas:   0% (0/327)Resolving deltas:   1% (4/327)Resolving deltas:   2% (7/327)Resolving deltas:   3% (10/327)Resolving deltas:   4% (14/327)Resolving deltas:   5% (17/327)Resolving deltas:   6% (20/327)Resolving deltas:   7% (23/327)Resolving deltas:   8% (27/327)Resolving deltas:   9% (30/327)Resolving deltas:  10% (33/327)Resolving deltas:  11% (36/327)Resolving deltas:  12% (40/327)Resolving deltas:  13% (43/327)Resolving deltas:  14% (46/327)Resolving deltas:  15% (50/327)Resolving deltas:  16% (53/327)Resolving deltas:  17% (56/327)Resolving deltas:  18% (59/327)Resolving deltas:  19% (63/327)Resolving deltas:  20% (66/327)Resolving deltas:  21% (69/327)Resolving deltas:  22% (72/327)Resolving deltas:  23% (76/327)Resolving deltas:  24% (79/327)Resolving deltas:  25% (82/327)Resolving deltas:  26% (86/327)Resolving deltas:  27% (89/327)Resolving deltas:  28% (92/327)Resolving deltas:  29% (95/327)Resolving deltas:  30% (99/327)Resolving deltas:  31% (102/327)Resolving deltas:  32% (105/327)Resolving deltas:  33% (108/327)Resolving deltas:  34% (112/327)Resolving deltas:  35% (115/327)Resolving deltas:  36% (118/327)Resolving deltas:  37% (121/327)Resolving deltas:  38% (125/327)Resolving deltas:  39% (128/327)Resolving deltas:  40% (131/327)Resolving deltas:  41% (135/327)Resolving deltas:  42% (138/327)Resolving deltas:  43% (141/327)Resolving deltas:  44% (144/327)Resolving deltas:  45% (148/327)Resolving deltas:  46% (151/327)Resolving deltas:  47% (154/327)Resolving deltas:  48% (157/327)Resolving deltas:  49% (161/327)Resolving deltas:  50% (164/327)Resolving deltas:  51% (167/327)Resolving deltas:  52% (171/327)Resolving deltas:  53% (174/327)Resolving deltas:  54% (177/327)Resolving deltas:  55% (180/327)Resolving deltas:  56% (184/327)Resolving deltas:  57% (187/327)Resolving deltas:  58% (190/327)Resolving deltas:  59% (193/327)Resolving deltas:  60% (197/327)Resolving deltas:  61% (200/327)Resolving deltas:  62% (203/327)Resolving deltas:  63% (207/327)Resolving deltas:  64% (210/327)Resolving deltas:  65% (213/327)Resolving deltas:  66% (216/327)Resolving deltas:  67% (220/327)Resolving deltas:  68% (223/327)Resolving deltas:  69% (226/327)Resolving deltas:  70% (229/327)Resolving deltas:  71% (233/327)Resolving deltas:  72% (236/327)Resolving deltas:  73% (239/327)Resolving deltas:  74% (242/327)Resolving deltas:  75% (246/327)Resolving deltas:  76% (249/327)Resolving deltas:  77% (252/327)Resolving deltas:  78% (256/327)Resolving deltas:  79% (259/327)Resolving deltas:  80% (262/327)Resolving deltas:  81% (265/327)Resolving deltas:  82% (269/327)Resolving deltas:  83% (272/327)Resolving deltas:  84% (275/327)Resolving deltas:  85% (278/327)Resolving deltas:  86% (282/327)Resolving deltas:  87% (285/327)Resolving deltas:  88% (288/327)Resolving deltas:  89% (292/327)Resolving deltas:  90% (295/327)Resolving deltas:  91% (298/327)Resolving deltas:  92% (301/327)Resolving deltas:  93% (305/327)Resolving deltas:  94% (308/327)Resolving deltas:  95% (311/327)Resolving deltas:  96% (314/327)Resolving deltas:  97% (318/327)Resolving deltas:  98% (321/327)Resolving deltas:  99% (324/327)Resolving deltas: 100% (327/327)Resolving deltas: 100% (327/327), completed with 15 local objects.
From github.com:johnrigler/chisel_2026
   d8b490068..5f03bda84  main       -> origin/main
Updating d8b490068..5f03bda84
Fast-forward
 README.md                                       |     9 [32m+[m[31m-[m
 archive-publication.json                        |     4 [32m+[m[31m-[m
 archive_layout.py                               |    14 [32m+[m[31m-[m
 audit_mvc.py                                    |     8 [32m+[m[31m-[m
 build_blocks.py                                 |     3 [32m+[m[31m-[m
 build_directory.py                              |     4 [32m+[m[31m-[m
 chisel.metaid.js                                |   108 [32m+[m
 chisel.portal.config.json                       |     6 [32m+[m[31m-[m
 chisel.portal.js                                |   105 [32m+[m[31m-[m
 chisel.portal.store.js                          |     1 [32m+[m
 chisel.version.js                               |     2 [32m+[m[31m-[m
 ...ca81a445f62af341d5d11ad3701122ec3d4e11cc.png |   Bin [31m0[m -> [32m30152[m bytes
 ...b6a8591d20d8b8f99fc1485b4b0fdd2656d19cb9.png |   Bin [31m0[m -> [32m30492[m bytes
 ...897b0129ff5d44f9896799e47eb754059118df7e.png |   Bin [31m0[m -> [32m30475[m bytes
 ...7ffffa78aa5a6110412ba9edcee60d55c0155f22.png |   Bin [31m0[m -> [32m31079[m bytes
 ...eb5ae43161ee246cb4b0ff2314c7ceeceef0e41b.png |   Bin [31m0[m -> [32m29448[m bytes
 ...b17604e7eb33f549d86619e382604e3ac842cdf8.png |   Bin [31m0[m -> [32m29441[m bytes
 ...85c6d0a7666d5cdb0c0481e7c1cfad603ad2d030.png |   Bin [31m0[m -> [32m29200[m bytes
 ...b9ac65bbc67a468f057be2e302681083c022f9eb.png |   Bin [31m0[m -> [32m31867[m bytes
 ...cd57d696e53a12803b2c09017b509174b547359b.png |   Bin [31m0[m -> [32m30994[m bytes
 ...60cbd3f4666974d7d1b0b8c83b40bbe5c9152f4b.png |   Bin [31m0[m -> [32m30685[m bytes
 ...40fc48dde553e7c17654fe6915f96179ad4b3bc5.png |   Bin [31m0[m -> [32m31579[m bytes
 ...ef45537a486f056b378799b4ccdb0087dde4e3d8.png |   Bin [31m0[m -> [32m29634[m bytes
 ...5b123f0fdadba4b25723d7c07112c51418e7c19d.png |   Bin [31m0[m -> [32m32352[m bytes
 ...259a7ef25e5b489bf5f8fbff9a63d6dabe99aba1.png |   Bin [31m0[m -> [32m28454[m bytes
 ...65efe6ee54fef5215b34eec6d1d9ff439231c6ba.png |   Bin [31m0[m -> [32m30313[m bytes
 ...6327598429ade80122653037f883408ceda16bfe.png |   Bin [31m0[m -> [32m29858[m bytes
 ...12edeefce0847c79a2ae81e89f2bad0bb84affbb.png |   Bin [31m0[m -> [32m29336[m bytes
 ...0650fbd1361b0b495053548b723dd01c8730060a.png |   Bin [31m0[m -> [32m31106[m bytes
 ...cd92b5ce0804860caaaa4a7bde4fdbdecf95cfdf.png |   Bin [31m0[m -> [32m31450[m bytes
 ...e7a5273bb8f262a92ef86aaeb9334fdf7a0bbb19.png |   Bin [31m0[m -> [32m31115[m bytes
 ...31360e6c0f6c589ae32b0cda7f421a72f994d073.png |   Bin [31m0[m -> [32m30641[m bytes
 ...56a646fa321c4fd3e081f4c1e1c9607c3d2f7f38.png |   Bin [31m0[m -> [32m29897[m bytes
 ...e3d223b905268c4f96b5c926b5d8f68a0645a7f0.png |   Bin [31m0[m -> [32m31773[m bytes
 ...204e6d4ad7019f8f4fa7ea419a4f17c4c0831301.png |   Bin [31m0[m -> [32m30192[m bytes
 ...93e3b70b3852064e4d93ff76a8ed550931285b66.png |   Bin [31m0[m -> [32m29964[m bytes
 ...3c3b9fa12028d71af947d43cc601621863fec038.png |   Bin [31m0[m -> [32m31030[m bytes
 ...dc80dc611dbb5d03cd5d5a1e68be0de666d977e9.png |   Bin [31m0[m -> [32m30812[m bytes
 ...d5b4ab46ded05050db2d43f5a20d8f22a05fcaa9.png |   Bin [31m0[m -> [32m31235[m bytes
 ...77da0f9e21a0c255b8ed2c640b9fb01e8be4b954.png |   Bin [31m0[m -> [32m31918[m bytes
 ...25feba67e082e04d58c22fe1e6ff3a70959d0f96.png |   Bin [31m0[m -> [32m30800[m bytes
 ...488be3f337db2e9af070295d81d593ee02d43baf.png |   Bin [31m0[m -> [32m31344[m bytes
 ...c6f46cc214087876d606a6f9a200e1273482ee08.png |   Bin [31m0[m -> [32m31904[m bytes
 ...b9fc807e694645231fbd436cc55434acdbac83cb.png |   Bin [31m0[m -> [32m31708[m bytes
 ...bea83f8e2829704ffadc2e873881a39512e556b3.png |   Bin [31m0[m -> [32m31792[m bytes
 ...6569bca4cc19b49e51bc5f340b9402ffaa64c64a.png |   Bin [31m0[m -> [32m30390[m bytes
 ...ec9c2d242da84e3275d00b155591c4e3c204e015.png |   Bin [31m0[m -> [32m31706[m bytes
 ...a6ae4d5d8944f8b3d253db7ddc317369d7c8a82c.png |   Bin [31m0[m -> [32m28708[m bytes
 ...e6b841bba2fa9376eac8c5b8861f523ab7e63ae3.png |   Bin [31m0[m -> [32m32102[m bytes
 ...6d3072175a001bed549a637a1f390a1875c65c56.png |   Bin [31m0[m -> [32m30617[m bytes
 ...f157b1b2e1a78eba6847221f2c1e0b1b8812ee70.png |   Bin [31m0[m -> [32m30279[m bytes
 ...78d0bb63a5fc42dabe0f8d376a495c17338a60ce.png |   Bin [31m0[m -> [32m29685[m bytes
 ...cf6cc18bf313948b676c4841c3d1b1f8364fb4b5.png |   Bin [31m0[m -> [32m29210[m bytes
 data/coverage/mvc/202099.json                   |    15 [32m+[m
 data/coverage/mvc/202101.json                   |    22 [32m+[m
 data/coverage/mvc/202102.json                   |    14 [32m+[m
 data/coverage/mvc/202103.json                   |    18 [32m+[m
 data/coverage/mvc/202106.json                   |    19 [32m+[m
 data/coverage/mvc/202107.json                   |    15 [32m+[m
 data/coverage/mvc/202108.json                   |    46 [32m+[m
 data/coverage/mvc/202109.json                   |    23 [32m+[m
 data/coverage/mvc/202110.json                   |    11 [32m+[m
 data/coverage/mvc/202111.json                   |    28 [32m+[m
 data/coverage/mvc/202112.json                   |    29 [32m+[m
 data/coverage/mvc/202113.json                   |    17 [32m+[m
 data/coverage/mvc/202114.json                   |    25 [32m+[m
 data/coverage/mvc/202116.json                   |    32 [32m+[m
 data/coverage/mvc/202118.json                   |    42 [32m+[m
 .../98023996f8c64809bafea94ea41b634b.json       |    70 [32m+[m
 .../c3f534abdd9440939dc4a9baa7a0a9b6.json       |    12 [32m+[m
 .../ddd127ed140f4e93a994067e0b66d4d4.json       |   142 [32m+[m
 .../df810c60be954c36af6844bcb26da3ce.json       |    51 [32m+[m
 .../3c24e7e55c39453caf8167f44116e4ec.json       |    96 [32m+[m
 .../fcfc28a583944969abbbb608be91d101.json       |    12 [32m+[m
 .../a79ceb577d8442b9bd7e3bcaa0f0ac5d.json       |    12 [32m+[m
 .../87f621740fec4e02a2a92a20043b9753.json       |   128 [32m+[m
 .../71639c37fd204b3db532cce7770754eb.json       |    68 [32m+[m
 .../ae29c41383b14ef498cdb91b13381258.json       |   496 [32m+[m
 .../6c681522c4c04880898f73088ed927d5.json       |   149 [32m+[m
 .../ccce5ae0f1e043f3a604537d6290472e.json       |    40 [32m+[m
 .../b75bed8ef58a4b0ca3baa6eb1b9897d7.json       |   240 [32m+[m
 .../c9ece0f3a3104595850e530cab6cbb17.json       |   245 [32m+[m
 .../db7901e5d9fe41b6af5584f8fc48f27e.json       |    92 [32m+[m
 .../47af5f82563b4d46823ae3a8e29b8f15.json       |   216 [32m+[m
 .../914fcfb486b3407691e61249d0f74794.json       |  1824 [32m+++[m
 .../45dc5a4ac839448d870063eee256896c.json       |   263 [32m+[m
 .../78c1a78923034f1bb56ef56f65e75f70.json       |    12 [32m+[m
 .../34707252369842fd93abe0c129296685.json       |   385 [32m+[m
 data/coverage/mvc/pilot.json                    |     8 [32m+[m[31m-[m
 data/index/portal.index.json                    | 10934 [32m+++++++++++++++++[m
 data/manifest.json                              |     2 [32m+[m[31m-[m
 ...547d408af5881df3ab1b05b8b323aa18773cdea.json |    58 [32m+[m
 ...6fa137a51cabae927436d327ddee19f4559e2b6.json |    58 [32m+[m
 .../transactions/mvc/2026-W50/202099/block.json |    20 [32m+[m
 ...c470d37de7a78657139cd226c1d1be279556871.json |    74 [32m+[m
 ...de531bf2b7b46f93bd52a933ca1e4be3a4b7ebc.json |    73 [32m+[m
 ...dba4cf58e96febbe76306edd38fb4ef2fd119e9.json |    73 [32m+[m
 ...e5381457ed332083d2e8d19b2472ccb05e6d786.json |    73 [32m+[m
 ...bc3238ee2e10b73ccc82b829267a9092e6492cd.json |    74 [32m+[m
 ...b2585d17a491d7b82d42ffb9f999b701eaebfc7.json |    74 [32m+[m
 ...94d656402d71f8cc3ca0db2e2ff9cfdcb99988c.json |    74 [32m+[m
 ...fc9e0650065b20bccda511b96d708c5ab40d197.json |    74 [32m+[m
 ...a97397bcbe38560ccf41237555877876b1a49fa.json |    74 [32m+[m
 ...cea72cb77f3e46b4cf813f36ef9943973efd771.json |    73 [32m+[m
 .../transactions/mvc/2026-W50/202101/block.json |    26 [32m+[m
 ...a111f173484f39c9b9a6bf46f85ad032ce1f2a3.json |    73 [32m+[m
 ...dcbefa8dc99eda4a2cccfc66e27f875fb9915e5.json |    74 [32m+[m
 ...2949742bb3fade6a1932c6b0a55994ac7db4419.json |    74 [32m+[m
 .../transactions/mvc/2026-W50/202102/block.json |    18 [32m+[m
 ...368d1b98c8d5462c6f89309047c86633afa25a3.json |    74 [32m+[m
 ...1daee462740a5f38341437ff0e1bf9e68dcc628.json |    57 [32m+[m
 ...84dd519ac1525f10ad95457eace69f8c1987aa3.json |    74 [32m+[m
 ...3bc104342d10d843eaa9ac82beaff95f29e4de6.json |    73 [32m+[m
 .../transactions/mvc/2026-W50/202103/block.json |    22 [32m+[m
 ...d8b55a1d2861fa4409822e44af8ebe04378c5af.json |    73 [32m+[m
 ...9a8502f1ecf4388c29c85ed6a63031885c3d668.json |    74 [32m+[m
 ...293033814914466aeb648150ce9b32571cdc2d2.json |    74 [32m+[m
 ...06b87170df67c2d6164141056443c2e3310bb2e.json |    73 [32m+[m
 ...8f4d56e79561e405d9ac56ea91af04c32e910c8.json |    73 [32m+[m
 ...764f7d114a383a4f0f8c22ac5c67cd7234fbcd1.json |    73 [32m+[m
 ...38491f918a62f834961951c685ab6b57184e35a.json |    74 [32m+[m
 ...549109f46b2256f54126aeafa23f29d53e3735a.json |    73 [32m+[m
 .../transactions/mvc/2026-W50/202106/block.json |    26 [32m+[m
 ...1e464d784fb38939e5983ef22b2cc3d982c0f32.json |    74 [32m+[m
 ...d1f62e64ab530a3609c5bb305756f0eb94c7c4f.json |    73 [32m+[m
 ...4926790860c841c8c6dd03fdf620032629477af.json |    74 [32m+[m
 ...fb578423c0ee055aa59e5d04cad00fd10febfb9.json |    73 [32m+[m
 .../transactions/mvc/2026-W50/202107/block.json |    20 [32m+[m
 ...89803ab87012f06e4d45fb4f47696dc0b81177a.json |    73 [32m+[m
 ...ef5a4056e0a3193734ea7abec64c0adc74c22c6.json |    73 [32m+[m
 ...5c2ca739521230be2ee7f80272f6b6907c2c74c.json |    73 [32m+[m
 ...47209c620c33f33bc0ae916f70da83e5885d27b.json |    73 [32m+[m
 ...103755b6077d8afe081d6bf9aa97d0b3c255880.json |    57 [32m+[m
 ...6d2d1a00c9709ec3d1670aa830a425237a9407d.json |    73 [32m+[m
 ...9b318a63d9173929978062c740035118574867c.json |    74 [32m+[m
 ...c1bccbc092fea2ee30bc65a83e31ca360eca602.json |    73 [32m+[m
 ...51d0ac0f9803cf985165ace278861036285f5ae.json |    73 [32m+[m
 ...f84f6d7daeac9eec42e8b202c27b4f1e1f1953a.json |    73 [32m+[m
 ...470213f29c0e2a14c43dada84d4317fd5f550be.json |    74 [32m+[m
 ...7f88270f840fad036fabae09aa8b3005df6e6f6.json |    74 [32m+[m
 ...d1a99c27f27af8e0724205646f0248116d796ec.json |    73 [32m+[m
 ...30c1dd09320cf10b9a7e62b5fee30883f92443f.json |    73 [32m+[m
 ...1080dd5be01c303492b4b445faf2b9b2fce36e5.json |    74 [32m+[m
 ...14988b3dc8837ff96a6fb3d40d6ab04507e2a23.json |    74 [32m+[m
 ...040f74f4651b1841b82032642d5523cd9ff2e2d.json |    74 [32m+[m
 ...f246bbd95e4d3514c44c2a6f7609cdbc21b1192.json |    74 [32m+[m
 ...ea4377b7c5a1c58bf3163b6fcc20f2ac31e9869.json |    73 [32m+[m
 ...7d06872150a8a773c1d9a2e9f54c0c44442b6df.json |    73 [32m+[m
 ...a532a6f685c4ff2db01a66dffa9cb5128f5af3e.json |    74 [32m+[m
 ...b94b908bd284d35bdfe02922af9f6c6b55556d9.json |    73 [32m+[m
 ...a0a169cafafc3a5bdb50246b1f2347d15274602.json |    74 [32m+[m
 ...50310c6d80278d9095af9ef17df36cbbae1ec4d.json |    57 [32m+[m
 ...bfe520f7260d19f8a6277252bca652f37661b98.json |    74 [32m+[m
 ...d027fac18cf0a26441c5229fb0ead2e6d3d27b7.json |    73 [32m+[m
 ...d97d7209f5c60a1fbe2a454f56508f97f503a1a.json |    73 [32m+[m
 ...9b8cf5cea1389fd5786d5a0ef6b769671c024a6.json |    57 [32m+[m
 ...2084ba882d259cb74b991a4ad06b40d419c6756.json |    73 [32m+[m
 ...0c972a3cb3b41d3e03d42daae815f2ea60abef0.json |    73 [32m+[m
 .../transactions/mvc/2026-W50/202108/block.json |    62 [32m+[m
 ...4a99e9059844b2742845856b81cb83bf6a320f7.json |    73 [32m+[m
 ...321e212760635314c70c8dce12d6d5d820e49b4.json |    73 [32m+[m
 ...39a01a972491739164d4520e36f031dcc5d2f1d.json |    74 [32m+[m
 ...d4dc0564a5ca0ca3e0d32e6f4a95c40cfdccfbe.json |    73 [32m+[m
 ...a29a289a3f66f30ecf06211d235486055377fa6.json |    73 [32m+[m
 ...f5ad4e1b9473eaac63abbe1e266c37c243af6f6.json |    73 [32m+[m
 ...7b35a998e3ede2ca5ac1d37b6a19b47a5d1a348.json |    73 [32m+[m
 ...6e1f5c1d91821e8d85d6fb7b1c0f3de1b14b1c2.json |    74 [32m+[m
 ...51cf76d6ead9146449a545ec5d28d75d434bc06.json |    73 [32m+[m
 ...85f3a21028705cb8992f2597866bd53e2866e8d.json |    73 [32m+[m
 ...dcd63c7ea6066b1eff1e7ce0a0cd70e2cc1ae84.json |    73 [32m+[m
 ...da01603116e37466a8655955901eb7c6e597e76.json |    73 [32m+[m
 ...13fbe1eddff7033ac11f85af4b12642045927bf.json |    73 [32m+[m
 .../transactions/mvc/2026-W50/202109/block.json |    27 [32m+[m
 ...daa4d8a5705c6c9159b036b44bc7d2db4ac50f9.json |    73 [32m+[m
 ...27b4edffc86704c251e9cc895f14bb586df7db5.json |    73 [32m+[m
 .../transactions/mvc/2026-W50/202110/block.json |    18 [32m+[m
 ...5dfdc0dc1528e31ed627f29de7ecba0f7ef96e3.json |    74 [32m+[m
 ...64723c0def71371df2e0711b5d8ae21835d303b.json |    73 [32m+[m
 ...da2a98ab52687ebaf5f177fdcda0d4495b7dc69.json |    73 [32m+[m
 ...99efc4f94170a30506820101ab5b2f758cf193a.json |    74 [32m+[m
 ...f73d457554e134e619c420e91ee71592eb7a8a7.json |    73 [32m+[m
 ...ae13c115e3b2ca55b0fa9fc60564539b77cad30.json |    73 [32m+[m
 ...3e2c2e28e7f3cdc1245d06bed28ebd129a75e1e.json |    73 [32m+[m
 ...3cb52dd9da6b9f1a72b54e9858522937484a3fa.json |    73 [32m+[m
 ...7412455aa1e0052daeb13092c92dec7cf7eeac2.json |    73 [32m+[m
 ...a5a8bb07fffec1428825a3cbe16698d56297d75.json |    73 [32m+[m
 ...08965747e5f80161024c9c506350f79e3f66a25.json |    73 [32m+[m
 ...670fc397a8e1f61fb390c7ce3ac8e782186d128.json |    73 [32m+[m
 .../transactions/mvc/2026-W50/202111/block.json |    37 [32m+[m
 ...47bc40905354120c6f60bbaee2851ff72c8451f.json |    73 [32m+[m
 ...c817761d4c02a5ee014d2e222935f277496bc84.json |    73 [32m+[m
 ...fcaf5c5b9bb74d6c0ddb37a924d679abae7c54e.json |    73 [32m+[m
 ...d994f7b1dce9d5a39614204976496a36c3f92a3.json |    73 [32m+[m
 ...984edff5a2a5f5996685c1718c5bc5599c0057d.json |    73 [32m+[m
 ...d83257e628eaf5f3b0d3f8d9809f9e7853776a1.json |    74 [32m+[m
 ...f27df02da383ddac4dc44797edeeaf86ce333e6.json |    74 [32m+[m
 ...5926bbacfea37946d82b8400c084a2a809d0f83.json |    74 [32m+[m
 ...a457689a7cde2952f2950f52073f8d50057dc53.json |    73 [32m+[m
 ...c97c20f27afe9c252c4a0551a0efb5ac88cd2a4.json |    73 [32m+[m
 ...30b87bc01e0fbcc6885c06c160fa1a0384ad6c3.json |    73 [32m+[m
 ...7271477599c0c1ace0348a1b47d941eaeff5e7c.json |    73 [32m+[m
 ...3ab968e18a60f0d4f6182ce7f0d7b22cabb76bd.json |    73 [32m+[m
 ...13cad73c65039094674b31a49371ba256d0a677.json |    73 [32m+[m
 ...99c8f28ca45fba70eca9d406db721892639f381.json |    73 [32m+[m
 ...c9a91b68b335eeaac910751ed340dbfcffa65ca.json |    73 [32m+[m
 ...71418d21b4b978d7e5f8eff0fdda86f88ce3ed3.json |    73 [32m+[m
 ...4b116e615f03ca45d211e58e9aed9cf0fd86e5d.json |    73 [32m+[m
 ...7ffc0fdd4223cf032725aa09b5035a58edd74c3.json |    73 [32m+[m
 .../transactions/mvc/2026-W50/202112/block.json |    37 [32m+[m
 ...ba59e7428ef62aee01c342cf10a9ff31bd9c9ed.json |    73 [32m+[m
 ...947d9f05ca66619219e7fa7fbba3ea48e76fb4c.json |    73 [32m+[m
 ...c8b9e08917791b71dd7a9b0dc57b7137ff61ec5.json |    73 [32m+[m
 ...53d4a11d429421c2f4faf4c5d840d64d6fd8009.json |    74 [32m+[m
 ...9dc787fafb2b940992d76d47eefecfeb88c41bf.json |    73 [32m+[m
 ...7c7fc89e012922c32bbc2c9051155c3789a680e.json |    58 [32m+[m
 .../transactions/mvc/2026-W50/202113/block.json |    22 [32m+[m
 ...e722290b1a4b74d3de850dca7ecd4ff81bf4bca.json |    58 [32m+[m
 ...bca1531b59c8ff7447169874368a94870c18656.json |    58 [32m+[m
 ...782a8acdfde785fb108ff382444ca188066de0e.json |    73 [32m+[m
 ...5c74cb9ee0b81e762ec235c1ea71a64b3472c0e.json |    74 [32m+[m
 ...c02987140b394190c5af0afb2c8867e86a1d725.json |    73 [32m+[m
 ...d497bb02323818796d4e101f1873bced5c4a046.json |    73 [32m+[m
 ...9046c2b08e0336fa8bd6cee9340b55fa2741340.json |    73 [32m+[m
 ...2f6e2c3e438b6d0c5b84ec9cc251753ca0172ea.json |    74 [32m+[m
 .../transactions/mvc/2026-W50/202114/block.json |    35 [32m+[m
 ...2024b12ecfe2fa9ef9a1a47dff662852b33149e.json |    73 [32m+[m
 ...54791db885cc755da2817ce37777d3a955aa430.json |    73 [32m+[m
 ...ff498df05280322b026d39d982960b7c336d982.json |    73 [32m+[m
 ...c36c628f6e55d5597c5043ed96b66551d36530f.json |    74 [32m+[m
 ...0f3c6bd9703cd683bb8dad223e2bdb3c07434ad.json |    73 [32m+[m
 ...1080c561452ae6ba65e4e815ede9957b3362149.json |    73 [32m+[m
 ...e1937a6927f77c2795c139715220388eaae2393.json |    73 [32m+[m
 ...4950418fd7698a8ad95bdb69ec0c6546099fc57.json |    74 [32m+[m
 ...a715faca0fc93c6186be8c113e5fb86b6cd0ce3.json |    73 [32m+[m
 ...4ed46d338169a2d4738aa90cfe2f89d865690e9.json |    73 [32m+[m
 ...3c1f75b66b18abc36428bed0592c39b592eed16.json |    73 [32m+[m
 ...ea92fc59d4e78436141be87a75161862334ce53.json |    57 [32m+[m
 ...f2fc61df4c09a166e6df604af97868de2552980.json |    74 [32m+[m
 ...a443320e64a2a9c6d64b641ff1a2b3ae3845281.json |    73 [32m+[m
 ...85561a53bdd00ce131775a1aaf5cdbee0b3fc0a.json |    73 [32m+[m
 ...ab08bb707e5461e58c074d4dccc15d59dce76a8.json |    73 [32m+[m
 ...22028292de6a3d42b11cda1dd5ca7d662e16d4b.json |    73 [32m+[m
 ...6b7287196c400507ab8546ad4edd5df044ab485.json |    73 [32m+[m
 ...2573a0ee99933bbdff489a7995f9957c0e68520.json |    73 [32m+[m
 ...f7b0617c2fdd2dd998195bf258a8715fe882075.json |    74 [32m+[m
 ...914e8ddccef65a545b663c9d9f51fecc9aaeda3.json |    73 [32m+[m
 ...d3e2b7a74ca4910b5138eb946f3fd7cc95a54b3.json |    73 [32m+[m
 ...c8281202d043514d5d2872ba6dfeece195ddb75.json |    73 [32m+[m
 ...264dba48da5f3aa8520077c712fd309ee559bdb.json |    57 [32m+[m
 ...c6ed02b6ccdd00bd4979a372fa9a022fa4dd237.json |    57 [32m+[m
 ...2ea1f1b559ac10305556aa16ce335064504f49e.json |    73 [32m+[m
 ...9f9c661083ac7f8a32ee2308f0b09b80a7929e1.json |    58 [32m+[m
 ...d2022534272e47eda67213d415d9fcb026c193a.json |    74 [32m+[m
 ...329f16e783cbf2cb0c2dea9c209571add38bc52.json |    73 [32m+[m
 ...ec712db94a9d453856edc4d8e486437432c0063.json |    57 [32m+[m
 ...8f718ad642677114676d9579bbbfcc7e4370384.json |    73 [32m+[m
 ...1f2ce7cc9d0a65e304bc67c1089ab929bca543a.json |    73 [32m+[m
 ...ef587f26c23e573802679aefca5dff1efc906b8.json |    73 [32m+[m
 ...c0c5b32c1ab1acee6bd030c5996ff8b3bdb1b35.json |    73 [32m+[m
 ...312e19d9609be49753c0431fa8c434debb0df3e.json |    74 [32m+[m
 ...0f83252a49ee06e2901c8eb9fb4ade698dd313e.json |    74 [32m+[m
 ...04cd8d4707b411e67c41faf55aadec58f06e82a.json |    74 [32m+[m
 ...610ed972b7f4cb486206cdca2370fba9edb3cc5.json |    73 [32m+[m
 ...560ce21e0142cfd573e70c91753accd1f808adb.json |    73 [32m+[m
 ...87d2c4aba29e40477cffae9adf43b48a969a788.json |    73 [32m+[m
 ...25c257c34901eba0e7e4174a2e39624446d4cfa.json |    74 [32m+[m
 ...4d7bd1e069653b0d78601d75ec2ddf0bf29edf8.json |    74 [32m+[m
 ...696dd3ac2c959507ff0eb456d723368ca15782a.json |    73 [32m+[m
 ...619758643b7396c15e3cf00fd037c46c787a862.json |    57 [32m+[m
 ...cbf462d2093fef90144953fa059191b6f94ec35.json |    74 [32m+[m
 ...acef6a88b7b642c440a0defd7d6c3b04f3aace7.json |    73 [32m+[m
 ...0a2d9066178abc0132723364f732b33963036e2.json |    73 [32m+[m
 ...b49457383d04683613d0bfa3d20c60e9f630293.json |    74 [32m+[m
 ...012bccb25764fc2be15a7784d041941733d8ba0.json |    73 [32m+[m
 ...af5d8f7ed6f51c302988bd283f2aeb79e46d4cd.json |    74 [32m+[m
 ...941d851cc89660983b99dacab641262b3527848.json |    73 [32m+[m
 ...2b0eaeca4f37a0200b00491b5d6c08683224817.json |    73 [32m+[m
 ...cc1d9da3b4955d7cb36ec16c17093f5e8c571ba.json |    73 [32m+[m
 ...6d0e3a1154964ecea3fc720cb357a32e7da4fc9.json |    74 [32m+[m
 ...4421304deab53fb616fc53eb523265d5223d9be.json |    57 [32m+[m
 ...21385bd4ae21a43a22efc3eb1e8144ef2b883c5.json |    74 [32m+[m
 ...85ae0edae41cec2c6f8b0b266114aa50269e16c.json |    74 [32m+[m
 ...d4d3711dbd6f4c7334a98478f22f7cc5a0ddd59.json |    74 [32m+[m
 ...7185992423987a8c932688e18667565c754a933.json |    73 [32m+[m
 ...6d6104857b5f977b13ffe3e78e5a2c3e3f2edf1.json |    74 [32m+[m
 ...ea4c8a089a3ccf67bc6b3b63da4d4bfa88cd50e.json |    74 [32m+[m
 ...a5ed56745c3c0fc5f6e8710befb9b1c3031d14a.json |    73 [32m+[m
 ...2b3bbde3950d3a3c9577a905cb137e39424ba8c.json |    73 [32m+[m
 ...3c032a23a1077d6caa88849042711662159504a.json |    74 [32m+[m
 ...2b2fc838d284ae3d71b8a0fcdb50e7fd0a24f95.json |    73 [32m+[m
 ...13114c14bbb811ed64daeccafe22228782d1aa1.json |    73 [32m+[m
 ...9608721535f569cd461c4cda67ae9b72d5c954c.json |    73 [32m+[m
 ...66ff878dbeb8a8d5ee4e3a87bee445f8aadbae4.json |    74 [32m+[m
 ...8c6d0170ff9795131d084e1553134848df7ede5.json |    73 [32m+[m
 ...683034bcd98c939d8a00a87113d4ce68095d7fd.json |    74 [32m+[m
 ...92f8f3bf689a0c6cb00ef56141f296cf582f765.json |    74 [32m+[m
 ...0a0832c706daf6f359b0f8dedf78fc5d5dd394a.json |    74 [32m+[m
 ...89a8d518841c50aeb27990a2e2ae2ba7dc52295.json |    74 [32m+[m
 ...68c1c0f5e73cbaeb7990a56424ccecb1a35c78a.json |    73 [32m+[m
 ...a6503568d20037f214c453b8794e61913c71d00.json |    74 [32m+[m
 ...8457a4cd0fda06ceadfec908619ffd2d9bdab6b.json |    73 [32m+[m
 ...b80b3cf0258141d1571e86159f0983859a79b78.json |    74 [32m+[m
 ...909b8c2e2b828e8703262d18b568bdb9dfe6efd.json |    74 [32m+[m
 ...a6c4c321d324109fd4773483f3692b7de336fea.json |    73 [32m+[m
 ...4ced5300b16a495f542bdc4ae783e17b74b3b12.json |    74 [32m+[m
 ...1dc40fb0063c2e82f448bc76b13177e8ea83b42.json |    73 [32m+[m
 ...c5e6030cab044849842d6ebc13a97e89a3ecc39.json |    73 [32m+[m
 ...f78a59b4d07466e91f68dd85284961623a7f131.json |    73 [32m+[m
 ...ce92678398774da7770f483dbf984ec79abdea9.json |    73 [32m+[m
 ...3459ce677cc5d356b72bd88a79a59c42b11ae6a.json |    73 [32m+[m
 ...7ab2663c625287da2d8421f6879806e961cb526.json |    73 [32m+[m
 ...c41d459abe9fa1ecdb7a0a74d34d7d18bd55f78.json |    74 [32m+[m
 ...c499c7820074a3ea7e78b543723fd1f67116cf8.json |    73 [32m+[m
 ...b105076098e16efa954a1bc2bfb6d797580a60e.json |    73 [32m+[m
 ...4513511d717bbd9fe59da04e97ee14222c13be0.json |    73 [32m+[m
 ...46ac0822b6c30d04992e5db099c6997ced5b926.json |    74 [32m+[m
 ...3ea6d7427c9ed00f52d0f6aba2303d4b89a41ea.json |    73 [32m+[m
 ...eb0a106df2282e0cfe187ff84ad3df8b3c8e386.json |    74 [32m+[m
 ...41d289098ab392bdc2092c1dbd76ff4e69f3df8.json |    73 [32m+[m
 ...2c11bee0e3cc2957df379807a9707407eb1f755.json |    74 [32m+[m
 ...f522165b56f98a80607319ae33d805df4a5f98e.json |    73 [32m+[m
 ...d09471880cdedd9119f9f5d2bdf13d9d733d372.json |    73 [32m+[m
 ...6d2d433aa365056085fa3fa6e5dea81354981ce.json |    74 [32m+[m
 ...6d71ff428ab2c92112a93e9817ee2ab213e4952.json |    73 [32m+[m
 ...76b144dbacf4bfc1c67db954febd4b7747c077a.json |    73 [32m+[m
 ...ebc66972748fde1fcc2c8d7e80d8087af34b155.json |    73 [32m+[m
 ...ea4e2cee4baebb85b7ffa20401a1cd11b39b592.json |    74 [32m+[m
 ...68bc6a6e1437b612b8a1cf9aa21a3c8733dc3a2.json |    74 [32m+[m
 ...9a0c97a00307e037d8f2f7de9569c356680fc7f.json |    74 [32m+[m
 ...4104d1329123e2aff3b7249f13e3909701ae47e.json |    73 [32m+[m
 ...7b2be3b21bab66cb3162e444b0870f434c42a8c.json |    74 [32m+[m
 ...7b456c6f96d5f08aaf30fcb0c8f091aea080d50.json |    73 [32m+[m
 ...a0098b84028a21eae16181dd542e0396b44ef75.json |    73 [32m+[m
 ...7a83e60c90d94d9ca2d8fecc463794154db537e.json |    73 [32m+[m
 ...d1a53044559e36619118a5027b542d0323f3a2c.json |    73 [32m+[m
 ...42c5c6aa00ea77a9a27ffb1f9e63573f75ded18.json |    73 [32m+[m
 ...ce411b040fa94d3a2f1254799f15b4443d21492.json |    73 [32m+[m
 ...871c622724ea1b0dc14061a8fbb3a92f3e01f85.json |    57 [32m+[m
 ...ef16880d22bd61af68e35a37dcdaadb340e0860.json |    74 [32m+[m
 ...fc64514a23845cb839e164f5aeb452796920a11.json |    74 [32m+[m
 ...452942a3fd10b6a998cc5fe37c2da027abe77d7.json |    58 [32m+[m
 ...ef6280e65ec26d59f595422d1f16c0d80cd67d4.json |    74 [32m+[m
 ...d3d8bb52431c5cb83ecef06d5987130df30dcb4.json |    58 [32m+[m
 ...21231fbd892f6b5dd967528f04de68ccf9f54f0.json |    73 [32m+[m
 .../transactions/mvc/2026-W50/202115/block.json |   187 [32m+[m
 ...4905195661c04cce50df9d558a05cbbf85eb649.json |    73 [32m+[m
 ...bfa44e01cc42dc215b9489b07b79fc067ed96c8.json |    73 [32m+[m
 ...9a1d06dfdb66ec78a321a4686de34c114391036.json |    73 [32m+[m
 ...ac680c767b8c464d04d8f71b8ad39132ba8c71a.json |    73 [32m+[m
 ...eab3be55fca0e906876d76b78f4b1fe3c87f23e.json |    73 [32m+[m
 ...8937a98f9ff288080e33f1d60e66ee05a40e704.json |    57 [32m+[m
 ...72a9204d485fede4995853acfeafc5735910b64.json |    58 [32m+[m
 ...2eacaa775b04cd394c61c146f6292e8357530f1.json |    74 [32m+[m
 ...609beab0a25ac3ce395e98ab1012567f9c7b6da.json |    73 [32m+[m
 ...2c9f702937ada8eb2e90bb3b29ec1a98b532644.json |    73 [32m+[m
 ...967d79c0733c4c64c7c481f512c610febe127e5.json |    74 [32m+[m
 ...ffb4bb30fce9f57fc43a8936c39c257f305ff2a.json |    58 [32m+[m
 ...763501a0ee96f73453acda25f422e8e9d704f21.json |    74 [32m+[m
 ...0b1998c5224098f7150912a50a0e9e3687c9333.json |    58 [32m+[m
 ...c20f40c911df4fa6ddf4f5f6a5da006e4ea5473.json |    73 [32m+[m
 ...7f56da53f6cbb8ccc7846df253dab9ef7d06269.json |    74 [32m+[m
 ...085af96097f680ffab021b1c34282c3fde1172d.json |    57 [32m+[m
 ...a5c61880dd9be2812d7251c7ebec2e34b81ab94.json |    73 [32m+[m
 ...d20e45e44db0b4bfdd5b4dfcff042efc8b1f4c9.json |    58 [32m+[m
 ...4f7cc92ddef49a160d0d1bb8d476adcdc4410b1.json |    74 [32m+[m
 ...a9574d98abf6df201ad8c860b5fcb73ad551ac4.json |    73 [32m+[m
 ...f1c60b04657ee2977993a6b6c204e24483d7a7d.json |    73 [32m+[m
 ...a549ed2e44069be93d8754dd91f322fb71cf0e8.json |    73 [32m+[m
 ...0e6a854623950a5ce519b729355b98ca70eca69.json |    74 [32m+[m
 ...69009562ba445e4e341e015226e483abc9e8aef.json |    74 [32m+[m
 ...e0e1d92c168fc4b2194a66ac326de8fa26ed4f1.json |    73 [32m+[m
 ...f863bfc191ce0e2bfaa566301607a806d2663f6.json |    74 [32m+[m
 ...eac2fed3402680008690d675bba2ee656c49c1a.json |    73 [32m+[m
 ...0f50c5a919978cbe8dd692f2af0f440a6794b22.json |    73 [32m+[m
 ...0b42abf4791c5c14c1cf7606bc916b6bc7d3152.json |    73 [32m+[m
 ...1be47e6ac753ddf9906153af8d3439a8282e334.json |    73 [32m+[m
 ...0f693f0d16883698a5d3565479e1fadd72d6001.json |    73 [32m+[m
 ...7bfc393ccc90cde577543491d54f9b5cd241ffc.json |    73 [32m+[m
 ...70c89351e98c19e622d2227386810fa359a6435.json |    73 [32m+[m
 ...4fd30158377ea7522068cecf9df45fa0106098c.json |    73 [32m+[m
 ...5ba963080bcb277321bf3c2857ad3345ef8b8c3.json |    73 [32m+[m
 ...b1197f4a64de73dea9d3ed8a8af19795bd424ce.json |    73 [32m+[m
 ...c9d3643f76702b7cca5724cd873c6db44a26d1c.json |    73 [32m+[m
 ...c71849bdd3d2be179c3460b51646b8269acc022.json |    73 [32m+[m
 ...bc41307174fdc4b82f013496bd136d5b2dd90b8.json |    74 [32m+[m
 ...1b183a271f77ff90987715e822a0312c63ece33.json |    73 [32m+[m
 ...e0ba2e170cbc94225893b8941281491122d35cc.json |    73 [32m+[m
 ...05ec62ad13a86ab95cd4685154432fda5965e07.json |    73 [32m+[m
 ...7e89d61bb42f41574bcae7415cf6d0bd5cf8f4d.json |    73 [32m+[m
 ...a953ba43d8b221b836c968c4a2c036351716da2.json |    73 [32m+[m
 ...10965d03ede96eee0033635205b814d4e1e312f.json |    74 [32m+[m
 ...f04d0d184740579b3e81da1b8a93932a84783e9.json |    73 [32m+[m
 ...551e2e897172bbcc9bd0687733dca7d34895df9.json |    73 [32m+[m
 ...5bb49da2e6e963be6b13a90658981d158ccd869.json |    73 [32m+[m
 .../transactions/mvc/2026-W50/202116/block.json |    38 [32m+[m
 ...4c00a0f02a1f447a3b24a3949941511a87a4374.json |    73 [32m+[m
 ...a3a906e4b185d47e0787d829fe1d75845e3ff7e.json |    73 [32m+[m
 ...84b0a9557e2ebf9a82ef986397bb35befcea33f.json |    73 [32m+[m
 ...66b6fa14d25d95b3f67d4072738abe219dcc2e7.json |    73 [32m+[m
 ...b42954e28b066700ee2475ddbbd78732e962e1c.json |    74 [32m+[m
 ...5e4748d33b31f81b811411716d9172755ee1eab.json |    73 [32m+[m
 ...929d729fc68ec2abeba7cf213d7dd7ab52958b0.json |    73 [32m+[m
 ...56a6d2891a515c996645120ca42dcc2d4f611fd.json |    73 [32m+[m
 ...e873588ce534e965e37481bd4988e7d1345f11e.json |    73 [32m+[m
 ...e2c0adf5dfd0e69a25f8faf6639b316fb813149.json |    74 [32m+[m
 ...f50b8b66186e987e86d25d2e791db263d97c04a.json |    73 [32m+[m
 ...52753bd3114372b2747db3159cf75d99c93cfb4.json |    74 [32m+[m
 ...62b1cfd2d581768eddeb5401727860e7a7b5ef7.json |    74 [32m+[m
 ...6417c0ea19ec07d1f0c134411ddefccb40c811e.json |    73 [32m+[m
 ...6015c6da6ab31a3c185d3a5f113cd943628c3ee.json |    74 [32m+[m
 ...5301b1c40a39ee9984042a35d98de64093c48e0.json |    74 [32m+[m
 ...5f82885e43ee2860de1059e9f57a496ab1bb798.json |    73 [32m+[m
 ...f554d97e28f93a5b9453683ea5d3da77dcbbbe4.json |    73 [32m+[m
 ...9d2ee554957582029853b82b471bb77ae6a8e78.json |    73 [32m+[m
 ...88effd6d07ae91d4d259ed8bda9996c5c3fc78e.json |    74 [32m+[m
 ...ced66e20cb7c460a0b41dc88bc66538e0934968.json |    74 [32m+[m
 ...bb26a43135c8893a34ec249568bdb0bcbf2162b.json |    73 [32m+[m
 ...67b3b7946c7dd9385db29bde93f13e4e42b8026.json |    74 [32m+[m
 ...3dfe9695c55e81db3a8e33710f2c76fa89aad51.json |    73 [32m+[m
 .../transactions/mvc/2026-W50/202118/block.json |    48 [32m+[m
 ...4b9c8c380eaf6e8682a7e5f04c4a48ddf4ca231.json |    73 [32m+[m
 ...9b9768e8d80668239d6ab036ebbc03d8f36225c.json |    73 [32m+[m
 ...c44ea5e38776122612c447112a515f39a0cc3b0.json |    74 [32m+[m
 ...a4f9f0a4cf48ff4b888dd06e308b44cb106743d.json |    74 [32m+[m
 ...62168b0f350eb49cf706aa79af915bd17b3627f.json |    73 [32m+[m
 ...0b83124db326918aed3f0120f2c198d3aa30e49.json |    73 [32m+[m
 ...74130b28b27210c9500a9d9cc2678b66f392230.json |    74 [32m+[m
 ...a7bfe9345512c7735a70127874671e6fce2c408.json |    74 [32m+[m
 ...85d6160dc814dce3abd5441ddc3a885adb87b1b.json |    74 [32m+[m
 docs/chisel.metaid.js                           |   108 [32m+[m
 docs/chisel.portal.config.json                  |     6 [32m+[m[31m-[m
 docs/chisel.portal.js                           |   105 [32m+[m[31m-[m
 docs/chisel.portal.store.js                     |     1 [32m+[m
 docs/chisel.version.js                          |     2 [32m+[m[31m-[m
 docs/index.html                                 |     9 [32m+[m[31m-[m
 docs/portal.html                                |     9 [32m+[m[31m-[m
 docs/qrScan.html                                |     2 [32m+[m[31m-[m
 docs/service-worker.js                          |     4 [32m+[m[31m-[m
 docs/thumbnails.html                            |    46 [32m+[m[31m-[m
 index.html                                      |     9 [32m+[m[31m-[m
 portal.html                                     |     9 [32m+[m[31m-[m
 qrScan.html                                     |     2 [32m+[m[31m-[m
 service-worker.js                               |     4 [32m+[m[31m-[m
 test_mvc_ingest.py                              |    14 [32m+[m[31m-[m
 thumbnails.html                                 |    46 [32m+[m[31m-[m
 445 files changed, 40273 insertions(+), 81 deletions(-)
 create mode 100644 chisel.metaid.js
 create mode 100644 data/assets/mvc/01/013e9b5356ac7f0b23c7b77cd5dfdc0dc1528e31ed627f29de7ecba0f7ef96e3/5ef3d95816bf90e3f6a16bc7ca81a445f62af341d5d11ad3701122ec3d4e11cc.png
 create mode 100644 data/assets/mvc/0c/0c0834c07c71e9fa9e535a691d83257e628eaf5f3b0d3f8d9809f9e7853776a1/039c5407a407ba31047412e5b6a8591d20d8b8f99fc1485b4b0fdd2656d19cb9.png
 create mode 100644 data/assets/mvc/0c/0c566fa61c72b9f6c32b5b7b25c74cb9ee0b81e762ec235c1ea71a64b3472c0e/ef5ea770ada5aef45cbf9c07897b0129ff5d44f9896799e47eb754059118df7e.png
 create mode 100644 data/assets/mvc/10/10cb4ea21618b7449e0446732f27df02da383ddac4dc44797edeeaf86ce333e6/416366a6adb041041d734c707ffffa78aa5a6110412ba9edcee60d55c0155f22.png
 create mode 100644 data/assets/mvc/14/1486bb857a41e845848c11d445926bbacfea37946d82b8400c084a2a809d0f83/b2cf035bb4aec103b48f0262eb5ae43161ee246cb4b0ff2314c7ceeceef0e41b.png
 create mode 100644 data/assets/mvc/1f/1f2127e12d3d09a4a59ffba419b318a63d9173929978062c740035118574867c/756b839a36fc6cc49636e34eb17604e7eb33f549d86619e382604e3ac842cdf8.png
 create mode 100644 data/assets/mvc/22/22f6e9b4c3e3fa09a7b1add304926790860c841c8c6dd03fdf620032629477af/ec9e5e2d02c3d09d8f95872785c6d0a7666d5cdb0c0481e7c1cfad603ad2d030.png
 create mode 100644 data/assets/mvc/2e/2e0fb23f121c4ce9d2a8555446e1f5c1d91821e8d85d6fb7b1c0f3de1b14b1c2/a46a145f2de1effac4f47a17b9ac65bbc67a468f057be2e302681083c022f9eb.png
 create mode 100644 data/assets/mvc/33/33663d08a5b76ab538e4d53d9293033814914466aeb648150ce9b32571cdc2d2/da56600564c414a43bfd809fcd57d696e53a12803b2c09017b509174b547359b.png
 create mode 100644 data/assets/mvc/36/3676c10c21bb3c7e8ac22e4e6312e19d9609be49753c0431fa8c434debb0df3e/9f75a5f17fbc9272bb81c20960cbd3f4666974d7d1b0b8c83b40bbe5c9152f4b.png
 create mode 100644 data/assets/mvc/37/379ca34a99cb3c880fc7003b70f83252a49ee06e2901c8eb9fb4ade698dd313e/34fdfaa9e003768b9b16e21e40fc48dde553e7c17654fe6915f96179ad4b3bc5.png
 create mode 100644 data/assets/mvc/37/37d777100a263fe306b43b74304cd8d4707b411e67c41faf55aadec58f06e82a/45b044194eea00e111ebdbf8ef45537a486f056b378799b4ccdb0087dde4e3d8.png
 create mode 100644 data/assets/mvc/3b/3b33cf9747292a35043d4d01025c257c34901eba0e7e4174a2e39624446d4cfa/c9e231dc4083a1dff8d304a05b123f0fdadba4b25723d7c07112c51418e7c19d.png
 create mode 100644 data/assets/mvc/3d/3d1ff17c608242f541f9cf9d9470213f29c0e2a14c43dada84d4317fd5f550be/e48d409c622008f5ddd7d7e2259a7ef25e5b489bf5f8fbff9a63d6dabe99aba1.png
 create mode 100644 data/assets/mvc/3d/3dee3fcce341c4cf303793f37e2c0adf5dfd0e69a25f8faf6639b316fb813149/901be97ebab3ca1a83b534df65efe6ee54fef5215b34eec6d1d9ff439231c6ba.png
 create mode 100644 data/assets/mvc/40/4083a3c18ab490213d49f955ccbf462d2093fef90144953fa059191b6f94ec35/b3cfb061f9573bbf1f3694d66327598429ade80122653037f883408ceda16bfe.png
 create mode 100644 data/assets/mvc/42/4211273232a8fcbd2de573f8e52753bd3114372b2747db3159cf75d99c93cfb4/91b68f4948b5d693f593b58712edeefce0847c79a2ae81e89f2bad0bb84affbb.png
 create mode 100644 data/assets/mvc/46/46c38cfccb68c70d571509b0e7f88270f840fad036fabae09aa8b3005df6e6f6/06dd0631e846d89cca7e586f0650fbd1361b0b495053548b723dd01c8730060a.png
 create mode 100644 data/assets/mvc/4a/4a1a26b66c6760498740fc47fbc41307174fdc4b82f013496bd136d5b2dd90b8/743ae6e8050a2be9843456accd92b5ce0804860caaaa4a7bde4fdbdecf95cfdf.png
 create mode 100644 data/assets/mvc/54/54fcf089278ab8a6c66ac1b751080dd5be01c303492b4b445faf2b9b2fce36e5/3f545bc0faeb30474b7fb462e7a5273bb8f262a92ef86aaeb9334fdf7a0bbb19.png
 create mode 100644 data/assets/mvc/55/553c8bade16fdaa8b66cc5b0014988b3dc8837ff96a6fb3d40d6ab04507e2a23/71b9d5039fc395318a8023ef31360e6c0f6c589ae32b0cda7f421a72f994d073.png
 create mode 100644 data/assets/mvc/55/559f86f15f4279cab066a4a5bd4d3711dbd6f4c7334a98478f22f7cc5a0ddd59/abd78aa4734d7bf7b78eb25756a646fa321c4fd3e081f4c1e1c9607c3d2f7f38.png
 create mode 100644 data/assets/mvc/56/56826461e6c968b69720029b553d4a11d429421c2f4faf4c5d840d64d6fd8009/1946708b9de90fcbfc36ee55e3d223b905268c4f96b5c926b5d8f68a0645a7f0.png
 create mode 100644 data/assets/mvc/58/58b970e40da23dd6e4b91283d040f74f4651b1841b82032642d5523cd9ff2e2d/960c7fbe8774d2bb27c2b748204e6d4ad7019f8f4fa7ea419a4f17c4c0831301.png
 create mode 100644 data/assets/mvc/60/602505d39116e706e629c185bf246bbd95e4d3514c44c2a6f7609cdbc21b1192/4a8b96cf8ec95ae361f2039593e3b70b3852064e4d93ff76a8ed550931285b66.png
 create mode 100644 data/assets/mvc/6d/6db055fc8e37eedd9bc08407ea532a6f685c4ff2db01a66dffa9cb5128f5af3e/57e2f2b871a8843c5aabaccb3c3b9fa12028d71af947d43cc601621863fec038.png
 create mode 100644 data/assets/mvc/6e/6e263c0a4ad47c5db01d0d5bc683034bcd98c939d8a00a87113d4ce68095d7fd/d88032b2674fe7bdde1428c5dc80dc611dbb5d03cd5d5a1e68be0de666d977e9.png
 create mode 100644 data/assets/mvc/71/719f07b5af2b4e65ec649a39789a8d518841c50aeb27990a2e2ae2ba7dc52295/1123249b3aee82a66fdd8f4dd5b4ab46ded05050db2d43f5a20d8f22a05fcaa9.png
 create mode 100644 data/assets/mvc/75/759f07436cc64c573c40cc5b8b80b3cf0258141d1571e86159f0983859a79b78/6f3c02022f5b509c389aa7db77da0f9e21a0c255b8ed2c640b9fb01e8be4b954.png
 create mode 100644 data/assets/mvc/83/83526fbfb389998cda8240874a0a169cafafc3a5bdb50246b1f2347d15274602/03c7863ca1bdcf69acfb915725feba67e082e04d58c22fe1e6ff3a70959d0f96.png
 create mode 100644 data/assets/mvc/8f/8f342b9c27a829a6bfd3eba8bbfe520f7260d19f8a6277252bca652f37661b98/c9794b734005e296a6402b28488be3f337db2e9af070295d81d593ee02d43baf.png
 create mode 100644 data/assets/mvc/93/9318fb253dfa00ae2c2e27da72c11bee0e3cc2957df379807a9707407eb1f755/f099376bb1981ad626648266c6f46cc214087876d606a6f9a200e1273482ee08.png
 create mode 100644 data/assets/mvc/a4/a4afdd4e95fe32aeb995c1bc968bc6a6e1437b612b8a1cf9aa21a3c8733dc3a2/5cf58efbc8eb2687d9d05631b9fc807e694645231fbd436cc55434acdbac83cb.png
 create mode 100644 data/assets/mvc/a9/a951284bf7b85f39884d639782f6e2c3e438b6d0c5b84ec9cc251753ca0172ea/932cb73d79c3caae3c16e678bea83f8e2829704ffadc2e873881a39512e556b3.png
 create mode 100644 data/assets/mvc/b6/b6721bb8d648db26d277eb16067b3b7946c7dd9385db29bde93f13e4e42b8026/d868e14739d95eb02b44f9366569bca4cc19b49e51bc5f340b9402ffaa64c64a.png
 create mode 100644 data/assets/mvc/b8/b8c38dc5b6a22843e599f2400ef6280e65ec26d59f595422d1f16c0d80cd67d4/ecd89a17546383cf1b1f8db4ec9c2d242da84e3275d00b155591c4e3c204e015.png
 create mode 100644 data/assets/mvc/cf/cf21286c40f15ffa5ecb90ff9967d79c0733c4c64c7c481f512c610febe127e5/74c4c48ac59f9c70b7411adea6ae4d5d8944f8b3d253db7ddc317369d7c8a82c.png
 create mode 100644 data/assets/mvc/d1/d1f92aa195f7561ffc8fd67fc763501a0ee96f73453acda25f422e8e9d704f21/74bb348d1ad4fa3e997db810e6b841bba2fa9376eac8c5b8861f523ab7e63ae3.png
 create mode 100644 data/assets/mvc/df/df3db2a65196c32884693688f1e464d784fb38939e5983ef22b2cc3d982c0f32/ba2f01ffc8222ce306a686576d3072175a001bed549a637a1f390a1875c65c56.png
 create mode 100644 data/assets/mvc/e0/e0d738ba64cc3691bc53afb6039a01a972491739164d4520e36f031dcc5d2f1d/ba68368d9d3e7833610f7b4ef157b1b2e1a78eba6847221f2c1e0b1b8812ee70.png
 create mode 100644 data/assets/mvc/f0/f0953dc00e19c86dc31f888880e6a854623950a5ce519b729355b98ca70eca69/0a0af6b7c67ed3953a31d7ed78d0bb63a5fc42dabe0f8d376a495c17338a60ce.png
 create mode 100644 data/assets/mvc/f3/f34fd61562dd6a313077a054bc36c628f6e55d5597c5043ed96b66551d36530f/4f7cb2deb6a4188ec156a26bcf6cc18bf313948b676c4841c3d1b1f8364fb4b5.png
 create mode 100644 data/coverage/mvc/202099.json
 create mode 100644 data/coverage/mvc/202101.json
 create mode 100644 data/coverage/mvc/202102.json
 create mode 100644 data/coverage/mvc/202103.json
 create mode 100644 data/coverage/mvc/202106.json
 create mode 100644 data/coverage/mvc/202107.json
 create mode 100644 data/coverage/mvc/202108.json
 create mode 100644 data/coverage/mvc/202109.json
 create mode 100644 data/coverage/mvc/202110.json
 create mode 100644 data/coverage/mvc/202111.json
 create mode 100644 data/coverage/mvc/202112.json
 create mode 100644 data/coverage/mvc/202113.json
 create mode 100644 data/coverage/mvc/202114.json
 create mode 100644 data/coverage/mvc/202116.json
 create mode 100644 data/coverage/mvc/202118.json
 create mode 100644 data/coverage/mvc/attempts/202099/98023996f8c64809bafea94ea41b634b.json
 create mode 100644 data/coverage/mvc/attempts/202100/c3f534abdd9440939dc4a9baa7a0a9b6.json
 create mode 100644 data/coverage/mvc/attempts/202101/ddd127ed140f4e93a994067e0b66d4d4.json
 create mode 100644 data/coverage/mvc/attempts/202102/df810c60be954c36af6844bcb26da3ce.json
 create mode 100644 data/coverage/mvc/attempts/202103/3c24e7e55c39453caf8167f44116e4ec.json
 create mode 100644 data/coverage/mvc/attempts/202104/fcfc28a583944969abbbb608be91d101.json
 create mode 100644 data/coverage/mvc/attempts/202105/a79ceb577d8442b9bd7e3bcaa0f0ac5d.json
 create mode 100644 data/coverage/mvc/attempts/202106/87f621740fec4e02a2a92a20043b9753.json
 create mode 100644 data/coverage/mvc/attempts/202107/71639c37fd204b3db532cce7770754eb.json
 create mode 100644 data/coverage/mvc/attempts/202108/ae29c41383b14ef498cdb91b13381258.json
 create mode 100644 data/coverage/mvc/attempts/202109/6c681522c4c04880898f73088ed927d5.json
 create mode 100644 data/coverage/mvc/attempts/202110/ccce5ae0f1e043f3a604537d6290472e.json
 create mode 100644 data/coverage/mvc/attempts/202111/b75bed8ef58a4b0ca3baa6eb1b9897d7.json
 create mode 100644 data/coverage/mvc/attempts/202112/c9ece0f3a3104595850e530cab6cbb17.json
 create mode 100644 data/coverage/mvc/attempts/202113/db7901e5d9fe41b6af5584f8fc48f27e.json
 create mode 100644 data/coverage/mvc/attempts/202114/47af5f82563b4d46823ae3a8e29b8f15.json
 create mode 100644 data/coverage/mvc/attempts/202115/914fcfb486b3407691e61249d0f74794.json
 create mode 100644 data/coverage/mvc/attempts/202116/45dc5a4ac839448d870063eee256896c.json
 create mode 100644 data/coverage/mvc/attempts/202117/78c1a78923034f1bb56ef56f65e75f70.json
 create mode 100644 data/coverage/mvc/attempts/202118/34707252369842fd93abe0c129296685.json
 create mode 100644 data/transactions/mvc/2026-W50/202099/0de95b91a258073dcbbeca3c7547d408af5881df3ab1b05b8b323aa18773cdea.json
 create mode 100644 data/transactions/mvc/2026-W50/202099/71aa0e8818996b94d86eb6c996fa137a51cabae927436d327ddee19f4559e2b6.json
 create mode 100644 data/transactions/mvc/2026-W50/202099/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202099/ebaac0039841b0c6f4e0374aac470d37de7a78657139cd226c1d1be279556871.json
 create mode 100644 data/transactions/mvc/2026-W50/202101/14360972ca4d9a34c97fb0bb2de531bf2b7b46f93bd52a933ca1e4be3a4b7ebc.json
 create mode 100644 data/transactions/mvc/2026-W50/202101/2c1b9e321290e8c8743b344b9dba4cf58e96febbe76306edd38fb4ef2fd119e9.json
 create mode 100644 data/transactions/mvc/2026-W50/202101/2e051d63f927643bad7a9f48ee5381457ed332083d2e8d19b2472ccb05e6d786.json
 create mode 100644 data/transactions/mvc/2026-W50/202101/39c6fce4623c8e7680d785d3abc3238ee2e10b73ccc82b829267a9092e6492cd.json
 create mode 100644 data/transactions/mvc/2026-W50/202101/54aee3b8b0db08acb0db36dd6b2585d17a491d7b82d42ffb9f999b701eaebfc7.json
 create mode 100644 data/transactions/mvc/2026-W50/202101/8b928f12fca1689ea28aeacdf94d656402d71f8cc3ca0db2e2ff9cfdcb99988c.json
 create mode 100644 data/transactions/mvc/2026-W50/202101/a56f9000d4affad3912eaf12dfc9e0650065b20bccda511b96d708c5ab40d197.json
 create mode 100644 data/transactions/mvc/2026-W50/202101/a937a308688d2d2da2f49ad0fa97397bcbe38560ccf41237555877876b1a49fa.json
 create mode 100644 data/transactions/mvc/2026-W50/202101/ad261a4fa80dca44fd078e694cea72cb77f3e46b4cf813f36ef9943973efd771.json
 create mode 100644 data/transactions/mvc/2026-W50/202101/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202101/e855a73cb8957e52f96ec1b65a111f173484f39c9b9a6bf46f85ad032ce1f2a3.json
 create mode 100644 data/transactions/mvc/2026-W50/202102/8370be0dda5a14735d4409be7dcbefa8dc99eda4a2cccfc66e27f875fb9915e5.json
 create mode 100644 data/transactions/mvc/2026-W50/202102/a5af2d75e5fe2c9be112c22fc2949742bb3fade6a1932c6b0a55994ac7db4419.json
 create mode 100644 data/transactions/mvc/2026-W50/202102/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202103/0cd2da68783acb57cf8c6651b368d1b98c8d5462c6f89309047c86633afa25a3.json
 create mode 100644 data/transactions/mvc/2026-W50/202103/4477c99230c8f52a19e4db6c51daee462740a5f38341437ff0e1bf9e68dcc628.json
 create mode 100644 data/transactions/mvc/2026-W50/202103/69118646c3fae742807a68c2f84dd519ac1525f10ad95457eace69f8c1987aa3.json
 create mode 100644 data/transactions/mvc/2026-W50/202103/701afb7d013c787b6a0ff68943bc104342d10d843eaa9ac82beaff95f29e4de6.json
 create mode 100644 data/transactions/mvc/2026-W50/202103/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202103/c9f6e690b945c46cb3fa5fc4ad8b55a1d2861fa4409822e44af8ebe04378c5af.json
 create mode 100644 data/transactions/mvc/2026-W50/202103/f2a29ab8955b62071a0d8fbda9a8502f1ecf4388c29c85ed6a63031885c3d668.json
 create mode 100644 data/transactions/mvc/2026-W50/202106/33663d08a5b76ab538e4d53d9293033814914466aeb648150ce9b32571cdc2d2.json
 create mode 100644 data/transactions/mvc/2026-W50/202106/3e80888f684b0194fd9af532c06b87170df67c2d6164141056443c2e3310bb2e.json
 create mode 100644 data/transactions/mvc/2026-W50/202106/40c563d39cc90b0822f29faee8f4d56e79561e405d9ac56ea91af04c32e910c8.json
 create mode 100644 data/transactions/mvc/2026-W50/202106/84027b6d8e243aad3794c6655764f7d114a383a4f0f8c22ac5c67cd7234fbcd1.json
 create mode 100644 data/transactions/mvc/2026-W50/202106/92a221ceb5bb43c7207e2590a38491f918a62f834961951c685ab6b57184e35a.json
 create mode 100644 data/transactions/mvc/2026-W50/202106/a01526a34c734c4d4350e4e09549109f46b2256f54126aeafa23f29d53e3735a.json
 create mode 100644 data/transactions/mvc/2026-W50/202106/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202106/df3db2a65196c32884693688f1e464d784fb38939e5983ef22b2cc3d982c0f32.json
 create mode 100644 data/transactions/mvc/2026-W50/202107/04f670b4e2a78ebb4ab320a70d1f62e64ab530a3609c5bb305756f0eb94c7c4f.json
 create mode 100644 data/transactions/mvc/2026-W50/202107/22f6e9b4c3e3fa09a7b1add304926790860c841c8c6dd03fdf620032629477af.json
 create mode 100644 data/transactions/mvc/2026-W50/202107/8d49db3da88ad30bf7b94e61afb578423c0ee055aa59e5d04cad00fd10febfb9.json
 create mode 100644 data/transactions/mvc/2026-W50/202107/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/026988c034095a25c6ec8b66089803ab87012f06e4d45fb4f47696dc0b81177a.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/0fac7aed56b069828aea07551ef5a4056e0a3193734ea7abec64c0adc74c22c6.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/10f58a9b7222c159be6afc4375c2ca739521230be2ee7f80272f6b6907c2c74c.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/17d0484921030a4a298d7b0b347209c620c33f33bc0ae916f70da83e5885d27b.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/19b45e0a0073575a17dd99aca103755b6077d8afe081d6bf9aa97d0b3c255880.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/1b02c3a9163b50172c6634f0d6d2d1a00c9709ec3d1670aa830a425237a9407d.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/1f2127e12d3d09a4a59ffba419b318a63d9173929978062c740035118574867c.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/1ff29ac228e388d53a944d780c1bccbc092fea2ee30bc65a83e31ca360eca602.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/221876f3a495f50058b99fee151d0ac0f9803cf985165ace278861036285f5ae.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/3796c882699e88c0989ad06a3f84f6d7daeac9eec42e8b202c27b4f1e1f1953a.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/3d1ff17c608242f541f9cf9d9470213f29c0e2a14c43dada84d4317fd5f550be.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/46c38cfccb68c70d571509b0e7f88270f840fad036fabae09aa8b3005df6e6f6.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/53669789ecd68fc714b7e9290d1a99c27f27af8e0724205646f0248116d796ec.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/53be70fab8e737eb9444e6fe130c1dd09320cf10b9a7e62b5fee30883f92443f.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/54fcf089278ab8a6c66ac1b751080dd5be01c303492b4b445faf2b9b2fce36e5.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/553c8bade16fdaa8b66cc5b0014988b3dc8837ff96a6fb3d40d6ab04507e2a23.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/58b970e40da23dd6e4b91283d040f74f4651b1841b82032642d5523cd9ff2e2d.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/602505d39116e706e629c185bf246bbd95e4d3514c44c2a6f7609cdbc21b1192.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/68c8d6fcfae19e221914e08ecea4377b7c5a1c58bf3163b6fcc20f2ac31e9869.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/6b9d0564bd8cead40750bd7197d06872150a8a773c1d9a2e9f54c0c44442b6df.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/6db055fc8e37eedd9bc08407ea532a6f685c4ff2db01a66dffa9cb5128f5af3e.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/6ecb97c7034f10065a0685f5ab94b908bd284d35bdfe02922af9f6c6b55556d9.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/83526fbfb389998cda8240874a0a169cafafc3a5bdb50246b1f2347d15274602.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/8cfdb4e5082fdd6ab095eb29f50310c6d80278d9095af9ef17df36cbbae1ec4d.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/8f342b9c27a829a6bfd3eba8bbfe520f7260d19f8a6277252bca652f37661b98.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/8fdae32b1942160eb71bf4292d027fac18cf0a26441c5229fb0ead2e6d3d27b7.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/9f3e302dcf0abb9e22d4a711ad97d7209f5c60a1fbe2a454f56508f97f503a1a.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/a268b9837601949f52b00e7b59b8cf5cea1389fd5786d5a0ef6b769671c024a6.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/a26e280ef0a2819f7cd1ce97e2084ba882d259cb74b991a4ad06b40d419c6756.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/ad009cfac5a9b965aa48379100c972a3cb3b41d3e03d42daae815f2ea60abef0.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/c1cd558a8556bb9f33c347c794a99e9059844b2742845856b81cb83bf6a320f7.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/cdd91daddebbfe4bacb4cc0b4321e212760635314c70c8dce12d6d5d820e49b4.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/e0d738ba64cc3691bc53afb6039a01a972491739164d4520e36f031dcc5d2f1d.json
 create mode 100644 data/transactions/mvc/2026-W50/202108/ec2eaf056b9f38190d68ed5b6d4dc0564a5ca0ca3e0d32e6f4a95c40cfdccfbe.json
 create mode 100644 data/transactions/mvc/2026-W50/202109/12163f5768177ec2fc2f9b884a29a289a3f66f30ecf06211d235486055377fa6.json
 create mode 100644 data/transactions/mvc/2026-W50/202109/1d5f84358d8086fdd75bb9655f5ad4e1b9473eaac63abbe1e266c37c243af6f6.json
 create mode 100644 data/transactions/mvc/2026-W50/202109/2cb015ef4c7858abc2f5ba1627b35a998e3ede2ca5ac1d37b6a19b47a5d1a348.json
 create mode 100644 data/transactions/mvc/2026-W50/202109/2e0fb23f121c4ce9d2a8555446e1f5c1d91821e8d85d6fb7b1c0f3de1b14b1c2.json
 create mode 100644 data/transactions/mvc/2026-W50/202109/3a22f275d8b2b144e8a39c50551cf76d6ead9146449a545ec5d28d75d434bc06.json
 create mode 100644 data/transactions/mvc/2026-W50/202109/42bf40386e7c8a5aa43f21f7e85f3a21028705cb8992f2597866bd53e2866e8d.json
 create mode 100644 data/transactions/mvc/2026-W50/202109/42d6c827e4564bc94c830662bdcd63c7ea6066b1eff1e7ce0a0cd70e2cc1ae84.json
 create mode 100644 data/transactions/mvc/2026-W50/202109/67fec941e227d923828f7b707da01603116e37466a8655955901eb7c6e597e76.json
 create mode 100644 data/transactions/mvc/2026-W50/202109/a5d754a6d18ced3068140a49113fbe1eddff7033ac11f85af4b12642045927bf.json
 create mode 100644 data/transactions/mvc/2026-W50/202109/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202109/c8319e5e585949d60f833ac77daa4d8a5705c6c9159b036b44bc7d2db4ac50f9.json
 create mode 100644 data/transactions/mvc/2026-W50/202109/f177163859023bb6125cacbf127b4edffc86704c251e9cc895f14bb586df7db5.json
 create mode 100644 data/transactions/mvc/2026-W50/202110/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/013e9b5356ac7f0b23c7b77cd5dfdc0dc1528e31ed627f29de7ecba0f7ef96e3.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/302eb2a531f301e3e9b081aa464723c0def71371df2e0711b5d8ae21835d303b.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/404625da5c7d6d0ca42fb9a29da2a98ab52687ebaf5f177fdcda0d4495b7dc69.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/44b0a2b8bedc601832fa10e8499efc4f94170a30506820101ab5b2f758cf193a.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/53e9ec42cb9fa3ef6a84bbc92f73d457554e134e619c420e91ee71592eb7a8a7.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/55484f13f4934b1a4c454b747ae13c115e3b2ca55b0fa9fc60564539b77cad30.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/6cf4b5642356cc144427202e23e2c2e28e7f3cdc1245d06bed28ebd129a75e1e.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/910c93bf07a0afe71e9d705373cb52dd9da6b9f1a72b54e9858522937484a3fa.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/a513a44c6fabccebe07bee8757412455aa1e0052daeb13092c92dec7cf7eeac2.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/a69533b41913b5f68a27c2bf4a5a8bb07fffec1428825a3cbe16698d56297d75.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/b3deef7c8666e4c1a4ae0297408965747e5f80161024c9c506350f79e3f66a25.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/b818cf938aa37eece123b967d670fc397a8e1f61fb390c7ce3ac8e782186d128.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/cdbb988407ab8916744a5d67347bc40905354120c6f60bbaee2851ff72c8451f.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/e23654c937605aa994e4816b6c817761d4c02a5ee014d2e222935f277496bc84.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/f374444745d0ba4d003579276fcaf5c5b9bb74d6c0ddb37a924d679abae7c54e.json
 create mode 100644 data/transactions/mvc/2026-W50/202111/f6376001ff77ff7a84ff04108d994f7b1dce9d5a39614204976496a36c3f92a3.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/0a8c2b18da0919a3f4e327d5e984edff5a2a5f5996685c1718c5bc5599c0057d.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/0c0834c07c71e9fa9e535a691d83257e628eaf5f3b0d3f8d9809f9e7853776a1.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/10cb4ea21618b7449e0446732f27df02da383ddac4dc44797edeeaf86ce333e6.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/1486bb857a41e845848c11d445926bbacfea37946d82b8400c084a2a809d0f83.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/1f6fb3c1e82b7ab1178278a5da457689a7cde2952f2950f52073f8d50057dc53.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/2785a0e230e9fd43c79934b6bc97c20f27afe9c252c4a0551a0efb5ac88cd2a4.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/51f1e6b9c38c90e53d50944ec30b87bc01e0fbcc6885c06c160fa1a0384ad6c3.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/5a45708f99758b9c67e6ac7f07271477599c0c1ace0348a1b47d941eaeff5e7c.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/63ee86bcb993a248c3c2348133ab968e18a60f0d4f6182ce7f0d7b22cabb76bd.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/844f0f108864205a7de63888813cad73c65039094674b31a49371ba256d0a677.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/850de754a38397e1aa274b00899c8f28ca45fba70eca9d406db721892639f381.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/96c3316891229716ab5379c2ec9a91b68b335eeaac910751ed340dbfcffa65ca.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/9fcd8059230c621755f3e981071418d21b4b978d7e5f8eff0fdda86f88ce3ed3.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/a0fcfa800aef3024cc905755a4b116e615f03ca45d211e58e9aed9cf0fd86e5d.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/b1539f93d792d0d053c6a4d3b7ffc0fdd4223cf032725aa09b5035a58edd74c3.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/f147376464c80d14c96975fefba59e7428ef62aee01c342cf10a9ff31bd9c9ed.json
 create mode 100644 data/transactions/mvc/2026-W50/202112/f259756435e1a78d3a117b40c947d9f05ca66619219e7fa7fbba3ea48e76fb4c.json
 create mode 100644 data/transactions/mvc/2026-W50/202113/476f6ea2a80bcc7693fde69e7c8b9e08917791b71dd7a9b0dc57b7137ff61ec5.json
 create mode 100644 data/transactions/mvc/2026-W50/202113/56826461e6c968b69720029b553d4a11d429421c2f4faf4c5d840d64d6fd8009.json
 create mode 100644 data/transactions/mvc/2026-W50/202113/87b9cfbafcfeefb88103c332d9dc787fafb2b940992d76d47eefecfeb88c41bf.json
 create mode 100644 data/transactions/mvc/2026-W50/202113/9033d791b974bf0feba3b56787c7fc89e012922c32bbc2c9051155c3789a680e.json
 create mode 100644 data/transactions/mvc/2026-W50/202113/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202113/e272878417c1c1215471959fbe722290b1a4b74d3de850dca7ecd4ff81bf4bca.json
 create mode 100644 data/transactions/mvc/2026-W50/202114/0204a66115eef859d4d43c801bca1531b59c8ff7447169874368a94870c18656.json
 create mode 100644 data/transactions/mvc/2026-W50/202114/0c2823c4fc9e147a171969258782a8acdfde785fb108ff382444ca188066de0e.json
 create mode 100644 data/transactions/mvc/2026-W50/202114/0c566fa61c72b9f6c32b5b7b25c74cb9ee0b81e762ec235c1ea71a64b3472c0e.json
 create mode 100644 data/transactions/mvc/2026-W50/202114/5ea9b777ad282942bf1cb43dec02987140b394190c5af0afb2c8867e86a1d725.json
 create mode 100644 data/transactions/mvc/2026-W50/202114/668433a262c6e767b4e6bd04dd497bb02323818796d4e101f1873bced5c4a046.json
 create mode 100644 data/transactions/mvc/2026-W50/202114/96a2e8c3f082acc433ecd60969046c2b08e0336fa8bd6cee9340b55fa2741340.json
 create mode 100644 data/transactions/mvc/2026-W50/202114/a951284bf7b85f39884d639782f6e2c3e438b6d0c5b84ec9cc251753ca0172ea.json
 create mode 100644 data/transactions/mvc/2026-W50/202114/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202114/ce3a9403b2801434e68e53f702024b12ecfe2fa9ef9a1a47dff662852b33149e.json
 create mode 100644 data/transactions/mvc/2026-W50/202114/d47dc1535ec14431408235cc954791db885cc755da2817ce37777d3a955aa430.json
 create mode 100644 data/transactions/mvc/2026-W50/202114/ee24c80974a984c137bfed00eff498df05280322b026d39d982960b7c336d982.json
 create mode 100644 data/transactions/mvc/2026-W50/202114/f34fd61562dd6a313077a054bc36c628f6e55d5597c5043ed96b66551d36530f.json
 create mode 100644 data/transactions/mvc/2026-W50/202114/f5edc15af7889303e2f8c1d700f3c6bd9703cd683bb8dad223e2bdb3c07434ad.json
 create mode 100644 data/transactions/mvc/2026-W50/202114/fafe72149f3e5113f14f95f371080c561452ae6ba65e4e815ede9957b3362149.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/00ff0f0d67d6e1ff5e6fa53c3e1937a6927f77c2795c139715220388eaae2393.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/061bb83c07e88f1bf75acaf874950418fd7698a8ad95bdb69ec0c6546099fc57.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/06a3b65c123b7deac51e4fc96a715faca0fc93c6186be8c113e5fb86b6cd0ce3.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/07657bcbfc76a3f5f2970892f4ed46d338169a2d4738aa90cfe2f89d865690e9.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/09077b36948444d892ccc6fac3c1f75b66b18abc36428bed0592c39b592eed16.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/0a99edf870a4aac613788449cea92fc59d4e78436141be87a75161862334ce53.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/0ad24b7dda4cc6a4167ba4ac4f2fc61df4c09a166e6df604af97868de2552980.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/0b6381afecaa6bdc30a7fb344a443320e64a2a9c6d64b641ff1a2b3ae3845281.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/0c860c0647e91ba096f68b3ad85561a53bdd00ce131775a1aaf5cdbee0b3fc0a.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/0f4d03d262ec1c47b2693f3dcab08bb707e5461e58c074d4dccc15d59dce76a8.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/129e25c8dc0ce94378259e3e622028292de6a3d42b11cda1dd5ca7d662e16d4b.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/12aefa01e198854426c0bd9aa6b7287196c400507ab8546ad4edd5df044ab485.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/173373dedcf90eab97bb51e012573a0ee99933bbdff489a7995f9957c0e68520.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/19f465e3e92368f328dc38974f7b0617c2fdd2dd998195bf258a8715fe882075.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/1e663ec96581a88cc92c0b7b4914e8ddccef65a545b663c9d9f51fecc9aaeda3.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/1fd0fb85f6776d6e083fcd76fd3e2b7a74ca4910b5138eb946f3fd7cc95a54b3.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/2073f72b45c141b9ff3e76518c8281202d043514d5d2872ba6dfeece195ddb75.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/2358faa4d65aeb355e9f73bea264dba48da5f3aa8520077c712fd309ee559bdb.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/2427a37ae0f7c3b1d971843ebc6ed02b6ccdd00bd4979a372fa9a022fa4dd237.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/248b0e1d3e4faeda4629068ff2ea1f1b559ac10305556aa16ce335064504f49e.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/24a5e9ac0aaa073387c318cbd9f9c661083ac7f8a32ee2308f0b09b80a7929e1.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/292dddd230890578427ba9340d2022534272e47eda67213d415d9fcb026c193a.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/2a2e377e2deeab026d6643973329f16e783cbf2cb0c2dea9c209571add38bc52.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/2d3788665ea4d42c85bcc3ea1ec712db94a9d453856edc4d8e486437432c0063.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/2d882a8d42e9b9086316136598f718ad642677114676d9579bbbfcc7e4370384.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/2e7ea0adb86aa4c15059e53011f2ce7cc9d0a65e304bc67c1089ab929bca543a.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/2f284aaf08e3e20cc4d5665d7ef587f26c23e573802679aefca5dff1efc906b8.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/3410510eea5c2dd2ff025f16fc0c5b32c1ab1acee6bd030c5996ff8b3bdb1b35.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/3676c10c21bb3c7e8ac22e4e6312e19d9609be49753c0431fa8c434debb0df3e.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/379ca34a99cb3c880fc7003b70f83252a49ee06e2901c8eb9fb4ade698dd313e.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/37d777100a263fe306b43b74304cd8d4707b411e67c41faf55aadec58f06e82a.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/3836754094cda628ae0018f24610ed972b7f4cb486206cdca2370fba9edb3cc5.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/3960405b0079975394e484a29560ce21e0142cfd573e70c91753accd1f808adb.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/3a260f0f5f7b3ac0d11582d6287d2c4aba29e40477cffae9adf43b48a969a788.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/3b33cf9747292a35043d4d01025c257c34901eba0e7e4174a2e39624446d4cfa.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/3c0f760736fe24f736198f6844d7bd1e069653b0d78601d75ec2ddf0bf29edf8.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/3dd708f3724793fd468af216d696dd3ac2c959507ff0eb456d723368ca15782a.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/3fe3b1b835386ba928d7270cd619758643b7396c15e3cf00fd037c46c787a862.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/4083a3c18ab490213d49f955ccbf462d2093fef90144953fa059191b6f94ec35.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/41c8a105b04784225141dfa6dacef6a88b7b642c440a0defd7d6c3b04f3aace7.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/429828541bfc82e3fc6036ff60a2d9066178abc0132723364f732b33963036e2.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/43b06cc759c46fc11ada7cbbcb49457383d04683613d0bfa3d20c60e9f630293.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/44bda4e15ed22384079f35830012bccb25764fc2be15a7784d041941733d8ba0.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/450e75568862acec40ea25fadaf5d8f7ed6f51c302988bd283f2aeb79e46d4cd.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/46f6fd32b5b8c34fd71654666941d851cc89660983b99dacab641262b3527848.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/477826daf1dca0844faaa4b512b0eaeca4f37a0200b00491b5d6c08683224817.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/498d7df06562bf2c1a56609dfcc1d9da3b4955d7cb36ec16c17093f5e8c571ba.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/5237e69bbf3bd58dadcdcb6f36d0e3a1154964ecea3fc720cb357a32e7da4fc9.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/5297f18d63b43a431364952cd4421304deab53fb616fc53eb523265d5223d9be.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/534e6ec9c494535d7f59207b021385bd4ae21a43a22efc3eb1e8144ef2b883c5.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/5486660912172c781065390f685ae0edae41cec2c6f8b0b266114aa50269e16c.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/559f86f15f4279cab066a4a5bd4d3711dbd6f4c7334a98478f22f7cc5a0ddd59.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/572aae57113ff0739fb6af9787185992423987a8c932688e18667565c754a933.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/5892512fdac531530d2b3df686d6104857b5f977b13ffe3e78e5a2c3e3f2edf1.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/5e4ce11a1b446d8e0f1549ccaea4c8a089a3ccf67bc6b3b63da4d4bfa88cd50e.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/5ec12aff11618428841645919a5ed56745c3c0fc5f6e8710befb9b1c3031d14a.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/60d84f6280863bd5c82adf54f2b3bbde3950d3a3c9577a905cb137e39424ba8c.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/61f782c9a51c4c64d15bea57c3c032a23a1077d6caa88849042711662159504a.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/62ba3b234e23c59a92c435db82b2fc838d284ae3d71b8a0fcdb50e7fd0a24f95.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/63cf3743ed605a8aa696de1e913114c14bbb811ed64daeccafe22228782d1aa1.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/664fe34b62f32a3ab0b7600949608721535f569cd461c4cda67ae9b72d5c954c.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/679563297910b2aa08879d39866ff878dbeb8a8d5ee4e3a87bee445f8aadbae4.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/6c657d87ba6d5d422dc8a27ef8c6d0170ff9795131d084e1553134848df7ede5.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/6e263c0a4ad47c5db01d0d5bc683034bcd98c939d8a00a87113d4ce68095d7fd.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/70c175af81510fcc839b1e04592f8f3bf689a0c6cb00ef56141f296cf582f765.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/711268de96d0a13dd9757a3fc0a0832c706daf6f359b0f8dedf78fc5d5dd394a.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/719f07b5af2b4e65ec649a39789a8d518841c50aeb27990a2e2ae2ba7dc52295.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/729cd1544f05ec19d382505c968c1c0f5e73cbaeb7990a56424ccecb1a35c78a.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/72b6fd9b3ae9958970f00c8e4a6503568d20037f214c453b8794e61913c71d00.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/73bf451ddf91936ee1ef003ed8457a4cd0fda06ceadfec908619ffd2d9bdab6b.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/759f07436cc64c573c40cc5b8b80b3cf0258141d1571e86159f0983859a79b78.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/75b329940866da91da7a275c3909b8c2e2b828e8703262d18b568bdb9dfe6efd.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/75d1b10e47f18f688fc585a83a6c4c321d324109fd4773483f3692b7de336fea.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/7663c23098c950be2ff3cbc264ced5300b16a495f542bdc4ae783e17b74b3b12.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/77097170f6aa1c8bee7b743621dc40fb0063c2e82f448bc76b13177e8ea83b42.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/78028812ad4b47d197cc64f6fc5e6030cab044849842d6ebc13a97e89a3ecc39.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/7a3783615abcc5fcd17d2e2def78a59b4d07466e91f68dd85284961623a7f131.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/7bb0a7289adc14dd0fe8d0289ce92678398774da7770f483dbf984ec79abdea9.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/7e0cef4bce1702b1c415f50093459ce677cc5d356b72bd88a79a59c42b11ae6a.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/7f46624c1be02d6694930c1707ab2663c625287da2d8421f6879806e961cb526.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/82a4667e080cfb9473cb9b435c41d459abe9fa1ecdb7a0a74d34d7d18bd55f78.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/84297a3b9fc31e578e0b187afc499c7820074a3ea7e78b543723fd1f67116cf8.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/84de944a9c470ee74339a6d62b105076098e16efa954a1bc2bfb6d797580a60e.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/89b94519ca10c9624de9ac17a4513511d717bbd9fe59da04e97ee14222c13be0.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/8ae4547c1117ec4ce3a33644846ac0822b6c30d04992e5db099c6997ced5b926.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/8c781c8e73697a38c5c9d54a33ea6d7427c9ed00f52d0f6aba2303d4b89a41ea.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/8e2f99e1a540a50eca622b2f0eb0a106df2282e0cfe187ff84ad3df8b3c8e386.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/920158f058e19a9d26387376d41d289098ab392bdc2092c1dbd76ff4e69f3df8.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/9318fb253dfa00ae2c2e27da72c11bee0e3cc2957df379807a9707407eb1f755.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/94ae57cf507d36d59a60fcf90f522165b56f98a80607319ae33d805df4a5f98e.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/9792432fa18670da4efbe4732d09471880cdedd9119f9f5d2bdf13d9d733d372.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/986e44ca593b373621900eeea6d2d433aa365056085fa3fa6e5dea81354981ce.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/994af8b984b4e746de94aafb96d71ff428ab2c92112a93e9817ee2ab213e4952.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/9a0b48700e24a2527159c9e1376b144dbacf4bfc1c67db954febd4b7747c077a.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/9ccc4a792a4f9d5edb2ff3007ebc66972748fde1fcc2c8d7e80d8087af34b155.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/a1fc213f6e009ca0e60959bb9ea4e2cee4baebb85b7ffa20401a1cd11b39b592.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/a4afdd4e95fe32aeb995c1bc968bc6a6e1437b612b8a1cf9aa21a3c8733dc3a2.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/a4cd478b3e5e4f7d192a406949a0c97a00307e037d8f2f7de9569c356680fc7f.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/a8a200af4dd8c92fb6726f5634104d1329123e2aff3b7249f13e3909701ae47e.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/a9dca5a5b91acaed734ce8b917b2be3b21bab66cb3162e444b0870f434c42a8c.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/abaff1269e74ae46fb06d8e9e7b456c6f96d5f08aaf30fcb0c8f091aea080d50.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/abcbdfc617156d392c77c26e9a0098b84028a21eae16181dd542e0396b44ef75.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/ae495bc0e9782bf75bba3be567a83e60c90d94d9ca2d8fecc463794154db537e.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/aef656555c4423c7e35d35e4bd1a53044559e36619118a5027b542d0323f3a2c.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/b204a71ae7a094961450a254942c5c6aa00ea77a9a27ffb1f9e63573f75ded18.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/b3f465e948a7d376747f3b5b7ce411b040fa94d3a2f1254799f15b4443d21492.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/b41cb62af0197a0d00322f4d9871c622724ea1b0dc14061a8fbb3a92f3e01f85.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/b4537dc6a25728554a5b20595ef16880d22bd61af68e35a37dcdaadb340e0860.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/b4bb7e0ebac2497935dce4ca8fc64514a23845cb839e164f5aeb452796920a11.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/b691af14f233696a1c1b4711e452942a3fd10b6a998cc5fe37c2da027abe77d7.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/b8c38dc5b6a22843e599f2400ef6280e65ec26d59f595422d1f16c0d80cd67d4.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/b96d0b1f3a781567ce7fdba43d3d8bb52431c5cb83ecef06d5987130df30dcb4.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/ba2bcb24fe199e4f877cb8b0621231fbd892f6b5dd967528f04de68ccf9f54f0.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/c00b3b3c93bffc270288fc53e4905195661c04cce50df9d558a05cbbf85eb649.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/c048468de9e2e456701f57dccbfa44e01cc42dc215b9489b07b79fc067ed96c8.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/c0b334431b33556fa504b4de59a1d06dfdb66ec78a321a4686de34c114391036.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/c3b778b46205799a6157ba6c3ac680c767b8c464d04d8f71b8ad39132ba8c71a.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/c776cef9a0f58507a18f8c7d3eab3be55fca0e906876d76b78f4b1fe3c87f23e.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/c8cddd5f2302fb557fa5b1bc48937a98f9ff288080e33f1d60e66ee05a40e704.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/cde4976b2e242481dff16af0672a9204d485fede4995853acfeafc5735910b64.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/ce84f80b16e24797a7b2d96ca2eacaa775b04cd394c61c146f6292e8357530f1.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/cee074ffa4476f8c14256726a609beab0a25ac3ce395e98ab1012567f9c7b6da.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/ceec208b966aa31b2350563bb2c9f702937ada8eb2e90bb3b29ec1a98b532644.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/cf21286c40f15ffa5ecb90ff9967d79c0733c4c64c7c481f512c610febe127e5.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/d1b1d170557b66adaa18c9870ffb4bb30fce9f57fc43a8936c39c257f305ff2a.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/d1f92aa195f7561ffc8fd67fc763501a0ee96f73453acda25f422e8e9d704f21.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/d2f8cba6169156c8266e128610b1998c5224098f7150912a50a0e9e3687c9333.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/d3d4c8101e84c621ed20feadcc20f40c911df4fa6ddf4f5f6a5da006e4ea5473.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/d4b42493ecfa40591d2472b017f56da53f6cbb8ccc7846df253dab9ef7d06269.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/d698d97d5b11e50953a888a34085af96097f680ffab021b1c34282c3fde1172d.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/d81ebbd3cd7aa2798145760b2a5c61880dd9be2812d7251c7ebec2e34b81ab94.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/da36a4a862debcd7d8b35bad4d20e45e44db0b4bfdd5b4dfcff042efc8b1f4c9.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/e1c4a7dab68bf331b64f6932e4f7cc92ddef49a160d0d1bb8d476adcdc4410b1.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/e5f8ac6b10134520b19e9fa74a9574d98abf6df201ad8c860b5fcb73ad551ac4.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/e8bf733dcc88a00e6c1fa7520f1c60b04657ee2977993a6b6c204e24483d7a7d.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/ecfd3d4af6713fd729f99d0b0a549ed2e44069be93d8754dd91f322fb71cf0e8.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/f0953dc00e19c86dc31f888880e6a854623950a5ce519b729355b98ca70eca69.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/f27cdfa003b9a55a3ff97ab9069009562ba445e4e341e015226e483abc9e8aef.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/f5db2d1aaf80a18b5e101a463e0e1d92c168fc4b2194a66ac326de8fa26ed4f1.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/f73fab81de6bead02e8923d68f863bfc191ce0e2bfaa566301607a806d2663f6.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/fc7504a0d3f0ddd6ee912b83deac2fed3402680008690d675bba2ee656c49c1a.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/fd328ed47d09f68a8bb4986010f50c5a919978cbe8dd692f2af0f440a6794b22.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/fd45b722d9f1546d1bd55373d0b42abf4791c5c14c1cf7606bc916b6bc7d3152.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/fe98e002d9a8ad5967f49292a1be47e6ac753ddf9906153af8d3439a8282e334.json
 create mode 100644 data/transactions/mvc/2026-W50/202115/fec71d8fde24c5224335b56a60f693f0d16883698a5d3565479e1fadd72d6001.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/028741ed670dfe01b70b205737bfc393ccc90cde577543491d54f9b5cd241ffc.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/04c9ed3b6602345b14212448b70c89351e98c19e622d2227386810fa359a6435.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/11451f825d87f078d931adaa44fd30158377ea7522068cecf9df45fa0106098c.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/2609a859cfd1d9f6a1ae619ee5ba963080bcb277321bf3c2857ad3345ef8b8c3.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/2b7f83ec5ddab3b608799d157b1197f4a64de73dea9d3ed8a8af19795bd424ce.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/3cf48f6655e28bc698e691853c9d3643f76702b7cca5724cd873c6db44a26d1c.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/40bd1671a15d1e6e1acc83606c71849bdd3d2be179c3460b51646b8269acc022.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/4a1a26b66c6760498740fc47fbc41307174fdc4b82f013496bd136d5b2dd90b8.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/4b927bff83b4c11f1e3dde5581b183a271f77ff90987715e822a0312c63ece33.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/65337e69f7f0a6e49256ed463e0ba2e170cbc94225893b8941281491122d35cc.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/6d0deee1e81fb40ec194aa3a705ec62ad13a86ab95cd4685154432fda5965e07.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/6ffbc013d976eb96d546f92b17e89d61bb42f41574bcae7415cf6d0bd5cf8f4d.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/765c8270953dafde79f102fcaa953ba43d8b221b836c968c4a2c036351716da2.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/8e3e66aa87d1666237b1799aa10965d03ede96eee0033635205b814d4e1e312f.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/9e579ccb648f3b3aa295e3bf3f04d0d184740579b3e81da1b8a93932a84783e9.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/b9ac714c2c0143309792247e9551e2e897172bbcc9bd0687733dca7d34895df9.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/bb00815ac33bef91eca4a84545bb49da2e6e963be6b13a90658981d158ccd869.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/c2338f784ca434380920ca5ee4c00a0f02a1f447a3b24a3949941511a87a4374.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/cb08dc083202c0ef9e840098fa3a906e4b185d47e0787d829fe1d75845e3ff7e.json
 create mode 100644 data/transactions/mvc/2026-W50/202116/fe92c872844d95a84dec89db984b0a9557e2ebf9a82ef986397bb35befcea33f.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/061692aa74ba639d05cbaeabf66b6fa14d25d95b3f67d4072738abe219dcc2e7.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/1ceca14745a4a4a74136f8a6db42954e28b066700ee2475ddbbd78732e962e1c.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/1e524e0daad76c129e63ea7385e4748d33b31f81b811411716d9172755ee1eab.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/214f7cb53432905a40e47734b929d729fc68ec2abeba7cf213d7dd7ab52958b0.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/32445a9d9b2ba3eafa04bb70056a6d2891a515c996645120ca42dcc2d4f611fd.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/3ae979d2eaac39434222b4802e873588ce534e965e37481bd4988e7d1345f11e.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/3dee3fcce341c4cf303793f37e2c0adf5dfd0e69a25f8faf6639b316fb813149.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/3e0f60903895a3bb125d7e257f50b8b66186e987e86d25d2e791db263d97c04a.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/4211273232a8fcbd2de573f8e52753bd3114372b2747db3159cf75d99c93cfb4.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/4f3397430002abcd8af6d7c3362b1cfd2d581768eddeb5401727860e7a7b5ef7.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/77e6acf449f6c5cab91b627f86417c0ea19ec07d1f0c134411ddefccb40c811e.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/7fcf0e8c81acc03d4418ca9916015c6da6ab31a3c185d3a5f113cd943628c3ee.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/887366d8381f6a72a27bf0be75301b1c40a39ee9984042a35d98de64093c48e0.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/9ed15226e198ae67abaa4da4e5f82885e43ee2860de1059e9f57a496ab1bb798.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/a28813c91048636fa1b7f10baf554d97e28f93a5b9453683ea5d3da77dcbbbe4.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/a7c4be7b7f1ed60e07b7a723c9d2ee554957582029853b82b471bb77ae6a8e78.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/a84e693fae481b25eb1f8f2eb88effd6d07ae91d4d259ed8bda9996c5c3fc78e.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/af4f9d6b1ef84100e62ef3158ced66e20cb7c460a0b41dc88bc66538e0934968.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/af7a3b61ca19d9c33d7b188a6bb26a43135c8893a34ec249568bdb0bcbf2162b.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/b6721bb8d648db26d277eb16067b3b7946c7dd9385db29bde93f13e4e42b8026.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/b6ae56483fe23a2324bca34123dfe9695c55e81db3a8e33710f2c76fa89aad51.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/block.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/c2d86d9a3b383527a0b3404134b9c8c380eaf6e8682a7e5f04c4a48ddf4ca231.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/c332c1556735d6ef3b3978edb9b9768e8d80668239d6ab036ebbc03d8f36225c.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/d515ac0b1acff68d14cc0737cc44ea5e38776122612c447112a515f39a0cc3b0.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/d65ee5dd4b14e67214f44e39ea4f9f0a4cf48ff4b888dd06e308b44cb106743d.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/dc0cbd4d8d406b88f1021d5ae62168b0f350eb49cf706aa79af915bd17b3627f.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/e451f12816788f0855d3853a50b83124db326918aed3f0120f2c198d3aa30e49.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/f17c4276943121146882f05f674130b28b27210c9500a9d9cc2678b66f392230.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/f7adef7294e62c90c01209c44a7bfe9345512c7735a70127874671e6fce2c408.json
 create mode 100644 data/transactions/mvc/2026-W50/202118/fac53c2332efadd495ba94d8a85d6160dc814dce3abd5441ddc3a885adb87b1b.json
 create mode 100644 docs/chisel.metaid.js
MVC archive audit: 61 receipts, 1516 selected records
{
  "version": 1,
  "title": "Chisel 2026 archive",
  "defaultIndex": "index/portal.index.json",
  "records": 2081,
  "remoteBaseUrls": []
}
{
  "nextHeight": 202098,
  "lastCompleteHeight": 202099,
  "lastBlockHash": "0000000000000024b9cb90c3de601117fe2924b7a4dfd0a70dde919f9fcedd25",
  "lastExaminedHeight": 202099
}
180M	data/transactions/mvc
20M	data/assets/mvc
Filesystem      Size  Used Avail Use% Mounted on
/dev/sda        199G  127G   62G  68% /mnt/volume_sfo3_03
[?2004hjohn@rigler:~/mnt/chisel_2026$ [Kjohn@rigler:~/mnt/chisel_2026$ [Kjohn@rigler:~/mnt/chisel_2026$ [7mpython3 - <<'PY'[27m
[7mimport json[27m
[7mfrom collections import Counter[27m

[7mwith open("data/index/portal.index.json") as f:[27m
[7m    data = json.load(f)[27m

[7mrows = data if isinstance(data, list) else data["transactions"][27m

[7mprint("Primary catalog:", len(rows))[27m
[7mprint("Currencies:", dict(Counter(r.get("coin") for r in rows)))[27m

[7mwith open("data/weekly.manifest.json") as f:[27m
[7m    weekly = json.load(f)[27m

[7mprint("Weekly catalog:", weekly["records"])[27m
[7mPY[27m[A[A[A[A[A[A[A[A[A[A[A[A[A[A[A[A[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[Cpython3 - <<'PY'
import json
from collections import Counter

with open("data/index/portal.index.json") as f:
    data = json.load(f)

rows = data if isinstance(data, list) else data["transactions"]

print("Primary catalog:", len(rows))
print("Currencies:", dict(Counter(r.get("coin") for r in rows)))

with open("data/weekly.manifest.json") as f:
    weekly = json.load(f)

print("Weekly catalog:", weekly["records"])
PY
[?2004lPrimary catalog: 2081
Currencies: {'bsv': 2, 'mvc': 2079}
Weekly catalog: 1759
[?2004hjohn@rigler:~/mnt/chisel_2026$ exit
[?2004lexit

Script done on 2026-12-11 01:40:40+00:00 [COMMAND_EXIT_CODE="0"]
