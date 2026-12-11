Script started on 2026-12-11 02:46:22+00:00 [TERM="xterm-256color" TTY="/dev/pts/1" COLUMNS="75" LINES="38"]
bash: mogwai/scripts/libTools.sh: No such file or directory
[?2004hjohn@rigler:~/chisel/debug$ [7mcd ~/mnt[27m

[7mgit -C chisel pull --ff-only[27m
[7mgit -C chisel_2026 pull --ff-only[27m

[7mcd chisel[27m

[7mpython3 tools/publish_archive.py \[27m
[7m    ../chisel_2026 \[27m
[7m    --candidate-ref "$(git rev-parse HEAD)" \[27m
[7m    --skip-render[27m[A[A[A[A[A[A[A[A[A[A[C[C[C[C[C[C[C[C[C[C[Ccd ~/mnt

git -C chisel pull --ff-only
git -C chisel_2026 pull --ff-only

cd chisel

python3 tools/publish_archive.py \
    ../chisel_2026 \
    --candidate-ref "$(git rev-parse HEAD)" \
    --skip-render
[?2004lAlready up to date.
Already up to date.
Preparing worktree (detached HEAD 8370fad)
HEAD is now at 8370fad Package relocated JS and allow dry-run archive core candidates
[32m✔ contract registry separates shared ABI, implementation and deployed Polygon address [90m(3.106139ms)[39m[39m
[32m✔ Jethro calldata retains exact Unicode and never signs or sends in the build stage [90m(2.028619ms)[39m[39m
[32m✔ Gomez registry encodes four address/uint256 pairs with exact, decimal-string amounts [90m(3.262221ms)[39m[39m
[32m✔ Gomez rejects malformed input before wallet interaction [90m(1.319577ms)[39m[39m
[32m✔ wallet connect, simulation and gas review never send a transaction [90m(5.688054ms)[39m[39m
[32m✔ Gomez wallet review simulates tell, checks code, and sends only approved calldata [90m(5.272202ms)[39m[39m
[32m✔ Gomez owner-only revert, wrong chain, missing code and stale review prevent sends [90m(2.773398ms)[39m[39m
[32m✔ wrong chain, no bytecode, and simulation failure all stop before send [90m(1.908369ms)[39m[39m
[32m✔ only exact previously reviewed calldata can be sent; a send cannot be replayed [90m(1.609578ms)[39m[39m
[32m✔ account changes, chain changes, code changes, and invalidation block stale submission [90m(2.665497ms)[39m[39m
[32m✔ an input or wallet change during asynchronous review cannot reactivate a stale send [90m(25.802732ms)[39m[39m
[32m✔ transaction receipt distinguishes pending, confirmed, and reverted execution [90m(1.044448ms)[39m[39m
[32m✔ EVM workbench includes the writer scripts and explicit review and send controls [90m(15.747328ms)[39m[39m
[32m✔ identical Polygon intent cannot be resent through a fresh writer and review [90m(2.576605ms)[39m[39m
[32m✔ ambiguous wallet outcome stays blocked on new review [90m(1.380936ms)[39m[39m
[32m✔ one canonical release value is shared by Chisel pages [90m(21.626121ms)[39m[39m
[34mℹ tests 16[39m
[34mℹ suites 0[39m
[34mℹ pass 16[39m
[34mℹ fail 0[39m
[34mℹ cancelled 0[39m
[34mℹ skipped 0[39m
[34mℹ todo 0[39m
[34mℹ duration_ms 600.161393[39m
MVC archive audit: 61 receipts, 1516 selected records

Static archive assembled: /tmp/chisel_2026-publish-g5odccqj/site
Static blocks: 303; repaired portal paths: 0; unknown: 0; invalid: 0
Directory navigation: 52,451 directories; 24,796 byte pages
Generated files: 52774 Pages shell bytes: 5140090
Dry run: no publication files installed. Repeat with --apply.
[?2004hjohn@rigler:~/mnt/chisel$ 
[?2004l[?2004hjohn@rigler:~/mnt/chisel$ [Kjohn@rigler:~/mnt/chisel$ python3 tools/publish_archive.py     ../chisel_2026     --candidate-ref "$(git rev-parse HEAD)"     --skip-render --apply
[?2004lusage: publish_archive.py [-h] [--apply] [--candidate-ref CANDIDATE_REF] [--enrich] [--skip-render] archive
publish_archive.py: error: --candidate-ref is dry-run only; pin the verified core before applying
[?2004hjohn@rigler:~/mnt/chisel$ python3 tools/publish_archive.py     ../chisel_2026     --candidate-ref "$(git rev-parse HEAD)"     --skip-render --apply[A[K
[K[A[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[Cexit
[?2004lexit

Script done on 2026-12-11 02:50:16+00:00 [COMMAND_EXIT_CODE="2"]
