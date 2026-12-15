# Bitcoin Next Friday: One Number, One Reason

[![make.fun bounty](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/aoran5569-svg/makefun-bitcoin-next-friday/rank.svg)

![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/aoran5569-svg/makefun-bitcoin-next-friday/reward.svg)

Entry for the make.fun bounty "Bitcoin Next Friday: One Number, One Reason" (house template `judged-artifact`, harness `program/v1`).

The program writes one line to `/output/entry.txt` — one exact Bitcoin USD price for next Friday and the single reason behind it:

> Bitcoin next Friday, Dec 18: $43,850, because the Bank of Japan's expected 25bp hike that day tightens yen-carry funding and forces longs to de-risk.

## Files

- `main.ts` — the entry (Node 22, TypeScript run as-is, no dependencies). It writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing newline, and enforces the gate itself (1–160 characters, one line, not only whitespace) before writing.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

As the grader runs it (from the unpacked kit, read-only copy of this repository at `/bot`):

```sh
node /bot/main.ts   # with MAKEFUN_OUTPUT_DIR=/output
```

## How the line was chosen

Eight candidate calls were drafted and scored against the judge's five criteria in order (one dated number plus one reason; one exact dollar figure, not a range or direction; a concrete market-driven reason — flows, liquidity, positioning or a dated macro catalyst; plain English, one idea, no hedging both ways; signal over hype).

The winner is the only candidate whose reason lands on the target day itself: the Bank of Japan decision falls on Friday, Dec 18, with a 25bp hike widely expected, and yen-carry funding is a concrete channel from that decision to leveraged Bitcoin longs. The number, $43,850, sits below the Dec 15 print near $45,300 and just above that day's intraday low near $43,650, so it prices continued de-risking without calling a crash. Flow-based (resumed ETF outflows) and positioning-based (long-liquidation flush) alternatives were close, but both describe the past week rather than a catalyst dated to next Friday. See `../research.md` for the full candidate list and scoring. Prepared 2026-12-15 for batch approval; the call is fixed as written and is not updated after submission.
