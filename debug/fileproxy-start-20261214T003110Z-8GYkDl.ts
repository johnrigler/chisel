Script started on 2026-12-14 00:31:10+00:00 [COMMAND="bash /mnt/volume_sfo3_03/chisel/debug/fileproxy-start.sh --record" TERM="xterm-256color" TTY="/dev/pts/8" COLUMNS="100" LINES="50"]
FileProxy startup diagnostics: 2026-12-14T00:31:10+00:00
FileProxy revision: 61231e9b30792d155a62c784d4f9c92022e8b254
Installed FileProxy: 1.0.0
Data root: /mnt/volume_sfo3_03/chisel_data
=== Apache enabled-site route check ===
000-default-le-ssl.conf ProxyPass /fileproxy/ 127.0.0.1:47799
000-default-le-ssl.conf ProxyPassReverse /fileproxy/ 127.0.0.1:47799

=== Existing listeners ===
http://127.0.0.1:47799/ping unavailable: URLError 
WARNING: public Apache access to legacy FileProxy routes may allow unauthenticated reads/writes/deletes.
Start with the existing Chisel data directory only if Apache access is appropriately restricted.
Type START to authorize this startup (anything else skips): START
Private server console: /home/john/.local/state/chisel/fileproxy/console-OqHLaXQh.log (not uploaded)
http://127.0.0.1:47799/ping unavailable: URLError 
http://127.0.0.1:47799/ping {"ok": true, "service": "chisel-fileproxy", "version": "1.0.0", "fileProxyVersion": "1.0.0", "root": "/mnt/volume_sfo3_03/fileProxy", "data_root": "/mnt/volume_sfo3_03/chisel_data"}

=== Final endpoint verification ===
http://127.0.0.1:47799/ping {"ok": true, "service": "chisel-fileproxy", "version": "1.0.0", "fileProxyVersion": "1.0.0", "root": "/mnt/volume_sfo3_03/fileProxy", "data_root": "/mnt/volume_sfo3_03/chisel_data"}
https://rigler.org/fileproxy/ping {"ok": true, "service": "chisel-fileproxy", "version": "1.0.0", "fileProxyVersion": "1.0.0", "root": "/mnt/volume_sfo3_03/fileProxy", "data_root": "/mnt/volume_sfo3_03/chisel_data"}
Both endpoints report the expected release, code root and data root.
LISTEN   0        5          127.0.0.1:47799     0.0.0.0:*   users:(("python3",pid=2750253,fd=3))   

FileProxy startup/verification exit: 0
CHISEL DEBUG COMPLETE 2026-12-14T00:31:25+00:00

Script done on 2026-12-14 00:31:25+00:00 [COMMAND_EXIT_CODE="0"]
