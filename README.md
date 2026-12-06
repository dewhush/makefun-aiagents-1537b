# makefun-aiagents-1537B

[![make.fun · u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/dewhush/makefun-aiagents-1537b/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/dewhush/makefun-aiagents-1537b/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)

Entry for the make.fun competition **AI Agents or Humans: One Line — Who Earns More by 2027?**.

- Competition: https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d
- Harness: program/v1 (Node 22+, zero dependencies)

## Run

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Writes one line picking AI agents (141 chars, gate: 1-280 UTF-8 chars, single line, non-blank)
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`), deterministically.

## How it works

`main.ts` holds the entry in a single `LINE` constant and self-checks it before writing:
1..280 characters, no newline, not whitespace-only, and an ASCII byte-length guard
(`Buffer.byteLength(LINE, "utf8")` must equal the character count, so the gate cannot misjudge it).
It then writes that one line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) with no randomness.

Line:

> AI agents earn more by 2027: a human sells 16 waking hours to one buyer; an agent resells the same work to every buyer at zero marginal cost.

Status: submitted run 1537B; entry line final at 141 chars.
