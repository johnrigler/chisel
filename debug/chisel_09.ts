Script started on 2026-12-12 05:20:25+00:00 [TERM="xterm-256color" TTY="/dev/pts/9" COLUMNS="85" LINES="41"]
bash: mogwai/scripts/libTools.sh: No such file or directory
[?2004hjohn@rigler:~/chisel/debug$ [7mcd ~/mnt/chisel[27m
[7mgit pull --ff-only[27m
[7mgit -C ../chisel_2026 pull --ff-only[27m

[7mpython3 tools/test_mvc_cat.py ../chisel_2026[27m[A[A[A[Acd ~/mnt/chisel
git pull --ff-only
git -C ../chisel_2026 pull --ff-only

python3 tools/test_mvc_cat.py ../chisel_2026
[?2004lremote: Enumerating objects: 23, done.[K
remote: Counting objects:   4% (1/23)[Kremote: Counting objects:   8% (2/23)[Kremote: Counting objects:  13% (3/23)[Kremote: Counting objects:  17% (4/23)[Kremote: Counting objects:  21% (5/23)[Kremote: Counting objects:  26% (6/23)[Kremote: Counting objects:  30% (7/23)[Kremote: Counting objects:  34% (8/23)[Kremote: Counting objects:  39% (9/23)[Kremote: Counting objects:  43% (10/23)[Kremote: Counting objects:  47% (11/23)[Kremote: Counting objects:  52% (12/23)[Kremote: Counting objects:  56% (13/23)[Kremote: Counting objects:  60% (14/23)[Kremote: Counting objects:  65% (15/23)[Kremote: Counting objects:  69% (16/23)[Kremote: Counting objects:  73% (17/23)[Kremote: Counting objects:  78% (18/23)[Kremote: Counting objects:  82% (19/23)[Kremote: Counting objects:  86% (20/23)[Kremote: Counting objects:  91% (21/23)[Kremote: Counting objects:  95% (22/23)[Kremote: Counting objects: 100% (23/23)[Kremote: Counting objects: 100% (23/23), done.[K
remote: Compressing objects:   8% (1/12)[Kremote: Compressing objects:  16% (2/12)[Kremote: Compressing objects:  25% (3/12)[Kremote: Compressing objects:  33% (4/12)[Kremote: Compressing objects:  41% (5/12)[Kremote: Compressing objects:  50% (6/12)[Kremote: Compressing objects:  58% (7/12)[Kremote: Compressing objects:  66% (8/12)[Kremote: Compressing objects:  75% (9/12)[Kremote: Compressing objects:  83% (10/12)[Kremote: Compressing objects:  91% (11/12)[Kremote: Compressing objects: 100% (12/12)[Kremote: Compressing objects: 100% (12/12), done.[K
remote: Total 13 (delta 10), reused 0 (delta 0), pack-reused 0 (from 0)[K
Unpacking objects:   7% (1/13)Unpacking objects:  15% (2/13)Unpacking objects:  23% (3/13)Unpacking objects:  30% (4/13)Unpacking objects:  38% (5/13)Unpacking objects:  46% (6/13)Unpacking objects:  53% (7/13)Unpacking objects:  61% (8/13)Unpacking objects:  69% (9/13)Unpacking objects:  76% (10/13)Unpacking objects:  84% (11/13)Unpacking objects:  92% (12/13)Unpacking objects: 100% (13/13)Unpacking objects: 100% (13/13), 5.49 KiB | 216.00 KiB/s, done.
From github.com:johnrigler/chisel
   76998d1..72fecc0  main       -> origin/main
Updating 76998d1..72fecc0
Fast-forward
 .github/workflows/archive-directory.yml |  4 [32m++[m
 index.html                              |  3 [32m+[m[31m-[m
 js/chisel.portal.static-data.js         | 32 [32m+++++++++++++[m[31m-[m
 js/chisel.utxo.wire.js                  | 71 [32m+++++++++++++++++++++++++++++++[m
 tools/archive_browse.py                 | 86 [32m+++++++[m[31m-------------------------------[m
 tools/test_archive_browse.py            | 18 [32m+++++[m[31m---[m
 tools/test_mvc_cat.py                   |  6 [32m+[m[31m--[m
 7 files changed, 136 insertions(+), 84 deletions(-)
 create mode 100644 js/chisel.utxo.wire.js
remote: Enumerating objects: 9, done.[K
remote: Counting objects:  11% (1/9)[Kremote: Counting objects:  22% (2/9)[Kremote: Counting objects:  33% (3/9)[Kremote: Counting objects:  44% (4/9)[Kremote: Counting objects:  55% (5/9)[Kremote: Counting objects:  66% (6/9)[Kremote: Counting objects:  77% (7/9)[Kremote: Counting objects:  88% (8/9)[Kremote: Counting objects: 100% (9/9)[Kremote: Counting objects: 100% (9/9), done.[K
remote: Compressing objects:  25% (1/4)[Kremote: Compressing objects:  50% (2/4)[Kremote: Compressing objects:  75% (3/4)[Kremote: Compressing objects: 100% (4/4)[Kremote: Compressing objects: 100% (4/4), done.[K
remote: Total 5 (delta 3), reused 0 (delta 0), pack-reused 0 (from 0)[K
Unpacking objects:  20% (1/5)Unpacking objects:  40% (2/5)Unpacking objects:  60% (3/5)Unpacking objects:  80% (4/5)Unpacking objects: 100% (5/5)Unpacking objects: 100% (5/5), 486 bytes | 97.00 KiB/s, done.
From github.com:johnrigler/chisel_2026
   a49cf5df2..6011c2d55  main       -> origin/main
Updating a49cf5df2..6011c2d55
Fast-forward
 .github/workflows/pages.yml | 3 [32m++[m[31m-[m
 1 file changed, 2 insertions(+), 1 deletion(-)
Verified TXID: 31d2c2200e80245eabd83df9a77896369b6d0893ff1c6d5fb39b728d06a48a6b
JSON: 1,225,219 bytes; native: 204,115 bytes
Identical JPEG: 203,825 bytes
JPEG SHA-256: ae42373de096f8ce65ee601173d6b4463c2247c0ac2ca39039bf2a5c884d84e2
[?2004hjohn@rigler:~/mnt/chisel$ exit
[?2004lexit

Script done on 2026-12-12 05:20:56+00:00 [COMMAND_EXIT_CODE="0"]
