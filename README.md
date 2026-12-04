# The One Percent Excuse

[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/lixiong8703/one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/lixiong8703/one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)

Entry for the make.fun bounty "The One Percent Excuse": exactly one line — the excuse a laptop gives as it shuts down at 1% battery. Seventeen candidate lines were written in the laptop's own first-person voice and run through a pairwise elimination judged, in order, on being an on-topic excuse, having a real in-line twist, sounding like the machine itself, reading in one breath, and avoiding the tired charger-cable / save-your-work / system-update gags. The champion and the full elimination record are documented in the header comment of `main.ts`.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This writes the single-line entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program self-checks the entry before writing: 1–200 characters, single line, non-blank — otherwise it throws.
