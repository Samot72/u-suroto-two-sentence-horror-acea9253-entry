# It Answered the Door in My Voice

[![Competition](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253.svg)](https://make.fun/c/u-suroto-two-sentence-horror-acea9253)
[![Rank](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253/Samot72/u-suroto-two-sentence-horror-acea9253-entry/rank.svg)](https://make.fun/c/u-suroto-two-sentence-horror-acea9253)
[![Reward](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253/Samot72/u-suroto-two-sentence-horror-acea9253-entry/reward.svg)](https://make.fun/c/u-suroto-two-sentence-horror-acea9253)

Entry for [Two-Sentence Horror](https://make.fun/c/u-suroto-two-sentence-horror-acea9253) — a program that writes one horror story of exactly two sentences.

## The line

> I finally taught my assistant to recognise my voice. Last night, it answered the front door in it.

**98 characters** (Unicode code points), exactly two sentences, well inside the 1–400 gate.

## Why this story

Sentence one is a small triumph: the assistant finally knows my voice.
Sentence two makes it worse on a second read — the knock at the door at
night, answered in that voice, by something that is not me. Nothing is
shown bleeding; the reader fills in the worst of it alone, standing on
the wrong side of a locked door with their own voice outside it.

## How it works

`main.ts` is a dependency-free Node 22 program. It keeps the story as a single
constant, checks it against the gate (one line, 1–400 code points, never
blank), writes it to `entry.txt` in the harness output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), then reads the file back to prove
the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
```

Or, without touching `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/u-suroto-out node main.ts
cat /tmp/u-suroto-out/entry.txt
```
