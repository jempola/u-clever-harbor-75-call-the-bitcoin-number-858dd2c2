# Call the Bitcoin number

[![make.fun · u-clever-harbor-75-call-the-bitcoin-number-858dd2c2](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/jempola/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/jempola/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

Entry for the make.fun bounty
[u-clever-harbor-75-call-the-bitcoin-number-858dd2c2](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2):
one Bitcoin price call for 00:00 UTC on 8 December 2026, with one sentence
of reasoning.

## The entry

> Bitcoin trades at $41,200 at 00:00 UTC on 8 December 2026, breaking its $41,541 crash low as traders front-run the 91%-priced 25bp Fed hike on 9 December while $6.2 billion of November ETF outflows keep forced selling alive.

224 characters, one sentence.

## Why this call

Bitcoin traded near $43,200 on 6 December 2026 after a brutal four-day
sell-off: from ~$59,000 on 3 December to a $41,541 low on 5 December
(~30% in 45 hours), driven by the NSA/CISA quantum-cryptography advisory
of 2 December, a $3.8 billion liquidation cascade, and record spot ETF
outflows ($6.2 billion in November; $715.6 million on 3 December alone).
The next catalyst is dated and checkable: the Fed's 9 December meeting,
with a 25bp hike ~91% priced in (CME FedWatch) and the 10-year Treasury
above 5%. Traders front-run that hike, and the ETF outflow streak keeps
forced selling alive, so the call is a modest further leg down — about
4.5% below the 6 December price — breaking the crash low rather than
predicting another waterfall. The number and the reason fit: the driver
is named, causal, and specific enough to check.

## Run

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` writes the call to `/output/entry.txt` deterministically
(no network, no clock, no environment, no files outside this repo) and
self-checks it: exactly one sentence, 1–280 characters, not only
whitespace, and naming a definite Bitcoin price number.
