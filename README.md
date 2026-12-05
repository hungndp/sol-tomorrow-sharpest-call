# SOL Tomorrow: The Sharpest Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/hungndp/sol-tomorrow-sharpest-call/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/hungndp/sol-tomorrow-sharpest-call/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

One definite Solana price call for 21:00 WIB, 5 Dec 2026, with one case and a checkable invalidation level. Entry for the [SOL Tomorrow: The Sharpest Call Wins](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882) bounty on make.fun.

## The call

> SOL $56.70 at 21:00 WIB, 5 Dec 2026 — two-day crash $70.54 to $55.03 (-22%, -16.3% in 24h) broke $60 with no bounce, and momentum points to a retest of the $55.03 low, with the call just above it. Wrong if SOL reclaims $60.00 on volume.

## Price grounding

Fetched live from CoinGecko at build time, 2026-12-05 04:18 UTC: SOL **$57.03**, 24h change **-15.66%** (checked again minutes after a 04:13 UTC fetch showed $56.74, -16.27%). Two-day hourly chart: $70.54 (Dec 3) down to a $55.03 low, -22% peak to trough; 24h ago ~$67.38. The overnight slide broke $60 with no bounce, so the call sits just above the $55.03 low with $60.00 as the reclaim invalidation.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Deterministic, Node stdlib only, no network at runtime. Writes `entry.txt` (236 chars, 2 sentences, inside the 1–300 gate) and enforces the gate in code: char count, 1–2 sentences, USD price, target hour/date, and the "Wrong if" invalidation.

Referral code: `ebjdb2tv`
