# BotArena bidding strategy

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
