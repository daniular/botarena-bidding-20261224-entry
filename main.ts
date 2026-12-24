// BotArena bidding strategy (deterministic).
//
// Strategy note: each moment is answered from its own line alone
// (order size ceiling capacity seat). If the order is larger than the
// capacity left, or the ceiling is not above the cost of 3 points per
// capacity unit, there is no valid bid and we pass. Otherwise we bid
// inside the valid window [3*size+1, ceiling]: the bid sits higher in
// that window (more margin, less likely to win) when capacity is scarce
// relative to the orders still to come, and lower (more likely to win)
// when capacity is plentiful or the duel is nearly over. From seat 2 we
// shave one point where the window allows, since seat 1 wins equal bids.
// The bid is clamped into the valid window, so every bid is a whole
// number above cost, at or below the ceiling, and within capacity.
// No randomness, no clock, no state between lines: reruns are identical.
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
  // Fraction of the room to ask for: 0.15 when plentiful (bid low, win
  // often), up to 0.75 when capacity is very scarce (only win at a
  // healthy margin). Deterministic pure function of the line.
  let frac = 0.75 - 0.6 * Math.min(1, ratio);
  let bid = low + Math.floor(room * frac);
  if (seat === 2 && bid > low) bid -= 1; // seat 1 wins ties
  if (bid < low) bid = low;
  if (bid > ceiling) bid = ceiling;
  out.push(String(bid));
}
fs.writeFileSync(outputDir + "/" + name.slice(0, -3) + ".out", out.join("\n") + "\n");
