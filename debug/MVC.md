# MVC local debug worker

Linux (util-linux script, flock, setsid). Run from the Chisel checkout, with
chisel_2026 beside it:

    git pull --ff-only
    git -C ../chisel_2026 pull --ff-only
    bash debug/mvc-local.sh start
    bash debug/mvc-local.sh status
    bash debug/mvc-local.sh tail
    bash debug/mvc-local.sh stop

With Mogwai's ALP script menu:

    a.index ~/mnt/chisel/debug scripts
    a.run ~/mnt/chisel/debug mvc-local.sh start
    a.run ~/mnt/chisel/debug mvc-local.sh tail

The worker runs one bounded scan slice at a time, using the archive's normal
Git checkpoint and push. It stops on errors (including a rejected push), and
the remote scheduled workflow is unaffected. Stop is cooperative; it finishes
the current slice. Ctrl+C while following the transcript stops only tail.
Each start creates a fresh .ts transcript in
${XDG_STATE_HOME:-$HOME/.local/state}/chisel/mvc (override with CHISEL_MVC_STATE).
The lock prevents duplicate workers on this host/state directory. No logs are
automatically committed or uploaded; copy a transcript to debug/ if desired.
