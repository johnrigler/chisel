Script started on 2026-12-12 06:05:56+00:00 [COMMAND="bash /mnt/volume_sfo3_03/chisel/debug/mvc-local.sh _loop" <not executed on terminal>]
MVC worker started: 2026-12-12T06:05:56+00:00
Archive: /mnt/volume_sfo3_03/chisel_2026
MVC scan slice: 2026-12-12T06:05:56+00:00
Traceback (most recent call last):
  File "/mnt/volume_sfo3_03/chisel_2026/run_mvc_local.py", line 82, in <module>
    main()
  File "/mnt/volume_sfo3_03/chisel_2026/run_mvc_local.py", line 56, in main
    sync(root)
  File "/mnt/volume_sfo3_03/chisel_2026/run_mvc_local.py", line 34, in sync
    raise ValueError("Archive checkout must be clean; review local changes")
ValueError: Archive checkout must be clean; review local changes
Worker exit: 2026-12-12T06:05:57+00:00

Script done on 2026-12-12 06:05:57+00:00 [COMMAND_EXIT_CODE="1"]
