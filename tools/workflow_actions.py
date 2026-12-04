#!/usr/bin/env python3
"""Audit/update known GitHub action pins in local repository workflows.

Dry run by default. No network, no push. Review new official action
metadata before extending this policy. The policy is not a version oracle.
"""
import argparse
from pathlib import Path
import re

PINS = {
  "checkout": [
    "d23441a48e516b6c34aea4fa41551a30e30af803",
    "v6"
  ],
  "setup-node": [
    "249970729cb0ef3589644e2896645e5dc5ba9c38",
    "v6"
  ],
  "configure-pages": [
    "45bfe0192ca1faeb007ade9deae92b16b8254a0d",
    "v6"
  ],
  "deploy-pages": [
    "368f82528645a54fb793d4d04e342629a3f51346",
    "v5"
  ],
  "upload-pages-artifact": [
    "fc324d3547104276b827a68afc52ff2a11cc49c9",
    "v5"
  ],
  "upload-artifact": [
    "b7c566a772e6b6bfb58ed0dc250532a479d7789f",
    "v6"
  ],
  "download-artifact": [
    "37930b1c2abaa49bbe596cd826c3c89aef350131",
    "v7"
  ],
  "setup-python": [
    "ece7cb06caefa5fff74198d8649806c4678c61a1",
    "v6"
  ]
}
PATTERN = re.compile(r"(uses:\s*actions/)([\w-]+)@([^\s#]+)(?:[ \t]+#[^\n]*)?")


def update(text):
    def replace(match):
        prefix, name, current = match.group(1, 2, 3)
        if name not in PINS:
            return match[0]
        revision, release = PINS[name]
        # Only migrate known obsolete revisions and old major tags.
        obsolete = {
            '11d5960a326750d5838078e36cf38b85af677262',
            '49933ea5288caeca8642d1e84afbd3f7d6820020',
            'ea165f8d65b6e75b540449e92b4886f43607fa02',
        }
        major = re.fullmatch(r'v(\d+)(?:\.\d+)*', current)
        if current == revision or (current not in obsolete and
                not (major and int(major[1]) < int(release[1:]))):
            return match[0]
        return prefix + name + "@" + revision + " # " + release
    return PATTERN.sub(replace, text)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("repositories", nargs="+", type=Path)
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    count = 0
    for repo in args.repositories:
        root = repo / ".github/workflows"
        if not root.is_dir():
            print("No workflow directory:", repo)
            continue
        for path in sorted(root.glob("*.y*ml")):
            if not path.is_file() or path.is_symlink():
                continue
            old = path.read_text()
            new = update(old)
            if new != old:
                count += 1
                print("UPDATE" if args.apply else "REVIEW", path)
                for line in old.splitlines():
                    match = PATTERN.search(line)
                    if match and update(line) != line:
                        print(" ", line.strip(), "=>", update(line).strip())
                if args.apply:
                    path.write_text(new)
    print(count, "workflow files", "updated" if args.apply else "to review")


if __name__ == "__main__":
    main()
