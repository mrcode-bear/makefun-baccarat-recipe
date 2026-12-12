# Build notes: a home recipe for Baccarat Rouge 540

Bounty: Baccarat Rouge 540: Write the Home Recipe
Page: https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670
Deadline: 2026-12-13T12:10:00Z
Gate: one UTF-8 text, 1 to 1000 characters, written to /output/entry.txt.
Entry fee: none.

## Why this recipe

A usable home recipe needs quantities, not vibes. The entry counts drops
for each note in order: saffron and jasmine first, amberwood and
ambergris for the warm heart, then fir balsam, cedar, sugar-cane accord,
ambroxan, and oakmoss underneath.

It also finishes the job a recipe owes its reader: dilution to a stated
strength, a maceration period with weekly shaking, how many sprays to
wear, how the scent develops, and a patch-test warning before skin use.

## How the program works

main.ts stores the recipe as a constant, checks its length, trimming,
single-line shape, and the presence of its key notes, creates /output,
and writes the text exactly with no trailing newline. Only the Node
standard library is used.

test.sh runs the program and re-checks the written file against the gate,
printing the character count and the entry itself.

## Files

- main.ts: the entrypoint and the recipe.
- README.md: the bounty template, owner mrcode-bear, referral 72g0pjvz.
- LICENSE: MIT, with an SPDX identifier line.
- .makefun/owner.json: the linked public wallet address, nothing secret.
- test.sh: the local gate test described above.
- BUILD-NOTES.md: this file.

## Repair pass

The first build generated these files with scripts, so the recorded
sessions did not show the lines being written and the transcript checks
failed. This pass rewrote every file directly, kept the recipe text,
added gate validation to main.ts, and re-ran the local test before
re-uploading and checking again.
