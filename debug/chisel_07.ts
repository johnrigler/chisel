Script started on 2026-12-11 03:03:16+00:00 [TERM="xterm-256color" TTY="/dev/pts/4" COLUMNS="109" LINES="54"]
bash: mogwai/scripts/libTools.sh: No such file or directory
[?2004hjohn@rigler:~/debug$ [7mcd ~/mnt/chisel_2026[27m

[7mpython3 - <<'PY'[27m
[7mimport json[27m
[7mfrom pathlib import Path[27m

[7mp = Path("archive.json")[27m
[7md = json.loads(p.read_text())[27m
[7md["core"]["ref"] = "8370fada677679eb850af1556ba8d59a9d2453e7"[27m
[7md["core"]["version"] = "2.9.98"[27m
[7mp.write_text(json.dumps(d, indent=2) + "\n")[27m
[7mPY[27m

[7mgit add archive.json[27m
[7mgit commit -m "Pin verified Chisel 2.9.98 core"[27m[A[A[A[A[A[A[A[A[A[A[A[A[A[A[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[Ccd ~/mnt/chisel_2026

python3 - <<'PY'
import json
from pathlib import Path

p = Path("archive.json")
d = json.loads(p.read_text())
d["core"]["ref"] = "8370fada677679eb850af1556ba8d59a9d2453e7"
d["core"]["version"] = "2.9.98"
p.write_text(json.dumps(d, indent=2) + "\n")
PY

git add archive.json
git commit -m "Pin verified Chisel 2.9.98 core"
[?2004l[main 430485807] Pin verified Chisel 2.9.98 core
 1 file changed, 2 insertions(+), 2 deletions(-)
[?2004hjohn@rigler:~/mnt/chisel_2026$ exit
[?2004lexit

Script done on 2026-12-11 03:03:53+00:00 [COMMAND_EXIT_CODE="0"]
