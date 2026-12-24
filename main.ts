// BotArena bidding strategy (deterministic).
//
// Strategy note: each moment is answered from its own line alone
// (order size ceiling capacity seat). If the order is larger than the
// capacity left, or the ceiling is not above the cost of 3 points per
// capacity unit, there is no valid bid and we pass. Otherwise we bid
// inside the valid window [3*size+1, ceiling], choosing where in that
// window by three things. (1) Scarcity: capacity left versus the orders
// still to come -- scarce capacity bids higher (more margin, less likely
// to win, so units survive for later orders), plentiful capacity bids
// lower. (2) Margin quality: the room above cost per capacity unit --
// a fat margin per unit is worth winning, so we bid a smaller share of
// the room and compete for it; a thin margin per unit bids a larger
// share, a soft pass that only wins at a price worth the units. (3)
// Expiry: on the last order unused capacity is worthless, so we bid the
// minimum and take any profit on offer. From seat 2 we shave one point
// where the window allows, since seat 1 wins equal bids. The bid is
// clamped into the valid window, so every bid is a whole number above
// cost, at or below the ceiling, and within capacity. We never pass a
// valid order. No randomness, no clock, no state between lines: reruns
// are identical.
const fs = require("fs");
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inputDir).find((f: string) => f.endsWith(".in"));
const text = fs.readFileSync(inputDir + "/" + name, "utf8");
const lines = text.split("\n");
const n = parseInt(lines[0], 10);
const out: string[] = [];
for (let i = 1; i <= n; i++) {
  const p = lines[i].split(" ");
  const order = +p[0], size = +p[1], ceiling = +p[2], capacity = +p[3], seat = +p[4];
  const low = 3 * size + 1; // cheapest valid bid: one above cost
  if (size > capacity || ceiling < low) {
    out.push("pass");
    continue;
  }
  const room = ceiling - low;
  // Scarcity: capacity left vs. what the remaining orders could take
  // (average size 3). ratio >= 1 means capacity is plentiful.
  const ordersLeft = 31 - order;
  const ratio = capacity / (3 * ordersLeft);
  // Margin quality: room above the cheapest valid bid, per capacity
  // unit spent winning. quality >= 1 (6+ points of room per unit) is a
  // fat order worth competing for; near 0 the order barely pays for
  // its units, so only win it near the ceiling.
  const quality = Math.min(1, room / size / 6);
  // Fraction of the room to ask for: scarcity pushes it up (0.25 when
  // plentiful, 0.80 when very scarce), margin quality pulls it down by
  // up to 0.35 (bid keenly on orders that pay well per unit). On the
  // last order capacity expires unused, so ask for none of the room
  // and bid the minimum. Deterministic pure function of the line.
  let frac = 0.8 - 0.55 * Math.min(1, ratio) - 0.35 * quality;
  if (frac < 0.05) frac = 0.05;
  if (frac > 0.85) frac = 0.85;
  if (order >= 30) frac = 0;
  let bid = low + Math.floor(room * frac);
  if (seat === 2 && bid > low) bid -= 1; // seat 1 wins ties
  if (bid < low) bid = low;
  if (bid > ceiling) bid = ceiling;
  out.push(String(bid));
}
fs.writeFileSync(outputDir + "/" + name.slice(0, -3) + ".out", out.join("\n") + "\n");
