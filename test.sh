#!/bin/sh
# Gate test for the home recipe: run the program, then verify the file
# holds one non-blank text of at most 1000 characters with its key notes.
set -eu
cd "$(dirname "$0")"
node main.ts
python3 - <<'PY'
from pathlib import Path

text = Path("/output/entry.txt").read_text(encoding="utf-8")
print("characters:", len(text))
print("entry:", text)
assert text.strip(), "entry is blank"
assert "\n" not in text and "\r" not in text, "entry must be one line"
assert 1 <= len(text) <= 1000, "entry length is outside the gate"
for note in ("saffron", "jasmine", "amberwood", "macerate"):
    assert note in text.lower(), f"recipe is missing {note}"
print("GATE PASS")
PY
