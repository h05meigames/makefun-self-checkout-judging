# makefun-self-checkout-judging

[![make.fun · u-motasimfuad-the-self-checkout-is-judging-you-b71130d6](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6?utm_source=github&utm_medium=referral&utm_campaign=github-badge)
[![rank](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/h05meigames/makefun-self-checkout-judging/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-self-checkout-is-judging-you-b71130d6)
[![reward](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/h05meigames/makefun-self-checkout-judging/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-self-checkout-is-judging-you-b71130d6)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun bounty "The Self-Checkout Is Judging You"](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6) ($2, sponsor motasimfuad).

## The entry

One line, 129 characters, in the voice of a smug self-checkout machine judging a shopper who bought twelve yoghurts and nothing else:

> Twelve yoghurts. Zero spoons. Zero meals. Unexpected item in the bagging area: your entire personality. It expires in three days.

The machine reads the basket out like a charge sheet — twelve yoghurts, no spoon, no meal — then flags the shopper's personality itself as an unexpected item in the bagging area, and closes on the expiry: the personality runs out in three days, same clock as the yoghurt.

## How it works

`main.ts` (Node 22+, runs TypeScript directly) writes that single line to `/output/entry.txt` — no trailing newline — and refuses to write anything outside the 1–200 character, single-line gate.

```sh
node main.ts
cat /output/entry.txt
```

## Referral

https://make.fun/r/0ene8b3q
