# BTC Tomorrow: Sharpest Price Call Wins

[![Competition](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/albertbuilds123-hub/makefun-btc-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/albertbuilds123-hub/makefun-btc-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

An entry for the [BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 3 paid places.

`main.ts` (Node 22, standard library only) writes one sentence predicting tomorrow's BTC price to `/output/entry.txt`, in 247 characters:

> BTC grinds up to $49,500 tomorrow as traders front-run the Dec 10 FOMC decision and the $50,000 level pulls price like a magnet after Sunday's 17% snapback from $40,875; a daily close below $45,800 invalidates the call and reopens the $40,875 low.

It commits to one direction and one target, names a catalyst specific to the next 24 hours (positioning ahead of the Dec 10 FOMC decision, with the $50,000 magnet as the mechanism), and gives an exact invalidation level — a daily close below $45,800 — instead of a vague direction.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 400 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
