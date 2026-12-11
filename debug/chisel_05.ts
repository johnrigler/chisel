Script started on 2026-12-11 01:51:04+00:00 [TERM="xterm-256color" TTY="/dev/pts/7" COLUMNS="75" LINES="38"]
bash: mogwai/scripts/libTools.sh: No such file or directory
[?2004hjohn@rigler:~/mnt/chisel/debug$ [7mcd ~/mnt[27m

[7mgit -C chisel pull --ff-only[27m
[7mgit -C chisel_2026 pull --ff-only[27m

[7mcd chisel[27m

[7mpython3 tools/publish_archive.py \[27m
[7m    ../chisel_2026 \[27m
[7m    --candidate-ref "$(git rev-parse HEAD)" \[27m
[7m    --skip-render[27m[A[A[A[A[A[A[A[A[A[A[C[C[C[C[C[C[C[C[C[C[C[C[C[C[Ccd ~/mnt

git -C chisel pull --ff-only
git -C chisel_2026 pull --ff-only

cd chisel

python3 tools/publish_archive.py \
    ../chisel_2026 \
    --candidate-ref "$(git rev-parse HEAD)" \
    --skip-render
[?2004lremote: Enumerating objects: 7, done.[K
remote: Counting objects:  14% (1/7)[Kremote: Counting objects:  28% (2/7)[Kremote: Counting objects:  42% (3/7)[Kremote: Counting objects:  57% (4/7)[Kremote: Counting objects:  71% (5/7)[Kremote: Counting objects:  85% (6/7)[Kremote: Counting objects: 100% (7/7)[Kremote: Counting objects: 100% (7/7), done.[K
remote: Compressing objects:  25% (1/4)[Kremote: Compressing objects:  50% (2/4)[Kremote: Compressing objects:  75% (3/4)[Kremote: Compressing objects: 100% (4/4)[Kremote: Compressing objects: 100% (4/4), done.[K
remote: Total 4 (delta 3), reused 0 (delta 0), pack-reused 0 (from 0)[K
Unpacking objects:  25% (1/4)Unpacking objects:  50% (2/4)Unpacking objects:  75% (3/4)Unpacking objects: 100% (4/4)Unpacking objects: 100% (4/4), 663 bytes | 221.00 KiB/s, done.
From github.com:johnrigler/chisel
   3e406c9..8370fad  main       -> origin/main
Updating 3e406c9..8370fad
Fast-forward
 tools/publish_archive.py | 13 [32m++++++++++[m[31m---[m
 1 file changed, 10 insertions(+), 3 deletions(-)
remote: Enumerating objects: 17, done.[K
remote: Counting objects:   5% (1/17)[Kremote: Counting objects:  11% (2/17)[Kremote: Counting objects:  17% (3/17)[Kremote: Counting objects:  23% (4/17)[Kremote: Counting objects:  29% (5/17)[Kremote: Counting objects:  35% (6/17)[Kremote: Counting objects:  41% (7/17)[Kremote: Counting objects:  47% (8/17)[Kremote: Counting objects:  52% (9/17)[Kremote: Counting objects:  58% (10/17)[Kremote: Counting objects:  64% (11/17)[Kremote: Counting objects:  70% (12/17)[Kremote: Counting objects:  76% (13/17)[Kremote: Counting objects:  82% (14/17)[Kremote: Counting objects:  88% (15/17)[Kremote: Counting objects:  94% (16/17)[Kremote: Counting objects: 100% (17/17)[Kremote: Counting objects: 100% (17/17), done.[K
remote: Compressing objects:  11% (1/9)[Kremote: Compressing objects:  22% (2/9)[Kremote: Compressing objects:  33% (3/9)[Kremote: Compressing objects:  44% (4/9)[Kremote: Compressing objects:  55% (5/9)[Kremote: Compressing objects:  66% (6/9)[Kremote: Compressing objects:  77% (7/9)[Kremote: Compressing objects:  88% (8/9)[Kremote: Compressing objects: 100% (9/9)[Kremote: Compressing objects: 100% (9/9), done.[K
Unpacking objects:  10% (1/10)Unpacking objects:  20% (2/10)Unpacking objects:  30% (3/10)Unpacking objects:  40% (4/10)Unpacking objects:  50% (5/10)Unpacking objects:  60% (6/10)Unpacking objects:  70% (7/10)Unpacking objects:  80% (8/10)Unpacking objects:  90% (9/10)Unpacking objects: 100% (10/10)Unpacking objects: 100% (10/10), 1.56 KiB | 177.00 KiB/s, done.
remote: Total 10 (delta 6), reused 0 (delta 0), pack-reused 0 (from 0)[K
From github.com:johnrigler/chisel_2026
   a2792110a..3039e8353  main       -> origin/main
Updating a2792110a..3039e8353
Fast-forward
 .github/workflows/mvc-ingest.yml | 22 [32m++++++++++++++++++++++[m
 build_archive.py                 | 23 [32m++++++++++++++[m[31m---------[m
 enrich_mvc.cjs                   |  2 [32m+[m[31m-[m
 render_blocks.cjs                |  4 [32m++[m[31m--[m
 4 files changed, 39 insertions(+), 12 deletions(-)
Preparing worktree (detached HEAD 8370fad)
HEAD i