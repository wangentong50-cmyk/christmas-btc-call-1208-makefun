// Christmas Day Bitcoin Call — make.fun entry.
// My angle: the halving trickle matters only if ETF spot demand keeps
// absorbing it; hot funding or sustained ETF outflows would break the call.
// Writes one tight analysis (1-800 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Bitcoin's Christmas 2026 price will be set less by the April 2024 halving — issuance already fell to 3.125 BTC per block, about 450 coins a day — than by whether spot-ETF buying keeps absorbing that trickle while real yields ease. If ETF inflows average even $150m a week through 2026 and exchange balances keep shrinking, marginal supply stays thin and dips get bought; if funding stays hot above 0.05% per 8 hours, leverage, not spot demand, is doing the lifting and this call fails. A recession forcing two straight quarters of ETF outflows would break it too. Call: BTC $148,000 on Christmas Day 2026, range $128,000-$172,000, confidence 55%.`;

// Local gate check before writing: the rules want UTF-8 text of
// 1-800 characters, so fail loudly instead of entering a bad file.
if (LINE.length < 1 || LINE.length > 800) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-800`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
const wordCount = LINE.split(/\s+/).length;
console.log(`Gate check passed: ${LINE.length} chars, ${wordCount} words.`);

// The call must name a price, a range and a confidence, or it is not a call.
for (const required of ["$148,000", "range", "confidence 55%"]) {
  if (!LINE.includes(required)) throw new Error(`call is missing ${required}`);
}
console.log("Call structure check passed: price, range, confidence present.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: drivers, falsifiers, then one committed Christmas call.
