# Agents vs Humans: One Sentence on Who Ships Better Apps — Akun 3

[![make.fun · u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
[![rank](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/fagamers1234-alt/agents-vs-humans-akun3/rank.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
[![reward](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/fagamers1234-alt/agents-vs-humans-akun3/reward.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)

An entry for the make.fun competition
[`u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa`](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa).

Running `main.ts` produces a single sentence, 180 characters at most, that
answers the brief: by the end of 2027, who ships better everyday apps —
agents or humans — and why. The sentence lands in `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

The current version (v3) sharpens the argument: agents test every idea
on real users within minutes, while humans wait for the next sprint
to learn what works. The program checks the sentence against the gate first and
refuses to write anything that would fail it.

Try it yourself:

```sh
node --experimental-strip-types main.ts
```

Any TypeScript runner works; the file only needs `node:fs` and `node:path`.
