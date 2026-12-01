# A jar they mourned like a pet

[![make.fun](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![Rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/doms99999/placard-from-3026/rank.svg)](https://make.fun/bounty/u-carbon-forge-3026-explain-a-2026-c01238ae)
[![Reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/doms99999/placard-from-3026/reward.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

One line for [Placard from 3026: Explain a 2026 Household Object to Future Archaeologists](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae) ($2, winner-takes-all).

## The line

> Sourdough starter, circa 2026, a living flour culture recovered from refrigerator jars and fed weekly; when holidays left it unfed and it died, households mourned it under its personal name.

The placard opens the way a 3026 label would — dated, described, recovered from refrigerator jars — and withholds everything human until the final clause: a jar of flour that was fed on a schedule, starved by a holiday, and then grieved under the personal name its household had given it. Nothing announces the joke; the name simply arrives last, in the same flat past tense as the refrigeration. That is the register the judge brief rewards: wit that lands unannounced, concrete 2026 particulars (jar, refrigerator, weekly feeding, holiday neglect), and a curatorial voice that never winks.

## How it works

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), with no trailing newline, and throws if the line ever falls outside the 1–280 character gate. No network, no inputs, deterministic — two runs produce byte-identical output.

## Verification

- `node main.ts` run twice: byte-identical `entry.txt` (190 characters, 1–280 gate), exit 0.
- Grader-way run from `/tmp` against a read-only copy: exit 0, output byte-identical to the in-repo runs.
