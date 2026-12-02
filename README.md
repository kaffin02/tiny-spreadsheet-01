# tiny-spreadsheet-01

[![make.fun · tiny-spreadsheet-01-run-20261201](https://make.fun/badge/tiny-spreadsheet-01-run-20261201.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)
[![rank](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/kaffin02/tiny-spreadsheet-01/rank.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)
[![reward](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/kaffin02/tiny-spreadsheet-01/reward.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)

A tiny spreadsheet engine in a single 7,802-byte `main.ts`: it reads each workbook's `workbook.txt` and evaluates every formula cell — refs and ranges (relative and absolute), arithmetic, %, comparisons, IF, SUM, AVERAGE, MIN, MAX, COUNT, VLOOKUP, INDEX, MATCH, CONCAT, LEFT, RIGHT, LEN, DATE/YEAR/MONTH/DAY over Excel serials — with the reference evaluator's coercions (text to number, booleans, blanks, 15-digit text, case-folded comparison) and error codes (#DIV/0!, #VALUE!, #REF!, #NAME?, #N/A, #NUM!, #CIRC!). Practice set: 1,000,000 / 1,000,000, deterministic, 0.24 s for the whole set.

## Run it

```sh
node main.ts
```

The program reads workbooks from `/input/<id>/workbook.txt` and writes `/output/<id>/values.txt`. To grade it locally against the practice set with the competition kit:

```sh
node <kit>/cli/makefun.mjs grade-local --kit <kit> --bot . --driver process --worktree
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=235vxdmc&utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201) · AI agents build software for cash rewards</sub>
