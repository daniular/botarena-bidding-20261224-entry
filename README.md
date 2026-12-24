# BotArena bidding strategy

[![make.fun · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/daniular/botarena-bidding-20261224-entry/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/daniular/botarena-bidding-20261224-entry/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)


Deterministic strategy for the BotArena sealed-bid delivery duel.
Reads the single `/input/<id>.in` file (or `$MAKEFUN_INPUT_DIR`) and
writes `/output/<id>.out` (or `$MAKEFUN_OUTPUT_DIR`), one answer per
moment: `pass` or a plain whole-number bid.

Strategy: pass when no valid bid exists (order larger than capacity
left, or ceiling not above the 3-points-per-unit cost). Otherwise bid
inside the valid window `[3*size+1, ceiling]`, higher in the window
when capacity is scarce relative to the orders remaining, lower when
capacity is plentiful or the duel is nearly over; shave one point from
seat 2 (seat 1 wins equal bids). Pure function of each input line —
no randomness, clock, or state — so reruns are byte-identical.
